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
  mtest:{name:'바이어슈트라스 M-판정법',
    easy:R`각 항의 크기를 $x$와 상관없는 숫자 $M_n$으로 누를 수 있고 $\sum M_n$이 수렴하면, 함수항 급수는 고르게(그리고 절대) 수렴해요. 함수항 급수 고른수렴의 **기본 무기**.`,
    formal:R`$|f_n(x)|\le M_n$ ($\forall x\in E$), $\sum M_n<\infty$ ⇒ $\sum f_n$은 $E$에서 고른수렴(절대수렴).`,
    ex:R`$\left|\frac{\sin nx}{n^2}\right|\le\frac1{n^2}$, $\sum\frac1{n^2}<\infty$ → $\mathbb{R}$에서 고른수렴.`},
  termdiff:{name:'항별 미분 정리',
    easy:R`한 점에서라도 급수가 수렴하고, **도함수의 급수가 고르게 수렴**하면, 원래 급수도 고르게 수렴하고 미분과 합을 바꿔도 돼요.`,
    formal:R`$[a,b]$에서 $f_n$ 미분가능, $\sum f_n(x_0)$ 수렴, $\sum f_n'$ 고른수렴 ⇒ $\sum f_n$ 고른수렴, $\left(\sum f_n\right)'=\sum f_n'$.`,
    ex:R`$\sum\frac{\sin nx}{n^3}$: 도함수 급수 $\sum\frac{\cos nx}{n^2}$이 고른수렴 → 미분가능.`},
  lips:{name:'립시츠 조건 ⇒ 고른연속',
    easy:R`$|f(x)-f(y)|\le K|x-y|$이면 $\delta=\varepsilon/K$ 하나로 어디서나 통해요. 도함수가 유계이면 평균값 정리로 립시츠.`,
    formal:R`$|f(x)-f(y)|\le K|x-y|$ ⇒ 고른연속. $|f'|\le K$ ⇒ 립시츠 상수 $K$.`,
    ex:R`$|\tan^{-1}a-\tan^{-1}b|\le|a-b|$ (도함수 $\frac1{1+t^2}\le1$).`},
  taylorrem:{name:'테일러 나머지항 (라그랑주 꼴)',
    easy:R`$e^x$에서 앞의 $n$개 항을 빼고 남은 부분은 $\frac{e^c}{n!}x^n$ 꼴로, $n!$ 때문에 아주 빨리 작아져요.`,
    formal:R`$e^x-\sum_{k=0}^{n-1}\frac{x^k}{k!}=\frac{e^c}{n!}x^n$ ($c$는 0과 $x$ 사이). $[0,1]$에서 $\le\frac{e}{n!}$.`,
    ex:R`$\sum\frac e{n!}<\infty$ → M-판정법에 바로 사용.`},
  ivt:{name:'중간값 정리',
    easy:R`닫힌구간에서 연속인 함수는 끊어지지 않으니, 양 끝값 사이의 어떤 값도 반드시 지나가요. "부호가 바뀌면 그 사이에 0이 있다."`,
    formal:R`$f$가 $[a,b]$에서 연속, $f(a)<k<f(b)$ (또는 반대) ⇒ $\exists c\in(a,b)$: $f(c)=k$.`,
    ex:R`고정점: $g(x)=f(x)-x$의 부호 $g(0)\ge0\ge g(1)$ → $g(c)=0$.`},
  squeeze:{name:'조임 정리 (0으로 누르기)',
    easy:R`$|$함수$|\le$ (0으로 가는 것)이면 함수도 0으로 가요. 진동하는 $\cos\frac1x$ 같은 부분은 $|\cos|\le1$로 눌러요.`,
    formal:R`$|f(x)-L|\le g(x)\to0$ ⇒ $f(x)\to L$.`,
    ex:R`$|x^{1/3}\cos\frac1x|\le x^{1/3}\to0$.`},
  supp:{name:'상한의 성질 (근사 원소)',
    easy:R`$M$이 상한이면 $M$보다 조금만 작은 수 $M-\varepsilon$은 상계가 아니에요. 그래서 그보다 큰 원소가 꼭 있어요.`,
    formal:R`$M=\sup S$ ⟺ ① $\forall s\in S$, $s\le M$ ② $\forall\varepsilon>0\,\exists s\in S$: $s>M-\varepsilon$.`,
    ex:R`$\varepsilon=\frac1n$마다 $f(x_n)>M-\frac1n$인 $x_n$ 선택 → 수열 만들기.`},
  bw:{name:'볼차노–바이어슈트라스 + 수열 연속성',
    easy:R`유계인 수열은 수렴하는 부분수열을 가져요. 닫힌구간 안의 수열이면 극한도 그 구간 안. 그리고 연속이면 $x_n\to x$ ⇒ $f(x_n)\to f(x)$.`,
    formal:R`$\{x_n\}\subset[a,b]$ ⇒ $x_{n_k}\to x^*\in[a,b]$. $f$ 연속 ⟺ ($x_n\to x$ ⇒ $f(x_n)\to f(x)$).`,
    ex:R`최대최소 정리의 증명 뼈대: 상한 근사 수열 → 수렴 부분수열 → 연속성.`},
  diffq:{name:'미분계수의 정의 (차분몫)',
    easy:R`한 점에서 미분가능한지는 도함수 공식이 아니라 **정의** $\lim_{h\to0}\frac{f(a+h)-f(a)}h$로 직접 확인해요. 특히 조각으로 정의된 함수의 경계점.`,
    formal:R`$f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$. $f(0)=f'(0)=0$ ⟺ $\frac{f(x)}x\to0$.`,
    ex:R`$x^2\sin\frac1x$: $\left|\frac{x^2\sin(1/x)}x\right|\le|x|\to0$ → $f'(0)=0$. 그러나 $f'$은 0에서 불연속.`},
  monod:{name:'도함수 부호와 단조성 (평균값 정리의 결과)',
    easy:R`도함수가 항상 음수이면 함수는 계속 내려가니 같은 값을 두 번 가질 수 없어요 → 해가 많아야 하나.`,
    formal:R`$f'<0$ on 구간 ⇒ 순감소 (평균값 정리: $f(b)-f(a)=f'(c)(b-a)<0$).`,
    ex:R`$g=f(x)-x$, $g'=f'-1\le M-1<0$ → $g=0$의 해는 최대 1개.`},
  analytic:{name:'테일러급수로 같아지는 함수와 영점의 고립',
    easy:R`나머지항이 0으로 가면 함수 = 테일러급수. 그런 함수가 한 점으로 모이는 영점을 무한히 가지면 그 근처에서 통째로 0이에요.`,
    formal:R`$|R_n(x)|\to0$ ⇒ $f(x)=\sum\frac{f^{(n)}(c)}{n!}(x-c)^n$. 급수함수 $g$가 $x_n\to c$, $x_n\neq c$, $g(x_n)=0$ ⇒ $g\equiv0$ (수렴구간에서).`,
    ex:R`$\frac{n^2r^{n}}{n!}\to0$ (모든 $r$) — 계승이 다항식·지수를 이김.`},
  amgm:{name:'산술–기하 평균 부등식',
    easy:R`두 양수의 합은 곱의 제곱근의 2배 이상: $a+b\ge2\sqrt{ab}$. 지수 안의 $\frac1{x^2}+\frac{x^2}{s^2}$처럼 곱이 상수가 될 때 최솟값을 바로 줘요.`,
    formal:R`$a,b>0$ ⇒ $a+b\ge2\sqrt{ab}$, 등호 $a=b$.`,
    ex:R`$\frac1{x^2}+\frac{x^2}{s^2}\ge\frac2s$.`},
  contra:{name:'대우명제와 "또는"의 부정',
    easy:R`"$p\Rightarrow q$"와 대우 "$\neg q\Rightarrow\neg p$"는 참·거짓이 같아요. "모든 $x$에 대해 A이거나 B"의 부정은 "어떤 $x$에서 A도 아니고 B도 아님".`,
    formal:R`$\neg(\forall x,\ A(x)\lor B(x))\equiv\exists x,\ \neg A(x)\land\neg B(x)$.`,
    ex:R`"모든 $x$: $f\neq0$ 또는 $f'\neq0$"의 부정 = "어떤 $x$: $f(x)=0$ 그리고 $f'(x)=0$".`},
  radius:{name:'거듭제곱급수의 수렴반경과 끝점 판정',
    easy:R`비판정/근판정으로 반경 $R$을 구하고, **끝점 $x=\pm R$은 따로** 넣어서 확인해요(교대급수 판정, $p$-급수).`,
    formal:R`$\frac1R=\lim\left|\frac{a_{n+1}}{a_n}\right|$ 또는 $\limsup\sqrt[n]{|a_n|}$. $\sum\frac1{n^p}$: $p>1$ 수렴. 교대급수: $|a_n|$ 감소 $\to0$이면 수렴.`,
    ex:R`$\sum\frac{(-1)^nx^n}{5^n\sqrt n}$: $R=5$, $x=5$ 교대 수렴, $x=-5$ $\sum\frac1{\sqrt n}$ 발산 → $(-5,5]$.`},
  pwdiff:{name:'거듭제곱급수의 항별 미분과 계수 비교',
    easy:R`$\frac1{1-x}=\sum x^n$을 미분하면 $\frac1{(1-x)^2}$, $\frac2{(1-x)^3}$의 계수를 얻어요. 앞에 $x$를 곱하면 지수가 한 칸 밀려요.`,
    formal:R`$\frac1{(1-x)^3}=\sum_{n\ge0}\binom{n+2}2x^n$, $\frac{x(1+x)}{(1-x)^3}=\sum n^2x^n$ ($|x|<1$). 반경 안에서 항별 미분·적분 가능.`,
    ex:R`$x=\frac13$ 대입: $\sum\frac{n^2}{3^n}=\frac{\frac13\cdot\frac43}{(\frac23)^3}=\frac32$.`},
  intmvt:{name:'적분의 평균값 정리',
    easy:R`연속함수를 구간에서 적분한 값은 (구간 길이) × (그 구간 어딘가의 함숫값). 구간이 아주 짧으면 그 점은 시작점 근처예요.`,
    formal:R`$g$ 연속 ⇒ $\int_a^{a+h}g=h\,g(c)$, $c$는 $a$와 $a+h$ 사이. $h\to0$이면 $c\to a$.`,
    ex:R`$n\int_6^{6+\frac1n}\sqrt{1+t^2}dt=\sqrt{1+c_n^2}\to\sqrt{37}$.`},
  subseq:{name:'부분수열의 극한 (집적값)',
    easy:R`수열을 몇 개의 부분수열로 나눠서 각각 수렴하면, 수렴하는 부분수열의 극한은 그 값들뿐이에요.`,
    formal:R`$\mathbb N=\bigcup_{i=1}^kA_i$, 각 $\{x_n\}_{n\in A_i}\to L_i$ ⇒ 부분수열 극한의 집합 $=\{L_1,\dots,L_k\}$.`,
    ex:R`$\sin\frac{n\pi}2$: $n\equiv1,2,3,0\pmod4$ → $1,0,-1,0$.`},
  monobd:{name:'단조수렴 정리 + 수학적 귀납법',
    easy:R`점화식 수열은 ① 범위를 귀납법으로 가두고 ② 증가(감소)도 귀납법으로 보이면, "단조이고 유계 → 수렴".`,
    formal:R`$\{a_n\}$ 단조증가·위로 유계 ⇒ 수렴 ($\lim=\sup$). $g$가 증가함수면 $a_{n+1}=g(a_n)$은 $a_2-a_1$의 부호대로 단조.`,
    ex:R`$a_{n+1}=(2a_n^2+1)^{1/5}$, $g$ 증가, $a_2=3^{1/5}>a_1$ → 증가.`},
  pseries:{name:R`비교판정과 $p$-급수`,
    easy:R`$a_n$이 $\frac1{n^p}$과 같은 속도($c_1n^{-p}\le a_n\le c_2n^{-p}$)이면 $\sum a_n$은 $p>1$일 때만 수렴.`,
    formal:R`$0\le a_n\le b_n$, $\sum b_n<\infty$ ⇒ $\sum a_n<\infty$. $\sum n^{-p}$ 수렴 ⟺ $p>1$.`,
    ex:R`$a_n\asymp n^{-1/2}$ → $\sum a_n^\alpha$ 수렴 ⟺ $\frac\alpha2>1$.`},
  invder:{name:'역함수의 미분과 정의역(가지) 확인',
    easy:R`역함수의 도함수는 원래 함수 도함수의 역수: $g'(y)=\frac1{f'(g(y))}$. $\tan$의 역함수는 어느 구간을 택하느냐에 따라 $\arctan x$에 $\pi$의 정수배를 더한 꼴이에요.`,
    formal:R`$f=\tan$ on $(\frac\pi2,\frac{3\pi}2)$ ⇒ $g(x)=\pi+\arctan x$, $g'(x)=\frac1{1+x^2}$. $\lim n\{g(a+\frac kn)-g(a)\}=k\,g'(a)$.`,
    ex:R`$g(1)=\pi+\frac\pi4=\frac{5\pi}4$.`},
  improper:{name:R`이상적분 $\int_1^\infty r^tdt$의 수렴`,
    easy:R`밑 $r$이 1보다 작은 양수면 지수함수가 줄어들어 넓이가 유한, 1 이상이면 무한. $r=0$이면 피적분함수가 0.`,
    formal:R`$0<r<1$: $\int_1^\infty r^tdt=\left[\frac{r^t}{\ln r}\right]_1^\infty=-\frac{r}{\ln r}$. $r\ge1$: 발산.`,
    ex:R`$r=\frac12$: $\frac{1/2}{\ln2}$.`},
  paramd:{name:'매개변수 곡선의 기울기',
    easy:R`$x,y$가 둘 다 $t$의 함수면 접선 기울기는 $\frac{dy/dt}{dx/dt}$. 구간의 끝점은 $t$값으로 바꿔 생각해요.`,
    formal:R`$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}$ ($x'(t)\neq0$). 평균값 정리의 $c$는 $x$좌표로 답.`,
    ex:R`$x=4t-t^2$, $y=t^2+1$: $\frac{dy}{dx}=\frac{t}{2-t}$.`},
  absconv:{name:'급수 수렴 판정 모음 (절대수렴·극한비교·발산판정)',
    easy:R`① 절대수렴하면 수렴 ② $a_n\to0$이 아니면 발산 ③ 양항이면 같은 속도의 급수와 비교(극한비교) ④ 이상적분도 같은 원리.`,
    formal:R`$\sum|a_n|<\infty$ ⇒ $\sum a_n$ 수렴. $\frac{a_n}{b_n}\to L\in(0,\infty)$ ⇒ 같이 수렴/발산. $\lim a_n\neq0$ ⇒ 발산.`,
    ex:R`$e^{a_n}-1\sim a_n$, $\frac{x+1}{x\sqrt{x^4+1}}\sim\frac1{x^2}$, $\frac1{\ln x}>\frac1x$.`},
  darboux:{name:'도함수의 중간값 성질 (다르부 정리)',
    easy:R`도함수는 연속이 아닐 수 있지만, 중간값은 건너뛰지 않아요. 그래서 도함수가 단조이면 끊어질 수 없어 연속이에요.`,
    formal:R`$f$가 $[a,b]$에서 미분가능 ⇒ $f'$은 중간값 성질을 가짐. 단조함수의 불연속은 도약뿐 → 단조 도함수는 연속.`,
    ex:R`$x^2\sin\frac1x$: 도함수가 0에서 불연속(진동)이지만 도약은 없음.`},
  cauchymvt:{name:'코시 평균값 정리',
    easy:R`두 함수의 변화량 비율이 어느 한 점에서의 도함수 비율과 같아요. $g(x)=x^2$을 쓰면 $\frac{f(1)-f(0)}{1-0}=\frac{f'(c)}{2c}$.`,
    formal:R`$\{f(b)-f(a)\}g'(c)=\{g(b)-g(a)\}f'(c)$, $c\in(a,b)$.`,
    ex:R`$g(x)=x^2$, $[0,1]$: $f(1)-f(0)=\frac{f'(c)}{2c}$.`},
  cauchyseq:{name:'코시수열·상극한·부분수열',
    easy:R`수렴 ⟺ 코시수열. 유계인데 수렴 안 하면 서로 다른 극한을 갖는 부분수열이 둘 이상. 상극한은 "가장 큰 부분수열 극한" — 위쪽만 통제해요.`,
    formal:R`$\limsup a_n=L$ ⇒ $\forall\varepsilon$, $a_n>L+\varepsilon$은 유한개 (아래쪽 $a_n<L-\varepsilon$은 무한개일 수도).`,
    ex:R`$a_n=(-1)^n$: $\limsup=1$이지만 $a_n<0$인 항이 무한개.`},
  riemann2:{name:'리만 적분가능성과 미적분 기본정리의 조건',
    easy:R`연속이면 적분가능. 디리클레 함수(유리수 1, 무리수 0)는 적분 불가능. $F(x)=\int_0^xf$는 $f$가 **연속인 점에서만** 미분가능이 보장돼요.`,
    formal:R`$f$ 리만적분가능 ⇒ $F$ 연속(립시츠). $f$가 $x_0$에서 연속 ⇒ $F'(x_0)=f(x_0)$.`,
    ex:R`$f=\mathbf 1_{[1/2,1]}$: $F=\max(x-\frac12,0)$은 $\frac12$에서 미분 불가.`},
};

window.V2C = window.V2C || {}; window.V2C['해석학'] = C;
window.V2['해석학'] = {

// ═══════════════════════════════════════
'2024b10': {
  kind:'서술형',
  title:R`$f_n=\frac{x}{1+e^{nx}}+\sum_{k=0}^{n-1}x^k(e^{-kx}-e^{-(k+1)x})$의 고른수렴과 $\lim\int_0^1f_n$`,
  problem:R`자연수 $n$에 대하여 함수 $f_n:[0,\infty)\to\mathbb{R}$이
$$f_n(x)=\frac{x}{1+e^{nx}}+\sum_{k=0}^{n-1}x^k\left(e^{-kx}-e^{-(k+1)x}\right)$$일 때, 함수열 $\{f_n\}$이 $[0,\infty)$에서 고른수렴(평등수렴, 균등수렴, uniform convergence)함을 보이시오. 또한, $\displaystyle\lim_{n\to\infty}\int_0^1f_n(x)\,dx$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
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
      {t:'합 정리', b:R`$x^k(e^{-kx}-e^{-(k+1)x})=(xe^{-x})^k(1-e^{-x})$이므로 $r=xe^{-x}$라 하면, $r<1$일 때 등비급수의 부분합 공식에 의하여
$$\sum_{k=0}^{n-1}r^k(1-e^{-x})=(1-e^{-x})\frac{1-r^n}{1-r}$$이다.`},
      {t:R`$r$의 범위`, b:R`$\varphi(x)=xe^{-x}$라 하면 $\varphi'(x)=(1-x)e^{-x}$이므로 $\varphi$는 $x=1$에서 최댓값 $\frac1e$를 가진다. 따라서 $0\le r\le\frac1e$이고
$$\frac1{1-r}\le\frac{1}{1-1/e}=\frac e{e-1}$$이다.`},
      {t:'점별극한', b:R`$x>0$이면 $\frac{x}{1+e^{nx}}\to0$, $r^n\to0$이므로 점별극한은
$$f(x)=\frac{1-e^{-x}}{1-xe^{-x}}=\frac{e^x-1}{e^x-x}$$이다. $x=0$에서도 $f_n(0)=0=f(0)$이다.`},
      {t:'차이 누르기', b:R`$x\ge0$에서 $1+e^{nx}\ge e^{nx}$, $1-e^{-x}\le1$, $r\le\frac1e$이므로
$$|f_n(x)-f(x)|\le\frac{x}{1+e^{nx}}+\frac{(1-e^{-x})r^n}{1-r}\le xe^{-nx}+\frac{e}{e-1}e^{-n}$$이다. $xe^{-nx}$은 $x=\frac1n$에서 최댓값 $\frac1{en}$을 가지므로
$$\sup_{x\ge0}|f_n(x)-f(x)|\le\frac1{en}+\frac{e^{1-n}}{e-1}\to0$$이다. 따라서 $\{f_n\}$은 $[0,\infty)$에서 $f$로 **고른수렴**한다.`,
       why:R`고른수렴은 "$x$가 들어가지 않은 상한"을 만들면 끝이에요. $r^n$은 $r\le\frac1e$ 덕분에, $\frac x{1+e^{nx}}$는 미분해서 최댓값을 구해 $x$를 없앴어요.`},
      {t:'적분 극한', b:R`$\{f_n\}$은 유계구간 $[0,1]$에서도 고른수렴하므로 적분과 극한의 순서를 바꿀 수 있다. 따라서
$$\lim_{n\to\infty}\int_0^1f_n(x)\,dx=\int_0^1\frac{e^x-1}{e^x-x}dx=\Big[\ln(e^x-x)\Big]_0^1=\ln(e-1)$$이다.`}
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
$$g_n(x)=\int_0^x\left\{1+(x-y)^n\sin^n(xy)\right\}dy$$로 정의하고, $a_n=\displaystyle\int_0^1g_n(x)\,dx$라 하자. 함수열 $\{g_n\}$이 $[0,1]$에서 어떤 함수 $g$로 균등수렴(고른수렴, 평등수렴, uniform convergence)함을 보이고, $\displaystyle\lim_{n\to\infty}a_n$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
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
      {t:'쪼개기', b:R`$g_n(x)=\int_0^x1\,dy+\int_0^x(x-y)^n\sin^n(xy)\,dy$이므로 $R_n(x)=\int_0^x(x-y)^n\sin^n(xy)\,dy$라 하면 $g_n(x)=x+R_n(x)$이다.`},
      {t:'나머지 누르기', b:R`$0\le y\le x\le1$에서 $|\sin^n(xy)|\le1$이고 $(x-y)^n\ge0$이므로
$$|R_n(x)|\le\int_0^x(x-y)^ndy=\frac{x^{n+1}}{n+1}\le\frac1{n+1}$$이다. 따라서 $\sup_{[0,1]}|g_n(x)-x|\le\frac1{n+1}\to0$이고, $\{g_n\}$은 $g(x)=x$로 고른수렴한다.`,
       why:R`고른수렴을 보이려면 $x$가 없는 상한이 필요해요. $\sin^n$은 0으로 안 갈 수도 있어서, 확실히 작아지는 $(x-y)^n$ 쪽을 이용해 적분 상한을 만들었어요.`},
      {t:R`$\lim a_n$`, b:R`유계구간 $[0,1]$에서 고른수렴하므로 $\lim_{n\to\infty}a_n=\int_0^1x\,dx=\frac12$이다. (직접 확인하면 $|a_n-\frac12|\le\int_0^1|R_n|\le\frac1{n+1}\to0$이다.)`}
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
$$h(x)=\begin{cases}\displaystyle\int_0^1\frac{x^2}{x^4+t^2}\,dt,&x\neq0\\[4pt]0,&x=0\end{cases}$$일 때, 극한값 $\displaystyle\lim_{x\to0}h(x)$를 풀이 과정과 함께 쓰시오.
또한 자연수 $n$에 대하여 함수 $h_n:\mathbb{R}\to\mathbb{R}$가
$$h_n(x)=\sum_{k=1}^n\frac{nx^2}{n^2x^4+k^2}$$일 때, $\mathbb{R}$에서 함수열 $\{h_n\}$이 $h$로 평등수렴(균등수렴, 고른수렴, uniform convergence)하는지를 판별하고 그 이유를 쓰시오. [4점]`,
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
      {t:'극한값', b:R`$x\neq0$이면
$$h(x)=\int_0^1\frac{x^2}{x^4+t^2}dt=\Big[\arctan\frac t{x^2}\Big]_0^1=\arctan\frac1{x^2}$$이다. $x\to0$이면 $\frac1{x^2}\to\infty$이므로 $\lim_{x\to0}h(x)=\frac\pi2$이다.`},
      {t:'점별수렴', b:R`$h_n(x)=\frac1n\sum_{k=1}^n\frac{x^2}{x^4+(k/n)^2}$은 $[0,1]$에서 연속인 함수 $t\mapsto\frac{x^2}{x^4+t^2}$의 리만합이므로, $x\neq0$에서 $h_n(x)\to h(x)$이다. $x=0$이면 $h_n(0)=0=h(0)$이다. 따라서 $\{h_n\}$은 $\mathbb R$에서 $h$로 점별수렴한다.`},
      {t:'판별', b:R`각 $h_n$은 분모가 $k^2$ 이상인 유리함수들의 합이므로 $\mathbb{R}$에서 연속이다. 만약 $\{h_n\}$이 $h$로 고른수렴한다면 연속함수열의 고른극한인 $h$도 연속이어야 한다. 그러나 $\lim_{x\to0}h(x)=\frac\pi2\neq0=h(0)$이므로 $h$는 $0$에서 불연속이다. 따라서 $\{h_n\}$은 $\mathbb R$에서 **고른수렴하지 않는다**.`,
       why:R`고른수렴 아님을 보이는 가장 빠른 길은 '연속함수들의 고른극한은 연속'의 대우예요. 극한함수가 끊어져 있으면 바로 끝나요.`}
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
$$f_n(x)=\max\left\{0,\ \frac1n\left(1-\frac1n|x-2n|\right)\right\}$$으로 정의할 때,
$$\lim_{n\to\infty}\int_0^\infty f_n(x)\,dx+\int_0^\infty\left(\lim_{n\to\infty}f_n(x)\right)dx$$의 값을 구하시오. (단, $\max\{a,b\}$는 $a$와 $b$ 중 작지 않은 수이다.) [2점]`,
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
      {t:'모양', b:R`$\frac1n(1-\frac1n|x-2n|)>0$인 것은 $|x-2n|<n$, 즉 $n<x<3n$인 것과 동치이다. 따라서 $f_n$의 그래프는 밑변이 $[n,3n]$이고 $x=2n$에서 높이가 $\frac1n$인 삼각형이다.`},
      {t:'넓이', b:R`따라서 $\int_0^\infty f_n(x)\,dx=\frac12\times2n\times\frac1n=1$이고, $\lim_{n\to\infty}\int_0^\infty f_n(x)\,dx=1$이다.`,
       why:R`이 삼각형은 점점 낮아지지만(높이 $\frac1n$) 옆으로 넓어져서(밑변 $2n$) 넓이가 계속 1이에요. 무한구간에서는 고른수렴해도 적분이 보존되지 않는 대표 예예요.`},
      {t:'점별극한', b:R`$x\ge0$을 고정하면 $n>x$일 때 $x<n$이므로 $f_n(x)=0$이다. 따라서 $\lim_{n\to\infty}f_n(x)=0$이고 $\int_0^\infty\left(\lim_{n\to\infty}f_n(x)\right)dx=0$이다.`},
      {t:'답', b:R`따라서 구하는 값은 $1+0=1$이다.`}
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
$$g_n(x)=2^n\left\{f(x+2^{-n})-f(x)\right\}$$라 하자. 함수열 $\{g_n\}$이 닫힌구간 $[0,1]$에서 $f'$으로 평등수렴(균등수렴, 고른수렴, uniform convergence)함을 보이시오. 또한 $\displaystyle\lim_{n\to\infty}\int_0^1g_n(x)\,dx=f(1)-f(0)$임을 보이시오. [4점]`,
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
      {t:'평균값 정리', b:R`각 $x\in[0,1]$에 대하여 $f$는 $[x,x+2^{-n}]$에서 미분가능하므로, 평균값 정리에 의하여
$$g_n(x)=\frac{f(x+2^{-n})-f(x)}{2^{-n}}=f'(c_n(x))$$인 $c_n(x)\in(x,x+2^{-n})$가 존재한다.`},
      {t:'고른연속', b:R`$f'$은 닫힌구간 $[0,2]$에서 연속이므로 고른연속이다. 즉 임의의 $\varepsilon>0$에 대하여 $\delta>0$가 존재하여, $s,t\in[0,2]$이고 $|s-t|<\delta$이면 $|f'(s)-f'(t)|<\varepsilon$이다.`},
      {t:'고른수렴', b:R`$2^{-N}<\delta$인 자연수 $N$을 택하자. $n\ge N$이면 모든 $x\in[0,1]$에 대하여 $|c_n(x)-x|<2^{-n}<\delta$이므로
$$|g_n(x)-f'(x)|=|f'(c_n(x))-f'(x)|<\varepsilon$$이다. $N$은 $x$에 무관하므로 $\{g_n\}$은 $[0,1]$에서 $f'$으로 고른수렴한다.`,
       why:R`$c_n$은 $x$마다 다르지만, 고른연속 덕분에 "$\delta$ 안이면 무조건 $\varepsilon$ 안"이라서 $x$를 신경 쓸 필요가 없어요. 그래서 $[0,1]$이 아니라 $x+2^{-n}$까지 덮는 $[0,2]$에서 고른연속을 써요.`},
      {t:'적분', b:R`$g_n$은 연속이고 $[0,1]$에서 $f'$으로 고른수렴하므로 적분과 극한의 순서를 바꿀 수 있다. $f'$이 연속이므로 미적분학의 기본정리에 의하여
$$\lim_{n\to\infty}\int_0^1g_n(x)\,dx=\int_0^1f'(x)\,dx=f(1)-f(0)$$이다. ∎`}
    ]},
    {name:'적분 부분 직접 계산 (다른 풀이)', steps:[
      {t:'평행이동', b:R`적분 구간을 평행이동하면
$$\int_0^1g_n=2^n\left(\int_{2^{-n}}^{1+2^{-n}}f-\int_0^1f\right)=2^n\int_1^{1+2^{-n}}f-2^n\int_0^{2^{-n}}f$$이다.`},
      {t:'극한', b:R`$f$가 연속이므로 적분의 평균값 정리에 의하여 $2^n\int_1^{1+2^{-n}}f\to f(1)$, $2^n\int_0^{2^{-n}}f\to f(0)$이다. 따라서 $\lim\int_0^1g_n=f(1)-f(0)$이다.`}
    ]}
  ],
  answer:R`$g_n\rightrightarrows f'$ on $[0,1]$ (평균값 정리 + 고른연속), $\lim\int_0^1g_n=f(1)-f(0)$`,
  half:[R`**$g_n(x)=f'(c_n)$, $|c_n-x|<2^{-n}$** (평균값 정리).`, R`**$f'$이 $[0,2]$에서 고른연속** → $x$와 무관한 $N$.`],
  traps:[R`"$h\to0$이면 차분몫 → 도함수"는 **점별수렴**만 보여줘요. 고른수렴엔 고른연속이 꼭 필요.`, R`고른연속 구간을 $[0,1]$로 쓰면 $c_n$이 1을 넘을 수 있어 빈틈이 생겨요.`]
},

// ═══════════════════════════════════════
'2027a10': {
  isNew:true, year:2027, type:'전공A', cat:'uniform', pts:4,
  kind:'서술형',
  title:R`$n^\alpha\sin^2\frac{\pi(x-n^7)}{n^7}$: $f_n$ 고른수렴 ✗, $f_n'$ 고른수렴 ○인 $\alpha$, $\alpha=4$일 때 $\sum f_n'$`,
  problem:R`실수 $\alpha$와 자연수 $n$에 대하여 함수 $f_n:(0,\infty)\to\mathbb{R}$을
$$f_n(x)=\begin{cases}0,&0<x\le n^7\\[2pt] n^\alpha\sin^2\left(\dfrac{\pi(x-n^7)}{n^7}\right),&n^7<x\le2n^7\\[2pt] 0,&x>2n^7\end{cases}$$으로 정의하자. 함수열 $\{f_n\}$은 구간 $(0,\infty)$에서 고른수렴(평등수렴, 균등수렴, uniform convergence)하지 않고 함수열 $\{f_n'\}$은 구간 $(0,\infty)$에서 고른수렴하도록 하는 $\alpha$의 범위를 풀이 과정과 함께 쓰시오. 또한 $\alpha=4$일 때 함수항 급수 $\displaystyle\sum_{n=1}^\infty f_n'(x)$가 구간 $(0,\infty)$에서 고른수렴하는지 판별하고, 그 이유를 쓰시오. [4점]`,
  idea: R`$x$ 고정이면 결국 $x\le n^7$ → $f_n(x)=0$, $f_n'(x)=0$: 점별극한은 둘 다 0. 고른수렴은 최댓값으로 판정: $\sup f_n=n^\alpha$ (가운데에서 $\sin^2=1$) → 고른수렴 ✗ ⟺ $\alpha\ge0$. $f_n'=\frac{\pi n^\alpha}{n^7}\sin\frac{2\pi(x-n^7)}{n^7}$, $\sup|f_n'|=\pi n^{\alpha-7}$ → 고른수렴 ⟺ $\alpha<7$. 답 $0\le\alpha<7$. $\alpha=4$: $|f_n'|\le\frac\pi{n^3}$, M-판정법 → 고른수렴.`,
  flow:[
    {k:'calc', t:'x 고정, n⁷ ≥ x → fₙ(x) = fₙ′(x) = 0', d:'점별극한 0'},
    {k:'calc', t:'sup fₙ = nᵅ (x = 3n⁷/2)', d:'고른수렴 ✗ ⇔ α ≥ 0'},
    {k:'calc', t:'fₙ′ = π n^(α−7) sin(2π(x − n⁷)/n⁷)', d:'양 끝점에서도 미분가능(값 0)'},
    {k:'calc', t:'sup |fₙ′| = π n^(α−7)', d:'고른수렴 ⇔ α < 7'},
    {k:'thm',  t:'α = 4: |fₙ′| ≤ π/n³, Σ π/n³ < ∞', d:'M-판정법'},
    {k:'goal', t:'0 ≤ α < 7, Σ fₙ′ 고른수렴', d:''}
  ],
  concepts:[C.unif, C.mtest],
  methods:[
    {name:'sup 계산', steps:[
      {t:'점별극한', b:R`$x>0$을 고정하면 $n^7\ge x$인 모든 $n$에 대하여 $f_n(x)=0$이므로 $\lim_{n\to\infty}f_n(x)=0$이다. 같은 이유로 $\lim_{n\to\infty}f_n'(x)=0$이다. 따라서 두 함수열의 점별극한은 모두 0이다.`},
      {t:R`$f_n$ 고른수렴 ✗`, b:R`$x=\frac32n^7$에서 $\sin^2\frac\pi2=1$이므로 $\sup_{x>0}|f_n(x)-0|=n^\alpha$이다. 따라서 $\{f_n\}$이 고른수렴하는 것은 $n^\alpha\to0$, 즉 $\alpha<0$인 것과 동치이고, 고른수렴하지 않을 조건은 $\alpha\ge0$이다.`},
      {t:R`$f_n'$`, b:R`$\theta=\frac{\pi(x-n^7)}{n^7}$라 하면 $n^7<x<2n^7$에서
$$f_n'(x)=n^\alpha\cdot2\sin\theta\cos\theta\cdot\frac\pi{n^7}=\frac{\pi n^\alpha}{n^7}\sin2\theta$$이다. 끝점 $x=n^7,2n^7$에서는 좌우 미분계수가 모두 0이므로 미분가능하고, 그 밖에서는 $f_n'=0$이다. $\sin2\theta=\pm1$인 점이 있으므로 $\sup|f_n'|=\pi n^{\alpha-7}$이고, 이것이 0으로 수렴하는 것은 $\alpha<7$인 것과 동치이다.`,
       why:R`$\sin^2$의 미분 $2\sin\cos=\sin2\theta$에 안쪽 미분 $\frac\pi{n^7}$이 곱해져서 높이가 $n^7$만큼 줄어요. 그래서 $f_n$은 고르게 안 가도 $f_n'$은 고르게 갈 수 있어요.`},
      {t:'범위', b:R`따라서 $\{f_n\}$은 고른수렴하지 않고 $\{f_n'\}$은 고른수렴하는 $\alpha$의 범위는 $0\le\alpha<7$이다.`},
      {t:R`$\alpha=4$의 급수`, b:R`$\alpha=4$이면 모든 $x>0$에 대하여 $|f_n'(x)|\le\pi n^{-3}$이고 $\sum\frac\pi{n^3}<\infty$이다. 따라서 바이어슈트라스 M-판정법에 의하여 $\sum f_n'$은 $(0,\infty)$에서 **고른수렴**한다.`}
    ]}
  ],
  answer:R`$0\le\alpha<7$; $\alpha=4$이면 $|f_n'|\le\frac\pi{n^3}$이므로 $\sum f_n'$은 고른수렴`,
  half:[R`**$\sup f_n=n^\alpha$, $\sup|f_n'|=\pi n^{\alpha-7}$** → $0\le\alpha<7$.`, R`**M-판정법 ($M_n=\pi/n^3$)** → 고른수렴.`],
  traps:[R`$\alpha=0$을 빼먹기 쉬워요: $\sup f_n=1$이라 0으로 안 가므로 **고른수렴 아님** → 포함.`, R`$f_n'$의 높이를 $n^\alpha$로 착각하는 실수(안쪽 미분 $\frac\pi{n^7}$).`]
},

// ═══════════════════════════════════════
'2026a10': {
  kind:'서술형',
  title:R`$\sum\frac{x^4+\sqrt nx^3}{n(x^2+2\sqrt nx+2n)}$: $[-L,L]$ 고른수렴, $\mathbb{R}$에서 연속`,
  problem:R`자연수 $n$에 대하여 함수 $f_n:\mathbb{R}\to\mathbb{R}$을
$$f_n(x)=\frac{x^4+\sqrt n\,x^3}{n(x^2+2\sqrt n\,x+2n)}$$으로 정의하자. 모든 양의 실수 $L$에 대하여 함수항 급수 $\displaystyle\sum_{n=1}^\infty f_n(x)$가 닫힌구간 $[-L,L]$에서 고른수렴(평등수렴, 균등수렴, uniform convergence)하는지 판별하고 그 이유를 쓰시오. 또한 $\displaystyle\sum_{n=1}^\infty f_n(x)$가 $\mathbb{R}$에서 연속인지 판별하고 그 이유를 쓰시오. [4점]`,
  idea: R`분모 $x^2+2\sqrt nx+2n=(x+\sqrt n)^2+n\ge n$ → $|f_n|\le\frac{L^4+\sqrt nL^3}{n^2}\le\frac{L^4+L^3}{n^{3/2}}$. M-판정법 → $[-L,L]$에서 고른수렴. 연속은 국소적 성질: 어떤 $x_0$든 $[-L,L]$ 안에 들어가니 거기서 연속 → $\mathbb{R}$ 전체 연속.`,
  flow:[
    {k:'calc', t:'분모 = (x + √n)² + n ≥ n > 0', d:'완전제곱'},
    {k:'calc', t:'|fₙ| ≤ (L⁴ + √n L³)/n² ≤ (L⁴ + L³)/n^(3/2)', d:''},
    {k:'thm',  t:'Σ 1/n^(3/2) < ∞ → M-판정법', d:'[−L, L]에서 고른수렴'},
    {k:'thm',  t:'fₙ 연속 + 고른수렴 → 합 연속 (on [−L, L])', d:''},
    {k:'goal', t:'임의 x₀ ∈ [−L, L]로 → ℝ에서 연속', d:''}
  ],
  concepts:[C.mtest, C.unifcont],
  methods:[
    {name:'완전제곱 + M-판정법', steps:[
      {t:'분모', b:R`$x^2+2\sqrt nx+2n=(x+\sqrt n)^2+n\ge n>0$이므로 분모는 0이 되지 않고, $f_n$은 $\mathbb{R}$에서 연속이다.`},
      {t:'누르기', b:R`$|x|\le L$이면
$$|f_n(x)|\le\frac{L^4+\sqrt nL^3}{n\cdot n}=\frac{L^4}{n^2}+\frac{L^3}{n^{3/2}}\le\frac{L^4+L^3}{n^{3/2}}=M_n$$이다. $\sum M_n=(L^4+L^3)\sum n^{-3/2}<\infty$이므로 바이어슈트라스 M-판정법에 의하여 $\sum f_n$은 $[-L,L]$에서 **고른수렴**한다.`},
      {t:'연속', b:R`임의의 $x_0\in\mathbb{R}$에 대하여 $L>|x_0|$인 $L$을 택하자. $\sum f_n$은 $[-L,L]$에서 연속함수들의 고른수렴 급수이므로 그 합 $S$는 $[-L,L]$에서 연속이고, 특히 $x_0$에서 연속이다. $x_0$는 임의이므로 $S$는 $\mathbb{R}$에서 **연속**이다.`,
       why:R`$\mathbb{R}$ 전체에서 고른수렴은 아닐 수 있어요($x$가 커지면 상한이 커짐). 그래도 연속성은 "그 점 근처"만 보면 되니까 유계구간마다 고른수렴이면 충분해요.`}
    ]}
  ],
  answer:R`모든 $L>0$에 대해 $[-L,L]$에서 고른수렴, 합은 $\mathbb{R}$에서 연속`,
  half:[R`**분모 $\ge n$ → $|f_n|\le\frac{L^4+L^3}{n^{3/2}}$** + M-판정법.`, R`**국소적으로 $[-L,L]$에서 고른수렴 → 연속**.`],
  traps:[R`분모를 $2n$으로 누르면 $x<0$일 때 틀려요($2\sqrt nx$가 음수). 완전제곱으로 $\ge n$을 써야 안전.`, R`$\mathbb{R}$ 전체 고른수렴을 주장하면 틀린 근거가 돼요.`]
},

// ═══════════════════════════════════════
'2025b10': {
  kind:'서술형',
  title:R`조각 정의 $f_n$ (직선 + 사인 한 주기): $\sum f_n$ 고른수렴, $\sum\int_0^\infty f_n$`,
  problem:R`자연수 $n$에 대하여 함수 $f_n:[0,\infty)\to\mathbb{R}$이
$$f_n(x)=\begin{cases}-\dfrac{x}{\{n\ln(2n)\}^2}+\dfrac{1}{n^2\ln(2n)},&0\le x\le\ln(2n)\\[6pt]\dfrac1{n^2}\sin\left(\dfrac{2\pi x}{\ln(2n)}\right),&\ln(2n)<x\le2\ln(2n)\\[6pt]0,&x>2\ln(2n)\end{cases}$$일 때, 함수항 급수 $\displaystyle\sum_{n=1}^\infty f_n(x)$가 $[0,\infty)$에서 고른수렴(평등수렴, 균등수렴, uniform convergence)함을 보이시오.
또한 $a_n=\displaystyle\int_0^\infty f_n(x)\,dx$라고 할 때, 급수 $\displaystyle\sum_{n=1}^\infty a_n$의 값을 풀이 과정과 함께 쓰시오. (단, $\displaystyle\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}6$이다.) [4점]`,
  idea: R`첫 조각은 $(0,\frac1{n^2\ln2n})$에서 $(\ln2n,0)$으로 내려가는 직선 → 넓이 $\frac12\cdot\ln2n\cdot\frac1{n^2\ln2n}=\frac1{2n^2}$. 둘째 조각은 사인 **한 주기** → 넓이 0. 크기는 $|f_n|\le\frac1{n^2\ln2}$ → M-판정법. $\sum a_n=\frac12\cdot\frac{\pi^2}6=\frac{\pi^2}{12}$.`,
  flow:[
    {k:'calc', t:'첫 조각: x = 0에서 1/(n² ln 2n), x = ln 2n에서 0', d:'직선 (삼각형)'},
    {k:'calc', t:'|fₙ| ≤ max{1/(n² ln 2n), 1/n²} ≤ 1/(n² ln 2)', d:'x와 무관'},
    {k:'thm',  t:'Σ 1/(n² ln 2) < ∞ → M-판정법', d:'고른수렴'},
    {k:'calc', t:'aₙ = 삼각형 1/(2n²) + 사인 한 주기 0', d:''},
    {k:'goal', t:'Σ aₙ = π²/12', d:''}
  ],
  concepts:[C.mtest, C.unif],
  methods:[
    {name:'그림으로 넓이', steps:[
      {t:'모양', b:R`$L_n=\ln(2n)$이라 하자. 첫째 구간에서 $f_n$은 일차함수이고 $f_n(0)=\frac1{n^2L_n}$, $f_n(L_n)=-\frac{L_n}{n^2L_n^2}+\frac1{n^2L_n}=0$이다. 둘째 구간 $(L_n,2L_n]$에서는 $\frac{2\pi x}{L_n}$가 $2\pi$에서 $4\pi$까지 변하므로 $f_n$은 진폭이 $\frac1{n^2}$인 사인함수의 한 주기이다.`},
      {t:'고른수렴', b:R`$L_n\ge\ln2$이므로 모든 $x\ge0$에 대하여
$$|f_n(x)|\le\max\left\{\frac1{n^2L_n},\frac1{n^2}\right\}\le\frac1{n^2\ln2}$$이다. $\sum\frac1{n^2\ln2}<\infty$이므로 바이어슈트라스 M-판정법에 의하여 $\sum f_n$은 $[0,\infty)$에서 고른수렴한다.`},
      {t:R`$a_n$`, b:R`첫째 구간의 적분은 밑변 $L_n$, 높이 $\frac1{n^2L_n}$인 삼각형의 넓이이므로 $\frac12\cdot L_n\cdot\frac1{n^2L_n}=\frac1{2n^2}$이다. 둘째 구간의 적분은 사인함수의 한 주기에 대한 적분이므로 $\int_{L_n}^{2L_n}\frac1{n^2}\sin\frac{2\pi x}{L_n}dx=0$이다. 따라서 $a_n=\frac1{2n^2}$이다.`,
       why:R`사인함수 한 주기의 적분은 위아래 넓이가 상쇄돼서 0이에요. 그래서 둘째 조각은 계산할 필요가 없고 삼각형 넓이만 남아요.`},
      {t:'합', b:R`따라서
$$\sum_{n=1}^\infty a_n=\frac12\sum_{n=1}^\infty\frac1{n^2}=\frac12\cdot\frac{\pi^2}6=\frac{\pi^2}{12}$$이다.`}
    ]}
  ],
  answer:R`$\sum f_n$은 $[0,\infty)$에서 고른수렴, $\sum a_n=\frac{\pi^2}{12}$`,
  half:[R`**$|f_n|\le\frac1{n^2\ln2}$ → M-판정법**.`, R`**$a_n=\frac1{2n^2}$ (삼각형 + 한 주기 0)** → $\frac{\pi^2}{12}$.`],
  traps:[R`(기존 앱 답 $\frac{\pi^2}6$은 **오류**: 삼각형 넓이의 $\frac12$이 빠졌어요. 정답 $\frac{\pi^2}{12}$ — 수치 적분으로 $a_1=0.5$, $a_3=0.0556$ 확인.)`, R`$n=1$이면 $\ln2<1$이라 $\frac1{n^2\ln2n}>\frac1{n^2}$ — 상한을 $\frac1{n^2}$로만 쓰면 $n=1$에서 틀려요.`]
},

// ═══════════════════════════════════════
'2023a11': {
  kind:'서술형',
  title:R`$f_n=(nx)^n(1-x)^{n^2}$의 최댓값 $M_n$: $\sum M_nx^n$ 수렴반경, $\sum f_n$ 고른수렴`,
  problem:R`자연수 $n$에 대하여 함수 $f_n:[0,1]\to\mathbb{R}$를
$$f_n(x)=(nx)^n(1-x)^{n^2}$$으로 정의하고, $f_n$의 최댓값을 $M_n$이라 하자. 거듭제곱 급수(멱급수, power series) $\displaystyle\sum_{n=1}^\infty M_nx^n$의 수렴반경(수렴반지름, radius of convergence)을 풀이 과정과 함께 쓰시오.
또한 함수항 급수 $\displaystyle\sum_{n=1}^\infty f_n(x)$가 $[0,1]$에서 고른수렴(평등수렴, 균등수렴, uniform convergence)하는지 판별하고 그 이유를 쓰시오. [4점]`,
  idea: R`로그미분: $\frac nx-\frac{n^2}{1-x}=0$ → $x=\frac1{n+1}$. $M_n=\left(\frac n{n+1}\right)^{n(n+1)}=\left(1+\frac1n\right)^{-n(n+1)}$. $M_n^{1/n}=\left(1+\frac1n\right)^{-(n+1)}\to\frac1e$ → $R=e$. 그리고 $(1+\frac1n)^{n+1}>e$라 $M_n<e^{-n}$ → M-판정법 → 고른수렴.`,
  flow:[
    {k:'calc', t:'(ln fₙ)′ = n/x − n²/(1−x) = 0 → x = 1/(n+1)', d:''},
    {k:'calc', t:'Mₙ = (n/(n+1))^(n(n+1))', d:''},
    {k:'thm',  t:'근 판정: Mₙ^(1/n) = (1 + 1/n)^(−(n+1)) → 1/e', d:'R = e'},
    {k:'calc', t:'(1 + 1/n)^(n+1) > e → Mₙ < e⁻ⁿ', d:''},
    {k:'goal', t:'R = e, Σ fₙ 고른수렴 (M-판정법)', d:''}
  ],
  concepts:[C.mtest, C.unif],
  methods:[
    {name:'최댓값 → 근판정·M-판정', steps:[
      {t:'최댓값', b:R`$f_n$은 끝점에서 값이 0이므로 최댓값은 $(0,1)$에서 얻어진다. $0<x<1$에서 $\ln f_n=n\ln n+n\ln x+n^2\ln(1-x)$이고, 이를 미분하면 $\frac nx-\frac{n^2}{1-x}=0$에서 $1-x=nx$, 즉 $x=\frac1{n+1}$이다. 따라서
$$M_n=\left(\frac n{n+1}\right)^n\left(\frac n{n+1}\right)^{n^2}=\left(\frac n{n+1}\right)^{n(n+1)}$$이다.`},
      {t:'수렴반경', b:R`$\sqrt[n]{M_n}=\left(\frac n{n+1}\right)^{n+1}=\left(1+\frac1n\right)^{-(n+1)}\to e^{-1}$이므로 코시–아다마르 공식에 의하여 $\frac1R=\frac1e$이고, 수렴반경은 $R=e$이다.`},
      {t:'고른수렴', b:R`$\left(1+\frac1n\right)^{n+1}$은 감소하면서 $e$로 수렴하므로 항상 $e$보다 크다. 따라서 $M_n=\left[\left(1+\frac1n\right)^{n+1}\right]^{-n}<e^{-n}$이다. $0\le f_n\le M_n<e^{-n}$이고 $\sum e^{-n}<\infty$이므로, 바이어슈트라스 M-판정법에 의하여 $\sum f_n$은 $[0,1]$에서 **고른수렴**한다.`,
       why:R`사실 $R=e>1$이라 $x=1$을 넣은 $\sum M_n$도 수렴해요. 그게 바로 M-판정법의 $\sum M_n<\infty$ — 앞 질문이 뒷 질문의 힌트.`}
    ]}
  ],
  answer:R`수렴반경 $R=e$, $\sum f_n$은 $[0,1]$에서 고른수렴`,
  half:[R`**$M_n=\left(\frac n{n+1}\right)^{n(n+1)}$** (최댓값 위치 $\frac1{n+1}$).`, R`**$\sqrt[n]{M_n}\to\frac1e$ → $R=e$**, **$\sum M_n<\infty$ → M-판정법**.`],
  traps:[R`$M_n$의 지수를 $n^2$만 쓰고 $n$을 빼먹으면 근판정 극한이 달라져요(그래도 $\frac1e$이지만 과정 감점).`]
},

// ═══════════════════════════════════════
'2022b10': {
  kind:'서술형',
  title:R`$f_n=\frac{8\sin^{2n-1}x\cos x}{1+\sin^{2n}x}$: $\sum\frac{a_n}{n+2}$, $[0,\frac\pi2]$ 고른수렴 판별`,
  problem:R`자연수 $n$에 대하여 함수 $f_n:\mathbb{R}\to\mathbb{R}$를
$$f_n(x)=\frac{8(\sin x)^{2n-1}\cos x}{1+(\sin x)^{2n}}$$로 정의하자. $a_n=\displaystyle\int_0^{\frac\pi2}f_n(x)\,dx$일 때, $\displaystyle\sum_{n=1}^\infty\frac{a_n}{n+2}$의 값을 풀이 과정과 함께 쓰시오.
또한, 함수항 급수 $\displaystyle\sum_{n=1}^\infty f_n(x)$가 닫힌구간 $\left[0,\frac\pi2\right]$에서 균등수렴(평등수렴, 고른수렴, uniform convergence)하는지를 판별하고 그 이유를 쓰시오. [4점]`,
  idea: R`$u=\sin^{2n}x$로 치환: $du=2n\sin^{2n-1}x\cos x\,dx$ → $a_n=\frac4n\int_0^1\frac{du}{1+u}=\frac{4\ln2}n$. $\sum\frac{4\ln2}{n(n+2)}=4\ln2\cdot\frac34=3\ln2$. 고른수렴: $x=\frac\pi2$에서 합은 0인데 그 근처에서 합 $\ge\frac{4\sin x}{\cos x}\to\infty$ → 극한함수가 불연속 → **고른수렴 아님**.`,
  flow:[
    {k:'calc', t:'u = sin²ⁿx 치환 → aₙ = (4/n) ln 2', d:''},
    {k:'calc', t:'Σ 1/(n(n+2)) = ½(1 + ½) = ¾', d:'망원급수'},
    {k:'calc', t:'Σ aₙ/(n+2) = 3 ln 2', d:''},
    {k:'calc', t:'x = π/2: 모든 fₙ = 0 → 합 0', d:''},
    {k:'calc', t:'0 < x < π/2: 합 ≥ 4 sin x / cos x → ∞ (x → π/2⁻)', d:'합이 불연속'},
    {k:'goal', t:'3 ln 2, 고른수렴하지 않음', d:'연속함수의 고른수렴 합은 연속'}
  ],
  concepts:[C.unifcont, C.geom, C.unif],
  methods:[
    {name:'치환 + 연속성 논법', steps:[
      {t:R`$a_n$`, b:R`$u=\sin^{2n}x$로 치환하면 $du=2n\sin^{2n-1}x\cos x\,dx$이고 $x$가 $0$에서 $\frac\pi2$까지 변할 때 $u$는 $0$에서 $1$까지 변한다. 따라서
$$a_n=\frac{8}{2n}\int_0^1\frac{du}{1+u}=\frac{4\ln2}n$$이다.`},
      {t:'급수 합', b:R`$\frac1{n(n+2)}=\frac12\left(\frac1n-\frac1{n+2}\right)$이므로 $\sum_{n=1}^\infty\frac1{n(n+2)}=\frac12\left(1+\frac12\right)=\frac34$이다. 따라서
$$\sum_{n=1}^\infty\frac{a_n}{n+2}=4\ln2\cdot\frac34=3\ln2$$이다.`},
      {t:'합함수', b:R`$s=\sin x$, $c=\cos x$라 하자. $x=\frac\pi2$이면 $c=0$이므로 모든 항이 0이고 합은 $0$이다. $0\le x<\frac\pi2$이면 $0\le s<1$, $1+s^{2n}\le2$이므로
$$\sum f_n(x)\ge\sum4s^{2n-1}c=\frac{4sc}{1-s^2}=\frac{4s}{c}$$이다. $x\to\frac\pi2^-$이면 $\frac{4s}c\to\infty$이므로 합 $S(x)$는 $\frac\pi2$에서 불연속이다.`},
      {t:'판별', b:R`각 $f_n$은 연속인데 합 $S$는 $\left[0,\frac\pi2\right]$에서 불연속이다. 연속함수들의 고른수렴 급수의 합은 연속이어야 하므로, $\sum f_n$은 $\left[0,\frac\pi2\right]$에서 **고른수렴하지 않는다**.`,
       why:R`고르게 수렴하는 연속함수 급수의 합은 연속이어야 해요. 그 대우.`}
    ]}
  ],
  answer:R`$\sum\frac{a_n}{n+2}=3\ln2$, $\sum f_n$은 $\left[0,\frac\pi2\right]$에서 고른수렴하지 않는다`,
  half:[R`**$a_n=\frac{4\ln2}n$** (치환) → $3\ln2$.`, R`**$S(\frac\pi2)=0$, $S(x)\ge\frac{4\sin x}{\cos x}\to\infty$** → 불연속 → 고른수렴 ✗.`],
  traps:[R`$f_n\to0$이 고르게 된다(실제로 $\sup f_n\to0$)고 해서 **급수**가 고르게 수렴하는 건 아니에요.`, R`$\sum a_n$이 수렴하는 걸로 고른수렴을 판단하면 안 돼요($\sum\frac{4\ln2}n$은 발산이기도).`]
},

// ═══════════════════════════════════════
'2021a12': {
  kind:'서술형',
  title:R`$f_0=e^x$, $f_n=\int_0^xf_{n-1}$: $\sum f_n$ 고른수렴과 합 $(x+1)e^x$`,
  problem:R`음이 아닌 정수 $n$에 대하여 함수 $f_n:[0,1]\to\mathbb{R}$를 다음과 같이 정의하자.
$$f_0(x)=e^x,\quad f_n(x)=\int_0^xf_{n-1}(t)\,dt\ (n\ge1)$$
$\displaystyle\sum_{n=0}^\infty f_n(x)$는 $[0,1]$에서 고른수렴(평등수렴, 균등수렴, uniform convergence)함을 보이고, $\displaystyle\sum_{n=0}^\infty f_n(x)$를 구하시오. [4점]
※ 다음 정리는 필요하면 증명 없이 사용할 수 있다.
함수 $g(x)$가 미분가능하면 $\displaystyle\int_0^xg(t)e^{-t}dt=\left[-g(t)e^{-t}\right]_0^x+\int_0^xg'(t)e^{-t}dt$이다.`,
  idea: R`$f_1=e^x-1$, $f_2=e^x-1-x$, … $f_n=e^x-\sum_{k<n}\frac{x^k}{k!}$ = 테일러 나머지 $\frac{e^c}{n!}x^n\le\frac e{n!}$ → M-판정법. 합 $S$는 $S=e^x+\int_0^xS$ → $S'=e^x+S$, $S(0)=1$ → $S=(x+1)e^x$.`,
  flow:[
    {k:'calc', t:'귀납: fₙ(x) = eˣ − Σ_(k<n) xᵏ/k!', d:''},
    {k:'thm',  t:'테일러 나머지: 0 ≤ fₙ ≤ e·xⁿ/n! ≤ e/n!', d:''},
    {k:'thm',  t:'Σ e/n! < ∞ → M-판정법', d:'고른수렴'},
    {k:'calc', t:'S = e^x + ∫₀ˣ S (고른수렴이라 적분·합 교환)', d:''},
    {k:'goal', t:'S′ = eˣ + S, S(0) = 1 → S = (x + 1)eˣ', d:''}
  ],
  concepts:[C.taylorrem, C.mtest, C.intlim],
  methods:[
    {name:'테일러 나머지 + 미분방정식', steps:[
      {t:'일반항', b:R`수학적 귀납법으로 $f_n(x)=e^x-\sum_{k=0}^{n-1}\frac{x^k}{k!}$임을 보인다. $n=0$이면 성립하고, $n$에서 성립하면
$$f_{n+1}=\int_0^xf_n=e^x-1-\sum_{k=0}^{n-1}\frac{x^{k+1}}{(k+1)!}=e^x-\sum_{k=0}^{n}\frac{x^k}{k!}$$이므로 $n+1$에서도 성립한다.`},
      {t:'고른수렴', b:R`테일러 정리의 라그랑주 나머지에 의하여 $f_n(x)=\frac{e^c}{n!}x^n$ ($0<c<x$)이므로 $[0,1]$에서 $0\le f_n(x)\le\frac e{n!}$이다. $\sum\frac e{n!}=e^2<\infty$이므로 바이어슈트라스 M-판정법에 의하여 $\sum f_n$은 $[0,1]$에서 **고른수렴**한다.`},
      {t:'합', b:R`$S=\sum_{n\ge0}f_n$이라 하자. 고른수렴하므로 항별 적분이 가능하고
$$S(x)=f_0+\sum_{n\ge1}\int_0^xf_{n-1}=e^x+\int_0^xS(t)dt$$이다. 양변을 미분하면 $S'=e^x+S$, $S(0)=1$이다. 따라서 $(Se^{-x})'=1$이고 $Se^{-x}=x+1$, 즉 $S(x)=(x+1)e^x$이다.`,
       why:R`주어진 부분적분 공식은 $\int_0^xS(t)e^{-t}dt$를 계산하는 다른 길을 위한 힌트예요. 미분방정식으로 풀면 $(Se^{-x})'=1$ 한 줄로 끝나요.`}
    ]},
    {name:'이중합 순서 바꾸기', steps:[
      {t:'직접', b:R`$f_n=\sum_{k\ge n}\frac{x^k}{k!}$이고 각 항이 음이 아니므로 합의 순서를 바꿀 수 있다. 각 $\frac{x^k}{k!}$은 $n=0,1,\dots,k$의 $k+1$개의 $f_n$에 나타나므로
$$\sum_nf_n=\sum_k\frac{x^k}{k!}\cdot(k+1)=x\sum_{k\ge1}\frac{x^{k-1}}{(k-1)!}+e^x=(x+1)e^x$$이다.`}
    ]}
  ],
  answer:R`고른수렴 ($0\le f_n\le\frac e{n!}$), $\sum f_n=(x+1)e^x$`,
  half:[R`**$f_n=e^x-\sum_{k<n}\frac{x^k}{k!}\le\frac e{n!}$** + M-판정법.`, R`**$S=e^x+\int_0^xS$ → $S=(x+1)e^x$**.`],
  traps:[R`$f_n\le\frac{x^n}{n!}$로 쓰면 틀려요 — $e^c$ 때문에 상한은 $\frac{e}{n!}$.`]
},

// ═══════════════════════════════════════
'2018b7': {
  kind:'서술형',
  title:R`$f(x)=\sum\frac1n\tan^{-1}\frac xn$: $\mathbb{R}$에서 점별수렴, 고른연속`,
  problem:R`함수항 급수 $\displaystyle\sum_{n=1}^\infty\frac1n\tan^{-1}\frac xn$가 실수 전체의 집합 $\mathbb{R}$에서 점별수렴(pointwise convergence)함을 보이시오. 또 함수 $f(x)=\displaystyle\sum_{n=1}^\infty\frac1n\tan^{-1}\frac xn$는 균등연속(고른연속, 평등연속, uniformly continuous)임을 보이시오. (단, $\tan^{-1}:\mathbb{R}\to\left(-\frac\pi2,\frac\pi2\right)$는 탄젠트함수의 역함수이다.) [5점]`,
  idea: R`$|\tan^{-1}t|\le|t|$ → $\left|\frac1n\tan^{-1}\frac xn\right|\le\frac{|x|}{n^2}$ → 절대수렴. 고른연속은 립시츠: $|\tan^{-1}a-\tan^{-1}b|\le|a-b|$ → $|f(x)-f(y)|\le\sum\frac1n\cdot\frac{|x-y|}n=\frac{\pi^2}6|x-y|$.`,
  flow:[
    {k:'thm',  t:'평균값 정리: |tan⁻¹a − tan⁻¹b| ≤ |a − b|', d:'(tan⁻¹)′ = 1/(1+t²) ≤ 1'},
    {k:'calc', t:'|n번째 항| ≤ |x|/n²', d:'비교판정 → 점별(절대)수렴'},
    {k:'calc', t:'|f(x) − f(y)| ≤ Σ |x − y|/n² = (π²/6)|x − y|', d:'립시츠'},
    {k:'goal', t:'δ = 6ε/π² → 고른연속', d:''}
  ],
  concepts:[C.mvt, C.lips, C.mtest],
  methods:[
    {name:'립시츠 (가장 짧음)', steps:[
      {t:'기본 부등식', b:R`$(\tan^{-1})'(t)=\frac1{1+t^2}\le1$이므로 평균값 정리에 의하여 $|\tan^{-1}a-\tan^{-1}b|\le|a-b|$이고, 특히 $|\tan^{-1}t|\le|t|$이다.`},
      {t:'점별수렴', b:R`$x$를 고정하면 $\left|\frac1n\tan^{-1}\frac xn\right|\le\frac{|x|}{n^2}$이고 $\sum\frac{|x|}{n^2}<\infty$이다. 비교판정법에 의하여 급수는 절대수렴하므로 각 $x$에서 수렴한다. 따라서 $\mathbb R$에서 점별수렴한다.`},
      {t:'고른연속', b:R`임의의 $x,y\in\mathbb R$에 대하여
$$|f(x)-f(y)|\le\sum\frac1n\left|\tan^{-1}\frac xn-\tan^{-1}\frac yn\right|\le\sum\frac1n\cdot\frac{|x-y|}n=\frac{\pi^2}6|x-y|$$이다. 따라서 임의의 $\varepsilon>0$에 대하여 $\delta=\frac{6\varepsilon}{\pi^2}$라 하면 $|x-y|<\delta$일 때 $|f(x)-f(y)|<\varepsilon$이므로 $f$는 고른연속이다. ∎`,
       why:R`$\mathbb{R}$ 전체에서는 급수가 고르게 수렴하지 않아서 '고른수렴 → 연속'을 못 써요. 대신 립시츠 부등식은 $x,y$가 어디 있든 성립해서 고른연속을 바로 줘요.`}
    ]},
    {name:'항별 미분', steps:[
      {t:'도함수 급수', b:R`$\left(\frac1n\tan^{-1}\frac xn\right)'=\frac1{n^2+x^2}\le\frac1{n^2}$이므로 M-판정법에 의하여 도함수 급수는 $\mathbb{R}$에서 고른수렴하고, $x=0$에서 원래 급수는 수렴한다. 따라서 각 유계 닫힌구간에서 항별 미분 정리를 적용하면 $f'(x)=\sum\frac1{n^2+x^2}\le\frac{\pi^2}6$이다.`},
      {t:'결론', b:R`$|f'|\le\frac{\pi^2}6$이므로 평균값 정리에 의하여 $|f(x)-f(y)|\le\frac{\pi^2}6|x-y|$이고, $f$는 립시츠 함수이므로 고른연속이다.`}
    ]}
  ],
  answer:R`$\left|\frac1n\tan^{-1}\frac xn\right|\le\frac{|x|}{n^2}$로 점별수렴, $|f(x)-f(y)|\le\frac{\pi^2}6|x-y|$로 고른연속`,
  half:[R`**$|\tan^{-1}t|\le|t|$ → 항 $\le\frac{|x|}{n^2}$** → 점별수렴.`, R`**$|f(x)-f(y)|\le\frac{\pi^2}6|x-y|$** (립시츠) → 고른연속.`],
  traps:[R`$|\tan^{-1}|<\frac\pi2$로 누르면 $\sum\frac{\pi}{2n}$이 발산해서 실패해요.`, R`$\mathbb{R}$에서 $\sum$ 자체는 고른수렴이 아니에요($x$ 클수록 상한 커짐). 그래서 "고른수렴 → 연속"이 아니라 립시츠로 가야 해요.`]
},

// ═══════════════════════════════════════
'2016b4': {
  kind:'서술형',
  title:R`$\sum\left(e^{x/n^2}-\cos\frac x{n^2}\right)$이 $[-1,1]$에서 미분가능 함수로 고른수렴`,
  problem:R`양의 정수 $n$에 대하여 함수 $f_n:[-1,1]\to\mathbb{R}$를
$$f_n(x)=e^{\frac x{n^2}}-\cos\frac x{n^2}$$로 정의할 때, 함수급수 $\displaystyle\sum_{n=1}^\infty f_n(x)$가 구간 $[-1,1]$에서 미분가능한 함수로 평등수렴(균등수렴, 고른수렴, uniform convergence)함을 보이시오. [4점]
※ 다음 정리는 필요하면 증명 없이 사용할 수 있다.
<정리> 구간 $[a,b]$에서 정의된 미분가능한 함수열 $\{f_n\}$에 대하여, 다음 두 조건 (가), (나)를 모두 만족하는 함수급수 $\sum f_n(x)$는 $[a,b]$에서 미분가능한 함수로 평등수렴한다.
(가) 급수 $\sum f_n(x_0)$가 수렴하는 점 $x_0\in[a,b]$가 존재한다.
(나) 함수급수 $\sum f_n'(x)$가 $[a,b]$에서 평등수렴한다.`,
  idea: R`정리의 (가)(나)만 확인. (가) $x_0=0$: $f_n(0)=1-1=0$ → 수렴. (나) $f_n'=\frac1{n^2}\left(e^{x/n^2}+\sin\frac x{n^2}\right)$, $|f_n'|\le\frac{e+1}{n^2}$ → M-판정법.`,
  flow:[
    {k:'calc', t:'(가) fₙ(0) = 1 − 1 = 0', d:'Σ fₙ(0) = 0 수렴'},
    {k:'calc', t:'fₙ′ = (1/n²)(e^(x/n²) + sin(x/n²))', d:''},
    {k:'calc', t:'|fₙ′| ≤ (e + 1)/n² on [−1, 1]', d:''},
    {k:'thm',  t:'M-판정법 → (나)', d:''},
    {k:'goal', t:'정리에 의해 미분가능 함수로 고른수렴', d:''}
  ],
  concepts:[C.termdiff, C.mtest],
  methods:[
    {name:'정리 조건 확인', steps:[
      {t:'(가)', b:R`정리의 조건 (가)를 확인한다. $x_0=0$에서 $f_n(0)=e^0-\cos0=0$이므로 $\sum f_n(0)=0$은 수렴한다.`},
      {t:'(나)', b:R`조건 (나)를 확인한다. $f_n'(x)=\frac1{n^2}e^{x/n^2}+\frac1{n^2}\sin\frac x{n^2}$이고, $|x|\le1$이면 $e^{x/n^2}\le e$, $|\sin\frac x{n^2}|\le1$이므로 $|f_n'(x)|\le\frac{e+1}{n^2}$이다. $\sum\frac{e+1}{n^2}<\infty$이므로 M-판정법에 의하여 $\sum f_n'$은 $[-1,1]$에서 고른수렴한다.`,
       why:R`도함수의 급수는 각 항에 $\frac1{n^2}$이 붙어 있어 M-판정법이 바로 돼요. 원래 급수보다 도함수 급수가 다루기 쉬운 경우라서 정리를 쓰는 거예요.`},
      {t:'결론', b:R`각 $f_n$은 미분가능하고 (가), (나)를 만족하므로, 주어진 정리에 의하여 $\sum f_n$은 $[-1,1]$에서 미분가능한 함수로 고른수렴한다. ∎`}
    ]},
    {name:'직접 M-판정 (고른수렴 부분만)', steps:[
      {t:'평균값 정리', b:R`평균값 정리에 의하여 $f_n(x)=f_n(x)-f_n(0)=f_n'(c)x$이므로 $|f_n(x)|\le\frac{e+1}{n^2}$이고, M-판정법에 의하여 $\sum f_n$ 자체도 고른수렴한다. (다만 합이 미분가능함을 보이려면 주어진 정리가 필요하다.)`}
    ]}
  ],
  answer:R`(가) $\sum f_n(0)=0$, (나) $|f_n'|\le\frac{e+1}{n^2}$ → 정리에 의해 미분가능 함수로 고른수렴`,
  half:[R`**$f_n(0)=0$** (조건 가).`, R`**$|f_n'|\le\frac{e+1}{n^2}$ + M-판정법** (조건 나).`],
  traps:[R`$\cos$의 미분 부호: $\left(-\cos\frac x{n^2}\right)'=+\frac1{n^2}\sin\frac x{n^2}$.`]
},

// ═══════════════════════════════════════
'2025a12': {
  kind:'서술형',
  title:R`$f(x)=x^p\cos\frac1x$: $p=\frac13$일 때 0에서 연속, $p=-1$일 때 모든 $L>0$을 값으로 가짐`,
  problem:R`실수 $p$에 대하여 함수 $f:[0,\infty)\to\mathbb{R}$이
$$f(x)=\begin{cases}x^p\cos\dfrac1x,&x>0\\[4pt]0,&x=0\end{cases}$$이라고 하자. $p=\frac13$일 때, 함수 $f$가 $x=0$에서 연속인지를 판별하고 그 이유를 쓰시오.
또한 $p=-1$일 때, 임의의 양수 $L$에 대하여 $f(x_0)=L$을 만족시키는 $x_0$이 존재함을 증명하시오. [4점]`,
  idea: R`$p=\frac13$: $|x^{1/3}\cos\frac1x|\le x^{1/3}\to0=f(0)$ → 연속. $p=-1$: $x_k=\frac1{2k\pi}$에서 $f=2k\pi$ (얼마든지 큼), $x=\frac2\pi$에서 $f=0$이에요. 그래서 $2k\pi>L$인 $k$를 잡고 $[\frac1{2k\pi},\frac2\pi]$에서 중간값 정리.`,
  flow:[
    {k:'calc', t:'p = ⅓: |f(x)| ≤ ∛x → 0', d:'조임 → 연속'},
    {k:'calc', t:'p = −1: f(1/(2kπ)) = 2kπ, f(2/π) = 0', d:''},
    {k:'calc', t:'2kπ > L인 k 선택', d:'아르키메데스'},
    {k:'thm',  t:'[1/(2kπ), 2/π]에서 f 연속, 0 < L < 2kπ', d:'중간값 정리'},
    {k:'goal', t:'f(x₀) = L인 x₀ 존재', d:''}
  ],
  concepts:[C.squeeze, C.ivt],
  methods:[
    {name:'조임 + 중간값 정리', steps:[
      {t:R`$p=\frac13$`, b:R`$p=\frac13$이면 $x>0$에서
$$|f(x)-f(0)|=x^{1/3}\left|\cos\frac1x\right|\le x^{1/3}\to0\quad(x\to0^+)$$이다. 따라서 $\lim_{x\to0^+}f(x)=0=f(0)$이고, 정의역이 $[0,\infty)$이므로 $f$는 $x=0$에서 **연속**이다.`},
      {t:R`$p=-1$: 두 점`, b:R`$p=-1$이면 $x>0$에서 $f(x)=\frac1x\cos\frac1x$이다. $x_k=\frac1{2k\pi}$이면 $f(x_k)=2k\pi\cos2k\pi=2k\pi$이고, $x=\frac2\pi$이면 $f(\frac2\pi)=\frac\pi2\cos\frac\pi2=0$이다.`},
      {t:'중간값 정리', b:R`임의의 $L>0$에 대하여 $2k\pi>L$인 자연수 $k$를 택하면 $x_k=\frac1{2k\pi}<\frac2\pi$이다. $f$는 $[x_k,\frac2\pi]\subset(0,\infty)$에서 연속이고 $f(\frac2\pi)=0<L<2k\pi=f(x_k)$이므로, 중간값 정리에 의하여 $f(x_0)=L$인 $x_0\in(x_k,\frac2\pi)$가 존재한다. ∎`,
       why:R`$f$는 $x=0$에서 연속이 아니므로 $[0,\cdot]$ 구간을 쓰면 안 돼요. $0$을 피한 닫힌구간을 골라야 중간값 정리를 쓸 수 있어요.`}
    ]}
  ],
  answer:R`$p=\frac13$: 연속 ($|f|\le x^{1/3}\to0$). $p=-1$: $f(\frac1{2k\pi})=2k\pi>L$, $f(\frac2\pi)=0$, 중간값 정리로 $x_0$ 존재`,
  half:[R`**$|x^{1/3}\cos\frac1x|\le x^{1/3}$** → 연속.`, R`**$f(\frac1{2k\pi})=2k\pi$, $f(\frac2\pi)=0$ + 중간값 정리** (0을 포함하지 않는 닫힌구간).`],
  traps:[R`구간에 $x=0$을 넣고 중간값 정리를 쓰면 감점 — $p=-1$이면 0에서 불연속.`, R`"$f$가 유계가 아니다"만 쓰고 끝내면 안 돼요. 값 $L$을 **정확히** 갖는 건 중간값 정리가 필요.`]
},

// ═══════════════════════════════════════
'2021b7': {
  kind:'서술형',
  title:R`$f:[0,1]\to[0,1]$ 연속, $f'(x)\neq1$이면 고정점 $f(a)=a$가 유일하게 존재`,
  problem:R`연속함수 $f:[0,1]\to[0,1]$은 $(0,1)$에서 미분가능하다. 모든 $x\in(0,1)$에 대하여 $f'(x)\neq1$일 때, $f(a)=a\ (0\le a\le1)$을 만족하는 $a$가 유일하게 존재함을 증명하시오. [4점]`,
  idea: R`**존재**: $g(x)=f(x)-x$, $g(0)=f(0)\ge0$, $g(1)=f(1)-1\le0$ → 중간값 정리. **유일**: 두 개 $a<b$면 평균값 정리로 $f'(c)=\frac{f(b)-f(a)}{b-a}=\frac{b-a}{b-a}=1$ → 모순.`,
  flow:[
    {k:'calc', t:'g(x) = f(x) − x 연속', d:'g(0) ≥ 0, g(1) ≤ 0'},
    {k:'thm',  t:'중간값 정리 → g(a) = 0', d:'존재'},
    {k:'thm',  t:'a < b 둘 다 고정점이면 평균값 정리', d:'f′(c) = 1'},
    {k:'goal', t:'f′ ≠ 1에 모순 → 유일', d:''}
  ],
  concepts:[C.ivt, C.mvt],
  methods:[
    {name:'존재(중간값) + 유일(평균값)', steps:[
      {t:'존재', b:R`$g(x)=f(x)-x$라 하면 $g$는 $[0,1]$에서 연속이다. $f$의 치역이 $[0,1]$에 포함되므로 $g(0)=f(0)\ge0$, $g(1)=f(1)-1\le0$이다. $g(0)=0$이면 $a=0$, $g(1)=0$이면 $a=1$로 택하면 된다. 그렇지 않으면 $g(0)>0>g(1)$이므로 중간값 정리에 의하여 $g(a)=0$인 $a\in(0,1)$가 존재한다.`},
      {t:'유일', b:R`$f(a)=a$, $f(b)=b$, $0\le a<b\le1$이라 가정하자. $f$는 $[a,b]$에서 연속이고 $(a,b)$에서 미분가능하므로 평균값 정리에 의하여
$$f'(c)=\frac{f(b)-f(a)}{b-a}=\frac{b-a}{b-a}=1$$인 $c\in(a,b)\subset(0,1)$가 존재한다. 이는 $f'(x)\neq1$이라는 가정에 모순이므로 고정점은 유일하다. ∎`,
       why:R`$(a,b)\subset(0,1)$이 꼭 필요해요: $f'\neq1$은 열린구간 $(0,1)$에서만 주어졌으니까요. $a=0$, $b=1$이어도 $c$는 내부에 있어서 괜찮아요.`}
    ]},
    {name:R`유일성: 롤의 정리로`, steps:[
      {t:'g에 롤', b:R`$g(a)=g(b)=0$이므로 롤의 정리에 의하여 $g'(c)=f'(c)-1=0$인 $c\in(a,b)$가 존재하고, 이는 가정에 모순이다.`}
    ]}
  ],
  answer:R`존재: $g=f-x$에 중간값 정리. 유일: 두 고정점이면 평균값 정리로 $f'(c)=1$ 모순`,
  half:[R`**$g(0)\ge0\ge g(1)$ + 중간값 정리** → 존재.`, R`**평균값 정리 → $f'(c)=1$ 모순** → 유일.`],
  traps:[R`$g(0)>0$, $g(1)<0$으로 **등호를 빼먹으면** 끝점이 고정점인 경우가 빠져요.`]
},

// ═══════════════════════════════════════
'2014a4': {
  kind:'서술형',
  title:R`[서술형 4번] 연속함수 $f:[0,1]\to\mathbb{R}$의 상한 $M$에 대해 $f(x^*)=M$인 $x^*$ 존재 (최대최소 정리 증명)`,
  problem:R`(2014학년도 전공A 서술형 4번) 연속함수 $f:[0,1]\to\mathbb{R}$에 대해 집합 $\{f(x)\mid x\in[0,1]\}$의 상한(최소상계, supremum, least upper bound) $M$이 존재한다. <정리 1>을 증명 없이 이용하여 $f(x^*)=M$을 만족하는 $x^*\in[0,1]$이 존재함을 증명하시오. [4점]
<정리 1> 유계인 실수열은 수렴하는 부분수열을 갖는다.`,
  idea: R`상한 성질: $n$마다 $f(x_n)>M-\frac1n$인 $x_n\in[0,1]$. 유계라 부분수열 $x_{n_k}\to x^*$, $[0,1]$이 닫혀 있어 $x^*\in[0,1]$. 연속성으로 $f(x_{n_k})\to f(x^*)$. $M-\frac1{n_k}<f(x_{n_k})\le M$ → 조임 → $f(x^*)=M$.`,
  flow:[
    {k:'thm',  t:'상한 성질: M − 1/n은 상계 아님', d:'f(xₙ) > M − 1/n인 xₙ'},
    {k:'thm',  t:'0 ≤ xₙ ≤ 1 유계 → <정리 1>', d:'x_(n_k) → x*'},
    {k:'calc', t:'0 ≤ x_(n_k) ≤ 1 → 0 ≤ x* ≤ 1', d:'극한의 순서 보존'},
    {k:'thm',  t:'연속 → f(x_(n_k)) → f(x*)', d:''},
    {k:'goal', t:'M − 1/n_k < f(x_(n_k)) ≤ M → f(x*) = M', d:''}
  ],
  concepts:[C.supp, C.bw, C.squeeze],
  methods:[
    {name:'상한 근사 수열', steps:[
      {t:'1. 수열 만들기', b:R`$M$은 최소상계이므로 각 자연수 $n$에 대하여 $M-\frac1n$은 상계가 아니다. 따라서 $f(x_n)>M-\frac1n$인 $x_n\in[0,1]$이 존재한다. 또 $M$은 상계이므로 $f(x_n)\le M$이다.`},
      {t:'2. 부분수열', b:R`$0\le x_n\le1$이므로 $\{x_n\}$은 유계이고, <정리 1>에 의하여 수렴하는 부분수열 $x_{n_k}\to x^*$가 존재한다. $0\le x_{n_k}\le1$이므로 $0\le x^*\le1$이다.`},
      {t:'3. 연속성', b:R`$f$가 $x^*$에서 연속이므로 $f(x_{n_k})\to f(x^*)$이다.`},
      {t:'4. 조임', b:R`$M-\frac1{n_k}<f(x_{n_k})\le M$이고 $k\to\infty$일 때 $n_k\to\infty$이므로, 조임 정리에 의하여 $f(x^*)=M$이다. ∎`,
       why:R`$x^*\in[0,1]$을 꼭 써야 해요. 정의역 밖이면 $f(x^*)$ 자체가 정의되지 않아요 — 닫힌구간이 필요한 이유.`}
    ]}
  ],
  answer:R`$f(x_n)>M-\frac1n$인 수열 → 수렴 부분수열 $x_{n_k}\to x^*\in[0,1]$ → 연속성·조임으로 $f(x^*)=M$`,
  half:[R`**$f(x_n)>M-\frac1n$인 $x_n$** (상한 성질).`, R`**부분수열 $\to x^*\in[0,1]$, 연속성으로 $f(x^*)=M$**.`],
  traps:[R`$x^*\in[0,1]$ 근거(닫힌구간, 극한의 순서 보존)를 빠뜨리기 쉬워요.`, R`"$f(x_n)\to M$"을 원래 수열에서 바로 $x_n\to x^*$로 쓰면 안 돼요 — $x_n$ 자체는 수렴 안 할 수 있어서 **부분수열**.`]
},

// ═══════════════════════════════════════
'2026b10': {
  kind:'서술형',
  title:R`$f=e^{-1/x^2}$: $S=\{f(x)/x\}$의 상한·하한, $\lim_{s\to0^+}\int_0^1\frac{f(x)}se^{-x^2/s^2}dx$`,
  problem:R`함수 $f:\mathbb{R}\to\mathbb{R}$을
$$f(x)=\begin{cases}e^{-\frac1{x^2}},&x\neq0\\0,&x=0\end{cases}$$이라 하고, $S=\left\{\dfrac{f(x)}x\ \middle|\ x\text{는 양의 실수}\right\}$라 하자. 집합 $S$의 상한(supremum)과 하한(infimum)을 순서대로 구하시오.
또한 $\displaystyle\lim_{s\to0^+}\int_0^1\frac{f(x)}se^{-\frac{x^2}{s^2}}dx$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$h(x)=\frac{e^{-1/x^2}}x$: 로그미분 $\frac2{x^3}-\frac1x=0$ → $x=\sqrt2$, $h(\sqrt2)=\frac1{\sqrt{2e}}$. 양 끝에서 $h\to0$이고 $h>0$ → 하한 0. 적분은 $x=st$로 치환하면 $\int_0^{1/s}f(st)e^{-t^2}dt$이고 $f(st)\le\frac{st}{\sqrt{2e}}$ (상한 이용) → $\le\frac{s}{2\sqrt{2e}}\to0$.`,
  flow:[
    {k:'calc', t:'(ln h)′ = 2/x³ − 1/x = 0 → x = √2', d:'증가 → 감소'},
    {k:'calc', t:'sup = h(√2) = 1/√(2e)', d:'최댓값이라 달성'},
    {k:'calc', t:'x → 0⁺, x → ∞: h → 0, h > 0', d:'inf = 0 (달성 안 됨)'},
    {k:'calc', t:'x = st 치환: ∫₀^(1/s) f(st) e^(−t²) dt', d:''},
    {k:'calc', t:'f(st) ≤ st/√(2e) → 적분 ≤ s/(2√(2e))', d:'∫₀^∞ te^(−t²)dt = ½'},
    {k:'goal', t:'sup 1/√(2e), inf 0, 극한 0', d:''}
  ],
  concepts:[C.supp, C.squeeze, C.amgm],
  methods:[
    {name:'상한을 이용한 치환', steps:[
      {t:'상한', b:R`$h(x)=\frac{e^{-1/x^2}}x$ ($x>0$)라 하면 $\ln h=-\frac1{x^2}-\ln x$이고
$$(\ln h)'=\frac2{x^3}-\frac1x=\frac{2-x^2}{x^3}$$이다. 따라서 $h$는 $0<x<\sqrt2$에서 증가하고 $x>\sqrt2$에서 감소하므로, 최댓값은 $h(\sqrt2)=\frac{e^{-1/2}}{\sqrt2}=\frac1{\sqrt{2e}}$이고 이것이 $S$의 상한이다.`},
      {t:'하한', b:R`$h(x)>0$이고 $x\to\infty$이면 $h(x)\le\frac1x\to0$이므로 $S$의 하한은 $0$이다(0은 $S$에 속하지 않는다).`},
      {t:'적분 치환', b:R`$x=st$로 치환하면 $dx=s\,dt$이므로
$$\int_0^1\frac{f(x)}se^{-x^2/s^2}dx=\int_0^{1/s}f(st)e^{-t^2}dt$$이다.`},
      {t:'누르기', b:R`$t>0$에서 $f(st)=st\cdot h(st)\le\frac{st}{\sqrt{2e}}$이므로
$$0\le\int_0^{1/s}f(st)e^{-t^2}dt\le\frac{s}{\sqrt{2e}}\int_0^\infty te^{-t^2}dt=\frac{s}{2\sqrt{2e}}\to0$$이다. 따라서 구하는 극한값은 $0$이다.`,
       why:R`문제가 앞에서 $S$의 상한을 묻는 이유가 바로 이것: "$f(x)\le\frac{x}{\sqrt{2e}}$"라는 부등식을 뒤에서 쓰라는 설계예요.`}
    ]},
    {name:'산술–기하 평균으로 바로', steps:[
      {t:'지수 누르기', b:R`산술–기하 평균 부등식에 의하여 $\frac1{x^2}+\frac{x^2}{s^2}\ge\frac2s$이므로 피적분함수는 $\frac1se^{-2/s}$ 이하이다. 따라서 적분값은 $\frac1se^{-2/s}$ 이하이고, $s\to0^+$일 때 $\frac1se^{-2/s}\to0$이므로 극한값은 $0$이다.`}
    ]}
  ],
  answer:R`$\sup S=\frac1{\sqrt{2e}}$, $\inf S=0$, 극한값 $0$`,
  half:[R`**최댓값 위치 $x=\sqrt2$ → $\sup S=\frac1{\sqrt{2e}}$, $\inf S=0$**.`, R`**$x=st$ 치환 + $f(x)\le\frac x{\sqrt{2e}}$** (또는 AM–GM) → 0.`],
  traps:[R`하한을 "최솟값이 없으니 존재하지 않음"으로 쓰는 실수 — 하한은 0으로 존재(달성만 안 됨).`, R`$\frac1s\to\infty$ 때문에 극한이 발산한다고 착각: $e^{-2/s}$가 훨씬 빨리 0으로 가요.`]
},

// ═══════════════════════════════════════
'2018a11': {
  kind:'서술형',
  title:R`$f(0)=f'(0)=0$, $g=f(x)\cos\frac1{x^2}$의 $x=0$ 미분가능성과 $g'(0)$`,
  problem:R`$f(0)=f'(0)=0$인 함수 $f:\mathbb{R}\to\mathbb{R}$에 대하여 함수 $g$를
$$g(x)=\begin{cases}f(x)\cos\left(\dfrac1{x^2}\right),&x\neq0\\0,&x=0\end{cases}$$이라 하자. 함수 $g$가 $x=0$에서 미분가능함을 보이고, $g'(0)$의 값을 구하시오. [4점]`,
  idea: R`정의대로: $\frac{g(x)-g(0)}x=\frac{f(x)}x\cos\frac1{x^2}$. $\frac{f(x)}x=\frac{f(x)-f(0)}{x-0}\to f'(0)=0$이고 $|\cos|\le1$ → 조임 → $g'(0)=0$.`,
  flow:[
    {k:'calc', t:'(g(x) − g(0))/x = (f(x)/x)·cos(1/x²)', d:''},
    {k:'thm',  t:'f(x)/x = (f(x) − f(0))/(x − 0) → f′(0) = 0', d:''},
    {k:'calc', t:'|…| ≤ |f(x)/x| → 0', d:'조임'},
    {k:'goal', t:'g′(0) = 0', d:''}
  ],
  concepts:[C.diffq, C.squeeze],
  methods:[
    {name:'정의 + 조임', steps:[
      {t:'차분몫', b:R`$x\neq0$에서 $g$의 $0$에서의 차분몫은
$$\frac{g(x)-g(0)}{x-0}=\frac{f(x)}x\cos\frac1{x^2}$$이다.`},
      {t:'누르기', b:R`$|\cos\frac1{x^2}|\le1$이고 $f(0)=0$이므로
$$\left|\frac{f(x)}x\cos\frac1{x^2}\right|\le\left|\frac{f(x)-f(0)}{x-0}\right|\to|f'(0)|=0\quad(x\to0)$$이다. 조임 정리에 의하여 차분몫의 극한이 존재하고 $g'(0)=0$이다. 따라서 $g$는 $x=0$에서 미분가능하다. ∎`,
       why:R`$f$의 연속성이나 $f'$의 연속성은 필요 없어요. 0에서의 미분가능성($f'(0)=0$) 하나면 충분해요.`}
    ]}
  ],
  answer:R`$\left|\frac{g(x)}x\right|\le\left|\frac{f(x)}x\right|\to f'(0)=0$ 이므로 미분가능, $g'(0)=0$`,
  half:[R`**차분몫 $\frac{f(x)}x\cos\frac1{x^2}$ 쓰기**.`, R`**$\frac{f(x)}x\to f'(0)=0$, $|\cos|\le1$** → $g'(0)=0$.`],
  traps:[R`곱의 미분법으로 $g'(x)$를 구해 $x\to0$ 극한을 취하면 안 돼요: $f'$이 연속이라는 보장도 없고, $\cos\frac1{x^2}$의 미분은 발산해요.`]
},

// ═══════════════════════════════════════
'2017b7': {
  kind:'서술형',
  title:R`$|f^{(n)}(x)|\le n^2(|x|+2)$인 비상수 $f$의 $(-1,1)$ 영점은 유한개`,
  problem:R`상수함수가 아닌 함수 $f:\mathbb{R}\to\mathbb{R}$가 무한번 미분가능하고 모든 실수 $x$와 자연수 $n$에 대하여
$$|f^{(n)}(x)|\le n^2(|x|+2)$$를 만족시킬 때, 집합 $\{x\in\mathbb{R}\mid f(x)=0,\ |x|<1\}$이 유한집합임을 보이시오. [5점]
※ 다음 정리들은 필요하면 증명 없이 사용할 수 있다.
(가) $c\in(a,b)$이고 함수 $f(x)$가 열린구간 $(a,b)$에서 $(n+1)$번 미분가능할 때, $T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(c)}{k!}(x-c)^k$, $R_n(x)=f(x)-T_n(x)$로 놓으면 $R_n(x)=\frac{f^{(n+1)}(t_x)}{(n+1)!}(x-c)^{n+1}$이 되는 $t_x$가 $c$와 $x$ 사이에 존재한다.
(나) 함수 $g(x)$가 $|x-c|<r$ ($r>0$, $c$는 상수)인 모든 $x\in\mathbb{R}$에 대하여 $g(x)=\sum_{n=0}^\infty a_n(x-c)^n$일 때, 모든 자연수 $n$에 대하여 $x_n\neq c$, $g(x_n)=0$이고 $\lim x_n=c$인 수열 $\{x_n\}$이 존재하면 $|x-c|<r$인 모든 $x\in\mathbb{R}$에 대하여 $g(x)=0$이다.`,
  idea: R`귀류법: 영점이 무한개면 $[-1,1]$ 안이라 볼차노–바이어슈트라스로 집적점 $c$와 $x_n\to c$, $x_n\neq c$. (가)로 나머지항 $|R_n|\le\frac{(n+1)^2(|t|+2)}{(n+1)!}|x-c|^{n+1}\to0$ → $f$는 $c$ 중심 테일러급수와 같음(아무 반지름 $r$에서). (나)로 $f\equiv0$ → 상수함수, 모순.`,
  flow:[
    {k:'thm',  t:'귀류: 영점 집합 Z가 무한', d:'Z ⊂ [−1, 1] 유계'},
    {k:'thm',  t:'볼차노–바이어슈트라스: xₙ → c, xₙ ≠ c, f(xₙ) = 0', d:''},
    {k:'calc', t:'|x − c| < r: |Rₙ(x)| ≤ (n+1)²(|c| + r + 2) r^(n+1)/(n+1)!', d:''},
    {k:'thm',  t:'계승이 이김 → Rₙ → 0 → f = 테일러급수', d:'(가)'},
    {k:'thm',  t:'(나) → |x − c| < r에서 f ≡ 0', d:'r 임의 → ℝ 전체'},
    {k:'goal', t:'상수함수가 되어 모순 → 유한집합', d:''}
  ],
  concepts:[C.bw, C.taylorrem, C.analytic],
  methods:[
    {name:'귀류 + 테일러 + 항등정리', steps:[
      {t:'1. 집적점', b:R`$Z=\{x\mid f(x)=0,\ |x|<1\}$가 무한집합이라고 가정하자. $Z$의 서로 다른 원소로 수열을 만들면 이 수열은 $[-1,1]$에서 유계이므로, 볼차노–바이어슈트라스 정리에 의하여 수렴하는 부분수열 $x_n\to c\in[-1,1]$이 존재한다. 각 항이 서로 다르므로 $c$와 같은 항은 많아야 하나이고, 그 항을 제외하면 $x_n\neq c$라 할 수 있다.`},
      {t:'2. 나머지항', b:R`$r>0$을 고정하고 $|x-c|<r$이라 하자. (가)에서 $t_x$는 $c$와 $x$ 사이에 있으므로 $|t_x|\le|c|+r\le1+r$이고, 주어진 조건에 의하여
$$|R_n(x)|\le\frac{(n+1)^2(r+3)}{(n+1)!}r^{n+1}\to0\quad(n\to\infty)$$이다. 따라서 $|x-c|<r$에서 $f(x)=\sum_{k=0}^\infty\frac{f^{(k)}(c)}{k!}(x-c)^k$이다.`,
       why:R`$\frac{(n+1)^2r^{n+1}}{(n+1)!}$은 비율판정으로 보면 $\frac{(n+2)^2r}{(n+1)^2(n+2)}\to0$이라 0으로 가요. 계승은 거듭제곱·다항식보다 빨라요.`},
      {t:'3. 항등정리', b:R`$x_n\to c$, $x_n\neq c$, $f(x_n)=0$이므로 (나)에 의하여 $|x-c|<r$에서 $f\equiv0$이다. $r$은 임의의 양수이므로 $\mathbb{R}$ 전체에서 $f\equiv0$이고, $f$는 상수함수가 되어 가정에 모순이다.`},
      {t:'결론', b:R`따라서 $\{x\mid f(x)=0,\ |x|<1\}$은 유한집합이다. ∎`}
    ]}
  ],
  answer:R`귀류법: 무한이면 집적점 $c$ → 나머지항 $\to0$으로 $f$=테일러급수 → (나)로 $f\equiv0$, 상수함수라 모순`,
  half:[R`**무한 → 볼차노–바이어슈트라스로 $x_n\to c$, $x_n\neq c$**.`, R`**$|R_n|\le\frac{(n+1)^2(r+3)r^{n+1}}{(n+1)!}\to0$ → (나) → $f\equiv0$ 모순**.`],
  traps:[R`$c=\pm1$일 수도 있어요($|x|<1$은 열린구간). 그래서 반지름 $r$을 1보다 크게 잡을 수 있다는 것(모든 $r$)이 중요.`, R`$x_n\neq c$ 조건을 빼먹으면 (나)를 쓸 수 없어요.`]
},

// ═══════════════════════════════════════
'2016a11': {
  kind:'서술형',
  title:R`$|f'|\le M$, $f(0)>0$: $f(x)\le f(0)+Mx$, $0\le M<1$이면 $f(x)=x$의 해가 유일`,
  problem:R`함수 $f:[0,\infty)\to\mathbb{R}$가 구간 $[0,\infty)$에서 미분가능하다. 모든 점 $x\in[0,\infty)$에 대하여 $|f'(x)|\le M$이고 $f(0)>0$일 때, $f(x)\le f(0)+Mx$임을 보이시오. 또한 $0\le M<1$이면 방정식 $f(x)=x$는 단 하나의 해를 가짐을 보이시오. (단, $M$은 상수이다.) [4점]`,
  idea: R`평균값 정리 $f(x)-f(0)=f'(c)x\le Mx$. $g(x)=f(x)-x$: $g(0)=f(0)>0$, $g(x)\le f(0)-(1-M)x$ → 충분히 큰 $x$에서 음수 → 중간값 정리로 존재. $g'=f'-1\le M-1<0$ → 순감소 → 유일.`,
  flow:[
    {k:'thm',  t:'평균값 정리: f(x) − f(0) = f′(c)x ≤ Mx', d:'x > 0 (x = 0은 자명)'},
    {k:'calc', t:'g(x) = f(x) − x ≤ f(0) − (1 − M)x', d:''},
    {k:'calc', t:'x₁ = f(0)/(1 − M) + 1 → g(x₁) < 0, g(0) > 0', d:''},
    {k:'thm',  t:'중간값 정리 → 해 존재', d:'미분가능 → 연속'},
    {k:'thm',  t:'g′ = f′ − 1 ≤ M − 1 < 0 → 순감소', d:'해 유일'},
    {k:'goal', t:'f(x) = x의 해는 단 하나', d:''}
  ],
  concepts:[C.mvt, C.ivt, C.monod],
  methods:[
    {name:'평균값 + 중간값 + 단조', steps:[
      {t:'부등식', b:R`$x>0$이면 평균값 정리에 의하여 $f(x)-f(0)=f'(c)x$인 $c\in(0,x)$가 존재하고, $|f'(c)|\le M$이므로 $f(x)-f(0)\le Mx$이다. $x=0$에서는 등호가 성립한다. 따라서 모든 $x\ge0$에 대하여 $f(x)\le f(0)+Mx$이다.`},
      {t:'존재', b:R`$g(x)=f(x)-x$라 하면 $f$가 미분가능하므로 $g$는 연속이고 $g(0)=f(0)>0$이다. 앞의 부등식에서 $g(x)\le f(0)+Mx-x=f(0)-(1-M)x$이고 $1-M>0$이므로, $x_1=\frac{f(0)}{1-M}+1$이라 하면 $g(x_1)\le-(1-M)<0$이다. 중간값 정리에 의하여 $g(a)=0$인 $a\in(0,x_1)$가 존재한다.`},
      {t:'유일', b:R`$g'(x)=f'(x)-1\le M-1<0$이므로, 평균값 정리에 의하여 $a<b$이면 $g(b)-g(a)=g'(c)(b-a)<0$이다. 즉 $g$는 순감소함수이므로 $g(x)=0$의 해는 하나뿐이다. 따라서 $f(x)=x$의 해는 유일하다. ∎`,
       why:R`$M<1$이 두 군데에서 쓰여요: 존재($-(1-M)x$가 음수로 커짐)와 유일($g'<0$).`}
    ]},
    {name:'유일성: 귀류 + 평균값 정리', steps:[
      {t:'두 해 a < b', b:R`두 해 $a<b$가 있다고 가정하면 $f(a)=a$, $f(b)=b$이고, 평균값 정리에 의하여 $f'(c)=\frac{b-a}{b-a}=1>M$인 $c$가 존재한다. 이는 $|f'|\le M$에 모순이다.`}
    ]}
  ],
  answer:R`평균값 정리로 $f(x)\le f(0)+Mx$; $g=f-x$에 중간값 정리(존재), $g'\le M-1<0$(유일)`,
  half:[R`**평균값 정리 → $f(x)\le f(0)+Mx$**.`, R`**$g(0)>0$, $g(x_1)<0$ + 중간값 정리 / $g'<0$ → 유일**.`],
  traps:[R`존재를 보일 때 $g$가 음수가 되는 **구체적인 점**을 제시하지 않고 "결국 음수"라고만 쓰면 감점.`]
},

// ═══════════════════════════════════════
'2014a9': {
  kind:'기입형',
  title:R`[기입형 9번] $x^6\sin\frac1{x^r}+x^r\sin\frac1{x^2}$의 $f'$이 0에서 연속인 $r$의 조건`,
  problem:R`(2014학년도 전공A 기입형 9번) 양수 $r>0$에 대하여 함수 $f:\mathbb{R}\to\mathbb{R}$를 다음과 같이 정의하자.
$$f(x)=\begin{cases}x^6\sin\dfrac1{x^r}+x^r\sin\dfrac1{x^2},&x>0\\0,&x\le0\end{cases}$$함수 $f$의 도함수 $f'$이 $x=0$에서 연속이기 위한 필요충분조건을 $r$에 대한 부등식으로 나타내시오. [2점]`,
  idea: R`$f'(0)$ 존재: $\frac{f(x)}x=x^5\sin\frac1{x^r}+x^{r-1}\sin\frac1{x^2}\to0$ ⟺ $r>1$. $x>0$에서 $f'=6x^5\sin(\cdot)-rx^{5-r}\cos\frac1{x^r}+rx^{r-1}\sin\frac1{x^2}-2x^{r-3}\cos\frac1{x^2}$ → 0이려면 진동항의 지수가 양수: $5-r>0$, $r-3>0$. 답 $3<r<5$.`,
  flow:[
    {k:'calc', t:'f′(0⁻) = 0, f(x)/x → 0 ⇔ r > 1', d:'f′(0) = 0'},
    {k:'calc', t:'x > 0: f′ = 6x⁵ sin − r x^(5−r) cos(x^(−r)) + r x^(r−1) sin(x^(−2)) − 2x^(r−3) cos(x^(−2))', d:''},
    {k:'thm',  t:'x^a·(진동) → 0 ⇔ a > 0', d:'5 − r > 0, r − 3 > 0'},
    {k:'goal', t:'3 < r < 5', d:''}
  ],
  concepts:[C.diffq, C.squeeze],
  methods:[
    {name:'지수 비교', steps:[
      {t:R`$f'(0)$`, b:R`$x\le0$에서 $f=0$이므로 좌미분계수는 0이다. $x>0$에서 $\frac{f(x)}x=x^5\sin\frac1{x^r}+x^{r-1}\sin\frac1{x^2}$이고, 이것이 $x\to0^+$일 때 0으로 수렴하는 것은 $r>1$인 것과 동치이다. 이때 $f'(0)=0$이다.`},
      {t:R`$x>0$의 $f'$`, b:R`$x>0$에서
$$f'(x)=6x^5\sin\tfrac1{x^r}-rx^{5-r}\cos\tfrac1{x^r}+rx^{r-1}\sin\tfrac1{x^2}-2x^{r-3}\cos\tfrac1{x^2}$$이다.`},
      {t:'조건', b:R`$\lim_{x\to0^+}f'(x)=0$이려면 진동하는 각 항의 거듭제곱 지수가 양수이어야 하므로 $5-r>0$, $r-1>0$, $r-3>0$, 즉 $3<r<5$이다. 이때 네 항은 모두 $|x^a|$ ($a>0$)로 눌려 0으로 수렴한다. 역으로 $r\ge5$ 또는 $r\le3$이면 해당 항이 0으로 수렴하지 않고, 진동 주기가 서로 달라 다른 항이 이를 상쇄할 수 없다. 따라서 구하는 조건은 $3<r<5$이다.`,
       why:R`$x^a\times$(진동하는 값)은 $a>0$이면 0으로 눌리고, $a\le0$이면 진동이 살아남아요. 그래서 각 항의 지수가 양수인지만 보면 돼요.`}
    ]}
  ],
  answer:R`$3<r<5$`,
  check:[R`$r=4$로 확인: 지수 $5-r=1$, $r-3=1$ → 모두 0으로 ✓`],
  traps:[R`$f'(0)$ 존재 조건($r>1$)만 쓰고 끝내기 — "도함수의 연속"까지 요구해요.`, R`$\left(\sin\frac1{x^r}\right)'=-\frac{r}{x^{r+1}}\cos\frac1{x^r}$의 지수 계산 실수 주의.`]
},

// ═══════════════════════════════════════
'2020a12': {
  kind:'서술형',
  title:R`명제 $P$: "모든 $x$에서 $f\neq0$ 또는 $f'\neq0$이면 $S=\{f=0,|x|\le1\}$은 유한" — 대우와 증명`,
  problem:R`실수 전체의 집합에서 미분가능한 함수 $f$에 대하여
$$S=\{x\mid f(x)=0,\ -1\le x\le1\}$$라 하자. 다음 명제 $P$의 대우명제를 쓰고, $P$를 증명하시오. [4점]
$P$: 모든 $x\in\mathbb{R}$에 대하여 $f(x)\neq0$이거나 $f'(x)\neq0$이면 $S$는 유한집합이다.`,
  idea: R`대우: "$S$가 무한집합이면 $f(c)=0$이고 $f'(c)=0$인 $c\in\mathbb{R}$이 존재한다." 증명: 무한집합 → $[-1,1]$에서 볼차노–바이어슈트라스로 $x_n\to c$, $x_n\neq c$. 연속성 $f(c)=0$, 미분 정의 $f'(c)=\lim\frac{f(x_n)-f(c)}{x_n-c}=0$.`,
  flow:[
    {k:'thm',  t:'대우: S 무한 ⇒ ∃c: f(c) = 0 그리고 f′(c) = 0', d:'"또는"의 부정 = "그리고"'},
    {k:'thm',  t:'S ⊂ [−1, 1] 무한 → xₙ ∈ S 서로 다름, xₙ → c', d:'볼차노–바이어슈트라스'},
    {k:'calc', t:'f 연속 → f(c) = lim f(xₙ) = 0', d:''},
    {k:'calc', t:'f′(c) = lim (f(xₙ) − f(c))/(xₙ − c) = lim 0 = 0', d:'xₙ ≠ c'},
    {k:'goal', t:'대우가 참 → P 참', d:''}
  ],
  concepts:[C.contra, C.bw, C.diffq],
  methods:[
    {name:'대우 + 집적점', steps:[
      {t:'대우명제', b:R`$P$의 대우명제는 "$S$가 무한집합이면, $f(x)=0$이고 $f'(x)=0$인 $x\in\mathbb{R}$가 존재한다."이다.`},
      {t:'집적점', b:R`$S$가 무한집합이라 하면 서로 다른 $x_n\in S$를 택할 수 있다. 이 수열은 $[-1,1]$에서 유계이므로 볼차노–바이어슈트라스 정리에 의하여 수렴하는 부분수열이 있고, 이를 다시 $x_n$이라 하면 $x_n\to c\in[-1,1]$이다. 각 항이 서로 다르므로 $c$와 같은 항은 많아야 하나이고, 이를 제외하면 $x_n\neq c$이다.`},
      {t:R`$f(c)=0$`, b:R`$f$는 미분가능하므로 연속이고, 따라서 $f(c)=\lim f(x_n)=0$이다.`},
      {t:R`$f'(c)=0$`, b:R`$f'(c)$가 존재하므로 수열을 이용하여 계산할 수 있고
$$f'(c)=\lim_{n\to\infty}\frac{f(x_n)-f(c)}{x_n-c}=\lim_{n\to\infty}\frac{0-0}{x_n-c}=0$$이다. 따라서 대우명제가 참이므로 $P$도 참이다. ∎`,
       why:R`$f'(c)$가 존재한다는 걸 알고 있으니, 아무 수열 $x_n\to c$ ($x_n\neq c$)로 극한을 계산해도 같은 값이 나와요.`}
    ]}
  ],
  answer:R`대우: $S$가 무한집합이면 $f(c)=f'(c)=0$인 $c$가 존재. 증명: 집적점 $c$에서 $f(c)=0$(연속), $f'(c)=\lim\frac{0-0}{x_n-c}=0$`,
  half:[R`**대우명제를 정확히** ("또는"의 부정 → "그리고", "모든"의 부정 → "존재").`, R`**$x_n\to c$, $x_n\neq c$ → $f(c)=0$, $f'(c)=0$**.`],
  traps:[R`대우를 "$S$가 무한이면 모든 $x$에서 $f=0$이고 $f'=0$"으로 쓰는 실수 — "모든"의 부정은 "어떤".`, R`$x_n\neq c$를 확보하지 않으면 차분몫의 분모가 0.`]
},

// ═══════════════════════════════════════
'2022a7': {
  kind:'서술형',
  title:R`$\frac1{(1-x)^3}=\sum a_nx^n$, $\frac{x(1+x)}{(1-x)^3}=\sum b_nx^n$: $\lim\frac{b_n}{a_n}$, $\sum\frac{n^2}{3^n}$`,
  problem:R`$|x|<1$인 실수 $x$에 대하여
$$\frac1{(1-x)^3}=\sum_{n=0}^\infty a_nx^n,\qquad\frac{x(1+x)}{(1-x)^3}=\sum_{n=0}^\infty b_nx^n$$일 때, $\displaystyle\lim_{n\to\infty}\frac{b_n}{a_n}$의 값을 풀이 과정과 함께 쓰시오. 또한, 무한급수 $\displaystyle\sum_{n=1}^\infty\frac{n^2}{3^n}$의 값을 쓰시오. [4점]
※ $|x|<1$인 실수 $x$에 대하여 $\frac1{1-x}=\sum_{n=0}^\infty x^n$이다. (필요하면 증명 없이 사용)`,
  idea: R`$\frac1{1-x}$을 두 번 미분: $\frac2{(1-x)^3}=\sum n(n-1)x^{n-2}$ → $a_n=\frac{(n+1)(n+2)}2$. $b_n=a_{n-1}+a_{n-2}=\frac{n(n+1)}2+\frac{(n-1)n}2=n^2$. 비 $\to2$. $x=\frac13$ 대입하면 $\sum\frac{n^2}{3^n}=\frac{\frac13\cdot\frac43}{\frac8{27}}=\frac32$.`,
  flow:[
    {k:'calc', t:'(1/(1−x))″ = 2/(1−x)³ = Σ n(n−1)xⁿ⁻²', d:''},
    {k:'calc', t:'aₙ = (n+1)(n+2)/2', d:''},
    {k:'calc', t:'x(1+x)Σaₖxᵏ → bₙ = aₙ₋₁ + aₙ₋₂ = n²', d:''},
    {k:'calc', t:'bₙ/aₙ = 2n²/((n+1)(n+2)) → 2', d:''},
    {k:'goal', t:'x = 1/3: Σ n²/3ⁿ = 3/2', d:''}
  ],
  concepts:[C.pwdiff, C.radius],
  methods:[
    {name:'항별 미분 + 계수 비교', steps:[
      {t:R`$a_n$`, b:R`$\frac1{1-x}=\sum x^n$을 수렴반경 안에서 두 번 항별 미분하면
$$\frac2{(1-x)^3}=\sum_{n\ge2}n(n-1)x^{n-2}=\sum_{m\ge0}(m+2)(m+1)x^m$$이므로 $a_n=\frac{(n+1)(n+2)}2$이다.`},
      {t:R`$b_n$`, b:R`$\frac{x(1+x)}{(1-x)^3}=(x+x^2)\sum a_kx^k$에서 $x^n$의 계수를 비교하면 $b_n=a_{n-1}+a_{n-2}$ ($a_{-1}=a_{-2}=0$)이다. 따라서 $n\ge1$이면
$$b_n=\frac{n(n+1)}2+\frac{(n-1)n}2=n^2$$이고 $b_0=0$이다.`},
      {t:'극한', b:R`따라서 $\frac{b_n}{a_n}=\frac{2n^2}{(n+1)(n+2)}\to2$이다.`},
      {t:'급수', b:R`$\sum n^2x^n=\frac{x(1+x)}{(1-x)^3}$에 $x=\frac13$을 대입하면
$$\sum_{n=1}^\infty\frac{n^2}{3^n}=\frac{\frac13\cdot\frac43}{(\frac23)^3}=\frac49\cdot\frac{27}8=\frac32$$이다.`,
       why:R`$b_n=n^2$이라는 게 이 문제의 핵심 연결고리예요. 둘째 질문은 첫째 결과에 $x=\frac13$을 넣으라는 뜻.`}
    ]}
  ],
  answer:R`$\displaystyle\lim\frac{b_n}{a_n}=2$, $\displaystyle\sum_{n=1}^\infty\frac{n^2}{3^n}=\frac32$`,
  half:[R`**$a_n=\frac{(n+1)(n+2)}2$, $b_n=n^2$** (미분 + 계수 비교).`, R`**극한 2, $x=\frac13$ 대입으로 $\frac32$**.`],
  traps:[R`지수 이동($x\cdot x^k=x^{k+1}$)에서 $b_n=a_n+a_{n-1}$로 잘못 쓰는 실수. $x+x^2$이라 $a_{n-1}+a_{n-2}$.`]
},

// ═══════════════════════════════════════
'2014a8': {
  kind:'기입형',
  title:R`[기입형 8번] $\sum\frac{(-1)^nx^n}{5^n\sqrt n}$의 수렴구간`,
  problem:R`(2014학년도 전공A 기입형 8번) 거듭제곱급수(멱급수, power series) $\displaystyle\sum_{n=1}^\infty\frac{(-1)^nx^n}{5^n\sqrt n}$의 수렴구간을 구하시오. [2점]`,
  idea: R`비판정: $\left|\frac{a_{n+1}}{a_n}\right|=\frac15\sqrt{\frac n{n+1}}\to\frac15$ → $R=5$. $x=5$: $\sum\frac{(-1)^n}{\sqrt n}$ 교대급수 → 수렴. $x=-5$: $\sum\frac1{\sqrt n}$ ($p=\frac12$) → 발산. 답 $(-5,5]$.`,
  flow:[
    {k:'calc', t:'비판정 → R = 5', d:''},
    {k:'calc', t:'x = 5: Σ(−1)ⁿ/√n → 교대급수 수렴', d:''},
    {k:'calc', t:'x = −5: Σ 1/√n → p = ½ 발산', d:''},
    {k:'goal', t:'(−5, 5]', d:''}
  ],
  concepts:[C.radius],
  methods:[
    {name:'반경 + 끝점', steps:[
      {t:'반경', b:R`$a_n=\frac{(-1)^n}{5^n\sqrt n}$이라 하면 $\left|\frac{a_{n+1}}{a_n}\right|=\frac15\sqrt{\frac n{n+1}}\to\frac15$이므로 비판정법에 의하여 수렴반경은 $R=5$이다.`},
      {t:'끝점', b:R`$x=5$이면 급수는 $\sum\frac{(-1)^n}{\sqrt n}$이고, $\frac1{\sqrt n}$은 감소하면서 0으로 수렴하므로 교대급수 판정법에 의하여 수렴한다. $x=-5$이면 $(-1)^n(-5)^n=5^n$이므로 급수는 $\sum\frac1{\sqrt n}$이 되어 발산한다.`,
       why:R`비판정은 반경 안·밖만 알려주고, 경계 $|x|=R$에서는 아무 말도 안 해요. 그래서 끝점은 직접 넣어 확인해야 해요.`},
      {t:'답', b:R`따라서 수렴구간은 $(-5,\ 5]$이다.`}
    ]}
  ],
  answer:R`$(-5,\ 5]$`,
  check:[R`$x=-5$에서 $(-1)^n(-5)^n=(+5)^n$ — 부호가 사라져 양항급수가 되는지 확인.`],
  traps:[R`끝점 부호를 거꾸로 해서 $[-5,5)$로 쓰는 실수.`]
},

// ═══════════════════════════════════════
'2027b10': {
  isNew:true, year:2027, type:'전공B', cat:'series', pts:4,
  kind:'서술형',
  title:R`$x_n=n\int_6^{6+\frac1n\sin\frac{n\pi}2}\sqrt{1+t^2}dt=\sqrt{1+y_n^2}\sin\frac{n\pi}2$: $\lim y_n$, $x_n$ 부분수열 극한`,
  problem:R`자연수 $n$에 대하여 $x_n=n\displaystyle\int_6^{6+\frac1n\sin\left(\frac{n\pi}2\right)}\sqrt{1+t^2}\,dt$라 하자. 모든 항이 양수이고 수렴하는 수열 $\{y_n\}$이 $x_n=\sqrt{1+y_n^2}\sin\left(\dfrac{n\pi}2\right)$를 만족시킬 때, 수열 $\{y_n\}$의 극한을 풀이 과정과 함께 쓰시오. 또한 수열 $\{x_n\}$의 수렴하는 부분수열의 극한을 모두 쓰시오. [4점]`,
  idea: R`$s_n=\sin\frac{n\pi}2\in\{1,0,-1,0\}$. 적분의 평균값 정리: $x_n=n\cdot\frac{s_n}n\sqrt{1+c_n^2}=s_n\sqrt{1+c_n^2}$, $c_n$은 6과 $6+\frac{s_n}n$ 사이. $n$ 홀수면 $\sqrt{1+y_n^2}=\sqrt{1+c_n^2}$ → $y_n=c_n\to6$. $x_n$은 $n\equiv1,3\pmod4$에서 $\pm\sqrt{37}$, 짝수에서 0.`,
  flow:[
    {k:'calc', t:'sₙ = sin(nπ/2): 1, 0, −1, 0 반복', d:''},
    {k:'thm',  t:'적분의 평균값 정리: xₙ = sₙ√(1 + cₙ²)', d:'|cₙ − 6| ≤ 1/n'},
    {k:'calc', t:'n 홀수: √(1 + yₙ²) = √(1 + cₙ²), yₙ > 0 → yₙ = cₙ', d:''},
    {k:'calc', t:'cₙ → 6 → lim yₙ = 6', d:'(yₙ 수렴하므로 홀수항 극한 = 전체 극한)'},
    {k:'goal', t:'부분수열 극한: √37, 0, −√37', d:'n ≡ 1, 짝수, 3 (mod 4)'}
  ],
  concepts:[C.intmvt, C.subseq],
  methods:[
    {name:'적분의 평균값 정리', steps:[
      {t:'평균값', b:R`$s_n=\sin\frac{n\pi}2$, $h_n=\frac{s_n}n$이라 하자. $h_n\neq0$이면 적분의 평균값 정리에 의하여 $6$과 $6+h_n$ 사이의 $c_n$이 존재하여
$$x_n=n\cdot h_n\sqrt{1+c_n^2}=s_n\sqrt{1+c_n^2}$$이다. $h_n=0$, 즉 $n$이 짝수이면 $x_n=0$이다.`},
      {t:R`$\lim y_n$`, b:R`$n$이 홀수이면 $s_n=\pm1$이므로 $\sqrt{1+y_n^2}=\sqrt{1+c_n^2}$이고, $y_n,c_n>0$이므로 $y_n=c_n$이다. $|c_n-6|\le\frac1n\to0$이므로 홀수항 부분수열은 6으로 수렴한다. $\{y_n\}$이 수렴하므로 그 극한은 부분수열의 극한과 같고, $\lim y_n=6$이다.`,
       why:R`짝수항에서는 $x_n=0$이라 $y_n$이 무엇이든 식이 성립해요. 그래서 "수렴한다"는 조건으로 홀수항의 극한을 전체 극한으로 씁니다.`},
      {t:'부분수열 극한', b:R`$n\equiv1\pmod4$이면 $x_n=\sqrt{1+c_n^2}\to\sqrt{37}$, $n\equiv3\pmod4$이면 $x_n=-\sqrt{1+c_n^2}\to-\sqrt{37}$, $n$이 짝수이면 $x_n=0$이다. 이 세 부분수열이 $\mathbb N$ 전체를 덮으므로, 수렴하는 부분수열의 극한은 $\sqrt{37},\ 0,\ -\sqrt{37}$뿐이다.`}
    ]}
  ],
  answer:R`$\lim y_n=6$; $\{x_n\}$의 수렴하는 부분수열의 극한: $\sqrt{37},\ 0,\ -\sqrt{37}$`,
  half:[R`**적분의 평균값 정리로 $x_n=s_n\sqrt{1+c_n^2}$, $c_n\to6$** → $\lim y_n=6$.`, R`**$n$을 mod 4로 나눠 $\sqrt{37},0,-\sqrt{37}$**.`],
  traps:[R`짝수 $n$에서 $x_n=0$인 부분수열을 빠뜨리기 쉬워요. "모두"라고 했으니 0도 포함.`, R`$n\equiv3$일 때 적분 구간이 거꾸로($6-\frac1n$부터 6) → 음수 $-\sqrt{37}$.`]
},

// ═══════════════════════════════════════
'2024a10': {
  kind:'서술형',
  title:R`$a_n=\int_0^1(1-x^2)^ndx$: $a_{n+1}=f(n)a_n$의 $f(n)$, $\sum(a_n)^\alpha$ 수렴 범위`,
  problem:R`수열 $\{a_n\}$이 $a_n=\displaystyle\int_0^1(1-x^2)^n\,dx$일 때, $a_{n+1}=f(n)a_n$을 만족시키는 $f(n)$을 구하고, $\displaystyle\sum_{n=1}^\infty(a_n)^\alpha$이 수렴하는 실수 $\alpha$의 범위를 풀이 과정과 함께 쓰시오. [4점]
※ 다음 식은 필요하면 증명 없이 사용할 수 있다.
모든 자연수 $n$에 대하여 $n^{n+\frac12}e^{-n}\le n!\le n^{n+\frac12}e^{1-n}$이다.`,
  idea: R`부분적분: $a_{n+1}=\int(1-x^2)^{n+1}=2(n+1)\int x^2(1-x^2)^n=2(n+1)(a_n-a_{n+1})$ → $f(n)=\frac{2n+2}{2n+3}$. 곱하면 $a_n=\frac{4^n(n!)^2}{(2n+1)!}$, 주어진 부등식으로 $\frac{c_1}{\sqrt n}\le a_n\le\frac{c_2}{\sqrt n}$ → $\sum a_n^\alpha$ 수렴 ⟺ $\frac\alpha2>1$ ⟺ $\alpha>2$.`,
  flow:[
    {k:'calc', t:'부분적분: aₙ₊₁ = 2(n+1)(aₙ − aₙ₊₁)', d:'x² = 1 − (1 − x²)'},
    {k:'calc', t:'f(n) = 2(n+1)/(2n+3)', d:''},
    {k:'calc', t:'aₙ = 4ⁿ(n!)²/(2n+1)!', d:'a₀ = 1부터 곱'},
    {k:'thm',  t:'주어진 부등식 → c₁/√n ≤ aₙ ≤ c₂/√n', d:''},
    {k:'goal', t:'Σ aₙ^α 수렴 ⇔ α/2 > 1 ⇔ α > 2', d:'p-급수'}
  ],
  concepts:[C.pseries],
  methods:[
    {name:'부분적분 + 스털링 부등식', steps:[
      {t:R`$f(n)$`, b:R`부분적분에 의하여
$$a_{n+1}=\left[x(1-x^2)^{n+1}\right]_0^1+2(n+1)\int_0^1x^2(1-x^2)^ndx$$이다. $x^2=1-(1-x^2)$이므로 $\int_0^1x^2(1-x^2)^ndx=a_n-a_{n+1}$이고, 따라서 $a_{n+1}=2(n+1)(a_n-a_{n+1})$, 즉 $(2n+3)a_{n+1}=(2n+2)a_n$이다. 그러므로 $f(n)=\frac{2(n+1)}{2n+3}$이다.`},
      {t:'닫힌 꼴', b:R`$a_0=1$이므로
$$a_n=\prod_{k=1}^n\frac{2k}{2k+1}=\frac{(2^nn!)^2}{(2n+1)!}$$이다.`},
      {t:'크기', b:R`주어진 부등식에서 $(n!)^2\le n^{2n+1}e^{2-2n}$, $(2n+1)!\ge(2n+1)^{2n+\frac32}e^{-2n-1}$이므로
$$a_n\le e^3\left(\tfrac{2n}{2n+1}\right)^{2n}\frac{n}{(2n+1)^{3/2}}\le\frac{e^3}{\sqrt{2n}}$$이다. 반대로 $(n!)^2\ge n^{2n+1}e^{-2n}$, $(2n+1)!\le(2n+1)^{2n+\frac32}e^{-2n}$이므로
$$a_n\ge\left(1-\tfrac1{2n+1}\right)^{2n}\frac{n}{(2n+1)^{3/2}}\ge\frac{e^{-1}}{3\sqrt3\sqrt n}$$이다. 따라서 양의 상수 $c_1,c_2$에 대하여 $c_1n^{-1/2}\le a_n\le c_2n^{-1/2}$이다.`,
       why:R`정확한 상수는 중요하지 않아요. "$a_n$이 $\frac1{\sqrt n}$과 같은 속도"라는 것만 보이면 돼요. (실제로 $a_n\sqrt n\to\frac{\sqrt\pi}2$)`},
      {t:'수렴 범위', b:R`$\alpha>0$이면 $c_1^\alpha n^{-\alpha/2}\le a_n^\alpha\le c_2^\alpha n^{-\alpha/2}$이므로, 비교판정법에 의하여 $\sum a_n^\alpha$가 수렴하는 것은 $\frac\alpha2>1$, 즉 $\alpha>2$인 것과 동치이다. $\alpha\le0$이면 $0<a_n\le1$이므로 $a_n^\alpha\ge1$이고, 일반항이 0으로 수렴하지 않아 발산한다. 따라서 구하는 범위는 $\alpha>2$이다.`}
    ]}
  ],
  answer:R`$f(n)=\frac{2(n+1)}{2n+3}$, $\alpha>2$`,
  half:[R`**부분적분으로 $f(n)=\frac{2n+2}{2n+3}$**.`, R`**$a_n\asymp\frac1{\sqrt n}$ (주어진 부등식) → $\alpha>2$**.`],
  traps:[R`$\alpha\le0$인 경우도 따로 언급해야 범위가 완성돼요.`, R`하한도 보여야 "$\alpha\le2$이면 발산"이 정당해져요(상한만으론 부족).`]
},

// ═══════════════════════════════════════
'2019b7': {
  kind:'서술형',
  title:R`$a_1=1$, $a_{n+1}=(2a_n^2+1)^{1/5}$: $1\le a_n\le2$이고 수렴함`,
  problem:R`실수열 $\{a_n\}$을
$$a_1=1,\quad a_{n+1}=(2a_n^2+1)^{\frac15}\ (n\ge1)$$로 정의하자. 모든 자연수 $n$에 대하여 $1\le a_n\le2$임을 보이고, 수열 $\{a_n\}$이 수렴함을 보이시오. [5점]`,
  idea: R`범위: $1\le a_n\le2$ → $3\le2a_n^2+1\le9$ → $3^{1/5}\le a_{n+1}\le9^{1/5}$, 그리고 $1<3^{1/5}$, $9^{1/5}<32^{1/5}=2$. 단조: $g(x)=(2x^2+1)^{1/5}$은 $x\ge0$에서 증가, $a_2=3^{1/5}>a_1$ → 귀납적으로 증가. 단조수렴 정리.`,
  flow:[
    {k:'calc', t:'1 ≤ aₙ ≤ 2 → 3 ≤ 2aₙ² + 1 ≤ 9', d:''},
    {k:'calc', t:'1 < 3^(1/5) ≤ aₙ₊₁ ≤ 9^(1/5) < 32^(1/5) = 2', d:'귀납법'},
    {k:'calc', t:'a₂ = 3^(1/5) > 1 = a₁', d:''},
    {k:'thm',  t:'aₙ₊₁ > aₙ → 2aₙ₊₁² + 1 > 2aₙ² + 1 → aₙ₊₂ > aₙ₊₁', d:'증가'},
    {k:'goal', t:'증가 + 위로 유계 → 수렴', d:'단조수렴 정리'}
  ],
  concepts:[C.monobd],
  methods:[
    {name:'귀납법 두 번 + 단조수렴', steps:[
      {t:'유계', b:R`수학적 귀납법으로 $1\le a_n\le2$를 보인다. $a_1=1$이므로 $n=1$에서 성립한다. $1\le a_n\le2$이면 $3\le2a_n^2+1\le9$이고, 5제곱근은 증가함수이므로 $3^{1/5}\le a_{n+1}\le9^{1/5}$이다. $3>1$이므로 $3^{1/5}>1$이고 $9<32$이므로 $9^{1/5}<2$이다. 따라서 $1\le a_{n+1}\le2$이다.`},
      {t:'증가', b:R`다음으로 $\{a_n\}$이 증가수열임을 귀납법으로 보인다. $a_2=3^{1/5}>1=a_1$이다. $a_{n+1}>a_n\ (\ge1>0)$이면 $a_{n+1}^2>a_n^2$이므로 $2a_{n+1}^2+1>2a_n^2+1$이고, 따라서 $a_{n+2}>a_{n+1}$이다.`},
      {t:'수렴', b:R`$\{a_n\}$은 위로 유계($a_n\le2$)인 증가수열이므로 단조수렴 정리에 의하여 수렴한다. ∎`,
       why:R`극한값 $L$은 $L^5=2L^2+1$의 해(약 1.364)지만, 문제는 **수렴함**만 물어요. 극한을 구할 필요는 없어요.`}
    ]}
  ],
  answer:R`귀납법으로 $1\le a_n\le2$, 증가수열; 단조수렴 정리로 수렴`,
  half:[R`**귀납법: $3^{1/5}\le a_{n+1}\le9^{1/5}$, $9<32$** → $1\le a_n\le2$.`, R`**귀납법으로 증가 + 단조수렴 정리**.`],
  traps:[R`"유계이므로 수렴"은 틀린 논리 — 단조성이 꼭 필요해요.`, R`증가를 보일 때 $a_n>0$을 써야 제곱이 순서를 보존해요.`]
},

// ═══════════════════════════════════════
'2023b7': {
  kind:'서술형',
  title:R`$\tan$의 $(\frac\pi2,\frac{3\pi}2)$ 역함수 $g$: $\lim n\{g(1+\frac3n)-g(1)\}$, $\int_0^\infty\frac{g(x)}{1+x^2}dx$`,
  problem:R`구간 $\left(\frac\pi2,\frac{3\pi}2\right)$에서 정의된 함수 $f(x)=\tan x$의 역함수를 $g:\mathbb{R}\to\left(\frac\pi2,\frac{3\pi}2\right)$라 하자. $\displaystyle\lim_{n\to\infty}n\left\{g\left(1+\frac3n\right)-g(1)\right\}$의 값을 풀이 과정과 함께 쓰시오. 또한 $\displaystyle\int_0^\infty\frac{g(x)}{1+x^2}dx$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$g(x)=\pi+\arctan x$, $g'(x)=\frac1{1+x^2}$. 극한 $=3g'(1)=\frac32$. 적분: $\int_0^\infty\frac{\pi+\arctan x}{1+x^2}dx=\pi\cdot\frac\pi2+\left[\frac{\arctan^2x}2\right]_0^\infty=\frac{\pi^2}2+\frac{\pi^2}8=\frac{5\pi^2}8$.`,
  flow:[
    {k:'thm',  t:'g(x) = π + arctan x', d:'치역 (π/2, 3π/2)'},
    {k:'calc', t:'g′(x) = 1/(1 + x²)', d:'역함수 미분'},
    {k:'calc', t:'극한 = 3·g′(1) = 3/2', d:'미분계수 정의 (h = 3/n)'},
    {k:'calc', t:'∫ (π + arctan x)/(1 + x²) = π·arctan x + (arctan x)²/2', d:''},
    {k:'goal', t:'3/2, 5π²/8', d:''}
  ],
  concepts:[C.invder, C.diffq, C.ftc],
  methods:[
    {name:'가지 명시 + 치환', steps:[
      {t:R`$g$의 식`, b:R`$y\in(\frac\pi2,\frac{3\pi}2)$에 대하여 $\tan y=x$인 것은 $y-\pi\in(-\frac\pi2,\frac\pi2)$이고 $\tan(y-\pi)=x$인 것과 동치이다. 따라서 $g(x)=\pi+\arctan x$이다.`},
      {t:'극한', b:R`$g$는 미분가능하고 $g'(x)=\frac1{1+x^2}$이다. $h=\frac3n$이라 하면 $h\to0$이고
$$n\left\{g\left(1+\tfrac3n\right)-g(1)\right\}=3\cdot\frac{g(1+h)-g(1)}h\to3g'(1)=\frac32$$이다.`},
      {t:'적분', b:R`$u=g(x)$로 치환하면 $du=\frac{dx}{1+x^2}$이고 $x$가 $0$에서 $\infty$로 갈 때 $u$는 $\pi$에서 $\frac{3\pi}2$로 간다. 따라서
$$\int_0^\infty\frac{g(x)}{1+x^2}dx=\int_\pi^{3\pi/2}u\,du=\frac12\left(\frac{9\pi^2}4-\pi^2\right)=\frac{5\pi^2}8$$이다.`,
       why:R`$u=g(x)$ 치환이 가장 깔끔해요. 끝값이 $\arctan$이면 $0\to\frac\pi2$인데, 이 가지에서는 $\pi\to\frac{3\pi}2$로 $\pi$만큼 밀려요.`}
    ]},
    {name:'직접 적분', steps:[
      {t:'나눠서', b:R`$g(x)=\pi+\arctan x$이므로 적분을 나누면 $\int_0^\infty\frac{\pi}{1+x^2}dx=\frac{\pi^2}2$이고 $\int_0^\infty\frac{\arctan x}{1+x^2}dx=\left[\frac{(\arctan x)^2}2\right]_0^\infty=\frac{\pi^2}8$이다. 따라서 합은 $\frac{5\pi^2}8$이다.`}
    ]}
  ],
  answer:R`$\frac32$, $\frac{5\pi^2}8$`,
  half:[R`**$g=\pi+\arctan x$, $g'(1)=\frac12$ → 극한 $\frac32$**.`, R`**$u=g(x)$ 치환 → $\int_\pi^{3\pi/2}u\,du=\frac{5\pi^2}8$**.`],
  traps:[R`$g=\arctan x$로 착각하면 적분이 $\frac{\pi^2}8$로 틀려요. 가지(치역) 확인 필수.`]
},

// ═══════════════════════════════════════
'2016a3': {
  kind:'기입형',
  title:R`[기입형 3번] $f(x)=\frac12(x-10)^2$, $a_n=\int_1^\infty(f(n))^tdt$ (수렴할 때만): $\sum a_n$`,
  problem:R`(2016학년도 전공A 기입형 3번) 이차함수 $f(x)=\frac12(x-10)^2$과 양의 정수 $n$에 대하여 $a_n$을 특이적분(이상적분, improper integral) $\int_1^\infty(f(n))^tdt$의 수렴 또는 발산에 따라 다음과 같이 정의하자.
$$a_n=\begin{cases}\displaystyle\int_1^\infty(f(n))^tdt,&\displaystyle\int_1^\infty(f(n))^tdt\text{가 수렴}\\0,&\displaystyle\int_1^\infty(f(n))^tdt\text{가 발산}\end{cases}$$
$\displaystyle\sum_{n=1}^\infty a_n$의 값을 구하시오. [2점]`,
  idea: R`$\int_1^\infty r^tdt$는 $0\le r<1$일 때만 수렴. $f(n)=\frac{(n-10)^2}2<1$ ⟺ $|n-10|\le1$ → $n=9,10,11$. $n=10$: $r=0$ → 0. $n=9,11$: $r=\frac12$ → $\frac{1/2}{\ln2}$씩. 합 $\frac1{\ln2}$.`,
  flow:[
    {k:'thm',  t:'∫₁^∞ rᵗ dt 수렴 ⇔ 0 ≤ r < 1', d:''},
    {k:'calc', t:'(n − 10)²/2 < 1 → n = 9, 10, 11', d:''},
    {k:'calc', t:'n = 10: f = 0 → aₙ = 0', d:''},
    {k:'calc', t:'n = 9, 11: f = ½ → aₙ = (½)/ln 2', d:''},
    {k:'goal', t:'Σ aₙ = 1/ln 2', d:''}
  ],
  concepts:[C.improper],
  methods:[
    {name:'수렴 조건으로 거르기', steps:[
      {t:'조건', b:R`$r=f(n)\ge0$이라 하자. $r\ge1$이면 $r^t\ge1$이므로 적분은 발산한다. $0<r<1$이면 $\int_1^\infty r^tdt=\left[\frac{r^t}{\ln r}\right]_1^\infty=\frac{-r}{\ln r}$로 수렴한다. $r=0$이면 적분값은 0이다.`,
       why:R`$a_n$의 정의가 '수렴할 때만 값'이라서, 어떤 $n$이 수렴하는지 먼저 걸러야 해요. $r^t$ 적분은 $r<1$일 때만 유한해요.`},
      {t:'해당 n', b:R`따라서 적분이 수렴하는 것은 $f(n)=\frac{(n-10)^2}2<1$, 즉 $(n-10)^2<2$인 경우이고 $n=9,10,11$이다.`},
      {t:'합', b:R`$f(9)=f(11)=\frac12$이므로 $a_9=a_{11}=\frac{-1/2}{\ln(1/2)}=\frac1{2\ln2}$이고, $f(10)=0$이므로 $a_{10}=0$이다. 나머지 $a_n$은 0이므로 $\sum a_n=\frac1{\ln2}$이다.`}
    ]}
  ],
  answer:R`$\frac1{\ln2}$`,
  check:[R`$\ln\frac12=-\ln2$ — 부호 확인.`],
  traps:[R`$n=10$에서 $0^t=0$ (수렴, 값 0)을 발산으로 착각해도 답은 같지만 이유가 달라요.`]
},

// ═══════════════════════════════════════
'2015a3': {
  kind:'기입형',
  title:R`[기입형 3번] $x=4t-t^2$, $y=t^2+1$ 곡선에서 평균값 정리의 $c$`,
  problem:R`(2015학년도 전공A 기입형 3번) 매개변수방정식 $x=4t-t^2$, $y=t^2+1$ $(0\le t\le1)$로 주어진 곡선 $y=f(x)$가 있다. 이 곡선 위의 두 점 $(0,f(0))$, $(3,f(3))$을 연결하는 직선의 기울기와 곡선 위의 점 $(c,f(c))$에서의 접선의 기울기가 같게 되는 값 $c$를 구간 $(0,3)$에서 구하시오. [2점]`,
  idea: R`$t=0$ → $(0,1)$, $t=1$ → $(3,2)$: 기울기 $\frac13$. 접선 기울기 $\frac{dy}{dx}=\frac{2t}{4-2t}=\frac t{2-t}=\frac13$ → $t=\frac12$ → $c=x(\frac12)=2-\frac14=\frac74$.`,
  flow:[
    {k:'calc', t:'t = 0: (0, 1), t = 1: (3, 2)', d:'기울기 1/3'},
    {k:'calc', t:'dy/dx = 2t/(4 − 2t) = t/(2 − t)', d:''},
    {k:'calc', t:'t/(2 − t) = 1/3 → t = 1/2', d:''},
    {k:'goal', t:'c = x(½) = 7/4', d:''}
  ],
  concepts:[C.paramd, C.mvt],
  methods:[
    {name:'매개변수 미분', steps:[
      {t:'끝점', b:R`$t=0$이면 $(x,y)=(0,1)$, $t=1$이면 $(x,y)=(3,2)$이므로 두 점을 잇는 직선의 기울기는 $\frac{2-1}{3-0}=\frac13$이다.`},
      {t:'접선', b:R`$\frac{dy}{dx}=\frac{2t}{4-2t}=\frac t{2-t}$이므로 $\frac t{2-t}=\frac13$에서 $3t=2-t$, 즉 $t=\frac12$이다.`,
       why:R`$y$를 $x$의 식으로 바꾸지 않아도 $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$로 기울기를 구할 수 있어요. 다만 답은 $t$가 아니라 $x$좌표로 바꿔야 해요.`},
      {t:'답', b:R`따라서 $c=4\cdot\frac12-\frac14=\frac74$이다.`}
    ]},
    {name:R`$y=f(x)$로 직접`, steps:[
      {t:'소거', b:R`$0\le t\le1$에서 $x=4t-t^2$을 $t$에 대하여 풀면 $t=2-\sqrt{4-x}$이므로 $f(x)=(2-\sqrt{4-x})^2+1$이고 $f'(x)=\frac{2-\sqrt{4-x}}{\sqrt{4-x}}$이다. $f'(x)=\frac13$에서 $\sqrt{4-x}=\frac32$이므로 $x=\frac74$이다.`}
    ]}
  ],
  answer:R`$c=\frac74$`,
  check:[R`$c$는 $t$값($\frac12$)이 아니라 $x$좌표.`],
  traps:[R`답으로 $t=\frac12$을 쓰는 실수.`]
},

// ═══════════════════ 2012·2013 (1차 객관식 + 2차 구형) ═══════════════════
'2013a21': {
  isNew:true, year:2013, type:'1차', cat:'series', pts:2, kind:'객관식',
  title:R`[1차 21번] $\sum a_n$ ($a_n>0$) 수렴: $\sum(-1)^{n+1}a_n$, $\sum\sqrt{a_n^2+1}$, $\sum(e^{a_n}-1)$`,
  problem:R`(2013학년도 1차 21번) 모든 항이 양수인 급수 $\sum_{n=1}^\infty a_n$이 수렴할 때, 수렴하는 급수만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $\sum(-1)^{n+1}a_n$　ㄴ. $\sum\sqrt{a_n^2+1}$　ㄷ. $\sum(e^{a_n}-1)$
① ㄱ　② ㄷ　③ ㄱ, ㄴ　④ ㄱ, ㄷ　⑤ ㄴ, ㄷ`,
  idea: R`ㄱ 절대수렴 → 수렴. ㄴ 항 → 1 → 발산. ㄷ $a_n\to0$이라 $\frac{e^{a_n}-1}{a_n}\to1$ → 극한비교로 수렴. 답 ④.`,
  flow:[
    {k:'thm',  t:'ㄱ: Σ|±aₙ| = Σaₙ 수렴 → 절대수렴', d:'수렴'},
    {k:'calc', t:'ㄴ: √(aₙ² + 1) → 1 ≠ 0', d:'발산'},
    {k:'calc', t:'ㄷ: (e^(aₙ) − 1)/aₙ → 1', d:'극한비교 → 수렴'},
    {k:'goal', t:'④ ㄱ, ㄷ', d:''}
  ],
  concepts:[C.absconv],
  methods:[
    {name:'판정법 적용', steps:[
      {t:'ㄱ', b:R`$|(-1)^{n+1}a_n|=a_n$이고 $\sum a_n$이 수렴하므로 ㄱ의 급수는 절대수렴하고, 따라서 수렴한다.`},
      {t:'ㄴ', b:R`$\sum a_n$이 수렴하므로 $a_n\to0$이고, $\sqrt{a_n^2+1}\to1\neq0$이다. 따라서 ㄴ의 급수는 발산한다.`},
      {t:'ㄷ', b:R`$\lim_{t\to0}\frac{e^t-1}t=1$이고 $a_n\to0^+$이므로 $\frac{e^{a_n}-1}{a_n}\to1$이다. 양항급수의 극한비교판정법에 의하여 ㄷ의 급수는 수렴한다. 따라서 답은 ㄱ, ㄷ이다.`,
       why:R`$e^t-1$은 $t$가 작을 때 거의 $t$와 같아요($\frac{e^t-1}t\to1$). 그래서 $\sum(e^{a_n}-1)$은 $\sum a_n$과 같은 운명이에요(극한비교).`}
    ]}
  ],
  answer:'④ ㄱ, ㄷ',
  check:[R`$\sum a_n$ 수렴 ⇒ $a_n\to0$ — 모든 보기의 출발점.`],
  traps:[R`ㄴ을 $\sqrt{a_n^2+1}\le a_n+1$로 비교해 "수렴"이라 착각 — $\sum1$이 발산.`]
},

'2013a22': {
  isNew:true, year:2013, type:'1차', cat:'series', pts:2, kind:'객관식',
  title:R`[1차 22번] 수렴하는 이상적분: $\int_1^\infty\frac{x+1}{x\sqrt{x^4+1}}$, $\int_2^\infty\frac1{\ln x}$, $\int_0^{\pi/2}\frac{dx}{\cos x+\sqrt{1-\sin x}}$`,
  problem:R`(2013학년도 1차 22번) 수렴하는 이상적분(특이적분, improper integral)만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $\displaystyle\int_1^\infty\frac{x+1}{x\sqrt{x^4+1}}dx$　ㄴ. $\displaystyle\int_2^\infty\frac1{\ln x}dx$　ㄷ. $\displaystyle\int_0^{\frac\pi2}\frac1{\cos x+\sqrt{1-\sin x}}dx$
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄷ`,
  idea: R`ㄱ $\sim\frac1{x^2}$ 수렴. ㄴ $\frac1{\ln x}>\frac1x$ 발산. ㄷ $x\to\frac\pi2$에서 $u=\frac\pi2-x$: $\cos x\approx u$, $\sqrt{1-\sin x}\approx\frac u{\sqrt2}$ → 피적분함수 $\approx\frac{1}{(1+\frac1{\sqrt2})u}$ → 발산. 답 ①.`,
  flow:[
    {k:'calc', t:'ㄱ: (x+1)/(x√(x⁴+1)) ~ 1/x²', d:'수렴'},
    {k:'calc', t:'ㄴ: ln x < x → 1/ln x > 1/x', d:'발산'},
    {k:'calc', t:'ㄷ: u = π/2 − x, cos x ≈ u, √(1 − sin x) ≈ u/√2', d:'~ C/u → 발산'},
    {k:'goal', t:'① ㄱ', d:''}
  ],
  concepts:[C.absconv, C.improper],
  methods:[
    {name:'비교판정', steps:[
      {t:'ㄱ', b:R`$x\ge1$이면 $\frac{x+1}{x\sqrt{x^4+1}}\le\frac{2x}{x\cdot x^2}=\frac2{x^2}$이고 $\int_1^\infty\frac2{x^2}dx<\infty$이므로, 비교판정법에 의하여 ㄱ은 수렴한다.`},
      {t:'ㄴ', b:R`$x\ge2$에서 $\ln x<x$이므로 $\frac1{\ln x}>\frac1x$이고 $\int_2^\infty\frac{dx}x=\infty$이다. 따라서 비교판정법에 의하여 ㄴ은 발산한다.`},
      {t:'ㄷ', b:R`$u=\frac\pi2-x\to0^+$이라 하면 $\cos x=\sin u\approx u$이고 $1-\sin x=1-\cos u\approx\frac{u^2}2$이므로 분모는 $\left(1+\frac1{\sqrt2}\right)u$와 같은 차수이다. $\int_0\frac{du}u$가 발산하므로 극한비교판정법에 의하여 ㄷ은 **발산**한다. 따라서 수렴하는 것은 ㄱ뿐이다.`,
       why:R`분모가 0이 되는 끝점 $\frac\pi2$가 특이점이에요. 분모가 $u$의 1차로 0에 가면 $\int\frac{du}u$처럼 발산.`}
    ]}
  ],
  answer:'① ㄱ',
  check:[R`$\int_0^1\frac{du}{u^p}$: $p<1$ 수렴, $p\ge1$ 발산.`],
  traps:[R`ㄷ을 "분모가 양수이고 유한구간이니 수렴"으로 착각 — 끝점에서 분모가 0.`]
},

'2013a23': {
  isNew:true, year:2013, type:'1차', cat:'diff', pts:2, kind:'객관식',
  title:R`[1차 23번] $f=\sin\frac1x$, $f(0)=\frac12$: 수열 극한, 중간값 성질, $x f(x)$의 $(0,1)$ 고른연속`,
  problem:R`(2013학년도 1차 23번) 정의역이 실수 전체의 집합인 함수 $f(x)=\begin{cases}\sin\frac1x&(x\neq0)\\\frac12&(x=0)\end{cases}$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $\lim x_n=0$이고 $\lim f(x_n)=f(0)$인 순감소(strictly decreasing)수열 $\{x_n\}$이 존재한다.
ㄴ. $f(a)<\gamma<f(b)$이면 $f(c)=\gamma$를 만족시키는 $c$가 $a$와 $b$ 사이에 존재한다.
ㄷ. 함수 $g(x)=xf(x)$는 구간 $(0,1)$에서 균등연속(평등연속, 고른연속, uniformly continuous)이다.
① ㄱ　② ㄴ　③ ㄱ, ㄴ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ $x_n=\frac1{2n\pi+\pi/6}$: $\sin\frac1{x_n}=\frac12$ 참. ㄴ 0을 포함하지 않으면 연속이라 중간값 정리, 0을 포함하면 0 근처에서 $\sin\frac1x$가 $[-1,1]$의 모든 값을 지나서 참. ㄷ $x\sin\frac1x$는 $[0,1]$로 연속 확장($\to0$) → 닫힌구간 연속 → 고른연속 참. 답 ⑤.`,
  flow:[
    {k:'calc', t:'ㄱ: xₙ = 1/(2nπ + π/6), sin(1/xₙ) = ½', d:'순감소, → 0'},
    {k:'thm',  t:'ㄴ: 0 ∉ [a,b] → 중간값 정리 / 0 ∈ → 0 근처에서 모든 값', d:'참'},
    {k:'thm',  t:'ㄷ: x sin(1/x) → 0 → [0,1]로 연속 확장', d:'닫힌구간 → 고른연속'},
    {k:'goal', t:'⑤', d:''}
  ],
  concepts:[C.ivt, C.ucont, C.squeeze],
  methods:[
    {name:'보기 하나씩', steps:[
      {t:'ㄱ', b:R`$x_n=\frac1{2n\pi+\frac\pi6}$은 순감소하며 0으로 수렴하고, $f(x_n)=\sin\left(2n\pi+\frac\pi6\right)=\frac12=f(0)$이다. 따라서 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`$a,b$ 사이에 0이 없으면 $f$는 그 구간에서 연속이므로 중간값 정리에 의하여 성립한다. $0$이 $a,b$ 사이에 있거나 끝점이면, 0에 가까운 임의의 구간 $(0,\delta)$에서 $\frac1x$가 $2\pi$ 이상 변하므로 $\sin\frac1x$는 $[-1,1]$의 모든 값을 가진다. $f(a)<\gamma<f(b)$이면 $\gamma\in[-1,1]$이므로 $f(c)=\gamma$인 $c$가 존재한다. 따라서 ㄴ은 **참**이다.`,
       why:R`이 함수는 0에서 불연속이지만, 0 근처에서 $\sin\frac1x$가 $-1$부터 $1$까지 모든 값을 무한히 지나가요. 그래서 연속이 아니어도 중간값 성질은 성립해요.`},
      {t:'ㄷ', b:R`$|x\sin\frac1x|\le x\to0$이므로 $g(0)=0$, $g(1)=\sin1$로 정의하면 $g$는 $[0,1]$에서 연속인 함수로 확장된다. 닫힌구간에서 연속인 함수는 고른연속이므로 $g$는 $(0,1)$에서도 고른연속이다. 따라서 ㄷ은 **참**이다.`}
    ]}
  ],
  answer:'⑤ ㄱ, ㄴ, ㄷ',
  check:[R`ㄴ은 "불연속이어도 중간값 성질은 가질 수 있다"는 대표 예.`],
  traps:[R`ㄴ을 "0에서 불연속이니 거짓"으로 판단하는 실수 — 중간값 성질 ≠ 연속.`]
},

'2013a24': {
  isNew:true, year:2013, type:'1차', cat:'diff', pts:2, kind:'객관식',
  title:R`[1차 24번] 미분가능 $f$: 우함수면 $f'(0)=0$, 코시 평균값 정리, $(f')^3$ 단조증가 ⇒ $f'$ 연속`,
  problem:R`(2013학년도 1차 24번) 실수 전체의 집합에서 미분가능한 함수 $f$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 모든 양수 $x$에 대하여 $f(x)=f(-x)$이면 $f'(0)=0$이다.
ㄴ. $f(1)-f(0)=\dfrac{f'(c)}{2c}$를 만족시키는 실수 $c$가 0과 1 사이에 존재한다.
ㄷ. $(f')^3$이 단조증가(monotone increasing)함수이면 $f'$은 연속함수이다.
① ㄱ　② ㄱ, ㄴ　③ ㄱ, ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ 우함수의 도함수는 기함수 → $f'(0)=-f'(0)$ 참. ㄴ 코시 평균값 정리($g=x^2$) 참. ㄷ 세제곱근은 증가함수라 $f'$도 단조증가, 도함수는 중간값 성질(다르부)이라 도약 불가 → 연속 참. 답 ⑤.`,
  flow:[
    {k:'calc', t:'ㄱ: f′(0) = lim (f(h) − f(0))/h, h → −h 대입 → −f′(0)', d:'참'},
    {k:'thm',  t:'ㄴ: 코시 평균값 정리, g(x) = x²', d:'참'},
    {k:'thm',  t:'ㄷ: f′ 단조 + 다르부 → 도약 없음 → 연속', d:'참'},
    {k:'goal', t:'⑤', d:''}
  ],
  concepts:[C.cauchymvt, C.darboux, C.diffq],
  methods:[
    {name:'보기 하나씩', steps:[
      {t:'ㄱ', b:R`$f$는 우함수이므로
$$f'(0)=\lim_{h\to0}\frac{f(h)-f(0)}h=\lim_{h\to0}\frac{f(-h)-f(0)}h=-\lim_{h\to0}\frac{f(-h)-f(0)}{-h}=-f'(0)$$이고, 따라서 $f'(0)=0$이다. ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`$f$와 $g(x)=x^2$에 $[0,1]$에서 코시 평균값 정리를 적용하면 $\{f(1)-f(0)\}\cdot2c=\{1-0\}f'(c)$인 $c\in(0,1)$가 존재한다. 따라서 $f(1)-f(0)=\frac{f'(c)}{2c}$이고 ㄴ은 **참**이다.`},
      {t:'ㄷ', b:R`$t\mapsto t^{1/3}$은 증가함수이므로 $f'=((f')^3)^{1/3}$도 단조증가함수이다. 단조함수의 불연속점은 도약 불연속점뿐인데, 다르부 정리에 의하여 도함수는 중간값 성질을 가지므로 도약할 수 없다. 따라서 $f'$은 연속이고 ㄷ은 **참**이다.`,
       why:R`도함수는 연속이 아닐 수 있지만 값을 '건너뛰지는' 않아요(다르부 정리). 단조함수가 끊어지는 방법은 건너뛰기뿐이라, 단조인 도함수는 연속이에요.`}
    ]}
  ],
  answer:'⑤ ㄱ, ㄴ, ㄷ',
  check:[R`ㄴ은 평균값 정리를 $f$에만 쓰면 $c$가 같은 점이 아닐 수 있어요 — 반드시 **코시** 평균값 정리.`],
  traps:[R`ㄷ에서 "도함수는 연속이 아닐 수 있다"만 떠올리고 거짓으로 판단하는 실수.`]
},

'2013a25': {
  isNew:true, year:2013, type:'1차', cat:'uniform', pts:2, kind:'객관식',
  title:R`[1차 25번] $[0,1]$ 미분가능 $f_n\to f$ 점별: 고른수렴⇒$f$ 고른연속, 적분 교환?, $f_n'$ 고른⇒$f_n$ 고른`,
  problem:R`(2013학년도 1차 25번) 구간 $[0,1]$에서 미분가능한 함수열 $\{f_n\}$이 함수 $f$로 점별수렴(pointwise convergence)한다. 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 함수열 $\{f_n\}$이 균등수렴(평등수렴, 고른수렴)하면 $f$는 균등연속(평등연속, 고른연속)함수이다.
ㄴ. 함수 $f$가 $[0,1]$에서 리만적분가능하면 $\int_0^1f(x)dx=\lim\int_0^1f_n(x)dx$이다.
ㄷ. 함수열 $\{f_n'\}$이 균등수렴하면 함수열 $\{f_n\}$도 균등수렴한다.
① ㄱ　② ㄷ　③ ㄱ, ㄴ　④ ㄱ, ㄷ　⑤ ㄴ, ㄷ`,
  idea: R`ㄱ 고른극한은 연속, $[0,1]$이라 고른연속 참. ㄴ 반례 $f_n=nx(1-x^2)^n\to0$인데 $\int f_n=\frac{n}{2(n+1)}\to\frac12$ 거짓. ㄷ 평균값 정리: $|(f_n-f_m)(x)|\le|(f_n-f_m)(0)|+\sup|f_n'-f_m'|$ → 균등 코시 → 참. 답 ④.`,
  flow:[
    {k:'thm',  t:'ㄱ: 고른극한 연속 + 닫힌구간 → 고른연속', d:'참'},
    {k:'calc', t:'ㄴ: fₙ = nx(1 − x²)ⁿ → 0, ∫fₙ → ½', d:'거짓'},
    {k:'thm',  t:'ㄷ: 평균값 정리 + fₙ(0) 수렴 → 균등 코시', d:'참'},
    {k:'goal', t:'④ ㄱ, ㄷ', d:''}
  ],
  concepts:[C.unifcont, C.ucont, C.intlim, C.termdiff],
  methods:[
    {name:'정리 + 반례', steps:[
      {t:'ㄱ', b:R`미분가능한 함수는 연속이고, 연속함수열의 고른극한은 연속이므로 $f$는 $[0,1]$에서 연속이다. 닫힌구간에서 연속인 함수는 고른연속이므로 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`$f_n(x)=nx(1-x^2)^n$이라 하면 각 $x\in[0,1]$에서 $f_n(x)\to0$이므로 $f=0$은 적분가능하다. 그러나 $\int_0^1f_n=\frac n2\int_0^1(1-u)^ndu=\frac{n}{2(n+1)}\to\frac12\neq0$이다. 따라서 ㄴ은 **거짓**이다.`,
       why:R`점별수렴만으로는 넓이가 보존되지 않아요. 높이 $n$만큼 솟았다 사라지는 뾰족한 함수가 대표 반례예요 — 그래서 적분 교환에는 고른수렴이 필요해요.`},
      {t:'ㄷ', b:R`$g=f_n-f_m$에 평균값 정리를 적용하면 $|g(x)|\le|g(0)|+|g'(c)|x\le|f_n(0)-f_m(0)|+\sup|f_n'-f_m'|$이다. $\{f_n(0)\}$은 수렴하고 $\{f_n'\}$은 고른 코시 조건을 만족하므로 우변은 충분히 작아진다. 따라서 $\{f_n\}$은 고른 코시 조건을 만족하고 고른수렴한다. ㄷ은 **참**이다.`}
    ]}
  ],
  answer:'④ ㄱ, ㄷ',
  check:[R`ㄴ의 조건 "$f$가 적분가능"은 함정 — 필요한 건 **고른수렴**.`],
  traps:[R`ㄷ에서 "한 점 수렴" 조건이 필요한데, 문제에서 점별수렴이 주어져 자동 충족.`]
},

'2013a26': {
  isNew:true, year:2013, type:'1차', cat:'series', pts:2, kind:'객관식',
  title:R`[1차 26번] 실수열: 유계×코시=코시?, 유계·비수렴이면 극한 다른 부분수열 존재, 상극한 1이면 $a_n<1-\varepsilon$ 유한?`,
  problem:R`(2013학년도 1차 26번) 실수열 $\{a_n\}$에 대하여, 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $\{a_n\}$이 유계(bounded)이고 실수열 $\{b_n\}$이 코시수열(Cauchy sequence)이면 $\{a_nb_n\}$은 코시수열이다.
ㄴ. $\{a_n\}$이 유계이고 수렴하지 않으면, $\{a_n\}$의 수렴하는 부분수열 중 $\lim a_{n_k}\neq\lim a_{m_k}$인 부분수열 $\{a_{n_k}\},\{a_{m_k}\}$가 존재한다.
ㄷ. $\{a_n\}$의 상극한(limit superior)이 1이면, 임의의 $\varepsilon>0$에 대하여 $a_n<1-\varepsilon$을 만족시키는 $n$의 개수는 유한하다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄴ, ㄷ`,
  idea: R`ㄱ 반례 $a_n=(-1)^n$, $b_n=1$ 거짓. ㄴ 볼차노–바이어슈트라스로 극한 $L$인 부분수열, 수렴 안 하니 $L$에서 $\varepsilon$ 이상 떨어진 항이 무한개 → 그중 또 수렴 부분수열(극한 $\neq L$) 참. ㄷ $a_n=(-1)^n$: 상극한 1인데 $-1<1-\varepsilon$인 항 무한 거짓. 답 ②.`,
  flow:[
    {k:'calc', t:'ㄱ: aₙ = (−1)ⁿ, bₙ = 1 → aₙbₙ 진동', d:'거짓'},
    {k:'thm',  t:'ㄴ: B–W 두 번 → 극한 L, L′ (|L − L′| ≥ ε)', d:'참'},
    {k:'calc', t:'ㄷ: aₙ = (−1)ⁿ, limsup = 1, 음수 항 무한', d:'거짓'},
    {k:'goal', t:'② ㄴ', d:''}
  ],
  concepts:[C.cauchyseq, C.bw],
  methods:[
    {name:'반례 + 정리', steps:[
      {t:'ㄱ', b:R`$a_n=(-1)^n$은 유계이고 $b_n=1$은 코시수열이지만 $a_nb_n=(-1)^n$은 코시수열이 아니다. 따라서 ㄱ은 **거짓**이다.`},
      {t:'ㄴ', b:R`볼차노–바이어슈트라스 정리에 의하여 수렴하는 부분수열 $a_{n_k}\to L$이 있다. $a_n$은 $L$로 수렴하지 않으므로 어떤 $\varepsilon>0$에 대하여 $|a_n-L|\ge\varepsilon$인 항이 무한히 많고, 이들도 유계이므로 다시 수렴하는 부분수열 $a_{m_k}\to L'$이 있으며 $|L'-L|\ge\varepsilon$이다. 따라서 ㄴ은 **참**이다.`},
      {t:'ㄷ', b:R`상극한은 위쪽만 통제하므로, $\limsup a_n=1$이면 $a_n>1+\varepsilon$인 항은 유한개이지만 아래쪽의 항에 대해서는 아무것도 말할 수 없다. $a_n=(-1)^n$이 반례이므로 ㄷ은 **거짓**이다.`,
       why:R`상극한은 '위쪽으로 얼마나 높이 가는가'만 말해 줘요. 아래로 내려가는 항은 아무리 많아도 상극한에 영향이 없어서 $(-1)^n$이 반례가 돼요.`}
    ]}
  ],
  answer:'② ㄴ',
  check:[R`ㄷ을 하극한/극한 조건과 혼동하지 않기: "$a_n<1-\varepsilon$ 유한"은 $\liminf\ge1$의 의미.`],
  traps:[R`ㄱ: 코시×코시는 코시지만, 유계×코시는 아니에요.`]
},

'2012a22': {
  isNew:true, year:2012, type:'1차', cat:'series', pts:1.5, kind:'객관식',
  title:R`[1차 22번] $\sum\frac{n!}{n^n}(x-3)^n$이 수렴하는 정수 $x$의 개수`,
  problem:R`(2012학년도 1차 22번) 멱급수 $\displaystyle\sum_{n=1}^\infty\frac{n!}{n^n}(x-3)^n$을 수렴하도록 하는 정수 $x$의 개수는? [1.5점]
① 1　② 3　③ 5　④ 7　⑤ 9`,
  idea: R`비판정: $\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}=\left(\frac n{n+1}\right)^n\to\frac1e$ → $R=e\approx2.718$. 정수 $x$는 $|x-3|\le2$ → $1,2,3,4,5$ (끝점 $3\pm e$는 정수가 아님). 답 ③.`,
  flow:[
    {k:'calc', t:'|aₙ₊₁/aₙ| = (n/(n+1))ⁿ → 1/e', d:'R = e'},
    {k:'calc', t:'|x − 3| < e ≈ 2.72 → x = 1, …, 5', d:'끝점 비정수'},
    {k:'goal', t:'③ 5개', d:''}
  ],
  concepts:[C.radius],
  methods:[
    {name:'비판정', steps:[
      {t:'반경', b:R`$a_n=\frac{n!}{n^n}$이라 하면
$$\frac{a_{n+1}}{a_n}=\frac{(n+1)!\,n^n}{(n+1)^{n+1}n!}=\left(\frac n{n+1}\right)^n=\left(1+\frac1n\right)^{-n}\to e^{-1}$$이므로 비판정법에 의하여 수렴반경은 $R=e$이다.`,
       why:R`$n!$과 $n^n$이 섞인 계수는 비판정이 편해요. 나누면 $(1+\frac1n)^{-n}$이 나오고 이건 $e^{-1}$로 가는 유명한 극한이에요.`},
      {t:'정수', b:R`$|x-3|<e$인 정수는 $|x-3|\le2$인 $1,2,3,4,5$이고, $|x-3|\ge3>e$이면 발산한다. 따라서 구하는 정수는 5개이다.`}
    ]}
  ],
  answer:'③ 5',
  check:[R`끝점 $x=3\pm e$에서의 수렴 여부는 정수가 아니라 따질 필요 없음.`],
  traps:[R`$R=1$로 착각 ($\frac{n!}{n^n}$을 무시).`]
},

'2012a24': {
  isNew:true, year:2012, type:'1차', cat:'series', pts:2.5, kind:'객관식',
  title:R`[1차 24번] 연속 $f$와 수열: 옳지 않은 것 (고른연속, 코시, 단조 $f$와 $\sum f(x_n)$, 아벨 판정)`,
  problem:R`(2012학년도 1차 24번) 연속함수 $f:\mathbb{R}\to\mathbb{R}$와 실수열 $\{x_n\}$에 대하여 옳지 않은 것은? [2.5점]
① 닫힌구간 $[0,1]$에서 $f$는 균등연속(평등연속, 고른연속)이다.
② 급수 $\sum x_n^3$이 수렴하면 수열 $\{f(x_n)\}$은 코시수열이다.
③ $f$가 단조증가이고 급수 $\sum f(x_n)$이 수렴하면 $\{x_n\}$은 수렴한다.
④ $f$가 미분가능하고 $f$의 도함수가 유계이면 $f$는 균등연속이다.
⑤ 급수 $\sum x_n$이 수렴하면 급수 $\sum\frac{x_n}n$도 수렴한다.`,
  idea: R`③ 반례: $f(x)=e^x$ (단조증가), $x_n=-n$ → $\sum e^{-n}$ 수렴, $x_n$은 발산. 나머지: ① 닫힌구간 연속 ② $x_n^3\to0$ → $x_n\to0$ → $f(x_n)\to f(0)$ ④ 립시츠 ⑤ 아벨 판정. 답 ③.`,
  flow:[
    {k:'thm',  t:'① 닫힌구간 연속 → 고른연속', d:'참'},
    {k:'thm',  t:'② xₙ → 0 → f(xₙ) → f(0) 수렴 → 코시', d:'참'},
    {k:'calc', t:'③ f = eˣ, xₙ = −n', d:'거짓 (반례)'},
    {k:'thm',  t:'④ |f′| ≤ M → 립시츠', d:'참'},
    {k:'thm',  t:'⑤ 1/n 단조·유계 → 아벨 판정', d:'참'},
    {k:'goal', t:'③', d:''}
  ],
  concepts:[C.ucont, C.lips, C.absconv],
  methods:[
    {name:'선택지 확인', steps:[
      {t:'①②④', b:R`①은 닫힌구간에서 연속인 함수는 고른연속이므로 옳다. ②는 $\sum x_n^3$이 수렴하면 $x_n^3\to0$, 즉 $x_n\to0$이고, $f$가 연속이므로 $f(x_n)\to f(0)$이며 수렴수열은 코시수열이므로 옳다. ④는 평균값 정리에 의하여 $|f(x)-f(y)|\le M|x-y|$이므로 옳다.`},
      {t:'③ (거짓)', b:R`③은 옳지 않다. $f(x)=e^x$, $x_n=-n$이라 하면 $\sum e^{-n}$은 수렴하지만 $x_n\to-\infty$이다. (또 $f\equiv0$도 단조증가이므로 $x_n$이 임의의 수열이어도 조건을 만족한다.)`,
       why:R`'옳지 않은 것'은 반례 하나면 확정돼요. 단조증가 함수가 0에 닿지 않으면($e^x$), $f(x_n)\to0$이어도 $x_n$은 $-\infty$로 도망갈 수 있어요.`},
      {t:'⑤', b:R`⑤는 아벨 판정법에 의하여 옳다. $\sum x_n$이 수렴하고 $\frac1n$은 단조이고 유계이므로 $\sum\frac{x_n}n$은 수렴한다. (부분합 $S_n$을 이용하면 $\sum_{n\le N}\frac{x_n}n=\frac{S_N}N+\sum_{n<N}S_n\left(\frac1n-\frac1{n+1}\right)$이다.)`}
    ]}
  ],
  answer:'③',
  check:[R`"옳지 **않은** 것" — 반례 하나로 확정.`],
  traps:[R`⑤를 "$x_n$의 부호가 바뀌면 안 될 것 같다"며 고르는 실수 — 아벨 판정은 부호 무관.`]
},

'2012a25': {
  isNew:true, year:2012, type:'1차', cat:'diff', pts:2, kind:'객관식',
  title:R`[1차 25번] $(0,1)$ 미분가능 $f$: $f'$ 연속?, $f'<0$이면 역함수 존재, $f^{-1}:\mathbb{R}\to(0,1)$ 미분가능?`,
  problem:R`(2012학년도 1차 25번) 열린구간 $(0,1)$에서 미분가능한 함수 $f:(0,1)\to\mathbb{R}$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $f$의 도함수 $f'$은 연속이다.
ㄴ. 모든 $x\in(0,1)$에 대하여 $f'(x)<0$이면 $f$의 역함수 $f^{-1}:D\to(0,1)$이 존재한다. (단, $D$는 $f$의 치역이다.)
ㄷ. $f$의 역함수 $f^{-1}:\mathbb{R}\to(0,1)$이 존재하면 $f^{-1}$는 미분가능하다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ 반례 $(x-\frac12)^2\sin\frac1{x-1/2}$ 거짓. ㄴ $f'<0$ → 순감소 → 단사 → 역함수 참. ㄷ 반례 $f(x)=\tan^3\!\left(\pi(x-\frac12)\right)$: 전단사이지만 $f'(\frac12)=0$이라 $f^{-1}$은 0에서 미분 불가 거짓. 답 ②.`,
  flow:[
    {k:'calc', t:'ㄱ: (x − ½)² sin(1/(x − ½)) → f′ 불연속', d:'거짓'},
    {k:'thm',  t:'ㄴ: f′ < 0 → 순감소 → 단사', d:'참'},
    {k:'calc', t:'ㄷ: f = tan³(π(x − ½)), f′(½) = 0', d:'f⁻¹는 0에서 미분 불가 → 거짓'},
    {k:'goal', t:'② ㄴ', d:''}
  ],
  concepts:[C.monod, C.invder, C.diffq],
  methods:[
    {name:'반례', steps:[
      {t:'ㄱ', b:R`$f(x)=(x-\frac12)^2\sin\frac1{x-1/2}$ ($x\neq\frac12$), $f(\frac12)=0$이라 하면 $f$는 $(0,1)$에서 미분가능하지만 $f'$은 $\frac12$ 근처에서 진동하여 $\frac12$에서 불연속이다. 따라서 ㄱ은 **거짓**이다.`},
      {t:'ㄴ', b:R`모든 $x$에서 $f'(x)<0$이면 평균값 정리에 의하여 $f$는 순감소함수이므로 단사이고, 치역 $D$ 위에서 역함수가 존재한다. 따라서 ㄴ은 **참**이다.`},
      {t:'ㄷ', b:R`$f(x)=\tan^3\!\left(\pi(x-\frac12)\right)$는 $(0,1)$에서 $\mathbb{R}$로의 미분가능한 전단사이고 $f'(\frac12)=0$이다. 그 역함수 $f^{-1}(y)=\frac12+\frac1\pi\arctan(y^{1/3})$은 $y=0$에서 미분계수가 무한대이므로 미분가능하지 않다. 따라서 ㄷ은 **거짓**이다.`,
       why:R`역함수 미분 $\frac1{f'}$은 $f'\neq0$일 때만 가능해요. 접선이 수평이면 역함수 그래프는 수직 접선.`}
    ]}
  ],
  answer:'② ㄴ',
  check:[R`ㄷ: "역함수가 존재 + $f'\neq0$"이어야 역함수 미분가능.`],
  traps:[R`ㄱ: 미분가능 ≠ 도함수 연속($C^1$).`]
},

'2012a26': {
  isNew:true, year:2012, type:'1차', cat:'uniform', pts:2, kind:'객관식',
  title:R`[1차 26번] $[0,1]$ 연속 $f_n\rightrightarrows f$, $(0,1)$ 고른연속 $g_n\rightrightarrows g$: $f$ 적분가능, $fg$ 연속, $g$ 고른연속`,
  problem:R`(2012학년도 1차 26번) 닫힌구간 $[0,1]$에서 연속함수열 $\{f_n\}$이 함수 $f$로 균등수렴(평등수렴, 고른수렴)하고, 열린구간 $(0,1)$에서 균등연속함수열 $\{g_n\}$은 함수 $g$로 균등수렴한다. 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $f$는 $[0,1]$에서 적분가능하다.
ㄴ. $f$와 $g$의 곱 $fg$는 $(0,1)$에서 연속이다.
ㄷ. $g$는 $(0,1)$에서 균등연속이다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ 고른극한 연속 → 적분가능. ㄴ $f$, $g$ 모두 연속(고른극한) → 곱 연속. ㄷ $\varepsilon/3$ 논법: $|g(x)-g(y)|\le2\sup|g-g_N|+|g_N(x)-g_N(y)|$ → 고른연속. 셋 다 참 → ⑤.`,
  flow:[
    {k:'thm',  t:'ㄱ: f 연속 (고른극한) → 적분가능', d:'참'},
    {k:'thm',  t:'ㄴ: f, g 연속 → fg 연속', d:'참'},
    {k:'thm',  t:'ㄷ: ε/3 논법', d:'고른연속의 고른극한은 고른연속 → 참'},
    {k:'goal', t:'⑤', d:''}
  ],
  concepts:[C.unifcont, C.ucont],
  methods:[
    {name:'ε/3 논법', steps:[
      {t:'ㄱ·ㄴ', b:R`연속함수열의 고른극한은 연속이므로 $f$는 $[0,1]$에서 연속이고 따라서 적분가능하며, $g$는 $(0,1)$에서 연속이다. 그러므로 $fg$는 $(0,1)$에서 연속이다. 따라서 ㄱ, ㄴ은 참이다.`},
      {t:'ㄷ', b:R`임의의 $\varepsilon>0$에 대하여 $\sup|g-g_N|<\frac\varepsilon3$인 $N$을 택하고, $g_N$의 고른연속성에 의하여 $|x-y|<\delta$이면 $|g_N(x)-g_N(y)|<\frac\varepsilon3$인 $\delta>0$를 택하자. 그러면 $|x-y|<\delta$일 때
$$|g(x)-g(y)|\le|g(x)-g_N(x)|+|g_N(x)-g_N(y)|+|g_N(y)-g(y)|<\varepsilon$$이다. $\delta$는 $x,y$에 무관하므로 $g$는 고른연속이고 ㄷ도 참이다.`,
       why:R`열린구간에서는 '닫힌구간 연속 → 고른연속'을 쓸 수 없어요. 그래서 $g$와 가까운 $g_N$의 고른연속을 빌려 오는 $\varepsilon/3$ 논법을 써요.`}
    ]}
  ],
  answer:'⑤ ㄱ, ㄴ, ㄷ',
  check:[R`ㄷ은 열린구간이라 "닫힌구간 연속 → 고른연속"을 못 써요 — $\varepsilon/3$ 논법이 필요.`],
  traps:[R`"열린구간이라 고른연속이 깨질 수 있다"며 ㄷ을 버리는 실수.`]
},

'2012a27': {
  isNew:true, year:2012, type:'1차', cat:'series', pts:2, kind:'객관식',
  title:R`[1차 27번] $\int_0^1\ln x$ 수렴, 디리클레 함수 적분가능?, $F=\int_0^xf$ 미분가능?`,
  problem:R`(2012학년도 1차 27번) 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 특이적분(이상적분, improper integral) $\int_0^1\ln x\,dx$가 수렴한다.
ㄴ. 닫힌구간 $[0,1]$에서 정의된 함수 $f(x)=\begin{cases}1,&x\in[0,1]\cap\mathbb{Q}\\0,&x\in[0,1]-\mathbb{Q}\end{cases}$는 $[0,1]$에서 리만(Riemann)적분가능하다.
ㄷ. $[0,1]$에서 적분가능한 함수 $f$에 대하여 $F(x)=\int_0^xf(y)dy$로 정의된 함수 $F$는 열린구간 $(0,1)$에서 미분가능하다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ $\int_\varepsilon^1\ln x=[x\ln x-x]_\varepsilon^1\to-1$ 수렴 참. ㄴ 상합 1, 하합 0 → 적분 불가 거짓. ㄷ $f=\mathbf 1_{[\frac12,1]}$이면 $F$는 $\frac12$에서 꺾여 미분 불가 거짓. 답 ①.`,
  flow:[
    {k:'calc', t:'ㄱ: [x ln x − x]_ε¹ → −1', d:'x ln x → 0'},
    {k:'calc', t:'ㄴ: 모든 분할에서 상합 1, 하합 0', d:'거짓'},
    {k:'calc', t:'ㄷ: f = 계단함수 → F = max(x − ½, 0)', d:'½에서 미분 불가 → 거짓'},
    {k:'goal', t:'① ㄱ', d:''}
  ],
  concepts:[C.improper, C.riemann2],
  methods:[
    {name:'계산 + 반례', steps:[
      {t:'ㄱ', b:R`$\int_\varepsilon^1\ln x\,dx=[x\ln x-x]_\varepsilon^1=-1-\varepsilon\ln\varepsilon+\varepsilon$이고 $\varepsilon\ln\varepsilon\to0$이므로 $\varepsilon\to0^+$일 때 $-1$로 수렴한다. 따라서 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`임의의 분할의 각 소구간에는 유리수와 무리수가 모두 있으므로 상합은 1, 하합은 0이다. 따라서 상적분과 하적분이 다르므로 리만적분가능하지 않고 ㄴ은 **거짓**이다.`},
      {t:'ㄷ', b:R`$f=\mathbf 1_{[1/2,1]}$은 적분가능하지만 $F(x)=\max(x-\frac12,0)$은 $x=\frac12$에서 좌미분계수 0, 우미분계수 1이므로 미분가능하지 않다. 따라서 ㄷ은 **거짓**이다.`,
       why:R`미적분 기본정리 $F'=f$는 $f$가 연속인 점에서만 보장돼요. 계단처럼 끊어진 $f$를 적분하면 $F$에 꺾인 점이 생겨요.`}
    ]}
  ],
  answer:'① ㄱ',
  check:[R`ㄷ이 참이 되려면 $f$가 **연속**이어야 해요(미적분 기본정리).`],
  traps:[R`ㄷ을 미적분 기본정리로 착각해서 참이라 하는 실수.`]
},

'2012b2': {
  isNew:true, old:true, year:2012, type:'2차', cat:'diff', pts:20, kind:'서술형',
  title:R`[2차 2번] 테일러 정리로 (Ⅰ) 극솟값 (Ⅱ) $f''\ge0$이면 볼록 (Ⅲ) $|f^{(k)}|\le2^k$이면 테일러급수 수렴 증명`,
  problem:R`(2012학년도 2차 1교시 2번) 아래의 명제는 함수의 극소, 곡선의 볼록, 급수의 수렴에 대한 성질을 나타낸다. 테일러(Taylor) 정리를 이용하여 명제 (Ⅰ), (Ⅱ), (Ⅲ)이 참임을 각각 증명하시오. [20점]
실수 전체의 집합을 $\mathbb{R}$라 하고, $(a,b)$를 $\mathbb{R}$의 열린 구간이라 하자.
(Ⅰ) 함수 $f:(a,b)\to\mathbb{R}$가 $(a,b)$에서 $C^4$급 함수이고 $c\in(a,b)$에 대하여 $f'(c)=f''(c)=f^{(3)}(c)=0$, $f^{(4)}(c)>0$이면, $f$는 $x=c$에서 극솟값(local minimum)을 갖는다.
(Ⅱ) 함수 $f:(a,b)\to\mathbb{R}$가 $(a,b)$에서 2계도함수를 갖고 모든 $x\in(a,b)$에 대하여 $f''(x)\ge0$이면, $f$는 $(a,b)$에서 볼록함수(convex function)이다.
(Ⅲ) 함수 $f:(a,b)\to\mathbb{R}$가 $(a,b)$에서 $C^\infty$급 함수이고 $c\in(a,b)$라 하자. 임의의 자연수 $k$에 대하여 모든 $t\in(a,b)$에서 $|f^{(k)}(t)|\le2^k$이면, 임의의 $x\in(a,b)$에 대하여 $f(x)=\sum_{k=0}^\infty\frac{f^{(k)}(c)}{k!}(x-c)^k$이 성립한다.
※ 테일러 정리: $f$가 $(a,b)$에서 $(n+1)$계도함수를 가질 때, $c\in(a,b)$, $p_n(x)=\sum_{k=0}^n\frac{f^{(k)}(c)}{k!}(x-c)^k$이라 하면 임의의 $x\in(a,b)$에 대해 $f(x)=p_n(x)+\frac{f^{(n+1)}(t_x)}{(n+1)!}(x-c)^{n+1}$을 만족하는 $t_x$가 $x$와 $c$ 사이에 존재한다.
※ 참고: $f$가 $(a,b)$의 임의의 두 점 $x_1,x_2$와 $0\le t\le1$에 대해 $f((1-t)x_1+tx_2)\le(1-t)f(x_1)+tf(x_2)$이면 볼록함수.`,
  idea: R`(Ⅰ) $n=3$: $f(x)=f(c)+\frac{f^{(4)}(t)}{24}(x-c)^4$, $f^{(4)}$ 연속이라 $c$ 근처에서 양수 → $f(x)\ge f(c)$. (Ⅱ) $n=1$, 중심을 $x=(1-t)x_1+tx_2$로: $f(x_i)\ge f(x)+f'(x)(x_i-x)$, 가중합하면 $f'$ 항이 사라짐. (Ⅲ) 나머지 $\le\frac{(2|x-c|)^{n+1}}{(n+1)!}\to0$.`,
  flow:[
    {k:'thm',  t:'(Ⅰ) 테일러 n = 3, f′ = f″ = f‴ = 0', d:'f(x) − f(c) = f⁽⁴⁾(t)(x − c)⁴/24'},
    {k:'thm',  t:'f⁽⁴⁾ 연속, f⁽⁴⁾(c) > 0 → 근방에서 > 0', d:'극소'},
    {k:'thm',  t:'(Ⅱ) 테일러 n = 1, 중심 x = (1−t)x₁ + tx₂', d:'f(xᵢ) ≥ f(x) + f′(x)(xᵢ − x)'},
    {k:'calc', t:'(1−t)·(1식) + t·(2식): f′ 항 = 0', d:'볼록'},
    {k:'calc', t:'(Ⅲ) |Rₙ| ≤ (2|x − c|)ⁿ⁺¹/(n+1)! → 0', d:'계승이 이김'},
    {k:'goal', t:'세 명제 모두 참', d:''}
  ],
  concepts:[C.taylorrem, C.analytic],
  methods:[
    {name:'테일러 정리 세 번', steps:[
      {t:'(Ⅰ)', b:R`(Ⅰ) $n=3$인 테일러 정리와 $f'(c)=f''(c)=f^{(3)}(c)=0$에 의하여
$$f(x)=f(c)+\frac{f^{(4)}(t_x)}{24}(x-c)^4$$인 $t_x$가 $c$와 $x$ 사이에 존재한다. $f^{(4)}$가 연속이고 $f^{(4)}(c)>0$이므로 $|t-c|<\delta$이면 $f^{(4)}(t)>0$인 $\delta>0$가 있다. $|x-c|<\delta$이면 $t_x$도 이 범위에 있으므로 $f(x)-f(c)=\frac{f^{(4)}(t_x)}{24}(x-c)^4\ge0$이고, $f(c)$는 극솟값이다.`},
      {t:'(Ⅱ)', b:R`(Ⅱ) $x_1,x_2\in(a,b)$, $0<t<1$이라 하고 ($t=0,1$이면 자명하다) $x=(1-t)x_1+tx_2$라 하자. 중심이 $x$인 $n=1$의 테일러 정리와 $f''\ge0$에 의하여
$$f(x_i)=f(x)+f'(x)(x_i-x)+\frac{f''(s_i)}2(x_i-x)^2\ge f(x)+f'(x)(x_i-x)$$이다. 이 두 부등식에 각각 $1-t$, $t$를 곱하여 더하면
$$(1-t)f(x_1)+tf(x_2)\ge f(x)+f'(x)\{(1-t)x_1+tx_2-x\}=f(x)$$이다. ∎`,
       why:R`중심을 "볼록 결합한 점 $x$"로 잡는 게 핵심. 그러면 일차항이 정확히 상쇄돼요.`},
      {t:'(Ⅲ)', b:R`(Ⅲ) 테일러 정리와 주어진 조건에 의하여
$$|f(x)-p_n(x)|=\frac{|f^{(n+1)}(t_x)|}{(n+1)!}|x-c|^{n+1}\le\frac{(2|x-c|)^{n+1}}{(n+1)!}$$이다. $r=2|x-c|$를 고정하면 $\frac{r^{n+1}}{(n+1)!}$은 수렴하는 급수 $e^r$의 일반항이므로 0으로 수렴하고, 따라서 $p_n(x)\to f(x)$이다. ∎`}
    ]}
  ],
  answer:R`(Ⅰ) $f(x)-f(c)=\frac{f^{(4)}(t)}{24}(x-c)^4\ge0$ (근방). (Ⅱ) 중심 $x=(1-t)x_1+tx_2$의 1차 테일러 가중합. (Ⅲ) 나머지 $\le\frac{(2|x-c|)^{n+1}}{(n+1)!}\to0$`,
  half:[R`**(Ⅰ) $f^{(4)}$ 연속 → 근방에서 양수**를 꼭 언급.`, R`**(Ⅱ) 중심을 $x=(1-t)x_1+tx_2$로 잡고 가중합**.`, R`**(Ⅲ) $\frac{r^{n+1}}{(n+1)!}\to0$**.`],
  traps:[R`(Ⅰ)에서 "$f^{(4)}(c)>0$이니 $f^{(4)}(t_x)>0$"으로 바로 쓰면 감점 — 연속성으로 근방을 잡아야 해요.`, R`(Ⅱ)에서 $t=0,1$인 경우를 빠뜨리지 않기.`]
},

'2013b4': {
  isNew:true, old:true, year:2013, type:'2차', cat:'uniform', pts:20, kind:'서술형',
  title:R`[2차 4번] $K(a,b)=\frac1{2\pi}\int_{-\pi}^\pi\frac{dt}{a^2\cos^2t+b^2\sin^2t}$, $s(x)=\sum K(m,2m)|x|\cos mx$의 $\int_{-\pi}^\pi s$`,
  problem:R`(2013학년도 2차 2교시 4번) 두 양수 $a,b$에 대하여
$$K(a,b)=\frac1{2\pi}\int_{-\pi}^\pi\frac1{a^2\cos^2t+b^2\sin^2t}dt$$를 구하시오. 그리고 실수 $x$에 대하여 $s_n(x)=\sum_{m=1}^nK(m,2m)|x|\cos(mx)$, $s(x)=\lim_{n\to\infty}s_n(x)$라 할 때 $\int_{-\pi}^\pi s(x)dx$를 구하시오. [20점]
※ 필요하면 증명 없이 사용: (가) 두 양수 $a,b$에 대해 $C:z(t)=a\cos t+ib\sin t$ $(0\le t\le2\pi)$일 때 $\int_C\frac1zdz=2\pi i$. (나) $\sum\frac1{n^4}=\frac{\pi^4}{90}$. (다) $\int_0^\pi x\cos(mx)dx=\frac{(-1)^m-1}{m^2}$. (라) $|f_n(x)|\le M_n$, $\sum M_n$ 수렴이면 $\sum f_n$은 균등수렴. (마) $[a,b]$에서 적분가능한 $f_n$이 $f$로 균등수렴하면 $f$도 적분가능하고 $\lim\int f_n=\int f$.`,
  idea: R`(가)의 적분을 $t$로 풀면 $\frac{dz}z=\frac{(b^2-a^2)\sin t\cos t+iab}{a^2\cos^2t+b^2\sin^2t}dt$ → 허수부 비교: $ab\int_0^{2\pi}\frac{dt}{D}=2\pi$ → $K=\frac1{ab}$. $K(m,2m)=\frac1{2m^2}$. M-판정법으로 고른수렴 → 항별 적분: $\int|x|\cos mx=\frac{2((-1)^m-1)}{m^2}$ → $\sum\frac{(-1)^m-1}{m^4}=-2\sum_{\text{홀수}}\frac1{m^4}=-2\cdot\frac{15}{16}\cdot\frac{\pi^4}{90}=-\frac{\pi^4}{48}$.`,
  flow:[
    {k:'calc', t:'dz/z = [(b² − a²)sin t cos t + iab]/D dt', d:'D = a²cos²t + b²sin²t'},
    {k:'calc', t:'허수부: ab∫₀^(2π) dt/D = 2π → K(a,b) = 1/(ab)', d:'주기라 [−π, π]도 같음'},
    {k:'calc', t:'K(m, 2m) = 1/(2m²)', d:''},
    {k:'thm',  t:'|항| ≤ π/(2m²) → M-판정법 → 고른수렴', d:'항별 적분 (마)'},
    {k:'calc', t:'∫_(−π)^(π)|x|cos mx dx = 2((−1)ᵐ − 1)/m²', d:'(다), 우함수'},
    {k:'goal', t:'Σ((−1)ᵐ − 1)/m⁴ = −2·(15/16)(π⁴/90) = −π⁴/48', d:''}
  ],
  concepts:[C.mtest, C.intlim],
  methods:[
    {name:'복소적분으로 K → 항별 적분', steps:[
      {t:R`$K(a,b)$`, b:R`$z=a\cos t+ib\sin t$라 하면 $dz=(-a\sin t+ib\cos t)dt$이고, $D=a^2\cos^2t+b^2\sin^2t=|z|^2$이다. 분자와 분모에 $\bar z$를 곱하면
$$\frac{dz}z=\frac{(-a\sin t+ib\cos t)(a\cos t-ib\sin t)}{D}dt=\frac{(b^2-a^2)\sin t\cos t+iab}{D}dt$$이다. (가)에서 $\oint\frac{dz}z=2\pi i$이므로 허수부를 비교하면 $ab\int_0^{2\pi}\frac{dt}D=2\pi$이다. 피적분함수의 주기가 $2\pi$이므로 $\int_{-\pi}^\pi\frac{dt}D=\frac{2\pi}{ab}$이고, 따라서 $K(a,b)=\frac1{ab}$이다.`},
      {t:'고른수렴', b:R`$K(m,2m)=\frac1{2m^2}$이다. $[-\pi,\pi]$에서 $\left|\frac{|x|\cos mx}{2m^2}\right|\le\frac\pi{2m^2}$이고 $\sum\frac\pi{2m^2}<\infty$이므로, (라)에 의하여 $s_n$은 고른수렴하고 (마)에 의하여 항별 적분이 가능하다.`,
       why:R`무한급수를 항별로 적분하려면 근거(고른수렴)가 필요해요. 문제가 성질 (라), (마)를 준 이유가 바로 이 단계 때문이에요.`},
      {t:'항별 적분', b:R`$|x|\cos mx$는 우함수이므로 $\int_{-\pi}^\pi|x|\cos mx\,dx=2\int_0^\pi x\cos mx\,dx=\frac{2((-1)^m-1)}{m^2}$이다. 따라서
$$\int_{-\pi}^\pi s(x)dx=\sum_{m\ge1}\frac1{2m^2}\cdot\frac{2((-1)^m-1)}{m^2}=\sum\frac{(-1)^m-1}{m^4}=-2\sum_{m\text{ 홀수}}\frac1{m^4}$$이다.`},
      {t:'홀수 합', b:R`$\sum_{m\text{ 홀수}}\frac1{m^4}=\sum\frac1{m^4}-\sum\frac1{(2m)^4}=\frac{15}{16}\cdot\frac{\pi^4}{90}=\frac{\pi^4}{96}$이므로 구하는 값은 $-\frac{\pi^4}{48}$이다.`}
    ]}
  ],
  answer:R`$K(a,b)=\frac1{ab}$, $\int_{-\pi}^\pi s(x)dx=-\frac{\pi^4}{48}$`,
  half:[R`**$\frac{dz}z$의 허수부 비교 → $K=\frac1{ab}$**.`, R`**M-판정법 → 항별 적분 → $-2\sum_{\text{홀수}}\frac1{m^4}=-\frac{\pi^4}{48}$**.`],
  traps:[R`항별 적분의 근거(고른수렴, 성질 라·마)를 쓰지 않으면 감점.`, R`$\sum_{\text{홀수}}\frac1{m^4}=\frac{\pi^4}{96}$ — $\frac{15}{16}$ 배 계산 주의. (수치 검산 $-2.0294$ ✓)`]
}


};
})();
