// 예상문항 — 위상수학 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['위상수학'] || {};
window.YQ = window.YQ || {};
window.YQ['위상수학'] = [

// ═════════════ 폐포·내부·도집합 › 적공간·특수위상 ═════════════
{cat:'basic', sub:'prod', kind:'기입형', pts:2, cards:['toptable'],
 title:R`유한 위상공간에서 $\{b\}$의 폐포와 $\{b,c\}$의 내부`,
 problem:R`집합 $X=\{a,b,c\}$ 위의 위상 $\mathcal T=\{\varnothing,\{a\},\{a,b\},X\}$에 대하여, $\{b\}$의 폐포 $\overline{\{b\}}$와 $\{b,c\}$의 내부 $\mathrm{int}\{b,c\}$를 각각 구하시오. [2점]`,
 idea:R`닫힌집합: $X,\{b,c\},\{c\},\varnothing$. $\{b\}$를 포함하는 가장 작은 닫힌집합 $\{b,c\}$. $\{b,c\}$에 포함된 열린집합은 $\varnothing$뿐.`,
 flow:[{k:'calc',t:'닫힌집합 = 열린집합의 여집합',d:'X, {b,c}, {c}, ∅'},{k:'calc',t:'closure{b} = {b,c}',d:''},{k:'calc',t:'int{b,c} = ∅',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.mintop, C.intcl],
 methods:[
  {name:'정의', steps:[
   {t:'폐포', b:R`$\{b\}$를 포함하는 닫힌집합: $\{b,c\}$, $X$ → 교집합 $\{b,c\}$.`},
   {t:'내부', b:R`$\{b,c\}$의 부분집합 중 열린집합은 $\varnothing$뿐 → 내부 $\varnothing$.`, why:R`$\{b,c\}$는 닫힌집합이지만 열린집합을 하나도 품지 않아요. '닫힌집합인데 내부가 공집합'인 예예요.`}
  ]}
 ],
 answer:R`$\overline{\{b\}}=\{b,c\}$, $\mathrm{int}\{b,c\}=\varnothing$`,
 check:[R`$b$의 최소 근방 $\{a,b\}$가 $\{b,c\}$에 안 들어가요.`],
 traps:[R`$\{c\}$를 열린집합으로 착각하지 않기.`]},

{cat:'basic', sub:'prod', kind:'서술형', pts:4, cards:['toptable'],
 title:R`여유한위상 $\mathbb R$에서 $\mathbb N$의 폐포·내부, 하우스도르프·컴팩트 여부`,
 problem:R`$\mathbb{R}$에 여유한위상(cofinite topology, 열린집합은 $\varnothing$과 여집합이 유한인 집합)을 주자. 다음 물음에 답하시오. [4점]

(1) $\mathbb{N}$의 폐포와 내부를 구하시오.
(2) 이 공간이 하우스도르프 공간인지, 컴팩트 공간인지 각각 판정하시오.`,
 idea:R`닫힌집합은 유한집합 또는 $\mathbb R$ → 무한집합 $\mathbb N$의 폐포 $\mathbb R$. 공집합이 아닌 열린집합은 여집합이 유한 → $\mathbb N$에 못 들어감 → 내부 $\varnothing$. 두 열린집합은 늘 만남 → 하우스도르프 아님. 열린덮개의 한 원소가 유한 개만 빼고 다 덮음 → 컴팩트.`,
 flow:[{k:'calc',t:'닫힌집합: 유한집합, ℝ',d:''},{k:'calc',t:'closure ℕ = ℝ, int ℕ = ∅',d:''},{k:'calc',t:'U, V ≠ ∅ 열림 → U ∩ V ≠ ∅',d:'여집합 유한끼리'},{k:'calc',t:'U₀가 유한 개만 남김 → 유한부분덮개',d:''},{k:'goal',t:'T₂ 아님, 컴팩트',d:''}],
 concepts:[C.mintop, C.sepax],
 methods:[
  {name:'열린·닫힌집합의 모양', steps:[
   {t:'(1)', b:R`$\mathbb N$을 포함하는 닫힌집합은 무한이므로 $\mathbb R$뿐 → $\overline{\mathbb N}=\mathbb R$. 공집합이 아닌 열린집합 $U$는 $\mathbb R\setminus U$가 유한인데 $\mathbb R\setminus\mathbb N$은 무한 → $U\not\subseteq\mathbb N$ → $\mathrm{int}\,\mathbb N=\varnothing$.`},
   {t:'(2) 하우스도르프', b:R`공집합 아닌 열린집합 $U,V$에 대해 $U\cap V=\varnothing$이면 $\mathbb R=(\mathbb R\setminus U)\cup(\mathbb R\setminus V)$가 유한 → 모순. 그래서 서로 다른 두 점을 분리할 수 없음 → 하우스도르프 아님. (단, $T_1$은 됨)`},
   {t:'(2) 컴팩트', b:R`열린덮개 $\{U_\alpha\}$에서 공집합 아닌 $U_0$ 하나를 고르면 남는 점은 유한 개 $x_1,\dots,x_n$, 각각을 덮는 $U_i$를 더하면 유한부분덮개 → 컴팩트.`, why:R`여유한위상에서는 어떤 부분집합도 컴팩트예요.`}
  ]}
 ],
 answer:R`(1) $\overline{\mathbb N}=\mathbb R$, $\mathrm{int}\,\mathbb N=\varnothing$ (2) 하우스도르프 아님, 컴팩트`,
 half:[R`**닫힌집합 = 유한 또는 전체**로 (1).`, R`**두 열린집합이 반드시 만남**, **유한부분덮개 구성**.`],
 traps:[R`보통위상에서의 $\overline{\mathbb N}=\mathbb N$과 혼동하지 않기.`]},

// ═════════════ 폐포·내부·도집합 › 기저·상위상 ═════════════
{cat:'basic', sub:'basis', kind:'기입형', pts:2, cards:['basiscond'],
 title:R`하한위상(조르겐프라이 직선)에서 $(0,1)$의 폐포`,
 problem:R`$\mathbb{R}$에 $\{[a,b)\mid a<b\}$를 기저로 하는 하한위상(lower limit topology)을 줄 때, 구간 $(0,1)$의 폐포를 구하시오. [2점]`,
 idea:R`$0$: 모든 $[0,\varepsilon)$이 $(0,1)$과 만남 → 폐포에 속함. $1$: $[1,1+\varepsilon)$은 $(0,1)$과 안 만남 → 속하지 않음. → $[0,1)$.`,
 flow:[{k:'calc',t:'x ∈ cl A ⟺ x를 포함하는 모든 기저원소가 A와 만남',d:''},{k:'calc',t:'0: [0,ε) ∩ (0,1) ≠ ∅',d:''},{k:'calc',t:'1: [1,1+ε) ∩ (0,1) = ∅',d:''},{k:'goal',t:'[0,1)',d:''}],
 concepts:[C.derived],
 methods:[
  {name:'기저로 폐포', steps:[
   {t:'판정', b:R`$x<0$: $[x,0)$이 안 만남. $x\ge1$: $[x,x+1)$이 안 만남. $0\le x<1$: 모든 $[x,x+\varepsilon)$이 만남 → $\overline{(0,1)}=[0,1)$.`, why:R`하한위상에서는 '오른쪽으로만' 열려 있어서 왼쪽 끝점만 붙어요.`}
  ]}
 ],
 answer:R`$[0,1)$`,
 check:[R`$[0,1)$은 하한위상에서 열린집합이자 닫힌집합.`],
 traps:[R`보통위상처럼 $[0,1]$로 쓰는 실수.`]},

{cat:'basic', sub:'basis', kind:'서술형', pts:4, cards:['basiscond'],
 title:R`$\{(a,\infty)\}$는 기저, $\{[a,b]\}$는 기저가 아님`,
 problem:R`$\mathbb{R}$의 부분집합족에 대하여 다음 물음에 답하시오. [4점]

(1) $\mathcal B_1=\{(a,\infty)\mid a\in\mathbb R\}$가 어떤 위상의 기저임을 보이고, 이 위상에서 $\{0\}$의 폐포를 구하시오.
(2) $\mathcal B_2=\{[a,b]\mid a<b\}$는 $\mathbb{R}$ 위의 어떤 위상의 기저도 아님을 보이시오.`,
 idea:R`(1) 덮음 + 두 원소의 교집합이 다시 원소 → 기저. 닫힌집합 $(-\infty,a]$ → $\overline{\{0\}}=(-\infty,0]$. (2) $[0,1]\cap[1,2]=\{1\}$인데 1을 포함하며 $\{1\}$에 들어가는 $[a,b]$ ($a<b$)가 없음.`,
 flow:[{k:'thm',t:'기저 조건: 덮음 + 교집합 조건',d:''},{k:'calc',t:'(a,∞) ∩ (b,∞) = (max,∞) ∈ B₁',d:''},{k:'calc',t:'닫힌집합 (−∞, a] → cl{0} = (−∞, 0]',d:''},{k:'calc',t:'[0,1] ∩ [1,2] = {1}',d:''},{k:'goal',t:'B₂는 기저 아님',d:''}],
 concepts:[C.subbase],
 methods:[
  {name:'기저 조건 확인', steps:[
   {t:'(1) 기저', b:R`$\bigcup_a(a,\infty)=\mathbb R$. $(a,\infty)\cap(b,\infty)=(\max(a,b),\infty)\in\mathcal B_1$ → 교집합 조건 만족 → 기저. 생성된 위상은 $\{\varnothing,\mathbb R\}\cup\{(a,\infty)\}$.`},
   {t:'(1) 폐포', b:R`닫힌집합은 $\varnothing,\mathbb R,(-\infty,a]$. $0$을 포함하는 가장 작은 것 $(-\infty,0]$.`, why:R`이 위상에서는 '작은 수'가 '큰 수'의 폐포에 들어가요. $T_1$이 아닌 예예요.`},
   {t:'(2)', b:R`기저라면 $1\in[0,1]\cap[1,2]=\{1\}$이므로 $1\in B\subseteq\{1\}$인 $B\in\mathcal B_2$가 있어야 하는데, $[a,b]$ ($a<b$)는 무한집합이라 불가능 → 기저 아님.`}
  ]}
 ],
 answer:R`(1) 기저, $\overline{\{0\}}=(-\infty,0]$ (2) $[0,1]\cap[1,2]=\{1\}$에서 교집합 조건 위반`,
 half:[R`**기저의 두 조건**을 쓰고 확인.`, R`**반례 교집합**.`],
 traps:[R`(1)의 폐포를 $\{0\}$으로 쓰면 오답.`]},

// ═════════════ 폐포·내부·도집합 › 상대위상 ═════════════
{cat:'basic', sub:'sub', kind:'기입형', pts:2, cards:[],
 title:R`$Y=[0,1]\cup(2,3)$에서 $[0,1]$은 열린집합인가`,
 problem:R`$\mathbb{R}$의 부분공간 $Y=[0,1]\cup(2,3)$에서 집합 $[0,1]$이 열린집합인지, 닫힌집합인지 판정하시오. [2점]`,
 idea:R`$[0,1]=Y\cap(-1,\tfrac32)$ → 열림, $[0,1]=Y\cap[0,1]$ → 닫힘 → **열린집합이자 닫힌집합**.`,
 flow:[{k:'thm',t:'상대위상: Y ∩ (ℝ의 열린/닫힌집합)',d:''},{k:'calc',t:'Y ∩ (−1, 3/2) = [0,1]',d:''},{k:'calc',t:'Y ∩ [0,1] = [0,1]',d:''},{k:'goal',t:'열리고 닫힘',d:''}],
 concepts:[C.subtop],
 methods:[
  {name:'교집합으로 표현', steps:[
   {t:'판정', b:R`열린집합 $(-1,\frac32)$와 $Y$의 교집합이 $[0,1]$ → $Y$에서 열림. 닫힌집합 $[0,1]$과 $Y$의 교집합이 $[0,1]$ → $Y$에서 닫힘.`, why:R`$\mathbb R$에서는 닫힌집합이지만 $Y$ 안에서는 열린집합이기도 해요. 그래서 $Y$는 연결이 아니에요.`}
  ]}
 ],
 answer:R`열린집합이면서 닫힌집합`,
 check:[R`$(2,3)$도 $Y$에서 열리고 닫힘.`],
 traps:[R`'$[0,1]$은 닫힌구간이니 열린집합 아님'은 $\mathbb R$ 기준의 판단이에요.`]},

{cat:'basic', sub:'sub', kind:'서술형', pts:4, cards:[],
 title:R`$\mathbb Q$의 연결성분은 한 점이지만 고립점은 없다`,
 problem:R`$\mathbb{R}$의 부분공간 $\mathbb{Q}$에 대하여 다음을 보이시오. [4점]

(1) $\mathbb{Q}$의 연결성분은 모두 한 점 집합이다(완전 비연결).
(2) $\mathbb{Q}$의 어떤 점도 고립점이 아니다. 즉, 한 점 집합 $\{q\}$는 $\mathbb{Q}$에서 열린집합이 아니다.`,
 idea:R`(1) 두 점 $p<q$를 포함하는 부분집합은 사이의 무리수 $r$로 $(-\infty,r)$, $(r,\infty)$에 나뉨. (2) $\mathbb Q\cap(q-\varepsilon,q+\varepsilon)$은 무한집합 → $\{q\}$를 담을 수 없음.`,
 flow:[{k:'calc',t:'p < q 사이 무리수 r',d:''},{k:'calc',t:'A ∩ (−∞, r), A ∩ (r, ∞): 서로소 열린집합으로 분리',d:''},{k:'goal',t:'성분 = 한 점',d:''},{k:'calc',t:'열린집합 = ℚ ∩ U, U는 구간 포함 → 무한',d:''},{k:'goal',t:'{q} 열린집합 아님',d:''}],
 concepts:[C.conncomp, C.subtop],
 methods:[
  {name:'무리수로 자르기', steps:[
   {t:'(1)', b:R`$A\subseteq\mathbb Q$가 $p<q$를 포함하면 $p<r<q$인 무리수 $r$을 잡아 $U=A\cap(-\infty,r)$, $V=A\cap(r,\infty)$. 둘 다 $A$에서 열림, 공집합 아님, 서로소, 합집합 $A$ ($r\notin A$) → $A$ 비연결. 따라서 연결집합은 한 점 이하.`},
   {t:'(2)', b:R`$\{q\}$가 열려 있다면 $\{q\}=\mathbb Q\cap U$ ($U$ 열림)인데 $U\supseteq(q-\varepsilon,q+\varepsilon)$이고 그 안에 유리수가 무한히 많음 → 모순.`, why:R`이산공간(모든 한 점이 열림)과 완전 비연결 공간은 달라요. $\mathbb Q$는 완전 비연결이지만 이산이 아닌 대표 예예요.`}
  ]}
 ],
 answer:R`(1) 무리수 $r$로 분리 → 성분은 한 점 (2) 모든 근방에 무한히 많은 유리수`,
 half:[R`**무리수로 분리하는 두 열린집합**.`, R`**근방의 무한성**.`],
 traps:[R`(1)에서 '$\mathbb Q$는 구간이 아니라서'만 쓰면 논증이 부족해요.`]},

// ═════════════ 폐포·내부·도집합 › 집합·관계·가산성 ═════════════
{cat:'basic', sub:'set', kind:'기입형', pts:2, cards:[],
 title:R`가산집합 고르기`,
 problem:R`다음 중 가산집합(셀 수 있는 집합)인 것만을 있는 대로 고르시오. [2점]

ㄱ. $\mathbb{Q}\times\mathbb{Q}$
ㄴ. 무리수 전체의 집합
ㄷ. 대수적 수(정수 계수 다항식의 근) 전체의 집합
ㄹ. $\mathbb{N}$의 멱집합 $\mathcal P(\mathbb N)$`,
 idea:R`ㄱ 가산×가산 = 가산. ㄴ $\mathbb R$이 비가산이고 $\mathbb Q$가 가산이니 비가산. ㄷ 다항식이 가산개, 각 근 유한개 → 가산. ㄹ 칸토어 → 비가산.`,
 flow:[{k:'thm',t:'가산 × 가산, 가산개의 가산 합집합은 가산',d:''},{k:'calc',t:'ㄴ ℝ = ℚ ∪ 무리수',d:''},{k:'thm',t:'칸토어: |P(ℕ)| > |ℕ|',d:''},{k:'goal',t:'ㄱ, ㄷ',d:''}],
 concepts:[C.relcount],
 methods:[
  {name:'가산성 판정', steps:[
   {t:'각 항목', b:R`ㄱ: $\mathbb N\times\mathbb N$과 일대일 대응 → 가산. ㄴ: 가산이라면 $\mathbb R=\mathbb Q\cup(\text{무리수})$도 가산 → 모순. ㄷ: 차수 $n$, 계수 크기 합 $\le k$인 다항식은 유한개 → 가산개의 유한집합 합 → 가산. ㄹ: 칸토어 대각선 논법으로 비가산.`}
  ]}
 ],
 answer:R`ㄱ, ㄷ`,
 check:[R`$|\mathcal P(\mathbb N)|=|\mathbb R|$.`],
 traps:[R`ㄷ을 '무리수도 들어 있으니 비가산'으로 판단하는 실수($\sqrt2$는 대수적 수지만 전체는 가산).`]},

{cat:'basic', sub:'set', kind:'서술형', pts:4, cards:[],
 title:R`$|(0,1)|=|[0,1]|$: 슈뢰더–베른슈타인과 명시적 전단사`,
 problem:R`다음 물음에 답하시오. [4점]

(1) 슈뢰더–베른슈타인 정리를 이용하여 $|(0,1)|=|[0,1]|$임을 보이시오.
(2) $[0,1]$에서 $(0,1)$로의 전단사함수를 하나 구체적으로 구성하시오.`,
 idea:R`(1) 포함사상 $(0,1)\to[0,1]$과 $x\mapsto\frac x2+\frac14$ ($[0,1]\to(0,1)$)는 단사 → 같은 기수. (2) 힐베르트 호텔: $0\mapsto\frac12$, $1\mapsto\frac13$, $\frac1n\mapsto\frac1{n+2}$ ($n\ge2$), 나머지는 그대로.`,
 flow:[{k:'thm',t:'단사 A→B, B→A ⇒ |A| = |B|',d:''},{k:'calc',t:'포함사상, x ↦ x/2 + 1/4',d:''},{k:'calc',t:'수열 {0, 1, 1/2, 1/3, …}을 두 칸씩 밀기',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.relcount],
 methods:[
  {name:'두 단사 / 힐베르트 호텔', steps:[
   {t:'(1)', b:R`$f:(0,1)\to[0,1]$, $f(x)=x$ 단사. $g:[0,1]\to(0,1)$, $g(x)=\frac x2+\frac14$ (상이 $[\frac14,\frac34]\subset(0,1)$) 단사 → 슈뢰더–베른슈타인 정리로 $|(0,1)|=|[0,1]|$.`},
   {t:'(2)', b:R`$h(0)=\frac12$, $h(1)=\frac13$, $h(\frac1n)=\frac1{n+2}$ ($n\ge2$), 그 외 $x$는 $h(x)=x$. 수열 $0,1,\frac12,\frac13,\dots$를 $\frac12,\frac13,\frac14,\dots$로 보내므로 전단사.`, why:R`무한집합 안에 가산 수열 하나를 잡아 '두 칸씩 밀면' 끝점 두 개를 흡수할 수 있어요.`}
  ]}
 ],
 answer:R`(1) 두 단사함수로 슈뢰더–베른슈타인 (2) $0\mapsto\frac12$, $1\mapsto\frac13$, $\frac1n\mapsto\frac1{n+2}$, 나머지 고정`,
 half:[R`**두 방향 단사**.`, R`**가산 수열 밀기**로 전단사 구성.`],
 traps:[R`(2)에서 $\frac12$가 원래 정의역에도 있다는 점을 처리해야 해요(수열에 포함시켜 함께 밀기).`]},

// ═════════════ 연속·거리공간·분리공리 › 거리공간 ═════════════
{cat:'func', sub:'metric', kind:'기입형', pts:2, cards:['eqmetric'],
 title:R`$d(x,y)=\frac{|x-y|}{1+|x-y|}$에서 $\sup d$`,
 problem:R`$\mathbb{R}$ 위의 거리 $d(x,y)=\dfrac{|x-y|}{1+|x-y|}$에 대하여 $\displaystyle\sup_{x,y\in\mathbb R}d(x,y)$의 값을 구하시오. [2점]`,
 idea:R`$\frac{t}{1+t}<1$, $t\to\infty$이면 $\to1$ → 상한 1 (최댓값은 없음). 유계 거리이지만 보통 거리와 같은 위상.`,
 flow:[{k:'calc',t:'t/(1+t) = 1 − 1/(1+t) < 1',d:''},{k:'calc',t:'t → ∞: → 1',d:''},{k:'goal',t:'1',d:''}],
 concepts:[],
 methods:[
  {name:'함수의 증가', steps:[
   {t:'계산', b:R`$\varphi(t)=\frac t{1+t}$는 증가, $\varphi(t)<1$, $\lim_{t\to\infty}\varphi=1$ → 상한 $1$.`, why:R`$d<\frac12$이면 $|x-y|<1$처럼 작은 공끼리 대응되어 보통거리와 같은 열린집합을 줘요(동치 거리).`}
  ]}
 ],
 answer:R`$1$`,
 check:[R`최댓값은 존재하지 않음.`],
 traps:[R`'유계 거리 → 컴팩트'가 아니에요. $\mathbb R$은 여전히 컴팩트 아님.`]},

{cat:'func', sub:'metric', kind:'서술형', pts:4, cards:['complete'],
 title:R`축소사상 정리로 $\cos x=x$의 유일한 해, $(0,1)$은 완비가 아님`,
 problem:R`다음 물음에 답하시오. [4점]

(1) $f(x)=\cos x$가 $[0,1]$에서 $[0,1]$로의 축소사상임을 보이고, 방정식 $\cos x=x$가 $[0,1]$에서 유일한 해를 가짐을 설명하시오.
(2) 보통거리를 준 $(0,1)$이 완비 거리공간이 아님을 보이시오.`,
 idea:R`(1) $f([0,1])=[\cos1,1]\subseteq[0,1]$, $|f(x)-f(y)|\le\sin1\cdot|x-y|$, $\sin1<1$ → 축소. $[0,1]$은 $\mathbb R$의 닫힌부분집합이라 완비 → 바나흐 고정점 정리. (2) $\frac1n$은 코시수열이지만 극한 $0\notin(0,1)$.`,
 flow:[{k:'calc',t:'f([0,1]) = [cos 1, 1] ⊆ [0,1]',d:''},{k:'calc',t:'평균값 정리: |cos x − cos y| ≤ sin 1 |x − y|',d:''},{k:'thm',t:'완비 + 축소 ⇒ 유일한 고정점',d:''},{k:'calc',t:'(2) 1/n: 코시, 극한 0 ∉ (0,1)',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.cauchy],
 methods:[
  {name:'바나흐 고정점 정리', steps:[
   {t:'(1) 자기 사상', b:R`$\cos$는 $[0,1]$에서 감소 → 상 $[\cos1,1]\subseteq[0,1]$.`},
   {t:'(1) 축소', b:R`평균값 정리: $|\cos x-\cos y|=|\sin c|\,|x-y|\le\sin1\,|x-y|$, $\sin1<1$.`},
   {t:'(1) 결론', b:R`$[0,1]$은 완비($\mathbb R$의 닫힌 부분집합) → 고정점 $\cos x=x$가 유일하게 존재하고, $x_{n+1}=\cos x_n$이 그 점으로 수렴.`, why:R`완비성은 '반복 수열의 극한이 공간 안에 있다'를 보장하는 조건이에요.`},
   {t:'(2)', b:R`$x_n=\frac1n$ ($n\ge2$): $|x_m-x_n|\le\frac1{\min(m,n)}\to0$ → 코시. $\mathbb R$에서의 극한은 $0$이고 극한은 유일 → $(0,1)$ 안에 극한 없음 → 완비 아님.`}
  ]}
 ],
 answer:R`(1) 축소상수 $\sin1<1$, 완비공간 → 유일한 해 (2) $\frac1n$이 수렴하지 않는 코시수열`,
 half:[R`**축소 부등식**과 **자기 사상**.`, R`**완비성**을 근거로 결론.`],
 traps:[R`축소상수를 1로 잡으면 정리를 쓸 수 없어요($\sin1\approx0.84$).`]},

// ═════════════ 연속·거리공간·분리공리 › 연속함수 ═════════════
{cat:'func', sub:'cont', kind:'기입형', pts:2, cards:['contequiv'],
 title:R`항등함수의 연속성 (위상 비교)`,
 problem:R`$\mathbb{R}$ 위의 이산위상, 보통위상, 여유한위상을 생각하자. 다음 항등함수 중 연속인 것만을 있는 대로 고르시오. [2점]

ㄱ. $\mathrm{id}:(\mathbb{R},\text{이산})\to(\mathbb{R},\text{보통})$
ㄴ. $\mathrm{id}:(\mathbb{R},\text{보통})\to(\mathbb{R},\text{이산})$
ㄷ. $\mathrm{id}:(\mathbb{R},\text{보통})\to(\mathbb{R},\text{여유한})$
ㄹ. $\mathrm{id}:(\mathbb{R},\text{여유한})\to(\mathbb{R},\text{보통})$`,
 idea:R`$\mathrm{id}:(X,\mathcal T_1)\to(X,\mathcal T_2)$ 연속 ⟺ $\mathcal T_2\subseteq\mathcal T_1$. 위상의 크기: 여유한 ⊂ 보통 ⊂ 이산 → ㄱ, ㄷ.`,
 flow:[{k:'thm',t:'id 연속 ⟺ 도착 위상 ⊆ 출발 위상',d:''},{k:'calc',t:'여유한 ⊊ 보통 ⊊ 이산',d:''},{k:'goal',t:'ㄱ, ㄷ',d:''}],
 concepts:[],
 methods:[
  {name:'위상 비교', steps:[
   {t:'판정', b:R`ㄱ: 이산은 모든 집합이 열림 → 연속. ㄴ: $\{0\}$은 이산에서 열리지만 보통에서 안 열림 → 불연속. ㄷ: 여유한 열린집합(유한집합의 여집합)은 보통에서도 열림 → 연속. ㄹ: $(0,1)$은 보통에서 열리지만 여유한에서 안 열림 → 불연속.`}
  ]}
 ],
 answer:R`ㄱ, ㄷ`,
 check:[R`출발공간의 위상이 클수록 연속이 되기 쉬워요.`],
 traps:[R`방향을 거꾸로(출발 ⊆ 도착) 기억하는 실수.`]},

{cat:'func', sub:'cont', kind:'서술형', pts:4, cards:['homeo'],
 title:R`$(0,1)\cong\mathbb R$, $[0,1)\not\cong(0,1)$, $S^1\not\cong\mathbb R$`,
 problem:R`다음 물음에 답하시오. [4점]

(1) $(0,1)$과 $\mathbb{R}$이 위상동형임을 위상동형사상을 구체적으로 제시하여 보이시오.
(2) $[0,1)$과 $(0,1)$이 위상동형이 아님을 보이시오.
(3) 원 $S^1$과 $\mathbb{R}$이 위상동형이 아님을 보이시오.`,
 idea:R`(1) $x\mapsto\tan\left(\pi\left(x-\frac12\right)\right)$. (2) 위상동형 $h$가 있다면 $[0,1)\setminus\{0\}$은 연결, $(0,1)\setminus\{h(0)\}$은 비연결 → 모순. (3) $S^1$은 컴팩트, $\mathbb R$은 아님 (또는 한 점 제거).`,
 flow:[{k:'calc',t:'tan(π(x − ½)): 연속·전단사·역함수 연속',d:''},{k:'thm',t:'위상동형은 점을 뺀 공간끼리도 위상동형',d:''},{k:'calc',t:'[0,1) − {0} 연결 vs (0,1) − {점} 비연결',d:''},{k:'thm',t:'컴팩트성은 위상적 성질',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.conimg, C.heine],
 methods:[
  {name:'위상 불변량', steps:[
   {t:'(1)', b:R`$h(x)=\tan\left(\pi x-\frac\pi2\right)$는 $(0,1)\to\mathbb R$ 연속 전단사이고 역함수 $\frac1\pi\arctan y+\frac12$도 연속 → 위상동형.`},
   {t:'(2)', b:R`$h:[0,1)\to(0,1)$ 위상동형이면 $h|:[0,1)\setminus\{0\}\to(0,1)\setminus\{h(0)\}$도 위상동형. 왼쪽 $(0,1)$은 연결, 오른쪽은 두 구간으로 나뉘어 비연결 → 모순.`, why:R`'한 점을 빼도 연결인가'가 이런 문제의 표준 불변량이에요.`},
   {t:'(3)', b:R`$S^1$은 $\mathbb R^2$의 유계 닫힌집합 → 컴팩트. $\mathbb R$은 유계가 아니라 컴팩트 아님. 컴팩트성은 위상동형으로 보존 → 위상동형 아님.`}
  ]},
  {name:'(3) 점 제거', steps:[
   {t:'불변량', b:R`$S^1$에서 어느 점을 빼도 연결, $\mathbb R$에서 점을 빼면 비연결 → 위상동형 아님.`}
  ]}
 ],
 answer:R`(1) $\tan(\pi x-\frac\pi2)$ (2) 한 점 제거 후 연결성 (3) 컴팩트성(또는 점 제거)`,
 half:[R`**(1) 사상과 역사상 연속**.`, R`**(2)(3) 위상 불변량 비교**.`],
 traps:[R`(1)에서 역함수의 연속성까지 언급해야 위상동형이에요.`]},

// ═════════════ 연속·거리공간·분리공리 › 분리공리·상공간 ═════════════
{cat:'func', sub:'sep', kind:'기입형', pts:2, cards:['countable'],
 title:R`하우스도르프 공간 고르기`,
 problem:R`다음 위상공간 중 하우스도르프 공간인 것만을 있는 대로 고르시오. [2점]

ㄱ. 여유한위상을 준 $\mathbb{R}$
ㄴ. 하한위상을 준 $\mathbb{R}$
ㄷ. 이산위상을 준 $\mathbb{R}$
ㄹ. 비이산위상(밀착위상)을 준 두 점 이상의 집합`,
 idea:R`ㄱ 열린집합끼리 늘 만남 ✗. ㄴ 보통위상보다 크니 ✓. ㄷ 한 점이 열림 ✓. ㄹ 열린집합이 전체뿐 ✗.`,
 flow:[{k:'thm',t:'더 큰 위상은 하우스도르프를 물려받음',d:''},{k:'calc',t:'하한 ⊇ 보통, 이산 ⊇ 보통',d:''},{k:'goal',t:'ㄴ, ㄷ',d:''}],
 concepts:[C.sepax],
 methods:[
  {name:'판정', steps:[
   {t:'각 항목', b:R`ㄴ: $x<y$이면 $[x,y)$, $[y,y+1)$로 분리. ㄷ: $\{x\},\{y\}$로 분리. ㄱ, ㄹ: 공집합 아닌 두 열린집합이 항상 만남.`}
  ]}
 ],
 answer:R`ㄴ, ㄷ`,
 check:[R`여유한위상은 $T_1$이지만 $T_2$는 아님.`],
 traps:[R`ㄱ을 '한 점이 닫혀 있으니 하우스도르프'로 착각하는 실수($T_1$과 $T_2$ 구별).`]},

{cat:'func', sub:'sep', kind:'서술형', pts:4, cards:[],
 title:R`상공간 $[0,1]/(0\sim1)$은 원 $S^1$과 위상동형`,
 problem:R`$[0,1]$에서 $0$과 $1$만 같은 점으로 보는 동치관계로 얻은 상공간을 $X=[0,1]/(0\sim1)$이라 하자. 다음 물음에 답하시오. [4점]

(1) $f(t)=(\cos2\pi t,\ \sin2\pi t)$가 연속 전단사함수 $\bar f:X\to S^1$을 유도함을 보이시오.
(2) $\bar f$가 위상동형사상임을 보이시오.`,
 idea:R`$f$는 연속·전사이고 $f(s)=f(t)$ ⟺ $s=t$ 또는 $\{s,t\}=\{0,1\}$ → $\bar f$ 전단사·연속(상위상의 보편성). $X$는 컴팩트($[0,1]$의 연속상), $S^1$은 하우스도르프 → 연속 전단사는 위상동형.`,
 flow:[{k:'calc',t:'f(0) = f(1), 그 외 단사',d:''},{k:'thm',t:'상위상의 보편성: f̄ ∘ q = f 연속 ⇒ f̄ 연속',d:''},{k:'thm',t:'컴팩트 → 하우스도르프 연속 전단사 = 위상동형',d:''},{k:'goal',t:'X ≅ S¹',d:''}],
 concepts:[C.quotop, C.sepax],
 methods:[
  {name:'보편성 + 컴팩트–하우스도르프', steps:[
   {t:'(1)', b:R`$f$는 연속이고 전사. $f(s)=f(t)$ ($s<t$)이면 $t-s\in\mathbb Z$ → $s=0,t=1$뿐 → $f$는 동치류에서 상수 → $\bar f([t])=f(t)$가 잘 정의된 전단사. 몫사상 $q$에 대해 $\bar f\circ q=f$가 연속이므로 상위상의 정의에 의해 $\bar f$ 연속.`, why:R`상위상은 'q와 합성해서 연속이면 연속'이 되도록 정한 위상이에요.`},
   {t:'(2)', b:R`$X=q([0,1])$은 컴팩트(연속상). $S^1$은 하우스도르프. 컴팩트 공간의 닫힌집합 $F$는 컴팩트 → $\bar f(F)$ 컴팩트 → 하우스도르프에서 닫힘 → $\bar f$는 닫힌사상 → 역함수 연속 → 위상동형.`}
  ]}
 ],
 answer:R`(1) $f$가 동치류에서 상수, 보편성으로 연속 (2) 컴팩트→하우스도르프 연속 전단사`,
 half:[R`**잘 정의됨 + 보편성**.`, R`**컴팩트–하우스도르프 정리**.`],
 traps:[R`(2)에서 역함수를 직접 쓰려 하면 $[0,1)$ 경계 처리가 복잡해요. 정리를 쓰세요.`]},

// ═════════════ 연결성·컴팩트성 › 컴팩트성 ═════════════
{cat:'cpt', sub:'cpt', kind:'기입형', pts:2, cards:['cptequiv'],
 title:R`컴팩트 공간 고르기`,
 problem:R`다음 중 컴팩트인 것만을 있는 대로 고르시오. (ㄱ, ㄴ, ㄹ은 $\mathbb R$의 보통위상에 의한 부분공간) [2점]

ㄱ. $[0,1]\cap\mathbb{Q}$
ㄴ. $\{0\}\cup\left\{\frac1n\ \middle|\ n\in\mathbb N\right\}$
ㄷ. 여유한위상을 준 $\mathbb{R}$
ㄹ. $[0,\infty)$`,
 idea:R`ㄱ 닫혀 있지 않음(무리수 극한) ✗. ㄴ 유계·닫힘 ✓. ㄷ 여유한위상은 컴팩트 ✓. ㄹ 비유계 ✗.`,
 flow:[{k:'thm',t:'하이네–보렐: ℝⁿ 부분집합 컴팩트 ⟺ 유계 + 닫힘',d:''},{k:'calc',t:'ㄱ 닫히지 않음, ㄹ 비유계',d:''},{k:'calc',t:'ㄷ 열린집합 하나가 유한 개만 남김',d:''},{k:'goal',t:'ㄴ, ㄷ',d:''}],
 concepts:[C.heine],
 methods:[
  {name:'하이네–보렐 + 특수 위상', steps:[
   {t:'판정', b:R`ㄱ: $\frac{1}{\sqrt2}$로 수렴하는 유리수열이 있는데 극한이 집합 밖 → 닫힘 아님. ㄴ: 유일한 집적점 0을 포함 → 닫힘, 유계 → 컴팩트. ㄷ: 위의 여유한위상 논증. ㄹ: 유계 아님.`}
  ]}
 ],
 answer:R`ㄴ, ㄷ`,
 check:[R`ㄴ에서 $0$이 빠지면 컴팩트가 아니에요.`],
 traps:[R`ㄷ은 $\mathbb R$이라 '비유계'로 판단하기 쉬워요. 위상이 달라요.`]},

{cat:'cpt', sub:'cpt', kind:'서술형', pts:4, cards:['onepoint'],
 title:R`$(0,1)$은 컴팩트 아님, 한점 컴팩트화 $\mathbb R^*\cong S^1$, $\mathbb N^*\cong\{0\}\cup\{\frac1n\}$`,
 problem:R`다음 물음에 답하시오. [4점]

(1) 열린덮개 $\left\{\left(\frac1n,1\right)\right\}_{n\ge2}$를 이용하여 $(0,1)$이 컴팩트가 아님을 보이시오.
(2) $\mathbb{R}$의 한점 컴팩트화가 $S^1$과 위상동형이고, $\mathbb{N}$(이산위상)의 한점 컴팩트화가 $\{0\}\cup\left\{\frac1n\mid n\in\mathbb N\right\}$과 위상동형인 이유를 설명하시오.`,
 idea:R`(1) 유한개를 고르면 최대 $N$에 대해 $(\frac1N,1)$이 합집합 → $\frac1{2N}$을 못 덮음. (2) 입체사영으로 $\mathbb R\cong S^1\setminus\{N\}$, $\infty\mapsto N$. $\mathbb N$: $n\mapsto\frac1n$, $\infty\mapsto0$ — 0의 근방은 유한 개를 뺀 나머지를 포함.`,
 flow:[{k:'calc',t:'(1) 유한부분덮개의 합 = (1/N, 1)',d:''},{k:'goal',t:'1/(2N) 미포함',d:''},{k:'thm',t:'한점 컴팩트화: 컴팩트 하우스도르프 Y에서 한 점을 빼면 X이면 Y ≅ X*',d:''},{k:'calc',t:'S¹ − {북극} ≅ ℝ (입체사영)',d:''},{k:'calc',t:'{0} ∪ {1/n} − {0} ≅ ℕ (이산)',d:''}],
 concepts:[C.bigopen],
 methods:[
  {name:'덮개와 유일성', steps:[
   {t:'(1)', b:R`$\bigcup_{n\ge2}(\frac1n,1)=(0,1)$이므로 열린덮개. 유한개 $(\frac1{n_1},1),\dots,(\frac1{n_k},1)$의 합은 $(\frac1N,1)$ ($N=\max n_i$)이고 $\frac1{2N}$을 덮지 못함 → 컴팩트 아님.`},
   {t:'(2) 원리', b:R`국소컴팩트 하우스도르프 $X$에 대해, 컴팩트 하우스도르프 $Y$와 점 $p$가 있어 $Y\setminus\{p\}\cong X$이면 $Y\cong X^*$ (한점 컴팩트화는 유일).`, why:R`그래서 '한 점을 더하면 무엇이 되는가'는 '어떤 컴팩트 공간에서 한 점을 빼면 X가 되는가'로 바꾸어 생각해요.`},
   {t:'(2) 적용', b:R`입체사영 $S^1\setminus\{(0,1)\}\to\mathbb R$은 위상동형, $S^1$은 컴팩트 하우스도르프 → $\mathbb R^*\cong S^1$. $K=\{0\}\cup\{\frac1n\}$은 컴팩트 하우스도르프, $K\setminus\{0\}$의 각 점은 고립점이라 이산 → $\mathbb N$과 위상동형 → $\mathbb N^*\cong K$.`}
  ]}
 ],
 answer:R`(1) 유한개의 합이 $(\frac1N,1)$이라 $\frac{1}{2N}$을 못 덮음 (2) 컴팩트 하우스도르프 공간에서 한 점을 빼면 각각 $\mathbb R$, $\mathbb N$`,
 half:[R`**(1) 유한부분덮개 반례**.`, R`**(2) 한점 컴팩트화의 유일성 + 입체사영**.`],
 traps:[R`(1)에서 '덮개가 무한하니 컴팩트 아님'은 근거가 아니에요. 유한부분덮개가 없음을 보여야 해요.`]},

// ═════════════ 연결성·컴팩트성 › 연결성 ═════════════
{cat:'cpt', sub:'conn', kind:'기입형', pts:2, cards:[],
 title:R`$\{(x,y)\mid x^2\ne y^2\}$의 연결성분 개수`,
 problem:R`$\mathbb{R}^2$의 부분공간 $X=\{(x,y)\mid x^2\ne y^2\}$의 연결성분의 개수를 구하시오. [2점]`,
 idea:R`두 직선 $y=x$, $y=-x$를 뺀 평면 → 네 개의 열린 부채꼴 영역(위·아래·왼쪽·오른쪽) → 4.`,
 flow:[{k:'calc',t:'x² ≠ y² ⟺ |y| ≠ |x|',d:''},{k:'calc',t:'|y| > |x| (위·아래), |y| < |x| (좌·우)',d:''},{k:'goal',t:'4',d:''}],
 concepts:[C.conncomp],
 methods:[
  {name:'영역 나누기', steps:[
   {t:'판정', b:R`$\{y>|x|\}$, $\{y<-|x|\}$, $\{x>|y|\}$, $\{x<-|y|\}$ 네 영역. 각각 볼록이라 연결, 서로는 연속함수 $x^2-y^2$나 $x+y$의 부호로 분리됨 → 4개.`, why:R`$x^2-y^2$와 $x$ (또는 $y$)의 부호 조합이 네 영역을 정확히 가려요. 연속함수의 부호가 바뀌려면 0을 지나야 하니 다른 영역으로 연결될 수 없어요.`}
  ]}
 ],
 answer:R`$4$`,
 check:[R`원점도 제거된 점이에요($0=0$).`],
 traps:[R`두 직선이라 '3개'(직선 수+1)로 세는 실수.`]},

{cat:'cpt', sub:'conn', kind:'서술형', pts:4, cards:[],
 title:R`연결성으로: $[0,1]\to[0,1]\cup[2,3]$ 연속 전사 불가, $\mathbb R\not\cong\mathbb R^2$`,
 problem:R`다음을 보이시오. [4점]

(1) $[0,1]$에서 $[0,1]\cup[2,3]$으로의 연속 전사함수는 존재하지 않는다.
(2) $\mathbb{R}$과 $\mathbb{R}^2$은 위상동형이 아니다.`,
 idea:R`(1) 연결집합의 연속상은 연결인데 $[0,1]\cup[2,3]$은 비연결. (2) $\mathbb R^2$에서 한 점을 빼도 경로연결, $\mathbb R$에서 한 점을 빼면 비연결.`,
 flow:[{k:'thm',t:'연결집합의 연속상은 연결',d:''},{k:'calc',t:'[0,1] ∪ [2,3]: 서로소 열린닫힌집합 두 개',d:''},{k:'calc',t:'ℝ² − {p} 경로연결, ℝ − {h⁻¹(p)} 비연결',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.conimg],
 methods:[
  {name:'연결성 불변', steps:[
   {t:'(1)', b:R`$[0,1]$은 연결. 연속 전사 $f$가 있다면 $f([0,1])=[0,1]\cup[2,3]$이 연결이어야 하는데, $[0,1]$과 $[2,3]$은 이 공간에서 서로소인 공집합 아닌 열린집합(상대위상) → 비연결 → 모순.`},
   {t:'(2)', b:R`위상동형 $h:\mathbb R\to\mathbb R^2$가 있다면 $h|:\mathbb R\setminus\{0\}\to\mathbb R^2\setminus\{h(0)\}$도 위상동형. 왼쪽은 $(-\infty,0)\cup(0,\infty)$로 비연결, 오른쪽은 임의의 두 점을 $h(0)$을 피하는 꺾은선으로 이을 수 있어 경로연결(따라서 연결) → 모순.`, why:R`같은 논법을 $\mathbb R^2$와 $\mathbb R^3$에 쓰면 실패해요(둘 다 점을 빼도 연결). 차원 불변성은 더 깊은 도구가 필요해요.`}
  ]}
 ],
 answer:R`(1) 연결집합의 연속상은 연결 (2) 한 점 제거 후 연결성 비교`,
 half:[R`**연속상 연결 정리**.`, R`**한 점 제거 논법**.`],
 traps:[R`(1)을 중간값 정리로만 설명하면 '전사'의 모순을 분명히 써야 해요.`]}
];
})();
