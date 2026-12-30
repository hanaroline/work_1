/**
 * ELS 회차 분석 — 제안서(HTML)와 발표 덱(PPTX)이 같은 숫자를 쓰게 하는 공통 층.
 *
 *   const a = await analyze();              // 가장 최근 회차
 *   const a = await analyze('20260821000193');
 *
 * 두 산출물이 각자 계산하면 언젠가 반드시 갈라진다. 등급 기준·추천 규칙·자산군 평균은
 * 전부 여기 한 곳에만 둔다.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { drawdown, backtest, fromProspectus, startIndex } from './els-engine.mjs';
import { montecarlo, MC_VERSION } from './els-mc.mjs';
import { spearman, regress, pairAgreement } from './els-stats.mjs';

export const MC = { paths: 100000, seed: 20260823 };  // 시드 고정 — 빌드마다 숫자가 흔들리면 안 된다
// 상관계수 민감도는 "결론이 이 한 값에 얹혀 있나" 를 보는 용도라 본 계산만큼의
// 정밀도가 필요 없다. 여섯 번을 다 본 정밀도로 돌리면 빌드가 몇 분씩 길어진다.
export const MC_SENS = { paths: 25000, seed: 20260823 };

/**
 * 몬테카를로 결과 캐시.
 * 한 회차를 분석하면 20종 × 756스텝 × 10만 경로가 돌아 1분을 넘긴다. HTML·PPT·대장이
 * 각각 analyze() 를 부르므로 캐시가 없으면 같은 계산을 세 번 한다. 입력이 같으면
 * 결과가 같도록 시드를 고정해 두었으니, 그 사실을 그대로 이용한다.
 */
const CACHE_FILE = 'tools/discovery/mc-cache.json';
let CACHE = null, CACHE_DIRTY = false;
const cacheKey = (rcp, no, tag, opts) => [MC_VERSION, rcp, no, tag, opts.paths, opts.seed, opts.drift ?? 0].join(':');

async function loadCache() {
  if (CACHE) return CACHE;
  CACHE = await readFile(CACHE_FILE, 'utf8').then(JSON.parse).catch(() => ({}));
  for (const k of Object.keys(CACHE)) if (!k.startsWith(`${MC_VERSION}:`)) delete CACHE[k];  // 옛 판 버림
  return CACHE;
}
async function saveCache() {
  if (CACHE_DIRTY) await writeFile(CACHE_FILE, JSON.stringify(CACHE, null, 0));
  CACHE_DIRTY = false;
}
/** 캐시를 거쳐 몬테카를로를 돌린다. key 가 없으면 캐시하지 않는다. */
function mcRun(p, vols, pairs, opts, key) {
  if (!p) return null;
  if (key && CACHE && CACHE[key]) return CACHE[key];
  const r = montecarlo(p, vols, pairs, opts);
  if (key && CACHE && r) { CACHE[key] = r; CACHE_DIRTY = true; }
  return r;
}
export const IDX = new Set(['KOSPI200', 'S&P500', 'Nikkei225', 'EuroStoxx50', 'HSCEI']);
export const KINDS = ['지수', '혼합', '종목'];
export const TIER_CUT = [15, 25];                     // MC 손실확률(%) 경계
export const TIERS = [
  { key: 'safe', name: '방어적', desc: '손실 확률이 낮은 축' },
  { key: 'mid', name: '중간', desc: '수익률과 손실 확률이 균형을 이루는 축' },
  { key: 'hot', name: '공격적', desc: '수익률이 높은 만큼 손실 확률도 높은 축' },
];
// 등급 설명은 산출물마다 다시 쓰면 갈라진다. HTML·PPT 가 같은 문장을 가져다 쓴다.
export const TIER_RULE = `등급은 B(같은 조건으로 돌린 손실 확률) 하나로만 가릅니다 — `
  + `${TIER_CUT[0]}% 이하 방어적, ${TIER_CUT[0]}~${TIER_CUT[1]}% 중간, ${TIER_CUT[1]}% 초과 공격적. `
  + `수익률이나 기초자산 종류는 등급에 넣지 않았습니다. 모두 원금비보장 상품이므로 "안전"이 아니라 서로 견준 순서입니다.`;

/**
 * 손실 확률 1%당 받는 연 수익률 — "위험당 대가". 완전 비례라면 모두 같은 값이어야 한다.
 *
 * 나누는 값은 **자료에 인쇄된 소수 1자리** 손실 확률이다. 원값(11.43…%)으로 나누면
 * 표를 보고 손으로 검산한 사람과 끝자리가 어긋난다 — 실제로 덱이 원값으로 나눈 값을
 * 인쇄해 주장 대장(1.25)과 한 자리 틀어진 적이 있다.
 *
 * 정의가 한 곳에만 있어야 한다. 예전에는 덱·대장·분석자료가 각자 같은 식을 다시
 * 적어 두어, 한 곳만 고치면 조용히 갈라졌다.
 */
export const perRiskOf = (it) => (it.mcLoss ? it.annualRate / +it.mcLoss.toFixed(1) : null);

/**
 * 위험당 대가가 몇 배 벌어지는가 — **인쇄되는 두 값끼리** 나눈다.
 *
 * 원값으로 나누면 자료를 보고 손으로 검산한 사람과 끝자리가 갈린다. 분모가
 * 작을수록 그 차이가 커진다: 2026-09-29 회차는 1.446541 / 0.407332 = 3.6 인데
 * 인쇄된 1.45 / 0.41 은 3.5 다. 주장 대장 검산이 이 어긋남을 잡아냈다.
 */
export const perRiskSpread = (best, worst) => +perRiskOf(best).toFixed(2) / +perRiskOf(worst).toFixed(2);

/**
 * 한 상품의 위험당 대가가 지수형 평균의 몇 배인가 — 같은 이유로 **인쇄되는 두
 * 값끼리** 나눈다. 제38179회(2026-10-02)는 원값으로 0.982/0.727 = 1.3509 라
 * 한 자리로 접으면 1.4 지만, 자료에 찍힌 0.98 과 0.73 으로 나누면 1.3 이다.
 * 읽는 사람이 손으로 검산하면 어긋난다.
 */
export const perRiskVsIdx = (it, idxPerRisk) => +perRiskOf(it).toFixed(2) / +idxPerRisk.toFixed(2);

export const kindOf = (it) => it.underlyings.every((u) => IDX.has(u)) ? '지수'
  : it.underlyings.some((u) => IDX.has(u)) ? '혼합' : '종목';
export const tierOf = (it) => TIERS[it.tier];

/**
 * "지수만 담은 가장 위험한 상품이 종목 섞인 상품 ___보다 위험하다" 의 빈칸.
 * 예전에는 "대부분보다" 를 붙박이로 적었는데, 2026-10-13 제38193회(18.6%)는
 * 종목 섞인 8종 중 3종보다만 위험했다 — 반을 넘을 때만 "대부분" 이라 쓰고,
 * 아니면 실제로 더 안전한 회차를 이름으로 댄다. 하나도 없으면 null.
 */
export const idxWorstOver = (items, idxWorst) => {
  if (!idxWorst) return null;
  const mixed = items.filter((i) => i.mcLoss != null && kindOf(i) !== '지수');
  const safer = mixed.filter((i) => i.mcLoss < idxWorst.mcLoss).sort((a, b) => a.mcLoss - b.mcLoss);
  if (!safer.length) return null;
  return safer.length * 2 > mixed.length ? '종목 섞인 상품 대부분보다'
    : `종목 섞인 제${safer.map((i) => i.no).join('·')}회보다`;
};

/** 순위 표현 — 1위를 "1번째로 낮습니다" 라 적지 않는다 */
/**
 * 회귀 기울기를 말로 옮긴다. 회귀는 값어치 멀쩡한 상품만으로 잰다.
 * 2026-10-13 에는 기울기가 -0.19 였는데 "+-0.19%p — 방향은 맞지만" 이 인쇄됐다.
 * 음수면 방향부터 틀린 것이므로 그렇게 적는다.
 */
export const regSlopeText = (reg, nFair) => {
  const v = Math.abs(reg.slope).toFixed(2);
  return reg.slope > 0
    ? `값어치 멀쩡한 ${nFair}종에서 수익률을 1%p 더 받을 때 손실 확률은 평균 ${v}%p 오르지만, 상품마다 그 몇 배씩 들쭉날쭉합니다`
    : `값어치 멀쩡한 ${nFair}종만 보면 수익률이 1%p 높을수록 손실 확률은 평균 ${v}%p 오히려 낮습니다 — 수익률로 위험을 가늠할 수 없습니다`;
};
export const rankLow = (rank, n) => rank === 1 ? `${n}종 중 가장 낮습니다` : `${n}종 중 ${rank}번째로 낮습니다`;

const monthsBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000 / 30.44);

/**
 * 금액 표기 — 이 회차에는 USD 표시 상품이 섞여 있다(예: KOSPI200 기초인데 USD 발행).
 * 전부 "원" 으로 찍으면 환위험이 있는 상품을 원화 상품으로 읽게 만든다.
 */
const UNIT = { KRW: '원', USD: '달러', JPY: '엔', EUR: '유로' };
export const unitOf = (it) => UNIT[it?.currency] || ` ${it?.currency ?? ''}`.trimEnd();
export const baseOf = (it) => it?.currency === 'KRW' ? '1만원' : `1만 ${unitOf(it)}`;
/** 105.75% → "10,575원" / "10,575달러" (액면 1만 단위 기준) */
export const money = (it, pct) => pct == null ? '–'
  : Math.round(pct * 100).toLocaleString('ko-KR') + unitOf(it);

/**
 * 받침 유무로 조사를 고른다. 통화가 섞이면서 "1만 달러이 됩니다" 같은 표기가 생겼다.
 * 한글이 아닌 글자로 끝나면 판단하지 않고 둘 다 적는다.
 */
export const josa = (word, withJong, withoutJong) => {
  const c = String(word).trim().slice(-1).charCodeAt(0);
  if (!(c >= 0xac00 && c <= 0xd7a3)) return `${withJong}(${withoutJong})`;
  return (c - 0xac00) % 28 ? withJong : withoutJong;
};

/**
 * 상품위험등급 — 공시 표지의 "투자위험등급 : N등급" 을 회차마다 읽은 값.
 * 예전에는 "전 종목 1등급" 을 박아 두었는데, 제38271회가 2등급(높은위험)이라
 * 창구에서 틀린 등급을 읽게 됐다(2026-11-20 판). 다수 등급을 기본으로 두고
 * 다른 회차만 따로 짚는다.
 */
const RISK_LABEL = { 1: '매우높은위험', 2: '높은위험', 3: '다소높은위험', 4: '보통위험', 5: '낮은위험', 6: '매우낮은위험' };
export function riskOf(items) {
  const by = new Map();
  for (const i of items) {
    const g = i.riskGrade ?? null;
    if (!by.has(g)) by.set(g, []);
    by.get(g).push(i);
  }
  const groups = [...by.entries()].sort((a, b) => b[1].length - a[1].length || (a[0] ?? 9) - (b[0] ?? 9));
  const lab = (g) => g == null ? '위험등급 미확인' : `${g}등급(${RISK_LABEL[g] ?? '?'})`;
  const [mainG] = groups[0];
  const others = groups.slice(1);
  const nos = (g) => `제${g.map((i) => i.no).join('·')}회`;
  return {
    uniform: others.length === 0,
    main: mainG,
    mainLabel: lab(mainG),
    /** "위험등급 1등급(매우높은위험)" 또는 "위험등급 1등급(매우높은위험) — 제38271회만 2등급(높은위험)" */
    short: others.length === 0 ? `위험등급 ${lab(mainG)}`
      : `위험등급 ${lab(mainG)} — ${others.map(([g, l]) => `${nos(l)}${others.length === 1 ? '만' : '는'} ${lab(g)}`).join(', ')}`,
    /** 다른 등급 회차만 — "제38271회는 2등급(높은위험)" (없으면 '') */
    except: others.map(([g, l]) => `${nos(l)}는 ${lab(g)}`).join(', '),
    allTop: others.length === 0 && mainG === 1,
  };
}

function enrich(item, H, rcp) {
  const p = fromProspectus(item);
  const bt = p && backtest(p, H);
  const dd = p && drawdown(p, H);
  const first = item.schedule[0];
  const every = first ? monthsBetween(item.baseDate || item.issueDate, first.date) : null;

  // 검증 구간은 상품마다 다르다 — 상장이 늦은 기초자산이 섞이면 그만큼 짧아진다
  const ser = item.underlyings.map((u) => H.series[u]);
  const covAt = ser.every(Boolean) ? H.dates[startIndex(ser, H.dates.length)] : null;
  const covYears = covAt ? Math.floor((H.dates[H.dates.length - 1] - covAt) / 10000) : null;

  // 발행사 모의실험은 상품마다 표본 구간이 다르다. 팔란티어처럼 상장이 늦은 자산이
  // 섞이면 3년치(721회)뿐이라 20년치(5,100회)와 나란히 놓고 비교할 수 없다.
  const simYears = item.simRange
    ? +((new Date(item.simRange.to) - new Date(item.simRange.from)) / 31557600000).toFixed(1) : null;
  const simShort = simYears != null && simYears < 10;
  const simYearsWhole = simYears == null ? null : Math.floor(simYears);
  const simWin = item.simLoss == null ? null : +(100 - item.simLoss).toFixed(2);

  // 전 상품을 같은 조건으로 견주기 위한 몬테카를로 — 입력은 발행사가 이론가에 쓴 변동성·상관계수
  const mc = mcRun(p, item.volatility, item.correlation, MC, cacheKey(rcp, item.no, 'base', MC));
  const vmax = item.volatility.length ? Math.max(...item.volatility.map((v) => v.vol)) : null;
  const rho = item.correlation.length ? Math.min(...item.correlation.map((c) => c.rho)) : null;

  // 상대 등급 — 비교 가능한 척도(MC 손실확률) 하나로만 가른다.
  // 이 회차 전부가 원금비보장 1등급이므로 "안전"이 아니라 서로 견준 순서다.
  const tier = mc == null ? 1 : mc.lossRate > TIER_CUT[1] ? 2 : mc.lossRate > TIER_CUT[0] ? 1 : 0;

  return {
    ...item,
    months: p?.maturityMonths,
    every,
    steps: p ? p.schedule.length : null,
    barriers: p ? p.schedule.map((s) => s.barrier) : [],
    totalRate: p?.totalRate,
    ourLoss: bt?.lossRate, ourFirst: bt?.firstRate, ourKi: bt?.kiRate, ourWorst: bt?.worst, runs: bt?.runs,
    covAt, covYears,
    simYears, simYearsWhole, simShort, simWin,
    mcLoss: mc?.lossRate, mcKi: mc?.kiRate, mcFirst: mc?.firstRate, mcAvgLoss: mc?.avgLoss,
    mcSE: mc?.se, mcCI: mc?.ci95, mcByStep: mc?.byStep, mcLizard: mc?.lizardRate, mcPaths: mc?.paths,
    // 기대손실 = 손실 확률 × 평균 손실폭. 줄 세우기는 손실 확률로 하되,
    // 확률만으로 설명되지 않는 부분이 어디서 오는지 보려면 이 값이 필요하다.
    mcExpLoss: mc ? (mc.lossRate / 100) * Math.abs(mc.avgLoss) : null,
    vmax, rho,
    low: dd?.min,
    floor: item.knockIn ?? item.maturityBarrier,
    margin: dd && item.knockIn != null ? dd.min - item.knockIn : null,
    tier,
    value: (item.annualRate ?? 0) + (item.fairValueGap ?? 0),
  };
}

/**
 * "쿠폰이 높으면 그만큼 위험한가" 를 이번 회차 데이터로 확인한다.
 *
 * 쿠폰은 투자자가 파는 풋옵션의 프리미엄이므로 위험과 구조적으로 묶여 있다.
 * 다만 묶여 있다는 것과 정비례한다는 것은 다르다. 어긋나는 지점이 곧 상품을
 * 고르는 자리이므로, 여기서는 얼마나 붙어 있는지와 어디서 갈라지는지를 같이 낸다.
 */
function couponStudy(items, best) {
  const withMc = items.filter((i) => i.mcLoss != null);
  const fair = withMc.filter((i) => (i.fairValueGap ?? 0) > -5);   // 출발 가치가 크게 깎인 상품은 쿠폰이 위험의 대가가 아니다
  const cp = (i) => i.annualRate;
  const both = (xf, yf) => ({ all: spearman(withMc.map(xf), withMc.map(yf)), fair: spearman(fair.map(xf), fair.map(yf)) });

  const rho = {
    vol: both(cp, (i) => i.vmax),
    loss: both(cp, (i) => i.mcLoss),
    expLoss: both(cp, (i) => i.mcExpLoss),
  };
  // 짝 세기·효율은 이 문서가 줄 세우기에 쓰는 척도(손실 확률) 위에서 센다.
  // 여기만 기대손실로 재면 등급·추천과 다른 잣대가 하나 더 생긴다.
  const pairs = {
    all: pairAgreement(withMc, cp, (i) => i.mcLoss),
    fair: pairAgreement(fair, cp, (i) => i.mcLoss),
  };
  const reg = regress(fair.map(cp), fair.map((i) => i.mcLoss));

  const ratio = perRiskOf;
  const rank1 = [...withMc].sort((a, b) => ratio(b) - ratio(a));
  const fairRank = [...fair].sort((a, b) => ratio(b) - ratio(a));
  const eff = {
    ratio, order: rank1, fairOrder: fairRank,
    best: rank1[0], worst: rank1[rank1.length - 1],
    spread: perRiskSpread(rank1[0], rank1[rank1.length - 1]),
    fairBest: fairRank[0], fairWorst: fairRank[fairRank.length - 1],
    fairSpread: perRiskSpread(fairRank[0], fairRank[fairRank.length - 1]),
  };

  // ① 구조 — 기초자산도 변동성도 같은데 쿠폰만 갈리는 짝
  const groups = new Map();
  for (const i of withMc) {
    const k = i.underlyings.join('|');
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(i);
  }
  const big = [...groups.values()].filter((g) => g.length >= 2).sort((a, b) => b.length - a.length)[0] ?? [];
  /**
   * 같은 기초자산 묶음 안에서 쿠폰이 가장 크게 갈리는 짝.
   *
   * near = 위험까지 사실상 같은 짝(손실 확률 1.5%p 이내). 이게 잡히면 "위험은 같은데
   * 값만 다르다" 를 그대로 말할 수 있어 가장 세다. 다만 매주 잡히지는 않는다 —
   * 2026-09-21 회차처럼 같은 기초자산이라도 차수·낙인이 제각각이면 손실 확률이
   * 5%p 넘게 벌어져 near 가 비어 버린다. 그때도 "조건이 달라 값이 갈린다" 는 말은
   * 그대로 성립하므로, 위험 조건을 뺀 짝(any)을 같이 돌려준다. 문서는 near 가 있으면
   * near 로, 없으면 any 로 쓰되 손실 확률 차이를 있는 그대로 적는다.
   */
  const pairBest = (ok) => {
    let best = null;
    for (let a = 0; a < big.length; a++) {
      for (let b = a + 1; b < big.length; b++) {
        const [hi, lo] = big[a].annualRate >= big[b].annualRate ? [big[a], big[b]] : [big[b], big[a]];
        if (hi.currency !== lo.currency) continue;                 // 통화가 다르면 ③ 통화 이야기가 된다
        if (!ok(hi, lo)) continue;
        const d = hi.annualRate - lo.annualRate;
        /**
         * gap 은 **절대값**이다 — hi 는 수익률이 높은 쪽일 뿐, 손실 확률까지 높다는
         * 보장이 없다. 2026-10-02 회차의 짝이 그랬다(hi 14.3% vs lo 14.7%). 그래서
         * "누가 더 위험한가" 를 따로 들고 다닌다. 이게 없으면 대장 검산이 lo+gap=hi
         * 로 잘못 서고(실제로 D_TWIN_LOSS_D 가 터졌다), 문장도 "손실 확률은 더 집니다"
         * 로 사실과 반대로 나간다.
         */
        // 차이는 **인쇄되는 한 자리 값**끼리 뺀다. 원값으로 빼면 표에 24.5·14.7 이
        // 찍혀 있는데 본문은 9.7%p 차이라고 적는 일이 생긴다(위험당 대가와 같은 규칙).
        const gap = Math.abs(+hi.mcLoss.toFixed(1) - +lo.mcLoss.toFixed(1));
        if (d > 0 && (!best || d > best.d)) {
          best = { hi, lo, d, gap: +gap.toFixed(1), hiRiskier: hi.mcLoss >= lo.mcLoss };
        }
      }
    }
    return best;
  };
  /**
   * near 는 손실 확률만 가까워서는 모자라다 — **수익률 차이가 손실 확률 차이보다
   * 뚜렷하게 커야** "위험은 같은데 값만 다르다" 가 말이 된다. 2026-10-02 회차에서
   * 유일하게 1.5%p 안에 든 짝이 수익률도 0.4%p 차이라, "손실 확률이 0.4%p밖에 차이
   * 안 나는데 수익률은 0.4%p 차이 납니다" 가 굵게 인쇄됐다. 틀린 말은 아니지만
   * 아무 말도 아니다. 그래서 수익률 차이가 1%p 이상이고 손실 확률 차이의 두 배는
   * 되어야 near 로 친다. 못 미치면 near 는 비고, 아래 any 짝으로 넘어간다.
   */
  const twin = pairBest((hi, lo) => {
    const g = Math.abs(+hi.mcLoss.toFixed(1) - +lo.mcLoss.toFixed(1));
    const d = hi.annualRate - lo.annualRate;
    return g <= 1.5 && d >= 1 && d >= 2 * g;
  });
  const twinAny = twin || pairBest(() => true);

  // ② 가격 — 갭이 가장 크게 벌어진 상품
  const priced = withMc.reduce((a, b) => ((b.fairValueGap ?? 0) < (a.fairValueGap ?? 0) ? b : a));

  // ③ 통화 — 같은 기초자산인데 통화만 다른 짝
  let fx = null;
  for (const g of groups.values()) {
    const f = g.find((i) => i.currency !== 'KRW');
    const k = g.filter((i) => i.currency === 'KRW').sort((a, b) => b.annualRate - a.annualRate)[0];
    // ③ 은 "외화 쪽이 더 주면서 덜 위험해 보이는" 어긋남을 설명하는 항목이다. 그 어긋남이
    // 없으면(덜 주거나 더 위험하면) 문장이 거짓이 되므로 싣지 않는다 — 2026-11-27 달러
    // 제38310회(연 9.0%)를 원화 제38312회(연 10.8%)보다 "더 주면서" 라 적었다.
    if (!f || !k || !(f.annualRate > k.annualRate && f.mcLoss != null && k.mcLoss != null
      && +f.mcLoss.toFixed(1) < +k.mcLoss.toFixed(1))) continue;
    if (!fx || f.annualRate > fx.fx.annualRate) fx = { fx: f, krw: k };
  }

  return {
    n: withMc.length, nFair: fair.length, rho, pairs, reg, eff,
    why: { twin, twinAny, group: big.sort((a, b) => b.annualRate - a.annualRate), priced, fx },
    best,                                     // 상관 민감도를 확인할 상품 (아래에서 채운다)
    sens: null,
  };
}

/**
 * 결론이 공시 상관계수 한 값에 얹혀 있지 않은지 흔들어 본다.
 *
 * 공시값에서 **모든 쌍을 같은 폭만큼 낮춰** 다시 돌린다(0 아래로는 내리지 않는다).
 * 예전에는 모든 쌍을 0.90·0.80…0.50 한 값으로 맞췄는데, 기초자산이 셋인 상품은
 * 공시 상관이 0.22·0.6·0.7 처럼 쌍마다 달라 "0.50으로 맞추기" 가 어떤 쌍은 올리고
 * 어떤 쌍은 내리는 일이 됐다. 그런데도 자료에는 "0.50까지만 낮춰도" 라고 찍혔다
 * (2026-10-19 판, 제38207회 — 공시 최저 0.22). 폭으로 낮추면 늘 "낮추는" 쪽이다.
 */
export const SENS_SHIFTS = [0.1, 0.2, 0.3, 0.4, 0.5];
function rhoSensitivity(it, rcp) {
  if (!it || !it.correlation?.length) return null;
  const p = fromProspectus(it);
  const single = it.correlation.length === 1;
  const rows = [0, ...SENS_SHIFTS].map((d) => {
    const corr = d === 0 ? it.correlation
      : it.correlation.map((c) => ({ ...c, rho: Math.max(0, +(c.rho - d).toFixed(4)) }));
    const mc = mcRun(p, it.volatility, corr, MC_SENS,
      cacheKey(rcp, it.no, d === 0 ? 'rho:disclosed' : `rhoshift:${d}`, MC_SENS));
    const exp = (mc.lossRate / 100) * Math.abs(mc.avgLoss);
    // 위험당 대가는 같은 표에 인쇄되는 1자리 손실 확률로 나눈다 (couponStudy 의 ratio 와 같은 규칙)
    // rho 는 쌍이 하나일 때만 "낮춘 뒤의 값" 이다. 서류값 칸은 null.
    return { shift: d, rho: d === 0 ? null : (single ? corr[0].rho : null),
      loss: mc.lossRate, expLoss: exp, ratio: it.annualRate / +mc.lossRate.toFixed(1) };
  });
  const rhos = it.correlation.map((c) => c.rho);
  const vols = it.volatility.map((v) => v.vol).sort((a, b) => a - b);
  return {
    no: it.no, nAssets: it.underlyings.length, nPairs: rhos.length,
    disclosed: Math.min(...rhos), disclosedMax: Math.max(...rhos),
    rows, volSpread: vols[vols.length - 1] - vols[0],
  };
}

/**
 * 민감도 문구 — 세 빌더가 같은 말을 쓰도록 여기 한 곳에 둔다.
 * 쌍이 하나면 "0.78까지", 여럿이면 "서류값보다 0.1씩" 이라고 적는다.
 */
const f2 = (v) => v.toFixed(2);
export const sensText = {
  /** 공시값 — "0.88" 또는 "0.22~0.75" */
  disclosed: (S) => S.nPairs === 1 ? f2(S.disclosed) : `${f2(S.disclosed)}~${f2(S.disclosedMax)}`,
  /** 주어 — "두 자산이" / "세 자산이" */
  subject: (S) => `${['', '한', '두', '세', '네', '다섯'][S.nAssets] ?? S.nAssets} 자산이`,
  /** 표 머리 칸 */
  col: (S, r) => r.shift === 0 ? `서류값 ${sensText.disclosed(S)}` : S.nPairs === 1 ? f2(r.rho) : `−${r.shift.toFixed(1)}`,
  /** "~만 낮춰도" 앞에 오는 말 — "0.78까지" / "서류값보다 0.1씩" */
  to: (S, r) => S.nPairs === 1 ? `${f2(r.rho)}까지` : `서류값보다 ${r.shift.toFixed(1)}씩`,
  /** 끝 칸을 가리키는 말 — "0.38이면" / "0.5씩 낮추면" */
  at: (S, r) => S.nPairs === 1 ? `${f2(r.rho)}이면` : `${r.shift.toFixed(1)}씩 낮추면`,
};

export async function analyze(rcpNo) {
  const w = {};
  new Function('window', await readFile('data/els.js', 'utf8'))(w);
  const H = w.ELS_DATA.history;
  const P = JSON.parse(await readFile('tools/discovery/prospectus_parsed.json', 'utf8'));

  // 한 주치가 공시 하나로 안 끝나는 때가 있다. 같은 모집 주간인데 하루 늦게
  // 시작하는 회차를 따로 낸 공시가 그렇다(제38132회). 접수번호를 쉼표로 여러 개
  // 받아 한 자료로 묶는다. 회차가 많은 쪽이 대표 공시다 — 표지·근거란이 그것을 쓴다.
  const RCPS = (Array.isArray(rcpNo) ? rcpNo : String(rcpNo || '').split(','))
    .map((s) => s.trim()).filter(Boolean);
  if (!RCPS.length) RCPS.push(Object.keys(P).sort().pop());
  for (const r of RCPS) {
    if (!P[r]) throw new Error(`접수번호 ${r} 없음. 가능: ${Object.keys(P).join(', ')}`);
  }
  const RCP = [...RCPS].sort((a, b) => P[b].items.length - P[a].items.length)[0];

  const states = await readFile('tools/discovery/offer_states.json', 'utf8').then(JSON.parse).catch(() => null);
  const batch = P[RCP];
  await loadCache();
  const items = RCPS
    .flatMap((r) => P[r].items.map((it) => ({ ...enrich(it, H, r), rcp: r })))
    .sort((a, b) => a.no - b.no);
  const head = items.find((i) => i.rcp === RCP) || items[0];

  /**
   * 청약 일정 — 개인 일반투자자는 숙려기간과 가입의사확인기간에 청약을 할 수 없다.
   * 그래서 이 사람들의 실제 마감은 "숙려제도 대상청약종료일" 이다. 홈페이지와 공시 표지에
   * 적힌 청약종료일(전문투자자·법인 기준)을 그대로 안내하면 며칠을 잘못 알려주게 된다.
   */
  const key = (i) => [i.offerStart, i.offerEnd, i.coolStart, i.coolEnd, i.coolingFrom, i.coolingTo, i.confirmBy].join('|');
  const plan = {
    start: head.offerStart, end: head.offerEnd,
    coolStart: head.coolStart, coolEnd: head.coolEnd,
    coolingFrom: head.coolingFrom, coolingTo: head.coolingTo,
    confirmBy: head.confirmBy, confirmNote: head.confirmNote, payDate: head.payDate,
    uniform: new Set(items.map(key)).size === 1,     // 회차마다 다르면 표지에 대표값을 쓸 수 없다
  };
  plan.retailEnd = plan.coolEnd || plan.end;         // 개인 일반투자자 마감
  plan.retailDays = plan.coolStart && plan.coolEnd
    ? Math.round((new Date(plan.coolEnd) - new Date(plan.coolStart)) / 86400000) + 1 : null;
  plan.hasCooling = Boolean(plan.coolEnd && plan.coolEnd !== plan.end);
  /**
   * 대표 공시와 일정이 다른 회차는 공시마다 한 묶음으로 따로 든다. 표지의 마감일은
   * 대표 공시 것이라, 이것을 따로 적지 않으면 창구가 전 종목을 같은 날로 안내한다 —
   * 2026-10-19 판이 제38222·38223회(개인 마감 10/19)까지 10/23 으로 안내했다.
   */
  plan.asOf = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);   // 이 자료를 만든 날(KST)
  const offGroups = new Map();
  for (const i of items) {
    if (key(i) === key(head)) continue;
    if (!offGroups.has(key(i))) offGroups.set(key(i), []);
    offGroups.get(key(i)).push(i);
  }
  plan.others = [...offGroups.values()].map((g) => {
    const o = g[0];
    const retailEnd = o.coolEnd || o.offerEnd;
    return {
      nos: g.map((i) => i.no), rcp: o.rcp, start: o.offerStart, end: o.offerEnd, retailEnd,
      coolingFrom: o.coolingFrom, coolingTo: o.coolingTo, confirmBy: o.confirmBy,
      passed: retailEnd < plan.asOf,
    };
  });
  const koDay = (iso) => {
    const d = new Date(iso + 'T00:00:00Z');
    return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일(${'일월화수목금토'[d.getUTCDay()]})`;
  };
  const dotDate = (iso) => iso.replace(/-/g, '.');
  /** 표지 마감일 옆에 붙이는 한 문장. 일정이 하나뿐이면 빈 문자열이다. */
  plan.othersNote = plan.others.map((o) =>
    `단, 제${o.nos.join('·')}회는 별도 공시(청약 ${dotDate(o.start)}~${dotDate(o.end)})라 개인 일반투자자 마감이 `
    + `${koDay(o.retailEnd)}${o.passed ? '로 이미 지났습니다' : '입니다'}.`).join(' ');
  /** 좁은 칸용 — 분석 덱 14장 카드처럼 줄 수가 빠듯한 자리 */
  plan.othersShort = plan.others.map((o) =>
    `제${o.nos.join('·')}회는 별도 공시라 ${koDay(o.retailEnd)}${o.passed ? '에 이미 마감됐습니다' : '까지입니다'}.`).join(' ');
  plan.recordingRight = items.every((i) => i.recordingRight);
  plan.maxLossNotice = items.every((i) => i.maxLossNotice);

  // ── 자산군별 위험 — "종목이 섞이면 더 위험한가" 를 같은 척도로 확인한다 ──────
  const withMc = items.filter((i) => i.mcLoss != null);
  const byKind = KINDS.map((k) => {
    const g = withMc.filter((i) => kindOf(i) === k);
    const avg = (f) => g.length ? g.reduce((s, i) => s + f(i), 0) / g.length : null;
    return {
      key: k, n: g.length,
      loss: avg((i) => i.mcLoss), vol: avg((i) => i.vmax), rate: avg((i) => i.annualRate),
      lo: g.length ? Math.min(...g.map((i) => i.mcLoss)) : null,
      hi: g.length ? Math.max(...g.map((i) => i.mcLoss)) : null,
    };
  }).filter((r) => r.n);
  const mcAvgAll = withMc.reduce((s, i) => s + i.mcLoss, 0) / withMc.length;
  const idxRow = byKind.find((r) => r.key === '지수');
  const stockRow = byKind.find((r) => r.key === '종목');
  const kindRatio = idxRow && stockRow ? stockRow.loss / idxRow.loss : null;

  const safest = [...withMc].sort((a, b) => a.mcLoss - b.mcLoss);
  const idxWorst = [...withMc].filter((i) => kindOf(i) === '지수').sort((a, b) => b.mcLoss - a.mcLoss)[0];
  const stockBest = [...withMc].filter((i) => kindOf(i) !== '지수').sort((a, b) => a.mcLoss - b.mcLoss)[0];

  // ── 추천 3종 — 고객 성향별로 한 자리씩 ──────────────────────────────────────
  const krw = (it) => it.currency === 'KRW';
  const sane = (i) => (i.fairValueGap ?? 0) > -5 && !i.simShort;   // 출발 가치가 깎였거나 표본이 짧으면 제외
  const pickMax = (list, by) => list.length ? list.reduce((a, b) => (by(b) > by(a) ? b : a)) : null;
  /**
   * 방어 자리는 "가장 낮은 손실 확률" 로 고른다.
   * 예전에는 방어 등급(tier 0) 안에서 수익률이 가장 높은 것을 골랐는데, 그러면
   * 라벨과 규칙이 어긋난다 — 같은 tier 0 안에서도 손실 확률이 1.4% 부터 14.7% 까지
   * 열 배로 벌어지는 회차가 있어, 원금을 지키러 온 고객에게 그 구간에서 가장 위험한
   * 상품을 권하게 된다. 확률이 같은 값이면 수익률로 가른다.
   */
  /**
   * 세 자리를 순서대로 뽑고, 뽑힌 상품은 다음 자리에서 제외한다.
   * 예전에는 자리마다 등급(tier)으로 후보를 가둔 뒤 겹치면 사후에 바꿨는데,
   * 그러면 등급 칸이 다르다는 이유로 수익·위험 양쪽에서 더 나은 상품이 아예
   * 후보에서 빠지는 일이 생긴다.
   */
  const taken = new Set();
  const takeMax = (list, by) => {
    const p = pickMax(list.filter((i) => !taken.has(i.no)), by);
    if (p) taken.add(p.no);
    return p;
  };
  const slots = [
    { label: '원금을 지키는 게 먼저인 분',
      why: '컴퓨터로 돌려봤을 때 이번 회차에서 손해 볼 가능성이 가장 낮습니다.',
      pick: takeMax(items.filter((i) => krw(i) && sane(i) && i.mcLoss != null),
        (i) => -i.mcLoss * 1000 + i.annualRate) },
    { label: '수익과 안정을 반반 보는 분',
      why: null,   // 아래에서 실제 순위를 보고 정한다
      pick: takeMax(items.filter((i) => krw(i) && sane(i) && i.tier < 2 && i.mcLoss),
        (i) => i.annualRate / i.mcLoss) },
    { label: '수익률을 먼저 보는 분',
      why: null,   // 아래에서 실제 순위를 보고 정한다
      pick: takeMax(items.filter((i) => sane(i) && i.tier < 2), (i) => i.annualRate) },
  ].filter((s) => s.pick);

  /**
   * 수익 자리의 추천 사유는 **뽑히고 나서** 정한다.
   *
   * 예전에는 "이번 회차에서 가장 높은 수익률입니다" 를 붙박이로 달아 두었다.
   * 이 자리는 앞의 두 자리가 가져간 상품을 빼고 고르므로, 더 높은 회차가 위
   * 자리에 올라간 주에는 사실이 아닌 문장이 된다 — 2026-09-29 에 연 21.1%인
   * 제38161회를 "가장 높은 수익률" 이라 적었고, 실제 1위는 23.0%인 제38165회로
   * 바로 위 자리에 있었다.
   */
  /**
   * 반반 자리도 같다. 이 자리는 방어 자리가 가져간 상품을 빼고 고르므로, 위험 1%당
   * 수익률 1등이 방어 자리에 먼저 올라가면 "이번 회차에서 가장 큽니다" 가 거짓이 된다
   * — 2026-10-13 제38195회(1.04%)를 그렇게 적었는데, 1등은 1번 자리 제38194회(1.06%)였다.
   */
  /**
   * 방어 자리도 같다. 원화이면서 값어치가 멀쩡한 상품 안에서 고르므로, 전체 최저가
   * 그 밖에 있으면 "이번 회차에서 가장 낮습니다" 가 거짓이 된다 — 2026-11-27 달러
   * 제38310회(9.1%)를 두고 제38312회(12.8%)를 "18종 중 가장 낮습니다" 라 적었다.
   * 그때는 범위를 밝히고, 더 낮은 상품과 빠진 이유를 함께 적는다.
   */
  const lowSlot = slots.find((s) => s.label === '원금을 지키는 게 먼저인 분');
  if (lowSlot) {
    const p = lowSlot.pick;
    const lower = items.filter((i) => i.mcLoss != null && +i.mcLoss.toFixed(1) < +p.mcLoss.toFixed(1));
    if (lower.length) {
      const fx = lower.some((i) => !krw(i));
      const cut = lower.some((i) => krw(i));
      lowSlot.scope = fx && cut ? '원화이면서 값어치가 멀쩡한 상품 중' : fx ? '원화 상품 중' : '값어치가 멀쩡한 상품 중';
      const whyOut = (i) => !krw(i) ? `${UNIT[i.currency] ?? i.currency} 상품`
        : (i.fairValueGap ?? 0) <= -5 ? '값어치가 깎인 상품' : '검증 표본이 짧은 상품';
      lowSlot.lower = lower.sort((a, b) => a.mcLoss - b.mcLoss)
        .map((i) => `${whyOut(i)} 제${i.no}회(${i.mcLoss.toFixed(1)}%)`).join(', ');
      lowSlot.why = `${lowSlot.scope}에서 컴퓨터로 돌려봤을 때 손해 볼 가능성이 가장 낮습니다. 이보다 낮은 것은 ${lowSlot.lower}입니다.`;
    }
  }

  const midSlot = slots.find((s) => s.label === '수익과 안정을 반반 보는 분');
  if (midSlot) {
    const p = midSlot.pick;
    const ratio = (i) => i.annualRate / i.mcLoss;
    const better = items.filter((i) => i.mcLoss && ratio(i) > ratio(p) + 1e-9);
    // 견줄 상대는 후보가 될 수 있었던 상품(값어치 멀쩡한 것)이다. 예전에는 후보 밖
    // 상품이 하나라도 위에 있으면 "권할 수 있는 상품 중에서 가장 큽니다" 로 떨어졌는데,
    // 그 위에 1번 자리 상품이 있어도 그렇게 적혔다 — 2026-10-26 제38232회(0.87%) 위에
    // 1번 자리 제38226회(0.91%)가 있었다.
    const betterSane = better.filter(sane);
    const picked = (i) => slots.some((s) => s !== midSlot && s.pick.no === i.no);
    const scope = better.length > betterSane.length ? '값어치 멀쩡한 상품 중에서는 ' : '';
    midSlot.why = !better.length
      ? '지는 위험 1%당 받는 수익률이 이번 회차에서 가장 큽니다 — 같은 위험이면 여기가 제일 많이 줍니다.'
      : !betterSane.length
        ? '지는 위험 1%당 받는 수익률이 값어치 멀쩡한 상품 중에서 가장 큽니다 — 같은 위험이면 그만큼 많이 줍니다.'
        : betterSane.every(picked)
          ? `지는 위험 1%당 받는 수익률이 ${scope}앞 자리에 오른 제${betterSane.map((i) => i.no).join('·')}회 다음으로 큽니다 — 같은 위험이면 그만큼 많이 줍니다.`
          : `지는 위험 1%당 받는 수익률이 값어치 멀쩡한 상품 중 ${betterSane.length + 1}번째로 큽니다.`;
  }

  const rateSlot = slots.find((s) => s.label === '수익률을 먼저 보는 분');
  if (rateSlot) {
    const p = rateSlot.pick;
    const maxAll = Math.max(...items.map((i) => i.annualRate));
    const higherPicked = slots
      .filter((s) => s !== rateSlot && s.pick.annualRate > p.annualRate)
      .sort((a, b) => b.pick.annualRate - a.pick.annualRate);
    rateSlot.why = p.annualRate >= maxAll - 0.001
      ? '이번 회차에서 가장 높은 수익률입니다. 넣는 순간의 값어치가 크게 깎이지 않은 상품 중에서 골랐습니다.'
      : higherPicked.length
        ? `넣는 순간의 값어치가 크게 깎이지 않은 상품 중에서 골랐습니다. 이보다 높은 ${higherPicked.map((s) => `제${s.pick.no}회(연 ${s.pick.annualRate}%)`).join('·')}는 앞 자리에 이미 올라 있어, 그다음으로 높은 수익률입니다.`
        : '넣는 순간의 값어치가 크게 깎이지 않은 상품 중에서 가장 높은 수익률입니다. 더 높은 회차는 값어치가 깎였거나 손실 확률이 높아 권하지 않습니다.';
  }

  const caution = items
    .filter((it) => (it.fairValueGap ?? 0) <= -10 || it.tier === 2 || it.simShort)
    .sort((a, b) => (b.mcLoss ?? 0) - (a.mcLoss ?? 0));
  // 예전에는 4종에서 잘랐다. 그러면 기준에 걸린 다섯째 상품이 "그 외" 로 빠지고,
  // "제…회만 7,745원 이하로 깎였습니다" 같은 문장이 거짓이 된다(2026-11-02 제38254회).
  // 걸리는 것은 다 넣고, 칸이 모자라면 빌더가 나머지를 한 줄로 적는다.

  // 위험 한 단위당 받는 수익 — 종목형을 권할 때 근거로 쓴다
  const perRisk = perRiskOf;
  const idxG = withMc.filter((i) => kindOf(i) === '지수');
  const idxPerRisk = idxG.length ? idxG.reduce((s, i) => s + perRisk(i), 0) / idxG.length : null;

  // 쿠폰과 위험이 정말 비례하는가 — 위험당 대가가 가장 좋은 상품으로 상관 민감도까지 확인한다
  const coupon = couponStudy(items, slots[0]?.pick);
  coupon.sens = rhoSensitivity(coupon.eff.fairBest, RCP);
  // 추천 목록에 들어 있는지, 들어 있다면 **몇 번째 자리**인지까지 준다.
  // 예전에는 들어 있기만 하면 "(추천 1번)" 으로 적어, 3번 자리 상품을 1번이라
  // 부르는 일이 있었다(2026-09-29 제38165회).
  coupon.sensSlot = coupon.sens == null ? 0
    : slots.findIndex((s) => s.pick.no === coupon.sens.no) + 1;
  coupon.sensIsPick = coupon.sensSlot > 0;
  /**
   * 민감도 표 밑 문장의 전제도 실제 순위로 정한다. 2026-10-13 제38194회는 상관을
   * 0.50 까지 낮추면 0.81% 로 떨어져 제38195회(1.04%)에 1등을 내주는데
   * "여전히 이번 회차 1등" 이라 적었다. 비교는 인쇄되는 소수 둘째 자리로 한다.
   */
  if (coupon.sens) {
    const E = coupon.eff, me = E.fairBest;
    coupon.sens.isOverallBest = E.best.no === me.no;
    // 견주는 상대는 머리말이 부르는 1등의 범위와 같아야 한다 — 전체 1등이면 전체에서,
    // 값어치 멀쩡한 상품 중 1등이면 그 안에서 2등.
    const rivals = coupon.sens.isOverallBest ? E.order : E.fairOrder;
    const runnerUp = rivals.find((i) => i.no !== me.no);
    const r2 = (v) => +v.toFixed(2);
    coupon.sens.runnerUp = runnerUp;
    coupon.sens.runnerUpRatio = runnerUp ? E.ratio(runnerUp) : null;
    // 처음으로 2등 아래로 내려가는 칸. 맨 끝 칸만 보고 "0.50까지 낮추면 내줍니다"라
    // 적으면, 0.80에서 이미 내준 사실(2026-10-13 제38194회 0.97% < 1.04%)이 가려진다.
    coupon.sens.flipAt = runnerUp
      ? coupon.sens.rows.slice(1).find((r) => r2(r.ratio) < r2(E.ratio(runnerUp))) ?? null
      : null;
    coupon.sens.stillFirst = coupon.sens.flipAt == null;
    // 서류값 칸은 따로 다시 돌린 값이라 본문의 효율과 소수 둘째 자리가 다를 수 있다.
    coupon.sens.baseDiffers = r2(coupon.sens.rows[0].ratio) !== r2(E.ratio(me));
  }

  await saveCache();

  return {
    coupon,
    rcp: RCP, rcps: RCPS, batch, items, head, H,
    filedOn: `${RCP.slice(0, 4)}.${RCP.slice(4, 6)}.${RCP.slice(6, 8)}`,
    // 공시가 여럿이면 회차마다 출처가 다르다. 대장은 이걸로 항목별 링크를 건다.
    srcOf: (it) => `https://dart.fss.or.kr/dsaf001/main.do?rcpNo=${it.rcp || RCP}`,
    // 대표 공시와 청약일정이 다른 회차들 (표지에 따로 적어야 한다)
    offSchedule: items.filter((i) => i.offerStart !== head.offerStart || i.offerEnd !== head.offerEnd),
    offer: (batch.offer || '').split('~').map((s) => s.trim().replace(/-/g, '.')),
    checkedAt: w.ELS_DATA.checkedAt || w.ELS_DATA.updatedAt || null,
    mc: { ...MC, version: MC_VERSION },
    // 청약완료(02)·전체(00)까지 0건이면 목록이 비어서 온 것이다(2026-12-30: 진행중 회차가
    // 있는데 모든 상태가 0건). 그 0 을 "현재 청약 진행중 0건" 으로 찍지 않도록 비운다.
    onOfferNow: (states && ['02', '00'].every((k) => (states?.[k]?.count ?? 0) === 0)) ? null : (states?.['01']?.count ?? null),
    plan,
    byKind, mcAvgAll, kindRatio, safest, idxWorst, stockBest,
    slots, caution, perRisk, idxPerRisk,
    rateMin: Math.min(...items.map((i) => i.annualRate)),
    rateMax: Math.max(...items.map((i) => i.annualRate)),
    gapBest: items.reduce((a, b) => ((b.fairValueGap ?? 0) > (a.fairValueGap ?? 0) ? b : a)),
    gapWorst: items.reduce((a, b) => ((b.fairValueGap ?? 0) < (a.fairValueGap ?? 0) ? b : a)),
    tierCount: [0, 1, 2].map((t) => items.filter((i) => i.tier === t).length),
  };
}

/**
 * 기초자산끼리 같이 움직이는 정도를 말로 — `it.rho` 는 공시 상관 중 **가장 낮은 쌍**이다.
 * 자산이 둘이면 그 값이 곧 "둘이 같이 움직이는 정도" 지만, 셋 이상이면 쌍이 여럿이라
 * "둘이" 라고 하면 틀린다(2026-10-19 판 추천 3종이 모두 세 자산이었다).
 */
const KO_N = ['', '한', '두', '세', '네', '다섯'];
export const rhoLabel = (it) => it.rho == null ? '기준 자산 하나'
  : it.underlyings.length === 2 ? `둘이 같이 움직임 ${it.rho.toFixed(2)}`
  : `가장 따로 노는 쌍 ${it.rho.toFixed(2)}`;
/** "두 자산이" / "세 자산이 서로" — 뒤에 "거의 같이 움직이고" 따위가 온다 */
export const togetherOf = (it) => it.underlyings.length === 2 ? '두 자산이' : `${KO_N[it.underlyings.length] ?? it.underlyings.length} 자산이 서로`;
/** 괄호 안 값 — "0.96" / "가장 낮은 쌍도 0.81" */
export const rhoValOf = (it) => it.underlyings.length === 2 ? it.rho.toFixed(2) : `가장 낮은 쌍도 ${it.rho.toFixed(2)}`;

/**
 * "기초자산이 같은 N종은 ○○도 똑같은데 수익률만 갈린다" 의 ○○ 부분.
 * 같은 기초자산이라도 공시마다 적용 변동성이 조금씩 다를 수 있다 — 2026-10-19 판은
 * 56.8% 와 57.4% 가 섞였는데 "적용 변동성(56.8%)도 똑같은데" 라고 찍혔다.
 */
export function sameGroupText(group) {
  const vols = [...new Set(group.map((i) => i.vmax.toFixed(1)))].map(Number).sort((a, b) => a - b);
  const months = [...new Set(group.map((i) => i.months))].sort((a, b) => a - b);
  const mPart = months.length === 1 ? `기간(${months[0]}개월)도` : null;
  if (vols.length === 1) {
    return mPart ? `기초자산도, 적용 변동성(${vols[0].toFixed(1)}%)도, ${mPart} 똑같은데`
      : `기초자산도, 적용 변동성(${vols[0].toFixed(1)}%)도 똑같은데`;
  }
  return `기초자산${mPart ? `도, ${mPart}` : '이'} 똑같고 적용 변동성도 ${vols[0].toFixed(1)}~${vols.at(-1).toFixed(1)}%로 거의 같은데`;
}
