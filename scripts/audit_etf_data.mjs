#!/usr/bin/env node
/**
 * ETF 화면에 실리는 모든 숫자를 전수 감사한다.
 *
 *   node scripts/audit_etf_data.mjs [--json]
 *   -> tools/discovery/etf_audit.{json,md}
 *
 * 왜 만드나 —
 * HANARO Fn전기&수소차(381560) 의 6개월 총수익률이 +1837% 로 찍혔다.
 * 52주 저 7,860 / 고 26,065 인 종목이 반 년에 19배가 될 수 없다.
 * 한 종목이 이러면 나머지도 못 믿는다. 그래서 눈으로 훑는 대신
 * **화면에 실리는 항목마다 반증 가능한 규칙을 걸어 전부 돌린다.**
 *
 * 이 감사는 바깥에 붙지 않는다. data/etf.js 안에서 서로 어긋나는 것만
 * 잡는다. 안에서 앞뒤가 안 맞는 숫자는 바깥을 볼 필요도 없이 틀린 것이다.
 *
 * 가장 센 규칙은 **총수익률이 내포하는 분배율**이다.
 *
 *   내포분배율 = (1 + tr/100) / (1 + price/100) - 1
 *
 * 총수익률은 시장가수익률에 분배금 재투자분만 얹은 것이므로, 1년 구간의
 * 내포분배율은 그 ETF 의 분배율(TTM)과 비슷해야 한다. 0.51% 짜리가
 * 1558% 를 내포하면 그 tr 은 계산이 깨진 것이다. 바깥 자료가 필요 없다.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { flowCeiling } from './etf_lib.mjs';

const OUT_JSON = 'tools/discovery/etf_audit.json';
const OUT_MD = 'tools/discovery/etf_audit.md';

// 기간별 연수. 내포분배율을 연율로 되돌려 분배율(TTM)과 견주는 데 쓴다.
const YEARS = { D1: 1 / 252, W1: 1 / 52, M1: 1 / 12, M3: 0.25, M6: 0.5, YTD: null, Y1: 1, Y3: 3, Y5: 5 };
// 3년·5년은 수집기가 연율로 저장한다. 내포분배율도 이미 연율이다.
const ANNUALIZED = new Set(['Y3', 'Y5']);

const findings = [];
/** 한 건을 적는다. sev: 'error' 는 화면에 내보내면 안 되는 것. */
function flag(sev, rule, etf, detail, nums) {
  findings.push({ sev, rule, id: etf.id, code: etf.code, market: etf.market,
                  name: etf.name, detail, ...nums });
}

const src = await readFile('data/etf.js', 'utf8');
const DATA = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
const ETFS = DATA.etfs || [];
console.log(`감사 대상 ${ETFS.length} 종목 (기준 ${DATA.updatedAt})\n`);

for (const e of ETFS) {
  const price = e.ret?.price || {};
  const tr = e.ret?.tr || {};
  const nav = e.ret?.nav || {};

  // ── 1. 총수익률이 내포하는 분배율 ───────────────────────────────────────
  // 이 감사의 핵심. 바깥을 안 보고도 tr 의 붕괴를 잡는다.
  const dy = Number.isFinite(e.dividendYield) ? e.dividendYield : null;
  for (const [k, t] of Object.entries(tr)) {
    const p = price[k];
    if (!Number.isFinite(p) || !Number.isFinite(t)) continue;
    const denom = 1 + p / 100;
    if (denom <= 0) continue;                     // 반토막 이하 구간은 비율이 뜻을 잃는다
    // **누적**으로 본다. 연율로 환산하면 국내 ETF 의 연 1회 분배가
    // 1개월 구간에서 연 56% 로 튀어 정상값이 오류로 잡힌다 —
    // TIGER 증권(분배율 3.52%)의 1개월 격차 3.8%p 가 실은 한 해치를
    // 한 번에 준 것이었다. 처음에 29건을 오류로 잡은 것이 이 착각이었다.
    const span = YEARS[k] ?? 1;
    const ratio = ANNUALIZED.has(k) ? ((1 + t / 100) / denom) ** span : (1 + t / 100) / denom;
    const implied = ratio - 1;                   // 구간 전체의 누적 내포분배율
    const impliedPct = +(implied * 100).toFixed(2);

    // 총수익률이 시장가수익률보다 **낮으면** 분배금을 음수로 먹은 것이다.
    if (implied < -0.005) {
      flag('error', 'tr<price', e, `${k}: 총수익률(${t}%)이 시장가수익률(${p}%)보다 낮다`,
           { period: k, price: p, tr: t, impliedYieldPct: impliedPct, dividendYield: dy });
      continue;
    }
    // 계산이 깨진 것 — 어느 구간이든 100% + 해마다 100% 를 넘는 격차는
    // 분배금으로 설명되지 않는다. 계산기의 방어선과 같은 잣대다.
    const hardCap = (1 + span) * 100;
    // 눈여겨볼 것 — 공시 분배율로 설명되는 크기를 크게 넘는 경우.
    // 한 해치를 한 번에 주는 것을 감안해 최소 1년치는 허용한다.
    const softCap = dy != null ? dy * Math.max(1, span) * 2 + 5 : hardCap;
    if (impliedPct > hardCap) {
      flag('error', 'tr-내포분배율-과다', e,
           `${k}: 총수익률 ${t}% vs 시장가 ${p}% → 누적 내포분배율 ${impliedPct}% (한도 ${hardCap}%)`,
           { period: k, price: p, tr: t, impliedCumPct: impliedPct, dividendYield: dy });
    } else if (impliedPct > softCap) {
      flag('warn', 'tr-내포분배율-큼', e,
           `${k}: 총수익률 ${t}% vs 시장가 ${p}% → 누적 내포분배율 ${impliedPct}%` +
           (dy != null ? ` (공시 분배율 ${dy}%)` : ' (분배율 미상)'),
           { period: k, price: p, tr: t, impliedCumPct: impliedPct, dividendYield: dy });
    }
  }

  // ── 2. 기준가수익률과 시장가수익률의 벌어짐 ──────────────────────────────
  // ETF 는 차익거래로 묶여 있어 두 계열이 크게 벌어질 수 없다. 벌어지면
  // 둘 중 하나가 다른 종목·다른 기간을 보고 있다는 뜻이다.
  for (const [k, p] of Object.entries(price)) {
    const n = nav[k];
    if (!Number.isFinite(p) || !Number.isFinite(n)) continue;
    const gap = Math.abs(p - n);
    // 절대 5%p 와 상대 30% 중 큰 쪽을 넘어설 때만 잡는다(고변동 구간 오탐 방지)
    const tol = Math.max(5, Math.abs(n) * 0.3);
    if (gap > tol) {
      flag('warn', 'price-nav-괴리', e, `${k}: 시장가 ${p}% vs 기준가 ${n}% (${gap.toFixed(1)}%p 차)`,
           { period: k, price: p, navRet: n, gapPp: +gap.toFixed(2) });
    }
  }

  // ── 2-1. 수익률이 아예 없는가 ───────────────────────────────────────────
  // 편입종목은 받아 왔는데 기간 수익률이 한 칸도 없는 종목이 있다. 화면은
  // "기간 수익률 자료가 없습니다" 라고 적으므로 거짓말은 아니지만, 목록·랭킹
  // 어디에도 안 서고 아무 규칙에도 안 걸려 **몇 종목인지조차 몰랐다**.
  // SPLG(미국 S&P500, 상장 10년이 넘는다) 가 여기 들어 있었다 — 새로 상장해
  // 이력이 없는 것과는 다른 얘기이므로 세어서 눈에 보이게 둔다.
  //
  // 잣대는 **화면과 같아야** 한다. 상세의 기간수익률 표는 총수익률(없으면
  // 시장가)만 보고 비었는지 정하므로, 기준가(nav)가 있어도 표는 안 나온다.
  // 여기서 nav 까지 세면 화면은 "자료 없음" 인데 감사는 "있다" 가 되어,
  // 두 잣대가 어긋난 채로 아무도 눈치채지 못한다.
  {
    const hasMain = [tr, price].some((o) => Object.values(o).some((v) => Number.isFinite(v)));
    if (!hasMain) {
      const navOnly = Object.values(nav).some((v) => Number.isFinite(v));
      flag('warn', '수익률-없음', e,
           `기간 수익률이 한 칸도 없다 — 상세에 표 대신 "자료 없음" 이 나간다 ` +
           `(편입종목 ${(e.holdings || []).length}개${navOnly ? ', 기준가 수익률만 있음' : ''})`,
           { holdings: (e.holdings || []).length, navOnly });
    }
  }

  // ── 2-1-1. 원천이 다른 종목 ─────────────────────────────────────────────
  // 야후 일봉이 비어 값을 못 만든 국내 소수 종목은 네이버 시장가 수익률로
  // 채웠다. 값이 있다고 조용히 넘어가면 "다른 원천·다른 기준" 이라는 사실이
  // 사라진다. 화면은 밝히고 있으니(retSource) 감사도 세어 둔다.
  if (e.retSource === 'naver') {
    flag('info', '수익률-네이버기준', e,
         `야후 일봉이 없어 네이버 시장가 수익률로 채웠다 — 총수익률이 아니다 ` +
         `(${Object.values(e.ret?.price || {}).filter((v) => v != null).length}칸, 기준일 ${e.retAsOf || '없음'})`,
         { periods: Object.values(e.ret?.price || {}).filter((v) => v != null).length });
  }

  // ── 2-2. 원천이 자리만 만들고 값을 안 채운 봉 ───────────────────────────
  // 왜 기준일이 하루 뒤인지를 여기서 말한다. 2026-09-09 아침 수집분에서
  // 미국·홍콩·중국이 한 세션씩 뒤졌는데, 야후에 직접 물어 보니 그 날짜의 봉이
  // 분명히 있었다 — 다만 종가가 null 이었다. 자리만 만들고 확정값을 아직
  // 안 채운 것이다. 계산기는 값 없는 봉을 건너뛰므로 결과는 맞았지만,
  // "자료가 낡았나 우리가 잘못 받았나" 를 가리는 데 반나절이 걸렸다.
  if (e.pendingBar && e.retAsOf && e.pendingBar > e.retAsOf) {
    flag('info', '원천-봉미확정', e,
         `원천에 ${e.pendingBar} 봉이 있으나 종가가 비어 있어 ${e.retAsOf} 를 기준일로 썼다`,
         { pendingBar: e.pendingBar, usedAsOf: e.retAsOf });
  }

  // ── 3. 수익률 자체의 범위 ───────────────────────────────────────────────
  // 하루 ±40% 는 국내 가격제한폭(±30%) 밖이고, 해외에서도 ETF 로는 안 나온다.
  for (const [basis, obj] of [['price', price], ['tr', tr], ['nav', nav]]) {
    for (const [k, v] of Object.entries(obj)) {
      if (!Number.isFinite(v)) { flag('error', '수익률-비수치', e, `${basis}.${k} = ${v}`); continue; }
      if (v <= -100) flag('error', '수익률-전손이하', e, `${basis}.${k} = ${v}% (-100% 이하)`, { period: k });
      // 2배 레버리지는 기초자산이 크게 오른 해에 정말로 이만큼 오른다 —
      // KODEX 반도체레버리지 1년 +535%(기준가 +572%), TIGER 200IT레버리지
      // +843%(기준가 +903%). 시장가와 기준가가 같이 움직였으므로 계산이
      // 아니라 실제 값이다. 그래서 배율 상품은 한도를 넓게 잡는다.
      const geared2 = (e.flags || []).some((f) => f === 'leverage' || f === 'inverse');
      const cap = k === 'D1' ? (geared2 ? 65 : 40)
                : k === 'W1' ? (geared2 ? 130 : 80)
                : (geared2 ? 1500 : 500);
      if (Math.abs(v) > cap) {
        // 거래가 멈춘 종목은 마지막 체결가가 그대로 남아 수익률이 튄다.
        // 이미 suspended 표를 붙여 계산에서 빼고 있으므로 오류가 아니다.
        flag(basis === 'tr' && !e.suspended ? 'error' : 'warn', '수익률-범위밖', e,
             `${basis}.${k} = ${v}% (${cap}% 초과)`, { period: k, value: v });
      }
    }
  }

  // ── 4. 상장일과 기간의 앞뒤 ─────────────────────────────────────────────
  // 상장 2년 된 ETF 에 3년 수익률이 있으면 그 값은 어딘가에서 잘못 붙은 것이다.
  if (/^\d{8}$/.test(e.listedDate || '')) {
    const listed = new Date(`${e.listedDate.slice(0, 4)}-${e.listedDate.slice(4, 6)}-${e.listedDate.slice(6)}`);
    const asOf = e.retAsOf ? new Date(e.retAsOf) : new Date(DATA.updatedAt);
    const ageY = (asOf - listed) / (365.25 * 864e5);

    // 기준일이 통째로 과거로 간 종목. 원천이 같은 코드로 **다른 실체**(예전에
    // 멈춘 펀드)의 이력을 내주면 retAsOf 가 몇 해 전으로 간다. 그러면 나이가
    // 음수처럼 작아져 아래 '상장전-수익률' 이 무더기로 울리는데, 정작 틀린
    // 것은 수익률이 아니라 기준일이다. 원인을 먼저 짚는다.
    // 시장별 지연(홍콩·일본이 한 달 뒤지는 일이 있다)과 섞이지 않게 한 해로 끊는다.
    if (!e.suspended && e.retAsOf) {
      const lagY = (new Date(DATA.updatedAt) - new Date(e.retAsOf)) / (365.25 * 864e5);
      if (lagY > 1) {
        flag('error', '기준일-과거', e,
             `수익률 기준일이 ${e.retAsOf.slice(0, 10)} — 자료 기준 ${String(DATA.updatedAt).slice(0, 10)} 보다 ` +
             `${lagY.toFixed(1)}년 뒤졌다. 원천이 같은 코드로 다른 실체를 내줬을 수 있다`,
             { asOf: e.retAsOf.slice(0, 10), lagYears: +lagY.toFixed(2) });
      }
    }
    for (const [basis, obj] of [['price', price], ['tr', tr], ['nav', nav]]) {
      for (const need of [['Y1', 1], ['Y3', 3], ['Y5', 5]]) {
        // 20 거래일(≈0.08년) 은 봐 준다 — 상장 직후 봉이 비는 경우가 있다.
        if (obj[need[0]] != null && ageY < need[1] - 0.08) {
          // 어느 날까지로 잰 나이인지 같이 적는다. 이것이 없어서, 2018년
          // 상장 종목이 "0.1년" 으로 나왔을 때 상장일이 틀린 것인지 기준일이
          // 틀린 것인지 가리지 못하고 한참 헤맸다. 여기서는 기준일이
          // 문제였다 — 원천이 옛 이력을 물고 와 retAsOf 가 과거로 갔다.
          const asOfStr = (e.retAsOf || DATA.updatedAt || '').slice(0, 10);
          flag('error', '상장전-수익률', e,
               `${basis}.${need[0]} 이 있는데 상장 ${ageY.toFixed(1)}년밖에 안 됐다 ` +
               `(상장 ${e.listedDate} → 기준일 ${asOfStr})`,
               { period: need[0], ageYears: +ageY.toFixed(2), listed: e.listedDate, asOf: asOfStr });
        }
      }
    }
  }

  // ── 5. 보유종목 ─────────────────────────────────────────────────────────
  const hs = Array.isArray(e.holdings) ? e.holdings : [];
  if (hs.length) {
    // Number(null) 은 0 이므로 null 을 먼저 걸러야 한다. 이걸 빠뜨리면
    // "비중 없음" 이 "비중 0" 으로 둔갑한다.
    const known = hs.filter((h) => h.weight != null && Number.isFinite(Number(h.weight)));
    const sum = known.reduce((s, h) => s + Number(h.weight), 0);
    // 레버리지·인버스는 스왑·선물로 200% 노출을 만든다. 합이 200% 인 것이
    // 정상이므로 여기에 100% 잣대를 들이대면 안 된다 — 처음에 67건을
    // 오류로 잡았던 것이 이 착각이었다.
    // 레버리지·인버스뿐 아니라 **선물형**도 합이 200% 다 — 기초자산 선물
    // 100% 와 증거금으로 맡긴 원화현금 100% 가 나란히 한 줄씩 잡히기 때문이다
    // (KODEX 국채선물10년·TIGER 일본엔선물 등 9종목). 담보와 노출을 각각
    // 적은 것이라 합이 100 을 넘는 게 맞다.
    const geared = (e.flags || []).some((f) => f === 'leverage' || f === 'inverse' || f === 'synthetic')
                || /선물|레버리지|인버스/.test(e.name || '');
    // 커버드콜(바이라이트)도 합이 100 을 조금 넘는다. 콜옵션을 **매도**한
    // 몫이 음수 비중으로 잡히는데, 그 줄은 상위 목록에 들지 않는다. 그래서
    // 기초자산 + 현금만 보이고 합이 100 위로 올라간다. 2026-11-05·06 마감
    // 수집이 TLTW(기초 TLT ETF 100% + 현금 0.68%) 하나 때문에 통째로 막혔다
    // — 11/4 에도 이미 100.17% 였다. 이 규칙이 잡으려는 것은 두 배로 읽힌
    // 파싱 사고이므로, 커버드콜은 105% 까지만 너그럽게 둔다.
    const buywrite = /buy-?write|covered\s*call|커버드콜/i.test(e.name || '');
    const cap = geared ? 310 : buywrite ? 105 : 100.5;
    if (known.length && sum > cap) {
      flag('error', '보유비중-합초과', e, `상위 ${hs.length}개 비중 합 ${sum.toFixed(2)}% (한도 ${cap}%)`, { sumWeight: +sum.toFixed(2) });
    }
    // 비중이 아예 안 오는 무리(네이버는 해외주식·채권·원자재에 수량만 준다)와
    // "비중이 0" 은 다른 이야기다. 앞엣것은 원천의 한계이므로 참고로만 남긴다.
    if (!known.length) flag('info', '보유비중-미공시', e, `${hs.length}종목 모두 비중 없음 (수량만)`);
    else if (known.length < hs.length) flag('warn', '보유비중-일부없음', e, `${hs.length}종목 중 ${hs.length - known.length}개 비중 없음`);
    else if (sum <= 0) flag('error', '보유비중-영', e, `비중 합이 ${sum}`);
    for (const h of hs) {
      const w = Number(h.weight);
      // 비중이 없는 것은 위에서 무리 단위로 한 번만 적었다. 여기서 종목마다
      // 다시 적으면 5,953건이 되어 진짜 오류가 묻힌다.
      // 현금 줄은 음수일 수 있다 — 레버리지가 차입으로 노출을 만들면
      // 원화현금이 -18% 로 잡힌다. 종목 줄이 음수인 것만 오류다.
      const lo = h.cash ? -100 : 0;
      if (h.weight != null && (!Number.isFinite(w) || w < lo || w > 310)) {
        flag('error', '보유비중-범위밖', e, `${h.name || h.code}: ${h.weight}`);
      }
      if (!h.name && !h.code) flag('warn', '보유종목-이름없음', e, JSON.stringify(h).slice(0, 80));
    }
    // 내림차순이어야 화면의 "상위 10개"가 말이 된다.
    for (let i = 1; i < known.length; i += 1) {
      if (Number(known[i].weight) > Number(known[i - 1].weight) + 1e-9) {
        flag('error', '보유종목-정렬어긋남', e, `${i}번째(${known[i].name}) 가 앞보다 크다`);
        break;
      }
    }
    const codes = hs.map((h) => h.code).filter(Boolean);
    if (new Set(codes).size !== codes.length) flag('error', '보유종목-중복', e, codes.join(','));
    // 화면이 쓰는 파생값이 실제 배열과 맞는지
    // 비중을 모르는데 합계를 0 으로 적어 두면 화면이 "상위 종목 합계 0.0%"
    // 라고 말한다. 없는 것을 0 이라고 하는 건 거짓이다 — 빈칸이어야 한다.
    if (known.length < hs.length && e.top10Weight != null) {
      flag('error', 'top10Weight-거짓', e,
           `비중을 모르는 종목이 ${hs.length - known.length}개인데 합계를 ${e.top10Weight}% 로 적었다`,
           { stored: e.top10Weight });
    } else if (Number.isFinite(e.top10Weight) && known.length === hs.length) {
      // 빌드는 현금 줄을 빼고 합한다(현금 100% 를 "집중도 100%" 라고 말하면
      // 거짓이 되므로). 감사도 같은 규칙으로 세야 견줄 수 있다.
      const top10 = known.filter((h) => !h.cash).slice(0, 10).reduce((s, h) => s + Number(h.weight), 0);
      if (Math.abs(top10 - e.top10Weight) > 0.05) {
        flag('error', 'top10Weight-불일치', e, `저장 ${e.top10Weight}% vs 재계산 ${top10.toFixed(2)}%`,
             { stored: e.top10Weight, recomputed: +top10.toFixed(2) });
      }
    }
    // 빌드는 현금 줄을 세지 않는다. 감사도 같은 규칙으로 세야 한다 —
    // 전부를 세면 현금이 있는 262종목이 통째로 어긋난 것처럼 보인다.
    const stockRows = hs.filter((h) => !h.cash).length;
    if (Number.isFinite(e.holdingCount) && e.holdingCount !== stockRows) {
      flag('warn', 'holdingCount-불일치', e, `저장 ${e.holdingCount} vs 종목 줄 ${stockRows} (현금 제외)`);
    }
  } else {
    flag('info', '보유종목-없음', e, '상위 편입종목이 비어 있다');
  }

  // 섹터·자산·국가 비중도 같은 규칙으로 본다.
  for (const [label, obj] of [['섹터', e.sectors], ['자산', e.assets], ['국가', e.countries]]) {
    if (!obj) continue;
    const vals = Object.values(obj).map(Number);
    const sum = vals.reduce((s, v) => s + (Number.isFinite(v) ? v : 0), 0);
    // 음수 비중은 이 자산군들에서 **구조 그 자체**다. 처음에 461건을 오류로
    // 잡았다가 실물을 보고 두 번 물러섰다.
    //   현금 -0.5%   선물 증거금·미수금 (TIGER 200)
    //   현금 -22%    환매조건부로 채권을 120% 담은 액티브 채권형
    //   파생 -100%   환헤지형의 통화선도 (KODEX 미국S&P500(H))
    // 그래서 현금·파생이 아닌 칸이 음수일 때만 오류로 본다.
    // 음수로 잡히는 현금이 국가표에서는 KR, 섹터표에서는 UNCLASSIFIED 로
    // 나타난다(해외 ETF 의 KR=-0.21 등). 같은 한 줄이 표마다 다른 이름을
    // 쓸 뿐이므로 이것도 구조에 속한다. 2%p 안쪽의 음수는 넘긴다.
    // (처음에는 1%p 였다. 2026-11-06 마감 수집이 0128D0 PLUS 차이나항셍테크
    // 위클리타겟커버드콜의 BOND=-1.16 하나로 막혔다 — 11/4 에 -0.65 였고, 같은
    // 날 자산표에 음수 칸이 있는 종목이 287개다. 1%p 대의 음수는 원천의
    // 정산 잔액이지 자릿수 사고가 아니다.)
    // 국가표에는 현금 줄이 따로 없다. 그래서 음수 현금·차입·숏 노출이
    // **어느 나라 칸에든** 들어간다 — 해외 ETF 의 KR=-5.97(원화 미수금),
    // KODEX 200선물인버스2X 의 KR=-76.27(숏 노출)이 그것이다. 나라 이름이
    // 붙었을 뿐 자산표의 CASH·DERIVATIVES 와 같은 줄이므로 참고로만 남긴다.
    const NEG_OK = label === '국가'
      ? null
      : new Set(['CASH', 'DERIVATIVES', 'OTHERS', 'UNCLASSIFIED', 'MISC']);
    const negBad = NEG_OK
      ? Object.entries(obj).filter(([k, v]) => Number(v) < 0 && !NEG_OK.has(k) && Number(v) < -2)
      : [];
    const negInfo = !NEG_OK && Object.entries(obj).some(([, v]) => Number(v) < -1);
    if (negInfo) flag('info', '국가비중-음수', e, JSON.stringify(obj).slice(0, 120));
    if (vals.some((v) => !Number.isFinite(v))) flag('error', `${label}비중-비수치`, e, JSON.stringify(obj).slice(0, 120));
    else if (negBad.length) flag('error', `${label}비중-음수`, e, negBad.map(([k, v]) => `${k}=${v}`).join(' '));
    else if (sum > 101 || (sum > 0 && sum < 90)) flag('info', `${label}비중-합이상`, e, `합 ${sum.toFixed(2)}%`, { sum: +sum.toFixed(2) });
  }

  // ── 6. 설정액·순자산·시가총액 ───────────────────────────────────────────
  const aum = Number(e.aum), mcap = Number(e.marketCap);
  if (Number.isFinite(aum)) {
    if (aum <= 0) flag('error', '설정액-영이하', e, `aum=${aum}`);
    // 1조 이상은 있지만 100조는 없다. 단위(원/억원)가 섞이면 여기서 걸린다.
    else if (aum > 1e14) flag('error', '설정액-단위의심', e, `aum=${aum} (100조 초과)`, { aum });
    else if (aum < 1e8) flag('warn', '설정액-과소', e, `aum=${aum} (1억 미만)`, { aum });
  } else flag('info', '설정액-없음', e, 'aum 없음');
  if (Number.isFinite(aum) && Number.isFinite(mcap) && aum > 0 && mcap > 0) {
    const r = mcap / aum;
    // 순자산과 시가총액은 괴리율만큼만 차이 나야 한다. 2배 넘게 벌어지면
    // 한쪽이 다른 단위이거나 다른 종목의 값이다.
    // 거래가 멈춘 종목은 마지막 체결가로 시총이 잡혀 순자산과 벌어진다.
    // 이미 표를 붙였으면 아는 상태이므로 오류가 아니다.
    if (r > 2 || r < 0.5) {
      flag(e.suspended ? 'info' : 'error', '시총-설정액-괴리', e, `시총 ${mcap} / 설정액 ${aum} = ${r.toFixed(2)}배`,
           { marketCap: mcap, aum, ratio: +r.toFixed(2) });
    }
  }

  // ── 7. 자금 유입 ────────────────────────────────────────────────────────
  // 유입액은 누적이므로 순자산을 넘을 수 있다(들어왔다 나가면). 한도는
  // 기간마다 다르다 — 왜 그런지는 flowCeiling 의 주석에 적어 두었다.
  if (e.flow && Number.isFinite(aum) && aum > 0) {
    for (const [k, v] of Object.entries(e.flow)) {
      if (v == null) continue;
      if (!Number.isFinite(v)) { flag('error', '유입-비수치', e, `flow.${k}=${v}`); continue; }
      const cap = flowCeiling(k);
      // 유출은 **빠져나가기 전** 자산에 대어 본다(지금 설정액 + 나간 돈).
      // 만기형 채권 ETF 는 만기에 거의 전부를 돌려주므로 남은 설정액에 대면
      // 몇십 배가 된다 — 0123S0 HANARO 26-12 은행채액티브가 2026-12-10 에
      // 616억을 내주고 15억이 남아 "40배" 로 막혔다. 이 분모로는 유출이 한도
      // (20배 이상)를 넘을 수 없으므로, 사실상 이 규칙은 유입만 본다.
      // 유출 쪽 단위 오류는 '시총-설정액-괴리'·'유입-기간역전' 이 잡는다.
      const base = v < 0 ? aum + Math.abs(v) : aum;
      if (Math.abs(v) > base * cap) {
        flag('error', '유입-과대', e,
             `flow.${k}=${v} 가 설정액 ${base} 의 ${(Math.abs(v) / base).toFixed(0)}배 (${k} 한도 ${cap}배)`,
             { period: k, flow: v, aum, cap });
      }
    }
    // 기간이 길수록 |누적| 이 항상 커지진 않지만, 1일 유입이 1년 유입보다
    // 자릿수로 크면 파싱이 어긋난 것이다.
    const d1 = Math.abs(Number(e.flow.d1) || 0), y1 = Math.abs(Number(e.flow.y1) || 0);
    if (y1 > 0 && d1 > y1 * 10) flag('warn', '유입-기간역전', e, `1일 ${e.flow.d1} vs 1년 ${e.flow.y1}`);
  }

  // ── 8. 총보수·괴리율·추적오차·분배율 ────────────────────────────────────
  const ter = Number(e.ter);
  if (Number.isFinite(ter)) {
    // 국내 ETF 총보수는 0.01%~1.5% 안에 있다. 소수/퍼센트 혼동은 여기서 걸린다.
    if (ter < 0) flag('error', '총보수-음수', e, `ter=${ter}`);
    else if (ter > 3) flag('error', '총보수-과다', e, `ter=${ter}% (3% 초과)`, { ter });
    // 보수가 정말 0 인 ETF 는 없다. 야후가 일본·홍콩 상장에 0 을 준다.
    // 화면은 이걸 "총보수 0.000%" 로 찍는다 — 모르는 것을 안다고 말하는 셈이다.
    else if (ter === 0) flag('error', '총보수-영', e, 'ter=0 → 화면에 "0.000%" 로 찍힌다. 빈칸이어야 한다');
  } else flag('info', '총보수-없음', e, 'ter 없음');
  if (Number.isFinite(Number(e.premium)) && Math.abs(e.premium) > 10) {
    flag('warn', '괴리율-과다', e, `premium=${e.premium}%`, { premium: e.premium });
  }
  // 액티브·레버리지는 지수를 그대로 따라가지 않으므로 추적오차가 크다.
  // 20% 잣대는 그 종목들만 62건 잡아 냈다 — 규칙이 틀린 것이었다.
  const gearedOrActive = (e.flags || []).some((f) => f === 'active' || f === 'leverage' || f === 'inverse');
  if (Number.isFinite(Number(e.trackingError))) {
    if (e.trackingError < 0) flag('error', '추적오차-음수', e, `trackingError=${e.trackingError}%`);
    else if (e.trackingError > (gearedOrActive ? 50 : 20)) {
      flag('warn', '추적오차-범위밖', e, `trackingError=${e.trackingError}%`);
    }
  }
  if (dy != null && (dy < 0 || dy > 60)) flag('error', '분배율-범위밖', e, `dividendYield=${dy}%`, { dividendYield: dy });

  // ── 8-2. 거래가 멈춘 종목 ────────────────────────────────────────────────
  // ACE 러시아MSCI(합성) 은 가격 8,535 원에 기준가 48.38 원, 거래량 0 이다.
  // 제재로 평가가 동결된 뒤 마지막 체결가만 남은 것이다. 괴리율 17,541% 는
  // 계산이 틀린 게 아니라 그 상태를 그대로 비춘 것이다. 이런 종목을 순위와
  // 유형평균에 섞으면 멀쩡한 종목의 등수까지 흔든다.
  // 빌드가 이미 suspended 표를 붙였으면 알고 있다는 뜻이므로 참고로만 남긴다.
  // 모르고 지나간 것만 오류다.
  if (Math.abs(Number(e.premium) || 0) > 50 || (Number(e.volume) === 0 && Number(e.aum) > 0 && Math.abs(Number(e.premium) || 0) > 10)) {
    flag(e.suspended ? 'info' : 'error', '거래정지-의심', e,
         `괴리율 ${e.premium}% · 거래량 ${e.volume} · 현재가 ${e.price} vs 기준가 ${e.nav}`,
         { premium: e.premium, volume: e.volume, price: e.price, nav: e.nav });
  }

  // ── 8-0. 분배금을 못 찾은 총수익률 ─────────────────────────────────────
  // 총수익률은 야후 분배 이벤트로 만든다. 이벤트가 하나도 없으면 지수가
  // 시장가와 똑같아지고, 그 종목만 **분배금만큼 낮은 값**이 화면에 나간다.
  // 값이 깨진 게 아니라 조용히 낮은 것이라 다른 규칙에 걸리지 않는다.
  //
  // 가려내는 잣대는 공시 분배율이다. 분배율이 0 에 가까우면 tr 과 price 가
  // 같은 게 맞다(국내 122종목이 그렇고 대부분 정상이다). 분배율이 뚜렷한데
  // 내포분배율이 0 이면 그건 못 찾은 것이다 — 채권형에 몰려 있고, 네이버
  // 공표 총수익률보다 1.25~3.59%p 낮게 나왔다.
  if (Number.isFinite(e.dividendYield) && e.dividendYield >= 0.5
      && Number.isFinite(tr.Y1) && Number.isFinite(price.Y1)
      && Math.abs(tr.Y1 - price.Y1) < 0.005) {
    flag('warn', '분배금-못찾음', e,
         `분배율 ${e.dividendYield}% 인데 1년 총수익률(${tr.Y1}%)이 시장가(${price.Y1}%)와 같다` +
         ' — 원천에 분배 이력이 없어 그만큼 낮게 나온다',
         { dividendYield: e.dividendYield, tr: tr.Y1, price: price.Y1 });
  }

  // ── 8-1. 기준일 표기 ──────────────────────────────────────────────────
  // 화면에 그대로 찍히는 칸이다. 야후는 "2026-08-28", 네이버는 "2026.08.27"
  // 로 준다. 야후를 못 받은 종목이 네이버 날짜로 물러서면서 같은 칸에 두
  // 형식이 섞였다(5종목). 사람이 보면 오타로 읽고, 코드가 비교하면 같은 날도
  // 다르다고 판정한다.
  for (const [k, v] of [['retAsOf', e.retAsOf], ['navAsOf', e.navAsOf]]) {
    if (v != null && !/^\d{4}-\d{2}-\d{2}$/.test(String(v))) {
      flag('error', '기준일-형식', e, `${k}=${JSON.stringify(v)} — YYYY-MM-DD 여야 한다`);
    }
  }
  // 기간 수익률에 기준일이 붙어 있어야 다른 화면과 견줄 수 있다.
  // 2026-07-28 처럼 시장이 하루에 -10.84% 움직인 날이 기준봉에 걸리면
  // 하루 차이로 값이 크게 갈리는데, 날짜가 없으면 그걸 설명할 방법이 없다.
  if (e.ret?.tr && !e.ret?.baseDays) {
    flag('warn', '기준일-기간별없음', e, '총수익률은 있는데 기간별 기준일이 없다');
  }

  // ── 8-2. 설정액이 무엇을 센 값인지 ─────────────────────────────────────
  // 야후 totalAssets 는 **펀드 전체**를 센다. 뱅가드 ETF 는 인덱스펀드의 한
  // 클래스라 뮤추얼펀드 클래스까지 합친 값이 온다 — VTI 와 VTSAX 가 똑같이
  // $2,290.0B 였고 여덟 쌍 모두 그랬다. 국내는 그 ETF 하나의 순자산총액이다.
  // 잣대를 적어 두지 않으면 화면이 둘을 한 줄로 세워 뱅가드만 서너 배 크게
  // 나온다. 실제로 설정액 상위 열다섯 중 아홉이 그랬다.
  if (e.aum != null && !e.aumScope) {
    flag('error', '설정액-잣대없음', e,
         `aum=${e.aum} 인데 aumScope 가 비어 있다 — 무엇을 센 값인지 알 수 없다`);
  }
  if (e.aumScope && !['etf', 'fund', 'unknown'].includes(e.aumScope)) {
    flag('error', '설정액-잣대이상', e, `aumScope=${e.aumScope}`);
  }
  if (e.market === 'KR' && e.aumScope && e.aumScope !== 'etf') {
    flag('error', '설정액-국내잣대틀림', e,
         `국내는 네이버 totalNav(그 ETF 하나)라 언제나 'etf' 여야 한다: ${e.aumScope}`);
  }

  // ── 9. 현재가와 등락률의 앞뒤 ───────────────────────────────────────────
  const px = Number(e.price), chg = Number(e.change), rate = Number(e.changeRate);
  if (Number.isFinite(px) && px <= 0) flag('error', '현재가-영이하', e, `price=${px}`);
  if (Number.isFinite(px) && Number.isFinite(chg) && Number.isFinite(rate) && px - chg > 0) {
    const recomputed = (chg / (px - chg)) * 100;
    if (Math.abs(recomputed - rate) > 0.15) {
      flag('warn', '등락률-불일치', e, `저장 ${rate}% vs 재계산 ${recomputed.toFixed(2)}%`,
           { stored: rate, recomputed: +recomputed.toFixed(2) });
    }
  }
  // 화면의 1일 수익률은 등락률과 같아야 한다.
  if (Number.isFinite(rate) && Number.isFinite(price.D1) && Math.abs(rate - price.D1) > 0.15) {
    flag('warn', 'D1-등락률-불일치', e, `등락률 ${rate}% vs price.D1 ${price.D1}%`,
         { changeRate: rate, d1: price.D1 });
  }
}

// ── 10. 한 종목이 무리 전체의 평균을 흔드는가 ─────────────────────────────
// 화면의 "유형 평균 대비" 는 같은 유형 종목들의 평균을 뺀 값이다. 그런데
// 값 하나가 깨지면 그 한 종목이 무리 전체의 파생 칸을 오염시킨다.
//
// 실제로 그랬다. HANARO Fn전기&수소차의 1년 총수익률 3,582% 가 국내 주식형
// 479종목의 평균을 이렇게 밀어 올렸다.
//
//   6개월   +0.88%  ->  실제 -3.59%   (4.47%p · 부호가 뒤집힌다)
//   연초이후 +43.96% ->  실제 +36.91%  (7.06%p)
//   1년     +90.80% ->  실제 +81.59%  (9.21%p)
//
// TIGER 반도체의 "유형 평균 대비 +147.36%p" 도 그만큼 틀려 있었다. 한 종목의
// 값을 고치는 것과 별개로, **한 종목이 무리를 흔들 수 있다는 사실 자체**를
// 잡아야 한다. 앞으로 다른 값이 깨져도 여기서 먼저 걸린다.
//
// 재는 법은 간단하다. 그 종목을 뺐을 때 평균이 얼마나 움직이는가 —
//   변화량 = (평균 - 그 종목 값) / (n - 1)
const cohorts = {};
for (const e of ETFS) {
  if (e.suspended) continue;                      // 이미 무리에서 빼는 종목
  // 화면과 같은 기준으로 묶는다. 배율 상품은 1배와 다른 유형이다 —
  // 2배가 1배 무리의 평균에 섞이면 그 평균은 어느 쪽의 평균도 아니다.
  const geared3 = (e.flags || []).some((f) => f === 'leverage' || f === 'inverse');
  const key = `${e.market}|${e.assetClass || '?'}|${e.region || '?'}|${geared3 ? 'x' : '1'}`;
  (cohorts[key] ??= []).push(e);
}
for (const [key, members] of Object.entries(cohorts)) {
  if (members.length < 20) continue;              // 작은 무리는 원래 한둘에 휘둘린다
  for (const period of Object.keys(YEARS)) {
    const vals = [];
    for (const e of members) {
      const v = e.ret?.tr?.[period];
      if (Number.isFinite(v)) vals.push({ e, v });
    }
    if (vals.length < 20) continue;
    const mean = vals.reduce((s, x) => s + x.v, 0) / vals.length;
    for (const { e, v } of vals) {
      const shift = (mean - v) / (vals.length - 1);   // 이 종목을 빼면 평균이 이만큼 움직인다
      // 이 규칙의 목적을 좁힌다. "평균이 흔들린다" 자체는 오류가 아니다 —
      // 배율 상품처럼 정말로 크게 오른 종목이 있으면 평균은 원래 흔들리고,
      // 무리가 작을수록 더 그렇다. 처음에 1%p 절대값으로 걸었더니 34종목이
      // 잡혔는데 대부분이 진짜 값이었다.
      //
      // 잡아야 하는 것은 **깨진 값이 평균을 흔드는 경우**다. 그래서 다른
      // 규칙이 이미 오류로 잡은 종목일 때만 오류로 올린다. 그러면 이 규칙은
      // 검출이 아니라 **피해 규모**를 말한다 — 값 하나가 몇 종목의 화면을
      // 함께 틀리게 했는지.
      if (Math.abs(shift) > 1) {
        const alreadyBroken = findings.some((f) => f.sev === 'error' && f.id === e.id
          && /^tr-|^수익률-/.test(f.rule));
        flag(alreadyBroken && Math.abs(shift) > 1 ? 'error' : 'warn', '유형평균-한종목이흔듦', e,
             `${key} ${period}: 이 종목(${v}%)을 빼면 ${members.length}종목 평균이 ` +
             `${mean.toFixed(2)}% → ${(mean + shift).toFixed(2)}% 로 ${shift > 0 ? '+' : ''}${shift.toFixed(2)}%p 움직인다`,
             { period, cohort: key, cohortN: vals.length, value: v,
               cohortMean: +mean.toFixed(2), shiftPp: +shift.toFixed(2) });
      }
    }
  }
}

// ── 자료가 낡았는가 ───────────────────────────────────────────────────────
// 여기까지의 규칙은 전부 **파일 안에서** 앞뒤가 맞는지만 본다. 그래서 한 달
// 묵은 자료도 전부 통과한다 — 수집이 조용히 멈춰도 감사는 초록이다.
// 그것이 이 감사의 가장 큰 구멍이므로 마지막에 날짜를 본다.
//
// 국내장 마감은 15:30 KST 다. 그 전에 돌면 최신 종가는 직전 영업일 것이므로,
// "오늘 날짜"가 아니라 **직전 영업일**과 견준다. 주말·공휴일도 같은 이유로
// 뒤로 물러난다. 사흘을 넘게 벌어지면 수집이 멈춘 것으로 본다.
{
  const nowKst = new Date(Date.now() + 9 * 3600e3);
  const dayMs = 864e5;
  let probe = new Date(nowKst);
  // 오늘 15:30 KST 이전이면 오늘 종가는 아직 없다.
  if (probe.getUTCHours() < 15 || (probe.getUTCHours() === 15 && probe.getUTCMinutes() < 30)) {
    probe = new Date(probe.getTime() - dayMs);
  }
  while (probe.getUTCDay() === 0 || probe.getUTCDay() === 6) probe = new Date(probe.getTime() - dayMs);
  const expected = probe.toISOString().slice(0, 10);

  const days = ETFS.map((e) => e.retAsOf).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d))).sort();
  const newest = days[days.length - 1] ?? null;
  const lagDays = newest ? Math.round((Date.parse(expected) - Date.parse(newest)) / dayMs) : null;
  const stale = { expected, newest, lagDays };
  console.log(`\n=== 자료 신선도 ===\n  직전 영업일 ${expected} · 자료 최신 기준일 ${newest ?? '없음'}` +
              ` · 차이 ${lagDays ?? '—'}일`);
  if (newest == null) {
    findings.push({ sev: 'error', rule: '자료-기준일없음', id: '-', code: '-', market: '-',
                    name: '(전체)', detail: '수익률 기준일을 가진 종목이 하나도 없다' });
  } else if (lagDays > 3) {
    findings.push({ sev: 'error', rule: '자료-낡음', id: '-', code: '-', market: '-', name: '(전체)',
                    detail: `최신 기준일 ${newest} 가 직전 영업일 ${expected} 보다 ${lagDays}일 뒤졌다 — 수집이 멈췄을 수 있다` });
  } else if (lagDays > 0) {
    findings.push({ sev: 'info', rule: '자료-하루뒤', id: '-', code: '-', market: '-', name: '(전체)',
                    detail: `최신 기준일 ${newest} · 직전 영업일 ${expected} (차이 ${lagDays}일)` });
  }
  // 대다수가 최신인지도 본다. 일부만 갱신되면 화면에서 서로 다른 날을 견주게 된다.
  //
  // 시장마다 쉬는 날이 다르다. 12/25 는 한국·미국·홍콩이 쉬고 일본·중국은
  // 열었다 — 전체 최신일(12/25)로만 세면 한국 1,197종목이 모두 '뒤진' 것이 되어
  // 멀쩡한 수집이 막혔다. 그래서 그 시장의 최신일이 전체 최신일보다 4일 안쪽
  // 으로만 뒤졌으면(휴장) 그 시장의 최신일에 있는 종목도 최신으로 센다.
  const marketNewest = {};
  for (const e of ETFS) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(e.retAsOf))) continue;
    if (!marketNewest[e.market] || e.retAsOf > marketNewest[e.market]) marketNewest[e.market] = e.retAsOf;
  }
  const holidayOk = (m) => marketNewest[m] && newest
    && (Date.parse(newest) - Date.parse(marketNewest[m])) / dayMs <= 4;
  const atNewest = ETFS.filter((e) => e.retAsOf === newest
    || (holidayOk(e.market) && e.retAsOf === marketNewest[e.market])).length;
  const ratio = ETFS.length ? atNewest / ETFS.length : 0;
  if (newest && ratio < 0.8) {
    findings.push({ sev: 'error', rule: '자료-기준일제각각', id: '-', code: '-', market: '-', name: '(전체)',
                    detail: `최신 기준일(${newest}, 휴장 시장은 그 시장 최신일) 종목이 ${atNewest}/${ETFS.length} (${(ratio * 100).toFixed(0)}%) 뿐이다` });
  }
  // 시장 안에서도 본다. 12/21 수집은 미국 121종목 중 106종목이 12/01 에 멈춘 채
  // 전체 비율(92%)만 넘어 저장됐다. 10종목 이상인 시장은 그 시장 최신일에
  // 80% 이상이 있어야 한다.
  for (const [m, d] of Object.entries(marketNewest)) {
    const all = ETFS.filter((e) => e.market === m);
    if (all.length < 10) continue;
    const at = all.filter((e) => e.retAsOf === d).length;
    if (at / all.length < 0.8) {
      findings.push({ sev: 'error', rule: '자료-기준일제각각', id: '-', code: '-', market: m, name: `(${m} 전체)`,
                      detail: `${m} 최신 기준일(${d}) 종목이 ${at}/${all.length} (${(at / all.length * 100).toFixed(0)}%) 뿐이다` });
    }
  }

  // ── 아직 안 끝난 세션의 값이 섞였나 ──────────────────────────────────────
  // 야후는 장중에도 오늘 날짜 봉을 준다. 그 값은 종가가 아니다. 게다가 오늘
  // 아직 체결이 없는 종목은 지난 영업일 종가로 남으므로, 한 표 안에 장중과
  // 종가가 함께 놓인다 — 순위와 유형평균이 그 위에서 계산되니 비교가 성립하지
  // 않는다. 실제로 9/7 오전 수집에서 국내 1,116종목이 장중, 51종목이 금요일
  // 종가였다.
  //
  // "직전 영업일" 보다 **앞선** 기준일이 있으면 그것이 장중 값이다.
  const ahead = ETFS.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(String(e.retAsOf))
                                && e.retAsOf > expected);
  if (ahead.length) {
    findings.push({ sev: 'error', rule: '자료-장중값섞임', id: '-', code: '-', market: '-', name: '(전체)',
                    detail: `직전 영업일(${expected}) 보다 앞선 기준일을 가진 종목 ${ahead.length}개 ` +
                            `— 아직 안 끝난 세션의 값이다 (예: ${ahead.slice(0, 3).map((e) => e.code + ' ' + e.retAsOf).join(', ')})` });
  }
  // ── 시장마다 따로 본다 ───────────────────────────────────────────────────
  // 위의 두 잣대는 **전체**를 본다. 그래서 국내가 86%를 차지하는 이 표에서는
  // 해외가 통째로 뒤져도 초록으로 지나간다. 실제로 그랬다 — 2026-09-09
  // 09:12(KST) 수집분에서 국내·일본은 09-08 인데 미국 120종목은 09-04,
  // 홍콩·중국 40종목은 09-07 이었고, 감사는 오류 0 이었다.
  //
  // 랭킹 화면은 국내와 해외를 한 줄에 세운다. 기준일이 다른 값을 나란히
  // 놓으면 비교 자체가 성립하지 않으므로, 시장별로 갈라 적어 둔다.
  //
  // 다만 하루 차이는 정상이다. 미국장은 국내장보다 늦게 닫으므로, 16:30 KST
  // 에 받으면 국내는 오늘·미국은 어제가 맞다. 그래서 사흘(주말 한 번)을
  // 넘게 벌어질 때만 경고한다 — 위의 '자료-낡음' 과 같은 잣대다.
  // 가장 새 날짜가 아니라 **주된 날짜**로 잰다. 한 종목만 새 날짜를 갖고
  // 나머지가 하루 뒤진 경우(오늘 상하이 16종목 중 1종목만 09-08)를 "최신" 으로
  // 셈하면 시장 전체가 뒤진 것이 그 한 종목 뒤에 숨는다.
  const perMarket = [];
  for (const m of [...new Set(ETFS.map((e) => e.market))].sort()) {
    const rows = ETFS.filter((e) => e.market === m);
    const ds = rows.map((e) => e.retAsOf).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d)));
    const tally = {};
    for (const d of ds) tally[d] = (tally[d] || 0) + 1;
    const main = Object.entries(tally).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : -1))[0] || null;
    const mMain = main ? main[0] : null;
    const mNewest = ds.length ? ds.slice().sort()[ds.length - 1] : null;
    const gap = mMain && newest ? Math.round((Date.parse(newest) - Date.parse(mMain)) / dayMs) : null;
    // 뒤진 까닭이 "원천이 봉을 아직 안 채웠다" 인지 함께 적는다.
    const pending = rows.filter((e) => e.pendingBar && e.retAsOf && e.pendingBar > e.retAsOf).length;
    perMarket.push({ market: m, count: rows.length, main: mMain, atMain: main ? main[1] : 0,
                     newest: mNewest, gapDays: gap, pending });
    if (mMain && gap > 3) {
      findings.push({ sev: 'warn', rule: '시장별-기준일뒤짐', id: '-', code: '-', market: m,
                      name: '(시장 전체)',
                      detail: `${m} 의 주된 기준일 ${mMain} 이 전체 최신 ${newest} 보다 ${gap}일 이르다 ` +
                              `(${main[1]}/${rows.length}종목) — 이 시장의 값은 다른 시장과 같은 날이 아니다` +
                              (pending ? `. ${pending}종목은 원천이 다음 봉을 만들어 두고 종가를 아직 안 채웠다` : '') });
    }
  }
  console.log('  시장별: ' + perMarket.map((p) =>
    `${p.market} ${p.main ?? '없음'}(${p.atMain}/${p.count})`).join(' · '));
  globalThis.__perMarket = perMarket;

  globalThis.__staleness = stale;
}

// ── 집계 ──────────────────────────────────────────────────────────────────
// 규칙**과 심각도**로 묶는다. 규칙만으로 묶으면 같은 규칙의 오류와 경고가
// 한 줄에 합쳐지고 심각도는 첫 건 것이 찍힌다 — 61건이 전부 오류인 줄 알았는데
// 실은 오류 6건 + 경고 55건이었다. 집계가 거짓말을 하면 감사가 뜻이 없다.
const byRule = {};
for (const f of findings) {
  const gk = `${f.rule}|${f.sev}`;
  byRule[gk] ??= { rule: f.rule, sev: f.sev, count: 0, etfs: new Set(), examples: [] };
  const b = byRule[gk];
  b.count += 1; b.etfs.add(f.id);
  if (b.examples.length < 5) b.examples.push(f);
}
const rules = Object.values(byRule)
  .map((b) => ({ ...b, etfCount: b.etfs.size, etfs: undefined }))
  .sort((a, b) => (a.sev === b.sev ? b.count - a.count : (a.sev === 'error' ? -1 : b.sev === 'error' ? 1 : a.sev === 'warn' ? -1 : 1)));


const errorIds = new Set(findings.filter((f) => f.sev === 'error').map((f) => f.id));
const counts = { error: 0, warn: 0, info: 0 };
for (const f of findings) counts[f.sev] += 1;

console.log('=== 규칙별 ===');
const pad = (s, n) => String(s).padEnd(n, ' ');
for (const r of rules) {
  console.log(`  ${pad(r.sev, 6)} ${pad(r.rule, 24)} ${String(r.count).padStart(6)}건  ${String(r.etfCount).padStart(5)}종목`);
}
console.log(`\n오류 ${counts.error} · 경고 ${counts.warn} · 참고 ${counts.info}`);
console.log(`오류가 하나라도 있는 종목: ${errorIds.size} / ${ETFS.length}`);

console.log('\n=== 오류 상위 20건 ===');
for (const f of findings.filter((x) => x.sev === 'error').slice(0, 20)) {
  console.log(`  [${f.rule}] ${f.code} ${f.name} — ${f.detail}`);
}

await mkdir('tools/discovery', { recursive: true });
await writeFile(OUT_JSON, JSON.stringify({
  at: new Date().toISOString(), dataUpdatedAt: DATA.updatedAt,
  total: ETFS.length, counts, errorEtfCount: errorIds.size, rules, findings,
}, null, 2));

const md = ['# ETF 자료 전수 감사', '', `감사 시각: ${new Date().toISOString()}`,
  `자료 기준: ${DATA.updatedAt}`, `대상: ${ETFS.length} 종목`, '',
  `**오류 ${counts.error}건 · 경고 ${counts.warn}건 · 참고 ${counts.info}건**`,
  `**오류가 있는 종목 ${errorIds.size} / ${ETFS.length}**`, '',
  '이 감사는 바깥 자료에 붙지 않는다. `data/etf.js` 안에서 서로 어긋나는 것만',
  '잡는다 — 안에서 앞뒤가 안 맞는 숫자는 바깥을 볼 것도 없이 틀린 것이다.', '',
  '## 규칙별', '', '| 심각도 | 규칙 | 건수 | 종목수 |', '|---|---|---:|---:|'];
for (const r of rules) md.push(`| ${r.sev} | ${r.rule} | ${r.count} | ${r.etfCount} |`);

// 시장별 기준일. 전체 잣대는 국내가 86%라 해외가 통째로 뒤져도 안 보인다.
if (globalThis.__perMarket) {
  md.push('', '## 시장별 기준일', '',
    `직전 영업일 ${globalThis.__staleness?.expected ?? '—'} · 전체 최신 ${globalThis.__staleness?.newest ?? '—'}`, '',
    '| 시장 | 종목 | 주된 기준일 | 그 날짜인 종목 | 가장 새 기준일 | 전체 최신과의 차이 | 원천이 안 채운 봉 |',
    '|---|---:|---|---:|---|---:|---:|');
  for (const p of globalThis.__perMarket) {
    md.push(`| ${p.market} | ${p.count} | ${p.main ?? '없음'} | ${p.atMain} | ${p.newest ?? '없음'} | ` +
            `${p.gapDays == null ? '—' : (p.gapDays === 0 ? '같음' : p.gapDays + '일 이름')} | ` +
            `${p.pending ? p.pending + '종목' : '—'} |`);
  }
  md.push('', '원천이 다음 날짜의 봉을 만들어 두고 종가를 아직 안 채운 종목 수다. ' +
              '그만큼은 "자료가 낡은 것" 이 아니라 **원천이 아직 확정하지 않은 것**이다.');
}

/* 기간별 채움률.
 *
 * 화면은 1일부터 10년까지 열 기간을 고르게 해 놓는다. 그런데 **5년·10년이
 * 한 종목도 없는 채로 오래 있었다.** 야후에서 5년치만 받아 와 5년 구간의
 * 기준봉이 없었고(구간 시작일 이전의 봉이 필요하다), 10년은 계산기에 아예
 * 없었다. 종목별 규칙은 이것을 못 잡는다 — 한 종목의 문제가 아니라 기간
 * 전체가 비어 있는 것이라서, 전 종목이 똑같이 비면 아무 규칙도 울지 않는다.
 * 그래서 기간을 가로로 세어 표로 남긴다. */
{
  const PER = ['D1', 'W1', 'M1', 'M3', 'M6', 'YTD', 'Y1', 'Y3', 'Y5', 'Y10'];
  const cov = PER.map((p) => ({
    p,
    tr: ETFS.filter((e) => e.ret?.tr?.[p] != null).length,
    price: ETFS.filter((e) => e.ret?.price?.[p] != null).length,
    nav: ETFS.filter((e) => e.ret?.nav?.[p] != null).length,
  }));
  console.log('\n=== 기간별 채움 (tr / price / nav) ===');
  for (const c of cov) {
    console.log(`  ${c.p.padEnd(4)} tr ${String(c.tr).padStart(5)} · ` +
                `price ${String(c.price).padStart(5)} · nav ${String(c.nav).padStart(5)}` +
                (c.tr === 0 ? '   ← 총수익률이 한 종목도 없다' : ''));
  }
  md.push('', '## 기간별 채움', '',
    '화면이 고르게 해 둔 기간마다 값이 실제로 몇 종목에 있는지. 종목별 규칙은',
    '전 종목이 똑같이 비는 경우를 못 잡으므로 여기서 가로로 센다.', '',
    '| 기간 | 총수익률 | 시장가 | 기준가 |', '|---|---:|---:|---:|');
  for (const c of cov) md.push(`| ${c.p} | ${c.tr} | ${c.price} | ${c.nav} |`);
  const empty = cov.filter((c) => c.tr === 0).map((c) => c.p);
  if (empty.length) {
    md.push('', `**${empty.join(' · ')} 은 총수익률이 한 종목도 없다.** 화면에서 그 기간을 ` +
                '고를 수 있는데 표는 통째로 빈다 — 원천에서 받는 이력이 짧거나 계산기가 ' +
                '그 기간을 만들지 않는 것이다.');
  }
}

md.push('', '## 오류 상세', '', '| 종목 | 규칙 | 내용 |', '|---|---|---|');
for (const f of findings.filter((x) => x.sev === 'error').slice(0, 300)) {
  md.push(`| ${f.code} ${f.name} | ${f.rule} | ${f.detail.replace(/\|/g, '\\|')} |`);
}
await writeFile(OUT_MD, md.join('\n'));
console.log(`\n[audit] ${OUT_MD} · ${OUT_JSON} 기록`);
process.exit(counts.error ? 1 : 0);
