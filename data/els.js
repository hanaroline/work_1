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
  "updatedAt": "2026-12-09T05:42:55.070Z",
  "checkedAt": "2026-12-09T05:42:55.070Z",
  "checkedCount": 40,
  "source": "live",
  "sourceNote": "미래에셋증권 홈페이지 ELS/DLS 캘린더 (청약 진행중)",
  "sourceNoteEn": "Mirae Asset Securities ELS/DLS calendar — currently on offer",
  "products": [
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:80), KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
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
      "structureDesc": "80-80-80-80-80-80(월지급배리어:75), KI -, 원화",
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
      "structureDesc": "85-85-85-85-85-85(월지급배리어:80), KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    }
  ],
  "history": {"updatedAt":"2026-12-09T05:42:56.205Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209],"series":{"AMD":[null,100,103.29,101.93,102.03,105.03,103.09,105.9,111.32,110.93,112.19,111.99,111.99,116.73,111.7,112.09,109.67,109.67,110.54,110.54,108.7,109.48,111.12,110.64,108.32,104.06,102.32,102.32,94.97,95.55,94.49,94.29,95.84,100.97,100.1,101.74,103.19,102.61,100.29,116.63,118.76,118.38,131.82,128.53,131.14,129.79,131.33,130.46,128.24,128.63,125.44,126.98,126.98,135.4,138.1,138.49,136.56,147,139.85,144.68,134.43,126.02,126.11,126.21,127.85,128.92,134.53,138.1,136.36,135.2,132.01,130.46,139.26,133.66,136.36,133.37,132.5,132.5,132.4,132.59,135.88,140.72,141.59,136.94,137.04,128.34,130.75,126.69,126.69,123.4,119.05,119.05,123.69,125.24,124.18,126.79,125.73,126.98,130.46,129.69,131.72,128.63,131.72,99.81,100.48,97.68,98.55,97.1,98.45,104.35,107.06,108.9,110.44,123.31,108.32,109.09,110.35,106.77,105.32,105.32,106.19,106.38,106.38,107.54,108.22,105.71,105.42,108.7,116.34,119.73,124.76,118.76,116.92,115.67,113.83,111.22,110.64,115.38,122.24,135.2,139.07,137.04,136.17,129.59,127.95,121.86,120.7,117.5,117.5,127.56,125.92,129.21,133.56,134.33,138.2,130.85,134.62,133.46,130.37,131.04,133.46,134.24,136.94,136.46,142.75,136.56,134.91,131.62,132.59,129.3,128.05,126.89,129.88,126.79,124.08,117.21,118.28,123.4,125.92,122.15,119.34,119.63,116.54,117.7,120.7,120.89,120.21,118.28,117.5,122.53,125.73,127.56,127.56,124.95,124.37,122.15,118.47,121.37,118.96,118.18,118.57,121.08,126.5,126.89,132.88,129.69,128.63,121.95,120.41,123.21,123.21,123.31,122.92,129.79,128.72,129.01,127.95,130.27,132.5,134.24,137.33,137.52,137.91,136.94,136.07,134.91,133.56,136.36,137.81,119.25,116.15,114.51,105.32,106.29,104.45,104.93,107.54,115.38,116.54,113.25,107.54,108.9,107.25,107.54,107.06,108.8,110.06,109.67,110.25,109.96,109.96,110.06,111.7,108.03,104.74,105.32,103.77,97,95.84,96.71,97.1,96.13,98.26,95.74,97.78,97.97,99.52,106.19,105.9,106.19,105.32,101.93,101.93,101.16,101.84,102.03,99.42,106.19,111.7,117.21,114.89,118.76,114.31,115.67,117.41,116.25,116.25,115.18,117.79,120.6,121.76,122.34,125.15,122.92,120.02,125.24,128.82,124.47,132.88,128.14,120.41,111.9,112.67,112.19,108.51,109.38,112.96,113.93,117.99,117.89,114.31,114.31,116.25,113.35,114.51,116.73,120.12,121.18,117.12,115.09,114.22,115.18,113.73,118.38,115.76,113.15,111.41,112.57,109.86,110.83,110.93,110.54,107.45,108.9,105.51,102.8,100.97,96.71,94.87,97.2,97.2,92.17,92.36,94.49,96.91,92.94,92.17,96.52,94.97,97.49,96.03,97.58,101.74,100.19,97.78,96.62,97.1,97.58,93.91,106.77,107.45,105.22,107.64,106.09,105.71,109.09,112.09,112.28,115.57,117.31,115.57,118.28,120.41,123.98,123.98,125.73,125.63,125.53,126.69,129.69,130.95,130.95,129.21,133.66,132.79,139.26,143.62,143.62,151.55,144,147.49,152.13,153.29,157.83,157.16,158.03,165.47,161.41,159.77,151.35,152.8,146.13,149.9,144.78,148.07,144.97,146.62,145.07,145.07,149.9,158.22,160.64,160.06,157.35,160.15,157.35,160.35,163.15,162.96,161.61,159.57,161.12,156.58,155.22,177.47,183.17,187.81,177.27,178.72,181.72,178.82,187.91,189.17,189.36,184.72,184.33,190.81,193.62,190.52,186.94,191.2,193.23,197.29,202.13,215.57,231.91,244.29,242.26,243.71,240.72,243.42,243.42,271.37,275.73,269.25,264.8,289.07,291.1,311.51,294.78,316.44,313.64,308.8,301.84,301.55,300,315.38,314.99,311.32,315.18,298.74,303.87,280.66,274.95,268.67,264.51,255.9,263.44,241.78,244.68,254.74,253.97,272.53,264.02,257.45,228.82,242.07,242.65,220.41,186.36,170.5,162.96,166.34,176.11,195.55,195.65,192.46,200,211.22,205.03,203.38,184.04,189.65,201.26,207.83,199.81,184.82,185.78,181.14,181.14,187.43,194.2,203.58,206.38,207.25,206,229.3,204.26,204.26,206,188.2,193.33,193.23,198.07,192.07,192.46,182.11,188.59,175.63,173.5,163.73,161.03,161.03,173.11,169.15,172.34,178.53,182.11,164.89,183.75,198.94,200.68,195.26,190.91,196.03,195.65,197.1,190.81,195.84,200.87,200.87,191.1,191.49,201.64,212.09,195.16,186.17,223.31,236.07,237.04,233.37,225.44,224.95,219.25,222.92,222.05,220.7,220.99,223.69,229.01,229.01,231.62,231.62,231.33,235.59,238.97,234.14,227.08,227.56,229.01,226.02,227.27,216.73,213.54,212.86,222.05,227.18,226.11,220.7,225.24,224.85,251.45,248.55,269.73,255.03,251.16,248.45,240.72,242.36,246.81,254.93,258.7,280.66,281.33,280.27,275.92,263.44,269.15,268.76,269.34,264.31,270.12,265.86,267.7,267.7,272.53,270.5,275.24,267.5,269.63,267.79,267.21,259.28,273.6,272.92,265.18,257.83,261.99,263.15,270.41,253.77,264.22,266.73,270.89,265.96,258.03,264.51,265.09,254.93,255.71,255.71,280.95,271.66,271.08,265.09,266.73,285.98,285.3,307.74,313.44,321.37,313.44,311.22,303.58,293.62,282.4,294.49,294.97,290.23,281.43,282.98,279.11,289.36,297.29,293.71,301.74,302.13,301.64,301.64,304.64,309.86,320.6,326.79,319.73,321.18,332.59,327.37,324.95,319.15,314.41,317.7,323.89,329.88,325.63,329.01,323.79,327.56,294.49,288.78,284.72,270.7,279.11,282.3,328.05,330.66,313.64,310.54,292.46,286.94,301.55,304.45,297.1,306.58,308.51,285.69,292.84,292.07,297.68,304.16,304.16,304.16,298.84,299.32,304.64,295.55,294.97,292.36,287.81,292.17,296.81,298.16,299.71,294.2,292.94,290.62,296.32,285.49,285.69,285.01,277.76,280.37,278.14,273.79,277.37,280.56,279.79,273.02,275.24,274.47,287.72,295.26,297.1,297.97,301.16,299.52,309.77,304.74,303.29,306.77,316.34,325.82,319.44,320.41,328.14,337.43,350.97,349.61,347.49,350.87,350.97,351.16,355.03,362.86,370.89,372.92,385.69,399.32,396.32,382.21,378.63,384.82,377.08,381.14,381.14,378.63,374.56,376.21,383.85,383.17,383.27,376.5,381.43,381.72,411.9,397.97,409.57,413.64,409.09,414.22,426.98,439.65,450.1,450.1,450.97,446.62,440.23,443.52,474.85,470.02,467.99,466.63,462.57,473.6,465.86,471.47,466.25,469.54,481.33,492.55,492.55,493.71,497.39,500.1,486.94,476.4,488.68,459.48,471.76,454.55,464.41,478.24,482.01,476.98,480.95,505.42,520.31,521.18,527.37,534.91,534.91,550.19,569.63,553.87,515.28,475.05,460.06,459.28,425.63,439.85,458.99,452.13,484.62,465.28,469.92,418.47,438.88,441.97,377.27,424.56,374.37,405.03,378.34,385.11,383.08,402.71,447,431.62,459.38,450.48,462.86,439.85,422.24,430.27,411.9,459.57,459.96,471.86,467.89,467.89,492.65,531.24,531.82,550.77,547.39,550.97,511.8,540.81,540.62,543.33,546.32,536.85,518.96,506.67,482.4,508.32,504.74,504.45,502.42,514.41,539.07,519.92,504.64,527.18,524.18,527.95,536.46,545.36,528.53,533.56,533.56,514.41,510.06,500.39,520.31,518.67,517.79,509.96,508.99,513.54,512.28,545.36,555.51,510.93,517.41,528.82,526.69,527.56,522.63,524.47,529.59,522.15,506.67,502.22,484.53,486.27,508.8,508.51,506.19,506.19,516.44,511.9,516.73,553.77,540.43,518.28,529.21,535.2,531.14,532.3,555.71,551.26,597.58,576.11,671.18,667.02,653.87,735.88,756.29,748.84,751.16,822.44,825.05,838.59,820.6,795.36,743.52,798.94,791.49,786.27,797.1,789.75,784.24,800.48,810.54,803.48,835.11,831.91,810.44,827.37,878.34,891.49,872.53,798.26,793.13,793.13,761.03,792.17,763.83,738.3,753.38,763.35,741.39,740.33,724.66,753.77,751.45,722.73,733.27,754.93,768.67,790.81,792.94,820.7,791.1,833.17,817.02,838.39,836.65,803.68,815.18,824.76,814.41,803.97,804.35,793.04,788.78,765.96,768.09,792.65,795.26,762.86,738.88,754.55,728.14,722.44,740.62,786.75,802.71,830.56,803.87,754.26,786.07,791.49,787.52,809.77,806.19,798.26,827.27,818.57,825.05,822.73,838.59,838.59,843.23,896.13,895.84,906.58,892.75,909.48,909.77,898.65,868.76,886.46,886.36,916.63,939.27,936.65,936.56,927.66,901.64,900.97,885.4,887.91,887.91,885.88,876.4,892.55,886.94,892.65,897.2,873.6,920.31,914.7,940.52,922.24,887.62,878.05,853.09,853.09,865.09,858.32,885.2,897.39,910.35,915.96,859.19,846.42,828.24,847.78,859.38,850,849.52,850.1,884.62,879.21,893.13,896.13,906.87,906.87,884.53,869.83,857.25,866.34,825.63,819.54,840.81,797.1,817.31,835.49,813.64,782.01,751.93,759.38,715.28,759.48,749.71,785.59,783.85,797.87,800.29,799.13,755.51,764.6,776.6,758.03,739.65,737.14,748.65,746.03,735.01,759.19,784.24,784.24,787.52,787.62,794.97,806.09,800.39,759.96,775.53,759.67,802.8,794.49,784.43,766.63,789.26,764.6,800.39,826.02,824.08,812.57,811.51,789.36,759.67,760.25,752.71,753.29,762.19,734.91,743.04,721.86,706.87,721.37,721.95,719.92,737.23,754.93,746.32,748.94,753,757.64,758.41,774.47,774.47,781.53,792.75,776.4,788.97,786.75,782.3,773.31,788.78,786.36,788.68,778.24,774.76,817.79,818.67,798.74,808.32,810.64,832.69,828.05,842.17,865.76,908.41,902.42,915.86,915.86,913.64,875.63,867.89,879.11,878.24,872.92,861.22,840.72,830.66,837.33,842.46,864.7,882.11,891.2,888.01,880.37,947.1,995.65,1026.98,1050.58,1088.59,1148.65,1086.56,1064.89,1040.43,1029.79,1041.39,1029.98,1069.15,1039.46,1040.23,1000.39,1002.9,1012.09,1051.93,1041.1,1047.39,1037.43,1077.37,1076.6,1070.79,1063.73,1056.09,1063.06,1063.06,1055.61,1026.79,1026.6,1017.41,1013.54,1022.53,1021.28,1027.27,1004.64,982.11,994.39,1009.48,1026.6,1023.21,1046.03,981.82,970.5,995.16,990.81,970.41,984.62,1002.32,1029.5,1016.05,1012.38,1015.86,1055.71,1083.08,1084.33,1126.02,1125.05,1125.63,1154.06,1158.8,1183.37,1188.88,1182.59,1171.76,1162.77,1211.12,1234.33,1262.38,1329.79,1318.57,1452.22,1440.23,1352.71,1412.09,1430.27,1416.73,1474.37,1463.64,1499.23,1503,1475.05,1449.9,1526.11,1526.11,1497.2,1565.86,1531.62,1442.07,1457.25,1392.75,1344.87,1400.87,1404.64,1335.59,1339.94,1294,1311.41,1416.83,1340.81,1332.21,1313.35,1395.07,1391.49,1413.35,1413.35,1492.84,1481.14,1433.85,1403.77,1391.68,1453,1396.71,1316.73,1317.5,1276.6,1276.6,1327.95,1329.5,1283.75,1323.79,1323.79,1275.92,1240.52,1178.82,1149.03,1126.98,1074.76,1070.7,992.26,1017.79,1104.93,1129.4,1187.23,1161.32,1195.36,1196.03,1240.14,1284.82,1216.34,1094.58,1105.13,1174.76,1138.2,1086.75,1100.87,1100.87,1118.47,1061.51,1127.76,1170.79,1192.84,1100.87,1143.91,1082.98,1048.45,995.65,1020.6,1073.98,1029.59,1008.61,988.88,1057.35,1115.76,1080.17,1097.29,1121.08,1110.06,1101.74,1165.67,1157.35,1162.86,1191.78,1153,1057.45,1046.32,1068.96,1033.08,1002.61,1003.09,976.79,941.68,919.73,945.26,900,900,908.03,937.43,909.28,868.96,852.42,877.08,823.6,821.18,866.92,827.08,868.86,881.33,961.51,907.83,922.05,835.2,858.12,850.29,841.97,919.92,911.41,991.01,931.14,934.91,904.26,919.44,881.62,896.03,955.03,988.97,988.97,985.11,978.92,1050.19,1028.05,1021.76,1018.18,985.49,955.51,917.02,841.3,841.3,863.64,793.52,788.88,788.88,810.35,809.96,797.2,842.17,833.27,781.24,754.26,739.56,712.48,712.48,727.27,728.72,766.92,767.41,744.2,738.49,749.71,760.15,784.43,787.52,830.56,864.89,880.95,852.03,846.62,824.47,868.67,886.56,913.64,935.98,960.25,948.65,1004.93,989.46,967.79,923.98,957.93,948.94,975.15,976.89,969.05,950.39,971.37,927.95,897.87,894.49,896.81,939.85,881.82,855.8,840.81,820.79,796.23,776.02,776.02,761.32,769.92,800.58,826.4,818.57,744.97,749.03,741.39,739.94,742.46,727.76,720.31,672.15,657.25,641.2,649.61,661.12,620.31,612.77,639.36,656.67,657.06,656.19,565.18,559.09,557.35,559.48,570.02,541.01,560.54,560.15,553.48,558.7,568.86,567.7,594.49,577.66,566.73,599.71,580.85,576.98,567.02,581.33,601.45,610.06,617.5,579.5,662.19,699.9,711.12,738.59,703.09,714.7,711.51,700.77,727.76,738.88,738.88,726.69,707.83,709.77,750.77,749.32,725.15,711.99,679.59,678.34,681.53,663.35,683.46,692.94,666.63,643.42,632.59,624.66,629.11,654.55,617.6,623.98,623.98,611.9,605.13,626.89,626.4,626.4,619.15,625.34,602.8,618.57,650.29,658.12,667.89,684.72,686.65,686.65,692.36,682.11,654.84,677.66,740.14,722.44,724.47,726.89,729.21,700.68,726.79,818.57,854.06,832.59,809.28,830.85,819.05,804.74,788.01,803.97,831.24,823.79,774.47,759.19,759.19,742.46,740.91,771.28,755.22,761.8,759.96,757.16,777.95,788.39,784.91,794.1,825.63,812.67,799.52,793.13,845.74,867.31,934.24,946.23,936.27,927.76,943.71,969.83,947.29,934.33,914.51,929.3,946.62,947.87,933.85,927.18,895.16,894.29,894.29,923.4,909.38,892.94,890.62,887.33,869.15,868.28,869.83,871.47,855.22,846.91,810.44,831.14,845.65,864.31,867.41,869.54,789.36,837.62,868.86,919.15,919.34,938.3,939.07,921.28,941.97,981.43,1003.38,1043.81,1023.4,1044.49,1045.65,1047.1,1163.93,1228.53,1228.53,1211.51,1143.23,1155.42,1139.85,1140.52,1201.45,1139.56,1170.7,1208.12,1249.42,1204.35,1231.43,1201.55,1161.32,1161.32,1150.19,1084.24,1070.6,1063.93,1039.75,1067.6,1065.47,1075.82,1101.64,1120.12,1120.12,1102.03,1097.49,1094.49,1098.45,1076.6,1108.12,1121.08,1121.28,1144.29,1140.52,1126.02,1066.25,1073.02,1069.73,1092.84,1064.7,1074.47,1092.46,1106.38,1137.33,1057.54,1094.29,1120.12,1129.69,1095.07,1068.38,1066.05,1040.33,1082.98,1076.89,1036.65,1010.06,1019.83,1046.62,1021.86,1058.32,984.53,988.88,992.36,1024.37,1030.85,1022.44,1058.51,1058.51,1071.37,1056.87,1030.85,1026.02,1018.57,1018.47,1041.68,1031.24,981.53,990.04,982.69,970.41,929.5,930.37,941.78,928.05,948.45,993.81,994.39,998.74,967.89,1006.48,995.26,1037.14,1034.53,1054.26,1047.49,1052.13,1016.34,1029.59,1016.83,988.1,990.33,984.62,967.21,983.27,929.01,905.9,932.59,930.17,952.61,1044.87,1042.84,1085.59,1080.75,1097.2,1098.55,1097.58,1146.91,1129.5,1159.38,1141.2,1158.9,1166.54,1175.34,1152.42,1184.82,1184.82,1182.88,1186.17,1179.98,1197.78,1171.76,1173.98,1146.71,1144.87,1129.79,1241.49,1246.81,1299.9,1330.85,1336.46,1334.62,1345.74,1343.33,1355.42,1310.15,1353.09,1350.1,1350.1,1386.94,1412.67,1438.68,1425.63,1340.23,1308.7,1315.38,1340.23,1413.73,1443.52,1436.56,1431.53,1417.41,1417.41,1535.2,1549.03,1573.21,1685.01,1626.5,1628.82,1724.27,1744,1714.22,1719.83,1664.02,1621.76,1648.74,1718.18,1685.01,1623.6,1653.19,1637.81,1668.09,1662.57,1658.99,1728.24,1709.48,1681.53,1681.53,1602.42,1588.88,1758.8,1707.16,1702.22,1721.47,1707.35,1861.99,1959.77,1986.07,1983.85,2037.04,2044.29,2005.71,1918.67,1960.93,1883.85,1809.09,1847.78,1843.81,1754.55,1738.2,1728.05,1737.43,1727.56,1720.21,1736.85,1745.55,1745.55,1773.11,1728.24,1748.26,1603.77,1648.16,1643.13,1651.64,1616.44,1648.94,1579.11,1550.48,1580.85,1489.56,1499.81,1418.18,1437.52,1472.63,1467.5,1487.04,1522.24,1549.32,1531.72,1395.26,1413.54,1456.48,1506.58,1493.52,1485.69,1473.79,1469.25,1456.09,1481.24,1544.2,1572.73,1590.62,1608.61,1592.46,1600.77,1551.55,1608.9,1608.9,1659.67,1597.1,1612.67,1614.12,1581.72,1547.29,1607.06,1612.96,1623.5,1550.68,1537.33,1549.71,1546.42,1543.81,1531.91,1495.45,1495.45,1564.6,1559.28,1549.81,1549.81,1523.6,1542.26,1568.76,1525.05,1589.07,1585.11,1585.11,1662.48,1728.14,1712.77,1779.11,1759.57,1756.38,1739.17,1717.12,1541.88,1506.48,1465.96,1507.45,1489.36,1398.74,1337.72,1353.87,1351.55,1338.88,1397.29,1281.82,1281.43,1303.87,1258.99,1244.39,1318.38,1298.55,1322.73,1364.89,1361.22,1425.15,1436.75,1501.74,1512.57,1526.21,1467.12,1498.84,1450.58,1455.51,1415.47,1407.06,1436.75,1436.75,1324.37,1362.38,1348.55,1299.32,1336.07,1381.43,1449.32,1458.12,1473.02,1470.79,1458.61,1434.14,1515.86,1508.22,1515.96,1531.14,1566.92,1619.83,1589.46,1586.85,1544.97,1545.26,1574.95,1652.8,1653.48,1671.18,1653.97,1587.81,1623.69,1598.36,1514.89,1509.96,1511.12,1508.41,1527.08,1490.23,1478.82,1483.95,1510.93,1546.62,1607.83,1437.14,1393.33,1371.95,1360.83,1370.02,1403.29,1448.94,1430.85,1425.05,1389.07,1347.2,1342.75,1304.64,1343.62,1348.07,1330.75,1329.69,1338.01,1364.89,1331.91,1317.6,1317.6,1326.69,1373.89,1373.11,1392.55,1367.12,1340.33,1265.67,1235.4,1258.7,1263.06,1227.37,1225.24,1209.09,1174.18,1149.71,1152.9,1205.03,1221.37,1221.37,1209.48,1210.74,1184.14,1168.18,1166.63,1212.48,1252.9,1231.43,1178.34,1178.34,1122.24,1134.62,1122.73,1160.15,1145.45,1174.66,1174.66,1182.59,1196.81,1189.94,1188.01,1112.28,1104.16,1134.91,1149.52,1121.37,1105.13,1155.71,1083.27,1065.38,1040.23,1068.47,1074.47,1080.46,1081.33,1093.81,1093.81,1105.22,1109.19,1104.16,1071.95,1045.55,1005.42,1012.96,962.38,965.76,950,974.37,983.27,956,970.12,934.53,935.78,974.76,948.84,976.5,1011.51,1001.06,1027.37,1036.17,1029.4,1101.06,1110.35,1065.67,1031.43,998.26,993.62,994,995.74,907.16,829.4,808.9,756.38,936.56,857.83,903.29,913.93,921.57,853.87,846.23,846.23,827.47,834.24,874.18,913.64,934.72,932.21,929.01,941.49,934.72,955.51,972.82,953.77,970.6,983.56,994.58,1045.65,1087.62,1138.49,1112.09,1133.17,1109.67,1097.78,1083.75,1070.7,1066.83,1066.83,1107.93,1091.49,1093.13,1070.89,1108.61,1134.53,1146.81,1118.86,1123.69,1177.27,1191.88,1171.57,1146.03,1123.4,1222.34,1229.21,1226.21,1226.21,1240.23,1253.19,1338.78,1386.85,1389.56,1390.81,1372.34,1316.34,1339.65,1333.75,1333.75,1303.68,1332.88,1338.59,1394.2,1416.05,1414.31,1504.93,1548.16,1551.35,1518.28,1518.38,1496.32,1534.33,1567.89,1609.96,1679.5,1716.05,1736.07,1705.13,1660.54,1709.67,1685.78,1577.56,1667.31,1670.79,1666.15,1691.97,1783.56,1750,1716.73,1703.48,1610.74,1597.68,1583.27,1622.44,1579.88,1611.41,1616.34,1630.37,1572.82,1572.82,1569.83,1567.99,1564.7,1461.7,1464.31,1506.96,1542.94,1505.51,1533.56,1558.61,1551.84,1539.27,1527.27,1522.15,1545.36,1556.09,1555.9,1559.67,1542.17,1560.54,1564.7,1586.17,1641.49,1592.55,1970.12,2045.55,2278.14,2252.32,2078.34,2093.04,2109.19,2307.54,2268.47,2254.16,2326.5,2302.03,2226.6,2272.63,2446.03,2511.32,2495.26,2556.38,2464.6,2476.98,2511.12,2418.28,2479.01,2298.84,2258.61,2359.57,2297.1,2503.77,2398.07,2386.94,2326.11,2227.18,2161.99,1992.46,1970.79,2079.79,1993.52,2071.95,2071.95,2103.77,2125.34,2081.62,2104.45,2088.78,2108.03,2138.39,2143.33,2141.39,2141.49,2038.49,2007.54,2022.92,1915.96,1944.49,2064.12,2078.82,2078.34,2079.69,2079.69,2079.21,2085.2,2082.59,2071.18,2161.22,2138.1,2073.02,2031.14,1979.5,1964.89,2008.61,2137.04,2162.48,2204.26,2242.07,2242.07,2242.94,2415.86,2453.87,2511.41,2430.46,2437.43,2444.29,2438.88,2289.46,2381.72,2341.49,1936.07,1861.7,2015.86,2088.97,2065.47,2065.57,1991.68,2005.03,2005.03,1964.02,1935.4,1966.83,1935.69,1901.35,2068.09,2039.26,1969.83,1936.27,1920.89,1846.71,1954.26,1928.92,1861.03,1960.15,1965.47,1980.95,1912.38,1870.31,1901.16,1898.55,1929.01,1985.2,1947.1,1960.15,1986.17,2130.27,1970.7,1953.48,1895.94,1967.41,2032.98,2103.48,2103.48,2129.4,2142.46,2241.97,2288.59,2369.83,2387.14,2466.83,2496.32,2691.1,2692.36,2659.09,2751.35,2934.82,2952.9,3363.73,3236.27,3125.82,3260.25,3428.34,3486.85,3303.09,3435.78,4075.34,3950.29,4402.22,4437.04,4335.49,4308.51,4349.13,4101.55,4071.47,4004.35,4328.63,4348.07,4521.37,4521.37,4873.21,4792.46,5010.54,4991.3,4933.56,5043.91,5246.81,5059.96,4510.44,4742.07,4598.74,4375.24,4723.89,4947.49,5292.65,4906.09,4956.29,5197,5197,5334.91,5027.56,5026.5,5150.58,5044.29,5217.5,5618.08,5230.95,5007.93,5007.93,5338.97,4991.39,5003.96,5287.43,5395.45,5168.18,5301.06,5117.41,4844.68,4794.58,4870.12,5265.28,5341.68,5219.44,5047.87,4786.75,4396.71,4154.35,4694.29,4604.93,4687.04,5015.28,4661.99,4731.91,4674.66,4541.2,4587.23,4670.5,4671.28,4974.76,4893.62,4684.62,4510.83,4540.23,4576.89,4417.31,4634.24,4651.16,4609.96,4502.71,4552.42,4444.97,4420.31,4411.61,4618.67,4618.67,4891.1,5039.65,4870.41,4991.59,4771.86,4876.21,4956.48,5271.66,5414.12,5952.8,6032.59,5944,6085.69,6098.94,5878.82,5875.92,5916.44,5954.84,6130.66,6109.77,6280.66,6246.23,6002.71,5881.04,5747,5856.19,5520.5,5437.43,5113.64,5203.58,5171.57,5345.45,4912.28,4997.97,5138.1,5418.38,5594.2,5477.95,4882.01,4514.89,4679.88,4727.08,3911.03,4342.75,4918.57,4982.69,5347.2,5660.54,5164.99,4876.98,4868.57,5127.08,4731.04,4104.35,4385.49,3996.81,3926.79,3926.79,4105.8,4137.14,4484.53,4426.98,4743.04,4363.06,4145.94,4051.84,4051.84],"EuroStoxx50":[100,100.37,100.42,101.6,100.81,102.01,102.31,102.26,102.94,102.67,102.63,102.77,102.77,102.91,102.92,102.7,103.29,103.29,104.06,104.13,104.1,104.25,103.87,103.78,103.83,103.17,104.35,103.41,103.12,103.4,103.28,103.57,102.74,103.01,104.41,104.19,103.69,102.41,101.41,102.3,102.13,102.74,101.65,101.57,101.64,102.89,102.67,103.75,103.86,104.33,103.93,103.86,103.97,104.82,104.82,104.65,103.71,103.88,104.2,106.42,106.24,106.83,106.33,106.26,106.4,107.03,107.23,107.21,106.71,107.02,107.98,108.24,107.9,107.65,107.37,108.36,108.11,107.89,108.77,109.09,109.28,109.89,109.01,109.29,109,109.54,109.73,109.25,108.92,108.87,108.24,108.24,108.24,107.03,107.38,107.98,107.99,112.29,112.47,112.33,111.85,111.73,111.73,112.32,112.57,113.88,114.85,114.32,114.54,114.44,113.74,114.18,114.32,114.32,112.53,111.82,112.59,112.27,112.85,112.58,112.58,112.34,112.34,111.78,111.58,111.97,112.75,112.75,111.56,111.4,111.87,112.56,111.24,111.68,111.34,110.66,111.24,112.36,111.77,111.57,111.61,111.23,111.8,111.07,110.98,108.96,108.04,109.61,109.22,109.19,108.67,108.73,109.17,108.75,110.34,110.74,110.68,110.38,109.19,109.87,109.85,108.35,108.39,109.03,109.59,109.65,108.85,108.27,108.27,108.59,108.81,110.1,110.04,110.35,108.87,107.78,106.92,108.31,108.67,109.38,108.67,108.17,107.46,108.47,107.94,108.13,107.93,107.38,106.35,106.84,107.4,108.1,107.68,107.38,107.78,108.22,108.22,109.71,110.26,110.59,110.69,110.35,110.7,110.84,110.66,111.11,111.16,111.05,111,111.59,111.86,112.84,113.09,113.18,112.84,113.43,113.11,113.33,112.96,113.23,113.18,113.14,113.2,113.25,113.62,113.07,113.16,113.28,113.34,112.73,114.17,114.64,114.95,115.32,116.06,115.79,115.83,115.59,114.85,114.73,113.39,112.81,112.2,111.63,111.3,111.9,111.35,111.79,112.35,111.83,112.13,112.41,111.87,112.48,112.69,112.06,110.73,112.26,112.08,111.8,112.16,112.73,112.44,113.01,112.43,111.63,111.76,113.3,112.44,111.52,112.08,111.54,111.54,111.54,111.44,110.63,109.99,109.99,110.17,112.02,113.24,113.52,113.72,113.31,112.85,113.4,113.37,113.69,113.4,113.66,114.54,115.05,115.27,114.36,113.95,114.49,114.35,113.21,113.29,112.29,110.59,109.2,106.56,108.44,106.01,104.4,105.73,104.87,105.78,106.4,107.57,106.97,107.83,107.67,107.73,108.03,108.71,108.55,107.95,106.7,104.36,105.32,105.4,106.01,107.14,107.37,107.65,106.64,106.44,107.17,107.9,106.56,107.1,106.76,105.1,103.52,102.92,104.12,104.57,105.52,105.52,105.52,105.06,104.85,107.66,106.98,107.19,107.94,107.34,108.1,108.23,108.01,109.17,109.58,109.44,109.68,110.27,110.2,109.42,110.05,110.45,111.01,111.01,111.55,110.78,111.45,111.88,111.68,112.05,112.05,111.92,111.93,111.88,111.84,112.76,112.18,112.18,112.6,111.18,110.55,110.35,109.32,107.61,108.02,106.93,108.4,108.91,108.51,108.63,108.6,108.21,109.24,109.1,109.22,110.71,110.02,108.82,107.83,107.97,106.83,108.03,105.76,105.74,106.63,105.64,106.59,105.85,106.92,107.1,108.01,108.25,108.62,109.03,107.43,108.15,108.44,108.26,108.53,109.39,108.97,108.61,108.42,109.34,108.87,110.15,110.72,110.25,110.66,110.66,108.9,109.31,109.34,110,109.66,109.68,107.55,107.03,107.02,105.44,106.02,105.87,106.53,107.09,107.36,107.33,107.59,108.48,108.22,108.49,107.7,106.5,106.57,105.45,104.08,103.46,103.38,103.88,103.95,104.42,104.64,104.99,105.03,105.42,105.74,106.82,107.69,107.05,107.34,107.76,108.29,106.7,107.17,106.38,106.9,105.94,105.01,103.89,104.27,102.55,100.73,100.27,100.77,102.25,101.8,100.81,100.79,100.13,98.59,98.26,99.33,98.4,99.03,98.79,100.37,100.58,100.9,100.99,100.68,101.89,101.63,101.37,100.26,101.23,100.61,100.14,99.84,99.2,97.81,99,98.14,98.48,99.59,99.39,99.45,99.63,99.6,100.92,100.11,98.89,95.61,96.01,94.7,95.9,97.56,97.69,97.07,96.17,95.43,95.78,94.17,94.19,94.19,94.19,94.19,92.2,93.75,93.75,93.75,92.74,95.48,95.22,95.89,96.37,96.55,96.37,95.9,96.3,96.59,96.35,98.4,98.09,97.71,97.69,98.13,99.29,98.48,98.98,99.25,99.17,99.54,99.35,100.92,100.85,98.9,98.43,99.37,100.16,100.52,99.9,101.74,101.85,101.68,102.31,102.45,102.66,102.96,103.25,103.04,103.53,103.96,104.12,104.44,104.36,103.86,103.07,103.72,103.71,104.32,104.9,106.29,106.35,107.01,105.86,105.7,103.76,103.6,104.2,104.28,104.22,105.21,106.27,106.59,107.84,108.04,108.21,107.92,107.26,107.5,107.83,108.23,108.31,108.71,109.16,109.84,109.84,109.84,109.98,109.95,109.61,109.88,109.92,110.32,110.32,109.52,109.94,108.7,106.76,107.27,105.18,105.5,104.24,105.61,106.28,107.93,107.53,105.78,106.3,106.31,104.44,105.18,105.6,105.12,103.52,103.52,102.97,103.59,104.64,104.84,104.79,106.05,106.05,106.76,106.3,106.43,106.07,106.2,108.38,108.44,108.86,108.82,108.47,108.12,108.07,108.05,109.04,109.79,110.11,111.14,111.25,110.74,110.61,110.17,109.91,109.76,109.79,109.93,110.53,109.91,109.32,109.24,109.55,110.89,110.9,110.18,110.63,110.6,108.7,108.82,108.82,105.97,103.93,103.32,103.9,105.95,104.64,104.42,105.38,103.23,103.04,104.5,105.76,105.16,106.56,105.9,104.66,105.12,105.8,105.64,107.08,107.56,107.75,107.37,108.32,109.38,109.71,109.71,109.83,110.39,111.08,111.44,110.44,110.53,110.74,111.52,112.1,111.02,110.87,110.27,110.87,111.3,112.04,110.44,107.14,107.27,108.19,108.96,107.75,108.67,109.67,112.06,111.63,112.96,112.98,112.64,112.36,113,113.15,113.22,113.67,113.78,113.81,113.7,113.64,113.14,113.75,115.05,115.4,115.79,116.35,116.13,116.04,116.52,116.13,115.79,116.51,116.3,116.03,115.63,115.5,115.74,116.38,116.31,116.54,116.28,116.25,113.84,113.35,114.89,114.51,115.9,115.27,115.25,115.75,116.34,117.12,118.42,117.56,117.36,117.37,118.54,118.55,118.55,118.55,118.55,118.72,117.66,117.66,117.66,118.44,117.79,118,118.42,119.15,118.95,118.64,118.49,118.31,118.47,119.54,119.25,118.94,118.33,117.3,118.63,115.45,116.74,117.28,115.85,114.29,114.93,117.15,118.58,119.45,119.23,119.07,120.09,120.99,120.75,120.57,120.95,120.43,121.33,120,119.29,114.51,112.14,112.3,108.48,104.51,104.8,105.84,107.37,105.58,101.45,92.88,91.34,91.2,79.89,81.17,76.92,79.43,74.89,77.03,80,78.02,85.23,87.89,89.39,85.65,86.81,87.48,84.13,84.39,83.59,87.76,89.7,89.5,90.8,90.8,90.8,91.59,88.15,88.28,90.66,91.33,87.62,88.99,89.54,88.17,90.47,92.04,94.05,91.91,91.91,88.41,90.27,89.26,90.42,91.28,90.52,90.53,88.22,86.64,86.97,91.4,91.11,92.36,92.36,91.2,93.27,94.14,95.77,97.13,95.74,95.74,99.16,102.63,102.38,106.23,105.67,104.24,103.39,98.71,98.99,98.45,101.78,102.56,102.01,102.62,101.75,103.55,100.32,101.04,100.58,101.45,101.52,101.34,104.22,103.41,105.16,104.26,103.15,102.37,103.47,105.15,104.26,106.04,105.64,105.64,106.36,106.89,105.81,105.84,103.93,103.67,103.7,103.59,100.7,99.64,101.96,102.15,102.59,101.71,102.1,102.32,104.59,105.57,104.93,103.74,103.77,103.26,104.14,102.77,102.32,104.58,104.52,105.37,104.56,104.07,102.72,102.88,104.77,103.72,102.35,104.03,102.56,104.36,103.99,104.08,104.11,104.6,104.8,104.11,103.07,99.22,99.32,99.82,99.18,98.47,101.17,100.89,100.25,100.26,100.16,101.08,101.49,101.5,102.2,102.74,103.53,102.93,102.75,100.22,101.87,101.78,101.32,99.84,99.55,100.41,97.47,96.38,93.02,92.91,92.86,94.78,97.27,99.22,100.93,100.57,106.97,108.06,108.84,107.61,107.73,108.8,108.87,109.3,108.36,108.85,108.7,110.11,110.24,110.21,110.74,109.63,110.66,110.53,110.4,111.1,110.81,110.67,110.77,110.56,109.42,109.99,110.54,111.21,111.77,111.3,108.25,109.78,111.1,111.1,111.1,112.23,112.42,112.11,112.11,111.88,111.36,113.35,113.71,114.42,113.65,113.38,113.52,114.3,112.99,113.09,112.86,113.76,113.58,113.08,111.53,112.78,111,111.65,109.28,110.83,112.7,113.31,114.32,114.75,115.06,114.92,114.52,115.25,116,117.21,116.97,116.14,115.55,116.56,116.14,115.8,116.33,115.68,114.15,116.35,116.38,116.54,116.29,115.18,118.13,118.84,119.9,120.71,120.33,120.22,120.88,120.84,121.4,120.44,120.34,120.13,120.3,120.3,121.37,121.88,123.24,123.02,123.86,123.86,123.86,124.63,124.2,124.86,124.89,124.36,124.52,124.81,125.35,126.59,126.18,123.69,124.82,126.02,125.98,126.21,125.93,126.03,125.46,124.76,125.57,123.2,125.65,125.54,126.63,126.29,123.86,123.91,123.91,126.1,125.77,125.73,123.57,125.55,126.37,126.37,126.69,126.55,126.79,127.77,126.8,127.81,128.34,128.04,128.36,128.62,128.57,128.6,128.57,129.53,129.72,130.06,130.32,130.52,128.17,129.08,129.42,127.94,129.4,129.35,128.38,128.93,127.58,128.03,128.2,128.3,127.21,128.02,125.3,127.69,128.49,128.53,128.68,127.33,126.68,123.31,124.19,126.4,127.41,128.98,128.78,127.59,128.79,129.22,128.36,129.22,129.26,130.11,130.61,131.04,131.12,131.45,132.03,132.66,132.77,131.91,131.72,131.5,129.47,130.19,131.1,131.15,131.24,130.89,131.55,131.8,131.72,132.69,132.84,131.9,133.28,132.62,131.12,131.12,130.9,131.51,131.57,130.14,130.89,129.66,126.93,128.62,130.27,131.68,130.53,130.75,127.4,128.08,127.07,126.67,125.44,127.61,125.95,128.64,127.86,127.83,127.29,128.17,130.24,131.3,130.31,130.79,130.96,130.45,131.48,131.47,132.59,132.49,132.9,133.42,134.36,134.86,135.28,136.02,136.95,136.62,136.38,136.51,136.79,137.18,137.68,138.16,138.14,137.6,136.75,136.19,134.47,134.23,134.76,128.37,128.99,127.54,131.18,128.95,128.07,129.86,134.23,132.87,132.1,131.81,131.3,130.09,130.57,131.89,130.62,128.92,131.05,132.37,133.9,133.9,134.6,135.35,134.5,135.16,135.16,135.97,137.1,137.87,135.75,135.16,133.08,134.39,135.49,135.47,134.1,135.04,133.65,133.98,134.96,132.76,127.26,128.01,130.72,131.36,129.86,131.04,132.6,132.53,129.98,128.28,129.34,129.61,131.96,131.74,130.43,127.58,130.07,129.86,129.11,127.89,125.11,125.1,124.72,120.2,124.64,123.18,118.21,119.93,117.45,111.62,110.25,110.03,118.21,114.61,115.73,117.43,117.34,122.09,121.96,122.5,121.85,123.24,121.45,121.27,121.41,122.01,125.63,124.27,122.5,123,124.02,122.98,120.05,119.34,121.11,120.52,120.27,120.16,120.81,120.81,120.81,120.25,122.32,123.3,120.54,117.95,116.81,117.23,118.56,119.37,117.16,118.06,116.93,116.03,113.92,110.71,111.58,114.5,113.42,116.25,115.68,117.44,115.85,114.05,114.79,116.4,114.49,115.42,115.42,119.56,120.59,118.94,118.01,119.13,118.77,118.77,119.49,118.93,116.91,112.98,109.94,109.08,110.88,107.6,107.93,108.92,109.67,108.75,107.86,110.9,111.08,111.41,110.31,108.45,108.24,108.37,105.46,107.41,109.5,110.07,108.97,109.46,108.42,106.62,109.15,110.24,112.61,112.54,112.89,112.89,113.13,112.23,113.25,114.64,116.39,116.39,115.66,117.16,117.85,116.94,117.94,116.62,117.69,117.93,118.55,118.95,119.44,117.9,118.57,117.09,114.83,114.65,115.12,115.34,113.12,112.08,111.81,110.4,108.5,111.26,109.55,109.87,109.93,110.25,112.06,114.46,112.57,111.98,111.17,109.88,109.85,108.83,109.61,107.58,105.11,104.92,104.48,104.69,102.93,104.16,104.91,109.38,108.22,107.77,105.95,105.37,104.85,104.57,105.54,106.15,108.03,108.73,108.96,109.64,109.13,110.74,112.55,113.17,113.14,113.41,113.55,114.6,113.69,112.79,115.77,116.42,117.37,117.02,120.74,121.43,122.03,122.89,121.88,121.74,123.2,122.71,123.36,123.88,124.36,124.38,123.53,123.5,124.45,125.07,124.86,124.19,123.65,123.07,123.09,123.76,123.1,125.14,124.78,120.4,119.41,119.63,119.36,121.54,120.01,119.81,119.81,120.31,119.56,120.85,119.08,119.08,121.86,124.74,124.29,126.12,127.71,127.36,128.69,129.53,130.29,130.49,131.03,131.03,128.52,129.32,130.29,130.36,130.21,131.02,131.15,130.54,130.69,130.94,133.13,133.66,132.01,132.13,132.12,133.41,131.77,133.13,133.05,134.35,134.89,134.19,134.07,133.42,133.18,133.66,131.17,133.34,133.04,132.33,133.11,134.81,135.41,134.31,134.61,134.54,132.76,128.59,131.19,126.65,129.23,127.6,129.31,131.26,131.7,132.06,129.66,130.72,130.84,132.82,134.52,135.45,135.32,135.46,134.92,135.27,135.27,135.27,136.02,136.04,136.96,137.82,137.1,137.92,137.91,137.64,138.38,138.17,137.42,136.47,136.8,136.84,136.84,134.81,135.29,134.57,136.24,136.5,135.7,135.19,135.28,135.54,135.49,135.46,135.7,135.7,137.97,137.66,136.3,133.84,134.02,136.15,136.15,134.71,132.4,133.64,135.71,134.76,134.82,134.72,134.9,134.65,135.49,136.47,137.36,137.02,137.95,136.93,136.33,135.69,135.11,134.08,134.36,135.14,136.38,136.69,138.08,138.06,137.83,136.57,132.56,132.98,133.61,134.55,136.87,137.85,138.12,136.76,137.16,136.93,137.29,137.84,137.58,137.84,136.42,139.6,140.2,140.35,140.35,136.12,135.12,136.01,136.15,134.62,135.52,137.61,135.64,135.92,134.62,134.48,132.71,132.24,132.62,133.73,133.93,132.85,132.97,134.78,135.81,135.45,134.88,134.43,134.34,134.01,133.04,132.5,133,133.54,133.16,132.57,134.34,134.82,133.28,133.18,134.22,132.23,132.06,130.81,129.61,129.69,130.63,131.04,129.88,128.56,128.69,128.69,130.09,129.09,132,131.86,131.78,129.83,130.26,130.34,128.88,128.39,126.33,126.87,127.61,127.86,127.11,126.01,126.45,127.48,128.44,130.88,131.04,130.54,130.37,131.16,132.75,131.75,132.85,134.71,135.46,135.05,136.25,136.31,135.98,136.61,136.9,137.24,136.68,136.48,137.19,137.56,138.69,138.58,139.77,140.73,140.43,141.98,142.51,142.4,142.2,142.48,142.8,141.92,142.36,142.31,142.03,141.93,141.93,141.93,142.14,141.7,141.93,141.93,139.62,140.44,140.11,140.8,140.22,140.28,139.44,140.63,139.83,139.57,138.21,139.78,139.65,140.63,140.18,143.26,143.83,145.5,145.63,146.36,145.91,145.6,146.1,146.13,147.24,146.87,147.87,148.03,148.99,147.19,147.82,148.89,149.59,149.51,149.42,149.89,152.41,152.95,152.69,153.36,153.3,153.11,153.65,154.21,153.59,154.29,156.14,155.73,154.76,156.42,156.96,156.73,156.51,156.41,157.2,156.96,158.59,157.92,158.33,158.96,159.51,159.57,159.57,159.57,158.27,159.12,159.17,157.41,158.39,156.66,156.97,155.9,155.53,156.46,154.34,154.25,154.96,154.38,154.96,157.2,156.63,155.03,157.16,156.35,154.47,154.47,153.51,154.48,155.6,157.45,158.15,158.15,159.62,159.43,159.47,160.11,159.22,158.96,158.96,158.42,157.74,158.13,158.06,158.81,157.9,155.79,156.39,156.43,157.06,155.48,158.07,159.12,158.56,157.46,155.85,158.03,154.92,151.9,153.19,154.29,153.35,155.31,154.04,155.41,154.94,154.31,153.89,153.62,154.75,154.01,155.87,156.55,156.3,156,153.92,155.66,156.2,158.3,156.42,155.31,153.54,152.87,151.52,153.73,154.34,152.61,151.02,152.63,151.15,151.96,152.96,152.96,145.61,143.5,143.61,146.53,146.55,146.75,146.65,147.37,148.4,150.91,151.94,152.91,152.48,153.35,153.34,154.1,153.7,153.77,154.22,155.89,155.63,156.1,154.2,152.18,151.14,148.72,150,149.01,149.53,151.11,152.05,151.54,152.58,151.78,155.17,152.91,153.36,155.09,154.34,157.97,159.06,156.96,155.51,155.79,154.48,155.53,156,155.35,156.4,156.02,157.07,158.23,155.27,154.08,155.29,156.52,155.1,155.04,154.52,154.92,155.16,156,155.38,153.36,151.54,153.11,152.3,152.88,150.69,152.3,150.76,152.37,148.93,148.8,151.72,150.51,150.37,149.14,148.46,149.28,150.33,150.66,149.48,148.57,149.37,150.81,152.14,153.13,154.41,155.43,156.25,156.49,155.43,155.67,155.86,155.94,155.28,155.14,155.61,153.15,152.62,152.33,152.33,152.33,152.33,153.77,152.84,152.84,152.84,152.91,156.53,157.32,156.83,157.51,156.23,155.51,156.33,157.96,160.3,161.6,162.11,162.16,163.41,163.77,163.83,162.86,163.09,164.19,165.81,165.95,163.79,165.25,165.46,168.14,167.16,168.19,169.22,169.68,172.66,172.43,173.26,173.7,171.42,171.42,171.85,171.19,171.01,173.52,171.78,171.5,173.92,169.1,172.3,173.28,171.65,169.09,166.67,168.23,167.25,169.63,170.93,172.17,172.87,171.1,170.25,170,171.86,169.87,168.91,167.35,164.74,167,166.49,160.5,153.13,146.16,149.84,145.09,151.26,150.27,154.17,156.02,155.9,154.92,154.92,154.92,155.74,160.05,160.56,161.78,162.3,162.03,161.98,161.98,165.9,165.83,165.21,164.17,166.02,166.67,169.26,170.01,169.61,169.88,170.37,170.36,171.22,171.21,170.27,167.19,169.36,169.99,168.82,168.82,168.45,168.11,168.74,169.66,169.83,170.45,170.45,169.99,169.29,168.27,166.06,167.61,166.01,165.33,163.13,164.28,163.91,166.27,164.86,164.61,167.17,166.47,165.81,166.95,167.72,166.01,167.67,168.62,170.94,170.7,168.98,168.59,168.06,166.3,168.79,168.22,167.71,166.06,167.75,168.1,168,167.54,168.85,169.29,166.99,166.99,164.55,164.78,165.21,167.37,167.86,167.36,167.49,169.13,170.59,171.03,170.59,172.12,171.77,171.45,172.27,170.88,168.99,169.29,169.4,167.99,168.47,166.08,167.15,167.83,166.93,168.34,168.52,168.29,169.09,169.21,170.77,168.63,168.55,171.28,171.34,170.82,171.77,171.53,170.91,172.63,172.86,173.58,175.19,177.22,177.4,176.68,176.21,177.34,176.58,173.62,174.78,174.28,175.94,177.41,176.01,178.32,178.51,177.01,177.93,178.12,179.27,179.06,179.1,178.89,177.73,178.27,177.67,177.95,176.13,174.73,177.8,179.73,181.66,180.26,178.72,177.07,173.73,173.96,174.84,173.12,173.54,174.96,177.53,177.45,177.92,177.9,178.49,178.75,179.49,179.67,179.72,179.49,179.17,180.61,179.57,180.57,179.48,178.34,180.23,180.81,180.29,180.47,180.47,180.47,180.47,180.54,181.94,181.94,181.94,185.94,186.2,185.94,185.33,188.26,188.85,189.27,188.49,189.63,189.26,186.01,184.95,184.66,186.96,186.71,187.01,188.17,186.24,184.94,186.7,188.57,188.19,187.41,186,188.29,190.19,189.81,189.46,188.69,187.87,187.67,189.02,191.58,190.21,192.46,191.91,192,193.78,193.41,192.68,187.93,181.17,184.28,181.52,179.54,178.45,183.23,181.89,180.45,179.44,180.14,181.09,180.08,176.21,172.68,174.97,175.19,177.33,174.71,172.82,173.95,174.83,179.95,178.7,178.7,178.7,176.82,185.62,185.08,186.02,185.35,187.85,186.46,186.24,190.15,187.79,186.15,185.39,185.03,184.68,183.95,183.19,182.58,184.62,184.62,180.92,184.24,189.19,187.48,185.56,185.05,182.32,183.98,183.98,182.93,183.6,183.66,187.59,187.09,188.95,188.95,190.35,190.55,190.07,189.92,189.43,191.72,190.02,191.58,190.28,190.29,189.9,188.65,190.12,194.23,195.54,196.42,197.76,198.48,197.54,198.11,195.57,195.08,196.73,195.29,195.61,198.63,197.2,199.65,201.29,200.83,198.38,194.77,197.26,196.81,196.84,197.13,196.67,197.24,195.58,195.47,197.3,198.29,194.93,197.15,197.19,197.42,196.15,199.15,199.57,201.72,203.61,203.31,204.11,204.78,205.15,205.64,205.1,205.46,205.27,204.99,203.03,202.29,201.58,202.85,202.4,202.64,203.11,201.67,203.58,201.52,199.92,199.7,200.35,200.67,201.02,201.31,198.12,196.78,198.54,196.51,195.76,196.7,198.47,195.75,198.32,198.53,197.75,196.89,197.84,197.79,198.39,196.78,193.84,195.82,195.94,196.88,194,192.31,193.78,194.65,193.58,194.31,193.62,194.75,192.88,192.16,194.85,191.07,190.48,191.98,193.51,193.6,194.84,192.46,193.86,192.87,196.68,195.6,193.69,197.45,198.63,200.68,200.86,200.48,199.27,194.99,193.18,191.91,186.51,190.67,188.45,185.02,188.8,191.14,191.23,192.65,194.95,195.27,194.66,194.25,193.79,193.79],"HSCEI":[null,100,98.29,98.5,98.36,96.06,95.97,95.03,94.08,94.57,93.23,93.05,93.05,93.05,94.25,94.37,95.21,95.21,95.86,95.67,97.27,97.4,97.31,97.94,98.64,98.53,99.18,97.95,98.32,99.34,99.23,98.46,98.57,98.9,98.73,99.86,99.35,99.35,99.35,98.87,98.26,98.13,99.72,99.78,100.89,102.1,102.61,103.95,103.92,105.76,105.95,104.99,105.85,105.48,106.79,106.62,105.58,104.69,104.36,104.26,103.84,102.8,103.07,103.67,104.18,102.31,102.04,103.96,104.53,104.1,106.67,106.54,107.26,107.87,105.97,106.28,106.18,105.01,105.65,105.77,104.94,104.11,104.53,104.53,105.04,104.14,104.11,103.91,103.02,103.45,103.41,103.41,103.41,101.78,101.17,101.91,101.85,102.43,104.1,104.56,103.99,103.57,103.57,103.1,103.1,102.23,100.59,101.16,102.65,103.64,103.95,104.2,105.9,105.73,105.22,104.09,104.05,105.13,105.34,105.3,107.13,107.21,107.61,107.61,107.45,107.62,108.09,107.39,107.48,107.53,107.92,107.34,106.26,106.67,106.56,104.85,105.24,106.62,106.09,105.33,105.42,105.7,106.72,106.39,105.47,105.72,105.04,105.52,104.44,105.2,104.85,103.89,103.51,105.56,106.58,108.2,108.72,109.27,108.99,110.06,109.92,109.31,109.66,109.27,109.76,110.03,109,109.73,111.72,112.03,111.49,111.5,112.02,112.28,111.09,109.26,107.14,108.51,108.82,109.63,109.46,108.37,108.95,111.02,111.02,111.99,114.39,114.94,114.47,115.27,114.47,114.37,113.32,113.41,112.78,112.47,112.99,113.71,113.92,113.37,112.5,112.16,113.46,112.75,113.23,113.48,112.58,110.58,111.15,111.83,110.2,110.56,110.56,114.57,115.5,115.5,116.12,115.38,115.72,115.64,116.54,116.74,117.58,117.23,117.77,115.09,117.13,116.45,115.58,116.47,115.99,117.99,117.18,116.62,117.92,117.54,117.58,116.79,118.01,117.31,119.02,119.03,118.41,117.57,115.65,116.88,117.64,116.93,120.33,121.19,118.94,120.68,119.3,118.62,118.04,116.29,116.03,116.72,116.38,113.12,113,114.41,115.85,114.64,116.74,116.86,115.18,115.68,116.96,116.6,117.52,118.09,118.09,118.09,117.73,118.4,118.66,122.3,122.51,123.67,123.75,123.99,124.2,124.54,124.6,126.36,126.37,129.58,130.41,132.7,133.56,133.81,136.71,138.03,135.67,139.08,138.42,135.69,137.43,136.14,137.2,136.6,128.56,126,125.46,120.61,120.6,121.65,124.25,127.03,127.03,127.03,125.63,128.57,126.96,129.05,130.06,128.16,125.48,125.95,123.67,121.52,124.76,123.43,125,125.98,128.67,129.17,128.54,128.9,128.43,128.3,127.66,126.89,125.94,122.91,123.61,124.66,121.62,121.59,121.59,121.59,122.99,120.16,120.16,121.28,122.35,124.89,124.9,124.53,124.25,121.69,120.6,121.46,124.04,122.16,121.61,124.09,122.56,121.09,122.28,124.96,124.96,123.57,121.8,120.5,121.27,123.07,123.49,123.98,125.11,127.12,126.07,126.07,124.43,125.2,125.15,125.15,122.53,123.15,122.09,122.77,121.19,119.27,121.39,121.81,124.14,124.23,124.48,125.74,123.29,123.35,123.7,121.97,121.11,120.29,120.29,116.47,116.6,115.17,114.92,113.59,112.68,110.25,110.14,112.21,112.21,110.18,108.56,107.5,107.65,109.12,109.7,108.01,108.97,108.9,108.48,107.33,107.2,106.64,108.26,108.75,111.21,112.22,111.69,111.95,111.94,111.72,111.2,108.77,108.37,108.45,110.12,110.47,111.67,110.9,109.11,108.88,106.76,106.2,106.55,107.75,108.81,109.95,109.59,109.24,111.97,112.46,112.31,111.14,110.21,109.58,110.36,107.88,107.2,107.01,105.73,104.71,103.76,106.44,107.17,106.02,106.98,108.85,109.37,111.75,109.72,109.72,111.33,110.85,111.65,111.65,108.98,109.31,106.89,106.71,105.32,105.6,105.82,102.28,104.37,102.8,103.35,103.35,102.72,103.59,106.31,103.72,103.63,103.13,101.93,101.47,101.33,102.74,104.17,108.31,106.86,107.75,107.84,108.47,105.71,105.8,106.19,105.44,106.97,107.25,107.74,106.06,106.26,105.86,105.28,106.62,106.56,107.77,107.27,107.64,110.28,110.54,109.01,106.21,105.08,104.11,103.82,105.57,106.98,104.98,104.9,103.67,103.32,102.26,102.36,101.98,101.98,101.98,101.25,101.26,102.6,99.65,99.67,101.64,102.59,102.69,104.97,105.34,105.95,104.3,106.43,106.97,106.53,107.79,108.56,107.56,107.73,108.34,110.19,110.28,110.13,110.43,111.83,112.12,111.84,111.84,111.84,111.84,111.03,111.64,111.92,113.49,113.2,110.84,112.98,112.66,113.8,114.57,115.8,117.87,116.98,116.11,115.2,116.61,117.3,117.38,117.47,116.13,113.06,114.28,116.2,115.58,116,116.62,118.31,118.43,117.81,116.99,116.72,113.82,113.82,114.57,114.46,115.32,117.12,117.01,118.62,118.49,118.49,119.51,119.73,119.21,117.74,118.16,117.88,119.79,120.08,119.26,119.26,119.26,118.88,118.2,116.56,116.65,117.94,116.97,116.97,117.11,117.3,113.84,114.12,112.46,109.9,110.77,110.77,109.08,109.49,109.56,108.32,107.76,107.77,107.46,105.4,105.85,105.42,105.56,105.29,105.9,105.26,105.7,104.8,104.83,104.73,104.73,106.68,107.62,106.35,106.13,105.59,105.68,106.48,109.09,110.69,110.68,111,108.86,109.1,110.43,110.27,110.27,111.28,110.69,110.59,110.41,108.69,107.93,108.45,109.28,109.33,109.84,110.11,109.93,109.29,110.55,109.14,109.55,110.04,110.77,109.98,109.25,109.63,108.18,107.64,104.87,102.17,101.46,101.27,101.76,101.28,101.32,99.78,99.98,100.36,100.98,102.44,102.68,103.13,102.58,103.31,101.48,101.3,101.14,101.26,102.18,102.39,101.7,104.26,105.23,105.7,105.57,105.43,107.06,107.34,108.31,107.7,106.43,106.19,105.24,105.14,104.26,104.08,103.05,103.49,102.85,103.37,103.37,103.19,103.58,102.83,102.83,103.38,103.05,103.55,105.92,106.48,106.41,106.73,107.3,106.81,106.84,106.68,105.92,106.74,106.06,107.11,106.88,106.19,106.74,107.65,109.58,110.23,110.06,110.82,110.28,107.56,108.34,106.6,105.67,105.64,106.98,108.4,107.62,105.9,106.47,107.71,107.59,107.62,107.03,104.4,105.03,104.94,103.91,104.6,105.46,105.47,105.34,106.43,107.57,109.83,109.23,111.12,111.72,111.33,111.78,112.01,111.84,111.84,111.84,113.44,113.76,113.18,114.72,114.04,113.15,113.49,112.28,114.32,114.18,115.49,115.07,114.47,114.8,115.73,114.83,111.17,113.24,110.99,111.23,111.23,111.23,107.61,104.63,103.78,104.06,105.75,106.34,109.08,108.48,107.97,109.53,110.3,109.8,110.09,111.04,109.5,110.55,110.6,109.35,107.1,107.21,106.42,107.35,104.4,106.25,106.25,106.63,108.72,105.97,101.18,102.89,102.05,98.56,97.79,93.51,93.39,89.18,86.74,92.41,88.69,93.07,96.57,95.74,96.32,95.28,97.23,95.31,96.54,96.18,97.81,99.79,98.12,99.42,99.42,99.42,99.79,98.55,98.02,99.47,99.56,97.44,98,98.34,97.85,100.08,101.17,101.75,101.75,101.75,97.27,98.28,99.39,98.95,100,101.24,99.64,99.67,98.17,98.04,98.57,100.16,100.3,99.82,95.53,95.93,97.24,96.95,96.79,96.89,99.65,100.08,101.01,101.01,102.01,101.43,102.57,102.79,100.78,99.64,97.85,100,100.42,100.49,101.08,100.11,101.27,100.7,100.7,99.85,98.88,98.89,98.89,101.91,103.8,108.7,107.42,108.92,109.26,106.82,107.17,105.45,105.3,102.7,103.4,104.33,105.85,103.81,104.63,102.16,102.1,102.88,103.21,102.32,101.74,101.67,103.4,103.94,103.39,101.98,101.24,102.89,103.53,103.82,104.04,105.25,105.65,104.51,102.92,103.49,104.75,104.3,104.38,103.38,103.19,101.25,101.47,101.35,100.73,100.16,98.95,99.62,98.59,98.13,98.83,99.38,99.61,99.78,98.62,99.34,97.69,97.05,96.87,94.97,94.27,95.09,94.06,95.23,95.23,95.23,95.74,96.64,97.58,97.53,97.47,100.11,100.11,100.54,98.93,100.48,101.12,101.22,102.13,102.2,102.61,102.61,101.37,100.97,100.89,98.91,100.7,102.06,102.34,106.19,106.38,107.75,107.29,106.82,107.21,106.86,107.21,106.91,107.82,106.97,106.95,108.09,107.55,106.99,108.45,109.35,106.88,108.02,107.15,107.28,107.67,106.13,105.49,106.29,105.55,105.92,105.83,105.39,106.02,106.87,106.24,105.41,105.23,106.23,105.7,105.7,104.49,105.89,108.06,108.82,108.66,109.18,110.46,109.41,111.02,112.08,113.68,113.35,114.5,114.72,116.16,118.91,121.09,120.49,118.34,121.21,118.52,118.07,114.86,113.59,116.07,117.64,118.08,117.18,117.16,117.15,117.58,119.68,120.39,120.39,120.39,121.97,123.92,122.03,122.69,120.53,120.69,116.64,118.74,113.98,116.07,115.13,118.22,114.77,114.43,111.62,111.2,112.08,114.92,113.22,112.93,114.81,115.11,116.24,114.35,114.58,112.6,109.93,108.88,111.13,110.89,111.68,111.19,113.68,113.68,113.68,113.68,112.19,112.58,111.24,110.2,109.96,111.46,110.52,111.75,112.41,112.34,110.34,110.86,112.16,111.28,111.3,111.62,111.98,109.7,108.56,109.1,108.65,109,108.42,107.94,105.71,106.98,104.78,105.44,106.44,107.97,107.97,107.85,108.46,107.84,109.37,110.01,109.94,109.38,110.35,111.38,110.98,109.72,109.5,108.92,108.73,108.48,108.6,108.95,108.95,108.12,107.04,107.31,107.89,106.89,106.1,108.17,108.2,110.24,110.09,109.01,108.06,108.06,105.55,104.12,104.07,102.86,99.54,100.18,100.79,102.49,102,103.1,102.89,100.92,99.97,99.63,101.4,99.71,94.8,89.98,91.92,95.42,93.57,94.62,94.45,95.45,94.21,93.98,94.39,96.26,96.76,95.92,95.03,93.89,91.79,92.73,90.35,88.59,89.34,92.2,91.97,90.57,90.78,91.16,93.07,93.95,94.66,94.16,94.97,95.95,95.76,93.06,95.12,93.63,92.03,90.56,89.24,90.6,87.54,87.56,87.56,88.51,87.2,86.99,88.37,88.78,88.43,88.43,86.35,86.3,85.25,88.3,88.93,91.2,89.68,89.68,89.68,90.86,90.91,92.58,94.01,93.98,94.82,94.47,93.83,92.15,91.74,90.82,90.18,89.82,89.76,90.73,89.39,89.11,89.24,90.3,91.69,92.36,92.07,93.49,93.16,91.57,90.91,90.49,89.46,89.13,89.28,86.91,86.12,84.8,85.39,86.2,85.69,83.85,86.41,86.37,87.74,86.93,86.66,85.31,84.55,84.61,83.28,81.5,82.5,83.05,83.14,83.12,83.12,83.04,82.07,82.05,83.47,82.98,82.9,81.23,81.77,83.41,84.77,84.81,87.28,87.17,86.69,85.77,85.62,85.55,88.79,89.05,87.74,86.17,86.26,84.02,83.2,84.62,84.62,84.62,84.62,86.99,87.04,86.27,88.4,89.08,89.02,87.34,86.42,87.95,88.28,86.52,85.69,83.81,84.29,81.38,80.99,81.31,81.61,80.14,80.06,77.9,75.12,73.35,72.86,73.53,71.55,66.43,62.06,69.82,75.07,74.65,73.41,76.39,77.37,76.29,73.81,74.95,76.14,77.11,76.27,76.38,78.75,78.75,77.11,75.96,75.91,73.05,73.62,74.13,74.84,74.84,74.84,72.64,71.93,70.55,70.66,67.74,68.38,68.77,70.11,73.96,73.96,73.64,72.33,72.13,69.01,69.01,67.47,68.6,66.83,68.98,69.18,71.71,71.84,69.92,72.16,71.16,69.75,69.91,69.69,71.77,73.52,75.16,74.44,73.65,73.65,76,75.68,77.82,77.08,77.11,74.39,74.32,75.53,73.57,74.66,74.99,76.51,74.33,75.63,77.31,79.22,79.99,77.98,77.69,77.69,77.5,77.45,76.47,76.4,76.53,74.19,72.88,72.41,72.21,70.51,72.65,71.92,72.75,71.95,72.02,71.72,72.81,71.86,71.77,69.78,69.69,67.92,68.27,69.72,69.95,69.13,68.86,67.33,69.15,69.49,69.06,68.18,68.46,67.9,68.1,67.85,67.38,66.54,69.41,70.14,69.64,69.32,69.57,68.32,67.62,66.66,66.44,66,65.23,67.17,67.17,67.22,65.57,65.96,65.07,64.23,64.91,63.51,62.79,61.96,62.2,62.33,60.38,59.91,59.93,59.35,59.35,63.08,62.68,61.56,59.59,58.06,57.69,56.35,57.05,57.09,58.33,56.73,55.86,55.91,51.83,52.5,52.87,53.13,50.96,50.05,52.79,54.27,52.4,55.56,57.12,56.78,56.09,54.9,59.46,60.6,63.53,63.09,62.23,62.07,60.82,59.8,60.25,60.73,60.51,59.51,63.2,64.6,64.7,64.54,67.96,67.42,65.19,67.56,69.26,67.17,67.44,67.92,66.8,67.24,66.93,65.59,65.87,68.06,67.32,67.32,67.32,68.63,67.85,67.95,67.95,69.25,71.6,72.68,72.39,73.84,73.61,74.09,74.1,74.9,74.49,74.12,74.39,74.11,75.84,75.84,75.84,75.84,78.1,78.78,75.96,75.24,76.62,76.06,74.86,72.86,73.29,72.85,74.12,72.22,72.4,72.06,71.12,71.85,70.85,71.58,70.18,69.24,69.52,67.93,67.59,66.7,70.07,69.49,70.32,70.3,70.05,68.17,67.39,65.32,66.78,65.25,66.48,65.69,67.04,65.56,66.37,67.29,69.28,68.86,67.38,68.2,69.71,70.15,70.62,70.33,69.67,69.67,69.86,69.86,69.86,70.43,69.58,69.67,70.07,71.51,70.97,69.81,69.88,68.55,68.23,66.9,67.43,67.65,67.92,67.92,67.7,66.78,68.09,68.89,69.9,68.25,67.73,67.85,67.53,68.71,68.8,67.25,68.05,66.82,67.83,66.92,65.65,64.18,64.18,63.35,63.68,62.46,62.32,65.14,65.5,65.66,66.29,66.28,66.77,66.74,67.07,66.65,68.63,69.24,68.67,67.44,65.93,65.93,64.8,64.57,65.92,66.08,65.13,65.11,66.79,67.02,65.77,63.52,62.82,63.19,63.8,64.63,66.31,66.47,66.47,64.86,64.67,64.49,65.01,63.55,66.93,66.37,67.6,69,69.92,69.46,67.59,67.41,68.23,68.24,66.76,67.02,67.17,66.28,65.1,64.52,63.57,63.77,62.29,61.11,61.79,61.99,63.52,62.58,63.3,64.72,64.42,64.17,64.17,66.21,64.82,64.89,63.99,63.99,63.83,63.44,63.19,63.59,63.94,62.93,63.19,62.64,61.81,63.46,62.12,61.11,61.51,60.71,62.31,62.31,60.29,59.61,59.67,60.54,60.79,61.34,62.15,63.51,61.98,61.31,61.74,61.57,60.04,59.5,59.5,58.77,59.32,59.38,60.59,60.4,59.4,59.38,59.9,61.33,62.65,61.69,61.21,61.11,59.8,60.69,60.44,62.87,61.99,60.54,61.85,61.58,61.56,62.54,61.22,61.06,60.37,58.97,59.36,58.39,57.8,56.85,57.4,56.91,56.73,56.07,56.9,56.25,56.48,57.77,57.1,56.68,56.88,56.95,55.62,55.62,55.62,56.79,58.42,58.46,57.48,57.04,57.25,56.82,55.54,55.23,54.94,55.68,55.55,55.19,54.15,52.02,52.41,51.96,50.69,52.1,54.25,55.42,54.32,54.81,53.46,52.64,52.93,52.89,52.87,55.47,54.94,54.32,53.78,53.78,53.78,54.58,54.83,56.33,55.58,55.93,57.18,58.36,58.42,58,58.85,57.65,57.54,58.06,57.89,56.37,57.49,56.89,57.32,58.26,60.29,60.12,59.86,58.98,59.26,58.58,58.82,59.84,58.35,58.32,59.03,58.05,58.89,58.89,58.89,60.4,59.54,59.54,59.42,59.48,59.74,60.97,60.84,59.58,59.35,58.21,58.27,58.82,58.24,59.09,60.34,61.82,62.02,63.54,63.67,63.58,63.58,65.23,66.35,66.6,66.14,65.43,66.48,68.09,68.52,68.32,68.32,69.63,70.27,70.58,69.12,69.09,67.91,66.94,67.78,67.76,66.45,65.49,64.78,66.19,66.42,66.3,66.43,65.97,65.97,65.38,64.44,65.08,64.6,64.59,64.53,66.76,66.44,65.26,65.27,65.51,65.64,64.09,64.17,64.17,64.6,65.42,65.57,64.68,63.69,63.6,63.35,64.57,66.2,65.08,64.01,63.82,63.91,62.48,63.38,62.78,62.25,60.97,60.91,61.62,60.67,61.89,61.68,60.55,59.55,59.31,60.13,60.21,60.98,61.1,61.3,61.06,61.16,62.44,63.09,62.78,62.24,63.08,63.02,63.63,63.91,63.09,63.31,64.16,62.95,62.87,62.16,61.87,61.87,60.83,61.07,60.63,60.98,61.53,61.72,62.59,62.59,63.9,64.67,64.75,68.04,68.56,71.82,73.98,76.1,76.1,81.49,80.2,82.66,84.42,75.84,74.64,77.23,77.23,76.81,73.75,73.65,72.76,75.72,74.39,74.62,75.78,74.58,74.84,74.9,75.17,73.84,73.61,74.41,74.66,76.58,74.62,76.48,75.61,74.54,72.23,72.26,70.66,70.73,71.52,71.77,71.86,71.29,69.79,69.54,69.43,71.21,70.17,70.4,71.03,71.67,71.8,71.08,72.32,74.59,74.04,73.46,74.59,72.83,72.28,72.01,72.77,72.48,72.39,73.1,74.02,74.02,74.02,74.03,73.78,73.87,71.85,72.55,72.31,71.44,70.84,70.72,69.9,69.35,70.81,71.05,71.94,72.04,73.33,74.19,72.73,72.6,74.1,74.82,74.81,74.81,74.81,74.81,74.83,77.46,76.68,77.93,78.88,80.53,79.48,81.66,81.1,84.43,84.35,85.89,85.76,84.34,87.83,87.34,86.13,89.11,88.51,85.3,85.32,84.79,87.46,90.58,90.33,88.42,88.73,87.98,87.56,89.97,90.48,93.01,92.86,90.7,88.59,89.69,87.31,87.7,87.94,87.22,86.31,86.52,86.46,85.33,85.33,73.6,75.3,76.37,77.71,79.06,80.72,80.9,78.83,80.03,80.03,80.03,80.57,82.25,81.65,81.89,81.88,81.76,81.84,81.84,83.41,83.41,83.72,83.53,84.11,84.2,86.74,84.98,87.08,86.24,85.82,85.74,87.04,87.77,86.72,86.99,85.51,85.83,85.57,86.74,85.45,84.71,86.34,86.92,88.01,87.45,88.98,88.85,89.84,88.47,87.71,88.47,88.11,87.09,85.23,86.41,87.12,88.78,89.78,89.22,88.8,87.94,87.94,88.42,87.64,87.24,87.24,88.25,87.12,87.84,88.04,88.5,89.96,89.8,89.72,91.07,91.61,91.97,93.65,93.82,92.73,93,92.68,91.59,90.02,89.22,90.12,90.71,90.52,91.02,90.14,90.07,90.36,92.72,92.51,91.6,91.55,91.27,91.34,90.95,92.01,93.72,92.71,91.41,90.36,90.68,92.44,92.3,91.71,90.57,91.78,92.44,93.66,94.53,93.84,94.9,95.1,95.12,97.25,95.83,95.99,94.96,94.15,95.69,95.71,94.28,95.81,96.83,96.83,98.55,97.88,97.01,97.01,96.51,96.58,94.84,93.46,92.01,93.75,93.83,91.33,93.56,94.27,93.47,94.25,94.89,95.94,95.01,95.01,94.72,92.91,93.83,92.96,92.86,94.81,93.92,95.7,95.88,96.67,97.28,95.24,94.53,92.98,92.73,92.66,90.39,92.01,92.81,92.85,92.88,92.52,92.96,93.06,91.49,92.28,93.21,92.05,90.56,90.75,90.54,92.01,90.37,88.75,89.62,89.6,90.2,90.59,90.33,90.34,90.34,90.34,90.11,91.11,90.33,92.92,92.71,93.68,92.61,91.6,91.7,93.43,94.1,94.4,93.91,93.44,92.57,92.16,92.45,92.36,92.83,92.7,93.69,96.4,96.8,94.42,92.02,91.74,91.69,92.15,91.52,92.91,93.66,93.92,92.98,91.54,91.92,91.92,91.92,91.92,90.79,93.2,91.28,91.56,89.32,89.78,88.18,87.24,85.97,85.65,87.44,86.96,88.27,88.21,88.16,87.88,89.34,89.45,89.54,88.12,86.89,84.19,86.13,86.98,85.02,85.67,85.12,84.86,86.19,85.7,85.7,85.7,85.7,87.93,87.27,87.71,87.17,87.88,88.35,90.24,89.63,90.18,90.63,89.2,88.49,88.93,88.73,87.6,89.23,87.98,87.98,88.92,88.47,89.19,90.39,90.08,90.03,90.01,89.95,89.77,88.07,87.13,87.56,87.2,85.89,86.65,86.65,86.92,85.76,84.76,85.39,86.22,88.8,87.12,86.16,85.5,84.53,84.36,84.3,83.27,84.86,84.88,83.5,82.53,80.83,80.83,80.21,78.63,78.69,77.1,75.61,77.07,76.59,76.59,77.14,78.03,79.17,78.74,81.92,81.04,81.47,81.74,82.12,82.94,84.29,82.46,84.94,84.73,83.61,84.64,83.82,84.77,85.49,87.39,87.6,87.27,87.68,86.89,87.19,86.12,86.46,87.37,86.42,85.59,85.39,84.52,85.53,85.66,85.85,86.62,87.5,85.85,85.58,86.48,86.04,86.04,86.27,85.76,85.63,84.97,86.7,85.43,85.1,84.81,83.86,83.57,83.95,83.15,83.16,82.85,83.35,84.51,84.75,83.85,83.77,82.75,83.27,82.88,83.3,83.3,81.38,81.59,82.38,81.91,81.18,82.57,82.78,82.84,82.93,82.12,82.37,82.37,81.38,80.5,77.92,78.6,79.06,78.71,78.96,78.59,79.67,80.12,80.49,81.65,84.81,83.85,83.71,83.76,82.81,81.65,80.44,80.88,80.1,79.41,77.93,76.55,76.29,75.52,74.84,75.94,77.46,78.12,77.79,77.08,76.33,75.59,75.95,76.53,75.99],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[null,100,100.84,101.34,101.35,101.46,102.13,102.08,102.62,102.36,102.27,102.27,102.11,102.14,102.13,100.78,100.62,100.62,100.62,103.15,102.76,102.41,102.41,101.61,101.94,100.73,101.53,100.52,99.04,99.46,100.4,100.75,99.45,98.9,100.32,102.14,102.48,101.96,100.24,100.8,99.57,99.59,99.9,99.55,100.06,99.53,102.01,102.44,101.28,102.32,101.85,101.25,101.34,102.03,102.02,101.97,101.51,100.58,100.65,102.09,102.99,102.49,102.01,101.83,101.36,101.7,103.2,103.36,103.23,103.06,103.13,102.76,102.76,102.42,100.24,100.47,101.4,99.94,101.09,101.16,100.35,99.54,99.93,99.02,99.29,97.9,98.25,98.96,98.69,97.66,97,96.52,96.63,96.96,97.03,97.02,98.02,99.37,100.44,101.54,101.34,101.05,101.65,102.37,102.37,102.37,102.37,104.73,104.46,104.76,105.08,104.67,104.6,104.86,104.31,102.93,103.13,103.59,103.25,103.93,104.3,103.63,103.61,103.59,103.44,104.55,106.22,106.18,105.18,105.2,104.81,105.35,104.8,104.75,104.67,104.4,104.98,105.64,106.5,106.01,105.87,105.98,106.09,106.47,105.97,106.44,105.46,105.58,105.45,105.71,105.25,104.91,105.71,106.31,105.8,105.81,105.91,105.91,105.28,105.39,106.04,105.81,105.16,105.05,105.55,105.7,105.07,104.89,105.21,105.7,105.44,105.03,105.58,105.26,103.91,103.86,103.86,102.85,103.98,103.86,103.72,102.5,102.09,102.04,102.31,101.88,102.4,102.39,101.93,102.69,103.42,103.66,102.69,102.05,101.9,102.11,101.47,102.89,104.11,104.58,104.27,104.81,104.81,106.86,106.92,107.11,106.84,107.38,107.02,106.69,107.19,107.16,107.39,108.52,108.58,108.59,108.92,108.92,109.62,109.92,110.31,111.36,111.89,112.32,112.46,112.91,112.96,114.21,114.79,114.27,114.44,115.86,115.87,115.87,118.02,118.65,118.65,118.7,120.75,120.62,120.38,119.4,117.82,117.81,115.96,117.66,117.9,117.19,118,118.57,118.57,118.71,118.42,118.37,118.96,119.63,120.12,119.53,119.09,116.74,118.43,120.08,120.75,120.37,119.8,119.47,118.72,120.56,120.38,120.51,120.37,120.56,120.76,120.51,120.61,119.94,119.84,119.84,119.84,123.74,124.84,124.84,125.55,125.22,124.82,124.52,124.84,126.09,125.65,125.09,125.33,125.37,126.99,126.03,124.6,124.4,124.39,122.61,121.59,123.63,122.52,119.4,113.76,113.94,115.24,112.56,112.56,111.84,111.36,113,114.34,116.6,115.42,115.66,114.42,115.25,116.62,117.86,116.17,114.36,111.5,110.77,112.75,111.88,112.49,113.02,114.89,115.64,114.64,114.78,114.11,113.08,112.55,112.55,113.66,108.54,109.32,112.22,110.71,111.38,112.94,112.59,112.09,112.23,113.95,113.53,114.12,114.73,114.16,114.02,114.65,114.95,115.01,116.64,116.82,116.67,116.28,117.28,116.95,117.49,118.27,118.27,118.49,118.3,118.3,118.3,118.27,118.49,117.96,118.43,119.8,120.37,120.12,119.59,120.22,120.71,121.09,120.87,119.44,118.11,118.18,118.34,117.7,115.91,116.87,116.71,118.32,118.65,119.11,120.15,119.47,120.04,120.44,120.9,119.7,120.3,119.39,117.28,118.74,119.46,118.53,117.59,117.61,117.24,117.23,117.41,114.82,114.68,114.32,113.43,114.7,116.09,116.85,115.45,116.8,118.96,118.96,119.48,119.99,119.84,119.49,117.9,118.5,119.05,118.9,119.56,118.68,118.73,119.74,118.51,118.58,118.48,119.3,119.2,118.96,117.38,115.06,117.69,116.89,116.82,117.23,116.86,116.97,117.72,117.97,118.98,120.02,120.09,120.28,120.39,120.37,119.54,119.48,118.87,118.38,117.43,117.78,119.31,118.99,120.14,121.57,121.57,123.29,124.62,124.63,125.66,125.66,126.03,126.52,125.27,126.97,127.63,127.76,126.92,126.21,125.2,125.2,123.55,123.74,118.92,119.47,117.24,118.7,120.24,119.28,118.61,119.05,115.87,116.29,111.96,111.52,111.34,112.95,115.39,114.17,117.09,115.28,116.59,116.26,118.37,117.13,117.23,114.81,115,114.78,114.13,114.87,113.62,113.22,113.95,113.95,114.82,115.56,116.74,117.19,117.66,118.84,116,115.39,113.19,114.12,111.7,111.33,113.72,114.84,112.52,113.22,111.16,110.48,107.35,106.16,106.16,100.84,101.74,105.69,105.36,105.36,105.36,105.36,102.98,105.49,106.36,107.53,106.15,107.18,107.18,108.21,107.61,107.4,108.79,109.07,108.56,108.41,108.31,109.36,108.7,108.78,108.21,109.36,109.43,109.94,109.73,109.88,109.24,107.04,107.04,109.83,111.31,111.28,110.02,112.03,112.14,112.82,112.99,112.79,113.33,112.91,113.48,112.57,113.72,114.87,114.37,113.69,112.95,110.68,111.21,113.2,112.08,112.06,112.92,113.62,113.53,113.75,113.75,113.85,110.43,112.8,112.54,110.73,111.63,113.23,113.21,114.3,114.36,114.8,114.56,114.77,114.17,114.29,115.13,116.7,116.98,117.27,116.29,116.87,116.96,117.18,116.86,117.43,117.17,117.17,117.17,117.17,117.17,117.17,117.17,115.41,113.72,112.66,112.36,111.55,110.9,111.54,110.88,111.86,112.14,111.98,112.04,111.34,111.16,111.51,111.92,110.57,110.24,108.45,107.45,107.43,109.37,109.36,109.94,111.26,111.62,111.23,110.72,111.16,111.2,110.4,112.3,112.98,111.91,112.05,111.57,111,112.33,112,114.39,114.52,113.91,114.25,114.48,113.36,113.52,113.36,113.94,114.16,114.16,113.37,113.02,110.79,113.01,112.74,113.82,114.28,114.53,114.01,113.79,114.28,113.29,113.4,111.01,109.07,108.36,108,108.41,108.89,108.89,107.68,108.73,107.42,107.49,108.25,108.85,108.54,108.59,109.03,106.66,107.68,107.81,107.71,108.99,108.55,108.57,108.7,111,111.6,112.22,112.61,113.69,114.55,115.75,115.75,115.82,115.6,116.05,116.23,116.23,116.33,115.92,116.07,115.17,114.53,115.21,114.65,112.35,112.71,112.52,113.64,112.95,113.45,114.75,114.75,116.9,118.3,118.19,118.41,118.7,118.7,119.1,119.76,120.02,120.38,120.94,120.25,120.69,120.29,120.29,122.4,122.68,122.81,123.14,122.82,123.81,122.76,121.82,122.67,123.27,122.62,121.86,121.28,121.67,122.62,123.04,123.38,123.23,122.62,123.86,123.08,121.79,122.66,122.94,123.34,123.24,123.14,123.31,126.46,126.09,126.69,125.99,125.63,125.37,125.4,125.45,125.2,125.94,125.49,124.53,124.53,124.53,124.53,122.15,124.11,122.15,124.97,125.55,125.55,126.47,125.9,125.99,126.56,126.78,125.63,126.5,125.26,125.43,122.88,122.21,123.07,120.96,122.16,120.93,121.52,122.76,125.67,125.43,124.69,124.69,125.61,125.43,124.7,123.83,122.1,123.19,123.6,123.11,123.11,119,118.06,115.54,111.3,112.36,110.98,111.07,112.28,109.23,103.7,104.58,102.21,97.7,91.76,89.5,89.55,88.05,87.14,87.14,88.9,95.24,102.9,98.25,102.07,100.47,99.58,95.1,93.8,93.81,97.79,99.76,101.88,101.84,102.64,100.25,103.38,102.91,101.55,104.74,103.54,101.5,100.75,102.28,101.4,104.14,104.08,104.08,106.3,103.28,103.28,103.28,103.28,103.57,106.23,107.34,107.21,106.69,104.83,105.48,105.99,107.57,108.42,108.19,107.33,109.19,111.97,112.75,115.37,115.17,116.14,117.53,119.04,119.47,120.36,122.01,121.55,121.73,118.3,117.42,113.34,118.88,118.21,117.68,118.33,118.11,118.7,118.62,117.18,118.51,115.79,117.33,116.45,116.58,117.42,119.57,119.05,118.12,118.6,117.34,119.94,118.9,120.79,119.87,119.48,119.59,120.47,119.77,119.77,119.77,119.58,119.27,117.9,117.6,114.28,116.84,118.83,118.52,118.01,117.55,117.55,119.76,120.25,122.39,122.6,121.59,121.34,121.66,120.45,120.66,121,122.64,122.61,122.18,120.46,121.81,121.8,122.38,123.53,122.16,121.55,122.52,121.25,122.32,123.22,124.02,123.47,123.58,122.76,122.97,122.97,122.97,122.9,121.54,122.15,123.77,123.91,122.05,122.05,121.23,122.72,123.36,123.3,124.48,124.34,124.02,124.24,124.37,123.75,123.24,124.61,124.06,124.44,123.57,123.8,123.68,123.63,123.28,122.82,120.96,122.63,122.63,124.74,126.89,128.05,130.76,131.11,133.44,134.35,133.64,136.38,136.95,135.44,134.94,134.38,134.38,137.74,138.43,139.7,140.26,139.15,141.01,141.08,141.13,140.82,139.75,139.33,141.17,140.85,140.3,140.72,140.49,140.86,141.11,140.89,140.63,139.17,139.63,140.39,140.32,141.36,145.12,144.47,144.47,143.49,142.97,142.43,144.71,148.13,148.13,148.26,149.8,151.07,150.13,148.67,150.73,150.15,151.38,150.72,151.73,150.27,150.74,148.44,145.62,147.88,149.3,150.8,149.2,151.5,154.71,155.32,155.62,155.62,155.4,158.37,160.39,159.46,159.17,158.02,158.75,158.75,156.2,158.81,152.48,156.15,154.81,155.6,152.29,151.95,151.31,152.81,152.85,153.77,156.44,156.7,157.51,157.47,159.07,156.83,153.58,152.64,149.53,151.24,153.59,154.68,154.94,153.6,154.71,157.16,158.39,156.33,156.51,156.39,156.7,155.5,156.62,155.93,156.04,156.26,156.27,153.19,150.07,153.65,152.77,153.33,152.62,152.94,152.94,151.67,151.67,151.67,151.67,154.41,154.54,155.39,150.6,148.17,144.49,147.84,146.47,149.54,147.63,147.91,149.07,149.32,150.31,150.78,150.29,153.45,151.92,151.68,152.38,152.97,152.35,152.76,152.47,151.93,152.44,152.39,153.51,154.98,154.19,152.76,152.47,147.45,152.05,152,152,153.01,152.91,151.67,151.56,151.12,151.52,150.55,150.78,149.33,148.02,147.08,150.39,151.18,150.6,148.87,147.41,145.57,144.18,145.02,145.02,145.02,146.52,147.24,145.19,146.25,143.63,146.24,145.51,145.21,145.97,146.45,146.45,146.81,147.77,147.48,147.28,144.89,144.37,145.22,143.61,142.2,144.73,145.99,145.95,146.04,145.51,146.29,147.87,149.77,150.26,153.34,156.13,157.48,158.88,157.97,159.93,160.28,161.45,160.62,159.63,160.56,160.56,157.08,156.03,156.03,159.23,159.19,158.89,155.53,155.04,151.46,149.74,146.46,144.92,145.7,147.65,150.02,148.61,148.14,150.3,153.02,152.79,153.8,154.01,151.13,151.63,150.56,153.22,153.18,151.71,152.1,156.07,155.4,155.4,156.84,155.88,155.33,154.16,153.22,154.12,155.87,156.75,156.91,156.28,155.81,156.59,156.74,156.74,154.25,155.29,151.35,148.89,146.46,147.06,146.1,147.55,147.01,149.79,151.93,151.22,149.7,150.77,149.67,149.82,153.01,150.27,147.07,150.12,150.36,151.6,151.52,150.96,153.02,152.17,151.56,151.56,151.56,154.25,154.41,149.96,149.92,149.92,148.57,151.43,149.97,148.05,149.15,148.75,144.59,146.2,144.88,145.23,142.82,142.19,137.76,140.64,142.14,142.55,144.94,143.4,144.45,143.44,143.63,145.18,145.8,145.8,142.55,141.42,144.56,143.36,142.78,141.66,139.24,139.24,136.71,139.38,139.64,141.32,138.94,139.91,136.79,132.77,130.5,130.12,135.24,132.46,133.22,133.43,135.62,140.31,141.22,141.22,143.31,147.61,147.98,148.19,147.1,148.73,147.54,146.46,145.64,146.01,146.28,143.98,141.55,142.06,141.19,138.63,141.31,143.04,142.62,141.08,142.05,143.28,145.04,142.69,139.98,140.55,138.9,141.33,141.33,141.18,141.18,141.18,141.18,142.15,138.55,137.75,137.99,135.55,139.12,139.75,140.34,141.66,138.99,140.76,142.14,140.81,140.44,140.05,140.98,144.08,143.61,144.54,144.31,146.14,146.95,147.1,148.63,148.69,146.47,142.07,140.18,138.59,139.14,136.67,135.66,138.16,137.66,137.77,139.46,141.45,142.39,141.1,138.94,136.53,137.68,139.1,137.43,139.45,139.59,141.14,138.64,139.39,140.26,141.02,141.02,141.93,145.71,146.36,146.95,145.81,145.58,145.9,146.43,146.35,147.36,145.26,146.04,147.04,148.32,148.71,147.4,146.45,146.45,150.28,151.99,151.97,153.83,152.36,152.29,151.58,149.78,149.05,149.92,150.77,146.76,148.43,147.88,145.61,145.56,145.39,145.43,144.4,147.74,148.53,150.25,150.63,146.44,146.74,145.12,145.12,145.76,143.78,142.94,142.94,139.14,139.88,137.78,139.09,136.54,138,142.09,142.77,143.77,142.74,142.74,138.98,138.96,138.12,142.61,140.95,142.95,143.49,142.17,141.56,142,143.45,144.41,143.95,142.69,145.22,145.71,145.62,145.62,143.18,144.91,146.72,145.9,144.48,148.78,147.2,147.34,147.55,147.03,146.87,147.11,148.01,148.01,149.41,148.89,148.25,147.54,147.23,148.59,146.23,146.45,146.8,145.75,145.16,146.88,146.57,147.16,148.22,147.67,144.91,143.38,139.86,138.91,139.54,138.11,139,139.23,138.66,137.36,137.37,137.37,137.37,135.38,135.92,136.73,136.73,137.79,139.22,139.24,137.5,135.93,137.6,141.03,139,139.78,141.64,143.71,144.21,144.04,144.15,144.41,143.85,143.96,144.25,144.81,145.78,145.74,145.32,145.21,145.66,144.38,145.31,144.77,145.8,144.83,144.93,144.62,142.68,142.68,144.52,144.36,144.48,144.85,144.76,147.01,148.65,149.02,149.73,150.68,148.15,146.52,143.3,143.34,142.19,143.89,141.85,141.85,144.59,144.34,144.16,144.64,144.86,146.78,146.25,147.61,148.39,148.91,146.41,144.62,144.86,145.47,146.99,147.83,148.22,149.99,150.11,150.86,150.59,150.86,150.37,150.52,150.66,149.59,149.81,151.91,153.31,153.49,153.49,153.49,153.49,152.4,153.94,153.3,153.33,154.7,155.96,157.1,158.42,160.95,162.18,163.65,162.97,161.52,162.14,162.75,164.42,164.92,162.6,163.97,165.95,169.6,171.12,168,166.56,169.85,170.74,173.82,176.36,176.27,177.43,175.67,175.76,176.75,175.11,172.57,172.13,171.29,174.74,174.95,174.71,177.68,175.94,175.5,172.52,170.5,169.45,169.52,168.16,170.66,170.51,170.51,171.05,173.17,171.04,170.05,172.14,172.05,171.97,173.14,172.45,174.62,176.23,172.18,169.29,169.47,169.79,170.44,169.53,170.95,170.95,168.77,169.71,167.23,166.48,165.56,166.17,167.7,168.51,169.97,166.48,169.35,169.65,170.21,171.71,172.19,173.4,173.91,174.99,173.67,171.65,170.92,172.54,172.17,174.6,176.52,176.52,174.99,173.84,171.46,170.57,172.03,170.11,170.41,167.78,167.7,167.19,164.44,160.7,163.59,163.16,163.16,167.12,168.12,171.06,170.12,166.66,168.67,168.68,165.46,164.55,163.19,163.52,164.61,161.09,163.15,161.59,162.45,166.36,168.19,168.19,172.18,169.88,169.33,171.86,171.44,171.53,172.12,176.45,175.95,176.8,175.76,175.58,176.1,176.1,177.01,176.07,175.87,175.41,176.28,175.99,174.93,172.54,176.06,172.97,170.07,172.62,172.89,173.33,172.07,173.56,172.45,174.87,177.28,174.46,174.61,175.05,175.33,177.3,176.56,176.16,176.16,176.16,175.24,175.7,175.7,177.73,181.31,184.51,187.28,188.99,187.51,186.76,186.7,189.32,192.39,192.23,190.7,190.75,188.2,189.65,189.86,191.02,189.57,190.34,191.37,190.36,190.14,194.05,194.23,194.23,199.85,198.48,200.87,202.6,202.51,201.95,201.42,205.82,205.82,206.53,206.56,206.4,206.18,210.1,211.14,211.08,211.04,208.45,208.93,204.36,204.24,203.7,204.29,203.76,209.2,210.59,210.59,214.86,215.24,212.75,212.66,214.58,211.45,212.51,209.53,209.72,207.68,209.37,205.26,207.13,209.37,208.37,207.63,208.06,206.53,202.52,199.84,200.46,195.13,197.08,197.68,202.46,198.08,199.69,199.69,202.17,201.48,201.28,201.28,201.28,204.43,201.1,200.43,201.24,200.98,201.91,202.07,204.88,204.18,205.67,205.02,203.29,205.85,203.44,204.78,204.54,202.97,200.32,202.61,204.9,204.45,202.62,203.74,203.64,205.5,206.01,204.65,203.83,204.33,200.58,202.58,203.04,203.37,203.18,204.27,206.21,208.81,207.1,208.37,208.62,210.96,213.62,215.38,215.37,214.68,218.88,220.21,222.27,216.83,216.83,217.28,216.34,211.23,210.9,208.46,208.43,206.12,199.35,198.29,202.51,202.81,205.84,200.7,189.03,165.6,182.54,184.72,183.36,184.38,184.38,190.73,191.84,193.34,200.37,196.82,200.37,199.78,201.15,201.96,200.62,201.56,202,201.95,203.45,203.73,203.65,195.02,192.97,191.57,190.65,190.35,187.51,193.9,192.57,192.57,190.58,191.51,195.59,198.58,198.58,199.73,199.36,204.91,209.67,199.61,203.47,199.03,202.94,203.38,207.05,204.97,206.77,207.31,208.49,208.49,210.1,206.25,204.83,205.21,205.06,202.21,200.59,200.79,199.59,203.23,204.8,206.76,205.73,200.32,200.32,202.54,207.83,207.31,207.94,208.11,207.28,203.84,202.86,203.42,201.2,202.22,201.89,200.18,201.53,204.15,202.36,200.75,201.88,201.13,202.74,206.61,206.76,207.38,205.78,206.15,207.24,207.26,209.77,207.78,207.71,207.22,205.73,204.32,203.73,206.15,205.5,205.99,208.29,212.05,210.01,210.01,210.01,210.01,206.92,211.01,210.47,208.49,206.3,206.3,202.54,202.38,203.05,202.41,204.79,205.45,208.7,210.35,210.21,208.28,205.39,207.49,208.01,208.32,202.78,204.24,204.42,205.65,204.18,204.26,204.26,205.11,207.73,206.09,206.22,206.73,206.17,203.61,204.13,204.13,201.29,200.79,201.39,195.59,198.91,196.52,196.98,198.48,194.18,194.92,193.68,193.82,193.67,195.05,196.86,199.22,198.73,198.73,198.34,197.98,198.88,200.18,198.99,195.41,187.5,187.53,188.07,182.86,177.83,163.91,173.78,166.95,182.19,176.8,178.89,180.39,178.56,180.97,182.83,180.46,180.14,183.55,184.45,187.96,188.67,188.67,189.75,191.89,193.88,193.88,193.88,193.61,194.4,197.42,198.17,201,200.71,198.75,198.74,197.4,197.56,196.35,194.7,195.62,197.57,198.59,198.58,202.32,199.85,197.25,197.13,198.71,197.69,198.68,200.5,201.15,202.26,200.95,199.17,201.68,202.86,204.7,202.61,202.16,201.9,204.2,205,208.38,211.36,213.13,210.49,209.32,209.44,209.57,208.4,208.93,209.63,208.7,208.3,207.72,208.87,208.79,210.05,209.61,209.61,209.38,216.73,220.18,218.23,215.82,214.12,214.01,216.2,214.78,212.1,213.46,214.75,216.14,220.15,220.15,224.88,227.8,224.51,228.35,230.12,229.23,225.77,224.31,224.43,225.35,223.17,223.83,225.46,224.88,222.09,222.73,220.77,224.15,226.46,229.75,228.78,230.77,233.58,235.67,235.67,236.37,235.78,238.48,237.13,239.49,239.49,240.21,240.86,238.76,237.12,236.53,234.52,236.55,240.94,252.39,252.42,251.28,255.74,253.15,253.15,246.61,250.96,254.14,250.48,258.92,259.61,259.56,256.06,259.52,265.91,264.36,270.09,270.19,275.9,275.9,271.09,264.33,267.86,264.66,268.01,267.65,268.81,269.96,265.19,264.91,256.38,255.51,262.28,255.97,255.97,256.15,260.89,264.09,264.54,259.54,259.54,262.5,268.62,265.8,266.27,266.66,266.38,263.99,267.61,264.09,259.96,260.64,257.95,260.61,265.33,265.38,265.02,265.35,267.16,265.98,265,265,265,272.86,276.46,273.54,269.09,273.42,273.42,281.89,286.06,284.85,283.93,282.07,278.95,277.81,282.63,283.46,278.4,280.76,280.89,280.98,280.7,277.19,288.06,285.81,283.31,285.6,296.71,303.48,303.48,303.43,299.75,299.04,297.78,300.81,302.52,299.14,299.14,301.75,308.39,309.29,309.8,305.62,296.26,285.56,290.99,292.8,277.57,285.57,289.66,286.65,283.32,282.95,282.69,290.79,280.96,280.96,271.19,275.06,282.95,282.18,280.96,273.14,268.81,282.89,276.18,279.65,281.18,281.26,296.42,294.24,299.66,297.44,304.68,306.03,313.31,307.83,309.66,312.42,313.67,311.32,314.36,318.68,315.42,315.42,312.09,313.29,313.29,313.29,313.29,330.77,330.13,328.58,330.29,333.07,329.82,323.27,320.15,318.75,314.82,324.72,333.43,343,342.15,342.17,340.56,349.17,352.35,351.3,360.08,355.18,350.53,337.04,344.36,337.85,338.05,347.54,364.9,365.36,367.98,374.04,375.07,380.88,367.38,364.15,380.95,365.13,365.69,368.82,370.99,361.82,367.14,367.11,359.32,351.75,356.61,360.9,353.98,356.61,361.92,351.83,337.65,337.65,348.66,348.04,349.66,340.12,341.81,328.3,323.4,325.68,338.81,335.62,336.68,349.02,345.77,345.36,352.54,352.54,355.46,359.59,361.72,364.39,355.12,343.89,348.58,347.52,344.95,346.68,348.81,348.13,349.57,349.08,348.57,338.62,338.04,342.28,349.54,343.59,342.92,343.6,336.97,334.24,334.19,336.5,337.62,342.27,342.27,342.27,342.27,344.88,349.35,346.79,344.7,351.4,363,359.59,368.21,372.09,368.68,363.45,363.39,363.39,356.79,356.62,339.15,343.88,341.73,337.3,340.18,331.16,330.03,327.38,333.06,336.67,340.38,333.17,332.07,332.07,327.37,321.52,302.35,309.4,318.27,322.42,320.16,321.86,314.07,309.85,310.71,312.92,297.09,297.09,308.71,300.12,302.69,309.06,316.22,317.72,319.18,324.32,315.56,313.87,315.91,312.23],"S&P500":[null,100,99.89,100.54,99.72,100.11,99.94,100.13,100.5,100.25,100.06,100.19,100.19,100.41,99.57,99.55,99.08,99.08,99.92,100.5,100.42,100.77,100.41,100.41,100.7,100.48,100.67,100.67,100.37,100.55,100.18,100.52,100.25,100.91,101.72,101.64,101.56,100.95,100.86,100.89,100.94,101.68,101.46,101.48,101.56,102.14,102.5,103.04,103.45,103.97,103.88,104.06,104.06,104.68,104.57,104.62,104.77,104.88,104.61,106.04,105.42,105.47,105.12,104.82,104.58,104.66,105,105.04,104.69,105.56,105.39,105.25,105.04,103.74,103.94,103.83,103.74,103.63,104.38,104.5,104.8,104.57,104.4,104.45,104.13,104.34,104.25,104.32,104.17,103.78,103.07,103.07,103.96,103.66,103.48,104.26,103.95,105.07,105.71,105.66,105.72,105.52,105.7,105.83,105.69,105.75,106.19,106.19,106.08,106.2,105.97,105.81,106.32,106.25,104.32,104.7,105.41,105.95,106.15,106.41,106.88,106.92,106.92,106.79,106.74,107.55,107.95,107.81,107.51,107.68,107.71,107.62,107.52,108,107.89,107.65,107.68,108.58,107.86,107.79,107.74,107.91,107.95,107.07,108.02,107.09,107.25,107.5,107.5,107.66,106.65,107.33,107.43,107.35,108.13,108.33,108.84,108.83,108.9,109.48,109.47,109.43,109.31,109.63,109.66,109.55,109.41,109.33,109.6,109.65,109.41,109.62,109.8,109.53,109.49,107.91,108.05,109.13,109.08,109.23,107.54,107.35,107.47,108.54,108.17,107.94,108.12,108.17,108.27,108.77,109.39,109.6,109.6,108.78,109.12,109.1,108.94,110.12,110.49,110.57,110.45,110.65,110.81,110.94,111.01,110.67,110.74,110.49,110.5,110.95,111.09,111.5,111.93,112.17,112.31,112.95,112.83,112.62,112.88,113.09,112.9,113,113.19,113.27,113.35,113.39,113.97,113.52,113.7,113.17,113.32,114.23,113.87,113.97,114.15,114.18,114.53,114.68,114.65,114.82,114.39,114.28,114.4,114.13,113.5,114.43,114.13,114.28,115.03,114.94,114.94,115.18,115.13,116.26,116.22,117.17,116.94,116.81,116.38,116.36,116.7,117.35,117.72,117.91,117.85,117.37,118.42,119.06,118.67,118.58,118.81,118.76,118.76,118.63,118.72,118.94,118.33,119.31,120.07,120.56,121.4,121.61,121.76,121.63,122.48,123.31,123.31,122.88,124.03,123.83,124.38,125.38,125.65,125.58,125.66,127.14,126.29,124.91,124.97,124.89,122.24,117.23,119.28,118.68,114.23,115.93,117.55,117.85,119.43,120.87,120.92,120.92,120.21,119.55,119.67,121.59,123.02,121.45,120.11,118.51,119.11,120.42,120.74,120.68,121.22,123.33,123.17,122.38,121.68,121.59,121.8,120.07,120.24,120.02,117,114.55,117.66,115.63,115.29,116.88,116.88,114.27,115.71,117.05,117.85,115.27,115.65,117.59,116.94,117.9,117.56,118.51,119.78,119.88,119.19,118.17,118.18,116.6,116.81,118.03,118.16,117.19,117.49,116.65,116.38,117.87,118.28,118.25,119.4,120.51,120.72,120.83,120,120.49,120.38,120.07,120.95,120.58,120.97,120.72,120.44,120.44,119.05,120.56,119.73,121.03,121.57,121.65,122.7,122.61,122.99,123.12,123.34,122.84,123.14,123.02,122.76,122.26,122.47,121.7,121.92,120.25,120.51,119.48,120.22,120.31,120.68,120.08,120.08,121.11,122.14,123.22,123.65,122.77,123.84,123.98,123.85,124.34,124.61,124.12,124,124.23,124.82,125.96,125.58,124.75,124.03,124.64,124.51,125.12,125.71,126.15,126.51,126.47,126.29,125.39,124.89,125.69,124.73,125.72,126.14,126.44,126.71,126.66,126.44,127.23,128.2,128.24,128.97,128.4,128.41,128.41,128.2,127.84,127.37,127.09,127.33,127.81,127.85,128.53,128.57,127.85,128.54,128.7,129.71,129.66,129.2,129.03,128.61,128.96,128.96,129.43,129.38,129.47,128.42,127.71,127.66,127.48,123.29,120.75,122.46,121.74,124.36,124.33,122.54,122.49,121.97,121.29,117.55,119.74,117.67,116.89,118.73,120.01,121.28,120.51,121.19,121.95,124.53,124.22,123.08,120.65,120.48,119.56,120.83,121.1,119.08,116.92,117.28,117.28,116.51,118.32,118.7,121.43,121.17,122.16,123.49,119.5,119.5,119.31,116.53,116.74,116.7,117.33,117.3,115.07,112.68,112.69,110.95,109.2,106.95,104.05,104.05,109.21,110.15,110.01,110.95,111.09,108.34,112.06,112.84,113.94,114.4,114.92,114.9,114.3,115.52,115.78,116.66,118.2,118.2,116.52,116.78,116.94,117.93,117.01,116.84,118.66,119.68,119.78,120.59,121.16,120.89,119.76,119.84,119.93,121.47,121.84,121.52,122.84,122.84,123.02,123.24,122.81,123.6,123.75,123.65,123.58,123.23,124.08,123.6,123.46,122.66,121.66,121.4,123.18,123.54,124.4,124.29,124.91,125.38,125.36,124.99,126.35,123.95,123.85,124.74,124.16,124.6,125.44,126.89,126.9,127.17,127.43,128.02,128.16,127.38,127.82,127.83,128.67,128.59,128.66,128.37,128.57,128.57,128.7,129.84,129.55,129.5,130.11,130.25,130.37,129.4,129.12,130.37,129.78,127.64,127.43,127.05,127.52,124.44,125.44,126.17,127.3,126.55,125.7,126.77,126.41,124.9,125.07,125.07,124.03,123.17,123.43,121.8,121.46,124.06,125.08,125.84,127.17,127.76,127.71,127.45,127.98,127.77,127.89,129.13,129.52,130.74,130.58,130.35,129.11,128.96,129.45,130.19,131.19,131.58,132.59,132.59,132.35,131.71,131.87,132.46,132.77,133.38,133.4,132.95,132.08,132.55,131.74,132.11,133.01,133.64,132.93,133.92,133.7,133.35,131.9,130.72,129.76,125.9,127.54,127.64,130.03,129.17,127.58,129.51,125.72,126.03,127.84,129.39,128.37,129.43,129.36,126,127.39,126.98,127.81,129.43,129.52,129.52,128.62,130.02,131.71,131.83,131.82,131.86,132.81,133.19,133.1,132.68,133.02,133.07,133.07,132.42,132.41,131.29,132.1,131.78,131.08,131.74,130.13,127.8,128.82,130.65,130.06,128.04,129.2,130.03,131.46,131.27,132.58,132.31,132.68,132.16,133.07,132.59,132.97,133.23,133.77,134.52,134.4,134.84,134.43,135.73,136.23,136.07,136.17,136.54,136.89,136.62,136.84,136.93,137.05,138.1,138.17,138.09,137.57,137.35,137.65,138.69,138.99,139.57,139.57,139.01,137.81,136.9,137.76,137.97,139.23,138.79,138.64,139.04,140.23,140.24,141.24,141.29,141.23,141.86,142.56,142.68,142.66,142.66,143.39,143.39,142.56,142.98,144.18,143.16,143.67,143.27,143.97,144.93,144.51,145.52,145.3,145.57,146.79,147.36,147.36,146.97,147.01,147.18,145.85,143.55,145,144.87,145.32,142.75,143.79,145.94,147.58,148.07,147.27,148.35,148.6,149.56,149.32,149.6,149.6,149.16,149.86,149.29,147.72,142.77,138.45,137.92,131.83,130.74,136.76,132.92,138.53,133.83,131.55,121.55,127.56,121.33,109.79,119.98,105.6,111.93,106.13,106.63,102.01,99.02,108.31,109.56,116.4,112.48,116.25,114.39,109.34,111.83,110.14,117.89,117.7,121.71,123.47,123.47,122.22,125.96,123.18,123.9,127.22,124.94,121.11,123.89,123.82,125.55,127.39,126.73,130.09,128.9,125.28,125.81,126.95,126.06,127.51,129.66,129.68,127.02,124.8,126.24,126.74,130.73,129.36,131.51,130.49,130.8,130.8,132.41,134.37,134.09,134.73,135.24,136.35,138.21,137.74,141.35,143.06,141.94,141.19,132.86,134.6,135.72,138.29,137.79,137.88,137.1,137.99,138.58,135,136.48,133.17,135.13,137.21,137.9,138.52,138.52,140.72,139.2,140.29,139.5,140.96,139.64,141.51,142.8,142.31,142.72,143.92,144.16,144.99,143.2,142.31,143.37,142.44,144.21,143.67,144.77,145.81,146.34,147.28,148.22,148.32,148.72,147.54,149.6,149.3,149.27,149.68,150.02,149.36,149.83,150.35,151.86,152.4,153.96,154.22,155.25,154.91,156.08,158.48,152.91,151.67,151.67,147.46,150.43,147.78,147.86,149.75,150.53,149.83,148.57,146.91,145.21,146.74,143.26,143.68,145.98,148.33,147.62,148.84,149.62,148.19,150.85,148.75,151.33,152.55,153.89,156.41,155.43,154.4,154.16,154.18,151.67,152.38,152.05,152.84,153.37,150.52,150.06,144.77,146.5,144.72,146.5,149.11,152.4,155.36,155.32,157.13,156.91,158.12,156.54,158.67,160.52,159.75,157.9,158.52,157.45,158.33,160.89,160.64,160.64,161.02,160.28,162.09,162.38,162.28,163.71,163.4,163.85,162.55,162.34,162.13,161.43,163.51,163.8,164.75,164.17,163.53,163.19,163.31,163.89,163.89,165.32,164.95,165.17,166.23,163.78,164.94,165.88,168.34,169.27,168.16,168.23,168.61,167.98,166.77,166.77,168.13,170.47,170.53,170.01,170.63,170.37,166,167.62,164.38,167.02,169.34,169.51,171.35,172.02,173.29,173.1,173.04,173.33,174.14,174.14,174.04,173.99,173.22,172.9,171.56,171.78,173.73,169.48,168.67,172.68,171.29,169.05,166.78,170.03,169.12,171.52,172.55,174.34,174.52,175.65,175.38,175.88,173.29,173.18,174.4,173.07,172.12,173.02,175.9,175.75,175.19,175.83,177.91,177.91,180.48,180.3,180.57,181.33,182.73,182.69,183.29,182.55,184.57,185.24,184.25,183,184.7,183,185,185.33,185.29,185.13,186.39,185.05,185.55,184.32,184.44,185.95,187.32,185.37,183.76,179.82,182.01,184.72,184.25,182.69,182.15,184.07,183.93,185.75,185.35,185.7,185.92,186.06,186.06,185.97,186.24,185.56,187.2,187.05,187.09,186.74,187.61,187.98,188.32,187.94,186.93,186.85,184.39,186.98,187.93,187.73,188.82,189.45,189.89,189.94,190.19,191.19,192.62,192.62,192.23,192.88,191.23,193.38,194.05,193.37,193.59,192.96,191.51,188.47,191.33,192.9,193.29,195.25,195.72,194.8,194.76,195.58,194.52,194.16,195.76,194.85,196.02,196.35,196.16,196.36,196.61,197.42,197.74,198.26,196.86,194.74,194.99,196.57,198.25,198.55,198.99,197.83,199.57,200.43,200.16,200.22,200.79,200.72,200.72,200.04,199.78,198.86,197.32,197.77,196.64,198.3,197.99,196.19,192.86,192.7,194.54,196.9,197.19,196.64,192.63,192.94,190.64,192.83,190.33,192.33,193.12,194.72,194.35,193.01,192.55,193.13,196.42,197.89,198.56,200.03,200.76,201.36,201.14,202.1,202.47,201.44,203.42,203.82,204.19,204.94,206.26,207.13,207.9,208.08,207.36,205.65,205.76,207.25,207.25,208.05,207.51,208.21,207.92,207.25,207.6,208.07,208.07,203.34,206.03,202.12,199.73,202.57,200.86,203.21,207.42,208.06,206.57,208.54,206.63,205.09,208.44,206.62,204.5,202.17,205.76,207.86,209.15,209.15,212.04,211.83,212.13,211.49,210.94,212.28,212.15,208.03,207.83,206.99,206.69,208.59,209.17,206.19,206.36,206.36,202.57,200.61,198.39,194.64,195.18,192.8,192.51,191.48,196.14,199.84,201.22,203.11,198.16,199.18,198.44,200.11,203.01,199.34,195.56,194.8,197.88,198.05,193.86,192.47,192.47,190.52,187.01,189.8,194.05,193.58,190.58,194.14,193.11,191.58,185.93,184.58,189.33,188.51,186.07,184.69,188.64,192.87,195.25,197.52,197.44,199.67,197.22,200.05,201.06,202.5,204.98,203.69,200.5,201.19,202.81,200.27,198.32,199.17,198.64,195.29,194.62,196.79,194.4,194.4,194.36,197.48,197.36,194.45,189.06,190.13,184.78,185.17,189.75,182.87,183.9,184.79,190.31,183.53,182.49,176.64,177.07,174.16,173.93,178.09,177.38,180.96,173.65,172.64,172.66,175.87,174.44,176.09,179.59,184.03,184.03,182.88,181.51,184.85,181.83,182.4,184.14,182.15,177.82,172.64,165.95,165.32,167.73,162.28,162.64,162.64,166.62,166.4,167.99,173.12,172.61,169.13,169.01,167.53,169.3,169.3,169.57,170.17,172.72,172.57,170.59,169.01,168.26,167.75,170.97,169.54,174.23,175.25,176.98,175.33,175.56,173.53,178.07,180.23,182.79,182.28,181.06,183.9,183.75,183.45,183.23,182.45,186.33,186.2,189.43,190.18,190.54,189.16,189.59,187.14,183.13,182.73,183.26,185.84,179.58,178.38,176.42,175.04,175.56,173.68,173.68,172.96,176.14,177.3,180.01,181.91,174.05,174.64,172.66,171.42,172.6,170.65,167.73,166.32,163.45,161.76,161.42,164.59,161.12,158.69,162.8,167.78,167.44,165.72,161.08,159.87,158.83,158.31,162.42,158.58,162.77,164.64,163.54,162.24,166.09,168.06,170.79,169.53,168.5,172.65,171.36,170.66,166.39,164.63,166.87,168.48,169.42,165.9,175.1,176.72,175.14,176.66,175.2,174.66,175.49,174.81,177.19,178.23,178.23,178.18,175.43,175.15,180.57,180.42,180.2,176.98,174.43,174.1,175.41,174.12,176.61,177.9,176.82,172.41,170.49,168.96,169.13,171.65,169.17,170.16,170.16,169.47,167.43,170.36,169.92,169.92,169.24,170.52,168.54,172.38,172.25,173.45,175.68,176.28,176.99,176.99,176.63,173.88,172.55,175.82,177.9,177.78,177.75,179.7,180.15,177.81,180.42,182.3,184.98,183.07,181.94,184.29,182.24,180.63,181.03,183.1,183.05,183.56,181.03,180.53,180.53,176.91,176.63,177.57,175.7,176.24,175.71,174.88,176.2,179.05,179.17,176.42,176.67,173.41,170.9,170.64,173.46,172.25,175.27,173.34,174.88,177.15,174.24,174.76,175.74,176.03,175.76,178.26,179.28,181.87,182.54,181.48,181.03,181.68,181.68,181.86,181.85,181.1,183.5,183.12,183.72,183.88,183.87,182.77,182.94,183.09,180.2,179.51,183.02,184.53,184.46,182.32,181.04,179.74,183.06,183.14,182.3,183.12,182.81,182.52,183.06,181.89,184.05,185.79,185.52,185.55,183.47,182.13,183.72,186.12,186.12,186.12,184.99,186.81,189.52,189.15,189.59,188.87,190.04,190.25,192.03,193.36,193.52,195.87,195.16,195.16,194.23,193.21,193.93,192.44,191.58,193.78,193.71,194.57,196.96,197.19,197.19,196.8,195.24,194.68,195.15,196.47,197.92,199.6,199.4,200.17,201.59,202.07,200.7,200.76,201.57,202.14,202.11,200.81,202.8,203.09,202.55,199.75,199.24,198.18,199.97,199.13,197.73,197.78,197.57,198.7,196.41,194.92,193.42,193.39,194.72,194.18,196.32,193.68,194.98,196.2,199.05,199.81,199.5,199.85,199.85,199.02,197.63,196.99,197.28,198.6,197.47,197.72,199.38,196.96,197.1,196.68,194.83,191.63,191.19,191.96,189.13,189.18,190.29,189.78,189.79,187.18,188.7,188.45,190.68,191.88,192.88,193.71,192.5,191.53,193.56,193.54,190.95,189.33,186.95,186.63,187.99,185.29,183.1,182.22,184.41,185.6,187.55,191.09,192.89,193.23,193.77,193.97,192.4,195.41,195.24,198.97,199.28,199.52,199.78,201.25,200.85,201.66,201.66,201.78,201.39,201.59,201.39,202.16,203.34,202.24,202.13,201.34,202.94,203.78,204.58,205.52,208.32,208.87,208.86,209.8,211.03,207.93,210.08,210.43,210.43,211.32,211.62,211.7,211.1,209.9,208.22,207.51,207.89,210.82,210.51,211.7,211.56,211.72,211.72,210.93,209.74,211.59,214.2,214.67,215.29,215.47,216.6,216.46,218.1,217.96,214.45,217.13,219.45,218.75,219.26,221.07,221.19,222.46,222.25,219.21,221.31,222.6,221.53,221.53,220.2,220.48,225.14,225.21,224.36,224.74,224.37,225.55,227.35,227.08,224.77,225.92,228.25,226.76,226.5,229.04,228.6,227.94,226.47,227.9,229.19,231.23,231.97,231.65,230.94,230.29,232.28,232.54,232.54,232.07,230.39,230.64,227.8,230.33,230.24,230.57,228.39,230.09,226.75,224.02,223.56,222.27,221.78,219.83,221.75,224.41,224.46,223.43,225.71,226.43,222.86,222.1,224.13,226.94,229.28,229.59,229.59,230.76,231.14,231.08,232.2,234.92,234.43,234.71,234.92,235.51,234.87,233.14,234.77,234.77,234.83,233.1,231.71,233.57,233.83,234.18,236.95,236.91,236.64,237.25,237.9,239.92,240.48,240.39,242.23,242.84,242.84,242.23,241.85,241.11,242.05,242.44,242.66,241.66,242.31,243.81,245.05,245.05,246.39,246.64,246.82,249.34,247.15,248.52,249.22,250.81,247.32,245.39,243.63,246.26,245.88,240.19,238.95,241.6,241.8,240.6,244.4,241.05,236.62,229.53,231.91,230.11,235.42,236.52,236.53,240.51,241.43,245.33,245.81,248.2,247.71,248.76,246.54,249.37,248.58,248.98,247.49,247.48,249.98,249.98,244.69,244.3,243.56,239.36,242.13,243.22,245.81,247.65,248.99,249.3,249.37,248.65,252.87,252.38,253.09,253.72,253.25,254.27,253.95,255.03,252.65,252.69,252.26,254.53,252.09,254.53,256.34,255.81,257.36,259.34,257.37,258.57,258.53,259.55,259.08,258.96,256.58,257.13,257.05,257.73,258.15,257.3,252.51,253.54,252.83,255.93,262.4,264.35,265.34,265.6,264.83,264.89,263.29,259.82,260.83,261.87,261.87,263.27,264.19,264.98,266.5,265.49,265.49,266.97,267.63,267.75,269.37,268.87,269.54,267.88,267.09,269.27,267.81,267.8,268.82,267.78,259.88,259.66,262.48,264.39,267.31,267.31,267.21,264.25,261.42,260.3,259.72,263,264.45,261.52,261.92,261.92,257.89,258.29,258.59,263.33,262.77,265.39,265.39,267.72,269.36,270.8,270.02,266.09,268.54,267.28,268.69,267.34,265.3,267.22,268.26,269.24,266.69,268.48,268.57,267.84,270.63,270.62,270.62,271.28,271.92,270.74,266.12,264.8,263.56,263.6,259.42,263.53,258.89,255.72,258.58,253.97,255.37,248.48,246.6,247.81,244.37,249.56,251.16,248.49,251.17,250.62,250.83,255.26,255.66,252.8,251.97,247,248.36,249.3,250.98,238.83,224.56,224.04,220.52,241.51,233.15,237.37,239.25,238.84,233.49,233.8,233.8,228.29,234.02,237.92,242.74,244.53,244.69,246.11,246.47,248.02,251.67,250.07,248.14,249.22,250.67,250.49,258.65,260.52,260.79,261.87,263.7,263.93,262.91,258.66,258.55,256.82,256.82,262.07,260.61,261.65,261.63,262.71,264.23,264.25,262.86,265.56,265.8,267.26,266.53,267.55,264.52,267.01,264.78,264.7,264.7,264.12,266.66,269.62,269.62,271.78,273.2,274.61,274.31,275.61,277.91,277.91,275.72,275.52,277.19,277.95,277.04,277.43,276.33,277.21,278.7,278.68,279.07,279.24,281.43,281.62,282.74,282.79,281.96,281.6,280.56,276.08,280.14,278.78,280.81,280.59,282.78,282.07,285.27,286.19,286.28,285.45,285.42,283.75,283.06,281.92,286.21,284.98,286.16,286.85,287.75,285.91,285.91,283.93,285.38,287.76,286.85,287.46,288.23,289.09,291.54,291.4,292.77,292.4,292.11,293.51,294.94,296.25,294.62,293.78,292.31,294.03,294.81,296.01,297.02,297.2,297.22,298.3,297.17,298.9,298.08,289.99,294.52,294.06,295.24,293.38,294.93,298.08,298.09,296.5,298.22,300.58,304.27,304.97,304.96,301.94,302.73,303.25,299.69,300.78,297.42,297.8,302.38,303.01,303.2,298.18,298.03,295.3,292.86,293.96,289.39,292.23,296.75,299.44,301.51,301.51,303.12,301.51,302.25,303.15,303.48,304.06,303.01,302.74,304.78,305.42,302.16,301.68,300.96,297.47,299.83,302.47,304.42,305.81,306.79,306.79,306.7,305.63,305.21,302.96,303.54,305.46,307.36,306.3,306.32,308.31,308.79,308.19,306.55,307.34,307.14,307.14,300.81,304.29,305.96,306.06,307.6,308.85,308.83,308.43,307.1,308.76,306.16,304.61,300.88,306.8,308.24,307.22,307.21,302.4,302.55,302.55,302.86,304.55,303.69,305.79,302.62,304.93,307.41,305.77,304.44,304.56,301.68,304.02,302.31,298.29,300.77,300.13,299.88,295.31,293.52,296.49,297.23,293.19,292.38,287.96,291.26,290.17,291.74,286.66,281.87,280.75,288.93,291,291.33,291.33,292.62,292.84,300.19,302.04,301.7,304.76,308.36,310.81,311.63,315.38,314.63,312.63,315.9,314.6,317.1,317.5,315.94,315.82,319.05,319.98,318.68,321.27,325.96,324.72,327.45,328.07,327.54,329.46,331.98,327.88,327.64,325.45,328.96,329.53,330.75,330.75,332.77,332.83,334.74,335.47,336.35,336.79,334.3,335.66,326.78,327.76,326.91,321.62,327.25,328.89,334.33,332.43,328.39,331.95,331.95,330.72,325.97,325.65,325.62,325.47,329.29,331.9,331.19,331.19,331.19,333.58,332.1,331.16,333.86,335.26,332.61,333.86,335.13,333.42,330.05,329.42,332.33,331.88,327.87,328.03,328.09,328.78,323.79,329.17,331.47,336.38,342.4,341.82,341.22,343.33,343.13,342.03,342.93,345.16,344.57,342.77,340.41,341.13,338.17,339.64,338.69,339.77,339.7,342.15,341.3,340.17,337.75,339.3,342.89,341.6,341.6,339.61,337.96,335.99,338.87,337.24,335.72,334.22,338.02,338.59,343.64,343.64,341.05,340.96,342.7,340.06,339.49,338.63,339.29,341.78,344.05,346.04,345.28,343.67,345.72,345.52,345.45,341.62,342.73,338.98,340.37,341.34,343.31,339.16,337.4,339.75,341.78,342.73,341.68,335.47,333.76,334.98,340.28,325.45,326.48,334.14,332.85,337.21,336.02,334.66,328.24,324.87,324.12,317.58,305.83,320.3,318.7,317.89,317.89,322.96,325.06,327.69,327.56,327.77,322.95,319.65,321.18,321.18],"SK하이닉스":[null,100,99.56,98.79,100.77,100.22,101.98,99.23,99.23,98.9,100,101.76,100.33,100.33,99.67,98.24,98.24,100.66,103.85,102.2,103.19,105.49,108.9,109.34,113.41,111.21,110.55,108.35,108.35,107.36,109.01,108.02,111.65,113.41,113.63,117.14,117.14,117.14,118.02,118.68,116.04,118.02,118.02,117.14,120,115.82,109.89,111.43,106.48,105.27,109.01,110.77,109.67,111.87,111.21,110.33,104.4,101.1,102.64,102.64,104.84,103.52,108.46,107.25,105.49,105.49,108.13,112.09,110.55,107.25,108.02,102.75,104.62,104.51,106.92,106.48,108.79,111.43,111.65,112.75,111.87,110.99,113.85,112.09,110.55,108.57,109.45,107.69,107.36,107.69,109.34,109.45,108.13,110.33,109.56,112.97,114.29,115.16,115.16,118.02,117.8,118.68,118.68,121.76,121.76,122.86,122.86,125.05,125.05,122.2,123.96,121.54,122.2,121.54,120.22,122.42,119.12,123.08,121.1,122.64,122.64,125.49,127.25,126.15,125.27,123.96,125.49,123.3,123.3,124.18,124.62,128.13,126.37,129.23,130.33,133.19,132.97,138.02,140.66,142.42,142.86,142.86,148.35,152.09,147.69,150.55,148.13,145.71,144.62,149.45,149.67,146.37,147.91,151.65,151.43,155.16,156.26,156.48,155.6,156.04,156.7,156.48,160.44,154.73,146.81,150.33,141.98,145.05,143.96,149.45,143.96,140.66,140.88,145.71,141.1,141.54,134.95,143.08,143.08,145.27,145.93,147.25,147.69,149.89,149.45,149.67,150.33,149.23,148.57,150.55,150.77,150.99,149.67,153.63,157.58,156.92,159.56,162.2,164.18,166.37,168.79,169.67,175.16,174.07,177.36,182.64,182.64,189.67,189.67,181.1,182.86,182.2,182.2,182.2,182.2,182.2,182.2,182.2,194.95,195.82,194.51,189.23,185.05,183.52,177.8,173.63,178.46,186.15,179.78,179.56,172.97,172.31,175.38,180.66,187.47,183.3,185.49,183.52,181.1,182.86,181.1,180.22,180.88,183.3,180.22,181.32,182.42,180.44,186.81,190.77,186.15,187.03,182.64,181.54,181.1,168.79,170.11,173.85,171.21,170.33,167.03,172.97,172.97,170.99,168.79,167.03,166.37,169.67,176.26,176.26,169.23,168.57,168.57,162.64,165.05,168.13,168.13,168.35,170.77,169.45,174.29,171.87,169.01,160.22,159.56,163.52,159.78,163.52,162.86,165.27,161.1,156.26,156.7,159.12,166.59,165.93,165.49,160.66,161.54,163.52,158.68,154.29,154.29,156.26,162.42,161.32,163.74,170.77,170.55,170.55,170.55,168.13,165.93,169.01,166.81,169.89,170.33,172.97,168.79,168.79,170.11,172.09,181.1,181.76,183.52,183.08,186.59,197.8,199.34,196.92,197.36,197.58,196.92,194.29,194.73,182.64,184.62,178.9,176.48,176.48,178.68,178.68,179.78,176.7,182.2,176.48,177.14,176.7,178.46,184.62,185.05,184.62,181.98,185.93,193.19,185.49,185.49,180.44,181.1,190.11,191.43,185.71,185.71,182.64,182.2,182.42,182.42,183.52,183.3,188.57,189.23,187.69,185.93,191.21,190.55,193.19,195.82,195.82,209.45,207.91,209.23,207.69,208.35,208.79,205.27,200.88,197.36,200,200,199.78,194.29,196.04,194.29,194.29,189.67,191.21,184.62,184.84,192.97,194.51,196.7,186.37,185.27,187.25,183.52,188.35,183.96,189.23,186.81,189.45,187.47,192.53,191.87,190.77,188.13,195.16,196.26,194.73,196.26,198.46,193.19,179.56,183.74,176.92,182.64,189.23,188.79,189.67,188.13,182.86,183.08,174.51,177.36,175.38,171.43,165.05,165.71,166.81,166.81,164.18,163.74,164.18,172.31,175.38,178.24,179.78,183.52,181.1,181.98,181.76,182.42,177.14,178.46,175.82,173.19,166.81,168.13,168.35,165.05,163.74,170.77,169.67,171.43,173.19,173.85,168.57,168.57,168.57,168.57,164.84,160.66,161.98,157.58,157.58,153.85,154.51,156.48,156.48,154.51,151.65,159.12,154.51,153.19,154.73,150.99,155.6,153.85,151.87,146.59,142.2,147.25,146.81,149.89,149.89,150.11,159.56,154.95,154.07,155.6,160.22,160.22,163.74,158.02,154.73,157.8,154.07,153.41,148.35,149.67,152.31,152.31,155.82,155.6,158.02,157.14,152.97,154.95,151.65,149.89,145.05,146.81,143.96,142.64,145.49,143.96,135.82,136.7,134.29,132.53,128.79,131.87,132.75,132.75,132.09,135.38,132.97,132.97,133.19,126.81,128.13,129.01,130.11,139.78,143.52,143.08,136.48,140.66,142.42,142.64,141.98,147.25,146.37,146.81,154.95,163.96,157.8,161.32,166.81,162.42,166.81,166.81,166.81,166.81,168.57,161.54,162.86,166.81,167.47,170.11,162.2,164.18,161.98,166.37,168.57,168.57,165.71,165.27,161.98,153.85,153.85,154.07,153.19,149.67,149.67,146.59,146.37,148.79,146.81,147.91,149.67,149.01,149.45,154.95,166.81,167.25,160.22,159.78,161.32,158.9,163.08,168.35,167.91,175.6,172.31,173.63,171.21,170.99,172.75,172.31,171.65,175.16,176.7,176.26,174.07,179.78,176.92,178.02,172.53,176.26,172.75,175.82,173.63,173.63,177.36,176.7,176.7,175.6,176.48,167.03,163.52,161.54,163.96,163.74,158.02,157.36,155.82,154.51,151.43,149.45,148.57,147.03,144.84,145.27,144.84,143.52,146.37,143.08,143.08,143.08,143.74,146.81,147.69,144.4,139.56,138.68,140,139.34,147.69,147.91,144.84,147.03,146.59,151.43,154.29,152.75,153.85,156.92,151.87,154.29,150.33,148.13,153.41,160.22,165.93,164.18,167.47,167.25,163.96,164.18,168.79,172.31,173.19,170.55,174.07,175.38,169.23,173.41,169.01,170.77,167.25,165.71,158.24,161.1,158.9,161.1,163.74,163.74,169.01,169.01,167.91,165.05,167.91,166.59,162.2,163.52,157.8,160.44,161.1,161.1,170.11,170.55,169.23,175.82,182.42,180,185.27,182.64,181.54,181.54,181.54,174.73,174.51,176.26,181.76,180.66,181.98,183.3,180,183.08,178.9,180.66,180.22,174.73,174.73,176.48,176.48,177.8,177.8,173.63,175.82,176.92,178.46,181.1,178.02,170.11,170.33,173.85,170.77,175.82,182.2,182.2,182.42,179.12,180.22,182.64,186.15,187.03,183.52,183.74,180.88,178.68,182.86,183.3,183.3,187.25,187.91,187.47,181.76,177.8,179.56,179.56,180.88,181.76,181.98,177.8,176.92,172.97,170.77,173.19,177.14,177.36,177.36,177.14,183.3,193.19,194.73,203.96,204.4,205.71,208.79,207.91,206.15,206.15,208.35,210.99,206.81,206.81,208.13,207.69,207.25,206.59,214.07,217.58,217.36,220.88,220.88,215.82,218.02,217.58,219.56,218.24,221.98,216.92,216.92,216.92,211.65,215.16,206.59,205.49,208.13,213.41,214.73,220.88,218.24,217.14,219.34,219.78,224.18,229.67,230.77,224.18,227.47,228.57,226.37,218.68,215.38,207.91,203.96,193.19,202.42,203.96,207.25,208.57,203.52,203.52,195.82,187.91,181.98,181.32,177.14,176.7,160.66,151.65,164.4,152.53,172.97,185.71,177.36,183.08,183.96,183.08,172.31,175.82,174.95,182.64,188.57,185.71,186.81,184.84,178.9,180.88,180.88,178.68,184.84,180.22,178.68,184.4,181.54,178.9,181.54,183.3,183.96,183.96,183.96,178.02,178.02,181.1,181.1,186.81,185.71,188.35,183.74,177.14,180,178.24,181.76,184.84,183.3,178.68,178.9,180,178.9,184.4,179.12,183.74,183.08,194.95,192.75,198.68,200,197.36,199.56,194.51,187.25,180.22,187.69,190.77,189.45,187.69,186.59,184.84,189.01,185.27,185.93,183.74,187.03,187.47,185.49,187.69,189.01,186.37,183.96,182.42,181.98,182.42,182.2,182.42,181.76,182.2,180.66,184.84,182.86,181.1,183.96,181.98,182.64,182.86,187.47,181.98,179.78,179.34,177.36,178.24,177.14,178.9,178.68,178.02,177.36,176.26,176.26,171.65,164.84,157.8,163.74,165.93,169.23,173.19,173.85,170.99,165.05,165.27,165.93,172.97,172.97,172.31,174.51,169.89,168.35,172.31,175.82,180,179.12,180.66,183.96,185.71,178.68,183.74,185.27,182.2,181.32,184.62,184.62,184.62,184.62,182.86,182.42,183.3,182.2,182.2,187.91,193.85,190.11,191.43,187.47,190.55,187.25,184.18,183.08,184.4,182.86,181.54,182.2,179.56,175.6,174.95,178.9,182.86,189.23,189.67,189.01,190.11,191.21,193.63,197.14,215.38,215.6,215.38,215.82,212.75,219.78,216.7,213.63,218.46,217.14,214.29,220.88,239.56,245.05,252.75,259.34,252.75,264.84,256.04,253.85,257.14,258.24,258.24,262.64,260.44,254.95,247.25,254.95,259.34,259.34,253.85,254.95,260.44,260.44,276.92,286.81,287.91,295.6,303.3,292.31,283.52,292.31,286.81,280.22,285.71,286.81,286.81,289.01,282.42,296.7,283.52,282.42,270.33,269.23,274.73,285.71,285.71,274.73,280.22,274.73,275.82,276.92,276.92,276.92,290.11,291.21,285.71,276.92,292.31,300,304.4,298.9,326.37,310.99,310.99,317.58,323.08,312.09,307.69,297.8,300,292.31,301.1,307.69,300,308.79,307.69,312.09,303.3,303.3,296.7,293.41,292.31,296.7,290.11,295.6,291.21,308.79,309.89,314.29,314.29,315.38,316.48,307.69,302.2,306.59,301.1,302.2,302.2,303.3,304.4,291.21,292.31,291.21,289.01,296.7,285.71,285.71,281.32,289.01,290.11,290.11,283.52,284.62,285.71,270.33,262.64,258.24,260.44,258.24,265.93,265.93,269.23,269.23,262.64,270.33,270.33,275.82,274.73,279.12,282.42,276.92,283.52,282.42,282.42,280.22,269.23,270.33,281.32,279.12,282.42,284.62,278.02,273.63,268.13,268.13,272.53,276.92,282.42,276.92,274.73,280.22,273.63,269.23,270.33,274.73,271.43,267.03,262.64,263.74,270.33,271.43,271.43,267.03,261.54,260.44,257.14,262.64,260.44,257.14,254.95,250.55,250.55,247.25,254.95,263.74,265.93,263.74,259.34,254.95,247.25,231.87,220.88,223.08,223.08,223.08,228.57,225.27,225.27,226.37,230.77,227.47,228.57,227.47,227.47,234.07,237.36,234.07,235.16,232.97,229.67,232.97,226.37,230.77,234.07,236.26,236.26,228.57,235.16,235.16,235.16,235.16,231.87,228.57,229.67,227.47,219.78,226.37,219.78,219.78,215.16,212.09,210.33,206.59,206.59,201.1,202.2,206.15,216.26,213.41,214.73,215.16,211.65,216.48,219.78,224.18,223.08,234.07,226.37,234.07,236.26,231.87,232.97,235.16,236.26,239.56,238.46,236.26,234.07,243.96,246.15,242.86,241.76,245.05,262.64,261.54,262.64,258.24,253.85,254.95,250.55,256.04,263.74,259.34,260.44,267.03,263.74,271.43,264.84,267.03,265.93,271.43,272.53,268.13,264.84,273.63,279.12,280.22,281.32,276.92,280.22,279.12,287.91,287.91,287.91,282.42,275.82,274.73,279.12,273.63,281.32,282.42,284.62,282.42,279.12,278.02,279.12,274.73,261.54,261.54,259.34,259.34,249.45,264.84,264.84,264.84,264.84,272.53,273.63,270.33,270.33,270.33,284.62,290.11,291.21,279.12,286.81,292.31,289.01,289.01,289.01,289.01,269.23,270.33,270.33,270.33,274.73,283.52,283.52,262.64,259.34,259.34,259.34,259.34,254.95,254.95,254.95,254.95,272.53,272.53,271.43,271.43,264.84,259.34,259.34,263.74,265.93,259.34,254.95,257.14,256.04,248.35,249.45,246.15,245.05,243.96,248.35,241.76,237.36,239.56,247.25,247.25,248.35,242.86,237.36,243.96,238.46,240.66,247.25,242.86,241.76,240.66,240.66,236.26,236.26,241.76,242.86,239.56,247.25,242.86,247.25,249.45,243.96,247.25,248.35,238.46,237.36,226.37,232.97,235.16,237.36,237.36,235.16,235.16,235.16,228.57,232.97,231.87,227.47,217.58,217.8,215.16,214.07,211.87,207.69,209.23,202.64,198.24,201.32,208.79,209.45,206.59,200,192.31,195.82,203.3,202.42,206.37,208.35,205.93,205.05,206.59,206.59,216.92,221.98,219.78,224.18,225.27,219.78,219.78,220.88,219.78,218.46,215.16,213.41,212.09,214.29,214.29,216.48,211.65,209.01,201.76,205.05,205.05,205.05,212.53,213.41,210.33,211.87,209.23,205.71,204.84,206.81,209.01,203.3,204.84,209.23,203.08,201.54,200.22,201.76,198.68,198.68,198.68,198.68,208.35,204.4,202.2,200.44,197.8,193.41,193.41,189.01,183.52,181.32,180.22,178.46,177.58,182.64,182.64,189.45,197.36,197.58,200.44,200.44,198.24,206.59,208.57,209.89,209.23,210.55,204.18,198.24,198.9,201.76,205.49,206.37,197.8,183.3,181.76,184.4,185.71,181.76,185.71,190.11,192.75,196.04,195.82,205.49,199.78,201.32,201.1,192.75,194.29,189.67,187.25,187.25,190.99,187.03,182.64,183.96,186.81,186.15,180,178.02,178.02,173.41,173.19,179.12,178.24,180.88,179.78,176.26,172.31,173.63,172.09,171.43,174.07,170.99,169.23,169.23,167.03,164.84,164.84,166.37,166.15,178.02,178.9,182.64,189.01,190.11,191.87,190.77,188.35,188.57,189.01,187.03,187.91,192.53,192.53,192.53,200.88,200.88,201.1,199.34,194.51,200.88,200.88,202.64,195.82,199.56,208.57,208.57,205.49,199.12,205.27,201.54,204.18,202.2,203.3,200.44,195.82,203.74,200,197.8,196.48,196.48,193.63,191.87,197.14,195.38,190.77,188.13,183.08,185.27,178.24,173.85,173.63,184.62,183.96,183.74,190.99,194.51,191.87,187.91,194.29,190.99,195.16,194.73,191.65,185.71,185.93,184.18,195.82,199.34,201.76,198.46,194.95,196.26,194.51,192.53,193.85,192.75,195.82,191.65,187.91,192.09,195.16,196.7,196.7,198.24,197.36,194.95,194.95,194.95,191.87,190.99,189.67,191.65,189.89,198.68,201.98,205.71,213.85,215.82,215.16,214.73,227.47,240,240,242.42,238.68,242.42,242.42,238.9,238.9,237.36,241.1,253.63,252.31,262.64,261.1,261.54,261.32,252.31,255.16,252.97,250.55,249.67,249.45,248.35,251.21,255.38,253.19,258.46,259.12,256.48,250.11,245.71,242.42,249.23,253.63,250.77,259.34,257.58,258.9,258.24,256.92,252.97,250.55,249.23,248.35,272.53,281.32,271.21,274.95,262.64,263.74,263.96,267.91,260.66,260.44,260.44,253.41,252.53,252.53,254.51,252.31,257.58,255.82,256.04,254.95,265.71,256.04,254.73,260.66,262.42,267.69,263.74,261.98,262.42,259.78,260.44,249.89,254.73,256.48,260.44,268.57,269.01,261.54,261.98,259.34,256.04,257.8,257.14,252.75,252.09,252.09,252.09,252.09,252.09,253.63,264.18,264.62,264.62,262.64,261.98,272.97,274.07,272.75,285.71,285.71,276.26,277.36,272.53,278.68,280.22,263.74,261.76,261.76,255.6,264.4,275.38,276.48,292.31,286.59,280.44,281.32,286.81,289.67,285.71,294.73,290.77,285.49,288.79,290.11,288.57,285.93,281.32,287.25,288.79,286.59,294.29,291.43,288.13,276.7,276.04,276.04,280.22,283.3,287.91,288.35,300.44,307.69,307.69,303.74,308.79,308.79,309.01,309.01,309.67,308.57,310.99,310.99,312.97,300.66,299.78,302.2,298.9,301.98,293.41,298.9,294.73,294.73,290.33,287.91,299.34,310.55,313.41,309.45,310.99,301.98,298.9,296.7,300.88,296.04,291.65,296.48,290.77,303.3,303.3,313.85,313.85,313.85,329.67,326.81,327.25,322.64,332.53,328.79,327.47,343.96,354.73,355.6,338.02,347.25,343.3,343.3,365.93,364.4,358.02,362.42,377.8,366.15,364.18,359.56,355.82,354.29,361.1,352.09,343.96,373.63,373.19,372.31,388.13,398.24,391.65,402.2,407.69,409.45,393.85,413.19,401.76,398.24,401.98,401.98,414.07,411.87,413.63,393.63,392.75,400.66,380.88,377.14,375.82,395.16,374.95,390.77,386.59,382.86,382.86,381.54,380.66,380.66,394.73,391.21,385.49,395.38,403.96,407.25,407.25,424.18,417.36,417.8,421.98,434.51,439.56,436.48,442.86,445.05,445.05,430.11,415.82,426.81,424.84,425.71,425.71,456.04,457.14,467.03,472.53,487.91,485.71,490.11,515.38,513.19,521.98,514.29,490.11,494.51,520.88,519.78,519.78,517.58,509.89,518.68,505.49,518.68,513.19,524.18,525.27,529.67,512.09,505.49,512.09,484.62,467.03,460.44,450.55,450.55,458.24,417.58,421.54,429.89,415.16,427.69,424.84,380.66,343.08,359.78,372.09,359.12,376.92,389.01,399.78,410.33,410.33,438.9,426.15,438.9,423.3,420,407.69,394.73,384.62,394.07,372.97,381.76,382.42,369.89,340.22,350.33,343.74,345.05,341.76,345.49,370.99,357.8,357.8,357.8,357.8,335.82,345.27,356.04,359.34,363.3,397.58,403.96,383.74,383.74,371.65,371.65,382.64,406.37,391.21,391.21,410.33,408.79,408.79,423.96,414.73,430.77,411.65,419.56,412.75,430.77,435.6,441.76,430.77,418.24,428.57,409.45,400.44,426.37,424.62,430.33,430.33,440.66,423.3,408.35,401.98,380.22,391.65,377.36,374.95,374.95,370.99,388.35,389.01,389.23,369.89,354.07,351.43,349.01,362.42,369.23,380.22,367.25,371.21,374.51,377.58,387.03,385.71,394.07,404.4,403.3,384.62,370.33,372.75,370.33,370.33,373.85,383.52,382.2,382.2,376.26,399.78,439.12,428.57,427.91,450.55,447.25,427.03,428.57,435.6,461.54,471.43,465.93,479.12,495.6,482.42,485.71,485.71,485.71,485.71,485.71,437.8,419.56,420,436.92,447.25,446.15,435.38,438.9,437.14,458.24,461.54,465.93,461.54,480.22,465.93,460.44,450.55,440.66,446.15,437.8,418.02,418.02,409.01,424.4,422.86,422.86,412.97,412.75,437.14,438.9,449.45,452.75,446.15,451.65,461.54,473.63,464.84,457.14,470.33,454.95,438.02,419.12,432.97,434.95,427.69,400.44,362.2,372.53,362.64,402.64,397.36,396.04,396.92,382.42,384.62,384.62,388.13,381.98,397.8,391.87,405.27,400,397.36,390.11,390.11,408.79,408.79,408.79,419.34,418.24,417.8,428.57,436.26,452.75,440.66,449.45,438.24,443.96,440.66,432.75,439.56,446.15,445.05,457.14,465.93,449.45,456.04,456.04,478.02,493.41,493.41,503.3,506.59,527.47,517.58,517.58,545.05,547.25,541.76,540.66,564.84,570.33,612.09,628.57,643.96,624.18,641.76,627.47,613.19,612.09,594.51,595.6,619.78,617.58,652.75,647.25,659.34,656.04,650.55,592.31,591.21,598.9,590.11,591.21,592.31,584.62,575.82,576.92,579.12,601.1,567.03,567.03,579.12,568.13,575.82,563.74,586.81,591.21,610.99,607.69,607.69,587.91,578.02,561.54,538.46,551.65,570.33,574.73,571.43,590.11,591.21,562.64,572.53,576.92,583.52,601.1,608.79,632.97,668.13,674.73,721.98,727.47,764.84,732.97,781.32,781.32,771.43,793.41,785.71,783.52,739.56,767.03,763.74,791.21,869.23,869.23,869.23,869.23,869.23,869.23,940.66,912.09,904.4,928.57,994.51,1023.08,1067.03,1052.75,1058.24,1051.65,1120.88,1175.82,1145.05,1226.37,1248.35,1228.57,1362.64,1287.91,1272.53,1303.3,1274.73,1331.87,1360.44,1356.04,1345.05,1230.77,1331.87,1252.75,1235.16,1254.95,1145.05,1142.86,1140.66,1151.65,1195.6,1164.84,1182.42,1226.37,1213.19,1191.21,1195.6,1268.13,1243.96,1290.11,1241.76,1254.95,1217.58,1164.84,1210.99,1213.19,1202.2,1274.73,1283.52,1292.31,1292.31,1316.48,1406.59,1430.77,1430.77,1487.91,1529.67,1595.6,1630.77,1661.54,1635.16,1646.15,1621.98,1630.77,1646.15,1661.54,1679.12,1632.97,1626.37,1659.34,1685.71,1617.58,1758.24,1848.35,1892.31,1997.8,1824.18,1993.41,1978.02,1850.55,1843.96,1949.45,1925.27,1890.11,1951.65,1934.07,1934.07,1934.07,1934.07,1964.84,2085.71,2090.11,2208.79,2237.36,2415.38,2331.87,2331.87,2063.74,1865.93,2068.13,2030.77,1837.36,2061.54,2098.9,2043.96,2000,2140.66,2131.87,2320.88,2226.37,2213.19,2050.55,2167.03,2186.81,2050.55,2050.55,1918.68,1773.63,1971.43,1824.18,1925.27,1947.25,2013.19,2270.33,2193.41,2257.14,2285.71,2424.18,2496.7,2538.46,2479.12,2562.64,2690.11,2687.91,2692.31,2685.71,2839.56,2857.14,2841.76,2826.37,2826.37,3180.22,3180.22,3518.68,3635.16,3705.49,4131.87,4032.97,4342.86,4329.67,3997.8,4043.96,3835.16,3835.16,4263.74,4265.93,4265.93,4509.89,4929.67,5030.77,5127.47,5193.41,5186.81,5186.81,5050.55,4549.45,4200,4868.13,4501.1,4617.58,4725.27,5028.57,5235.16,5540.66,5901.1,6074.73,6415.38,5615.38,5760.44,6410.99,5874.73,5775.82,5824.18,5626.37,4806.59,5329.67,5149.45,4837.36,4562.64,4804.4,4791.21,4054.95,4204.4,4575.82,4048.35,4048.35,3876.92,4035.16,4021.98,4217.58,3865.93,3991.21,3406.59,3079.12,2905.49,3775.82,3443.96,3465.93,3665.93,3285.71,3125.27,3120.88,3131.87,3305.49,3501.1,3615.38,3615.38,3652.75,3296.7,3716.48,3802.2,3672.53,3687.91,3709.89,3802.2,3632.97,3679.12,3720.88,3545.05,3507.69,3619.78,3918.68,3940.66,4079.12,4072.53,3982.42,3729.67,3714.29,3865.93,3835.16,4081.32,4105.49,4043.96,4092.31,4092.31,4092.31,3885.71,3879.12,3903.3,4028.57,4046.15,4046.15,3896.7,3786.81,3694.51,3694.51,3527.47,3171.43,3118.68,2773.63,2795.6,2806.59,2687.91,2843.96,2687.91,2806.59,2802.2,2947.25,3268.13,3353.85,3116.48,3235.16,3072.53,3068.13,2778.02,2487.91,2496.7,2663.74,2806.59,2756.04,2672.53,2461.54,2413.19,2514.29,2600,2446.15,2384.62,2545.05,2263.74,2314.29,2439.56,2718.68,2769.23,2837.36,2938.46,2753.85,2712.09,2791.21,2714.29],"마이크론 테크놀로지":[null,100,97.66,98.2,97.66,98.98,98.88,99.27,100.73,100.39,113.12,113.46,113.46,113.66,111.12,108.63,106.93,106.93,110,109.07,107.85,107.51,108.98,109.66,111.17,108.83,108.2,108.2,106.05,108.88,105.9,107.12,106.78,111.46,114.93,114.73,116.93,117.95,117.61,120.73,120.93,120,118.73,120,118.1,119.27,117.32,116.59,112.78,112.29,112.1,113.9,113.9,115.95,115.85,114.54,113.37,115.9,114.34,119.76,120.49,124.73,125.41,125.07,123.8,122.68,122.83,125.37,124.78,127.41,127.02,125.85,127.85,124.49,127.12,129.12,138.68,140.29,139.95,139.02,141.32,140.98,139.71,139.46,137.85,139.61,139.12,134.83,132.59,130.2,130.44,130.44,132.34,132.39,132.98,136.39,133.27,129.61,131.66,130.68,134.78,134.98,138,135.46,136.59,135.56,137.56,136.88,140.54,143.02,141.61,141.12,140.63,141.56,131.71,134.05,135.71,136.88,138,141.41,143.56,145.17,145.17,149.76,150.1,150.05,152.24,152.24,154,158.54,158.29,149.27,152.2,153.85,151.51,149.07,145.66,152.2,150.39,156.15,155.56,154.78,158.54,154.44,157.27,153.51,145.66,142.15,142.15,148.83,146.83,147.32,148.78,153.02,153.41,151.85,155.07,154.73,155.61,155.22,156.1,156.15,154.49,145.85,145.41,147.51,142.83,137.17,138.24,139.66,135.76,136.2,139.46,140.68,139.41,134.1,136.63,142.63,144.78,149.71,144.49,148.2,144.2,148.54,148.54,147.41,147.76,151.61,153.56,154.2,155.95,159.02,159.02,156.44,157.32,159.95,158.29,163.12,167.27,168.73,168.68,169.02,172.83,175.37,175.46,175.17,175.95,170.1,166.73,180.93,185.17,191.85,195.17,196.93,192.98,192.05,193.51,199.8,204.78,202.98,197.95,197.07,202.39,197.02,203.17,201.51,202.44,202.73,202.93,200.29,198.05,199.27,203.17,216.15,216.49,216.29,213.22,210.98,214.39,215.07,212.2,218.44,222.44,223.41,221.27,225.27,225.17,232.39,240.98,239.71,239.71,242.34,234.39,233.8,213.37,206.78,204.83,194.63,201.02,202.83,210.73,210.78,209.8,204.2,205.12,206.05,206.83,213.22,214.54,223.17,216.68,215.22,215.22,206.1,207.22,203.95,200.59,213.02,219.41,228.68,223.41,222.2,209.61,211.27,208.88,208.83,208.83,209.37,215.9,214.59,208.54,209.17,214.39,210.15,209.8,213.02,211.17,203.27,213.27,207.27,199.12,192.2,214.05,204.93,195.12,197.12,205.8,207.95,211.95,212.2,215.66,215.66,219.02,217.27,215.85,226.98,234.05,236.98,238.1,232.29,239.56,253.8,262.15,263.27,269.37,266.29,289.61,289.9,291.61,287.02,295.51,293.37,298.29,297.9,287.41,264.44,271.02,255.61,251.17,254.34,254.34,244.2,251.46,260.44,243.12,236.39,233.95,246.24,246.24,256.54,254.78,251.95,254.93,263.46,250.83,246.93,239.12,229.8,232.2,244.59,231.8,224.29,228.24,223.85,227.41,232.1,236.49,236.93,248.83,256.88,252.78,258.54,263.46,275.61,266.83,260.44,270.63,287.95,292.54,299.95,299.27,299.27,305.46,305.22,280.93,286.54,288.29,289.8,289.85,290.88,299.46,299.46,295.37,292.93,288.68,284.05,285.12,289.02,287.56,289.95,278.54,259.32,266.29,254.93,259.22,255.8,265.76,251.12,251.12,257.76,259.66,264.93,271.9,264.29,270.49,274.88,273.9,277.85,280.24,274.24,268.39,264.83,259.37,260.44,262.24,263.22,258.59,257.51,255.07,260.49,257.61,256.93,258.73,260.44,254.93,250.59,250.44,246.93,231.66,229.76,229.8,234.49,243.61,245.07,242.44,247.32,254,255.32,252.83,257.37,256.2,256.2,253.32,241.66,217.8,218.83,219.02,212.68,203.61,212.78,216.1,212.59,221.12,219.8,224.68,218.24,220.29,217.76,216.34,219.46,220.63,220.24,223.22,220.24,215.41,212.59,210.1,206.2,202.98,204.73,207.17,206.54,210.78,206.59,201.46,197.32,193.95,188.68,172.83,179.41,172.68,169.07,175.66,184,195.71,196.68,194.73,194.15,199.66,197.27,190.78,182.63,184.63,185.51,194.68,192.39,179.66,176.2,177.46,177.46,177.56,178.39,180.49,188.83,184.93,188.1,195.27,179.9,179.9,183.76,172.24,169.76,171.76,175.76,170.83,166.83,165.27,166.39,153.22,152.59,147.9,141.56,141.56,150.68,155.76,154,154.78,159.76,151.22,159.51,165.85,164.59,172.88,175.17,175.66,169.12,165.8,163.8,165.27,174.44,174.44,165.22,167.02,178.49,190.05,185.76,182.39,186.54,186.44,193.17,192.54,192.05,202.54,192.1,188.2,188.2,197.07,203.32,206,204.83,204.83,204.68,205.9,202.59,207.66,208.54,209.56,201.56,199.41,202.83,200.29,195.07,185.02,184.54,188.54,190.39,191.46,189.41,187.37,192.88,193.22,196.93,195.76,214.59,203.02,197.8,196.68,191.37,191.9,201.61,206.1,207.02,214.15,209.22,211.32,209.27,203.51,205.71,206.24,204.93,204,208.59,210.49,211.71,211.71,211.71,208.63,209.9,208.54,205.37,205.41,205.17,204.39,207.61,211.37,205.51,196.39,193.9,191.56,189.95,182.34,187.85,187.37,182,175.9,168.88,173.85,169.41,164.98,165.85,165.85,160.68,162.39,162.54,159.07,159.46,168.24,162.63,163.27,165.8,170.44,169.95,160.78,162.83,159.32,158.2,167.27,165.56,166.59,162.2,161.9,159.41,180.68,185.71,188.24,195.66,193.17,193.12,193.12,192.29,197.12,201.71,209.27,212.1,217.12,216.59,210.05,211.56,217.9,222.05,230.2,229.02,234.1,233.02,231.66,228.39,231.51,218.98,212.68,215.02,204.59,207.9,203.66,207.95,202.54,205.51,215.46,205.07,206.05,212.44,219.56,215.76,215.46,218.44,209.56,211.85,207.02,210.49,217.9,220.83,220.83,219.46,228.34,239.17,238.88,239.66,240.93,246.24,246.05,246.34,244.63,248,246.24,243.02,239.8,241.95,236.63,241.32,237.07,210.78,209.02,206.34,204.78,212,217.32,215.41,208,209.17,211.12,220,218.83,226.63,220.29,221.95,212.05,220.59,217.85,217.85,229.76,234.29,237.51,234.68,233.56,231.95,236,241.9,237.46,232.59,236.1,230.2,225.66,228.78,225.85,228.29,232.73,233.27,227.22,222.29,222.2,223.76,231.8,227.9,234.93,234.93,231.76,226.29,220.63,225.85,227.41,233.8,226.59,231.51,240.29,248.63,249.76,258.24,258.54,258.73,266,268.59,270.24,270.34,270.34,268.83,263.56,259.56,262.34,270.2,266,261.32,284.24,280.59,279.56,276.44,280.24,280.59,274,281.37,281.27,281.27,287.66,288.63,288.78,281.76,270.29,275.46,269.76,268.44,258.98,262.34,270.73,276.93,286.24,277.46,279.66,279.27,289.12,289.41,285.37,285.37,281.71,292.63,287.8,278,268.34,254.15,255.46,246.73,256.39,266.29,252.68,269.71,262.05,251.07,224.24,233.46,213.27,189.32,209.71,168.15,182.34,169.22,177.02,176.15,186.59,211.07,207.32,218.49,212.1,217.17,205.17,194.59,200.44,201.07,226.2,227.02,235.56,225.02,225.02,225.22,232.29,226.49,222.1,222.93,211.71,202,214.2,213.51,215.41,220.88,221.02,243.07,233.61,219.8,216.88,221.51,224.78,227.27,235.37,235.12,222.88,212.34,223.07,216.63,224,220.1,227.51,220.59,219.22,219.22,223.41,241.22,226.68,233.71,226.05,228.39,238.63,249.85,262.05,261.95,259.27,255.95,236.68,237.51,240.2,248.88,248.59,246.24,247.95,249.51,243.12,235.56,239.95,236.54,239.76,251.32,242.44,243.07,243.07,248.39,239.46,242.49,243.8,247.32,241.27,242.49,246.39,244.39,241.32,249.8,251.32,251.95,256.78,244,251.66,244.34,245.8,247.51,244.2,245.8,250.24,249.02,237.56,237.8,239.76,232.98,236.49,225.07,222.44,220.59,216.59,214.88,209.71,208.1,213.46,220,219.32,217.66,222.88,222,223.22,233.32,226,226.73,226.73,219.66,220.24,218.88,224.83,239.17,239.27,244.93,248.68,247.51,239.76,242.44,243.17,241.32,239.71,242.54,247.37,229.07,233.76,227.07,232.2,230.83,236.15,243.41,243.37,247.22,252.93,251.85,253.37,251.76,256.73,261.12,260.05,265.27,257.8,254.34,253.46,243.9,246.24,245.56,242.49,249.17,253.46,266.24,269.07,272.98,270.29,274.93,274.39,282.59,301.76,302.39,296.29,301.61,299.51,313.07,311.95,309.41,309.41,313.32,312.63,327.22,337.12,340.98,357.76,354.2,357.02,348.34,347.71,344.05,348.98,356.83,356.05,352.49,348.59,348.63,343.61,341.22,344.29,344.29,344.68,342.49,350.83,366.73,361.22,376.88,376.15,385.9,377.66,383.76,387.61,389.8,396.59,393.76,393.76,417.07,407.32,414.68,401.37,396.49,387.85,366.29,382.39,381.8,392.34,398.15,385.9,396.34,395.61,409.8,406.44,401.71,421.85,429.32,429.32,428,419.76,431.9,443.71,420.88,430.39,451.32,429.85,446.49,462.24,444.34,434.68,411.37,433.8,414.88,435.61,416.63,435.66,428.15,433.41,446,462.24,438.15,441.51,445.27,416.59,404.88,410.2,429.22,422.39,422.15,430.29,450.78,450.78,457.32,456.05,458.34,464.83,464.88,466.29,449.51,442.29,440.34,442.24,431.27,426.73,436.54,413.22,419.66,428.49,436.39,419.66,429.56,419.85,414.73,411.76,415.37,413.66,419.41,394.39,393.56,374.63,376.54,388.78,392.15,384.78,389.9,395.76,393.76,404.39,396.24,401.17,409.41,410.44,410.44,410.49,411.41,400.15,408.59,409.95,392.83,383.71,386.73,387.02,392.63,400.88,392.63,393.37,375.37,375.95,378.83,385.46,393.07,400.15,406.73,404.54,414.54,390.78,391.85,391.85,395.51,381.56,376.15,384.1,388.1,382.68,382.88,375.22,365.9,363.8,367.76,376.54,368.44,370.44,372.2,362.05,368.54,376,378.44,378.73,394.44,399.9,397.51,400,391.27,370.29,366,342.68,345.95,346,345.27,344.49,342.83,342.59,349.95,351.12,361.17,354.98,360.98,356.88,359.51,359.61,360.93,360.05,360.05,359.22,352.54,355.46,358.54,362.68,358.49,360.1,364.05,362.44,353.02,351.9,360.83,361.17,361.22,366.73,356.59,349.46,346.24,346.29,344.49,343.9,341.17,344.1,342.05,337.66,325.46,323.8,330.73,330.15,328.1,329.61,333.02,334.83,329.32,335.41,336.29,332.88,339.41,337.07,344.88,345.17,347.56,352.39,355.71,363.71,368.73,358.1,363.66,377.07,374.54,374.68,368.1,375.71,405.02,409.07,416.63,420.54,420.54,406.93,420.2,409.76,415.37,404.29,398.15,402.2,418.68,419.61,414.29,417.27,411.46,406.29,417.85,403.37,404.88,400.15,442.34,440.68,460.59,460.59,460.63,453.37,469.12,458,454.39,467.07,469.95,460.49,466.59,460.73,458,459.51,463.95,466.44,474.93,474.93,453.02,439.02,414.98,399.66,404.63,393.76,399.85,384,386.68,401.32,397.32,412.24,399.85,395.95,394.49,410.34,429.85,444,437.85,438.34,468.29,468.59,457.22,442.93,442.93,441.8,425.9,433.32,439.51,433.46,420.78,455.12,435.02,399.56,369.27,376.39,387.51,369.37,355.22,338.54,356.63,388.63,392.78,387.37,382.2,385.95,369.02,381.51,380.98,389.56,400.24,386.15,379.95,371.61,378.88,363.95,359.9,357.46,351.9,351.37,351.02,353.07,342.1,342.1,347.07,354.78,357.07,345.95,338.59,342.05,327.22,324.24,342.34,332.63,344.39,347.61,359.12,347.76,343.17,331.37,336.15,326.63,330.29,350.83,343.76,363.32,346.59,338.54,336.1,339.46,324.98,331.07,344.39,357.66,357.66,360.2,358.78,367.66,341.17,343.66,345.17,334.63,322.05,305.46,287.02,286.34,288.39,268.34,271.95,271.95,277.07,274.83,274.24,285.07,286.73,282.24,273.27,269.66,261.71,261.71,276.73,279.85,287.07,288.49,282,288.68,287.12,289.51,300.15,294.88,304.39,308.78,310.44,298.98,293.41,291.02,301.9,302.78,301.76,305.07,304.73,313.41,316.34,304.68,299.76,288.54,299.51,304,317.27,315.61,311.51,300.59,307.22,295.17,284.44,282.24,284.44,298.54,281.12,278.1,274.63,275.76,279.56,274.78,274.78,269.41,268.29,270.2,280.2,282.63,261.56,259.07,257.02,257.8,254.15,247.8,244.39,242.24,244.39,238.44,246.73,248.78,243.95,244.39,252.29,263.22,266.98,266.44,258.1,250.63,262,257.32,267.61,257.17,260.98,256.34,258.68,261.95,273.41,274.34,272.54,270.49,254.68,263.61,263.9,267.61,260.73,260.88,273.95,275.9,280.44,273.02,294,304.98,301.37,307.8,287.17,286.54,285.76,278.83,285.95,287.46,287.46,284.93,271.95,268.88,281.22,270.68,266.73,263.61,261.85,262.54,269.27,267.66,270,269.46,266.29,253.85,254,252.29,247.22,249.71,241.12,244.88,244.88,244,239.61,247.07,243.8,243.8,245.71,264.39,266.88,276.93,274.93,279.07,283.22,279.37,277.71,277.71,277.32,275.66,274.93,285.17,301.56,298.83,300.2,306.34,311.56,301.02,294.15,305.37,308.15,304.44,292.59,303.07,293.9,293.56,291.8,293.27,302.78,301.66,292.93,287.85,287.85,280.98,277.95,286.59,283.8,282.44,282.05,279.71,275.27,276.98,277.22,271.02,277.51,271.22,267.95,262.93,264.73,264.05,275.95,276.39,281.17,286,283.76,299.22,298.34,291.66,289.17,309.95,307.76,294.34,290.78,279.37,278.15,285.66,285.66,308.63,310.1,302.24,307.32,305.51,305.07,302.1,295.85,299.8,298.2,290.29,283.61,297.66,301.95,313.95,304.15,301.95,297.12,295.17,298.68,296.93,297.22,292.63,300.54,297.17,315.32,310.88,316.68,329.61,332.54,323.07,322,324.54,339.56,360.63,360.63,349.71,332.68,337.02,337.41,330.59,329.46,327.12,318.63,319.17,329.02,331.07,337.17,335.71,330.05,330.05,326.34,320.98,323.17,318.44,319.27,325.8,327.17,313.8,307.85,311.71,311.71,302.73,298.68,295.85,304.78,310.24,311.17,314.78,312.59,317.85,316.78,316.88,315.56,320.24,319.41,320.39,328.68,346.68,347.32,348.24,345.17,332.54,337.46,341.02,338.44,330,325.37,319.22,314,333.07,318.68,313.27,310.05,310.2,312,309.32,318,310.68,310.83,318.59,325.27,332.15,341.17,343.37,343.37,342.88,343.46,340.83,342.34,341.61,342.98,345.61,350.2,340.88,343.9,344.93,339.9,331.22,336,334.54,331.41,332.73,318.05,331.85,331.51,330.88,332.24,336.83,341.27,338.93,336.93,342.49,340.24,337.61,336.98,336.59,337.27,329.41,327.9,326.24,332.05,324.39,314.78,320.24,322.29,326.2,338.54,343.61,354.05,355.71,355.12,352.59,358.88,367.61,364.78,376.44,376.29,374,378.34,383.51,374.2,376.1,376.1,374.98,378.1,371.32,374.1,371.32,370.39,362.39,359.46,356.73,359.27,365.66,379.46,381.27,389.22,400.93,397.12,397.85,400.83,383.85,416.98,421.9,421.9,424.68,422.73,419.51,416.29,401.66,401.27,403.46,407.07,414.39,406.49,401.85,406.78,401.9,401.9,412.73,406.24,413.76,426.88,435.32,426.98,429.66,435.12,429.51,434.49,420.29,418.29,417.61,421.85,424.29,412.68,415.46,414.05,417.37,418.05,397.71,399.17,398.2,387.8,387.8,393.71,397.51,419.07,419.51,436.39,448.05,437.61,442,464.15,467.17,460.83,466.15,482.83,476.2,461.02,475.22,459.32,446,454.88,457.46,458.54,469.51,535.85,537.61,571.37,579.51,581.71,575.07,575.07,606.34,598.78,624.44,605.32,602.83,599.76,598.2,596.1,622,597.66,592.05,594,567.46,546,520.83,532.29,548.59,545.27,544.29,560.2,557.85,551.02,535.12,547.95,559.51,586,581.51,582.05,574.68,591.41,600,608.83,623.46,623.85,611.17,629.27,621.95,616,615.95,631.66,631.66,647.17,641.85,616.05,609.76,625.22,617.76,652.24,634.49,638.73,657.66,658.88,686.59,698.24,689.56,721.12,748.54,748.54,703.37,680.68,678.1,688.39,694.44,645.02,641.61,641.56,646.78,667.41,667.41,641.95,637.51,639.71,665.32,635.27,651.46,638.39,621.9,582.93,572.93,557.37,562.34,557.32,537.95,524.15,533.71,526.1,500.29,535.71,495.17,452.2,441.07,434.15,423.41,449.12,454.05,461.66,475.32,489.8,521.71,526.78,529.9,526.78,528.44,508.59,501.71,482.49,477.37,462.73,466.2,469.46,469.46,432.1,435.56,436.05,421.37,420.83,423.66,442.2,425.41,444.98,425.27,432.83,426.1,435.37,443.41,456.44,458.54,467.17,536,524.39,505.9,489.32,487.07,496.68,498.78,502,500.2,496.1,515.56,521.56,528.49,508.88,532.88,546.59,542.2,532.1,525.95,512.44,521.22,526.39,518.98,527.71,507.71,486.1,486.49,496.24,514.59,545.51,553.22,545.85,530,507.8,487.41,483.8,469.95,475.66,476.73,479.85,501.27,500.68,509.66,496.59,479.02,479.02,477.8,480.73,487.02,503.41,492.05,493.51,501.56,478.54,497.85,479.22,500,528.1,529.76,506.83,424.83,439.61,437.66,435.51,435.51,438.15,432.34,416.15,410.54,426,438.39,484.2,497.12,484.93,484.93,484.59,463.71,474.93,503.37,500.49,515.85,515.85,533.56,532.83,511.41,503.37,444.44,430.49,434.2,451.22,445.07,438.63,442.24,456.59,461.17,450.24,467.95,458.93,447.22,466.63,485.46,485.46,520.93,509.07,503.32,482.15,465.41,454.73,476.63,447.9,456.73,441.66,444.88,460.2,435.46,453.46,424.78,434.39,466.54,462.83,491.66,502.98,496.2,497.85,502.44,462.05,472.88,459.41,449.41,444.68,431.41,423.85,432.73,432.2,362.63,315.71,333.51,319.71,379.85,341.71,339.27,346.44,346.54,338.2,335.61,335.61,325.56,342.49,355.76,377.66,389.17,383.22,375.02,375.37,379.37,393.76,392.29,392.73,403.02,415.37,418.83,450.2,472.83,464.98,465.61,478.05,481.22,478.54,467.51,462.59,455.46,455.46,470.15,469.17,472.2,460.78,478.93,498.78,503.66,518.49,529.56,541.22,556.78,566,566.73,563.9,584.59,587.02,594.24,594.24,602.93,595.51,623.95,620.73,614.63,608.59,601.22,589.71,593.85,596.54,596.54,584.98,606.93,596.29,600.54,607.46,578.59,585.9,567.95,552.49,558,552.34,532.78,535.76,545.02,542.73,542.68,546.15,559.71,532.39,511.61,525.71,532,530.63,545.71,579.95,603.51,623.17,606.2,611.17,589.61,602.68,595.37,571.76,564.83,574.05,567.9,568.29,574.39,595.12,580.54,580.54,577.95,579.12,605.9,640.83,641.27,659.71,682.93,734.49,766.98,769.61,774.73,780.44,823.85,793.8,803.02,811.76,788.83,765.02,767.17,799.51,816.2,888.54,896.34,916.24,931.51,905.8,958.73,938.2,885.85,940.34,912.49,936.29,987.95,987.22,1008.63,986.78,968.15,1008.34,1068.39,1073.66,1082.49,1105.51,1092.73,1091.56,1144.88,1063.56,1158.54,1162.59,1160.59,1235.61,1176.15,1194.63,1155.85,1204.05,1180.24,1114.63,1102.05,982.29,1011.56,1092.34,1095.27,1123.22,1123.22,1153.56,1172.98,1168.24,1142.24,1105.61,1157.17,1204.49,1231.32,1286.39,1260.78,1176.29,1158.54,1134.2,1100.1,1212.44,1297.17,1349.22,1347.66,1398.44,1398.44,1389.22,1435.95,1427.46,1392.24,1538.63,1522.68,1675.27,1656.34,1595.22,1683.37,1687.17,1649.41,1626.1,1642.1,1769.51,1769.51,1780.49,1898.1,1939.41,1949.51,1898,2001.17,2123.32,2125.8,2023.8,2135.61,2046.05,1850.73,1867.76,1925.32,1870.73,1820.73,2001.66,2019.37,2008.1,2008.1,1950.15,2053.41,2035.85,2088.63,2053.51,2039.07,2092.68,2027.12,2011.56,2013.02,1852.1,1954.98,1936.83,1806.34,1899.12,1966.39,2042.39,1977.32,2078.68,2155.12,2252.15,2252.34,2167.17,2062.93,1972.44,1929.41,1863.85,1733.95,1742.54,1569.76,1648,1794.39,1786.54,1786.54,1842.73,1841.85,1984.05,2056.15,2051.66,2080.78,2271.51,2225.51,2230.39,2219.85,2187.41,2192.1,2377.95,2349.85,2423.02,2558.83,2459.95,2529.07,2522.73,2644.93,2811.95,3122.93,3251.66,3154.29,3642.98,3879.66,3739.41,3920.15,3785.41,3534.93,3324.59,3408.49,3570.68,3717.56,3663.41,3663.41,4370.15,4528.83,4504.98,4736.59,5051.22,5190.73,5266.19,4858.54,4214.68,4630.63,4565.32,4350.63,4857.9,4788.34,5307.27,4979.32,5088.73,5531.66,5531.66,5909.17,5130.59,5114.68,5919.81,5523.56,5586.73,5630.68,5035.51,4758.83,4758.83,4803.66,4577.46,4628.29,4837.27,4777.07,4570.73,4795.71,4411.12,4161.95,4141.22,4221.76,4735.71,4680.39,4830.29,4492.44,4391.22,4002.59,3604.88,4266.63,4014.78,4046.34,4354.49,4357.02,4299.85,4280.83,4200,4236.68,4445.32,4633.32,4739.8,4935.37,4589.07,4571.27,4752.83,4716,4441.12,4551.07,4577.56,4562.88,4550.54,4676.73,4553.37,4663.8,4673.95,4958.98,4958.98,4879.32,5013.51,4767.85,4757.37,4507.46,4524.88,4519.76,4768.29,4955.12,5092.49,5347.12,5228.68,5270.88,5279.41,5141.37,5195.51,5195.66,5353.12,5243.37,5190.05,5100.29,5307.32,5052.88,5019.51,4824.59,4649.71,4459.17,4542.63,4287.02,4414.15,4371.07,4456.93,4178,4280.73,4408.29,4530.54,4796.24,4557.41,4315.8,4066.29,4171.22,3879.17,3201.9,3365.85,3576.34,3537.12,3957.56,3894.83,3796.63,3507.41,3475.22,3440.34,3368,2900.05,3452.2,3072.15,2932.93,2932.93,3155.85,3368.1,3568.68,3509.8,3712.68,3546.73,3307.9,3244.63,3244.63],"브로드컴":[null,100,99.48,100.2,99.18,100.51,99.63,100.76,101.66,101.79,100.84,101.59,101.59,101.8,100.61,100.44,98.7,98.7,99.58,98.87,97.31,98.6,98.82,100.83,100.18,99.87,100.76,100.76,100.01,103.31,103.61,106.69,106.65,110.42,113.06,114,114.86,113.47,111.4,113.74,113.94,115.12,115.34,114.98,115.52,114.66,114.76,115.42,114.65,115.02,116.24,117.49,117.49,118.8,119.58,117.58,117.47,119.09,117.78,120.13,121.33,121.91,121.69,122.42,122.64,123.97,126.39,126.44,125.27,126.15,124.16,123.5,123.54,120.62,121.4,121.09,122.27,122.31,123.37,123.57,122.87,122.26,122.17,122.26,121.24,121.45,121.87,121.74,121.48,116.81,118,118,119.42,118.99,119.29,121.84,121.54,123.54,124.63,123.78,124.57,123.3,123.58,125.89,125.58,124.74,126.44,125.68,127.57,129.17,129.04,131.75,133.47,134.39,129.09,132.7,130.72,133.11,132.08,133.79,134.49,134.69,134.69,133.91,133.72,130.99,142.12,140.83,141.75,141.98,142.36,135.88,135.5,135.65,134.31,132.89,131.92,134.65,134.01,136.87,136.27,136.95,135.55,131.4,134.6,130.68,130.13,128.29,128.29,129.33,131.24,133.8,135,134.51,137.6,138.09,139.76,139.05,140.09,142.05,141.51,141.33,141.29,142,143.51,140.13,139.8,137.73,138.7,141.47,139.76,139.13,140.96,140.35,139.13,134.41,136.34,140.1,141.66,141.5,137.89,139.24,139.38,142.49,143.46,142.41,137.13,135.83,134.98,137.37,140.75,141.12,141.12,139.06,139.25,137.67,136.31,138.33,138,137.5,137.89,139.9,139.49,139.46,135.64,134.22,133.59,131.5,132.49,134.33,135.65,135.43,134.27,133.73,135.13,136.06,137.22,137.6,137.36,139.82,138.89,138.46,137.74,135.47,136.24,136.41,136.38,136.4,138.3,137.26,136.11,141.21,145.87,147.36,144.78,144.9,152.79,154.96,151.5,152.1,148.33,147.95,147.98,147,148.31,151.94,151.8,153.49,154.44,153.76,153.76,157.67,158.93,154.89,151.6,155.2,151.63,147.19,146.1,147.35,147.35,145.13,145.15,144.45,146.31,144.81,148.38,147.63,147.24,148.33,146.03,146.49,146.49,144.12,144.69,145.41,143.45,149.09,150.72,150.77,151.67,152.03,149.92,146.76,147.13,147.57,147.57,146.99,148.42,150.65,148.75,146.36,146.8,143.43,138.08,140.04,137.07,134.56,138.49,133.34,131.49,127.37,134.22,132.55,128.19,131.5,136.47,137.28,138.29,140.62,138.97,138.97,139.38,138.82,139.23,141.67,141.24,140.61,137.62,135.86,140.08,137.91,140.13,137.95,137.89,141.71,146.76,145.86,145.51,149.51,142.31,136.77,135.33,137.36,136,135.4,138.33,136.45,132.16,131.58,131.58,127.13,132.21,132.33,131.95,127.8,131.07,133.87,134.19,133.69,137.89,139.24,140.57,139.37,135.61,132.4,130.35,127.53,127.87,128.66,129.98,128.1,128.64,127.72,125.77,128.72,131.76,133.37,132.92,135.97,135.9,136.67,134.89,134.3,133.7,131.77,133.48,133.17,134.32,135.98,139.61,139.61,139.42,139.26,140.75,143.13,144.27,144.77,147.14,147.79,144.04,145.64,145.98,147.18,149.9,150.89,147.69,145.71,145.86,144.98,145.02,140.95,140.45,137.98,136.75,135.48,135.16,133.61,133.61,137.03,138.3,138.16,139.91,135.93,117.25,113.05,113.49,116.32,116.58,117.47,117.44,121.01,121.36,126.18,124.62,123.43,125.74,123.83,121.06,120.81,121.62,121.14,123.02,122.54,120.93,118.5,117.86,115.75,115.35,116.53,116.85,115.43,117.54,115.89,114.8,116.7,118.92,119.73,120.05,120.97,122.3,122.3,122.52,123.64,120.59,129.87,134.35,129.85,128.37,131.45,131.97,131.12,133.86,135.01,136.76,138.53,139.29,138.28,137.04,137.61,137.77,139.32,138.53,139.27,138.57,136.37,134.78,136.64,129.45,127.81,130.07,129.81,133.07,132.43,127.32,127.47,127.66,127.9,122.12,124.09,119.02,118.1,123.41,124.79,128.36,123.27,122.89,127.45,130.88,134.15,133.45,124.87,125.54,126.31,131.97,132.68,127.94,127.15,128.43,128.43,128.37,131.39,131.68,131.34,131.65,132.56,135.17,129.57,129.57,126.89,127.62,133.59,137.83,142.38,144.23,142.29,141.9,139.41,136.18,135.07,136.75,130.55,130.55,138.56,140.07,141.6,141.98,141.55,128.96,130.23,132.88,131.82,137.52,139.33,139.91,140.08,143.22,140.54,142.57,145.64,145.64,144.22,143.79,147.16,149.61,149.43,148.71,151.22,149.79,148.98,151.95,150.76,154.23,150.25,153.03,153.96,156.01,157.08,157.18,157.42,157.42,157.27,158.26,156.87,154.39,155.56,153.55,151.59,153.76,152.3,153.49,154.68,151.52,148.26,147.52,150.24,150.56,151.44,149.76,162.09,164.07,167.13,162.5,165.73,163.41,163.14,165.86,165.26,166.99,167.91,170.75,169.22,169.86,168.63,169.9,170.02,169.44,171.71,172.77,177.02,176.67,177.84,178.98,177.91,177.91,175.89,176.25,175.52,174.11,173.33,174.62,177.79,178.07,176.35,176.29,173.97,171.58,169.41,169.78,169.72,163.82,168.63,169.95,166,161.87,152.21,153.74,150.33,145.23,142.91,142.91,142.1,141.9,143.29,140.51,141.37,148.36,148.37,152.32,153.48,156.46,158.29,156.2,157.24,148.49,148.51,155.26,154.94,155.82,152.99,155.9,154.4,157.15,159.53,160.73,167.71,164.91,159.08,159.08,157.83,153.53,153.85,153.27,154.15,159.36,161,158.65,159.18,161.81,161.93,165.36,167.95,169.62,167.73,168.03,168.49,167.27,161.92,159.33,155.53,149.46,148.77,150.79,151.31,153.96,153.91,158.41,151.63,150,152.87,155.66,156.55,160.53,160.6,151.95,154.79,153.87,154.15,158.23,157.82,157.82,153.02,158.03,162.5,163,163.39,164.41,166.4,167.84,162.11,161.18,161.28,160.67,162.29,158.72,159.39,157.64,153.98,154.62,153.07,154.15,153.47,150.8,153.24,157.14,154.16,150.95,152.52,153.25,156.85,157.27,162.11,161.08,161.61,160.1,161.69,160.51,156.52,157.64,161.83,162.8,160.9,162.06,163.52,165.61,170.31,175.35,174.86,174.07,175,174.63,176.19,175.15,172.52,174.72,173.69,177.4,174.03,176.03,175.84,178.47,176.6,177.81,177.81,176.56,173.5,171.15,172.94,173.76,176.48,175.54,175.92,178.52,183.04,176.12,180.43,180.8,182.84,180.97,178.12,178.42,178.96,178.96,177.55,176.74,175.03,176.46,180.02,175.44,175.17,174.57,172.39,171.01,167.08,168.17,172.08,169.27,171.45,172.42,172.42,172.02,174.76,178.49,180.91,172.56,177.74,177.29,176,170.39,170.43,173.99,177.22,178.51,176.02,175.44,178.77,181.31,180.9,177.44,177.44,173.52,176.27,172.67,170.03,162.82,157.84,159.63,152.97,152.23,159.12,153.14,159.39,153.02,150.46,138.32,146.8,137.34,122.16,130.78,104.74,111.4,93.73,108.58,107.33,108.03,118.8,121.48,135.78,128.81,134.07,132.39,124.87,132.37,130.81,140.96,141.42,145.79,142,142,145.13,149.44,143.75,144.22,148.46,144.22,138.28,145.16,144.58,147.86,149.9,147.82,154.12,151.67,145.01,146.44,147.9,147.51,149.51,153.57,153.78,149.9,146.94,148.86,145.41,152.73,151.85,155.61,153.44,154.48,154.48,157.47,160.58,158.1,162.64,161.92,166.43,172.83,172.48,177.05,177.3,176.07,175.91,164.02,167.65,169.8,173.5,175.02,177.96,169.06,175.07,173.82,171.41,172.46,171.65,172.97,176.23,174.62,176.15,176.15,178.01,174.84,178.44,179.52,178.37,173.83,175.93,175.21,173.85,174.61,177.08,175.52,175.22,172.91,170.75,174.59,171.62,172.46,174.27,176.87,179.37,183.37,184.01,183.8,181.99,182.79,180.93,186.3,183.94,183.05,184.44,183.51,183.82,183.61,184.28,186.5,187.69,189.66,189.37,192.54,193.84,200.76,209.4,196.6,202.66,202.66,195.73,201.03,199.39,200.85,202.24,204.87,204.95,204.32,200.87,196.43,201.9,196.32,196.84,199.23,205.09,203.39,203.43,205.82,199.25,204.42,203.24,204.78,208.46,210.34,213.54,213.02,212.35,212.14,211.43,209.82,210.5,207.74,208.48,208.12,202.71,200.79,193.87,198.23,195.23,196.13,197.53,203.6,212.67,212.53,209.69,202.76,209.91,206.71,208.55,212.64,212.52,212.53,214.6,214.04,216.09,219.01,218.23,218.23,220.53,224.23,225.9,225.43,223.24,229.87,235.02,236.42,232.41,228.96,226.6,229.94,233.44,237.26,237.93,242.65,239.48,241.83,237.57,240.92,240.92,241.15,239.57,242.8,244.49,237.43,239.04,237.57,247.58,248.84,248.9,250.93,251.95,252.43,248.95,248.95,256.45,257.9,260.66,259.66,259.53,259.02,248.31,252.24,251.55,260.62,266.28,259.75,262.79,260.21,263.95,265.02,262.47,267.12,271.55,271.55,273.12,269.41,269.84,273.58,265.99,263.5,268.51,255.27,262.37,273.37,268.31,258.56,247.69,251.35,235.22,247.7,244.34,253.33,251.92,262.87,267.01,270.03,259.17,264.93,265.39,259.12,255.33,257.8,269.16,263.9,254.71,258.9,265.76,265.76,272.76,270.18,269.4,271.08,270.86,270.07,270.79,266.51,268.02,267.35,257.97,255.32,256.74,254.12,260.28,263.47,260.4,256.41,260.37,254.73,251.35,248.22,247.83,250.48,252.71,243.51,245.73,235.85,240.44,246.59,245.65,242.19,246.65,254.06,251.96,256.4,256.6,257.13,261.14,263.74,263.74,261.49,264.52,259.53,265.23,258.96,258.83,259.05,261.7,262.83,265.69,262.85,260.06,263.09,258.81,259.43,259.34,260.57,262.47,258.08,264,266.43,266.26,262.24,261.42,261.42,264.27,262.18,262.72,268.12,271.23,270.26,268.91,266.54,261.36,260.02,261.65,267.47,265.97,269.78,269.27,265.43,266.71,270.32,271.04,270.63,271.81,272.38,272.3,271.05,270.63,269.28,270,270.4,271.46,272.57,267.29,261.86,264.41,265.32,269.39,268.82,269.93,271.23,276.92,278.57,277.63,275.37,274.67,277.89,277.89,277.29,276.05,275.55,278.16,278.61,280.23,284.63,283.29,282.54,276.3,274.16,279.52,281.59,281.94,281.9,274.17,273.32,270.77,272.13,265.76,271.05,272.92,275.79,275.2,274.91,270.97,270.82,277.85,281,281.07,284.99,284.43,287.09,287.79,291.51,298.1,292.09,295.7,296.87,294.85,299.89,302.85,306.34,312.09,312.11,311.46,306.42,310.12,314.49,315.91,317.59,318.07,320.96,317.56,308.94,309.97,311.98,311.98,305.2,315.12,309.16,309.77,308.48,311.64,315.47,329.67,328.64,325.77,352.72,347.12,343.35,357.28,346.57,354.55,360.17,360.85,365.85,371.21,371.21,376.5,373.56,375.57,371.37,371.55,370.38,374.63,359.04,355.7,345.72,346.84,347.34,347.31,333.46,333,333,322.63,314.91,305.84,297.74,302.41,298.25,311.08,302.81,312.75,327.14,330.96,336.94,324.33,329.53,328.12,335.15,341.36,330.2,320.19,323.07,336.57,333.47,323.3,323.85,323.85,322.44,315.59,323.86,328.33,328.01,318.34,327.09,323.08,332.79,318.67,321.6,333.36,328.18,322.66,317.05,330.98,339,336.52,340.84,335.75,341.36,334.68,349.79,351.15,353.39,358.18,352.39,351.6,350.09,354.49,342.91,336.14,336.73,327.77,324.2,326.69,330.86,320.43,320.43,327.49,333.7,333.75,330.97,327.74,328.26,312.73,312.44,323.27,309.56,321.82,324.51,337.07,323.85,323.92,314.32,324.64,316.66,319.15,328.46,325.35,339.58,318.59,304.99,303.31,293.91,292.7,296.85,307.48,325.69,325.69,323.93,320.3,322.04,314.55,313.38,319.95,315.68,310.58,302.23,289.03,290.45,294.1,277.61,278.44,278.44,281.29,277.01,277.28,284.26,282.38,278.32,273.83,271.27,266.82,266.82,265.96,269.48,278.37,278.46,269.62,268.79,268.99,270.61,276.1,274.2,284.21,285.76,289.06,286.18,286.51,285.38,294.71,297.96,299,299.5,296.62,305.29,308.67,307.91,304.61,297.5,307.34,304.56,311.7,312.11,308.03,300.74,311.83,306.23,295.24,295.82,296.41,307.18,290.84,287.11,282.76,278.69,274.73,279.31,279.31,278.18,282.05,285.85,291.7,295.42,281.23,285.19,279.27,280.59,280.22,275.31,269.22,266.69,261.7,258.12,259.51,260.18,251.34,247.93,255.06,267.94,270.7,267.74,257.12,244.4,240.53,240.42,244.55,238.48,243.1,242.8,243.06,240.27,251.12,254.91,256.89,257.51,254.29,264.06,262.5,261.27,254.64,247.99,259.81,265.35,269.2,262.14,282.86,289.29,286.57,292.82,285.74,285.95,287.65,288.93,295.97,297.97,297.97,295.89,291.59,291.13,307.68,307.53,301.97,296.3,293.61,289.52,296.54,304.16,310.81,318.86,320.75,311.58,310.41,306.9,303.77,313.38,308.83,308.47,308.47,309.08,304.25,311.47,312.21,312.21,309.05,312.83,309.91,328.57,322.12,321.03,322.82,324.94,323.3,323.3,323.44,320.67,314.49,318.71,324.77,326.67,327.03,334.23,330,324.67,326.66,336.56,338.25,333.7,335.75,343.1,335.98,334.7,331.26,335.65,336.32,339.32,335.33,332.56,332.56,324.72,321.72,325.98,322.6,326.9,331.84,331.44,334.27,353.32,353.41,349.07,353.04,347.6,343.31,344.22,353.15,349.57,355.41,352.32,359.43,355.55,352.29,356.93,355.22,350.01,348.82,349.27,353.87,358.22,358.74,354.24,351.23,347.67,347.67,350.32,347.07,344.35,348.56,345.94,350.3,353.07,354.29,353.46,353.4,354.31,347.32,344.07,345.31,349.82,356.22,341.92,342.4,340.7,351.85,351.25,345.36,349.7,350.48,352.42,357.25,358.17,367.12,378.52,380.95,378.79,383.33,379.43,406.95,453.81,453.81,448.57,451.15,441.09,453.4,447.99,441.12,442.59,449.05,449.28,477.61,475.25,494.82,493.29,484.73,484.73,484.69,473.32,470.39,459.07,458.78,473.73,473.47,481.64,484.35,489.39,489.39,481.24,473.5,472.81,490.11,492.52,496.93,497.16,496.16,508.32,504.46,503.31,496.03,500.73,503.43,512.59,498.68,498.93,502.42,501.79,513.71,498.24,494.15,492.29,500.9,493.14,475.03,470.66,463.32,476.91,470.45,465.12,461.83,461.13,483.08,477.85,489.46,477.11,475.64,480.81,496.92,498.23,515.32,487.2,487.2,487,487.06,478.55,478.84,479.73,471.56,476.26,486.71,475.56,474.62,474.17,463.77,451.37,462.94,465.63,455.74,456.09,464.57,463.78,466.22,454.98,460,460.03,471.97,477.9,479.32,488.34,505.67,493.15,503.98,493.83,495.3,484.58,476.65,481.45,491.99,474.42,461.64,468.12,469.74,469.8,476.26,486.52,492.87,491.84,501.32,508.76,508.89,534.66,528.75,543.28,544.64,535.79,545.94,555.98,547.88,542.74,542.74,546.58,530.59,528.42,525.34,516.91,519.29,515.92,509.87,504.57,514.97,527.28,574.71,598.74,608.46,617.84,630.82,640.46,636.32,620.01,629.45,626.49,626.49,632.02,628.83,626.73,623.29,606.05,591.09,585.74,585.9,600.17,604.44,603.37,614.21,618.5,618.5,622.57,616.27,638.73,676.31,681.5,684.75,700.13,686.81,672.78,679.98,674.61,658.89,670.06,683.65,694.12,682.7,701.92,711.8,716.65,706.35,698.89,704.8,706.39,695.45,695.45,684.88,685.38,728.63,723.87,730.99,723.79,719.98,726.17,781.27,782.99,749.76,753.81,785.64,730.76,722.05,721.36,702.37,704.82,689.88,690.85,691.28,712.49,752.69,755.75,754.69,743.48,736.35,740.08,740.08,753.96,747.53,761.19,735.66,747.91,746.05,744.92,738.38,771.94,750.5,731.86,742.12,716.19,702.99,672.68,683.71,697.52,701.78,722.78,750.5,747.46,726.04,693.99,691.59,713.67,731.65,727.63,740.06,729.06,744.21,746.84,770.58,801.93,788.5,779.1,789.56,781.28,777.4,777.98,786.11,786.11,788.68,776.52,761.67,741.83,738.12,743.1,789.04,782.44,785.44,804.33,815.81,835.06,937.51,968.81,1021.2,1006.49,1006.49,968.54,926.14,889.06,882.68,888.94,885.96,896.49,916.19,925.5,965.56,965.56,951.09,974.85,967.84,974.2,952.57,949.62,957.17,945.78,870.96,896.31,878.61,899.32,914.46,845.05,833.44,846.67,838.8,801.38,897.2,820.93,803.06,793.34,803.62,760.9,813.78,827.85,829.86,871.96,880.51,927.63,925.34,936.46,926.63,925.68,906.47,928.92,891.28,901.17,883.24,876.26,909.15,909.15,853.15,860.57,853.31,764.98,786.31,827.57,883.75,918.87,936.34,915.85,907.2,902.73,934.84,955.39,965.66,976.27,980.07,994.42,964.26,963.2,935.12,952.93,959.8,986.32,977.61,1009.16,1038.3,1036.85,1013.35,1017.98,982.63,987.32,1013.62,1004.47,1005.03,1001.62,968.84,956.78,965.99,960.52,1000.84,986.32,947.96,943.21,941.15,971.02,1002.57,1026.36,1025.41,998.99,983.97,969.23,951.37,920.43,925.07,923.28,911.55,915.41,917.02,920.32,919.87,891.56,891.56,905.02,929.76,938.91,952.37,951.87,1002.46,999.16,959.35,1022.95,1008.77,1255.23,1395.95,1341.39,1248.65,1219.05,1232.84,1297.39,1338.32,1338.32,1370.04,1349.88,1315.43,1294.54,1295.33,1298.51,1320.06,1276.68,1280.42,1280.42,1252.5,1257.97,1254.68,1273.1,1280.98,1325.81,1325.81,1341.84,1345.19,1341.67,1366.35,1128.65,1157.85,1152.21,1204.2,1235.52,1215.76,1242,1295.44,1291.86,1255.63,1312.41,1312.41,1319.73,1316.66,1301.25,1301.25,1276.06,1277.18,1266.07,1220.95,1161.04,1130.94,1189.01,1104.47,1113.57,1046.23,1046.85,1069.74,1002.01,1088.61,1029.93,1061.42,1084.54,1068.51,1091.85,1086.05,1053.49,1092.02,1063.93,1070.19,1067.9,1051.2,1001.01,960.36,944.33,934.89,940.98,960.91,859.96,816.85,860.68,871.24,1033.84,962.09,1015.91,995.92,999.22,974.98,954.77,954.77,928.08,946.9,987.83,1050.59,1073.82,1074.71,1067.45,1074.71,1101.85,1137.08,1120.78,1117.26,1143.61,1160.14,1162.54,1237.25,1297.78,1296.11,1299.01,1276.51,1287.79,1293.65,1282.76,1287.23,1277.12,1277.12,1315.82,1336.93,1351.11,1351.67,1388.74,1434.2,1457.81,1451.39,1378.8,1364.01,1365.96,1412.19,1429.84,1388.69,1407.67,1392.43,1402.98,1402.98,1395.89,1417,1472.83,1477.75,1508.57,1503.99,1539.17,1478.25,1507.06,1536.55,1536.55,1530.96,1517.67,1551.73,1537.77,1532.08,1538.89,1568.71,1567.98,1599.48,1582.11,1609.3,1555.59,1584.06,1612.09,1620.3,1643.31,1660.73,1689.76,1639.96,1611.7,1662.4,1635.66,1684.46,1696.13,1702.89,1696.91,1746.78,1725.89,1737.84,1710.54,1707.3,1646.71,1625.83,1617.06,1641.63,1642.92,1664.02,1676.53,1723.44,1660.56,1660.56,1665.31,1688.48,1709.2,1869.95,1930.04,1879.89,2063.6,2008.1,2009.44,2033,2010.16,1932.94,1928.36,1926.07,1891.73,1892.57,1894.63,1876.71,1867.94,1830.92,1842.15,1861.58,1888.32,1889.39,1873.3,1878.44,1929.2,1926.52,1812.66,1991.74,1921.55,1961.75,1977.5,1950.58,1950.08,1913.34,1900.16,1922.44,1977.39,2021.61,2082.58,2155.23,2102.13,2063.93,2024.4,1965.16,2004.47,1985.54,1951.14,2001.17,1965.27,1983.47,1898.38,1912.22,1913.28,1901.28,1979.01,1936.57,1899.6,2110.45,2149.92,2219.95,2219.95,2250.04,2155.79,2130.6,2125.24,2127.59,2179.02,2239.66,2268.64,2305.94,2269.08,2009.77,1897.43,1905.75,1820.43,1841.98,1900.5,1906.58,1950.53,1955.55,1955.55,1966.22,1950.92,1953.49,1932.55,1941.04,1917.58,1919.54,1918.03,1856.5,1926.24,1966.66,1980.07,1897.87,1915.35,1963.87,1963.87,1857.17,1835.95,1817.47,1787.09,1813.89,1858.23,1860.74,1846.73,1849.91,1848.85,1788.65,1720.08,1733.82,1858.95,1920.49,1900.94,1913.9,1849.18,1815.68,1815.68,1856.83,1862.25,1864.93,1857.45,1844.55,1817.47,1855.55,1796.3,1784.3,1780.22,1752.41,1773.02,1858.12,1845.33,1930.59,1912.89,1907.25,1875.98,1798.87,1814.28,1794.13,1764.09,1785.92,1733.82,1800.83,1777.26,1780.17,1727.73,1678.93,1638.34,1728.24,1750.46,1756.38,1756.38,1755.71,1864.82,1957.84,1981.74,2074.66,2120.44,2126.19,2215.2,2224.97,2270.03,2231.45,2245.63,2359.99,2344.85,2360.6,2335.14,2232.56,2263.95,2330.84,2352.34,2325.65,2386.29,2375.57,2303.65,2401.03,2392.26,2341.28,2327.27,2455.69,2374.17,2349.15,2295.33,2332.68,2314.87,2312.47,2312.47,2356.41,2355.58,2381.93,2494.67,2568.37,2688.98,2675.92,2339.1,2153.83,2214.53,2189.74,2077.73,2152.94,2133.4,2199.68,2103.47,2193.87,2296.89,2296.89,2189.57,2122.68,2133.4,2115.75,2038.19,2079.68,2109.27,2062.31,2012.68,2012.68,2087.78,2070.36,2170.36,2239.71,2233.35,2144.45,2172.71,2201.57,2090.85,2070.63,2111.56,2158.13,2215.7,2191.47,2132.56,2139.82,2126.92,2067.79,2165.61,2173.66,2190.13,2334.92,2335.59,2348.37,2388.52,2358.59,2323.3,2323.13,2333.02,2194.37,2191.24,2121.84,2024.01,2032.67,2057.35,2003.24,1991.96,1985.54,2074.6,2059.24,2067.9,2064.21,2050.59,1994.3,1998.44,1998.44,2057.96,2034.62,2014.8,2021.27,1924.84,1894.41,1895.75,1939.25,1996.82,2025.02,2035.51,1982.19,1956.33,1970.02,1951.92,1982.8,1960.97,1918.81,1983.03,2024.18,2098.44,2102.35,2010.94,2018.76,1980.74,1995.14,1933.39,1922.66,1835.67,1868.28,1867.05,1886.2,1804.9,1796.19,1838.01,1911.5,1964.43,1926.41,1820.76,1799.26,1854.54,1817.41,1627.84,1639.9,1783.91,1853.7,1927.63,2034.51,1937.63,1861.63,1907.42,1976.94,1935.62,1699.76,1750.8,1681.17,1679.94,1679.94,1744.04,1810.82,1908.87,1900.5,1921.27,1771.06,1732.2,1742.36,1742.36],"삼성전자":[null,100,98.43,99.21,99.83,98.82,100.73,100.84,101.8,101.4,101.63,100.11,101.01,101.07,100.45,101.24,101.24,101.4,102.47,101.57,99.89,101.69,104.55,104.61,107.53,108.99,105.22,102.98,103.82,103.76,105.28,104.49,106.91,107.19,110.67,112.08,112.08,112.08,110.84,109.89,110.56,110.84,111.12,109.04,107.87,107.87,107.75,106.63,105.56,105.96,106.8,106.35,108.6,109.38,110.39,110.06,107.36,106.91,107.98,107.98,111.57,111.29,112.58,112.92,112.92,112.92,112.87,114.04,116.18,116.29,117.53,119.1,117.7,119.55,119.27,117.42,116.57,115.73,116.52,117.36,117.92,115.73,116.4,118.2,118.37,117.53,116.85,117.81,116.85,117.7,119.16,118.03,116.74,116.57,114.89,113.15,114.49,115.84,119.94,120.22,123.15,125.34,125.34,126.12,126.12,127.87,127.87,132.08,132.08,128.09,127.81,128.71,129.49,130.28,130.17,129.04,125.62,126.69,126.18,126.07,128.31,129.44,128.15,125.39,125.56,125.51,129.1,129.04,129.04,127.25,126.85,129.49,127.47,127.53,127.42,128.31,128.03,130.79,135.22,133.37,134.72,133.76,135.62,135.67,133.99,134.66,133.54,132.64,132.02,133.65,135,134.44,136.69,137.64,140.11,142.02,141.8,142.25,142.81,142.53,143.82,143.48,142.87,140.45,140,139.89,134.16,135.39,136.52,137.64,134.21,133.99,133.65,134.04,130,128.93,125.34,126.4,126.4,129.78,132.13,131.74,131.57,132.02,133.37,133.48,132.08,129.49,129.44,129.78,130.11,130.56,129.33,131.35,132.02,135.17,137.87,139.89,139.33,139.38,141.29,141.57,147.42,146.4,146.69,148.31,148.31,150.62,150.62,145.17,143.99,144.04,144.04,144.04,144.04,144.04,144.04,144.04,148.31,153.48,153.93,151.69,151.46,153.93,153.82,148.82,151.24,152.53,151.8,151.4,147.19,149.1,151.8,154.72,160.73,160.28,158.37,158.37,157.58,159.44,158.26,158.43,158.37,157.08,155.45,156.69,156.8,155.06,155.28,157.19,155.34,155.79,147.87,149.66,147.75,142.7,142.81,144.21,143.99,140.51,142.53,146.07,145.45,146.35,144.16,143.43,142.19,143.82,144.83,144.83,138.03,139.61,139.61,135.39,138.65,143.15,143.15,143.31,145,143.48,146.4,146.12,141.57,137.19,135.51,135.39,136.35,140.45,139.38,140.17,138.54,135.51,138.09,138.6,141.18,142.64,143.88,139.89,140.17,139.94,133.99,134.61,133.2,128.65,129.21,125.56,128.43,133.54,137.64,137.64,137.64,135.9,133.15,132.81,131.35,132.64,133.09,133.09,132.19,132.19,129.27,126.97,132.08,136.57,138.2,139.72,139.72,145.11,145.39,144.78,143.65,142.53,143.82,143.43,145.45,139.66,141.24,140.39,136.8,137.75,138.26,136.35,135.17,131.8,136.91,135.96,138.2,137.3,137.25,137.64,139.89,141.4,140.39,144.27,148.26,145,145.79,141.74,141.57,146.46,148.88,148.88,148.88,148.88,148.88,145.79,145.79,147.75,142.98,144.94,144.1,140.73,138.2,140.03,138.76,139.04,140.45,140.45,145.51,144.38,148.03,146.91,144.1,139.04,142.42,144.1,143.54,144.1,144.1,142.13,139.47,140.17,138.76,138.76,135.39,133.85,130.9,132.02,132.02,132.16,132.72,131.04,132.02,134.69,131.46,131.04,127.95,129.63,129.92,129.07,126.12,128.09,130.06,129.21,127.81,130.62,129.35,128.79,130.76,131.74,133.29,130.62,129.63,129.63,131.74,131.74,130.62,129.92,130.76,127.95,128.51,128.65,131.18,131.46,131.74,127.53,126.54,126.83,126.83,124.3,123.88,123.17,125.84,129.49,129.78,129.63,130.06,130.76,131.46,133.85,136.1,133.29,133.85,130.9,129.49,126.12,127.81,126.54,125.14,123.74,128.79,126.83,127.81,129.63,132.72,133.15,133.15,133.15,133.15,133.43,130.48,130.2,128.37,128.37,125.56,125.56,126.26,126.26,127.25,121.07,123.6,123.03,122.47,124.02,123.74,123.31,122.33,120.93,119.52,115.17,115.17,116.29,118.96,119.1,118.4,124.02,123.03,122.89,123.6,123.74,124.44,126.97,125,123.88,124.3,123.6,122.61,120.22,118.26,119.24,119.1,119.66,120.93,121.21,121.21,117.56,121.49,118.4,116.43,113.76,115.03,112.92,113.06,113.62,112.36,109.41,109.97,109.27,109.83,108.57,108.57,108.99,108.99,107.72,107.44,108.71,108.71,108.85,105.62,105.2,108.85,107.02,111.24,111.8,113.76,112.5,115.45,116.43,117.84,118.82,120.08,118.4,117.98,120.93,125.7,126.54,127.81,130.34,129.63,130.2,130.2,130.2,130.2,129.78,125.84,126.4,129.35,129.78,133.43,129.35,129.78,129.07,131.74,131.88,132.44,133.01,131.32,131.32,126.69,126.69,125.98,124.3,123.6,124.86,123.03,122.61,125.42,123.17,123.17,124.16,122.75,123.31,123.74,128.79,130.76,127.81,127.11,127.39,125.98,125.42,126.54,128.51,130.9,131.88,131.6,131.04,131.04,131.18,129.92,131.6,132.16,132.72,132.16,128.09,127.25,127.39,126.97,125.7,125.42,125.98,129.63,128.79,128.79,128.93,127.25,127.25,125.98,124.3,119.24,120.51,119.8,119.8,119.52,116.71,115.73,117.98,121.21,122.19,123.17,119.94,119.8,119.52,117.42,119.52,119.38,123.03,122.05,123.31,123.31,124.16,125.84,125.98,125.28,122.89,123.6,123.31,124.58,127.39,127.81,128.37,127.81,128.09,128.37,130.62,132.02,130.9,129.92,127.53,129.21,128.23,124.72,126.69,127.95,129.78,130.06,130.48,131.6,129.35,129.49,131.46,132.58,132.87,130.34,132.58,132.44,129.49,130.76,127.39,126.97,126.26,123.46,122.19,121.35,119.8,121.21,122.75,120.79,122.75,122.75,123.31,122.47,124.86,125,123.74,123.46,122.47,123.74,124.02,121.91,123.6,123.03,121.49,123.88,128.37,130.06,131.74,132.02,132.44,132.44,132.44,132.3,131.74,133.99,138.06,138.2,138.48,139.04,137.36,138.2,135.96,137.78,137.22,133.71,133.71,134.83,134.13,137.36,137.36,136.38,138.06,140.45,140.73,142.42,141.85,140.17,141.29,143.82,143.82,142.42,142.98,144.1,143.54,141.57,141.57,143.82,146.91,148.03,149.72,148.6,146.35,144.94,147.75,147.47,148.31,150.84,150.28,150.28,146.07,143.26,144.94,145.51,145.51,146.63,144.1,141.29,141.57,140.17,138.9,139.04,141.57,143.82,144.66,145.79,149.72,153.65,153.65,159.27,158.15,157.3,157.3,155.9,154.49,154.49,155.62,158.71,156.74,156.74,155.06,155.9,155.9,156.74,159.55,164.61,167.13,168.54,168.54,165.73,170.51,172.19,175.28,172.47,175,170.79,170.79,170.79,165.17,166.01,160.67,158.43,160.67,165.45,167.13,171.63,169.66,167.7,168.26,169.94,170.51,173.6,172.75,167.98,169.1,168.54,166.29,159.55,162.64,158.71,157.02,152.25,154.49,155.62,161.24,162.36,158.71,158.71,153.37,146.35,146.35,140.31,137.36,132.87,128.09,120.65,127.53,119.38,131.88,136.66,134.27,135.67,134.41,134.13,128.65,131.46,132.02,136.8,139.33,136.52,137.92,138.34,135.67,137.64,137.64,137.64,144.38,140.73,138.34,140.03,140.03,138.62,140.03,140.73,140.45,140.45,140.45,136.24,136.24,138.2,137.08,137.08,135.96,134.55,136.38,134.83,134.41,137.08,141.29,140.45,140.31,136.94,137.22,138.34,140.17,141.57,142.42,143.82,144.38,153.09,153.37,155.9,154.21,155.9,155.62,152.53,146.91,140.17,146.35,146.63,146.91,148.6,146.07,144.38,148.6,145.79,149.72,147.19,148.31,147.75,148.6,150.56,154.49,150,148.88,148.31,148.03,150,151.12,153.65,151.12,152.81,152.25,155.34,153.65,151.97,152.25,156.18,164.61,165.73,165.73,162.64,159.55,160.96,159.83,162.92,161.52,162.36,163.48,165.73,164.89,162.92,162.92,164.04,162.36,155.62,157.02,157.58,158.43,158.43,156.18,155.62,151.69,152.25,152.81,158.43,156.18,158.71,164.89,164.04,166.29,165.73,169.66,171.35,171.35,167.13,166.57,166.29,163.48,164.61,162.36,162.64,163.48,163.48,163.48,163.48,163.48,164.89,165.73,168.26,167.7,167.7,169.66,171.07,171.07,168.54,167.13,168.54,171.07,171.07,168.82,169.1,169.66,167.98,165.73,163.2,158.99,161.24,165.17,164.33,169.38,168.82,169.1,169.1,172.19,171.35,177.53,186.24,184.55,182.02,181.46,181.74,189.61,190.17,187.08,191.01,191.57,187.36,190.45,195.22,195.79,200.84,204.78,201.4,207.58,204.78,206.18,207.3,207.3,207.3,205.9,205.06,205.06,203.09,207.58,218.54,218.54,221.07,219.94,227.53,227.53,233.15,235.67,230.9,232.87,249.44,255.62,254.49,251.97,251.97,247.19,238.76,244.38,244.94,247.47,243.82,251.12,243.54,240.45,235.11,230.34,233.15,237.08,237.64,231.74,234.55,233.15,232.3,229.21,229.21,229.21,236.52,238.48,233.71,230.62,232.02,230.9,230.34,230.34,239.61,231.74,231.74,234.83,235.96,231.46,230.62,230.34,228.65,227.25,230.34,232.58,229.78,232.58,231.18,232.87,230.06,230.34,229.78,227.53,228.09,228.93,229.21,230.9,228.65,232.87,238.2,239.89,241.57,240.45,237.92,234.83,233.71,235.96,235.96,236.24,235.67,233.99,235.67,232.02,231.46,232.58,234.55,232.87,230.62,229.49,228.93,229.49,232.02,232.02,231.18,230.06,233.71,228.09,224.72,220.51,225,223.6,223.6,223.6,223.31,225,223.88,224.44,224.16,223.6,225,226.12,226.4,226.97,232.58,230.9,230.06,230.06,227.81,227.53,227.53,226.12,227.25,229.78,227.25,226.12,224.44,224.72,225,228.09,229.21,230.06,227.53,226.69,225,224.72,225.84,228.09,226.97,224.44,223.03,223.88,224.16,223.31,226.4,224.16,221.91,221.91,220.51,223.88,222.75,221.35,220.51,222.47,221.91,220.51,222.75,228.65,232.87,230.62,228.93,228.93,225.28,220.51,216.29,208.99,208.99,208.43,207.58,205.34,204.21,205.9,212.36,212.64,209.55,208.71,209.55,215.45,215.73,213.48,215.17,217.13,213.76,214.33,211.52,211.52,214.33,215.17,216.29,213.76,216.85,216.85,216.85,216.85,217.42,217.13,218.26,214.33,208.15,208.15,205.62,205.62,202.81,200.28,201.12,200.84,200.84,193.82,193.26,194.94,196.91,197.19,198.31,197.47,197.19,197.75,197.19,199.72,196.91,198.6,196.07,196.35,200.84,197.75,198.31,197.19,198.31,198.03,197.19,196.35,198.31,200.56,200.28,198.6,197.19,200,210.39,211.52,210.11,207.02,203.09,203.09,200.28,208.99,212.92,212.36,214.33,217.42,217.42,219.66,216.01,215.73,216.29,217.98,218.54,219.1,216.57,219.38,223.03,224.44,226.12,225.28,225.56,221.35,219.94,219.94,219.94,221.07,217.42,216.01,219.94,219.1,221.63,221.63,218.82,217.13,217.7,216.29,214.33,214.89,212.36,210.96,207.87,207.87,200.28,205.9,205.9,205.9,205.9,205.9,207.87,205.06,205.06,205.06,211.8,210.39,207.02,207.02,210.11,210.67,208.71,208.71,208.71,208.71,200.84,201.97,201.97,201.97,201.4,204.78,204.78,196.91,195.22,195.22,195.22,196.63,197.19,197.19,197.75,197.75,198.6,196.35,197.47,198.03,196.07,196.07,195.79,197.19,196.35,195.51,194.1,194.66,194.38,192.42,191.01,190.45,190.73,188.2,192.98,189.61,187.08,187.36,189.04,189.33,190.17,188.2,186.24,185.67,182.58,182.02,189.33,189.04,189.61,190.73,190.73,186.8,186.8,184.55,184.55,182.3,186.8,186.24,189.89,191.29,189.61,191.01,190.73,186.8,186.52,185.11,186.8,190.17,189.33,189.33,187.36,187.64,187.64,183.99,183.43,183.15,179.21,174.44,173.88,170.51,171.07,167.98,164.89,164.33,161.8,161.24,164.04,165.17,166.85,162.92,160.11,157.87,160.39,160.67,158.43,163.48,164.89,165.17,163.2,162.92,161.52,168.54,173.88,171.07,169.94,173.6,172.19,171.63,173.31,173.6,173.88,172.47,172.19,173.31,172.19,172.75,172.75,170.79,168.54,166.01,168.26,169.1,169.1,171.35,169.66,172.75,171.07,168.54,166.01,165.73,167.7,168.54,164.61,165.17,167.7,164.04,161.52,160.39,160.39,157.3,156.18,156.18,156.18,163.2,159.55,157.3,157.87,158.43,156.74,155.34,152.81,153.09,151.4,152.25,148.6,147.75,149.16,149.16,155.06,157.3,158.15,157.87,157.87,155.62,156.74,155.06,158.15,158.99,158.71,156.74,155.9,157.02,161.52,162.08,166.85,167.13,160.96,166.85,168.54,167.42,166.29,166.85,169.1,173.6,174.16,169.66,176.69,173.88,175.28,176.12,172.47,173.6,172.47,170.22,171.35,172.47,171.35,168.82,170.22,174.72,175.84,169.66,169.38,166.29,165.45,166.29,169.66,167.13,167.7,169.94,166.57,167.13,167.13,164.61,162.92,166.01,163.2,162.64,163.2,158.99,155.34,155.34,155.9,155.62,162.36,163.48,165.73,170.51,169.66,169.94,169.94,170.79,171.63,171.35,169.66,172.75,173.6,173.6,173.6,177.81,179.21,181.46,177.81,172.47,171.35,178.37,178.37,173.03,174.16,177.25,177.81,176.69,176.69,177.53,174.72,178.93,175.84,176.12,174.44,171.63,174.16,172.19,169.94,170.22,170.22,170.79,169.94,172.75,170.51,169.38,168.82,167.13,168.54,165.73,167.98,168.26,172.19,169.1,169.38,171.63,175,176.97,174.44,176.69,176.12,177.53,179.78,177.25,178.65,179.49,175,182.58,184.55,185.11,185.39,185.67,182.87,183.43,184.27,183.99,183.43,184.55,183.15,178.65,180.06,181.46,183.99,183.99,184.55,183.71,182.87,182.87,185.11,183.43,181.46,180.34,180.06,181.18,183.71,182.58,185.96,192.13,192.42,192.13,192.42,193.26,197.47,197.47,203.09,200.56,199.16,202.81,201.4,201.4,199.44,199.16,202.25,199.44,202.25,201.97,200.84,201.69,200,200.56,198.03,200.28,201.12,203.37,203.93,204.21,203.37,202.81,205.06,205.06,202.25,201.12,196.35,195.22,200.84,201.97,201.97,206.18,205.9,202.25,201.4,199.44,197.47,197.75,196.63,196.07,201.4,198.31,196.07,199.72,196.35,193.26,191.85,192.42,189.89,193.54,191.01,189.61,189.04,189.04,188.2,187.36,186.24,187.08,187.08,188.48,191.57,188.48,187.64,187.64,188.48,187.92,199.44,200,198.6,196.63,197.75,197.47,198.88,198.03,199.16,201.4,202.25,197.19,196.07,195.51,193.54,193.26,194.94,192.7,192.13,192.13,192.13,192.13,192.13,189.61,187.36,185.39,185.39,186.52,191.57,193.54,191.01,189.04,194.94,198.03,195.22,193.26,192.13,192.42,191.01,187.36,189.04,189.04,187.92,192.7,195.79,195.51,199.16,199.16,196.35,197.47,198.03,197.75,198.88,202.81,204.49,203.65,204.21,204.49,204.49,203.37,201.4,200.28,204.21,204.21,204.49,202.25,203.93,200,201.4,200.84,203.93,205.06,206.46,204.49,205.34,205.9,204.78,206.18,210.11,210.67,213.2,213.2,215.17,219.1,220.51,220.51,223.6,216.29,215.17,215.17,214.89,209.83,206.74,205.62,205.34,207.58,203.93,199.44,201.4,209.83,210.96,211.24,207.87,208.15,206.18,208.99,208.71,204.21,206.74,211.24,208.71,208.99,210.67,208.15,208.15,208.15,211.24,207.87,205.62,204.49,207.3,205.9,205.06,205.34,204.78,204.49,204.78,205.62,206.18,206.18,210.39,207.02,204.78,202.81,205.9,203.37,205.9,208.15,208.71,203.09,204.49,204.49,216.01,222.75,221.63,219.66,224.44,224.16,226.97,231.46,230.34,238.76,236.24,239.61,237.36,237.36,234.83,234.83,236.24,235.11,230.9,224.72,221.63,223.6,217.98,213.76,212.08,220.79,214.33,215.45,215.45,217.7,217.7,219.1,217.98,217.98,228.37,228.37,223.88,222.47,220.22,219.94,219.94,219.66,217.42,221.63,220.22,218.26,219.94,213.2,216.85,217.98,211.24,206.46,206.46,212.64,211.52,217.42,217.42,217.13,212.64,211.24,214.89,220.79,223.6,219.38,224.16,228.09,229.21,224.72,226.4,226.97,228.37,229.21,228.93,229.78,229.78,229.78,237.64,244.66,245.51,246.63,246.63,246.07,237.08,243.54,246.35,243.54,244.1,237.08,233.15,235.67,230.34,225.84,227.25,228.09,227.53,235.67,233.43,223.6,200.56,203.65,209.83,206.18,209.83,212.08,213.76,216.85,216.85,225.28,219.94,221.63,219.94,219.94,218.26,213.76,212.92,214.61,207.87,208.71,208.99,203.65,196.63,193.82,193.54,189.61,185.96,182.3,186.24,180.9,180.9,180.9,180.9,177.25,176.97,175.84,177.53,174.72,181.74,180.34,172.75,172.75,172.19,172.19,170.22,171.35,169.38,169.38,165.45,166.57,166.57,171.35,167.13,167.7,166.29,165.73,162.08,166.01,158.99,157.02,163.2,167.42,166.01,166.29,163.76,164.89,161.8,160.96,160.96,160.11,154.49,148.88,142.13,140.17,150.28,159.27,158.15,155.34,158.43,157.3,162.64,163.76,158.15,155.9,152.25,150.56,150.56,149.16,150.84,151.97,150,151.69,151.69,157.02,157.58,156.18,152.25,154.21,149.16,148.88,150.28,152.81,152.81,150.56,150.84,149.44,149.44,150,152.81,157.02,155.62,160.96,157.58,155.34,151.97,151.4,150.84,152.53,150.84,150,150.28,152.53,150.84,150.84,150.84,150.84,150.84,150.84,147.19,143.26,148.03,148.6,151.69,150.84,156.18,156.46,156.74,156.74,157.3,157.3,159.83,164.89,164.04,163.48,160.96,160.67,158.99,158.15,153.09,153.09,153.09,151.69,152.53,150.84,150.84,150.56,154.21,153.65,153.65,161.8,161.8,164.33,169.1,173.31,169.94,167.98,172.47,173.6,169.1,162.36,165.17,165.17,161.8,157.58,149.44,150.28,148.88,158.43,155.06,157.87,158.99,153.65,154.78,155.34,155.62,154.49,156.46,156.46,156.46,156.74,156.74,155.9,155.9,152.53,152.53,152.53,153.37,153.37,153.93,161.8,159.83,161.24,160.96,159.55,156.74,157.02,156.46,153.65,152.25,153.65,151.4,157.02,157.58,157.87,159.55,159.55,162.36,166.01,166.01,167.98,166.29,168.26,167.13,163.76,160.67,163.2,167.98,166.29,167.13,162.92,169.94,172.19,169.1,170.79,167.98,169.1,170.79,179.21,177.81,173.31,172.47,169.66,171.35,175.84,175.56,178.93,181.74,187.36,188.48,190.45,185.39,186.52,185.39,185.11,197.75,198.31,203.93,200.56,193.54,195.79,196.35,193.26,198.03,201.69,199.44,199.72,201.97,201.12,201.12,196.63,196.63,198.03,198.31,200.56,200.84,197.47,198.31,195.51,195.79,189.89,194.1,196.07,196.91,195.22,196.91,200.84,203.93,206.18,211.8,214.89,223.03,219.66,225.56,225.56,234.55,237.92,239.89,241.85,233.99,236.52,235.67,241.57,252.11,252.11,252.11,252.11,252.11,252.11,265.17,262.08,257.3,266.85,274.44,275,275.56,273.88,276.97,271.07,277.53,286.52,279.49,282.3,292.42,301.97,312.08,294.66,282.58,278.65,275,282.58,290.73,289.61,288.76,273.03,282.58,274.72,271.07,282.58,266.29,271.63,278.93,288.76,290.73,282.3,283.15,290.45,293.54,295.22,304.49,307.58,304.49,303.37,301.4,305.9,294.38,288.76,303.09,302.25,298.6,310.39,313.2,312.08,312.08,328.65,335.67,336.8,336.8,360.96,387.92,390.17,396.07,389.89,390.45,389.89,386.52,394.1,404.21,418.26,419.38,407.87,419.94,427.81,427.25,427.25,448.03,456.18,451.4,450.84,422.47,470.51,475,447.47,445.51,467.42,465.73,471.35,501.69,508.99,508.99,508.99,508.99,533.71,533.99,542.13,561.8,571.63,612.36,608.15,608.15,548.03,483.71,538.2,528.65,487.36,527.81,533.71,527.81,515.45,530.06,544.66,585.67,563.2,560.11,523.31,532.87,530.9,505.9,505.9,495.22,469.66,532.72,501.12,523.03,542.42,551.97,591.29,573.03,578.65,564.61,580.06,592.7,610.96,606.74,602.53,615.17,610.96,630.62,616.57,630.62,623.6,634.83,619.38,619.38,653.09,653.09,747.19,762.64,754.21,801.97,783.71,797.75,831.46,759.83,789.33,773.88,775.28,841.29,821.63,821.63,839.89,862.36,841.29,890.45,980.34,1012.64,1012.64,987.36,924.16,830.06,904.49,849.72,839.89,905.9,946.63,963.48,973.31,1018.26,994.38,992.98,870.79,956.46,1007.02,953.65,907.3,938.2,883.43,803.37,869.38,893.26,831.46,779.49,780.9,800.56,714.89,738.76,785.11,716.29,716.29,685.39,727.53,731.74,758.43,700.84,713.48,617.98,585.67,581.46,737.36,672.75,674.16,691.01,647.47,648.88,646.07,672.75,717.7,752.81,771.07,771.07,754.21,695.22,761.24,790.73,721.91,721.91,734.55,747.19,721.91,730.34,733.15,703.65,702.25,717.7,758.43,757.02,757.02,755.62,728.93,699.44,698.03,712.08,709.27,733.15,769.66,776.69,801.97,801.97,801.97,758.43,765.45,754.21,775.28,775.28,775.28,764.04,754.21,735.96,735.96,703.65,651.69,651.69,589.89,605.34,612.36,594.1,627.81,602.53,605.34,598.31,623.6,679.78,651.69,632.02,643.26,616.57,612.36,566.01,530.06,533.43,558.71,578.65,584.27,578.65,552.81,534.55,546.91,553.09,514.33,498.6,532.02,479.49,481.18,503.09,538.48,542.7,549.16,564.61,530.34,521.07,525.28,510.11],"어플라이드 머티어리얼즈":[null,100,98.92,99.01,99.35,102.19,100.49,100.28,100.8,100.71,102.04,101.7,101.7,103.03,101.7,100.96,99.75,99.75,98.73,99.66,99.23,99.04,101.33,102.41,103.46,102.97,104.45,104.45,102.94,104.14,104.33,104.61,104.33,105.19,106.4,105.04,108.32,106.15,105.87,108.28,108.01,109.15,108.75,109.86,110.05,109.46,109.18,109.61,108.9,109.71,108.75,110.26,110.26,113.08,112.86,111.78,112.21,112.61,111.96,113.91,112.8,113.97,113.94,114.28,114.96,115.55,117.84,118.83,118.3,120.31,120.71,121.42,122.32,119.26,120,120.09,120.46,120.12,120,120.15,120.22,120.25,120.22,120.56,118.64,119.26,120.34,120.12,118.08,116.75,115.98,115.98,117.53,117.62,121.33,123.31,123,125.01,126.09,125.84,127.76,125.53,128.9,128.93,128.44,128.66,129.3,128.41,129.95,132.52,134.4,134.28,137,139.32,132.18,135.73,136.26,138.27,138.83,137.96,139.17,140.65,140.65,140.83,141.82,142.19,144.67,144.42,143.96,146.09,146.62,138.3,137.06,138.64,135.95,133.42,133.26,136.91,134.03,134.84,133.97,136.29,133.69,129.49,131.96,128.1,127.7,126.77,126.77,130.2,130.17,134.59,136.66,140.34,139.97,140.03,142.57,142.66,144.11,145.84,146.06,144.7,144.61,143.43,146.68,142.32,139.88,136.97,136.32,132.09,131.99,132.36,135.89,135.7,135.43,129.92,133.17,135.33,135.64,137.43,133.29,136.94,133.88,137.4,136.07,135.15,133.88,134.87,136.07,140.56,139.47,139.41,139.41,137.5,138.27,139.78,137.09,140.9,141.11,142.57,145.44,145.72,148.53,149.18,146.15,145.75,147.67,143.21,141.95,150.97,156.48,161.02,160.99,160.25,159.51,158.98,161.98,162.87,162.57,164.54,164.79,166.74,170.14,170.42,171.07,171.04,173.38,174.25,174.28,170.94,172.89,175.24,172.8,174.44,172.21,173.91,174.81,174.13,174.56,175.95,171.5,174.22,176.29,174.4,172.4,178.79,174.62,178.11,181.76,178.3,178.3,179.01,176.01,177.22,163.55,163.12,160.46,153.85,154.81,157.68,161.67,158.98,159.57,156.01,156.91,158.61,162.41,165.07,163.71,164.73,160.4,160.93,160.93,157.81,159.75,159.88,158.02,163.96,166.86,167.82,168.78,172.86,169.58,164.76,164.45,165.22,165.22,168.47,177.25,177.43,177.43,177.62,178.64,175.83,172.36,176.57,171.04,165.01,165.78,164.7,156.66,149.34,155.33,150.51,141.42,148.62,153.01,153.17,160.62,166.89,170.11,170.11,175.15,173.51,173.32,176.23,181.79,178.18,178.02,176.41,179.38,178.15,185.44,183.68,183.52,190.45,188.47,184.51,186.18,186.34,183.74,180.83,183.09,187.88,182.26,171.19,180.74,171.38,167.11,171.9,171.9,163.49,166.86,171.75,167.82,161.79,163.89,169.4,169.86,174.44,173.32,175.8,178.86,169.18,158.24,157.93,155.12,150.6,151.9,156.07,152.7,153.54,157.37,156.2,156.75,162.47,162.57,165.22,167.33,171.65,169.52,170.82,167.2,170.54,166.8,153.04,154.56,155.33,155.61,156.94,157.19,157.19,160.8,159.47,156.97,161.48,161.64,163.55,162.38,158.42,158.11,154.22,157.22,157.59,153.6,152.43,149.37,150.08,150.17,151.44,148.25,144.39,144.27,139.88,140,142.78,141.21,138.49,138.49,140.46,142.6,143.8,144.48,139.72,141.21,142.6,143.15,146.21,149.24,144.27,144.54,143.52,141.92,142.07,145.81,149.3,148.1,150.32,148.28,148.72,150.97,152.95,153.42,155.12,151.96,148.78,149.15,149.55,146.86,146.62,135.3,134.56,135.27,132.89,132.27,132.09,135.24,134.16,133.23,133.35,132.98,132.98,131.75,131.38,124.48,123.18,122.41,121.11,118.67,120.22,120.87,119.63,121.14,120.68,121.76,122.5,120.87,119.26,118.27,118.55,119.47,118.52,120.25,120.31,117.13,115.12,113.11,110.42,106.43,101.36,104.14,103.34,107.45,108.07,104.85,106,103.65,103.62,98.33,100.9,100.03,96.2,100.22,101.64,109.27,109.03,106.09,107.79,108.96,108.01,105.97,100.83,103.52,103.8,108.25,109.43,106.4,110.57,108.78,108.78,108.35,111.31,111.28,114.71,112.95,115.24,118.52,109.52,109.52,107.23,103.99,105.63,105.16,105.72,104.2,100.93,100.99,102.87,97.47,95.52,93.69,89.61,89.61,94.71,97.53,100.09,101.21,103.49,97.5,104.17,106.03,101.73,106.03,107.45,107.51,104.67,104.33,103.99,106.77,110.39,110.39,106.46,106.06,116.91,121.14,119.63,118.08,122.41,120.8,121.51,120.25,120.93,124.51,123.4,122.97,123.34,125.78,126.28,125.84,120.87,120.87,121.48,120.56,120.03,121.89,122.6,122.35,119.88,118.52,119.2,120.8,120.34,117.68,116.14,116.66,119.04,119.66,119.32,120.34,124.85,123.65,124.79,122.32,127.76,123.21,121.79,122.5,120.34,119.04,122.6,127.14,126.71,131.16,131.75,133.04,132.67,129.86,130.36,131.28,132.89,132.02,135.15,135.67,135.86,135.86,135.36,135.49,137.43,137.4,138.05,136.75,136.23,134.1,135.09,135.89,133.26,129.98,128.53,126.55,126.12,120.83,123.68,128.28,128.78,131.99,124.73,127.57,125.16,123.46,122.1,122.1,120.59,121.7,122.87,119.6,119.88,124.95,125.47,127.91,128.32,133.35,135.24,128.28,128.75,127.45,125.19,130.79,131.47,133.57,132.8,130.85,129.77,134.71,138.15,138.83,141.21,138.05,138.08,138.08,135.95,134.31,135.92,138.24,139.97,143.77,143.06,142.23,142.87,148.9,147.79,156.82,157.74,161.17,157.09,156.85,156.63,156.82,152.61,149.83,146.99,140.53,143.21,144.3,147.94,145.75,143.62,148.56,144.39,145.78,144.14,145.6,144.45,144.76,145.38,139.47,140.99,140.68,141.89,146.24,148.44,148.44,147.17,153.04,155.64,154.87,156.6,155.15,159.38,158.42,158.73,157.4,158.27,161.02,159.75,157.53,160,158.15,160.53,161.21,152.8,154.25,154.62,152.89,153.45,157.28,156.57,152.43,157.16,157.68,159.97,160.56,163.55,159.38,161.17,159.75,162.72,160.68,156.2,170.23,172.24,176.04,171.62,170.66,167.73,171.44,172.3,172.74,172.55,172.92,173.2,174.93,174.4,176.57,176.07,191.84,192.74,188.38,184.39,174.47,172.92,180.15,177.96,180.19,180.19,178.98,175.27,171.07,173.38,172.61,174.96,174.96,175.02,182.5,186.58,185.07,185.35,187.91,186.65,187.54,191.07,188.81,190.11,190.11,189.52,189.09,188.35,188.69,192.27,189.21,185.13,190.48,190.36,191.56,190.02,191.07,192.74,191.44,195.39,194.28,194.28,195.36,197.5,197.5,191.65,182.53,186.06,184.92,186.24,179.26,184.61,194.78,197.22,195.33,190.76,194.5,199.23,202.07,208.25,206.65,206.65,201.42,208.38,205.26,198.67,188.81,181.95,184.88,176.2,179.66,185.97,179.41,187.08,182.78,178.64,160.96,173.63,162.26,139.44,157.31,125.29,138.67,121.11,124.23,117.43,124.17,139.54,138.27,152.09,139.26,146.21,141.64,133.85,133.66,130.7,142.66,147.02,159.07,153.29,153.29,154.19,162.19,155.7,161.45,164.45,156.51,149.4,161.08,157.34,159.94,157.74,155.86,167.98,153.57,144.95,147.08,151,156.11,158.42,166.34,166.96,161.76,159.17,168.25,160.87,168.04,171.47,175.83,170.08,168.13,168.13,170.45,174.34,169,173.66,172.15,172.46,178.7,179.69,186.06,185.16,184.82,185.04,171.28,174.81,176.35,180.96,185.47,186.65,188.41,189.4,188.07,185.38,185.41,180.46,182.57,186.86,184.48,188.56,188.56,196.17,192.21,194.03,196.26,193.48,190.14,193.32,191.96,192.7,192.58,197,197.25,198.52,196.69,187.39,194.78,192.58,195.52,199.13,198.86,200.96,200.46,200.53,196.63,196.51,201.67,199.26,205.56,201.14,209.03,206.92,205.35,203.62,197.19,192.49,197.03,197.99,197.09,191.75,194.96,190.42,191.31,201.17,189.98,188.44,188.44,171.96,170.63,170.39,170.02,174.53,176.82,174.56,174.16,173.57,177.19,178.95,176.97,178.64,180,183.49,184.39,183.77,187.48,179.94,187.33,186.71,188.93,193.51,195.64,199.94,199.97,197.77,196.32,194.74,191.81,192.46,191.99,190.73,188.41,183.96,181.85,177.19,183.93,183.09,186.49,191.13,200.49,216.23,218.02,220.4,214.5,219.97,215.77,225.07,230.23,229.89,234.03,238.79,237.16,248.84,256.41,250.82,250.82,255.52,254.96,260.49,263.65,266.15,274.62,275.55,277.43,271.47,271.68,272.95,273.57,273.48,273.72,270.48,266.12,267.11,264.73,259.75,263.77,263.77,262.35,260.49,268.87,266.77,268.53,276.97,280.77,292.3,295.39,302.81,309.15,303.09,327.05,318.83,318.83,337.62,333.35,333.76,328.69,334.22,326.21,304.73,312.67,298.86,312.86,320.22,308.72,319.13,311.31,328.25,325.75,327.3,349.3,360.74,360.74,365.84,357.68,350.63,369.27,356.2,359.01,379.63,352.18,365.35,377.9,363.21,356.85,334.59,350.7,326.68,353.08,348.32,362.26,353.29,355.12,366.31,370.63,353.26,355.05,368.87,359.75,374.34,370.08,397.65,388.59,391.84,412.98,437.47,437.47,442.19,431.34,430.11,430.76,429.4,417.31,417.62,414.65,415.49,413.38,404.61,397.5,417.47,407.26,416.88,424.42,422.81,419.44,418.52,410.23,410.66,397.9,402.75,407.2,410.97,385.44,381.92,355.12,370.7,385.87,381.98,376.54,385.78,402.81,397.71,416.01,425.04,423.18,426.03,426.99,426.99,427.23,429.71,421.58,432.3,429.58,419.97,416.23,423.99,422.94,429.77,428.56,423.43,424.48,405.66,411.28,412.49,418.86,427.39,420.99,435.83,438.7,440.19,426.43,427.08,427.08,422.81,416.91,409.68,417,422.87,421.3,419.32,411.75,396.23,397.59,407.94,426.58,424.05,427.91,428.07,417,424.14,425.04,432.55,438.98,439.44,441.3,439.78,440.96,438.95,426.77,416.75,399.44,401.55,407.08,398.15,393.72,399.38,393.2,406.46,406.31,410.57,409.55,422.1,420.56,417.71,412.55,415.61,419.88,419.88,421.92,412.86,417.31,423,431.04,433.2,436.57,445.41,435.24,418.95,417.87,426.89,436.2,438.7,441.24,410.79,396.51,397.93,399.17,387.02,395.89,391.1,395.3,390.17,394.13,391.84,396.32,408.25,406.77,411.99,416.07,414.16,412.18,420.19,419.66,408.04,408.53,420.46,422.41,431.25,436.51,441.27,464.08,473.85,472.83,483.12,464.91,475.73,484.76,483.06,487.98,482.16,490.7,463.77,456.11,460.34,460.62,460.62,442.94,467.45,454.99,468.84,452.83,450.79,455.58,484.98,486.21,471.87,472.12,454.71,456.66,474.99,453.48,451.78,448.25,468.07,470.85,480.65,480.65,503,493.48,497.62,488.35,486.43,494.37,489.52,475.24,483.28,466.18,462.41,471.25,493.2,485.87,516.23,516.23,470.97,442.26,430.14,417.5,430.57,411.1,419.1,402.32,409.43,427.14,428.47,435.12,421.98,419.07,420.8,428.9,445.75,432.06,409.55,407.6,432.27,435.73,421.85,412.21,412.21,402.66,395.24,412.43,419.54,414.84,400.65,411.68,403.83,388.69,368.53,383.77,397.59,386.31,382.19,371.34,384.57,403.34,408.01,417.74,414.84,418.79,406.24,428.41,423.68,425.53,437.22,419.78,407.42,393.85,400.12,376.23,368.87,378.36,370.82,359.32,354.13,361.24,350.42,350.42,355.09,361.85,364.42,357.62,348.69,353.85,336.69,336.35,354.34,341.11,349.21,351.78,367.26,350.76,347.76,326.89,331.31,321.24,330.02,345.78,341.51,361.17,344.17,342.32,329.09,339.81,329.49,335.49,355.7,369.34,369.34,362.57,353.82,362.69,355.36,355.49,357.56,347.64,331.5,314.93,297.74,298.67,301.14,276.94,277.68,277.68,294.19,290.39,288.35,300.96,301.73,293.72,284.2,281.24,266.68,266.68,265.84,267.57,280.53,281.89,273.94,274.28,275.36,283.37,292.02,287.91,303.65,316.01,320.99,314.28,312.21,305.75,319.81,325.07,327.6,328.9,324.54,336.97,343.31,338.86,333.32,308.07,324.73,326.21,341.21,339.35,335.36,327.67,334.68,323.43,311.62,315.09,313.69,324.57,305.41,298.42,292.18,290.79,283.8,282.04,282.04,279.1,284.2,289.92,298.33,297.68,279.41,280.19,274.87,274.71,277.34,272.4,269.21,262.87,260.56,256.38,260.12,265.84,260.96,253.26,266.62,276.38,275.8,272.4,255.33,244.79,235.86,234.96,245.5,231.28,230.02,232.55,238.83,243.15,254.78,262.57,270.57,272.46,267.51,277.34,272.92,277.56,271.28,266.77,283.46,293.79,301.27,291.75,323.93,341.67,332.64,341.45,322.16,322.87,323.65,325.01,330.88,332.83,332.83,327.11,319.85,319.17,338.79,330.79,329.86,329,323.68,328.01,335.73,331.81,338.08,345.81,338.92,323.21,323.74,321.45,319.94,327.36,301.7,300.53,300.53,294.71,291.28,300.28,301.02,301.02,299.01,306.99,302.69,322.32,329.18,333.97,340.22,340.65,339.94,339.94,338.21,339.1,328.16,338.95,352.89,349.27,352.24,357.28,347.76,334.47,344.64,367.88,384.11,370.88,363.8,372.55,358.42,358.83,354.78,360.22,366.12,369.27,356.69,356.85,356.85,343.99,341.3,349.03,344.08,346.43,359.04,362.47,366.15,367.73,366.43,359.72,366.77,361.79,353.6,358.08,371.99,366.24,379.69,378.98,383.43,372.18,367.42,379.54,369.49,367.45,359.81,370.48,377.47,379.69,378.11,371.31,362.66,353.79,353.79,360.12,359.75,349.8,350.76,349,345.56,343.96,341.08,353.6,350.73,351.19,341.92,340.99,345.22,349.4,349.15,346.71,350.2,347.6,358.76,357.81,351.9,356.75,356.91,358.86,374.37,373.79,388.56,401.61,392.43,391.19,384.82,376.29,403.31,420.59,420.59,422.16,412.06,416.79,416.17,413.38,414.03,417.34,421.02,420.77,432.8,438.3,436.38,433.11,429.46,429.46,428.19,422.47,429.43,420.62,432.15,453.01,445.22,445.84,446.8,449.68,449.68,439.75,433.94,431.44,434.5,425.22,429.34,440.96,441.24,449.77,446.71,438.27,414.34,421.64,427.67,432.95,429.74,451.75,469.64,468.59,471.81,455.43,456.91,450.26,464.85,457.53,448.72,447.02,429.15,438.61,433.01,427.36,425.32,440.99,459.88,457.03,457.5,440.56,446.24,449.52,463.62,466.62,472.21,476.01,476.01,474.84,473.51,458.21,456.04,453.51,445.04,446.92,446.89,427.36,433.6,425.69,423.4,417.9,420.93,422.23,414.47,417.5,427.26,427.98,431.25,422.63,430.6,430.54,433.66,433.23,437.09,439.51,448.22,436.29,435.86,441.17,437.25,415.55,414.59,414.93,417,402.19,404.45,405.87,405.04,409.12,418.21,428.16,431.99,433.88,438.15,445.84,442.57,465.78,462.87,476.29,480.28,478.55,459.32,471.62,461.36,462.07,462.07,464.73,466.18,457.68,461.7,463,468.59,458.33,451.78,447.3,458.7,456.63,479.57,486,485.29,499.97,500.62,495.7,501.79,485.07,498.89,500.93,500.93,507.82,507.6,504.23,500.99,477.19,468.16,461.55,460.59,468.5,466.86,463.09,469.71,467.54,467.54,475.3,474.1,495.64,519.13,520.25,516.38,538.3,533.63,515.92,520.8,513.88,507.88,516.14,519.88,528.87,521.48,528.28,537.53,574.47,573.54,557.37,575.55,580.09,616.91,616.91,584.67,588.35,617.4,609.46,629.21,627.08,610.63,623.25,649.92,647.57,641.08,655.86,657.22,635.43,622.47,633.51,619.97,620.56,614.06,620.49,622.38,633.88,651.62,649.92,644.39,638.86,642.97,637.5,637.5,645.1,637.13,641.05,628.72,642.5,646.18,650.42,646.83,658.36,642.53,635.8,647.54,617.9,600.68,586.62,585.66,597.34,606.06,610.51,628.69,634.5,614.06,599.66,611.78,630.88,645.63,640.87,640.99,637.81,648.32,638.73,648.59,672.3,661.61,655.58,679.91,679.44,674.34,673.72,682.81,682.81,684.14,677.13,669.37,664.85,662.16,656.01,690.48,685.47,685.41,705.29,710.88,734.62,734.31,732.7,750.73,766.09,766.09,741.85,727.7,710.48,724.17,717.68,718.79,729.49,733.88,744.54,752.12,752.12,749.89,761.33,777.34,788.16,745.78,752.4,759.04,759.94,680.28,672.8,649.95,690.79,678.98,638.42,625.41,638.24,635.46,608.16,655.95,606.8,562.01,562.26,566.65,551.81,589.03,590.97,596.88,620.71,623.28,654.81,642.66,652.06,637.28,646.43,618.86,626.49,606.58,605.16,596.26,596.54,609.77,609.77,566.83,563.77,557.16,540.19,548.84,550.39,574.78,566.34,582.6,579.85,582.97,575.39,608.07,594,599.81,608.28,609.92,647.94,633.45,624.58,609.58,621.79,616.97,624.33,618.64,620.96,633.88,630.48,633.88,661.17,590.48,570.6,566.43,576.07,570.2,565.69,564.76,568.01,576.57,572.92,587.7,572.8,561.3,566.86,562.04,576.45,579.66,599.97,593.6,582.87,576.85,565.04,574.96,522.04,527.76,523.37,527.02,543.28,540.59,539.57,535.39,529.58,529.58,540.06,566.52,566.18,560,531.78,534.84,531.25,519.85,529,522.66,523.49,523.68,526.55,511.44,499.04,505.69,517.65,520.46,520.46,517.93,515.7,505.84,502.72,506.55,525.69,548.62,549.68,547.11,547.11,530.6,528.16,536.79,551.41,576.45,593.66,593.66,596.2,604.36,589.49,577.28,539.63,534.31,541.82,561.73,557.5,552.7,551.96,558.49,565.07,556.41,567.73,566.31,559.17,569.61,523.03,523.03,531.68,538.05,544.08,531.62,521.08,511.72,520.9,484.2,488.62,470.26,472.55,480.12,468.44,481.24,463.65,454.37,460.77,463.52,481.17,480.56,474.53,477.47,477.22,470.23,478.98,474.93,465.78,456.51,448.41,448.59,450.26,456.72,418.89,392.43,410.66,398.64,462.84,427.33,448.04,446.77,449.61,427.17,424.92,424.92,419.04,427.51,443.83,464.2,468.47,466.12,462.29,465.87,460.46,479.44,477.93,473.04,481.64,482.23,481.02,519.29,534.87,538.3,540.19,511.81,512.95,512.3,501.48,496.2,486.89,486.89,500.25,499.51,492.98,484.54,486.15,499.97,500.56,507.54,515.43,524.85,537.16,534.13,540.96,527.33,545.75,538.15,534.28,534.28,523.83,531.56,556.97,565.9,567.3,566.34,565.9,568.04,587.36,590.57,590.57,589.74,602.75,603.99,612.15,611.84,609.27,616.04,602.19,595.12,588.69,595.39,578.49,578.08,581.51,574,588.16,582.41,585.44,556.6,556.38,565.13,553.79,550.66,566.15,571.47,569.95,582.53,587.42,581.89,500.03,505.5,501.45,497.56,494.1,502.29,500.74,508.53,508.16,510.88,496.94,496.94,487.08,483,489.15,503.09,500.93,505.41,505.16,525.97,518.7,528.38,536.45,550.63,586.58,587.64,619.85,620.93,622.69,617,630.36,633.54,632.89,673.08,691.16,672.43,692.15,653.97,672.36,680.99,649,678.45,674.47,703.49,703.93,695.49,705.19,698.61,681.79,706.24,707.11,715.09,703.68,728.75,718.86,720.56,734.81,711.56,744.64,721.89,711.19,726.68,706.86,713.23,690.05,698.64,706.99,695.89,726.83,680.77,692.46,713.79,749.49,772.7,772.7,779.75,787.48,820.19,830.39,832.89,828.44,828.93,825.78,850.54,834.96,801.27,807.64,800.12,767.45,783.62,792.61,800.65,804.42,806.12,806.12,809.58,813.14,803.62,794.4,831.13,878.89,915.02,903.25,870.6,931,949.74,942.41,933.2,986.34,1010.85,1010.85,983.71,1005.38,985.44,996.54,987.51,1028.47,1040.96,1055.15,996.35,1015.15,985.07,919.94,939.69,996.94,1021.85,1017.22,1050.63,1015.12,1097.09,1097.09,1110.14,1141.58,1143.21,1160.37,1154.71,1168.25,1220.87,1161.42,1150.85,1150.48,1086,1105.9,1071.19,1003.83,1047.73,1069.18,1085.22,1042.57,1055.73,1070.11,1089.52,1080.28,1104.2,1103.74,1118.36,1156.07,1141.7,1046.52,1042.26,998.83,1056.54,1093.66,1077.19,1077.19,1090.02,1095.24,1192.33,1229.71,1234.9,1223.28,1223,1218.73,1205.26,1227.02,1210.57,1218.95,1247.23,1248.56,1289.15,1251.5,1178.08,1182.66,1219.44,1202.72,1209.83,1269.92,1324.95,1269.37,1346.03,1371.31,1332.92,1349.64,1361.85,1349.68,1278.42,1257.84,1319.47,1321.05,1335.89,1335.89,1406.15,1385.63,1390.05,1391.22,1416.29,1514.84,1547.98,1550.85,1400.34,1521.39,1543.15,1536.35,1708.32,1753.48,1810.76,1756.51,1832.83,1907.6,1907.6,1978.92,1811.07,1820.62,2064.92,1937.68,2147.26,2234.93,2012.09,1864.11,1864.11,1832.43,1714.06,1763.52,1819.66,1862.44,1778.64,1841.42,1791.13,1733.94,1637.28,1625.04,1745.13,1712.27,1739.72,1657.65,1597.81,1472.83,1349.15,1551.07,1569.3,1601.89,1689.71,1651.44,1630.54,1666.58,1613.97,1624.76,1694.44,1652.36,1567.79,1654.75,1589.89,1533.76,1533.88,1521.85,1496.72,1483.89,1483.03,1491.07,1427.11,1416.97,1365.84,1355.36,1347.48,1405.6,1405.6,1461.48,1449.3,1403.43,1411.1,1311.31,1301.92,1284.02,1290.26,1374.25,1435.05,1460.46,1466.4,1466,1499.23,1504.67,1582.72,1580.77,1636.17,1669.37,1676.29,1639.17,1609.43,1575.18,1567.33,1537.96,1435.05,1380.62,1329.24,1265.19,1277,1251.87,1264.11,1160.99,1166.12,1198.11,1223.89,1285.94,1303.43,1205.84,1157.74,1180.59,1141.89,986.86,1028.5,1145.44,1151.56,1221.27,1177.59,1145.29,1082.69,1079.54,1089.03,1047.7,935.49,1072.24,1000.8,961.92,961.92,995.49,1025.13,1068.19,1023.89,1063.62,994.13,964.64,977.99,977.99],"테슬라":[null,100,100.13,103.11,103.39,102.81,105.36,105.49,108.64,108.08,108.47,111.01,111.01,114.23,114.34,111.71,111.19,111.19,112.91,118.11,117.99,119.16,120.35,119.61,119.54,119.47,123.71,123.71,122.58,124.03,126.84,127.34,129.52,132.49,132.41,131.39,131.62,130.41,131.09,129.69,130.89,130.78,134.13,133.98,136.37,140.08,140.09,146.01,146.21,145.57,139.95,141.65,141.65,144.34,142.32,133.2,133.73,128.12,130.08,130.1,130.34,130.9,130.72,129.35,128.46,127.43,126.8,128.09,134.25,133.07,136.36,136.07,136.29,130.44,132.69,132.57,136.93,140.61,144.37,144.33,144.61,144.81,155.33,158.03,153.5,155.43,157.43,162.55,160.64,154.46,158.19,158.19,156.85,156.23,158.98,157.41,159.02,160.28,163.28,161.4,160.59,163.42,167.98,165.93,161.84,153.74,160.45,159.84,167.17,169.23,168.12,169.01,164.37,164.95,159.28,162.9,161.74,161.49,158.11,161.42,164.86,169.19,169.19,174.37,177.44,177.11,176.84,180.73,183.6,187.14,192.53,185.93,186.81,195.62,198.07,195.31,193.26,192.42,193.69,195.86,199.09,199.53,196.43,188.56,193.17,187.71,188.16,183.48,183.48,170.2,160.7,162.98,164.46,170.27,171.46,168.28,170.56,166.29,170.8,169.25,171.67,170.88,178.23,176.71,178.92,174.03,174.35,168.32,166.29,169.58,180.61,185.72,184.81,190.04,189.16,184.93,186.22,189.3,188.54,188.84,183.12,180.8,175.8,177.62,183.56,183.65,181.11,179.86,180.75,183.78,185.19,184.93,184.93,181.91,179.27,182.44,178.69,189.24,188.76,190.57,196.5,197.63,200.33,195.18,194.56,190.7,182.69,179.51,179.65,177.42,176.71,177.49,177.71,181.15,184.73,184.89,185.7,178.45,185.03,184.51,185.08,185.02,182.43,185.11,187.14,183.06,179.57,175.37,175.53,169.55,169.72,166.96,166.55,172.51,167.07,155.72,159.27,157.55,159.25,158.39,157.66,157.66,164.12,160.63,161.98,162.61,163.93,160.65,165.37,162.66,162.66,164.2,164.85,165.24,160.03,160.71,159.5,158.81,158.03,163,161.95,163.98,171.15,177.45,176.41,175.82,178.71,176.33,172.29,171.18,172.58,169.22,169.22,165.1,162.16,164.1,162.01,166.79,165.08,163.71,164.73,175.05,173.63,174.21,175.85,174.95,174.95,176.95,180.64,179.3,182.13,182.93,183.57,179.98,175.69,178.4,181.88,179.95,184.36,181.73,178.87,173.34,173.78,179.52,164.03,161.53,164.29,168.42,167.71,173.83,174.57,174.57,174.2,173.43,180.13,183.19,185.98,182.64,178.51,172.2,174.38,173.46,170.78,172.91,171.25,170.24,179.78,177.87,169.96,169.42,167.21,163.16,161.59,164.7,160.84,156.9,158.28,145.27,134.13,138.48,138.48,131.38,139.21,149.31,159.08,155.74,150.72,158.55,156.59,153.02,156.28,151.53,149.7,152.64,156.15,151.03,147.45,147.5,146.06,148.55,153.02,152.93,156.06,156.7,148.01,153.03,157.55,157.13,159.67,158.72,156.66,151.93,147.87,149.07,148.06,144.04,148.03,143.1,145.21,144.58,145.1,145.1,147.65,151.8,148.16,151.85,154.41,151.49,166.25,164.48,165.29,172.81,178.36,179.4,186.14,186.37,192.96,183.45,188.48,180.83,173.6,173.28,177.96,179.26,182.08,178.45,174.35,161.75,161.75,160.87,160.73,165.74,167.8,165.97,164.8,165.92,161.36,167.91,168.51,166.63,163.17,157.77,154.77,160.65,159.56,154.64,150.99,155.14,156.54,181.88,181.17,177.95,197.51,192.7,183.4,184.98,185.46,180.89,176.24,174.55,158.97,160.5,167.5,167.36,166.56,167.98,166.13,162.27,158.71,157.74,156.97,156.97,150.35,146.08,146.19,136.98,148.56,145.41,151.18,150.62,153.61,153.42,148.28,155.59,155.23,155.64,155.94,156.62,161.09,160.02,137.77,161.67,156.63,153.4,146.65,136.3,130.38,136.75,133.67,131.25,134.66,135.08,143.92,141.42,137.32,135.29,135.78,153.05,150.12,163.84,172.18,174.24,171.66,175.52,179.14,180.25,177.65,177.47,181.16,182.85,182.39,172.38,176.26,179,181.31,184.36,183.93,180.81,175.98,175.98,169.54,180.04,178.96,181.01,177.53,182.37,186.54,187.17,187.17,188.92,186.27,190,190.84,190.76,196.06,190.3,181.3,175.37,173.26,164.11,166.39,153.7,153.7,169.68,164.5,173.73,173.17,161.37,156.29,165.31,174.29,174.5,176.15,179.5,180.7,174,179.22,180.07,180.72,157.28,157.28,155.54,149.65,151.69,154.56,154.22,154.78,160.67,159.76,162.46,162.81,167.21,165.06,160.01,159.12,162.78,162.25,160.35,158.07,160.2,160.2,159.04,157.44,151.54,153.35,155.46,154.99,163.77,166.45,153.39,148.49,143.9,143.74,143.92,147.85,151.38,147.45,150.36,150.88,143.32,140.23,139.18,142.37,142.59,137.65,135.51,139.33,143.01,144.98,145.62,150.47,148.76,151.84,139.34,143.07,142.16,141.7,143.65,139.67,139.3,138.61,142.24,141.13,142.19,142.19,136.72,137.32,134.59,128.85,122.35,125.65,124.2,121.77,127.02,132.7,132.87,128.56,127.4,125.91,124.63,118.12,120.88,120.69,118.81,109.81,106.86,106.71,100.29,101.72,99.19,99.19,98.19,98.79,97.94,96.35,93.13,100.74,102.29,107.17,106.41,110.77,112.97,108.89,111.31,111.83,117.09,116.94,117.82,114.28,115.44,116.37,114.35,114.1,115.95,116.28,118.21,116.84,122.23,122.23,121.29,119.86,119.71,124.32,124.15,127.53,131.91,131.32,132.62,131.93,134.34,133.04,135.38,137.83,119.07,118.66,122.68,126.06,125.72,121.68,121.94,118.81,120.07,121.46,124,122.29,119.16,122.28,114.28,112.21,114.44,118.03,117.53,114.91,115.59,110,111.87,111.4,112.18,115.37,117.4,117.4,117.08,114.83,119.46,118.35,120.61,122.56,128.58,127.94,127.59,126.35,127.38,126.7,128.32,125.21,125.52,116.15,119,126.22,125.99,125.34,127.32,126.51,121.26,120.42,123.7,124.91,127.24,127.35,128.99,133.71,134.19,135.16,136.31,133.7,131.91,132.99,132.52,155.94,170.74,170.52,164.54,163.91,163.87,163.03,165.19,165.06,169.93,174.6,175.43,179.57,182.08,180.1,181.78,183.25,182.12,187.07,183.28,184.63,173.3,175.01,171.15,172.39,172.39,171.68,174.25,174.94,173.29,171.91,174.78,176.67,181.52,183.53,187.16,186.49,198.51,197.21,204.57,210.24,211.05,218.14,221.28,221.28,224.24,223.95,215.79,217.68,223.88,230.52,234.96,244.07,256.08,250.46,248.8,273.11,279.9,269.8,267.19,265.64,265.64,284.73,296.37,297.74,293.9,290.36,294.98,302.32,333.44,338.52,405.87,461.58,382.3,389.72,389.25,401.33,402.95,399.26,418.36,416.29,416.29,446.66,477.38,468,468.83,433.86,416.23,405.25,353.31,347.59,386.94,387.92,390,377.01,366.05,316.37,335.79,330.02,291.68,284.43,231.59,223.85,187.96,222.52,222.46,225.98,262.77,280.6,274.83,267.64,261.28,272.66,250.58,236.48,249.77,268.62,283.82,285.59,298.16,298.16,338.72,369.39,379.76,387.77,392.28,388.37,357.33,380.95,367.17,377.33,415.63,400.21,416.54,406.85,364.93,396.08,399.73,407.21,405.89,426.38,422.15,421.17,411.57,418.01,415.84,423.37,420.44,424.37,430.64,425.06,425.06,426.1,426.8,419.3,434.49,467.32,458.72,459.44,449.78,460.85,494.29,489.47,533.38,506.21,486.67,515.61,511.05,516.07,522.41,520.81,517.39,521.27,499.97,513.05,499.4,525.21,561.87,582.59,628.92,628.92,713.7,723.21,710.73,725.51,803.75,778.99,789.26,804.46,780.85,780.96,854.93,816.09,828.56,787.32,737.33,801.12,768.28,780.06,774.01,744.49,772.71,773.75,772.72,775.1,755.91,738.15,715.16,809.01,843.48,858.94,955.17,981.94,977.48,1041.64,1066.7,1048.08,1052.84,1120.39,1164.92,1151.73,1296.49,1235.95,1163.93,1058.9,1088.35,1088.35,859.12,952.96,966.13,969.72,1091.74,1170.15,1149.34,1101.65,1150.35,1169.19,1103.73,989.59,1008.92,1059.79,1095.85,1090.31,1116.17,1165.99,1079.95,1107.5,1077.06,1106.51,1108.13,1129.15,1150.74,1162.06,1200.18,1167.86,1143.9,1120.9,1097.77,1099.59,1107.79,1094.36,1093.45,1104.9,1056.35,1068.87,1009.57,1042.02,1102.87,1095.28,1139.79,1118.61,1096,1067.64,1085.26,1071.29,1062.81,1061.74,1148.95,1266.1,1298.96,1273.83,1357.71,1444.95,1493.39,1493.39,1523.99,1476.74,1521.39,1479.91,1543.81,1558.54,1669.68,1690.81,1572.69,1631.47,1587.03,1664.66,1647.54,1620.28,1706.47,1808.2,1690.76,1665.99,1680.66,1721.75,1721.75,1726.74,1732.72,1807.63,1835.96,1898.66,1912.56,1966.85,2123.11,2289.57,2110.5,2210.01,2222.94,2198.46,2149.44,2149.44,2197.29,2212.64,2198.43,2202.73,2291.6,2297.56,2248.31,2173.56,2064.55,2184.96,2270.76,2223.67,2211.44,2217.27,2246.38,2210.06,2093.92,2111.72,2123.32,2123.32,2071.55,2076.57,2048.55,2032.73,1858.93,1818.19,1930.53,1774.95,1757.47,1869.16,1785.93,1699.45,1616.82,1555.7,1464.77,1752.47,1738.11,1820.17,1804.9,1841.87,1761.06,1825.92,1699.34,1703.79,1743.16,1722.76,1639.79,1666.12,1609.71,1590.41,1653.71,1737.77,1721.69,1721.69,1797.92,1799.41,1745.68,1779.06,1761.42,1826.36,1983.35,1905.06,1922.29,1924.71,1859.27,1870.62,1936,1872.44,1897.7,1920.6,1833.54,1806.64,1761.37,1845.77,1781.92,1752.52,1745.6,1726.35,1749.32,1636.59,1605.79,1534.73,1487.38,1534.34,1500.75,1503.46,1465.97,1526.64,1511.29,1577.79,1573.24,1610.81,1641.3,1626.65,1626.65,1623.22,1574.36,1490.37,1558.56,1574.38,1570.38,1557.86,1587.37,1586.77,1607.06,1559.37,1573.71,1604.23,1621.68,1615.23,1622.72,1708.22,1768.71,1748.02,1791.86,1771.15,1768.39,1763.76,1766.31,1766.31,1716.05,1677.2,1698.43,1709.2,1784,1739.36,1699.92,1692.68,1676.08,1681.29,1718.44,1704.89,1689.2,1673.9,1710.95,1677.54,1683.27,1762.28,1787.91,1846.37,1846.55,1849.62,1859.27,1818.87,1857.01,1847.2,1841.55,1879.1,1865.88,1785.23,1732,1792.56,1752.19,1769.85,1837.6,1843.3,1850.35,1824.23,1852.22,1901.63,1914.14,1909.9,1905.48,1908.55,1908.55,1958.89,1961.36,1963.94,1915.57,1933.08,1936.96,1966.46,1969.48,1975.99,1899.7,1923.67,1956.34,1960.77,2014.75,2058.9,2023,2032.76,2017.59,2016.91,2033.33,2030.88,2036.5,2064.76,2043.63,2060.41,2096.26,2110.21,2129.05,2193.33,2263.79,2248.59,2252.58,2325.94,2366.74,2666.41,2649.68,2700.23,2802.16,2898.32,3144.42,3049.22,3158.13,3199.89,3179.55,3025.65,2662.87,2778.51,2766.96,2688.68,2636.56,2744.12,2833.31,2852.48,2958.32,3009.86,2885.39,2903.53,2903.53,2814.86,2958.14,2978.35,2848.89,2821.83,2640.68,2625.17,2736.37,2781.14,2611.61,2646.03,2514.34,2493.78,2539.26,2411.59,2426.29,2341.4,2441.8,2624.8,2776.04,2776.04,2846.13,2831.9,2825.97,2784.73,2749.45,3121.5,2990.92,2830.99,2770.06,2671.87,2752.94,2769.28,2878.08,2683.84,2730.8,2730.8,2681.11,2590.41,2592.02,2455.77,2419.61,2389.43,2438.89,2157.09,2201.97,2437.09,2422.86,2356.28,2318.5,2402.23,2360.65,2398.79,2424.81,2353.39,2237.49,2278.49,2399.91,2402.41,2280.02,2229.63,2229.63,2137.4,1987.82,2083.39,2107.06,2264.62,2248.86,2289.23,2183.6,2181,2093.3,2144.86,2234.81,2181.03,2069.28,1993.89,2086.3,2186.05,2267.67,2355.58,2396.61,2586.07,2599.41,2637.94,2629.41,2840.67,2860.78,2846.26,2803.62,2821.81,2980.15,2839.16,2720.78,2750.7,2668.05,2539.1,2567.77,2659.93,2562.7,2562.7,2612.89,2674.97,2542.41,2624.57,2614.87,2596.58,2280.21,2293.45,2283.04,2265.48,2349.2,2365.62,2478.46,2272.04,2252.19,2047.85,2081.49,1909.67,1894.06,2002.26,1884.61,1981.5,1846.73,1845.72,1727.29,1755.91,1634.3,1714.02,1841.32,1976.35,1976.35,1972.79,1926.24,2016.34,1830.45,1859.82,1864.55,1887.81,1870.95,1812.6,1683.86,1724.09,1818.61,1663.28,1691.85,1691.85,1850.11,1842.7,1834.76,1917.79,1911.65,1815.98,1783.41,1752.06,1773.83,1773.83,1819.13,1808.72,1908.71,1957.25,1829.09,1819.15,1850.14,1860.08,1873.76,1877.51,1916.41,1931.78,2120.72,2124.91,2095.17,2020.45,2145.02,2192.48,2319.31,2320.3,2346.13,2399.29,2408.94,2249.22,2266.81,2211.47,2297.51,2237.2,2341.79,2414.3,2392.78,2372.75,2363.96,2315.54,2262.83,2313.87,2318.89,2310.88,2248.59,2223.07,2167.5,2151.19,2163.28,2109.04,2109.04,2141.9,2214.33,2257.73,2339.06,2376.05,2280.13,2361.93,2370.82,2367.7,2412.35,2409.69,2347.8,2252.5,2149,2154.31,2208.4,2246.41,2093.43,2070.32,1891.98,1946.92,1879.57,1858.65,1741.1,1740.24,1689.82,1695.6,1730.57,1599.98,1712.07,1718.62,1733.06,1617.86,1673.74,1648.84,1736.03,1753.36,1756.87,1783.64,1775.99,1778.18,1677.96,1680.53,1619.34,1538.25,1493.13,1386.12,1488.6,1529.58,1490.4,1517.48,1458.94,1429.68,1406.42,1310.26,1326.18,1429.91,1429.91,1427.26,1427.72,1411.41,1519.67,1519.67,1520.92,1424.06,1403.53,1358.41,1353.73,1397.52,1309.87,1256.24,1223.85,1230.64,1172.57,1169.76,1075.55,1073.76,978.38,961.21,961.21,851.55,879.72,950.83,961.44,961.44,843.74,886.98,861.22,882.45,934.83,927.65,961.75,964.41,955.35,955.35,1026.3,1005.15,992.59,1041.37,1121.99,1123.09,1127.3,1250.94,1388.54,1300.81,1352.01,1415.94,1469.48,1482.83,1520.14,1536.14,1571.11,1618.17,1536.76,1519.2,1633.23,1672.18,1576.96,1625.9,1625.9,1540.51,1567.75,1577.19,1536.68,1620.59,1605.6,1582.66,1490.01,1543.79,1512.72,1465.11,1420.54,1349.67,1353.73,1361.85,1430.38,1408.45,1437.17,1405.95,1430.3,1542.15,1491.96,1500.31,1486.18,1497.11,1476.66,1513.27,1524.2,1619.26,1520.22,1503.12,1448.02,1444.43,1444.43,1440.13,1457.93,1409.15,1450.98,1443.96,1459.88,1438.57,1409.54,1272.17,1288.48,1268.73,1254.06,1200.05,1250.31,1282.47,1263.11,1251.25,1253.59,1258.2,1327.35,1340.85,1320.25,1315.49,1343.12,1311.11,1298.39,1299.72,1357.01,1380.66,1406.03,1474.16,1449.97,1427.57,1439.82,1507.73,1507.73,1570.09,1591.71,1619.73,1670.07,1698.49,1727.36,1752.81,1833.13,1907.59,1949.97,2019.28,2004.29,1997.35,2033.56,2033.56,2142.13,2025.13,2065.33,2002.81,1881.44,1952.93,2000,2009.83,2043.16,2184.05,2184.05,2204.81,2158.45,2141.98,2104.36,2105.76,2122.93,2169.06,2196.22,2266.47,2289.57,2273.34,2051.98,2029.5,2100.06,2070.56,2063.3,1995.86,2079.61,2087.34,2037.7,1983.37,2024.04,1981.42,1962.61,1948.95,1890.34,1914.92,1893.93,1871.37,1818.3,1760.85,1711.05,1681.94,1805.18,1820.09,1848.74,1795.5,1862.24,1864.03,2007.34,2005.15,2014.36,1912.35,1912.35,2001.95,1966.28,1962.93,1939.59,2135.34,2087.73,2117.55,2154.54,2141.66,2070.56,2080.08,2049.56,1995.79,1911.33,1927.8,1905.4,1877.15,1923.04,1953.01,1963.78,1924.21,2038.4,2029.74,2033.48,2026.77,2057.6,2052.68,2020.53,1960.04,1981.89,1989.15,1894.16,1718,1654.62,1655.32,1689.98,1657.98,1605.99,1618.01,1540.43,1567.59,1605.21,1705.51,1716.83,1711.44,1734.16,1733.61,1638.93,1675.38,1746.1,1853.03,1895.41,1823.21,1828.75,1838.9,1882.61,1828.05,1828.05,1837.73,1842.65,1925.69,1905.56,1873.87,1864.11,1838.74,1863.25,1868.33,1893.85,1903.22,1871.21,1849.91,1867.7,1959.49,1978.61,1967.53,2007.65,1928.97,1986.42,1971.12,1971.12,2002.89,2040.59,1976.12,1939.43,1938.96,1861.15,1857.09,1853.65,1876.76,1833.91,1825.94,1773.49,1708.48,1708.48,1716.44,1682.41,1653.76,1656.18,1629.72,1632.38,1622.15,1425.46,1430.3,1490.24,1495.39,1461.83,1474.09,1466.67,1413.21,1444.74,1464.1,1479.55,1510.85,1468.39,1436.31,1472.92,1564.55,1560.65,1560.65,1512.33,1520.22,1540.82,1498.36,1556.35,1558.93,1576.96,1575.71,1581.64,1468.47,1410.71,1377.93,1394.4,1368.56,1387.53,1385.73,1322.82,1268.34,1276.69,1356.54,1337.18,1371.06,1348.89,1333.36,1347.41,1386.75,1403.61,1372.07,1372.07,1367.62,1300.58,1314.24,1335.54,1287.07,1350.14,1380.58,1340.62,1362.78,1335.08,1260.38,1226.27,1213.32,1170.23,1147.75,1108.73,1129.25,1265.45,1328.29,1313.53,1514.6,1430.53,1404.85,1405.01,1414.22,1442.09,1387.84,1363.72,1342.26,1314.94,1341.63,1385.81,1358.02,1364.66,1385.11,1365.52,1456.45,1405.79,1356.07,1399,1399,1379.57,1375.2,1395.49,1389.95,1375.98,1364.11,1365.91,1388.85,1385.26,1356.46,1332.03,1383.78,1424.21,1389.4,1463,1442.87,1442.87,1417.19,1428.43,1425.07,1462.3,1532.7,1540.9,1544.49,1638,1805.03,1923.12,1923.12,1963.16,1974.24,2047.53,2054.79,1881.28,1937.48,1971.9,2002.5,1939.59,1945.29,1867,1963.08,1923.04,1685.84,1719.09,1715.58,1811.58,1737.59,1811.35,1692.63,1620.9,1552.29,1566.03,1496.72,1551.98,1561.04,1541.45,1622.15,1571.81,1671.4,1686.86,1738.37,1725.73,1742.66,1644.24,1719.64,1664.14,1632.92,1605.92,1610.05,1671.17,1671.17,1643.77,1712.54,1796.52,1644.79,1688.03,1765.3,1780.6,1793.71,1797.46,1770.06,1778.57,1773.34,1903.84,1859.58,1951.3,1984.62,2006.09,1984.23,2032.94,2042.07,2013.89,1943.65,1878.4,1951.92,1879.72,1908.37,1881.44,1863.64,1699.97,1710.58,1713.78,1727.52,1724.09,1722.6,1708.16,1701.3,1667.58,2033.09,2101.08,2048.94,2025.6,2010.22,1950.12,1943.33,1895.41,1962.54,2252.03,2317.44,2507.18,2731.81,2563.92,2577.58,2428.82,2503.28,2643.93,2700.59,2669.61,2650.95,2751.8,2642.76,2639.95,2598.27,2598.27,2694.04,2787.15,2742.9,2793.71,2883.94,3037.93,3042.38,3129.8,3315.41,3263.35,3404.85,3613.96,3745.39,3435.3,3404.39,3286.45,3360.91,3608.18,3608.18,3544.57,3369.19,3257.96,3152.04,2960.35,3203.56,3208.32,3078.05,3082.58,3082.58,3081.02,3147.91,3093.66,3342.34,3229.94,3328.91,3328.91,3309.94,3240.01,3218.7,3173.43,3099.83,3107.17,3037,3124.26,3157.98,2994.69,3061.27,2951.69,2921.64,2822.51,2737.51,2564,2626.52,2778.18,2777.4,2777.4,2763.89,2814.24,2766.16,2636.59,2579.85,2363.41,2269.75,2200.67,2286.76,2221.75,2123.32,2178.43,2056.28,2050.19,1733.92,1799.72,1936.39,1878.55,1951.14,1857.71,1758.59,1840.93,1844.05,1941.23,2172.88,2248.99,2123.48,2131.83,2057.06,2022.79,2095.38,2206.99,2086.17,1868.79,1820.87,1731.66,2124.57,1970.03,1969.33,1969.64,1983.37,1885.34,1883.94,1883.94,1775.68,1857.4,1957.07,2025.52,2224.09,2231.35,2279.35,2202.31,2189.51,2241.73,2187.48,2149.16,2155.95,2223.07,2327.97,2485.01,2607.48,2713.71,2675.77,2731.66,2670.07,2683.58,2611.77,2661.88,2648.61,2648.61,2832.42,2785.67,2797.61,2704.18,2674.76,2687.09,2591.71,2222.14,2303.62,2408.52,2545.19,2547.85,2490.71,2539.1,2568.92,2469.17,2513.66,2513.66,2514.52,2721.51,2657.43,2556.59,2542.77,2525.99,2479.39,2347.1,2463.71,2461.36,2461.36,2294.26,2324.46,2309.4,2418.59,2447,2473.46,2425.69,2510.69,2493.05,2572.98,2563.92,2592.18,2595.69,2382.92,2466.91,2541.29,2507.02,2490.17,2406.1,2362.08,2413.83,2409.62,2496.96,2515.38,2572.98,2646.19,2660.32,2648.92,2619.26,2580.08,2615.98,2570.32,2528.1,2498.52,2653.84,2705.28,2744.85,2728.69,2700.44,2605.92,2605.92,2570.71,2607.63,2642.29,2738.37,2703.72,2708.16,2714.56,2878.63,3090.38,3200.44,3290.82,3323.91,3253.59,3325.55,3389.09,3323.84,3456.06,3304.64,3437.4,3459.33,3471.12,3586.17,3403.06,3354.9,3537.7,3380.35,3424.06,3399.47,3227.36,3402.28,3350.3,3396.43,3346.47,3428.89,3492.27,3454.57,3426.24,3504.37,3385.26,3531.22,3594.68,3602.17,3435.06,3563.53,3655.71,3467.53,3606.54,3480.41,3352.48,3475.1,3431.31,3360.91,3137.61,3156.03,3191.7,3131.83,3153.22,3084.84,3052.53,3260.85,3273.49,3329.53,3329.53,3357.56,3357.32,3350.3,3486.89,3547.69,3551.36,3431,3474.63,3523.65,3488.06,3582.27,3709.88,3823.6,3647.05,3772.79,3755.85,3814.63,3789.88,3788.64,3788.64,3708.94,3587.57,3546.91,3510.15,3419.22,3525.37,3379.33,3367.23,3401.5,3473.38,3504.21,3490.48,3428.04,3423.12,3414.77,3414.77,3272.32,3367.47,3507.34,3505,3396.82,3363.25,3367.62,3251.33,3359.43,3292.3,3293.47,3168.98,3100.3,3208.79,3257.26,3318.84,3342.73,3255.31,3258.2,3258.2,3205.04,3210.43,3213.47,3214.33,3120.75,3195.29,3257.88,3189.04,3141.66,3147.99,3062.99,3168.44,3165.39,3096.55,3111.77,3116.14,3183.11,3083.13,3053.39,3087.42,3116.38,3065.72,2968.31,2871.99,2972.6,2989.62,3012.41,2904.39,2824.15,2773.03,2901.58,2975.8,2814.47,2814.47,2753.82,2705.67,2679.13,2697.63,2723.62,2750.7,2842.65,3059.24,3035.44,3126.91,3063.53,3016.08,3024.59,2916.95,2937.09,2955.59,2934.9,2909.77,2978.69,3050.42,3063.61,3039.1,3112.16,3214.1,3343.35,3473.31,3383.16,3475.41,3460.04,3295.66,3200.05,3154.15,3256.79,3261.4,3325.09,3325.09,3384.25,3437.09,3450.67,3401.42,3246.02,3307.37,3307.06,3266.08,3051.83,3191.93,3096.16,2978.38,3115.44,3172.26,3209.1,3158.45,3093.82,3125.9,3125.9,3161.49,2978.54,2931.08,2927.88,2963.71,3214.49,3282.86,3319.54,3070.95,3070.95,3276.38,3144.71,3075.71,3173.2,3182.64,3081.17,3092.26,3078.83,3052.29,2972.53,2884.56,2957.62,2919.22,2495.24,2443.26,2413.52,2399.63,2328.44,2410.63,2429.05,2513.89,2555.03,2509.76,2493.99,2564.63,2582.58,2597.64,2556.28,2653.45,2671.48,2648.3,2629.33,2740.56,2693.8,2832.19,2723.62,2733.77,2699.19,2769.36,2722.06,2871.92,2779.35,2786.53,2937.64,2763.66,2763.66,2873.56,2870.82,2837.65,2852.33,2801.83,2783.17,2794.88,2858.26,2843.19,2929.28,2957.38,2966.91,2949.89,2904.39,2789.96,2753.98,2769.36,2763.89,2892.52,2956.06,2971.28,2948.88,2926.94,2987.04,2950.59,2928.74,2865.75,2828.91,2768.65,2872.78,2916.87,3016.47,2923.67,2905.25,3056.67,3180.3,3155.01,3147.83,3120.59,3151.89,3110.37,3006.48,2682.56,2795.97,2950.75,2964.25,3050.58,3102.17,3045.74,2963.94,2966.83,2995,2922.34,2699.19,3008.59,3002.5,2967.06,2967.06,3122.07,3229.24,3312.99,3314,3315.33,3205.2,2873.24,2846.55,2846.55],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1941.26]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
