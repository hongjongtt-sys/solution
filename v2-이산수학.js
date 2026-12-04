// 새 해설(v2) — 이산수학
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  gfdef:{name:'생성함수의 정의와 곱의 의미',
    easy:R`수열 $a_0,a_1,a_2,\dots$를 $\sum a_nx^n$이라는 "주머니" 하나에 담은 것이 생성함수예요. 두 생성함수를 곱하면 계수는 "합이 $n$이 되도록 나눠 고르는 방법 수"가 돼요.`,
    formal:R`$A(x)=\sum a_nx^n$, $B(x)=\sum b_nx^n$ ⇒ $A(x)B(x)=\sum\left(\sum_{k=0}^na_kb_{n-k}\right)x^n$ (합성곱).`,
    ex:R`$x+y+z=n$ ($1\le x\le7$, $y,z\ge0$) → $(x+\dots+x^7)(1+x+\dots)^2$의 $x^n$ 계수.`},
  negbin:{name:R`$\frac1{(1-x)^k}$의 전개 (중복조합)`,
    easy:R`$\frac1{(1-x)^k}=\sum\binom{n+k-1}{k-1}x^n$ — "$k$종류에서 중복 허용해 $n$개 고르기" 수예요.`,
    formal:R`$(1-x)^{-k}=\sum_{n\ge0}\binom{n+k-1}{n}x^n$. 특히 $\frac1{(1-x)^2}=\sum(n+1)x^n$, $\frac1{(1-x)^3}=\sum\binom{n+2}2x^n$.`,
    ex:R`$\frac{4}{(2-x)^2}=\frac1{(1-x/2)^2}=\sum(n+1)\frac{x^n}{2^n}$.`},
  genbin:{name:'일반화된 이항계수와 이항급수',
    easy:R`지수가 정수가 아니어도 $(1+x)^\alpha=\sum\binom{\alpha}nx^n$으로 펼칠 수 있어요($|x|<1$). $\binom{\alpha}n=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}$.`,
    formal:R`$\binom{-1/2}n=\left(-\frac14\right)^n\binom{2n}n$. 따라서 $\frac1{\sqrt{1-4x}}=\sum\binom{2n}nx^n$.`,
    ex:R`$(1-x)^{-1/2}$의 $x^4$ 계수 $=\frac{\binom84}{4^4}=\frac{35}{128}$.`},
  recgf:{name:'점화식 → 생성함수 (양변에 $x^n$ 곱해 더하기)',
    easy:R`점화식 양변에 $x^n$을 곱하고 $n$에 대해 모두 더하면, 수열 전체가 생성함수 $f(x)$ 하나에 대한 방정식이 돼요. 첫 항 처리를 조심!`,
    formal:R`$a_n=pa_{n-1}+g(n)$ ⇒ $f(x)-a_0=pxf(x)+\sum_{n\ge1}g(n)x^n$. 또는 $b_n=a_n/p^n$ 같은 치환으로 단순화.`,
    ex:R`$a_n=\frac12a_{n-1}+\frac1{2^n}$: $b_n=2^na_n$이면 $b_n=b_{n-1}+1$.`},
  xdf:{name:R`$\sum na_nx^n=xf'(x)$`,
    easy:R`계수에 $n$을 곱하고 싶으면 생성함수를 미분하고 $x$를 곱해요. 그다음 원하는 $x$값을 대입(수렴반경 안에서).`,
    formal:R`$f(x)=\sum a_nx^n$ ⇒ $xf'(x)=\sum na_nx^n$ (수렴반경 안).`,
    ex:R`$f=\frac4{(2-x)^2}$, $f'=\frac8{(2-x)^3}$ → $\sum na_n=1\cdot f'(1)=8$.`},
  charpoly:{name:'선형 점화식의 특성방정식 (서로 다른 근·중근)',
    easy:R`$a_n=pa_{n-1}+qa_{n-2}$에서 $a_n=r^n$을 넣어 보면 $r^2=pr+q$가 나와요. 근이 서로 다르면 $Ar_1^n+Br_2^n$, 중근이면 $(A+Bn)r^n$. 초기조건 두 개로 $A,B$를 정해요.`,
    formal:R`$c_0a_n+c_1a_{n-1}+c_2a_{n-2}=0$의 특성다항식 $c_0r^2+c_1r+c_2$. 근 $r_1\ne r_2$ ⇒ $a_n=Ar_1^n+Br_2^n$; 중근 $r$ ⇒ $a_n=(A+Bn)r^n$.`,
    ex:R`$a_n=4a_{n-1}-4a_{n-2}$: $(r-2)^2=0$ → $(A+Bn)2^n$.`},
  nonhom:{name:'비제차 1계 점화식: 치환과 특수해',
    easy:R`$n$이나 $n!$이 섞인 점화식은 먼저 나눠서(치환) 상수계수 꼴로 만든 뒤, "동차해 + 상수 특수해"로 풀어요.`,
    formal:R`$b_{n+1}=pb_n+q$ ($p\ne1$) ⇒ 고정점 $b^*=\frac q{1-p}$, $b_n=(b_0-b^*)p^n+b^*$.`,
    ex:R`$a_{n+1}=-2(n+1)a_n+3(n+1)!$, $b_n=\frac{a_n}{n!}$ → $b_{n+1}=-2b_n+3$.`}
};

window.V2['이산수학'] = {

// ═══════════════════════════════════════
'2024b8': {
  kind:'서술형',
  title:R`$a_0=a_1=0$, $a_n=1$의 생성함수 $f$, $\sqrt{f(x)}=\sum b_nx^n$의 $b_5$`,
  problem:R`수열 $\{a_n\}$이 $a_0=a_1=0$, $a_n=1$ $(n\ge2)$를 만족시킬 때, $\{a_n\}$의 생성함수(generating function) $f(x)$를 구하시오. 또한, 수열 $\{b_n\}$이 $0<x<1$에서 $\sqrt{f(x)}=\sum_{n=0}^\infty b_nx^n$을 만족시킬 때, $b_5$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$f=x^2+x^3+\dots=\frac{x^2}{1-x}$. $\sqrt f=x(1-x)^{-1/2}$ → $b_5$는 $(1-x)^{-1/2}$의 $x^4$ 계수 $=\frac{\binom84}{4^4}=\frac{70}{256}=\frac{35}{128}$.`,
  flow:[
    {k:'calc', t:'f = x² + x³ + … = x²/(1 − x)', d:''},
    {k:'calc', t:'√f = x(1 − x)^(−1/2)', d:'0 < x < 1이라 √x² = x'},
    {k:'thm',  t:'(1 − x)^(−1/2) = Σ C(2n,n)/4ⁿ xⁿ', d:'일반화 이항계수'},
    {k:'goal', t:'b₅ = [x⁴] = C(8,4)/4⁴ = 35/128', d:''}
  ],
  concepts:[C.gfdef, C.genbin],
  methods:[
    {name:'일반화 이항급수', steps:[
      {t:R`$f$`, b:R`$f(x)=\sum_{n\ge2}x^n=\frac{x^2}{1-x}$ ($|x|<1$).`},
      {t:'제곱근', b:R`$0<x<1$에서 $\sqrt{f(x)}=\frac{x}{\sqrt{1-x}}=x(1-x)^{-1/2}$.`,
       why:R`$\sqrt{x^2}=|x|$인데 $0<x<1$이라 그냥 $x$예요. 앞에 $x$가 하나 붙어 있으니 $b_5$는 나머지 부분의 4차 계수가 돼요.`},
      {t:'계수', b:R`$(1-x)^{-1/2}=\sum\binom{-1/2}n(-x)^n=\sum\frac{\binom{2n}n}{4^n}x^n$. $b_5=\frac{\binom84}{4^4}=\frac{70}{256}=\frac{35}{128}$.`}
    ]},
    {name:'직접 계산', steps:[
      {t:R`$\binom{-1/2}4$`, b:R`$\binom{-1/2}4=\frac{(-\frac12)(-\frac32)(-\frac52)(-\frac72)}{24}=\frac{105/16}{24}=\frac{35}{128}$, $(-x)^4$의 부호 $+$ → $\frac{35}{128}$.`}
    ]}
  ],
  answer:R`$f(x)=\dfrac{x^2}{1-x}$, $b_5=\dfrac{35}{128}$`,
  half:[R`**$f=\frac{x^2}{1-x}$**.`, R`**$\sqrt f=x(1-x)^{-1/2}$, $x^4$ 계수 $\frac{35}{128}$**.`],
  traps:[R`$b_5$를 $(1-x)^{-1/2}$의 $x^5$ 계수로 잘못 읽는 실수 — 앞의 $x$ 때문에 한 칸 밀려요.`]
},

// ═══════════════════════════════════════
'2021a7': {
  kind:'서술형',
  title:R`$\binom{2n}n=f(n)\binom{-1/2}n$인 $f(n)$, $\sum\binom{2n}n\left(-\frac18\right)^n$`,
  problem:R`일반화된 이항계수 $\binom{-\frac12}n$이 $\binom{2n}n=f(n)\times\binom{-\frac12}n$을 만족할 때, $f(n)$과 $\displaystyle\sum_{n=0}^\infty\binom{2n}n\left(-\frac18\right)^n$의 값을 풀이 과정과 함께 쓰시오. (단, $n$은 음이 아닌 정수이다.) [4점]`,
  idea: R`$\binom{-1/2}n=\frac{(-1)^n\cdot1\cdot3\cdots(2n-1)}{2^nn!}=\frac{(-1)^n(2n)!}{4^n(n!)^2}=\left(-\frac14\right)^n\binom{2n}n$ → $f(n)=(-4)^n$. 급수 $=\sum\binom{-1/2}n(-4)^n\left(-\frac18\right)^n=\sum\binom{-1/2}n\left(\frac12\right)^n=\left(\frac32\right)^{-1/2}=\frac{\sqrt6}3$.`,
  flow:[
    {k:'calc', t:'C(−½, n) = (−1)ⁿ(2n−1)!!/(2ⁿ n!)', d:''},
    {k:'calc', t:'(2n−1)!! = (2n)!/(2ⁿ n!) → C(−½, n) = (−¼)ⁿ C(2n, n)', d:''},
    {k:'calc', t:'f(n) = (−4)ⁿ', d:''},
    {k:'calc', t:'Σ C(−½,n)(½)ⁿ = (1 + ½)^(−½)', d:'|½| < 1'},
    {k:'goal', t:'√(2/3) = √6/3', d:''}
  ],
  concepts:[C.genbin],
  methods:[
    {name:'정의 전개', steps:[
      {t:R`$\binom{-1/2}n$`, b:R`$\binom{-\frac12}n=\frac{(-\frac12)(-\frac32)\cdots(-\frac{2n-1}2)}{n!}=\frac{(-1)^n\,1\cdot3\cdots(2n-1)}{2^nn!}$.
$1\cdot3\cdots(2n-1)=\frac{(2n)!}{2\cdot4\cdots2n}=\frac{(2n)!}{2^nn!}$ → $\binom{-\frac12}n=\frac{(-1)^n(2n)!}{4^n(n!)^2}=\left(-\frac14\right)^n\binom{2n}n$.`,
       why:R`홀수들의 곱은 $(2n)!$에서 짝수들($2^nn!$)을 나눠 내면 돼요. 이 한 줄이 $\binom{2n}n$과 연결해 주는 열쇠예요.`},
      {t:R`$f(n)$`, b:R`$\binom{2n}n=(-4)^n\binom{-\frac12}n$ → $f(n)=(-4)^n$.`},
      {t:'급수', b:R`$\sum\binom{2n}n\left(-\frac18\right)^n=\sum\binom{-\frac12}n(-4)^n\left(-\frac18\right)^n=\sum\binom{-\frac12}n\left(\frac12\right)^n=\left(1+\frac12\right)^{-\frac12}=\sqrt{\frac23}=\frac{\sqrt6}3$.`}
    ]}
  ],
  answer:R`$f(n)=(-4)^n$, $\displaystyle\sum\binom{2n}n\left(-\frac18\right)^n=\frac{\sqrt6}3$`,
  half:[R`**$\binom{-1/2}n=\left(-\frac14\right)^n\binom{2n}n$ → $f(n)=(-4)^n$**.`, R`**이항급수 $(1+\frac12)^{-1/2}=\frac{\sqrt6}3$**.`],
  traps:[R`$(-4)^n(-\frac18)^n=(\frac12)^n$ — 부호 두 개가 상쇄돼요. $(-\frac12)^n$으로 쓰면 $\sqrt2$가 나와 틀려요.`]
},

// ═══════════════════════════════════════
'2016b2': {
  kind:'서술형',
  title:R`$a_0=1$, $a_n=\frac12a_{n-1}+\frac1{2^n}$의 생성함수와 $\sum na_n$`,
  problem:R`점화식
$$a_0=1,\qquad a_n=\frac12a_{n-1}+\frac1{2^n}\ (n\ge1)$$
을 만족하는 수열 $\{a_n\}$의 생성함수와 $\sum_{n=0}^\infty na_n$의 값을 각각 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$b_n=2^na_n$이면 $b_n=b_{n-1}+1$, $b_0=1$ → $b_n=n+1$, $a_n=\frac{n+1}{2^n}$. 생성함수 $\sum(n+1)\left(\frac x2\right)^n=\frac1{(1-x/2)^2}=\frac4{(2-x)^2}$. $\sum na_n=[xf'(x)]_{x=1}=\frac{8}{(2-1)^3}=8$.`,
  flow:[
    {k:'calc', t:'bₙ = 2ⁿaₙ → bₙ = bₙ₋₁ + 1, b₀ = 1', d:'양변 × 2ⁿ'},
    {k:'calc', t:'bₙ = n + 1 → aₙ = (n+1)/2ⁿ', d:''},
    {k:'calc', t:'f = Σ(n+1)(x/2)ⁿ = 4/(2 − x)²', d:'1/(1−t)² = Σ(n+1)tⁿ'},
    {k:'calc', t:'xf′(x) = 8x/(2 − x)³', d:'수렴반경 2'},
    {k:'goal', t:'Σ naₙ = 8', d:'x = 1 대입'}
  ],
  concepts:[C.recgf, C.negbin, C.xdf],
  methods:[
    {name:'치환으로 일반항 → 생성함수', steps:[
      {t:'치환', b:R`양변에 $2^n$: $2^na_n=2^{n-1}a_{n-1}+1$. $b_n=2^na_n$ → $b_n=b_{n-1}+1$, $b_0=1$ → $b_n=n+1$ → $a_n=\frac{n+1}{2^n}$.`,
       why:R`$\frac12$배 + $\frac1{2^n}$ 꼴은 $2^n$을 곱하면 "1씩 증가"로 바뀌어요. 계수가 상수인 일차 점화식의 표준 기술이에요.`},
      {t:'생성함수', b:R`$f(x)=\sum(n+1)\left(\frac x2\right)^n=\frac1{(1-\frac x2)^2}=\frac4{(2-x)^2}$ ($|x|<2$).`},
      {t:R`$\sum na_n$`, b:R`$xf'(x)=\sum na_nx^n$, $f'(x)=\frac8{(2-x)^3}$. $x=1$은 수렴반경(2) 안 → $\sum na_n=1\cdot f'(1)=8$.`}
    ]},
    {name:'점화식에서 바로 생성함수', steps:[
      {t:'합하기', b:R`$f-1=\frac x2f+\sum_{n\ge1}\left(\frac x2\right)^n=\frac x2f+\frac{x/2}{1-x/2}$ → $f\left(1-\frac x2\right)=\frac1{1-x/2}$ → $f=\frac1{(1-x/2)^2}$ ✓`}
    ]}
  ],
  answer:R`생성함수 $\dfrac4{(2-x)^2}$, $\displaystyle\sum na_n=8$`,
  half:[R`**$a_n=\frac{n+1}{2^n}$ → $f=\frac4{(2-x)^2}$**.`, R`**$xf'(x)$에 $x=1$ → 8** (수렴반경 언급).`],
  traps:[R`(기존 앱에서 이 문항 번호가 "전공A 2번"으로 잘못 들어가 있었어요. 실제로는 **2016 전공B 2번**이라 바로잡았어요.)`, R`$x=1$ 대입 전 수렴반경 확인($|x|<2$).`]
},

// ═══════════════════════════════════════
'2014a6': {
  kind:'서술형',
  title:R`[서술형 6번] $x+y+z=n$ ($1\le x\le7$, $y,z\ge0$) 정수해 개수의 생성함수와 $a_{15}$`,
  problem:R`(2014학년도 전공A 서술형 6번) 자연수 $n$에 대하여, 방정식 $x+y+z=n$ (단, $1\le x\le7$, $0\le y$, $0\le z$)을 만족하는 정수해의 개수를 $a_n$이라 하자. $a_n$의 생성함수 $f(x)$를 구하고, 이를 이용하여 $a_{15}$를 구하시오. [3점]`,
  idea: R`$f=(x+x^2+\dots+x^7)(1+x+\dots)^2=\frac{x(1-x^7)}{1-x}\cdot\frac1{(1-x)^2}=\frac{x(1-x^7)}{(1-x)^3}$. $a_{15}=[x^{14}]\frac{1-x^7}{(1-x)^3}=\binom{16}2-\binom92=120-36=84$.`,
  flow:[
    {k:'calc', t:'x: x + … + x⁷ = x(1 − x⁷)/(1 − x)', d:''},
    {k:'calc', t:'y, z: 1/(1 − x) 각각', d:''},
    {k:'calc', t:'f = x(1 − x⁷)/(1 − x)³', d:''},
    {k:'calc', t:'[x¹⁴](1 − x⁷)Σ C(k+2,2)xᵏ = C(16,2) − C(9,2)', d:''},
    {k:'goal', t:'a₁₅ = 120 − 36 = 84', d:''}
  ],
  concepts:[C.gfdef, C.negbin],
  methods:[
    {name:'생성함수 곱', steps:[
      {t:'변수별', b:R`$x$: $x^1+\dots+x^7=\frac{x(1-x^7)}{1-x}$. $y$, $z$: $\frac1{1-x}$씩. 곱하면 $f(x)=\frac{x(1-x^7)}{(1-x)^3}$.`,
       why:R`각 변수가 가질 수 있는 값을 지수로 쓴 다항식(급수)을 곱하면, $x^n$의 계수는 "지수 합이 $n$인 선택"의 개수 = 해의 개수예요.`},
      {t:R`$a_{15}$`, b:R`$\frac1{(1-x)^3}=\sum\binom{k+2}2x^k$. $a_{15}=[x^{15}]f=[x^{14}](1-x^7)\sum\binom{k+2}2x^k=\binom{16}2-\binom{9}2=120-36=84$.`}
    ]},
    {name:'여사건 세기 (검산)', steps:[
      {t:'중복조합', b:R`$x'=x-1\ge0$: $x'+y+z=14$ → $\binom{16}2=120$. 그중 $x\ge8$ ($x''=x-8$): $x''+y+z=7$ → $\binom92=36$. $120-36=84$ ✓`}
    ]}
  ],
  answer:R`$f(x)=\dfrac{x(1-x^7)}{(1-x)^3}$, $a_{15}=84$`,
  half:[R`**$f=\frac{x(1-x^7)}{(1-x)^3}$**.`, R`**$\binom{16}2-\binom92=84$**.`],
  traps:[R`$x\ge1$ 때문에 앞의 $x$가 붙어 $[x^{14}]$로 한 칸 밀리는 것 주의.`]
},
// ═══════════════════════════════════════
// 점화식
// ═══════════════════════════════════════
'2026a7': {
  kind:'서술형',
  title:R`$a_n=4a_{n-1}-4a_{n-2}$의 특성다항식·일반항, $x\left(f(\frac x2)\right)^3=\sum b_nx^n$의 $b_n$`,
  problem:R`수열 $\{a_n\}$이 점화식
$$a_0=0,\quad a_1=2,\quad a_n=4a_{n-1}-4a_{n-2}\ (n\ge2)$$
를 만족시킨다. 이 점화식의 특성다항식(고유다항식, characteristic polynomial)과 수열 $\{a_n\}$의 일반항을 순서대로 구하시오.
또한 수열 $\{a_n\}$의 생성함수(generating function)를 $f(x)$라 할 때, $\displaystyle\sum_{n=0}^\infty b_nx^n=x\left(f\!\left(\frac x2\right)\right)^3$을 만족시키는 수열 $\{b_n\}$의 일반항을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`특성다항식 $x^2-4x+4=(x-2)^2$ 중근 → $a_n=(A+Bn)2^n$, 초기조건 → $a_n=n2^n$. $f(x)=\frac{2x}{(1-2x)^2}$, $f(\frac x2)=\frac{x}{(1-x)^2}$ → $x\cdot\frac{x^3}{(1-x)^6}=\frac{x^4}{(1-x)^6}$ → $b_n=\binom{n+1}5$.`,
  flow:[
    {k:'calc', t:'특성다항식 x² − 4x + 4 = (x − 2)²', d:'중근 2'},
    {k:'thm',  t:'중근 → aₙ = (A + Bn)2ⁿ', d:''},
    {k:'calc', t:'a₀ = 0 → A = 0, a₁ = 2 → B = 1 → aₙ = n·2ⁿ', d:''},
    {k:'calc', t:'f(x) = 2x/(1 − 2x)², f(x/2) = x/(1 − x)²', d:'Σntⁿ = t/(1−t)²'},
    {k:'calc', t:'x·(f(x/2))³ = x⁴/(1 − x)⁶', d:''},
    {k:'goal', t:'bₙ = C(n+1, 5)', d:'[x^(n−4)](1−x)^(−6) = C(n+1, 5)'}
  ],
  concepts:[C.charpoly, C.gfdef, C.negbin],
  methods:[
    {name:'특성방정식 → 생성함수', steps:[
      {t:'특성다항식', b:R`$a_n=r^n$ 대입: $r^2-4r+4=0$. 특성다항식 $x^2-4x+4=(x-2)^2$.`},
      {t:'일반항', b:R`중근 2 → $a_n=(A+Bn)2^n$. $a_0=A=0$, $a_1=2B=2$ → $B=1$. $a_n=n\cdot2^n$. (검산 $a_2=4\cdot2-0=8=2\cdot4$ ✓)`,
       why:R`중근이면 $r^n$ 하나로는 초기조건 두 개를 못 맞춰요. 그래서 독립인 두 번째 해 $nr^n$을 추가해요.`},
      {t:R`$f$`, b:R`$\sum nt^n=\frac t{(1-t)^2}$에 $t=2x$: $f(x)=\frac{2x}{(1-2x)^2}$. $f(\frac x2)=\frac{x}{(1-x)^2}$.`,
       why:R`$f(\frac x2)$는 계수를 $2^n$으로 나누는 효과라 $\sum nx^n$이 돼요. 문제가 $\frac x2$를 넣으라고 한 이유가 이거예요.`},
      {t:R`$b_n$`, b:R`$x\cdot\frac{x^3}{(1-x)^6}=x^4\sum_k\binom{k+5}5x^k$. $n=k+4$ → $b_n=\binom{n+1}5$ ($n\le3$이면 0으로 자연스럽게 맞아요).`}
    ]},
    {name:'점화식에서 바로 생성함수', steps:[
      {t:'합하기', b:R`$f-2x=4x f-4x^2f$ (양변에 $x^n$ 곱해 $n\ge2$ 합) → $f=\frac{2x}{1-4x+4x^2}=\frac{2x}{(1-2x)^2}$ ✓`}
    ]}
  ],
  answer:R`특성다항식 $x^2-4x+4$, $a_n=n\cdot2^n$, $b_n=\dbinom{n+1}{5}$`,
  half:[R`**특성다항식 $(x-2)^2$, $a_n=n2^n$**.`, R`**$x(f(\frac x2))^3=\frac{x^4}{(1-x)^6}$ → $b_n=\binom{n+1}5$**.`],
  traps:[R`$b_n=\binom{n+5}5$로 쓰면 틀려요. 앞의 $x^4$ 때문에 4칸 밀려 $\binom{(n-4)+5}5=\binom{n+1}5$.`, R`$b_0=\dots=b_3=0$도 공식이 포함하는지 확인($\binom{m}5=0$, $m<5$).`]
},

// ═══════════════════════════════════════
'2023a8': {
  kind:'서술형',
  title:R`$a_{n+1}=-2(n+1)a_n+3(n+1)!$, $b_n=\frac{a_n}{n!}$의 생성함수와 $a_n$`,
  problem:R`수열 $\{a_n\}$이
$$a_0=2,\quad a_{n+1}=-2(n+1)a_n+3(n+1)!\ (n\ge0)$$
을 만족시킨다. $b_n=\dfrac{a_n}{n!}\ (n\ge0)$인 수열 $\{b_n\}$의 생성함수(generating function) $f(x)$를 풀이 과정과 함께 쓰시오. 또한 수열 $\{a_n\}$의 일반항 $a_n$을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$(n+1)!$로 나누면 $b_{n+1}=-2b_n+3$, $b_0=2$. 생성함수: $f-2=-2xf+\frac{3x}{1-x}$ → $f=\frac{2+x}{(1+2x)(1-x)}=\frac1{1+2x}+\frac1{1-x}$ → $b_n=(-2)^n+1$, $a_n=n!\,((-2)^n+1)$.`,
  flow:[
    {k:'calc', t:'÷(n+1)!: bₙ₊₁ = −2bₙ + 3, b₀ = 2', d:''},
    {k:'calc', t:'Σxⁿ⁺¹ 곱해 합: f − 2 = −2xf + 3x/(1 − x)', d:''},
    {k:'calc', t:'f = (2 + x)/((1 + 2x)(1 − x)) = 1/(1+2x) + 1/(1−x)', d:'부분분수'},
    {k:'calc', t:'bₙ = (−2)ⁿ + 1', d:''},
    {k:'goal', t:'aₙ = n!((−2)ⁿ + 1)', d:''}
  ],
  concepts:[C.nonhom, C.recgf],
  methods:[
    {name:'생성함수로 (문제 의도)', steps:[
      {t:'치환', b:R`양변을 $(n+1)!$로 나누면 $\frac{a_{n+1}}{(n+1)!}=-2\frac{a_n}{n!}+3$ → $b_{n+1}=-2b_n+3$, $b_0=2$.`,
       why:R`$(n+1)$배와 $(n+1)!$이 섞여 있어 그대로는 상수계수가 아니에요. $n!$로 나누면 $(n+1)$ 인자가 정확히 흡수돼요. 문제가 $b_n=\frac{a_n}{n!}$을 준 이유예요.`},
      {t:'생성함수', b:R`양변에 $x^{n+1}$ 곱해 $n\ge0$ 합: $f(x)-2=-2xf(x)+\frac{3x}{1-x}$ → $f(x)(1+2x)=\frac{2-2x+3x}{1-x}=\frac{2+x}{1-x}$ → $f(x)=\frac{2+x}{(1+2x)(1-x)}$.`},
      {t:'부분분수', b:R`$\frac{2+x}{(1+2x)(1-x)}=\frac{A}{1+2x}+\frac{B}{1-x}$: $x=1$ → $3=3B$, $B=1$; $x=-\frac12$ → $\frac32=\frac32A$, $A=1$. $f=\frac1{1+2x}+\frac1{1-x}$.`},
      {t:R`$a_n$`, b:R`$b_n=(-2)^n+1$ → $a_n=n!\,((-2)^n+1)$. (검산: $a_1=-4+3=-1$, 공식 $1\cdot(-1)=-1$ ✓)`}
    ]},
    {name:'고정점(특수해)으로', steps:[
      {t:'고정점', b:R`$b^*=-2b^*+3$ → $b^*=1$. $b_n-1=(-2)^n(b_0-1)=(-2)^n$ → $b_n=(-2)^n+1$ ✓`}
    ]}
  ],
  answer:R`$f(x)=\dfrac{2+x}{(1+2x)(1-x)}=\dfrac1{1+2x}+\dfrac1{1-x}$, $a_n=n!\left((-2)^n+1\right)$`,
  half:[R`**$b_{n+1}=-2b_n+3$, $b_0=2$**.`, R`**$f=\frac1{1+2x}+\frac1{1-x}$ → $a_n=n!((-2)^n+1)$**.`],
  traps:[R`$b_0=\frac{a_0}{0!}=2$ ($0!=1$). 생성함수 식에서 상수항 $-2$를 빠뜨리기 쉬워요.`]
},

// ═══════════════════════════════════════
'2018a8': {
  kind:'기입형',
  title:R`$6a_n=5a_{n-1}-a_{n-2}$의 특성다항식과 일반항`,
  problem:R`점화식
$$a_1=1,\ a_2=1,\ 6a_n=5a_{n-1}-a_{n-2}\ (n\ge3)$$
의 특성다항식(고유다항식, characteristic polynomial)과 이 점화식을 만족시키는 수열 $\{a_n\}$의 일반항 $a_n$을 각각 구하시오. [2점]`,
  idea: R`$6r^2-5r+1=(2r-1)(3r-1)$ → $r=\frac12,\frac13$. $a_n=A(\frac12)^n+B(\frac13)^n$, $a_1=a_2=1$ → $A=8$, $B=-9$.`,
  flow:[
    {k:'calc', t:'6x² − 5x + 1 = (2x − 1)(3x − 1)', d:''},
    {k:'calc', t:'aₙ = A(½)ⁿ + B(⅓)ⁿ', d:'서로 다른 근'},
    {k:'calc', t:'A/2 + B/3 = 1, A/4 + B/9 = 1', d:''},
    {k:'goal', t:'aₙ = 8(½)ⁿ − 9(⅓)ⁿ', d:''}
  ],
  concepts:[C.charpoly],
  methods:[
    {name:'특성방정식', steps:[
      {t:'특성다항식', b:R`$6a_n-5a_{n-1}+a_{n-2}=0$ → $6x^2-5x+1=(2x-1)(3x-1)$, 근 $\frac12,\frac13$.`,
       why:R`최고차 계수 6을 그대로 둔 $6x^2-5x+1$이 문제 점화식에서 바로 나오는 형태예요. $x^2-\frac56x+\frac16$으로 써도 근은 같아요.`},
      {t:'초기조건', b:R`$\frac A2+\frac B3=1$ → $3A+2B=6$. $\frac A4+\frac B9=1$ → $9A+4B=36$. (둘째 식) − 2×(첫째 식): $3A=24$, $A=8$, $B=-9$.`},
      {t:'결과', b:R`$a_n=8\left(\frac12\right)^n-9\left(\frac13\right)^n=\frac1{2^{n-3}}-\frac1{3^{n-2}}$. (검산 $a_3=\frac{5-1}6=\frac23$; 공식 $1-\frac13=\frac23$ ✓)`}
    ]}
  ],
  answer:R`특성다항식 $6x^2-5x+1$, $a_n=8\left(\dfrac12\right)^n-9\left(\dfrac13\right)^n$`,
  check:[R`$a_1=4-3=1$, $a_2=2-1=1$, $a_3=1-\frac13=\frac23=\frac{5\cdot1-1}{6}$ ✓`, R`첫 항이 $a_1$부터라 $a_0$으로 맞추지 않도록 주의.`],
  traps:[R`초기조건이 $a_0$이 아니라 $a_1,a_2$예요. $A+B=1$로 세우면 틀려요.`]
}

};
})();
