# -*- coding: utf-8 -*-
"""판 안 중복과 지난 판 반복을 잰다.

  python3 dupcheck.py <오늘.html> [어제.html]

「너무 반복된다」는 말을 세는 수로 바꾼다. 문장 단위로 잘라
① 오늘 판 안에서 그대로 겹치는 문장,
② 어제 판과 글자까지 같은 문장,
③ 절을 넘나들며 되풀이되는 사실(수치·고유명사),
④ 절을 넘나드는 서술 겹침(글자 4-그램 35% 이상인 문장 짝)
을 각각 센다.
"""
import io, re, sys, html
from collections import Counter, defaultdict

SEC = re.compile(r'<section[^>]*\bid="([a-z0-9_-]+)"', re.I)


def sections(path):
    raw = io.open(path, encoding="utf-8").read()
    raw = re.sub(r"(?is)<(script|style|nav)\b.*?</\1>", " ", raw)
    out, cur, buf = [], "머리", []
    for part in re.split(r"(<section[^>]*>)", raw):
        m = SEC.match(part or "")
        if m:
            out.append((cur, "".join(buf)))
            cur, buf = m.group(1), []
        else:
            buf.append(part)
    out.append((cur, "".join(buf)))
    return [(k, text(v)) for k, v in out]


def text(frag):
    t = re.sub(r"(?s)<[^>]+>", " ", frag)
    t = html.unescape(t)
    return re.sub(r"[ \t ]+", " ", t)


def sents(t):
    out = []
    for s in re.split(r"(?<=[다요])\.\s+|\n+", t):
        s = s.strip(" ·—–-")
        if len(s) >= 25:
            out.append(re.sub(r"\s+", " ", s))
    return out


today = sys.argv[1]
secs = sections(today)
all_s = [(k, s) for k, t in secs for s in sents(t)]
c = Counter(s for _, s in all_s)
dups = [(s, n) for s, n in c.items() if n > 1]

print("== 판 안 중복 — 그대로 겹치는 문장")
print("   문장 %d개 · 중복 %d종 (겹친 자리 %d)"
      % (len(all_s), len(dups), sum(n for _, n in dups)))
where = defaultdict(list)
for k, s in all_s:
    where[s].append(k)
for s, n in sorted(dups, key=lambda x: -x[1])[:12]:
    print("   %dx [%s] %s" % (n, "·".join(dict.fromkeys(where[s]))[:40], s[:88]))

if len(sys.argv) > 2:
    y = set(s for _, t in sections(sys.argv[2]) for s in sents(t))
    mine = set(s for _, s in all_s)
    same = mine & y
    print()
    print("== 지난 판 반복 — 글자까지 같은 문장")
    print("   오늘 %d종 중 %d종 (%.0f%%) 이 어제와 같습니다"
          % (len(mine), len(same), 100.0 * len(same) / max(1, len(mine))))
    bysec = defaultdict(int)
    tot = defaultdict(int)
    for k, s in all_s:
        tot[k] += 1
        if s in same:
            bysec[k] += 1
    for k in sorted(tot, key=lambda k: -bysec[k])[:14]:
        print("   %-14s %3d/%-3d  %3.0f%%" % (k, bysec[k], tot[k],
                                              100.0 * bysec[k] / max(1, tot[k])))

print()
print("== 절을 넘나드는 사실 되풀이")
FACT = [("엔비디아", r"엔비디아"), ("금통위", r"금통위"), ("워시", r"워시"),
        ("잭슨홀", r"잭슨홀"), ("PCE", r"PCE"), ("상승 647", r"상승\s*647"),
        ("회전율 0.56", r"0\.56%"), ("7000선", r"7000선|7,000선")]
for nm, pat in FACT:
    hit = sorted({k for k, t in secs if re.search(pat, t)})
    if len(hit) > 1:
        print("   %-10s %2d개 절 — %s" % (nm, len(hit), " ".join(hit)))

# ④ 절을 넘나드는 **서술 겹침** — 글자까지 같지는 않아도 같은 사실을 다른 절이 거의
# 같은 말로 다시 하는 자리(2026-12-19 「중복 줄이기」). 글자 4-그램이 짧은 쪽의
# 35% 이상 겹치는 문장 짝을 센다. 표 머리처럼 짧은 줄은 sents() 가 이미 거른다.
# 고객 응대가 심층·오늘의 핵심을 되풀이하던 것이 주로 여기서 잡힌다 — 응대는
# 「(심층 ②)」처럼 가리키고 판단·신호·「지금은」에 글을 쓰십시오(지침 §7).
print()
print("== 절을 넘나드는 서술 겹침 (글자 4-그램 35% 이상 — 같은 사실을 두 절이 다시 말함)")


def grams(s):
    # 한국어는 조사가 붙어 단어 n-그램이 잘 안 겹친다 — 빈칸을 뺀 글자 4-그램으로 잰다.
    t = re.sub(r"\s+", "", s)
    return {t[i:i + 4] for i in range(len(t) - 3)}


SKIP = {"머리"}
def is_prose(s):
    # 표 머리(「종목 Name … 검증 Verified」)와 영어 문장은 뺀다 — 한글이 글자의 70% 넘는 줄만.
    ko = len(re.findall(r"[가-힣]", s))
    la = len(re.findall(r"[A-Za-z]", s))
    return ko >= 25 and ko >= 0.7 * (ko + la) and "Verified" not in s


prose = [(k, s, grams(s)) for k, s in all_s
         if k not in SKIP and len(s) >= 40 and is_prose(s)
         and not re.search(r"생성형 AI|generative AI", s)]
pairs = []
for i in range(len(prose)):
    ki, si, gi = prose[i]
    if len(gi) < 20:
        continue
    for j in range(i + 1, len(prose)):
        kj, sj, gj = prose[j]
        if kj == ki or len(gj) < 20:
            continue
        ov = len(gi & gj) / min(len(gi), len(gj))
        if ov >= 0.35:
            pairs.append((ov, ki, kj, si))
print("   %d짝" % len(pairs))
for ov, a, b, s in sorted(pairs, reverse=True)[:12]:
    print("   %.2f [%s·%s] %s" % (ov, a, b, s[:80]))
