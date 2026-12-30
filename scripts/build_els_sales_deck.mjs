#!/usr/bin/env node
/**
 * ELS 세일즈 제안서 — els-sales-deck.pptx (8장)
 *
 *   node scripts/build_els_sales_deck.mjs [접수번호]
 *
 * els-proposal.pptx(15장)는 근거를 다 펼쳐 보이는 분석 자료다. 이 덱은 상담 자리에
 * 그대로 들고 들어가는 8장짜리로, 결론과 반박 스크립트만 남긴다. 숫자는 같은
 * 분석층(lib/els-analysis.mjs)에서만 가져온다 — 두 산출물이 각자 계산하면 갈라진다.
 *
 * 장 구성 — ① 표지·추천 1순위 ② 전 종목 표 ③ 구조(추천 1순위로 따라가기)
 *           ④ 성향별 추천 ⑤ 수익률-위험 분석 ⑥ 권하지 않는 종목
 *           ⑦ 반박 스크립트 ⑧ 상담 순서·필수 고지
 *
 * 표·도형은 전부 네이티브라 파워포인트에서 그대로 고칠 수 있다.
 */
import { readFile } from 'node:fs/promises';
import pptxgen from 'pptxgenjs';
import { analyze, riskOf, kindOf, tierOf, unitOf, money, perRiskOf, perRiskSpread, TIER_CUT, sensText } from './lib/els-analysis.mjs';

const A = await analyze(process.argv[2]);   // 인자가 없으면 가장 최근 공시 회차
const RISK = riskOf(A.items);                // 상품위험등급 — 회차마다 공시에서 읽는다
const OUT = 'els-sales-deck.pptx';

// ── 미래에셋 팔레트 ─────────────────────────────────────────────────────────
const ORANGE = 'F58220', ACTIVE = 'CB6015', SOFT = 'FAB072', BLUE = '043B72';
const INK = '1A1A1A', BODY = '3D3D3D', MUTED = '6C6C6C';
const HAIR = 'CDCECB', SURF = 'F7F8FA', TINT = 'ECEFF4', WHITE = 'FFFFFF';
const BAD = 'C62828', WARN = '8A6A0B', OK = '2E8540';
const TIER_INK = [OK, WARN, BAD];
const TIER_BG = ['E7F1E9', 'FBF2DC', 'FAE7E7'];
const F = '맑은 고딕';

const W = 13.333, H = 7.5, M = 0.62, CW = W - M * 2;   // CW = 12.093

const f1 = (v, d = 1) => (v == null || Number.isNaN(v) ? '–' : v.toFixed(d));
const sgn = (v, d = 1) => (v == null ? '–' : (v >= 0 ? '+' : '') + v.toFixed(d));
const won = (n) => (n == null ? '–' : Math.round(n).toLocaleString('ko-KR'));
const dot = (s) => (s || '').replace(/-/g, '.');
// 수집 시각은 UTC 로 저장된다. 한국 시각으로 바꾸지 않으면 이른 아침 수집이
// 하루 전으로 찍혀 "어제 확인한 자료" 로 읽힌다.
const kstDay = (iso) => {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 9 * 3600000);
  return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`;
};
// 값이 하나뿐이면 "27.8~27.8%" 처럼 범위로 적지 않는다
const rangeText = (arr, d, unit) => {
  const lo = Math.min(...arr), hi = Math.max(...arr);
  const fmt = (v) => (d === 0 ? won(v) : v.toFixed(d));
  return (Math.abs(hi - lo) < (d === 0 ? 1 : 0.05) ? fmt(lo) : `${fmt(lo)}~${fmt(hi)}`) + unit;
};
// 공정가격은 상품 통화 그대로 적는다. 달러청약 상품(액면 USD 10,000)을 "원"으로
// 찍으면 환위험이 있는 상품을 원화 상품으로 읽게 만든다.
const fv = (it) => `${won(it.fairValue)}${it.currency === 'KRW' ? '원' : unitOf(it)}`;
// 공정가격 범위도 통화별로 나눠 적는다. 원화와 달러 상품이 섞인 주(2026-12-18)에
// "6,886~7,510원" 으로 찍혀 달러 값이 원으로 읽혔다.
const fvGroups = (list) => [...new Set(list.map((c) => c.currency))]
  .map((cur) => list.filter((c) => c.currency === cur))
  .map((g) => ({ vals: g.map((c) => c.fairValue), unit: g[0].currency === 'KRW' ? '원' : unitOf(g[0]) }));
const fvRange = (list) => fvGroups(list).map((g) => rangeText(g.vals, 0, g.unit)).join(' · ');
const fvMax = (list) => fvGroups(list).map((g) => `${won(Math.max(...g.vals))}${g.unit}`).join('·');
const byNo = (n) => A.items.find((i) => i.no === n);
// 배리어 수열은 12차 상품에서 35자가 넘는다. 같은 값이 이어지면 묶어 적는다
// (85-85-85-80-75-70 -> 85x3-80-75-70). 정보는 그대로고 폭은 절반이다.
const barrierText = (it) => {
  const out = [];
  for (const b of it.barriers) {
    const last = out[out.length - 1];
    if (last && last.v === b) last.n++;
    else out.push({ v: b, n: 1 });
  }
  return out.map((g) => (g.n > 1 ? `${g.v}\u00d7${g.n}` : `${g.v}`)).join('-')
    + (it.lizard ? ` (L${it.lizard.step}\u00b7${it.lizard.barrier})` : '');
};
// 조기상환 확률 — 만기 전에 끝날 확률과 만기까지 갈 확률
const early = (it) => (it.mcByStep ? it.mcByStep.slice(0, -1).reduce((a, c) => a + c, 0) : null);
const atMaturity = (it) => (it.mcByStep ? it.mcByStep[it.mcByStep.length - 1] : null);
// 등급 경계에 걸친 상품 — 시뮬레이션 오차 범위 안에 경계가 들어오면 라벨을 단정하면 안 된다
const onEdge = (it) => it.mcCI != null && TIER_CUT.some((c) => Math.abs(it.mcLoss - c) < 2 * it.mcCI);

// 온라인 전용 — 홈페이지 상품명 끝의 e. 영업점 창구 청약이 안 되므로 상담에서 먼저 말해야 한다.
const w = {};
new Function('window', await readFile('data/els.js', 'utf8'))(w);
/**
 * 온라인 전용(영업점 창구 청약 불가) 판정 — 상품명 끝의 e.
 *
 * 출처가 둘이다. 목록 API(data/els.js)는 "청약 진행중" 만 돌려주므로 청약 첫날
 * 아침에는 아직 이전 회차만 들어 있다. 반면 홈페이지 화면을 그대로 긁어 둔
 * rendered_list.json 에는 그날 올라온 회차가 먼저 들어오고 e 접미사도 그대로 남아
 * 있다. 화면을 먼저 보고, 이번 회차가 없으면 API 로 내려간다.
 */
const rendered = await readFile('tools/discovery/rendered_list.json', 'utf8')
  .then(JSON.parse).catch(() => null);
const fromNames = (names) => {
  const listed = new Set(), online = new Set();
  for (const nm of names) {
    const m = String(nm).match(/\(ELS\)(\d{5})(e?)\s*$/);
    if (!m) continue;
    listed.add(Number(m[1]));
    if (m[2]) online.add(Number(m[1]));
  }
  return { listed, online };
};
const covers = (src) => A.items.some((i) => src.listed.has(i.no));
const screen = fromNames((rendered?.rows || []).map((r) => r.name));
const api = fromNames(w.ELS_DATA.products.map((p) => p.name));
const SRC_ONLINE = covers(screen) ? { ...screen, at: rendered.capturedAt, via: '홈페이지 화면' }
  : covers(api) ? { ...api, at: w.ELS_DATA.checkedAt || w.ELS_DATA.updatedAt, via: '홈페이지 목록' }
  : { listed: new Set(), online: new Set(), at: w.ELS_DATA.checkedAt, via: null };
const ONLINE = SRC_ONLINE.online;
const ONLINE_KNOWN = SRC_ONLINE.via != null;
const isOnline = (it) => ONLINE_KNOWN && ONLINE.has(it.no);
const onl = (it) => (isOnline(it) ? ' (온라인 전용)' : '');
// 시세 수집이 짧게 돌아와 직전 종가를 이월한 기초자산. 백테스트(A)의 꼬리가
// 실관측이 아니므로 자료에 밝힌다.
const STALE = w.ELS_DATA.history.stale || [];

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.author = '미래에셋증권';
pres.title = `제${A.items[0].no}~${A.items.at(-1).no}회 ELS 세일즈 제안서`;

/** 절 제목 — 미래에셋 시그니처인 1px 오렌지 룰 위에 제목을 얹는다 */
function head(s, title, sub) {
  s.addShape(pres.ShapeType.rect, { x: M, y: 0.42, w: CW, h: 0.014, fill: { color: ORANGE }, line: { width: 0 } });
  s.addText(title, { x: M, y: 0.50, w: CW, h: 0.44, fontFace: F, fontSize: 23, bold: true, color: INK, margin: 0 });
  if (sub) s.addText(sub, { x: M, y: 0.95, w: CW, h: 0.32, fontFace: F, fontSize: 12, color: MUTED, margin: 0 });
  return sub ? 1.38 : 1.08;
}
const slide = () => pres.addSlide();

// 자주 쓰는 상품들
const P = A.plan;
const REC = A.slots.map((s) => s.pick);
const CAU = A.caution;
const REST = A.items.filter((i) => !A.caution.includes(i));    // 주의 종목을 뺀 나머지
/**
 * 주의 종목이 걸린 이유는 회차마다 다르다. 값이 깎여서 걸린 것과 손실 확률이 높아서
 * 걸린 것을 한 덩어리로 묶어 "넣는 순간 26% 깎입니다" 라고 쓰면, 공정가격이 오히려
 * 액면을 넘는 상품까지 그렇게 읽힌다. 사유를 상품마다 따로 단다.
 */
const GAP_CUT = -10;
const CAU_ = () => A.caution;
const reasonsOf = (it) => [
  (it.fairValueGap ?? 0) <= GAP_CUT ? '가격' : null,
  it.tier === 2 ? '확률' : null,
  it.simShort ? '표본' : null,
].filter(Boolean);
const cauGap = A.caution.filter((c) => (c.fairValueGap ?? 0) <= GAP_CUT);
const cauTier = A.caution.filter((c) => c.tier === 2 && (c.fairValueGap ?? 0) > GAP_CUT);
const cauShort = A.caution.filter((c) => c.simShort);
const safest = A.safest[0];                                   // 손실 확률 최저
// 스크립트에서 "그래도 부담스러우면 이걸 보시죠" 로 내미는 대안. 지금 이야기하는
// 상품 자신을 다시 권하지 않도록 추천 1순위는 빼고 고른다.
// "그다음으로 낮은" 대안은 추천 1번보다 손실 확률이 **높은** 쪽에서 고른다. 예전에는 추천 1번만
// 빼고 맨 앞을 집어, 1번이 원화 안에서 고른 것일 때 그보다 낮은 달러 상품을 "그다음" 이라 적었다
// (2026-11-27 제38310회 9.1% < 제38312회 12.8%). 권할 대안이므로 원화·값어치 멀쩡한 것만 본다.
const R0 = A.slots[0]?.pick;
const okAlt = (i) => i.currency === 'KRW' && (i.fairValueGap ?? 0) > -5 && !i.simShort;
const after = R0 ? A.safest.filter((i) => i.no !== R0.no && +i.mcLoss.toFixed(1) > +R0.mcLoss.toFixed(1)) : A.safest;
const safeAlt = after.find(okAlt) || after[0] || A.safest[0];
const altScope = after[0] && safeAlt !== after[0] ? '원화이면서 값어치가 멀쩡한 상품 중 ' : '';
const topRate = [...A.items].sort((a, b) => b.annualRate - a.annualRate)[0];
// 대안으로 내밀 상품 — 주의 종목을 뺀 나머지 중 수익률 1위. topRate 는 주의
// 종목과 겹치는 주가 있어서(제38151회) 스크립트의 "대신 이걸 보시죠" 자리에
// 그대로 쓰면 권하지 않는 상품을 권하게 된다.
const topRest = [...REST].sort((a, b) => b.annualRate - a.annualRate)[0];
// 두 상품의 수익률 차이를 말로 바꾼다. 회차마다 더 받기도 덜 받기도 한다.
/**
 * "제일 높은 걸로 주세요" — 1위가 권하지 않는 상품일 때의 답.
 *
 * 예전 문장은 늘 "수익률과 위험은 비례하지 않습니다" 로 끝났는데, 1위와 대안의
 * 위험 차이가 작으면 그 결론이 서지 않는다(2026-10-19 판: 21.0% 대 18.0%에
 * 손실 확률 25.9% 대 23.4% — 1.1배). 그래서 위험이 수익률보다 뚜렷이 더 벌어질
 * 때만 그 말을 하고, 아니면 1위를 권하지 않는 실제 사유를 댄다.
 */
function topAnswer() {
  const riskX = +(topRate.mcLoss / topRest.mcLoss).toFixed(1);
  const rateX = topRate.annualRate / topRest.annualRate;
  const head = `제일 높은 건 연 ${f1(topRate.annualRate, 1)}%인 제${topRate.no}회인데 손실 확률이 ${f1(topRate.mcLoss)}%입니다. `
    + `권하지 않는 상품을 빼고 가장 높은 제${topRest.no}회는 연 ${f1(topRest.annualRate, 1)}%에 손실 확률 ${f1(topRest.mcLoss)}%입니다`;
  if (riskX >= 1.5 && riskX > rateX * 1.25) {
    return `그게 이번엔 안 맞습니다. ${head} — 제${topRate.no}회는 연 ${f1(topRate.annualRate - topRest.annualRate, 1)}%p 더 주는 대신 위험이 ${f1(riskX, 1)}배입니다. 수익률과 위험은 비례하지 않습니다.`;
  }
  const why = (topRate.fairValueGap ?? 0) <= -10 ? `넣는 순간 값어치가 ${f1(Math.abs(topRate.fairValueGap), 1)}% 깎여 있어`
    : topRate.simShort ? `회사가 돌려본 기간이 ${f1(topRate.simYears, 1)}년뿐이라`
    : `손실 확률이 이 자료가 권하는 선(${TIER_CUT[1]}%)을 넘어`;
  return `${head}. 이 둘은 더 받는 만큼 위험도 커지는 사이입니다. 다만 제${topRate.no}회는 ${why} 권하지 않습니다. 수익률을 원하시면 제${topRest.no}회를, 위험을 줄이고 싶으시면 앞의 추천 ${A.slots.length}종을 보시죠.`;
}

const rateVs = (alt, base) => {
  const d = alt.annualRate - base.annualRate;
  // 권하는 쪽이 조금이라도 더 주면 "사실상 같다" 로 뭉개지 않는다 — 2026-12-30 24.5% 대 23.5% 를
  // "받는 돈은 사실상 같은데" 로 적어, 더 받고 덜 위험하다는 요점이 가려졌다.
  if (d >= 0.1) return `오히려 연 ${f1(d, 1)}%p 더 받으시는데`;
  if (Math.abs(d) < 1.5) return '받는 돈은 사실상 같은데';
  return d > 0 ? `오히려 연 ${f1(d, 1)}%p 더 받으시는데` : `연 ${f1(-d, 1)}%p 덜 받으시지만`;
};
// 표지의 "추천 1순위" 는 3장의 성향별 추천에서 그대로 가져온다. 다른 잣대로 뽑으면
// 표지와 본문이 서로 다른 상품을 가리킨다.
const best = REC[0];
// 위험당 대가 1위는 별도 사실로만 쓴다 (추천 선정 기준이 아니다)
const bestPerRisk = [...A.items].filter((i) => i.mcLoss).sort((a, b) => b.annualRate / b.mcLoss - a.annualRate / a.mcLoss)[0];
// 나누는 값은 표에 인쇄된 손실 확률(소수 1자리)이다. 원값으로 나누면 창구에서
// 표의 숫자로 검산했을 때 끝자리가 어긋난다 — 제38122회가 1.25 대신 1.24 로 나왔다.
const perRisk = perRiskOf;   // 정의는 분석층 한 곳에만 둔다

// ══ 1. 표지 겸 요약 ═════════════════════════════════════════════════════════
{
  const s = slide();
  s.background = { color: ORANGE };

  s.addText('MIRAE ASSET · ELS 세일즈 제안서', {
    x: M, y: 0.72, w: 7.5, h: 0.28, fontFace: F, fontSize: 11.5, bold: true, color: WHITE, charSpacing: 2, margin: 0,
  });
  s.addText(`제${A.items[0].no}~${A.items.at(-1).no}회\n${A.items.length}종`, {
    x: M, y: 1.06, w: 7.5, h: 1.7, fontFace: F, fontSize: 40, bold: true, color: WHITE, lineSpacing: 46, margin: 0,
  });
  // 한 주치가 공시 두 건에 걸치면 청약기간도 회차마다 갈린다. 대표 공시의 날짜만
  // 적으면 하루 늦게 시작하는 회차를 잘못 안내하게 되므로 전체 구간과 공시 날짜를
  // 모두 적는다.
  const spanStart = A.items.map((i) => i.offerStart).sort()[0];
  const spanEnd = A.items.map((i) => i.offerEnd).sort().at(-1);
  const filedList = A.rcps
    .map((r) => `${r.slice(0, 4)}.${r.slice(4, 6)}.${r.slice(6, 8)}`)
    .sort().join('·');
  s.addText(`공모 청약 ${dot(spanStart)}~${dot(spanEnd)} · 일괄신고추가서류 ${filedList} 공시 원문 기준`, {
    x: M, y: 2.82, w: 7.5, h: 0.3, fontFace: F, fontSize: 13, color: WHITE, margin: 0,
  });

  // 결론 3줄 — 흰 카드
  const lines = [
    ['추천 1순위', `제${best.no}회 ${best.underlyings.join('·')}${onl(best)}`,
      // 방어 자리는 원화·값어치 멀쩡한 상품 안에서 고른다. 전체 최저가 그 밖이면 범위를 밝힌다(2026-11-27).
      `연 ${f1(best.annualRate, 1)}% · 손실 확률 ${f1(best.mcLoss)}%로 `
      + (A.slots[0]?.scope ? `${A.slots[0].scope} 가장 낮습니다 — 더 낮은 건 ${A.slots[0].lower}` : `${A.items.length}종 중 가장 낮습니다`)
      + (bestPerRisk.no === best.no ? ` (위험 1%당 연 ${f1(perRisk(best), 2)}% 로도 1위)` : ''), ORANGE],
    // 최고 수익률 회차가 주의 종목과 겹치는 주가 있다. 그때 이 줄을 추천처럼 두면
    // 표지가 6장과 정면으로 어긋난다 — "제일 높은 게 뭐냐" 는 질문에는 답하되,
    // 권하는 자리가 아니라는 것을 표지에서 먼저 못 박는다.
    ['최고 수익률', `제${topRate.no}회 ${topRate.underlyings.join('·')}${onl(topRate)}`,
      `연 ${f1(topRate.annualRate, 1)}% (${topRate.currency === 'USD' ? '달러청약' : '원화'}) · 손실 확률 ${f1(topRate.mcLoss)}%`
      + (CAU.includes(topRate) ? ' — 아래 ‘권하지 않음’에 함께 들어 있습니다' : ''),
      CAU.includes(topRate) ? BAD : BLUE],
    // 주의 종목의 사유는 섞여 있다. "해외종목형" 처럼 종류로 뭉뚱그리면 국내 종목형이
    // 들어간 회차에서 틀리고, 공정가격 범위를 한 줄로 묶으면 제값 받는 상품까지
    // 깎인 것처럼 읽힌다. 사유별로 나눠 적는다.
    ['권하지 않음', `제${CAU.map((c) => c.no).join('·')}회 — ${CAU.length}종`,
      [
        cauGap.length ? `공정가격 미달 ${cauGap.length}종 (${fvRange(cauGap)})` : null,
        cauTier.length ? `손실 확률 과다 ${cauTier.length}종 (${rangeText(cauTier.map((c) => c.mcLoss), 1, '%')})` : null,
        cauShort.length ? `검증 표본 부족 ${cauShort.length}종` : null,
      ].filter(Boolean).join(' · '), BAD],
  ];
  s.addShape(pres.ShapeType.rect, { x: M, y: 3.34, w: 7.5, h: 3.16, fill: { color: WHITE }, line: { width: 0 } });
  lines.forEach(([tag, name, why, tagColor], i) => {
    const y = 3.56 + i * 1.02;
    s.addShape(pres.ShapeType.rect, { x: M + 0.26, y: y + 0.03, w: 1.16, h: 0.28, fill: { color: tagColor }, line: { width: 0 } });
    s.addText(tag, { x: M + 0.26, y: y + 0.03, w: 1.16, h: 0.28, fontFace: F, fontSize: 10, bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
    // 권하지 않는 회차가 여덟 종인 주(2026-12-18)에 번호 줄이 칸을 넘쳐 글자가 뭉개졌다.
    // 번호를 빼면 표지에서 어느 회차인지 사라지므로, 길면 글씨를 줄여 한 줄에 담는다.
    s.addText(name, { x: M + 1.56, y: y - 0.02, w: 5.7, h: 0.34, fontFace: F, fontSize: name.length > 34 ? 11 : 14.5, bold: true, color: INK, margin: 0, valign: 'middle' });
    s.addText(why, { x: M + 1.56, y: y + 0.32, w: 5.7, h: 0.46, fontFace: F, fontSize: 10.5, color: BODY, margin: 0, lineSpacing: 14 });
  });

  // 청약 일정 — 개인 일반투자자 마감이 홈페이지 청약종료일보다 나흘 이르다
  s.addShape(pres.ShapeType.rect, { x: 8.52, y: 1.06, w: 4.2, h: 5.44, fill: { color: WHITE }, line: { width: 0 } });
  s.addText('청약 일정', { x: 8.82, y: 1.3, w: 3.6, h: 0.3, fontFace: F, fontSize: 13, bold: true, color: INK, margin: 0 });
  s.addShape(pres.ShapeType.rect, { x: 8.82, y: 1.66, w: 3.6, h: 0.012, fill: { color: ORANGE }, line: { width: 0 } });

  const cal = [
    ['개인 일반투자자 청약', `${dot(P.start)} ~ ${dot(P.retailEnd)}`, ACTIVE, 16, '숙려제도 대상 — 실제 마감'],
    ['전체 청약기간', `${dot(P.start)} ~ ${dot(P.end)}`, BODY, 13, '숙려 대상이 아닌 경우'],
    ['숙려기간', `${dot(P.coolingFrom)} ~ ${dot(P.coolingTo)}`, BODY, 13, '이 기간에는 청약 불가'],
    ['가입의사 확인기간', dot(P.confirmBy), BODY, 13, '확인 없으면 청약 취소·환불'],
    ['발행일 / 만기', `${dot(A.head.issueDate)} / ${dot(A.head.maturityDate)}`, BODY, 13, ''],
  ];
  cal.forEach(([k, v, c, fs, note], i) => {
    const y = 1.86 + i * 0.9;
    s.addText(k, { x: 8.82, y, w: 3.6, h: 0.22, fontFace: F, fontSize: 9.5, color: MUTED, margin: 0 });
    s.addText(v, { x: 8.82, y: y + 0.22, w: 3.6, h: 0.32, fontFace: F, fontSize: fs, bold: true, color: c, margin: 0 });
    if (note) s.addText(note, { x: 8.82, y: y + 0.54, w: 3.6, h: 0.22, fontFace: F, fontSize: 8.5, color: i === 0 ? ACTIVE : MUTED, margin: 0 });
  });

  // 위 일정은 대표 공시 기준이다. 다른 공시로 나온 회차는 날짜가 며칠씩 밀리므로
  // 여기에 따로 적는다 — 적지 않으면 창구가 전 종목을 같은 날로 안내하게 된다.
  if (P.others.length) {
    s.addText(
      P.others
        .map((o) => `제${o.nos.join('·')}회는 별도 공시 — 개인 마감 ${dot(o.retailEnd)}${o.passed ? '(지남)' : ''}`
          + `, 전체 ${dot(o.start)}~${dot(o.end)}`)
        .join('\n'),
      { x: 8.82, y: 6.02, w: 3.6, h: 0.4, fontFace: F, fontSize: 8.5, color: ACTIVE, margin: 0, lineSpacing: 11 },
    );
  }

  s.addText(`전 종목 원금비보장 · ${RISK.short} · 예금자보호 대상 아님`, {
    x: M, y: 6.72, w: CW, h: 0.28, fontFace: F, fontSize: 10, color: WHITE, margin: 0,
  });
}

// ══ 2. 전 종목 한 장 ═══════════════════════════════════════════════════════════
{
  const s = slide();
  const y0 = head(s, `이번 회차 ${A.items.length}종 — 손실 확률로 줄 세우면`,
    `A는 발행사가 실제 과거 시세 ${A.head.simYearsWhole}년으로 돌린 결과, B는 같은 조건을 공시 변동성·상관계수로 ${(A.mc.paths / 10000).toFixed(0)}만 번 다시 돌린 결과(± 는 95% 신뢰구간). 등급은 B 하나로만 가릅니다 — ${TIER_CUT[0]}% 이하 방어적 / ${TIER_CUT[0]}~${TIER_CUT[1]}% 중간 / ${TIER_CUT[1]}% 초과 공격적.`);

  const hdr = ['회차', '기초자산', '연\n수익률', '조기상환\n주기', '배리어 (%)', '낙인\n(%)',
    // 이 두 칸도 B(같은 조건 시뮬레이션)에서 나온 값이다. 표시가 없으면 바로 왼쪽의
    // A 칸과 같은 출처로 읽힌다 — 같은 개념이 A·B 양쪽에 있는 자리는 반드시 표기한다.
    'B. 시뮬레이션\n손실 확률', '등급', 'B. 1차에\n끝날 확률', 'B. 만기까지\n갈 확률',
    'A. 설명서상\n백테스트', '액면 1만\n출발 가치'];
  // 합 12.093. 두 B 칸은 머리글이 "B. 만기까지 / 갈 확률" 두 줄로 떨어질 만큼은 돼야 한다 —
  // 0.72 에서는 "B." 가 따로 줄을 먹어 머리행이 세 줄이 되고, 그만큼 표가 내려와
  // 마지막 행이 아래 안내 상자에 깔린다. 배리어·A 칸에서 그 폭을 떼어 왔다.
  const colW = [0.66, 2.67, 0.72, 0.70, 1.40, 0.50, 1.15, 0.66, 0.80, 0.80, 1.09, 0.943];

  // 종목 수가 회차마다 달라 글자 크기를 고정하면 표가 슬라이드를 넘긴다.
  // 행 수에 맞춰 줄이되, 8pt 아래로는 읽을 수 없으니 그 밑으로는 내리지 않는다.
  // 표를 남는 높이에 맞춰 늘린다. 예전에는 행 높이를 글자 크기가 정하게 두어
  // 표가 위쪽에 몰리고 아래가 1인치 가까이 비었다. 안내 상자를 슬라이드 아래에
  // 고정하고, 그 바로 위까지 행 높이를 나눠 준다.
  const FS = A.items.length > 26 ? 8 : A.items.length > 20 ? 8.5 : 9;
  const HDR = 0.42;                             // 두 줄짜리 머리행 실측 높이
  const NOTE_Y = 6.62, NOTE_H = 0.52;           // 안내 상자 — 슬라이드 아래에 고정
  const RH = Math.max(0.19, (NOTE_Y - 0.12 - y0 - HDR) / A.items.length);

  const rows = [hdr.map((t) => ({
    text: t, options: { fill: SOFT, color: INK, bold: true, fontSize: FS, align: 'center', valign: 'middle' },
  }))];

  for (const it of [...A.items].sort((a, b) => a.mcLoss - b.mcLoss)) {
    const bad = CAU.includes(it);
    const rec = REC.includes(it);
    const bg = bad ? 'FDF3F3' : rec ? 'FFF6EC' : WHITE;
    const cell = (text, o = {}) => ({ text, options: { fill: bg, fontSize: FS, color: BODY, valign: 'middle', ...o } });
    rows.push([
      cell(String(it.no), { align: 'center', bold: rec || bad, color: rec ? ACTIVE : bad ? BAD : INK }),
      { text: isOnline(it)
          ? [{ text: it.underlyings.join('·') + '  ', options: { fontSize: FS - 0.5, color: BODY } },
             { text: '온라인', options: { fontSize: FS - 1.5, color: BLUE, bold: true } }]
          : it.underlyings.join('·'),
        options: { fill: bg, fontSize: FS - 0.5, color: BODY, valign: 'middle' } },
      cell(`${f1(it.annualRate, 1)}%${it.currency === 'USD' ? ' $' : ''}`, { align: 'right', bold: true, color: INK }),
      cell(`${it.every}M · ${it.steps}회`, { align: 'center', fontSize: FS - 0.5 }),
      cell(barrierText(it), { fontSize: FS - 1, align: 'center' }),
      cell(it.knockIn == null ? '없음' : String(it.knockIn), { align: 'center' }),
      cell(`${f1(it.mcLoss)}% ±${f1(it.mcCI, 2)}`, { align: 'right', bold: true, color: TIER_INK[it.tier] }),
      { text: tierOf(it).name + (onEdge(it) ? ' \u25b3' : ''),
        options: { fill: TIER_BG[it.tier], color: TIER_INK[it.tier], bold: true, fontSize: FS, align: 'center', valign: 'middle' } },
      cell(`${f1(it.mcByStep[0])}%`, { align: 'right', color: OK }),
      cell(`${f1(atMaturity(it))}%`, { align: 'right' }),
      cell(`${f1(it.simLoss, 2)}%·${f1(it.simYears)}년`, {
        align: 'right', color: it.simShort ? WARN : BODY, italic: it.simShort,
      }),
      // 붉은 줄이라고 공정가까지 붉게 칠하면, 값은 제대로 받는데 확률만 높아서
      // 걸린 상품의 좋은 가격이 경고로 읽힌다. 가격 자체가 나쁠 때만 칠한다.
      cell(fv(it), {
        align: 'right',
        bold: (it.fairValueGap ?? 0) <= GAP_CUT,
        color: (it.fairValueGap ?? 0) <= GAP_CUT ? BAD : BODY,
      }),
    ]);
  }

  // rowH 는 최소값이라 셀이 줄바꿈되면 표가 그만큼 아래로 자란다. 어떤 칸도
  // 두 줄이 되지 않게 폭과 글자 크기를 맞춰 두고, 아래 안내 상자를 그 높이에 붙인다.
  // 행 높이는 rowH(최소값)보다 셀 여백이 좌우한다. 여백을 줄이지 않으면 20행이
  // 슬라이드를 넘겨 마지막 한 줄 — 하필 손실 확률이 가장 높은 회차 — 이 잘린다.
  // rowH 는 최소 높이다. 글자가 만드는 자연 높이보다 크게 주면 그 값이 그대로 행 높이가 된다.
  s.addTable(rows, {
    x: M, y: y0, w: CW, colW, rowH: RH, margin: [1, 3, 1, 3],
    border: { type: 'solid', color: HAIR, pt: 0.5 }, fontFace: F,
  });

  const yN = NOTE_Y;
  s.addShape(pres.ShapeType.rect, { x: M, y: yN, w: CW, h: NOTE_H, fill: { color: TINT }, line: { width: 0 } });
  const edge = A.items.filter(onEdge);
  s.addText([
    { text: '읽는 법 — ', options: { bold: true, color: INK } },
    { text: `주황 줄이 추천 ${REC.length}종, 붉은 줄이 권하지 않는 ${CAU.length}종. `, options: { color: BODY } },
    { text: '‘출발 가치’는 발행사가 공시한 공정가격', options: { color: BODY } },
    { text: cauGap.length
        ? `으로, 액면 1만 단위를 넣는 순간의 이론 값어치입니다 — 제${cauGap.map((c) => c.no).join('·')}회만 ${fvMax(cauGap)} 이하로 크게 깎였습니다.  `
        : '으로, 액면 1만 단위를 넣는 순간의 이론 값어치입니다.  ', options: { color: BODY } },
    ...(ONLINE_KNOWN
      ? [{ text: '온라인', options: { color: BLUE, bold: true } },
         { text: ' 표시는 영업점 창구 청약이 안 되는 상품입니다.  ', options: { color: MUTED } }]
      : [{ text: '온라인 전용 여부는 미확인', options: { color: BAD, bold: true } },
         { text: ` — 홈페이지 상품목록이 ${kstDay(A.checkedAt)} 확인 시점에 이번 회차를 아직 싣지 않았습니다. 청약 전 목록에서 확인하세요.  `, options: { color: MUTED } }]),
    ...(edge.length
      ? [{ text: '\u25b3', options: { color: WARN, bold: true } },
         { text: ` ${edge.length}종은 손실 확률이 등급 경계에 걸쳐 있어 등급 라벨을 단정할 수 없습니다.  `, options: { color: MUTED } }]
      : []),
    { text: 'A 열은 검증기간이 짧으면 기울임.', options: { color: MUTED } },
  ], { x: M + 0.16, y: yN, w: CW - 0.32, h: NOTE_H, fontFace: F, fontSize: 9, valign: 'middle', margin: 0, lineSpacing: 12 });
}

// ══ 3. 구조 — 이 상품이 돈을 버는 방식 ══════════════════════════════════════
// 표(2장)와 추천(4장) 사이가 비어 있으면 창구에서 "이게 어떻게 굴러가는 물건인지"
// 를 말로만 설명하게 된다. 추천 1순위 한 종을 끝까지 따라가며 판정일·배리어·받는
// 돈·그 차수에서 끝날 확률을 한 화면에 편다. 일반론이 아니라 실제로 권할 상품의
// 숫자로 설명해야 뒤 장과 이어진다.
{
  const s = slide();
  const R = REC[0];
  const nStep = R.barriers.length;                       // 조기상환 차수 + 만기
  const y0 = head(s, `제${R.no}회로 보는 ELS 작동 방식`,
    `${R.underlyings.join('·')} · 조건 충족 시 연 ${f1(R.annualRate, 1)}% · ${R.every}개월마다 ${nStep}번 판정합니다. 배리어·판정일·받는 돈은 공시 원문 그대로이고, 확률은 같은 조건으로 돌린 시뮬레이션(B)입니다.`);

  // ── 차수 기둥 ──
  // 월지급식은 차수가 12개까지 간다. 칸이 좁아지면 글자도 같이 줄여야 넘치지 않는다.
  const GAP = 0.13;
  const cw = (CW - GAP * (nStep - 1)) / nStep;
  const S = cw < 1.05 ? 0.72 : cw < 1.35 ? 0.82 : cw < 1.7 ? 0.9 : 1;
  const RAIL = y0 + 0.18, TOP = y0 + 0.44, CH2 = 2.32;

  // 시간 축 — 기둥 위를 지난다. 기둥 뒤에 두면 가려져 보이지 않는다.
  s.addShape(pres.ShapeType.rect,
    { x: M + cw / 2, y: RAIL, w: CW - cw, h: 0.014, fill: { color: SOFT }, line: { width: 0 } });

  const dates = [...R.schedule.map((x) => x.date), R.maturityDate];
  const pays = [...R.schedule.map((x) => x.payout), 100 + R.totalRate];
  const pMax = Math.max(...R.mcByStep);

  for (let k = 0; k < nStep; k++) {
    const x = M + k * (cw + GAP);
    const last = k === nStep - 1;
    const accent = last ? BLUE : ORANGE;

    s.addShape(pres.ShapeType.ellipse,
      { x: x + cw / 2 - 0.07, y: RAIL - 0.056, w: 0.14, h: 0.14, fill: { color: accent }, line: { color: WHITE, width: 1.5 } });
    s.addShape(pres.ShapeType.rect, { x, y: TOP, w: cw, h: CH2, fill: { color: WHITE }, line: { color: HAIR, width: 1 } });
    s.addShape(pres.ShapeType.rect, { x, y: TOP, w: cw, h: 0.05, fill: { color: accent }, line: { width: 0 } });

    const tx = x + 0.1, tw = cw - 0.2;
    const put = (dy, h, t, o) => s.addText(t, { x: tx, y: TOP + dy, w: tw, h, fontFace: F, align: 'center', margin: 0, ...o });

    put(0.09, 0.20, last ? '만기' : `${k + 1}차`, { fontSize: 9.5 * S, bold: true, color: accent });
    put(0.31, 0.19, dot(dates[k]), { fontSize: 8 * S, color: MUTED });
    s.addShape(pres.ShapeType.rect, { x: tx, y: TOP + 0.55, w: tw, h: 0.008, fill: { color: 'E5E4E1' }, line: { width: 0 } });
    put(0.60, 0.15, '기준가 대비', { fontSize: 7 * S, color: MUTED });
    put(0.75, 0.40, `${R.barriers[k]}%`, { fontSize: 21 * S, bold: true, color: INK });
    put(1.17, 0.15, `받는 돈 (액면 ${R.currency === 'KRW' ? '1만원' : `1만 ${unitOf(R)}`})`, { fontSize: 6.5 * S, color: MUTED });
    put(1.32, 0.28, money(R, pays[k]), { fontSize: 12 * S, bold: true, color: ACTIVE });
    put(1.64, 0.15, '여기서 끝날 확률', { fontSize: 7 * S, color: MUTED });
    put(1.79, 0.30, `${f1(R.mcByStep[k])}%`, { fontSize: 14 * S, bold: true, color: last ? MUTED : OK });

    const bw = tw, bx = tx;
    s.addShape(pres.ShapeType.rect, { x: bx, y: TOP + 2.11, w: bw, h: 0.10, fill: { color: TINT }, line: { width: 0 } });
    const fillW = bw * (R.mcByStep[k] / pMax);
    if (fillW > 0.008) {
      s.addShape(pres.ShapeType.rect,
        { x: bx, y: TOP + 2.11, w: fillW, h: 0.10, fill: { color: last ? '9AA6B2' : OK }, line: { width: 0 } });
    }
  }

  // ── 세 갈래로 끝난다 ──
  // 손실은 만기 차수 안에만 있다(중간 차수는 배리어를 넘겨야 끝나므로 원금 손실이
  // 날 수 없다). 그래서 만기 칸을 "정상상환" 과 "손실" 로 다시 가른다.
  const earlySum = R.mcByStep.slice(0, -1).reduce((a, c) => a + c, 0);
  const matOk = R.mcByStep.at(-1) - R.mcLoss;
  const y2 = TOP + CH2 + 0.30;
  s.addText('끝나는 방식은 셋뿐입니다', { x: M, y: y2, w: CW, h: 0.24, fontFace: F, fontSize: 11.5, bold: true, color: INK, margin: 0 });

  const segs = [
    [earlySum, OK, `조기상환 (1~${nStep - 1}차)`, '약정 수익을 받고 만기 전에 끝납니다'],
    [matOk, BLUE, '만기 정상상환', '만기까지 갔지만 조건을 지켜 약정 수익을 받습니다'],
    [R.mcLoss, BAD, '만기 손실', `떨어진 만큼 잃습니다 (나면 평균 ${f1(Math.abs(R.mcAvgLoss))}%)`],
  ];
  let ax = M;
  for (const [v, c] of segs) {
    const sw = CW * v / 100;
    if (sw > 0.004) s.addShape(pres.ShapeType.rect, { x: ax, y: y2 + 0.28, w: sw, h: 0.34, fill: { color: c }, line: { width: 0 } });
    ax += sw;
  }
  // 칸이 좁은 구간은 막대 위에 글자를 얹을 수 없다. 범례는 아래에 3등분해 고정한다.
  const lw = CW / 3;
  segs.forEach(([v, c, t, d], i) => {
    const lx = M + i * lw;
    s.addShape(pres.ShapeType.rect, { x: lx, y: y2 + 0.72, w: 0.12, h: 0.12, fill: { color: c }, line: { width: 0 } });
    s.addText([{ text: `${t} `, options: { bold: true, color: INK } }, { text: `${f1(v)}%`, options: { bold: true, color: c } }],
      { x: lx + 0.2, y: y2 + 0.68, w: lw - 0.3, h: 0.22, fontFace: F, fontSize: 9.5, margin: 0 });
    s.addText(d, { x: lx + 0.2, y: y2 + 0.89, w: lw - 0.3, h: 0.2, fontFace: F, fontSize: 8.5, color: MUTED, margin: 0 });
  });

  // ── 손실 조건 ──
  const y3 = y2 + 1.20;
  s.addShape(pres.ShapeType.rect, { x: M, y: y3, w: CW, h: 1.04, fill: { color: TINT }, line: { width: 0 } });
  s.addShape(pres.ShapeType.rect, { x: M, y: y3, w: 0.05, h: 1.04, fill: { color: BAD }, line: { width: 0 } });
  s.addText(R.knockIn == null ? '손실은 이 한 가지일 때만 납니다' : '손실은 이 두 가지가 동시에 맞을 때만 납니다',
    { x: M + 0.22, y: y3 + 0.11, w: 8.4, h: 0.24, fontFace: F, fontSize: 11.5, bold: true, color: INK, margin: 0 });
  s.addText(
    (R.knockIn == null
      ? `만기에 기준가보다 ${100 - R.barriers.at(-1)}% 넘게 떨어져 있을 때입니다. 낙인이 없는 상품이라 중간에 아무리 빠져도 만기에 회복해 있으면 약정 수익을 받습니다.`
      : `① 만기까지 한 번이라도 기준가보다 ${100 - R.knockIn}% 넘게 떨어진 적이 있고(기준가의 ${R.knockIn}% 선), ② 만기에도 ${100 - R.barriers.at(-1)}% 넘게 떨어져 있어야 합니다. 둘 중 하나라도 아니면 약정 수익을 받습니다.`)
    + (R.lizard ? ` ${R.lizard.step}차에는 ${R.lizard.barrier}% 아래로 내려간 적만 없으면 배리어에 못 미쳐도 상환되는 리자드 조항이 있습니다 — 시뮬레이션에서 ${f1(R.mcLizard)}%가 이 조항으로 끝났습니다.` : ''),
    { x: M + 0.22, y: y3 + 0.37, w: 8.4, h: 0.58, fontFace: F, fontSize: 9.5, color: BODY, margin: 0, lineSpacing: 13, valign: 'top' });

  const qx = M + 8.86;
  s.addText('손실 확률 (B)', { x: qx, y: y3 + 0.14, w: 1.5, h: 0.18, fontFace: F, fontSize: 8, color: MUTED, margin: 0 });
  s.addText(`${f1(R.mcLoss)}%`, { x: qx, y: y3 + 0.34, w: 1.5, h: 0.44, fontFace: F, fontSize: 24, bold: true, color: TIER_INK[R.tier], margin: 0 });
  s.addText('손실이 나면 평균', { x: qx + 1.6, y: y3 + 0.14, w: 1.6, h: 0.18, fontFace: F, fontSize: 8, color: MUTED, margin: 0 });
  s.addText(`${f1(Math.abs(R.mcAvgLoss))}%`, { x: qx + 1.6, y: y3 + 0.34, w: 1.6, h: 0.44, fontFace: F, fontSize: 24, bold: true, color: BAD, margin: 0 });

  s.addText(
    `받는 돈은 «액면 × (1 + 연 ${f1(R.annualRate, 1)}% × 경과월/12)» 로 정해집니다 — 늦게 끝날수록 받는 금액은 커지지만, 그만큼 돈이 묶입니다. 위 금액은 공시 상환금액표를 그대로 옮긴 값입니다.`,
    { x: M, y: y3 + 1.14, w: CW, h: 0.26, fontFace: F, fontSize: 8.5, color: MUTED, margin: 0 });
}

// ══ 4. 추천 3종 ═════════════════════════════════════════════════════════════
{
  const s = slide();
  // 추천 3종의 공정가는 회차마다 액면 위아래로 갈린다. 문장을 박아 두면 틀린다.
  const recGapMin = Math.min(...REC.map((i) => i.fairValueGap));
  const y0 = head(s, `고객 성향별 추천 ${REC.length}종`,
    recGapMin >= 0
      ? `세 상품 모두 발행사 공시 공정가격이 액면 1만 단위를 넘습니다(+${f1(recGapMin, 2)}% 이상) — 제값 이상으로 사는 자리라는 뜻입니다.`
      : '세 상품 모두 발행사 공시 공정가격이 액면 1만 단위에 가깝습니다 — 제값을 주고 사는 상품이라는 뜻입니다.');

  const cw = (CW - 0.36) / 3;
  A.slots.forEach((sl, i) => {
    const it = sl.pick;
    const x = M + i * (cw + 0.18);
    s.addShape(pres.ShapeType.rect, { x, y: y0, w: cw, h: 5.00, fill: { color: WHITE }, line: { color: HAIR, width: 1 } });
    s.addShape(pres.ShapeType.rect, { x, y: y0, w: cw, h: 0.055, fill: { color: i === 0 ? OK : i === 1 ? ORANGE : BLUE }, line: { width: 0 } });

    s.addText(sl.label, { x: x + 0.22, y: y0 + 0.22, w: cw - 0.44, h: 0.26, fontFace: F, fontSize: 11, bold: true, color: i === 0 ? OK : i === 1 ? ACTIVE : BLUE, margin: 0 });
    s.addText(`제${it.no}회`, { x: x + 0.22, y: y0 + 0.5, w: cw - 0.44, h: 0.42, fontFace: F, fontSize: 24, bold: true, color: INK, margin: 0 });
    s.addText(it.underlyings.join(' · ') + onl(it), { x: x + 0.22, y: y0 + 0.94, w: cw - 0.44, h: 0.44, fontFace: F, fontSize: 11, color: BODY, margin: 0, lineSpacing: 14 });

    // 큰 수치 두 개
    s.addShape(pres.ShapeType.rect, { x: x + 0.22, y: y0 + 1.44, w: cw - 0.44, h: 0.9, fill: { color: SURF }, line: { width: 0 } });
    s.addText('조건 충족 시 연 수익률', { x: x + 0.38, y: y0 + 1.54, w: (cw - 0.76) / 2, h: 0.2, fontFace: F, fontSize: 8.5, color: MUTED, margin: 0 });
    s.addText(`${f1(it.annualRate, 1)}%`, { x: x + 0.38, y: y0 + 1.74, w: (cw - 0.76) / 2, h: 0.46, fontFace: F, fontSize: 26, bold: true, color: ACTIVE, margin: 0 });
    s.addText('손실 확률 (B)', { x: x + 0.38 + (cw - 0.76) / 2, y: y0 + 1.54, w: (cw - 0.76) / 2, h: 0.2, fontFace: F, fontSize: 8.5, color: MUTED, margin: 0 });
    s.addText(`${f1(it.mcLoss)}%`, { x: x + 0.38 + (cw - 0.76) / 2, y: y0 + 1.74, w: (cw - 0.76) / 2, h: 0.46, fontFace: F, fontSize: 26, bold: true, color: TIER_INK[it.tier], margin: 0 });

    // ── 조기상환 확률 ──
    // 상담에서 가장 많이 듣는 질문이 "3년 묶이는 거 아니냐" 다.
    // 차수별 확률을 그대로 보여주는 편이 어떤 설명보다 빠르다.
    const bs = it.mcByStep, nStep = bs.length;
    const p1 = bs[0], pMid = bs.slice(1, -1).reduce((a, c) => a + c, 0), pEnd = bs[nStep - 1];
    const bx = x + 0.22, bw = cw - 0.44, by = y0 + 2.62;
    s.addText('조기상환 확률 (시뮬레이션)', { x: bx, y: y0 + 2.40, w: bw, h: 0.2, fontFace: F, fontSize: 8.5, color: MUTED, margin: 0 });
    let acc = 0;
    [[p1, OK], [pMid, SOFT], [pEnd, '9AA6B2']].forEach(([v, c]) => {
      const w2 = bw * v / 100;
      if (w2 > 0.001) s.addShape(pres.ShapeType.rect, { x: bx + bw * acc / 100, y: by, w: w2, h: 0.17, fill: { color: c }, line: { width: 0 } });
      acc += v;
    });
    s.addText([
      { text: `1차 ${f1(p1)}%`, options: { color: OK, bold: true } },
      { text: `  ·  2~${nStep - 1}차 ${f1(pMid)}%`, options: { color: ACTIVE } },
      { text: `  ·  만기 ${f1(pEnd)}%`, options: { color: MUTED } },
    ], { x: bx, y: by + 0.19, w: bw, h: 0.2, fontFace: F, fontSize: 8.5, margin: 0 });
    s.addText(bs.map((v, k) => `${k + 1}차 ${f1(v)}`).join(' · ') + '  (%)', {
      x: bx, y: by + 0.39, w: bw, h: 0.32, fontFace: F, fontSize: 7.5, color: MUTED, margin: 0, lineSpacing: 10,
    });

    const rows = [
      ['3년 총 수익률', `${f1(it.totalRate, 1)}%${it.currency === 'USD' ? ' (달러청약)' : ''}`],
      ['조기상환', `${it.every}개월마다 ${it.steps}회 · 배리어 ${it.barriers[0]}%부터`
        + (it.lizard ? `\n리자드 ${it.lizard.step}차 ${it.lizard.barrier}% (상환 확률 ${f1(it.mcLizard)}%)` : '')],
      ['손실 조건', it.knockIn == null
        ? `만기에 ${100 - it.barriers.at(-1)}% 초과 하락`
        : `${100 - it.knockIn}% 하락 경험 + 만기 ${100 - it.barriers.at(-1)}% 초과`],
      ['설명서 백테스트 (A)', `${f1(it.simYears)}년 · 손실 ${f1(it.simLoss, 2)}% · 1차 ${f1(it.simFirst)}%`],
      ['액면 1만 단위 출발 가치', `${fv(it)} (${sgn(it.fairValueGap, 2)}%)`],
      ['위험 1%당 연 수익률', `${f1(perRisk(it), 2)}%`],
    ];
    rows.forEach(([k, v], j) => {
      const y = y0 + 3.36 + j * 0.275;
      s.addText(k, { x: x + 0.22, y, w: 1.42, h: 0.26, fontFace: F, fontSize: 8, color: MUTED, valign: 'top', margin: 0 });
      s.addText(v, { x: x + 1.66, y, w: cw - 1.88, h: 0.26, fontFace: F, fontSize: 8, color: BODY, valign: 'top', margin: 0, lineSpacing: 10 });
    });
  });

  const yN = y0 + 5.12;
  s.addShape(pres.ShapeType.rect, { x: M, y: yN, w: CW, h: 0.46, fill: { color: TINT }, line: { width: 0 } });
  s.addText([
    { text: '한 문장으로 — ', options: { bold: true, color: INK } },
    { text: `제${REC[0].no}회는 연 ${f1(REC[0].annualRate, 1)}%를 받으면서 손실 확률이 ${f1(REC[0].mcLoss)}%로 지수형 평균(${f1(A.byKind.find((k) => k.key === '지수').loss)}%)보다도 낮습니다. ${REC[0].every}개월마다 ${REC[0].steps}번 상환 기회가 있고 배리어가 ${REC[0].barriers[0]}%에서 시작하는 구조`
      + (REC[0].lizard ? `, 그리고 ${REC[0].lizard.step}차까지 ${REC[0].lizard.barrier}% 아래로만 안 가면 상환되는 리자드 조항 덕입니다 — 시뮬레이션에서 ${f1(REC[0].mcLizard)}%가 이 조항으로 끝났습니다.` : ' 덕입니다.'), options: { color: BODY } },
  ], { x: M + 0.16, y: yN, w: CW - 0.32, h: 0.46, fontFace: F, fontSize: 9.5, valign: 'middle', margin: 0 });
}

// ══ 5. 수익률과 위험은 비례하지 않는다 ══════════════════════════════════════
// 추천을 내밀고 나면 반드시 "그럼 제일 높은 걸로 주세요" 가 온다. 그 자리에서
// 말로 설득하는 대신 이번 회차 전 종목을 흩어 놓고 보여 준다 — 오른쪽 아래가
// "위험만 큰" 자리라는 것이 한눈에 보이면 다음 장(권하지 않는 종목)이 저절로 선다.
{
  const s = slide();
  const C = A.coupon;
  const pts = A.items.filter((i) => i.mcLoss != null).sort((a, b) => a.mcLoss - b.mcLoss);
  const y0 = head(s, '수익률이 높다고 그만큼 위험한 것은 아닙니다',
    `이번 회차 ${pts.length}종을 손실 확률(B)과 연 수익률로 흩어 놓았습니다. 왼쪽 위가 적은 위험에 많이 받는 자리, 오른쪽 아래가 위험만 큰 자리입니다. PPT 파일에서는 점에 마우스를 올리면 회차와 기초자산이 뜹니다.`);

  // ── 산점도 ── 네이티브 차트라 파워포인트에서 데이터를 그대로 고칠 수 있다.
  const xs = pts.map((i) => +i.mcLoss.toFixed(1));
  const ys = (f) => pts.map((i) => (f(i) ? +i.annualRate.toFixed(1) : null));
  // 눈금은 데이터에서 잡는다. 고정하면 손실 확률이 큰 회차에서 점이 축 밖으로 나간다.
  const step = (v, u, up) => (up ? Math.ceil(v / u) : Math.floor(v / u)) * u;
  const xMax = step(Math.max(...xs), 10, true);
  const yMin = step(Math.min(...pts.map((i) => i.annualRate)), 5, false);
  const yMax = step(Math.max(...pts.map((i) => i.annualRate)), 5, true);

  /**
   * 점 하나에 회차 하나 — 계열을 회차별로 쪼갠다.
   *
   * 파워포인트가 점 위에서 보여 주는 풍선말은 **계열 이름**이다. 추천/그 외/주의
   * 세 계열로 묶어 두면 "그 외 (14.7, 24.1)" 까지만 뜨고 정작 어느 회차인지가 안
   * 나온다. 계열을 회차마다 하나씩 두면 그 자리에 회차와 기초자산이 뜬다.
   * 값 배열은 자기 자리만 채우고 나머지는 null 이라 점은 하나씩만 찍힌다.
   *
   * 대신 자동 범례를 쓸 수 없다(19줄이 된다). 아래에 세 가지 색만 손으로 적는다.
   */
  const dot = (it) => (REC.includes(it) ? ORANGE : CAU.includes(it) ? BAD : '9AA6B2');
  const series = [{ name: '손실 확률 B (%)', values: xs }];
  const dotColors = [];
  pts.forEach((it, k) => {
    series.push({
      name: `제${it.no}회 ${it.underlyings.join('·')}`,
      values: pts.map((_, j) => (j === k ? +it.annualRate.toFixed(1) : null)),
    });
    dotColors.push(dot(it));
  });

  s.addChart(pres.ChartType.scatter, series, {
    x: M, y: y0, w: 7.25, h: 4.24,
    chartColors: dotColors,
    lineSize: 0, lineDataSymbol: 'circle', lineDataSymbolSize: 9,
    catAxisMinVal: 0, catAxisMaxVal: xMax, catAxisMajorUnit: 10,
    valAxisMinVal: yMin, valAxisMaxVal: yMax, valAxisMajorUnit: 5,
    catAxisTitle: '손실 확률 B (%) — 오른쪽일수록 위험하다', showCatAxisTitle: true,
    valAxisTitle: '연 수익률 (%)', showValAxisTitle: true,
    catAxisLabelFontFace: F, valAxisLabelFontFace: F,
    catAxisTitleFontFace: F, valAxisTitleFontFace: F,
    catAxisLabelFontSize: 9, valAxisLabelFontSize: 9,
    catAxisTitleFontSize: 9, valAxisTitleFontSize: 9,
    catAxisLineShow: true, valAxisLineShow: true,
    catGridLine: { style: 'none' }, valGridLine: { color: 'E5E4E1', style: 'dash', size: 0.5 },
    showLegend: false,
    border: { pt: 0 }, fill: WHITE,
  });

  // 손으로 적는 범례 — 자동 범례를 껐으므로 색의 뜻은 여기서만 읽힌다
  const lgd = [[ORANGE, `추천 ${REC.length}종`], ['9AA6B2', `그 외 ${pts.length - REC.length - CAU.length}종`],
    [BAD, `권하지 않는 ${CAU.length}종`]];
  let lx = M + 0.5;
  for (const [c, t] of lgd) {
    s.addShape(pres.ShapeType.ellipse, { x: lx, y: y0 + 4.34, w: 0.11, h: 0.11, fill: { color: c }, line: { width: 0 } });
    s.addText(t, { x: lx + 0.17, y: y0 + 4.26, w: 1.6, h: 0.26, fontFace: F, fontSize: 9, color: BODY, margin: 0, valign: 'middle' });
    lx += 1.9;
  }


  // ── 오른쪽: 흩어진 그림에서 읽히는 것 ──
  // 위험당 대가는 표(2장)에 인쇄된 소수 1자리 손실 확률로 나눈다. 원값으로 재면
  // 창구에서 표를 보고 검산했을 때 끝자리가 어긋난다.
  const prOrder = [...pts].sort((a, b) => perRisk(b) - perRisk(a));
  const prBest = prOrder[0], prWorst = prOrder.at(-1);
  const prSpread = perRiskSpread(prBest, prWorst);   // 인쇄된 두 값끼리 나눈다
  const rl = C.rho.loss.all;
  const pr = C.pairs.all;
  const pTxt = rl.p < 0.001 ? 'p<0.001' : `p=${f1(rl.p, 3)}`;

  const rx = M + 7.5, rw = CW - 7.5;
  const finds = [
    ['붙어 있기는 합니다',
      `쿠폰은 결국 고객이 파는 풋옵션의 값이라 위험과 구조적으로 묶여 있습니다. 순위상관 ${f1(rl.r, 2)} (${pts.length}종, ${pTxt})— 수익률이 높은 쪽이 대체로 손실 확률도 높습니다.`,
      BLUE],
    [`그런데 ${pr.n}쌍 중 ${pr.bad}쌍이 뒤집힙니다`,
      `두 상품씩 모든 짝을 지어 보면 ${f1(pr.pct, 1)}%만 "쿠폰 높은 쪽이 더 위험" 했습니다. ${pr.tie ? `${pr.bad}쌍은` : `나머지 ${pr.bad}쌍은`} 더 받으면서 덜 위험하거나, 덜 받으면서 더 위험했습니다.${pr.tie ? ` 남은 ${pr.tie}쌍은 수익률이나 손실 확률이 같아 가릴 수 없습니다.` : ''}`,
      ACTIVE],
    [`위험당 대가가 ${f1(prSpread, 1)}배 벌어집니다`,
      `손실 확률 1%당 받는 연 수익률이 제${prBest.no}회는 ${f1(perRisk(prBest), 2)}%, 제${prWorst.no}회는 ${f1(perRisk(prWorst), 2)}%입니다. 같은 위험을 지고도 받는 대가가 이만큼 다릅니다.`,
      BAD],
  ];
  finds.forEach(([t, b, c], i) => {
    const y = y0 + i * 1.52;
    s.addShape(pres.ShapeType.rect, { x: rx, y, w: rw, h: 1.36, fill: { color: SURF }, line: { color: HAIR, width: 0.75 } });
    s.addShape(pres.ShapeType.rect, { x: rx, y, w: 0.05, h: 1.36, fill: { color: c }, line: { width: 0 } });
    s.addText(`${i + 1}. ${t}`, { x: rx + 0.2, y: y + 0.1, w: rw - 0.4, h: 0.26, fontFace: F, fontSize: 11, bold: true, color: INK, margin: 0 });
    s.addText(b, { x: rx + 0.2, y: y + 0.38, w: rw - 0.4, h: 0.88, fontFace: F, fontSize: 9, color: BODY, margin: 0, lineSpacing: 12.5, valign: 'top' });
  });

  // 결론이 공시 상관계수 한 값에 얹혀 있지 않은지 흔들어 본 결과를 각주로 붙인다.
  const sens = C.sens;
  const sLo = sens?.rows.at(-1), sBase = sens?.rows[0];
  const yN = y0 + 4.64;
  s.addShape(pres.ShapeType.rect, { x: M, y: yN, w: CW, h: 0.98, fill: { color: BLUE }, line: { width: 0 } });
  s.addText([
    { text: '그래서 고르는 자리가 생깁니다  ', options: { bold: true, color: WHITE } },
    // 위험당 대가 1등이 권하지 않는 상품이면 "고르는 자리" 로 그것을 가리키면 안 된다
    // (2026-10-19 판: 제38223회를 가리켰는데 6장에서 권하지 않는 상품이었다).
    { text: (CAU.some((c) => c.no === prBest.no) && C.eff.fairBest
      ? `이번 회차에서 같은 위험을 지고 가장 많이 받는 쪽은 제${prBest.no}회지만 권하지 않는 상품이고, 값어치 멀쩡한 상품 중에서는 제${C.eff.fairBest.no}회(연 ${f1(C.eff.fairBest.annualRate, 1)}% · 손실 확률 ${f1(C.eff.fairBest.mcLoss)}%)입니다. `
      : `이번 회차에서 같은 위험을 지고 가장 많이 받는 쪽은 제${prBest.no}회(연 ${f1(prBest.annualRate, 1)}% · 손실 확률 ${f1(prBest.mcLoss)}%)이고, `)
      + `가장 적게 받는 쪽은 제${prWorst.no}회(연 ${f1(prWorst.annualRate, 1)}% · ${f1(prWorst.mcLoss)}%)입니다. 수익률 순서로 고르면 이 차이가 보이지 않습니다.`,
      options: { color: 'D9E3EE' } },
    ...(sens && sLo && sBase
      // 실제로 1등을 지키는지는 lib 가 정한다(stillFirst). 2026-10-13 제38194회는
      // 0.80 에서 이미 제38195회에 내줬는데 "결론이 한 값에 얹혀 있지 않다" 고 적었다.
      ? [{ text: sens.stillFirst
          ? `  ※ 제${sens.no}회로 상관계수를 공시값 ${sensText.disclosed(sens)}에서 ${sensText.to(sens, sLo)} 낮춰 봐도 손실 확률은 ${f1(sBase.loss)}%→${f1(sLo.loss)}%에 머물고 1등은 그대로입니다 — 결론이 상관계수 한 값에 얹혀 있지 않습니다.`
          : `  ※ 단, 제${sens.no}회${sens.isOverallBest ? '' : '(값어치 멀쩡한 상품 중 1등)'}의 우위는 공시 상관계수 ${sensText.disclosed(sens)}에 기대고 있습니다 — ${sensText.to(sens, sens.flipAt)}만 낮춰도 위험 1%당 수익률이 ${f1(sens.flipAt.ratio, 2)}%로 제${sens.runnerUp.no}회(${f1(sens.runnerUpRatio, 2)}%)보다 낮아집니다.`,
          options: { color: '9FB6CE' } }]
      : []),
  ], { x: M + 0.2, y: yN, w: CW - 0.4, h: 0.98, fontFace: F, fontSize: 9, valign: 'middle', margin: 0, lineSpacing: 12.5 });
}

// ══ 6. 권하지 않는 종목 ═════════════════════════════════════════════════════
{
  const s = slide();
  const y0 = head(s, `이번 회차에서 권하지 않는 ${CAU.length}종`,
    `연 ${f1(Math.min(...CAU.map((c) => c.annualRate)), 1)}~${f1(Math.max(...CAU.map((c) => c.annualRate)), 1)}%라는 수익률만 보면 눈에 띄는 상품들입니다. 상품마다 걸린 사유가 달라 오른쪽에 나눠 적었습니다.`);

  // 좌: 세 상품 카드
  const cw = 7.2;
  // 주의 종목은 회차마다 3~4종으로 달라진다. 칸 높이를 종목 수에 맞춰 잡지 않으면
  // 넷째 카드가 아래 파란 상자를 덮는다.
  // 다섯 종까지 카드로 그린다. 다섯이면 칸을 줄이고 글씨 자리를 당긴다(2026-11-02 첫 사례).
  // 그보다 많으면 나머지는 카드 밑에 한 줄로 적는다 — 빼먹으면 "권하지 않는 N종" 과 어긋난다.
  const SHOW = CAU.slice(0, 5), MORE = CAU.slice(5);
  const tight = SHOW.length >= 5;
  // 다섯 칸이면 기초자산 이름이 두 줄로 꺾여도 아래 작은 표와 겹치지 않게 글씨를 줄이고
  // 표를 칸 아래쪽으로 붙인다(2026-11-02 첫 판에서 "(온라인 전용)" 이 라벨을 덮었다).
  const CH = tight ? 0.84 : SHOW.length >= 4 ? 1.005 : 1.34, CB = CH - (tight ? 0.06 : 0.16);
  const dy = tight ? -0.04 : 0, my = tight ? -0.03 : 0;   // 제목 줄·작은 표 줄을 옮기는 폭
  SHOW.forEach((it, i) => {
    const y = y0 + i * CH + dy;
    s.addShape(pres.ShapeType.rect, { x: M, y, w: cw, h: CB, fill: { color: 'FDF3F3' }, line: { color: 'F0C9C9', width: 1 } });
    s.addShape(pres.ShapeType.rect, { x: M, y, w: 0.05, h: CB, fill: { color: BAD }, line: { width: 0 } });
    // 한 줄에 회차 · 기초자산 · 제외 사유 · 수익률이 겹치지 않게 폭을 나눠 잡는다.
    // 사유를 칩으로 그리면 종목 수가 많은 상품에서 기초자산 이름을 덮는다.
    s.addText(`제${it.no}회`, { x: M + 0.24, y: y + 0.09, w: 1.30, h: 0.28, fontFace: F, fontSize: 14.5, bold: true, color: BAD, margin: 0 });
    s.addText(it.underlyings.join(' · ') + onl(it), { x: M + 1.58, y: y + (tight ? 0.07 : 0.12), w: 2.35, h: tight ? 0.32 : 0.24, fontFace: F, fontSize: tight ? 8.5 : 10, color: INK, valign: 'top', margin: 0 });
    s.addText([
      { text: '사유 ', options: { color: MUTED, bold: false } },
      { text: reasonsOf(it).join(' · '), options: { color: BAD, bold: true } },
    ], { x: M + 3.97, y: y + 0.13, w: 1.65, h: 0.22, fontFace: F, fontSize: 8, align: 'right', margin: 0 });
    s.addText(`연 ${f1(it.annualRate, 1)}%`, { x: M + 5.72, y: y + 0.08, w: 1.28, h: 0.28, fontFace: F, fontSize: 13.5, bold: true, color: MUTED, align: 'right', margin: 0 });

    const mini = [
      ['출발 가치 (액면 1만)', fv(it), BAD],
      ['손실 확률 (B)', `${f1(it.mcLoss)}%`, BAD],
      ['적용 변동성', `${f1(it.vmax)}%`, BAD],
      ['위험 1%당 연 수익률', `${f1(perRisk(it), 2)}%`, BAD],
    ];
    mini.forEach(([k, v, c], j) => {
      const mx = M + 0.24 + j * 1.72;
      s.addText(k, { x: mx, y: y + 0.42 + my, w: 1.66, h: 0.2, fontFace: F, fontSize: tight ? 7.5 : 8, color: MUTED, margin: 0 });
      s.addText(v, { x: mx, y: y + (tight ? 0.55 : 0.60), w: 1.66, h: tight ? 0.22 : 0.28, fontFace: F, fontSize: tight ? 11.5 : 13, bold: true, color: c, margin: 0 });
    });
  });
  if (MORE.length) {
    s.addText(`그 밖에 제${MORE.map((c) => c.no).join('·')}회도 같은 기준으로 권하지 않습니다.`, {
      x: M, y: y0 + SHOW.length * CH + dy, w: cw, h: 0.24, fontFace: F, fontSize: 9.5, bold: true, color: BAD, margin: 0,
    });
  }

  // 우: 이유 세 가지
  const rx = M + cw + 0.24, rw = CW - cw - 0.24;
  // 근거 문구는 회차마다 값이 달라진다. 회차 번호나 종목명을 문장에 박으면
  // 다음 주에 조용히 틀린 자료가 된다 — 전부 이번 회차 값에서 뽑는다.
  const restKrw = REST.filter((i2) => i2.currency === 'KRW');
  const cauGapWorst = Math.min(...CAU.map((c) => c.fairValueGap));
  const cauLossAvg = CAU.reduce((a, b) => a + b.mcLoss, 0) / CAU.length;
  const restLossAvg = REST.reduce((a, b) => a + b.mcLoss, 0) / REST.length;
  const avgOf = (list, f) => list.reduce((a, c) => a + f(c), 0) / list.length;
  // 같은 종목이 여러 회차에 걸쳐 나오므로 이름으로 한 번씩만 센다.
  // 중복을 두면 "마이크론 97.8%, 마이크론 97.8%" 같은 문장이 나간다.
  const volTop = [...new Map(CAU.flatMap((c) => c.volatility).map((v) => [v.asset, v])).values()]
    .sort((a, b) => b.vol - a.vol).slice(0, 2);
  const idxVols = A.items.filter((i2) => kindOf(i2) === '지수').map((i2) => i2.vmax);

  // 사유마다 해당하는 회차만 이름을 대고 말한다. 전체를 한 덩어리로 묶으면
  // 값은 제대로 받는데 확률만 높은 상품까지 "깎인다" 로 읽힌다.
  const gapBad = CAU.filter((c) => (c.fairValueGap ?? 0) <= GAP_CUT);
  const tierBad = CAU.filter((c) => c.tier === 2);
  const shortBad = CAU.filter((c) => c.simShort);
  const nos = (list) => list.map((c) => `제${c.no}회`).join('·');
  const why = [
    gapBad.length ? [
      `넣는 순간 ${Math.abs(Math.round(Math.min(...gapBad.map((c) => c.fairValueGap))))}%까지 깎입니다 — ${nos(gapBad)}`,
      `발행사가 공시한 공정가격이 ${fvRange(gapBad)}입니다. 액면 1만원을 내고 사는 시점의 이론 값어치가 그것뿐이라는 뜻입니다. 나머지 원화 ${restKrw.length}종은 ${won(Math.min(...restKrw.map((i2) => i2.fairValue)))}원 이상입니다.`] : null,
    tierBad.length ? [
      `손실 확률이 ${f1(avgOf(tierBad, (c) => c.mcLoss) / restLossAvg, 1)}배입니다 — ${nos(tierBad)}`,
      `${f1(Math.min(...tierBad.map((c) => c.mcLoss)))}~${f1(Math.max(...tierBad.map((c) => c.mcLoss)))}%. 나머지 ${REST.length}종 평균은 ${f1(restLossAvg)}%입니다. 손실이 나면 평균 ${f1(Math.abs(avgOf(tierBad, (c) => c.mcAvgLoss)))}%를 잃습니다.`] : null,
    shortBad.length ? [
      `검증 표본이 ${f1(Math.min(...shortBad.map((c) => c.simYears)))}년뿐입니다 — ${nos(shortBad)}`,
      `기초자산 상장이 늦어 발행사 백테스트가 ${[...new Set(shortBad.map((c) => `${f1(c.simYears)}년`))].join('·')}치입니다. 20년을 돌린 다른 상품과 A 열을 나란히 놓고 비교할 수 없습니다.`] : null,
    [`변동성이 감당 밖입니다 — ${nos(CAU.filter((c) => c.vmax >= 60))}`,
      `${volTop.map((v) => `${v.asset} ${f1(v.vol, 2)}%`).join(', ')} — 공시된 적용 변동성입니다. ${idxVols.length ? `이번 회차 지수형은 ${f1(Math.min(...idxVols), 1)}~${f1(Math.max(...idxVols), 1)}%로, 그 두 배를 넘습니다. ` : ''}이 변동성이 그대로 손실 확률로 돌아옵니다.`],
  ].filter(Boolean).slice(0, 3).map(([t, b], k) => [`${k + 1}. ${t}`, b]);
  // 제목에 회차 번호가 여럿 붙으면 두세 줄로 꺾인다. 본문 자리를 고정해 두면
  // 꺾인 줄이 본문을 덮는다(2026-12-18, 여덟 종). 글자 폭으로 줄 수를 어림해 내린다.
  const emOf = (t) => [...t].reduce((a, ch) => a + (/[가-힣]/.test(ch) ? 1 : ch === ' ' ? 0.3 : 0.6), 0);
  const perLine = (rw * 72) / 11.5 * 0.95;
  why.forEach(([t, b], i) => {
    const y = y0 + i * 1.34;
    const tl = Math.max(1, Math.ceil(emOf(t) / perLine));
    s.addText(t, { x: rx, y, w: rw, h: 0.06 + 0.22 * tl, fontFace: F, fontSize: 11.5, bold: true, color: INK, margin: 0, valign: 'top' });
    s.addText(b, { x: rx, y: y + 0.08 + 0.22 * tl, w: rw, h: 0.92, fontFace: F, fontSize: 9.5, color: BODY, margin: 0, lineSpacing: 14, valign: 'top' });
  });

  // 카드는 SHOW 만큼만 그리고 나머지는 한 줄로 적는다. 전체 수로 재면 여덟 종인 주에
  // 파란 상자가 장 밖으로 밀려난다(2026-12-18).
  const yN = y0 + Math.max(SHOW.length * CH + (MORE.length ? 0.30 : 0), 3 * 1.34) + 0.14;
  s.addShape(pres.ShapeType.rect, { x: M, y: yN, w: CW, h: 0.62, fill: { color: BLUE }, line: { width: 0 } });
  s.addText([
    { text: '상담에서 이렇게 말씀하세요  ', options: { bold: true, color: WHITE } },
    { text: `“수익률만 보면 이게 높아 보이는데, 발행사가 공시한 이 상품의 값어치가 1만원이 아니라 ${fv(CAU[0])}입니다. 권하지 않는 상품을 빼고 가장 높은 제${topRest.no}회는 연 ${f1(topRest.annualRate, 1)}%에 손실 확률이 ${f1(topRest.mcLoss)}%입니다 — ${rateVs(topRest, CAU[0])} 위험은 ${f1(CAU[0].mcLoss / topRest.mcLoss, 1)}배 차이입니다.”`, options: { color: 'D9E3EE' } },
  ], { x: M + 0.2, y: yN, w: CW - 0.4, h: 0.62, fontFace: F, fontSize: 10, valign: 'middle', margin: 0, lineSpacing: 14 });
}

// ══ 7. 반박 스크립트 ════════════════════════════════════════════════════════
{
  const s = slide();
  const y0 = head(s, '고객 반응별 대응 스크립트',
    '모든 답변의 숫자는 발행사 공시 원문과 이번 회차 시뮬레이션에서 나온 값입니다. 확률을 낮게 말하지 말고, 크기를 함께 말씀하세요.');

  const R = REC[0];               // 추천 1순위 기준으로 답한다
  const HS = A.items.filter((i) => i.underlyings.includes('HSCEI'));   // 회차 번호를 박으면 다음 주에 틀린다
  const hs = HS[0];
  const scripts = [
    ['“원금을 다 날릴 수도 있다면서요.”',
      `${R.knockIn == null
        ? `제${R.no}회는 낙인이 없는 상품이라 조건이 하나입니다 — 만기에 ${100 - R.barriers.at(-1)}% 넘게 떨어져 있을 때만 손실입니다. 중간에 아무리 빠져도 만기에 회복해 있으면 약정 수익을 받습니다.`
        : `손실은 두 가지가 동시에 맞아야 납니다. 제${R.no}회는 3년 안에 한 번이라도 ${100 - R.knockIn}% 떨어진 적이 있고, 만기에도 ${100 - R.barriers.at(-1)}% 넘게 떨어져 있어야 손실입니다.`} 발행사가 실제 과거 시세 ${A.head.simYearsWhole}년으로 ${R.simRuns.toLocaleString('ko-KR')}번 돌린 결과 손실은 ${f1(R.simLoss, 2)}%였고, 같은 조건을 저희가 ${(A.mc.paths / 10000).toFixed(0)}만 번 다시 돌리니 ${f1(R.mcLoss)}%였습니다. 다만 그 ${f1(R.mcLoss)}%가 현실이 되면 평균 ${f1(Math.abs(R.mcAvgLoss))}%를 잃습니다. 확률은 낮고 크기는 큽니다.`],
    ['“홍콩 ELS로 크게 물린 분들 많잖아요.”',
      HS.length
        ? `맞습니다. 그때 문제의 핵심은 낙인이 높았다는 것이었습니다. 이번 회차에서 HSCEI가 들어간 건 제${HS.map((i) => i.no).join('·')}회 ${HS.length}종뿐이고, 낙인은 ${HS.map((i) => i.knockIn).join('%·')}%입니다. 제${hs.no}회 기준 발행일에 잡히는 기준가에서 ${100 - hs.knockIn}%를 더 내려가야 손실 구간에 들어갑니다. 상품을 고르실 때 수익률이 아니라 이 낙인 숫자를 먼저 보시면 됩니다.`
        : `맞습니다. 그때 문제의 핵심은 낙인이 높았다는 것이었습니다. 이번 회차에는 HSCEI가 들어간 상품이 아예 없습니다. 그리고 낙인은 ${Math.min(...A.items.filter((i) => i.knockIn != null).map((i) => i.knockIn))}~${Math.max(...A.items.filter((i) => i.knockIn != null).map((i) => i.knockIn))}% 구간입니다. 상품을 고르실 때 수익률이 아니라 이 낙인 숫자를 먼저 보시면 됩니다.`],
    ['“예금이 안전한데 굳이 왜요.”',
      `같은 자리에 놓고 비교하실 상품이 아닙니다. 예금은 원금이 보장되고 이건 아닙니다. 대신 제${R.no}회는 조건이 맞으면 연 ${f1(R.annualRate, 1)}%, 3년 ${f1(R.totalRate, 1)}%입니다. 예금을 대체하는 돈이 아니라, 예금에 넣지 않기로 한 돈의 일부로만 접근하셔야 합니다.`],
    ['“3년이나 묶이는 거 아닌가요.”',
      `3년은 최장 기간이고 대부분 훨씬 일찍 끝납니다. 제${R.no}회는 ${R.every}개월마다 ${R.steps}번 상환 기회가 있고, 첫 회에 끝난 경우가 백테스트 ${f1(R.simFirst)}%였습니다. 중도상환도 가능합니다만 그때는 원금 손실이 날 수 있어서, 3년 쓸 일 없는 돈으로만 하셔야 합니다.`],
    ['“지금이 고점 아닌가요.”',
      `고점인지 아닌지는 저도 모릅니다. 다만 이 상품은 오르면 버는 구조가 아니라 크게 안 떨어지면 버는 구조입니다. 제${R.no}회는 ${R.barriers[0]}% 배리어라 기초자산이 ${100 - R.barriers[0]}% 떨어져도 첫 회에 상환됩니다. 그래도 부담스러우시면 ${altScope}손실 확률이 그다음으로 낮은 제${safeAlt.no}회(${f1(safeAlt.mcLoss)}%, 연 ${f1(safeAlt.annualRate, 1)}%)를 보시죠.`],
    /**
     * "제일 높은 것" 은 **실제 수익률 1위(topRate)** 를 가리켜야 한다.
     *
     * 예전에는 주의 종목 중 손실 확률이 가장 큰 회차(CAU[0])를 그 자리에 넣어
     * 두었다. 그 둘이 다른 주에는 사실이 아닌 문장이 나간다 — 2026-09-29 에
     * "제일 높은 건 연 20.0%인 제38168회" 가 인쇄됐는데 실제 1위는 연 23.0%인
     * 제38165회였고, 그건 오히려 추천 종목이었다.
     *
     * 그래서 두 갈래로 나눈다. 1위가 권하지 않는 종목이면 대안을 내밀고,
     * 1위가 권할 수 있는 종목이면 "그건 마침 권해 드릴 수 있는 것" 이라고
     * 사실대로 말한 뒤, 정작 피해야 할 회차를 짚는다.
     */
    ['“그냥 수익률 제일 높은 걸로 주세요.”',
      CAU.includes(topRate)
        ? topAnswer()
        : `이번엔 그 말씀이 맞습니다. 제일 높은 건 연 ${f1(topRate.annualRate, 1)}%인 제${topRate.no}회인데, 손실 확률이 ${f1(topRate.mcLoss)}%로 권해 드릴 수 있는 축입니다. 다만 수익률 순서를 그대로 따라가시면 안 됩니다 — 연 ${f1(CAU[0].annualRate, 1)}%인 제${CAU[0].no}회는 손실 확률이 ${f1(CAU[0].mcLoss)}%로, ${f1(topRate.annualRate, 1)}%짜리보다 ${f1(topRate.annualRate - CAU[0].annualRate, 1)}%p 덜 주면서 위험은 ${f1(CAU[0].mcLoss / topRate.mcLoss, 1)}배입니다. 수익률과 위험은 비례하지 않습니다.`],
  ];

  const cw = (CW - 0.24) / 2, rh = 1.72;
  scripts.forEach(([q, a], i) => {
    const x = M + (i % 2) * (cw + 0.24);
    const y = y0 + Math.floor(i / 2) * (rh + 0.14);
    s.addShape(pres.ShapeType.rect, { x, y, w: cw, h: rh, fill: { color: SURF }, line: { color: HAIR, width: 0.75 } });
    s.addShape(pres.ShapeType.rect, { x, y, w: cw, h: 0.42, fill: { color: TINT }, line: { width: 0 } });
    s.addText(q, { x: x + 0.18, y, w: cw - 0.36, h: 0.42, fontFace: F, fontSize: 11, bold: true, color: BLUE, valign: 'middle', margin: 0 });
    s.addText(a, { x: x + 0.18, y: y + 0.5, w: cw - 0.36, h: rh - 0.62, fontFace: F, fontSize: 9, color: BODY, valign: 'top', margin: 0, lineSpacing: 13 });
  });
}

// ══ 8. 상담 순서와 필수 고지 ════════════════════════════════════════════════
{
  const s = slide();
  const y0 = head(s, '상담 진행 순서와 반드시 말해야 할 것',
    '고난도금융투자상품 · 숙려제도 대상 · 녹취 의무 상품입니다. 아래 여섯 가지를 빠뜨리면 나중에 불완전판매가 됩니다.');

  // 좌 — 상담 5단계
  const lw = 6.4;
  s.addText('상담 순서', { x: M, y: y0, w: lw, h: 0.3, fontFace: F, fontSize: 13, bold: true, color: INK, margin: 0 });
  s.addShape(pres.ShapeType.rect, { x: M, y: y0 + 0.34, w: lw, h: 0.012, fill: { color: ORANGE }, line: { width: 0 } });
  const steps = [
    ['1', '쓸 일 없는 돈인지 먼저 확인', '3년 안에 쓸 계획이 있는 돈이면 여기서 멈춥니다. 중도상환은 원금 손실이 납니다.'],
    ['2', '손실 조건을 숫자로 설명', `“${R2()}” — 배리어와 낙인을 %가 아니라 “얼마나 떨어져야 하는지”로 바꿔 말합니다.`],
    ['3', '확률과 크기를 함께 제시', `손실 확률 ${f1(REC[0].mcLoss)}%와 손실 시 평균 ${f1(Math.abs(REC[0].mcAvgLoss))}%를 한 문장에 같이 담습니다.`],
    ['4', '성향에 맞는 한 종만 권유', `${A.slots.length}종 중 하나로 좁혀 드립니다. ${CAU.length}종(제${CAU.map((c) => c.no).join('·')}회)은 권유 대상에서 제외합니다.`],
    ['5', '일정과 절차 안내', `개인 일반투자자 마감은 ${dot(P.retailEnd)}입니다. 숙려 후 ${dot(P.confirmBy)}까지 가입의사를 직접 확인하지 않으면 청약이 취소됩니다.${P.othersNote ? ' ' + P.othersNote : ''}`],
  ];
  steps.forEach(([n, t, b], i) => {
    const y = y0 + 0.52 + i * 1.0;
    s.addShape(pres.ShapeType.ellipse, { x: M, y: y + 0.02, w: 0.34, h: 0.34, fill: { color: ORANGE }, line: { width: 0 } });
    s.addText(n, { x: M, y: y + 0.02, w: 0.34, h: 0.34, fontFace: F, fontSize: 11, bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
    s.addText(t, { x: M + 0.5, y, w: lw - 0.5, h: 0.28, fontFace: F, fontSize: 11.5, bold: true, color: INK, margin: 0 });
    s.addText(b, { x: M + 0.5, y: y + 0.3, w: lw - 0.5, h: 0.6, fontFace: F, fontSize: 9.5, color: BODY, margin: 0, lineSpacing: 13, valign: 'top' });
  });

  // 우 — 필수 고지 + 근거
  const rx = M + lw + 0.36, rw = CW - lw - 0.36;
  s.addText('반드시 말해야 할 여섯 가지', { x: rx, y: y0, w: rw, h: 0.3, fontFace: F, fontSize: 13, bold: true, color: INK, margin: 0 });
  s.addShape(pres.ShapeType.rect, { x: rx, y: y0 + 0.34, w: rw, h: 0.012, fill: { color: BAD }, line: { width: 0 } });
  const must = [
    `원금비보장 · ${RISK.short}. 원금 전액(-100%) 손실이 가능합니다.`,
    '예금자보호법 대상이 아닙니다.',
    '발행사 신용위험 — 미래에셋증권이 지급 불이행하면 조건과 무관하게 손실이 납니다 (신용등급 AA).',
    '거래소 비상장 — 만기 전 현금화가 어렵고, 중도상환 시 상환비용으로 원금에 미달할 수 있습니다.',
    '개인 일반투자자 판매는 전 과정 녹취 의무입니다. 거부하시면 판매가 불가합니다.',
    '만 65세 이상 고령투자자 유의 상품이며, 고난도금융투자상품입니다.',
  ];
  must.forEach((t, i) => {
    const y = y0 + 0.52 + i * 0.58;
    s.addShape(pres.ShapeType.rect, { x: rx, y: y + 0.06, w: 0.16, h: 0.16, fill: { color: BAD }, line: { width: 0 } });
    s.addText(t, { x: rx + 0.3, y, w: rw - 0.3, h: 0.56, fontFace: F, fontSize: 9.5, color: BODY, margin: 0, lineSpacing: 13, valign: 'top' });
  });

  const yS = y0 + 0.52 + must.length * 0.58 + 0.1;
  s.addShape(pres.ShapeType.rect, { x: rx, y: yS, w: rw, h: 1.92, fill: { color: TINT }, line: { width: 0 } });
  s.addText('이 자료의 근거', { x: rx + 0.18, y: yS + 0.12, w: rw - 0.36, h: 0.24, fontFace: F, fontSize: 10, bold: true, color: INK, margin: 0 });
  // 확인된 것과 확인되지 않은 것을 갈라서 적는다. 한계를 빼면 나머지가 모두
  // 검증된 값처럼 읽힌다.
  const shortSample = A.items.filter((i2) => i2.simShort);
  const caveat = [
    shortSample.length
      ? `제${shortSample.map((i2) => i2.no).join('·')}회는 기초자산 상장이 늦어 검증 표본이 ${f1(Math.min(...shortSample.map((i2) => i2.simYears)))}년뿐입니다 — A 열을 20년 상품과 같은 줄에서 비교할 수 없습니다.`
      : '',
    STALE.length
      ? `${STALE.join('·')} 과거 시세는 최근 수집분이 짧게 들어와 직전 종가를 이월했습니다. A 의 마지막 며칠은 실관측이 아닙니다(B 는 공시 변동성만 쓰므로 영향 없음).`
      : '',
    ONLINE_KNOWN
      ? ''
      : `온라인 전용(창구 청약 불가) 여부는 미확인 — ${kstDay(SRC_ONLINE.at)} 확인 시점에 이번 회차가 아직 올라오지 않았습니다.`,
  ].filter(Boolean).join(' ');

  s.addText(
    `조건·공정가격·적용 변동성·상관계수·백테스트(A)는 일괄신고추가서류(접수번호 ${A.rcps.join(' · ')}) 원문에서 그대로 옮겼습니다. 손실 확률(B)은 그 공시 변동성과 상관계수로 같은 조건을 ${(A.mc.paths / 10000).toFixed(0)}만 번 다시 돌린 값이며, 공시된 수치가 아닙니다. 수익률은 확정이 아니라 조건 충족 시의 상한입니다.`,
    { x: rx + 0.18, y: yS + 0.36, w: rw - 0.36, h: 0.62, fontFace: F, fontSize: 8.5, color: BODY, margin: 0, lineSpacing: 12, valign: 'top' },
  );
  if (caveat) {
    s.addText([{ text: '확인 못한 것 — ', options: { bold: true, color: BAD } }, { text: caveat, options: { color: BODY } }],
      { x: rx + 0.18, y: yS + 1.02, w: rw - 0.36, h: 0.62, fontFace: F, fontSize: 8.5, margin: 0, lineSpacing: 12, valign: 'top' });
  }
}

/** 2단계 스크립트 문장 — 배리어를 "얼마나 떨어져야 하는지" 로 바꾼다 */
function R2() {
  const it = REC[0];
  return it.knockIn == null
    ? `만기에 ${100 - it.barriers.at(-1)}% 넘게 떨어져 있을 때만 손실입니다`
    : `3년 안에 한 번이라도 ${100 - it.knockIn}% 떨어지고, 만기에도 ${100 - it.barriers.at(-1)}% 넘게 떨어져 있어야 손실입니다`;
}

await pres.writeFile({ fileName: OUT });
console.log(`${OUT} — 8장 / 제${A.items[0].no}~${A.items.at(-1).no}회 ${A.items.length}종`);
console.log(`추천 ${REC.map((r) => r.no).join(', ')} · 주의 ${CAU.map((c) => c.no).join(', ')}`);
