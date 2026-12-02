// 새 해설(v2) — 해석학
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  unif:{name:'고른수렴(균등수렴)의 정의와 sup 판정',
    easy:R`점별수렴은 "점마다 따로" 가까워지는 것이고, 고른수렴은 "모든 점이 한꺼번에" 가까워지는 것이에요. 가장 멀리 떨어진 거리(sup)가 0으로 가면 고른수렴.`,
    formal:R`$f_n\rightrightarrows f$ on $E$ ⟺ $M_n=\sup_{x\in E}|f_n(x)-f(x)|\to0$. 순서: ① 점별극한 $f$ 구하기 ② $|f_n-f|$를 $x$와 무관한 $\varepsilon_n\to0$으로 누르기(또는 미분해서 sup 계산).`,
    ex:R`$x^n$은 $[0,1)$에서 $0$으로 점별수렴하지만 $\sup_{[0,1)}x^n=1$이라 고른수렴 아님. $[0,\tfrac12]$에서는 $\sup=2^{-n}\to0$이라 고른수렴.`},
  unifcont:{name:'고른극한은 연속 (대우로 "고른수렴 아님" 판정)',
    easy:R`연속함수들이 고르게 모이면 극한도 연속이에요. 그래서 극한이 끊어져 있으면 → 고르게 모인 게 아니에요.`,
    formal:R`$f_n$ 연속, $f_n\rightrightarrows f$ on $E$ ⇒ $f$ 연속. 대우: 연속인 $f_n\to f$ 점별수렴, $f$ 불연속 ⇒ 고른수렴 아님.`,
    ex:R`$x^n\to\mathbf 1_{\{1\}}$ on $[0,1]$: 극한이 $x=1$에서 불연속 → 고른수렴 아님.`},
  intlim:{name:'고른수렴이면 적분과 극한을 바꿀 수 있다',
    easy:R`유한구간에서 고르게 가까워지면 넓이 차이도 "(구간 길이)×(최대 거리)"보다 작아서 0으로 가요.`,
    formal:R`$[a,b]$에서 $f_n\rightrightarrows f$, $f_n$ 적분가능 ⇒ $\left|\int_a^bf_n-\int_a^bf\right|\le(b-a)\sup|f_n-f|\to0$. 무한구간에서는 성립하지 않을 수 있음.`,
    ex:R`$[0,\infty)$에서 높이 $\frac1n$, 밑변 $2n$인 삼각형: $\sup\to0$이지만 넓이는 항상 1.`},
  mvt:{name:'평균값 정리',
    easy:R`두 점을 잇는 직선의 기울기와 같은 접선 기울기가 그 사이 어딘가에 있어요.`,
    formal:R`$f$가 $[a,b]$에서 연속, $(a,b)$에서 미분가능 ⇒ $\exists c\in(a,b)$: $f(b)-f(a)=f'(c)(b-a)$.`,
    ex:R`$\frac{f(x+h)-f(x)}h=f'(c)$, $c\in(x,x+h)$ — 차분몫을 도함수 값 하나로 바꾸는 도구.`},
  ucont:{name:'닫힌구간 위 연속함수는 고른연속',
    easy:R`닫힌구간(유계·닫힘)에서 연속이면, $x$ 위치와 상관없이 "이만큼 가까우면 값도 이만큼 가깝다"를 한 번에 정할 수 있어요.`,
    formal:R`$g$가 $[a,b]$에서 연속 ⇒ $\forall\varepsilon\,\exists\delta$: $|x-y|<\delta\Rightarrow|g(x)-g(y)|<\varepsilon$ (모든 $x,y$에 공통인 $\delta$).`,
    ex:R`$\frac1x$는 $(0,1]$에서 연속이지만 고른연속 아님(닫힌구간이 아니라서).`},
  riemann:{name:'리만합과 정적분',
    easy:R`$\frac1n\sum_{k=1}^n g\left(\frac kn\right)$은 폭 $\frac1n$ 막대 넓이의 합이라 $n\to\infty$이면 $\int_0^1g$로 가요.`,
    formal:R`$g$가 $[0,1]$에서 적분가능 ⇒ $\lim\frac1n\sum_{k=1}^ng\left(\frac kn\right)=\int_0^1g(t)\,dt$.`,
    ex:R`$\frac1n\sum\frac1{1+(k/n)^2}\to\int_0^1\frac{dt}{1+t^2}=\frac\pi4$.`},
  geom:{name:'등비급수의 부분합',
    easy:R`$1+r+\dots+r^{n-1}=\frac{1-r^n}{1-r}$. $|r|<1$이면 $r^n\to0$이라 합이 $\frac1{1-r}$.`,
    formal:R`$\sum_{k=0}^{n-1}r^k=\frac{1-r^n}{1-r}$ $(r\neq1)$. 나머지 $\frac{r^n}{1-r}$의 크기로 고른수렴을 판정.`,
    ex:R`$r=xe^{-x}\le e^{-1}$ ($x\ge0$): $r^n\le e^{-n}$ — $x$와 무관하게 작아짐.`},
  ftc:{name:'미적분학의 기본정리',
    easy:R`도함수를 적분하면 원래 함수의 차이가 나와요: $\int_a^bf'=f(b)-f(a)$ (단 $f'$이 연속/적분가능).`,
    formal:R`$f'$이 $[a,b]$에서 연속 ⇒ $\int_a^bf'(x)dx=f(b)-f(a)$. $\frac{d}{dx}\int_a^xg=g(x)$ ($g$ 연속).`,
    ex:R`$\int_0^1\frac{e^x-1}{e^x-x}dx=\left[\ln(e^x-x)\right]_0^1=\ln(e-1)$ — 분자가 분모의 도함수.`},
};

window.V2['해석학'] = {

// ═══════════════════════════════════════
'2024b10': {
  kind:'서술형',
  title:R`$f_n=\frac{x}{1+e^{nx}}+\sum_{k=0}^{n-1}x^k(e^{-kx}-e^{-(k+1)x})$의 고른수렴과 $\lim\int_0^1f_n$`,
  problem:R`자연수 $n$에 대하여 함수 $f_n:[0,\infty)\to\mathbb{R}$이
$$f_n(x)=\frac{x}{1+e^{nx}}+\sum_{k=0}^{n-1}x^k\left(e^{-kx}-e^{-(k+1)x}\right)$$
일 때, 함수열 $\{f_n\}$이 $[0,\infty)$에서 고른수렴(평등수렴, 균등수렴, uniform convergence)함을 보이시오. 또한, $\displaystyle\lim_{n\to\infty}\int_0^1f_n(x)\,dx$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`합은 공비 $r=xe^{-x}$인 **등비급수**: $\sum x^ke^{-kx}(1-e^{-x})=(1-e^{-x})\frac{1-r^n}{1-r}$. $r\le\frac1e$이라 $r^n\le e^{-n}$으로 $x$와 무관하게 작아지고, 앞의 $\frac x{1+e^{nx}}\le xe^{-nx}\le\frac1{en}$. 극한 $f=\frac{1-e^{-x}}{1-xe^{-x}}=\frac{e^x-1}{e^x-x}$, 적분은 분자=분모의 도함수 → $\ln(e-1)$.`,
  flow:[
    {k:'calc', t:'합 = (1 − e⁻ˣ)·(1 − rⁿ)/(1 − r), r = xe⁻ˣ', d:'등비급수'},
    {k:'thm',  t:'0 ≤ r ≤ 1/e (x = 1에서 최대)', d:'rⁿ ≤ e⁻ⁿ'},
    {k:'calc', t:'점별극한 f = (eˣ − 1)/(eˣ − x)', d:''},
    {k:'calc', t:'|fₙ − f| ≤ 1/(en) + e⁻ⁿ/(1 − 1/e)', d:'x와 무관 → 0'},
    {k:'thm',  t:'유한구간 고른수렴 → 적분·극한 교환', d:''},
    {k:'goal', t:'∫₀¹ f = [ln(eˣ − x)]₀¹ = ln(e − 1)', d:''}
  ],
  concepts:[C.geom, C.unif, C.intlim, C.ftc],
  methods:[
    {name:'등비급수로 정리 → sup으로 누르기', steps:[
      {t:'합 정리', b:R`$x^k(e^{-kx}-e^{-(k+1)x})=(xe^{-x})^k(1-e^{-x})$. $r=xe^{-x}$라 두면
$$\sum_{k=0}^{n-1}r^k(1-e^{-x})=(1-e^{-x})\frac{1-r^n}{1-r}\quad(r<1)$$`},
      {t:R`$r$의 범위`, b:R`$\varphi(x)=xe^{-x}$, $\varphi'=(1-x)e^{-x}$ → $x=1$에서 최대 $\frac1e$. 그래서 $0\le r\le\frac1e$, $\frac1{1-r}\le\frac{1}{1-1/e}=\frac e{e-1}$.`},
      {t:'점별극한', b:R`$f(x)=\frac{1-e^{-x}}{1-xe^{-x}}=\frac{e^x-1}{e^x-x}$ ($x=0$에서도 $f_n(0)=0=f(0)$).`},
      {t:'차이 누르기', b:R`$$|f_n(x)-f(x)|\le\frac{x}{1+e^{nx}}+\frac{(1-e^{-x})r^n}{1-r}$$ $$\le xe^{-nx}+\frac{e}{e-1}e^{-n}$$
$xe^{-nx}$은 $x=\frac1n$에서 최대 $\frac1{en}$. 따라서 $\sup_{x\ge0}|f_n-f|\le\frac1{en}+\frac{e^{1-n}}{e-1}\to0$ → **고른수렴**.`,
       why:R`고른수렴은 "$x$가 들어가지 않은 상한"을 만들면 끝이에요. $r^n$은 $r\le\frac1e$ 덕분에, $\frac x{1+e^{nx}}$는 미분해서 최댓값을 구해 $x$를 없앴어요.`},
      {t:'적분 극한', b:R`$[0,1]$에서도 고른수렴이므로
$$\lim\int_0^1f_n=\int_0^1\frac{e^x-1}{e^x-x}dx$$ $$=\Big[\ln(e^x-x)\Big]_0^1=\ln(e-1)$$`}
    ]}
  ],
  answer:R`고른수렴함, $\displaystyle\lim\int_0^1f_n=\ln(e-1)$`,
  half:[R`**등비급수로 합 정리 + $0\le xe^{-x}\le\frac1e$** → $x$와 무관한 상한.`, R`**$\frac{e^x-1}{e^x-x}$의 적분 = $\ln(e^x-x)$** → $\ln(e-1)$.`],
  traps:[R`(기존 앱 답에는 적분값이 빠져 있었어요 — 정답 $\ln(e-1)\approx0.541$, 수치로 $n=60$에서 $0.5416$ 확인.)`, R`$\frac x{1+e^{nx}}$를 그냥 "$\to0$"이라고만 쓰면 점별수렴만 보인 것. $\sup$을 구해야 해요.`]
},

// ═══════════════════════════════════════
'2020b9': {
  kind:'서술형',
  title:R`$g_n(x)=\int_0^x\{1+(x-y)^n\sin^n(xy)\}dy$의 고른수렴과 $\lim a_n$`,
  problem:R`자연수 $n$에 대하여 함수 $g_n:[0,1]\to\mathbb{R}$을
$$g_n(x)=\int_0^x\left\{1+(x-y)^n\sin^n(xy)\right\}dy$$
로 정의하고, $a_n=\displaystyle\int_0^1g_n(x)\,dx$라 하자. 함수열 $\{g_n\}$이 $[0,1]$에서 어떤 함수 $g$로 균등수렴(고른수렴, 평등수렴, uniform convergence)함을 보이고, $\displaystyle\lim_{n\to\infty}a_n$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$1$을 적분한 부분은 $x$. 나머지는 $|\sin|\le1$이라 $\le\int_0^x(x-y)^ndy=\frac{x^{n+1}}{n+1}\le\frac1{n+1}$. 그래서 $g_n\rightrightarrows g(x)=x$, $\lim a_n=\int_0^1x\,dx=\frac12$.`,
  flow:[
    {k:'calc', t:'gₙ(x) = x + ∫₀ˣ (x − y)ⁿ sinⁿ(xy) dy', d:''},
    {k:'calc', t:'|나머지| ≤ ∫₀ˣ (x − y)ⁿ dy = xⁿ⁺¹/(n+1) ≤ 1/(n+1)', d:'x와 무관'},
    {k:'thm',  t:'sup |gₙ − x| → 0 → 고른수렴', d:''},
    {k:'goal', t:'lim aₙ = ∫₀¹ x dx = 1/2', d:''}
  ],
  concepts:[C.unif, C.intlim],
  methods:[
    {name:'적분 부등식', steps:[
      {t:'쪼개기', b:R`$g_n(x)=\int_0^x1\,dy+\int_0^x(x-y)^n\sin^n(xy)\,dy=x+R_n(x)$.`},
      {t:'나머지 누르기', b:R`$0\le y\le x\le1$에서 $|\sin^n(xy)|\le1$, $(x-y)^n\ge0$:
$$|R_n(x)|\le\int_0^x(x-y)^ndy=\frac{x^{n+1}}{n+1}\le\frac1{n+1}$$
그래서 $\sup_{[0,1]}|g_n(x)-x|\le\frac1{n+1}\to0$ → $g(x)=x$로 고른수렴.`},
      {t:R`$\lim a_n$`, b:R`$[0,1]$(유한구간)에서 고른수렴이므로 $\lim a_n=\int_0^1x\,dx=\frac12$.
(직접: $|a_n-\frac12|\le\int_0^1|R_n|\le\frac1{n+1}\to0$.)`}
    ]}
  ],
  answer:R`$g(x)=x$로 고른수렴, $\lim a_n=\frac12$`,
  half:[R`**$g_n=x+R_n$, $|R_n|\le\frac1{n+1}$** (상한에 $x$가 없어야 함).`, R`**고른수렴 → 적분 극한 교환** → $\frac12$.`],
  traps:[R`$\sin^n(xy)\to0$이라서 0이라고 쓰면 안 돼요: $\sin$ 값이 1에 가까우면 $\sin^n$은 0으로 안 가요. $(x-y)^n$ 쪽을 써야 해요.`]
},

// ═══════════════════════════════════════
'2019a11': {
  kind:'서술형',
  title:R`$h(x)=\int_0^1\frac{x^2}{x^4+t^2}dt$의 $x\to0$ 극한, 리만합 $h_n$의 고른수렴 판별`,
  problem:R`함수 $h:\mathbb{R}\to\mathbb{R}$가
$$h(x)=\begin{cases}\displaystyle\int_0^1\frac{x^2}{x^4+t^2}\,dt,&x\neq0\\[4pt]0,&x=0\end{cases}$$
일 때, 극한값 $\displaystyle\lim_{x\to0}h(x)$를 풀이 과정과 함께 쓰시오.
또한 자연수 $n$에 대하여 함수 $h_n:\mathbb{R}\to\mathbb{R}$가
$$h_n(x)=\sum_{k=1}^n\frac{nx^2}{n^2x^4+k^2}$$
일 때, $\mathbb{R}$에서 함수열 $\{h_n\}$이 $h$로 평등수렴(균등수렴, 고른수렴, uniform convergence)하는지를 판별하고 그 이유를 쓰시오. [4점]`,
  idea: R`$\int_0^1\frac{x^2}{x^4+t^2}dt=\arctan\frac1{x^2}\to\frac\pi2$인데 $h(0)=0$ → **$h$는 0에서 불연속**. $h_n=\frac1n\sum\frac{x^2}{x^4+(k/n)^2}$은 리만합이라 $h$로 점별수렴하고, 각 $h_n$은 연속 → 고른수렴이면 $h$도 연속이어야 하므로 **고른수렴 아님**.`,
  flow:[
    {k:'calc', t:'x ≠ 0: h(x) = [arctan(t/x²)]₀¹ = arctan(1/x²)', d:''},
    {k:'calc', t:'x → 0: 1/x² → ∞ → h → π/2', d:'h(0) = 0 → 불연속'},
    {k:'thm',  t:'hₙ(x) = (1/n)Σ x²/(x⁴ + (k/n)²) = 리만합 → h(x)', d:'x = 0에서도 0 = 0'},
    {k:'thm',  t:'hₙ 연속 + 고른극한은 연속', d:'h 불연속 → 모순'},
    {k:'goal', t:'π/2, 고른수렴하지 않는다', d:''}
  ],
  concepts:[C.riemann, C.unifcont, C.unif],
  methods:[
    {name:'연속성으로 판별', steps:[
      {t:'극한값', b:R`$x\neq0$: $\int_0^1\frac{x^2}{x^4+t^2}dt=\Big[\arctan\frac t{x^2}\Big]_0^1=\arctan\frac1{x^2}$. $x\to0$이면 $\frac1{x^2}\to\infty$ → $\lim_{x\to0}h(x)=\frac\pi2$.`},
      {t:'점별수렴', b:R`$h_n(x)=\frac1n\sum_{k=1}^n\frac{x^2}{x^4+(k/n)^2}$은 $t\mapsto\frac{x^2}{x^4+t^2}$의 $[0,1]$ 리만합 → $x\neq0$에서 $h(x)$로 수렴. $x=0$: $h_n(0)=0=h(0)$.`},
      {t:'판별', b:R`각 $h_n$은 분모가 $\ge k^2>0$인 유리함수들의 합이라 $\mathbb{R}$에서 연속. 만약 $h_n\rightrightarrows h$이면 $h$도 연속이어야 하지만 $\lim_{x\to0}h(x)=\frac\pi2\neq0=h(0)$. 따라서 **고른수렴하지 않는다**.`}
    ]}
  ],
  answer:R`$\displaystyle\lim_{x\to0}h(x)=\frac\pi2$, $\{h_n\}$은 $h$로 고른수렴하지 않는다`,
  half:[R`**$h(x)=\arctan\frac1{x^2}$ → $\frac\pi2$** (0에서 불연속).`, R`**$h_n$ 연속 + 고른극한은 연속 → 모순** → 고른수렴 아님.`],
  traps:[R`$h_n$이 리만합이라 "$h$로 수렴하니 고른수렴"이라고 결론 내는 실수 — 점별수렴과 고른수렴은 달라요.`]
},

// ═══════════════════════════════════════
'2018a3': {
  kind:'기입형',
  title:R`삼각형 모양 $f_n$: $\lim\int_0^\infty f_n+\int_0^\infty\lim f_n$`,
  problem:R`자연수 $n$에 대하여 함수 $f_n:[0,\infty)\to\mathbb{R}$를
$$f_n(x)=\max\left\{0,\ \frac1n\left(1-\frac1n|x-2n|\right)\right\}$$
으로 정의할 때,
$$\lim_{n\to\infty}\int_0^\infty f_n(x)\,dx+\int_0^\infty\left(\lim_{n\to\infty}f_n(x)\right)dx$$
의 값을 구하시오. (단, $\max\{a,b\}$는 $a$와 $b$ 중 작지 않은 수이다.) [2점]`,
  idea: R`$f_n$은 꼭짓점 $(2n,\frac1n)$, 밑변 $[n,3n]$인 삼각형 → 넓이 $\frac12\cdot2n\cdot\frac1n=1$. 고정된 $x$는 결국 $n>x$가 되어 삼각형 밖 → $\lim f_n=0$. 합 $1+0=1$.`,
  flow:[
    {k:'calc', t:'fₙ > 0 ⇔ |x − 2n| < n ⇔ n < x < 3n', d:'높이 1/n'},
    {k:'calc', t:'∫ fₙ = ½ · 2n · 1/n = 1', d:'모든 n'},
    {k:'calc', t:'고정 x, n > x → fₙ(x) = 0', d:'lim fₙ = 0'},
    {k:'goal', t:'1 + 0 = 1', d:''}
  ],
  concepts:[C.intlim, C.unif],
  methods:[
    {name:'그림(삼각형 넓이)', steps:[
      {t:'모양', b:R`$\frac1n(1-\frac1n|x-2n|)>0$ ⟺ $|x-2n|<n$ ⟺ $n<x<3n$. 꼭짓점 $x=2n$에서 높이 $\frac1n$.`},
      {t:'넓이', b:R`$\int_0^\infty f_n=\frac12\times2n\times\frac1n=1$ → 극한도 1.`},
      {t:'점별극한', b:R`$x$ 고정, $n>x$이면 $x<n$이라 $f_n(x)=0$ → $\lim f_n(x)=0$ → 적분 0.`},
      {t:'답', b:R`$1+0=1$`}
    ]}
  ],
  answer:'$1$',
  check:[R`$\sup f_n=\frac1n\to0$이라 고른수렴인데도 적분 극한(1) ≠ 극한의 적분(0) — **무한구간**이라서 가능.`],
  traps:[R`"고른수렴이니 둘이 같다 → 0+0" 실수: 적분·극한 교환은 **유한구간**에서만 보장돼요.`]
},

// ═══════════════════════════════════════
'2017b4': {
  kind:'서술형',
  title:R`$g_n=2^n\{f(x+2^{-n})-f(x)\}$가 $[0,1]$에서 $f'$으로 고른수렴, $\lim\int_0^1g_n=f(1)-f(0)$`,
  problem:R`함수 $f:\mathbb{R}\to\mathbb{R}$는 미분가능하고 도함수 $f'$이 $\mathbb{R}$에서 연속이다. 자연수 $n$에 대하여 함수 $g_n$을
$$g_n(x)=2^n\left\{f(x+2^{-n})-f(x)\right\}$$
라 하자. 함수열 $\{g_n\}$이 닫힌구간 $[0,1]$에서 $f'$으로 평등수렴(균등수렴, 고른수렴, uniform convergence)함을 보이시오. 또한 $\displaystyle\lim_{n\to\infty}\int_0^1g_n(x)\,dx=f(1)-f(0)$임을 보이시오. [4점]`,
  idea: R`평균값 정리로 $g_n(x)=f'(c_n)$, $|c_n-x|<2^{-n}$. $f'$은 $[0,2]$에서 고른연속이니 $|f'(c_n)-f'(x)|<\varepsilon$이 $x$와 무관하게 성립 → 고른수렴. 그러면 적분과 극한을 바꿔 $\int_0^1f'=f(1)-f(0)$.`,
  flow:[
    {k:'thm',  t:'평균값 정리: gₙ(x) = f′(cₙ), x < cₙ < x + 2⁻ⁿ', d:''},
    {k:'thm',  t:'f′은 [0,2]에서 연속 → 고른연속', d:'ε에 대해 x와 무관한 δ'},
    {k:'calc', t:'2⁻ⁿ < δ이면 모든 x에서 |gₙ − f′| < ε', d:'고른수렴'},
    {k:'thm',  t:'고른수렴 → ∫ 극한 교환, 기본정리', d:''},
    {k:'goal', t:'lim ∫₀¹ gₙ = ∫₀¹ f′ = f(1) − f(0)', d:''}
  ],
  concepts:[C.mvt, C.ucont, C.unif, C.intlim, C.ftc],
  methods:[
    {name:'평균값 정리 + 고른연속', steps:[
      {t:'평균값 정리', b:R`$x\in[0,1]$마다 $c_n(x)\in(x,x+2^{-n})$가 있어 $g_n(x)=\frac{f(x+2^{-n})-f(x)}{2^{-n}}=f'(c_n(x))$.`},
      {t:'고른연속', b:R`$f'$은 닫힌구간 $[0,2]$에서 연속 → 고른연속: $\varepsilon>0$에 대해 $\delta>0$가 있어 $|s-t|<\delta$, $s,t\in[0,2]$이면 $|f'(s)-f'(t)|<\varepsilon$.`},
      {t:'고른수렴', b:R`$N$을 $2^{-N}<\delta$로 잡으면 $n\ge N$, 모든 $x\in[0,1]$에 대해 $|c_n(x)-x|<2^{-n}<\delta$ →
$$|g_n(x)-f'(x)|=|f'(c_n(x))-f'(x)|<\varepsilon$$
$N$이 $x$와 무관 → $g_n\rightrightarrows f'$ on $[0,1]$.`,
       why:R`$c_n$은 $x$마다 다르지만, 고른연속 덕분에 "$\delta$ 안이면 무조건 $\varepsilon$ 안"이라서 $x$를 신경 쓸 필요가 없어요. 그래서 $[0,1]$이 아니라 $x+2^{-n}$까지 덮는 $[0,2]$에서 고른연속을 써요.`},
      {t:'적분', b:R`$g_n$은 연속이고 $[0,1]$에서 고른수렴하므로 $\lim\int_0^1g_n=\int_0^1f'(x)dx=f(1)-f(0)$ ($f'$ 연속, 미적분 기본정리). ∎`}
    ]},
    {name:'적분 부분 직접 계산 (다른 풀이)', steps:[
      {t:'평행이동', b:R`$\int_0^1g_n=2^n\left(\int_{2^{-n}}^{1+2^{-n}}f-\int_0^1f\right)=2^n\int_1^{1+2^{-n}}f-2^n\int_0^{2^{-n}}f$.`},
      {t:'극한', b:R`$f$ 연속이니 적분의 평균값 정리로 각각 $f(1)$, $f(0)$로 수렴 → $f(1)-f(0)$.`}
    ]}
  ],
  answer:R`$g_n\rightrightarrows f'$ on $[0,1]$ (평균값 정리 + 고른연속), $\lim\int_0^1g_n=f(1)-f(0)$`,
  half:[R`**$g_n(x)=f'(c_n)$, $|c_n-x|<2^{-n}$** (평균값 정리).`, R`**$f'$이 $[0,2]$에서 고른연속** → $x$와 무관한 $N$.`],
  traps:[R`"$h\to0$이면 차분몫 → 도함수"는 **점별수렴**만 보여줘요. 고른수렴엔 고른연속이 꼭 필요.`, R`고른연속 구간을 $[0,1]$로 쓰면 $c_n$이 1을 넘을 수 있어 빈틈이 생겨요.`]
}

};
})();
