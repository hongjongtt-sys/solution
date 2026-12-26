// 새 해설(v2) — 미적분학
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  polar:{name:R`극좌표 변환 $dA=r\,dr\,d\theta$`,
    easy:R`영역이나 피적분함수에 $x^2+y^2$가 보이면 극좌표로 바꿔요. 넓이 요소에 $r$이 하나 붙는 걸 잊지 마세요. 그 $r$ 덕분에 $u=r^2$ 치환이 자주 깔끔하게 맞아떨어져요.`,
    formal:R`$\iint_Df\,dx\,dy=\iint f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta$. $\int_0^\infty\frac{r}{(1+r^2)^2}dr=\frac12$, $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$.`,
    ex:R`$\iint_{x^2+y^2\le1}(x^2+y^2+1)^tdA=\pi\int_1^2u^t\,du$.`},
  jacobian:{name:'일반 변수변환과 야코비안',
    easy:R`영역이 기울어진 타원처럼 생겼으면 그 식 덩어리를 새 변수로 잡아요. 넓이 요소는 야코비안 행렬식의 절댓값만큼 바뀌어요.`,
    formal:R`$(u,v)=\Phi(x,y)$ 전단사 ⇒ $dx\,dy=\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv=\dfrac{du\,dv}{|\partial(u,v)/\partial(x,y)|}$.`,
    ex:R`$u=x-y$, $v=x$: $\left|\det\begin{pmatrix}1&-1\\1&0\end{pmatrix}\right|=1$.`},
  movingdom:{name:'영역이 움직이는 적분의 미분',
    easy:R`$g(t)=\iint_{D(t)}f$에서 경계 일부가 $t$에 따라 움직이면, $g'(t)$는 "움직이는 경계 위에서 $f$를 적분한 값 × 경계가 움직이는 속도"예요. 내부의 $f$는 미분할 필요가 없어요.`,
    formal:R`$D(t)=\{\phi\ge t\}\cap D_0$ ⇒ $g'(t)=-\displaystyle\int_{\{\phi=t\}\cap D_0}\frac{f}{|\nabla\phi|}ds$. 특히 $\phi=x+y$: $g'(t)=-\int f(x,t-x)\,dx$.`,
    ex:R`$t=\frac12$ 직선 위 $f=|4x-1|$ → $g'(\frac12)=-\frac14$.`},
  limexp:{name:R`$1^\infty$ 꼴 극한: $\lim g(t)^{1/t}=e^{g'(0)}$`,
    easy:R`$g(0)=1$이고 지수가 $\frac1t\to\infty$이면 로그를 취해 $\frac{\ln g(t)}t\to g'(0)$. 그래서 답은 $e^{g'(0)}$이에요.`,
    formal:R`$g(0)=1$, $g$ 미분가능 ⇒ $\lim_{t\to0}g(t)^{1/t}=\exp\left(\lim\frac{\ln g(t)-\ln g(0)}{t}\right)=e^{g'(0)/g(0)}$.`,
    ex:R`$g(t)=\int_1^2u^tdu$ → $g'(0)=\int_1^2\ln u\,du=2\ln2-1$ → $\frac4e$.`},
  fubini:{name:'적분 순서 바꾸기 (푸비니)',
    easy:R`안쪽 적분이 초등함수로 안 풀리면($\sin(x^7)$, $\cos(x^3)$ 등) 영역을 그려서 순서를 바꿔요. 바꾸면 안쪽 적분이 그 함수와 무관한 변수에 대해 되어서 "함수 × 길이"가 되고, 그 길이가 치환에 딱 맞는 인수($x^6$, $x^2$)를 만들어 줘요.`,
    formal:R`$\int_a^b\!\int_{g_1(y)}^{g_2(y)}f\,dx\,dy=\iint_Df\,dA=\int_c^d\!\int_{h_1(x)}^{h_2(x)}f\,dy\,dx$ (연속 $f$, 같은 영역 $D$).`,
    ex:R`$\sqrt y\le x\le1,\ 0\le y\le1$ ⇔ $0\le y\le x^2,\ 0\le x\le1$.`},
  regionmerge:{name:'여러 반복적분 → 한 영역으로 합치기',
    easy:R`반복적분이 여러 개 나란히 있으면 대개 한 영역을 조각낸 거예요. 각 조각의 경계식(원, 직선)을 읽어 원래 영역을 복원하면 극좌표 하나로 끝나는 경우가 많아요.`,
    formal:R`$\sum_i\iint_{D_i}f=\iint_{\cup D_i}f$ ($D_i$ 내부가 서로소).`,
    ex:R`단위원·$x=y$·반지름 2 원 → $1\le r\le2$, $\frac\pi4\le\theta\le\frac\pi2$.`},
  maxsplit:{name:R`조각정의(최댓값) 함수의 적분 정리`,
    easy:R`$f=\max(y,g)$ 같은 함수는 영역을 둘로 나눠 적분해요. 문제에서 일부러 더해 준 보정 항이 한쪽을 상쇄해서 아주 단순한 적분만 남는 경우가 많아요.`,
    formal:R`$\max(y,g)+(y-g)\mathbf 1_{y<g}=y$ (모든 점에서).`,
    ex:R`$\iint_Dy\,dA=2\cdot\frac{81}2=81$.`},
  greenarea:{name:R`매개곡선으로 둘러싼 넓이 $\frac12\oint(x\,dy-y\,dx)$`,
    easy:R`닫힌 곡선이 매개변수로 주어지면 넓이는 $\frac12\oint(x\,dy-y\,dx)$. 특히 $y=tx$로 매개화하면 $x\,dy-y\,dx=x^2dt$로 아주 간단해져요.`,
    formal:R`그린 정리: $|D|=\frac12\oint_{\partial D}(x\,dy-y\,dx)$. $y=tx$ ⇒ $dy=t\,dx+x\,dt$ ⇒ $x\,dy-y\,dx=x^2dt$.`,
    ex:R`$x=\frac{t^2}{1+t^4}$: $|D|=\frac12\int_0^\infty\frac{t^4}{(1+t^4)^2}dt$.`},
  slicing:{name:'단면 적분 (삼중적분 = 단면 이중적분의 적분)',
    easy:R`삼중적분 영역의 $z$ 단면이 원판처럼 단순하면, 먼저 단면에서 이중적분을 구한 뒤 $z$로 적분해요. 앞 문항(이중적분)이 그 단면값을 주는 경우가 많아요.`,
    formal:R`$\iiint_\Omega F\,dV=\int_a^b\left(\iint_{\Omega_z}F\,dA\right)dz$.`,
    ex:R`$\Omega_z$: 반지름 $1+z$ 원판 → $\iint(x^2+y^2)=\frac\pi2(1+z)^4$.`},
  green:{name:R`그린 정리 $\oint_C P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA$`,
    easy:R`닫힌 곡선을 따라 도는 선적분은, 안쪽 영역에서 $Q_x-P_y$를 적분한 것과 같아요. $Q_x-P_y$가 상수면 "상수 × 넓이"로 끝나요. 반시계 방향이 기준(시계 방향이면 부호 반대).`,
    formal:R`$C$: 양의 방향(반시계) 조각별 매끄러운 단순닫힌곡선, $P,Q\in C^1$ 이면 $\oint_C P\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$.`,
    ex:R`$\oint_C-y\,dx+x\,dy=2|D|$.`},
  pathlim:{name:'이변수 극한: 경로로 반례, 부등식으로 증명',
    easy:R`극한이 **없음**을 보일 땐 경로 하나(예: $y=x$)에서 값이 $0$이 아님을 보이면 끝. 극한이 **있음**을 보일 땐 $|f|\le$ ($0$으로 가는 식)으로 눌러요(조임 정리). 산술–기하 $a+b\ge2\sqrt{ab}$가 단골 도구.`,
    formal:R`$\lim_{(x,y)\to0}f=L$ ⇒ 모든 경로에서 $L$. $|f-L|\le g\to0$ ⇒ $\lim f=L$.`,
    ex:R`$x^{30}+y^{30}\ge2|xy|^{15}$ → $\left|\frac{x^{16}y^{16}}{x^{30}+y^{30}}\right|\le\frac{|xy|}2$.`},
  scalesub:{name:R`$\lim\int$: $t=nx$ 치환으로 $n$ 몰아내기`,
    easy:R`적분 안에 $n$이 $nx$ 꼴로 붙어 있으면 $t=nx$로 바꿔 $n$을 적분 범위로 보내요. 극한을 적분 안에 바로 넣으면 틀릴 수 있어요.`,
    formal:R`$\int_0^1n^2xe^{-2nx}dx=\frac14\int_0^{2n}te^{-t}dt\to\frac14\int_0^\infty te^{-t}dt$.`,
    ex:R`점별 극한은 $0$이지만 적분의 극한은 $\frac14$.`},
  consv:{name:'보존장과 퍼텐셜: 선적분 = 끝점 값 − 시작점 값',
    easy:R`$P_y=Q_x$이고 정의역이 구멍 없는 평면이면 보존장. 퍼텐셜 $f$($f_x=P$, $f_y=Q$)를 찾으면 경로가 아무리 꼬여도 $f(\text{끝})-f(\text{시작})$.`,
    formal:R`$\mathbf F=\nabla f$ ⇒ $\int_C\mathbf F\cdot d\mathbf r=f(B)-f(A)$. 단순연결 영역에서 $P_y=Q_x$ ⇔ 보존장.`,
    ex:R`$(3+ye^x,\ e^x)=\nabla(3x+ye^x)$.`},
  extbd:{name:'닫힌 유계 영역의 최대·최소: 내부 임계점 + 경계',
    easy:R`연속함수는 닫힌 유계 영역에서 최대·최소를 반드시 가져요(최대·최소 정리). 후보는 ① 내부 임계점 ② 경계의 각 변(일변수로 바꿔 최대·최소) ③ 꼭짓점. 후보값을 모두 비교해요.`,
    formal:R`$D$ 컴팩트, $f$ 연속 ⇒ 최대·최소 존재. 내부 극값점에서는 $\nabla f=0$.`,
    ex:R`$f=(y-x)^2+x(4-x)\ge0$ → 최솟값 $0$ 바로 확인.`}
};

window.V2C = window.V2C || {}; window.V2C['미적분학'] = C;
window.V2['미적분학'] = {

// ═══════════════════════════════════════
// 매개변수가 든 적분·극한
// ═══════════════════════════════════════
'2027a2': {
  isNew:true, year:2027, type:'전공A', cat:'mint', pts:2, kind:'기입형',
  title:R`$A=\int_0^\infty\!\int_0^\infty\frac{dx\,dy}{(1+x^2+y^2)^2}$, $B=\int_0^\infty\!\int_{-\infty}^\infty ye^{-x^2-y^2}dx\,dy$`,
  problem:R`다음 두 적분의 값을 구하여 순서대로 쓰시오. [2점]
$$A=\int_0^\infty\!\!\int_0^\infty\frac{1}{(1+x^2+y^2)^2}dx\,dy,$$
$$B=\int_0^\infty\!\!\int_{-\infty}^\infty ye^{-x^2-y^2}dx\,dy$$`,
  idea: R`$A$: 1사분면 극좌표 $\frac\pi2\int_0^\infty\frac{r}{(1+r^2)^2}dr=\frac\pi2\cdot\frac12=\frac\pi4$. $B$: 분리 $\int_{-\infty}^\infty e^{-x^2}dx\cdot\int_0^\infty ye^{-y^2}dy=\sqrt\pi\cdot\frac12$.`,
  flow:[
    {k:'thm',  t:'A: 1사분면 → 극좌표 θ ∈ [0, π/2]', d:'dA = r dr dθ'},
    {k:'calc', t:'∫₀^∞ r/(1 + r²)² dr = [−1/(2(1 + r²))]₀^∞ = 1/2', d:''},
    {k:'calc', t:'A = (π/2)(1/2) = π/4', d:''},
    {k:'calc', t:'B = ∫e^(−x²)dx · ∫₀^∞ y e^(−y²) dy = √π · 1/2', d:'변수 분리'},
    {k:'goal', t:'A = π/4, B = √π/2', d:''}
  ],
  concepts:[C.polar],
  methods:[
    {name:'극좌표 / 변수 분리', steps:[
      {t:R`$A$`, b:R`극좌표 $x=r\cos\theta$, $y=r\sin\theta$로 바꾸면 제1사분면은 $0\le\theta\le\frac\pi2$이고 $dx\,dy=r\,dr\,d\theta$이다. 따라서 $A=\int_0^{\pi/2}\int_0^\infty\frac{r}{(1+r^2)^2}dr\,d\theta=\frac\pi2\left[-\frac1{2(1+r^2)}\right]_0^\infty=\frac\pi4$이다.`,
       why:R`피적분함수가 $x^2+y^2$에만 의존하고 영역이 1사분면 전체라 극좌표가 정확히 맞아요. $r$이 붙어서 $u=1+r^2$ 치환이 바로 돼요.`},
      {t:R`$B$`, b:R`$e^{-x^2-y^2}=e^{-x^2}e^{-y^2}$이므로 피적분함수가 변수분리되고, 푸비니 정리에 의하여 $B=\left(\int_{-\infty}^\infty e^{-x^2}dx\right)\left(\int_0^\infty ye^{-y^2}dy\right)=\sqrt\pi\cdot\frac12$이다.`}
    ]},
    {name:R`$B$도 극좌표로 (검산)`, steps:[
      {t:'상반평면', b:R`(검산) $y\ge0$인 상반평면에서 극좌표로 계산하면 $\int_0^\pi\int_0^\infty r\sin\theta\,e^{-r^2}r\,dr\,d\theta=2\cdot\frac{\sqrt\pi}4=\frac{\sqrt\pi}2$이다. 여기서 $\int_0^\infty r^2e^{-r^2}dr=\frac{\sqrt\pi}4$이다.`}
    ]}
  ],
  answer:R`$A=\dfrac\pi4$, $B=\dfrac{\sqrt\pi}2$`,
  check:[R`$B$의 $x$ 범위는 $(-\infty,\infty)$, $y$는 $(0,\infty)$.`, R`가우스 적분 $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$.`],
  traps:[R`$A$에서 $\theta$ 범위를 $2\pi$로 잡으면 4배($\pi$)가 돼요.`]
},

// ═══════════════════════════════════════
'2024a7': {
  kind:'서술형',
  title:R`$D(t)$: 사분원 $\cap\{x+y\ge t\}$, $f=\sqrt{|8x^2+8y^2-1|}$, $g(0)$과 $g'(\frac12)$`,
  problem:R`좌표평면의 영역
$$D(t)=\{(x,y)\mid x\ge0,\ y\ge0,$$ $$x^2+y^2\le1,\ x+y\ge t\}\quad(0\le t\le1)$$과 함수 $f(x,y)=\sqrt{|8x^2+8y^2-1|}$에 대하여 $g(t)=\displaystyle\iint_{D(t)}f(x,y)\,dx\,dy$라 하자. $g(0)$과 $g'\!\left(\frac12\right)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$g(0)$: 사분원 극좌표 $\frac\pi2\int_0^1\sqrt{|8r^2-1|}\,r\,dr=\frac\pi{32}\int_{-1}^7\sqrt{|u|}du=\frac{\pi(1+7\sqrt7)}{48}$. $g'(t)=-\int_0^tf(x,t-x)\,dx$; $t=\frac12$에서 $8(x^2+y^2)-1=(4x-1)^2$ → $f=|4x-1|$ → $\int_0^{1/2}|4x-1|=\frac14$ → $g'(\frac12)=-\frac14$.`,
  flow:[
    {k:'calc', t:'g(0) = (π/2)∫₀¹ √|8r² − 1| r dr', d:'극좌표'},
    {k:'calc', t:'u = 8r² − 1: (π/32)∫₋₁⁷ √|u| du = (π/32)(2/3)(1 + 7√7)', d:''},
    {k:'thm',  t:'g(t) = ∫₀^t … : 경계 x + y = t가 움직임 → g′(t) = −∫₀^t f(x, t − x) dx', d:''},
    {k:'calc', t:'t = 1/2: 8(x² + (1/2 − x)²) − 1 = (4x − 1)²', d:'완전제곱'},
    {k:'calc', t:'∫₀^(1/2) |4x − 1| dx = 1/8 + 1/8 = 1/4', d:''},
    {k:'goal', t:'g(0) = π(1 + 7√7)/48, g′(1/2) = −1/4', d:''}
  ],
  concepts:[C.polar, C.movingdom],
  methods:[
    {name:'극좌표 + 움직이는 경계', steps:[
      {t:R`$g(0)$`, b:R`$D(0)$은 사분원이므로 극좌표로 $g(0)=\int_0^{\pi/2}\int_0^1\sqrt{|8r^2-1|}\,r\,dr\,d\theta$이다. $u=8r^2-1$로 치환하면 $r\,dr=\frac{du}{16}$이므로
$$g(0)=\frac\pi2\cdot\frac1{16}\left(\int_{-1}^0\sqrt{-u}\,du+\int_0^7\sqrt u\,du\right)=\frac\pi{32}\cdot\frac23(1+7\sqrt7)=\frac{\pi(1+7\sqrt7)}{48}$$이다.`},
      {t:R`$g(t)$ 표현`, b:R`$0\le t\le1$이면 선분 $x+y=\tau$ ($0\le x\le\tau\le t$)는 사분원 안에 있다. $\tau=x+y$와 $x$로 변수변환하면 야코비안이 1이므로, 잘려 나간 삼각형 부분의 적분은 $\int_0^t\left(\int_0^\tau f(x,\tau-x)\,dx\right)d\tau$이다. 따라서 $g(t)=g(0)-\int_0^t\left(\int_0^\tau f(x,\tau-x)\,dx\right)d\tau$이고, 미적분학의 기본정리에 의하여 $g'(t)=-\int_0^tf(x,t-x)\,dx$이다.`,
       why:R`$g(t)$ 전체를 구하려 하면 복잡해요. 묻는 건 $g'$이니 "얼마나 빨리 잘려 나가는가"만 보면 돼요. $\tau=x+y$, $x$로 바꾸면 야코비안이 1이라 깔끔해요.`},
      {t:R`$g'(\frac12)$`, b:R`$y=\frac12-x$를 대입하면 $8\left(x^2+\left(\frac12-x\right)^2\right)-1=16x^2-8x+1=(4x-1)^2$이므로 $f=|4x-1|$이다. $\int_0^{1/2}|4x-1|dx=\frac18+\frac18=\frac14$이므로 $g'\left(\frac12\right)=-\frac14$이다.`}
    ]}
  ],
  answer:R`$g(0)=\dfrac{\pi(1+7\sqrt7)}{48}$, $g'\!\left(\dfrac12\right)=-\dfrac14$`,
  half:[R`**극좌표 + $u=8r^2-1$ → $g(0)=\frac{\pi(1+7\sqrt7)}{48}$**.`, R`**$g'(t)=-\int_0^tf(x,t-x)dx$, $t=\frac12$에서 $f=|4x-1|$ → $-\frac14$**.`],
  traps:[R`(기존 앱은 이 문항을 $g\left(\frac12\right)$로 잘못 읽고 풀었어요. 원본은 **도함수 $g'\left(\frac12\right)$**를 묻고, 답은 $-\frac14$예요.)`, R`$g$가 감소함수(영역이 줄어듦)라 부호는 음수.`]
},

// ═══════════════════════════════════════
'2022a2': {
  kind:'기입형',
  title:R`$g(t)=\frac1\pi\iint_D(x^2+y^2+1)^tdA$, $g(-2)$와 $\lim_{t\to0}g(t)^{1/t}$`,
  problem:R`실수 $t$에 대하여
$$g(t)=\frac1\pi\iint_D(x^2+y^2+1)^t\,dx\,dy$$라 할 때, $g(-2)$와 $\displaystyle\lim_{t\to0}g(t)^{\frac1t}$의 값을 순서대로 쓰시오. (단, $D=\{(x,y)\in\mathbb R^2:x^2+y^2\le1\}$이다.) [2점]`,
  idea: R`극좌표 $u=r^2+1$: $g(t)=\int_1^2u^tdu$. $g(-2)=\left[-\frac1u\right]_1^2=\frac12$. $g(0)=1$, $g'(0)=\int_1^2\ln u\,du=2\ln2-1$ → $e^{2\ln2-1}=\frac4e$.`,
  flow:[
    {k:'calc', t:'g(t) = (1/π)·2π∫₀¹(r² + 1)^t r dr = ∫₁² u^t du', d:'u = r² + 1'},
    {k:'calc', t:'g(−2) = [−1/u]₁² = 1/2', d:''},
    {k:'thm',  t:'g(0) = 1 → lim g(t)^(1/t) = e^(g′(0))', d:'1^∞ 꼴'},
    {k:'calc', t:'g′(0) = ∫₁² ln u du = 2 ln 2 − 1', d:''},
    {k:'goal', t:'1/2, 4/e', d:''}
  ],
  concepts:[C.polar, C.limexp],
  methods:[
    {name:'극좌표 + 로그', steps:[
      {t:R`$g$`, b:R`극좌표로 바꾸면 $g(t)=\frac1\pi\int_0^{2\pi}\int_0^1(r^2+1)^tr\,dr\,d\theta=\int_0^1(r^2+1)^t2r\,dr$이고, $u=r^2+1$로 치환하면 $g(t)=\int_1^2u^tdu$이다.`},
      {t:R`$g(-2)$`, b:R`따라서 $g(-2)=\int_1^2u^{-2}du=1-\frac12=\frac12$이다.`},
      {t:'극한', b:R`$g(0)=1$이므로 $\ln g(t)^{1/t}=\frac{\ln g(t)-\ln g(0)}{t}$이고, 미분계수의 정의에 의하여 이는 $t\to0$일 때 $\frac{g'(0)}{g(0)}=\int_1^2\ln u\,du=[u\ln u-u]_1^2=2\ln2-1$로 수렴한다. 지수함수의 연속성에 의하여 구하는 극한은 $e^{2\ln2-1}=\frac4e$이다.`,
       why:R`$g(t)^{1/t}$은 $1^\infty$ 꼴이라 로그를 취하면 미분계수의 정의가 나와요. 적분 안에서 $t$로 미분하면 $u^t\ln u\to\ln u$.`}
    ]},
    {name:'닫힌 꼴로 (검산)', steps:[
      {t:'식', b:R`(검산) $g(t)=\frac{2^{t+1}-1}{t+1}$이고, 테일러 전개에 의하여 $\ln g(t)\approx t(2\ln2-1)$이므로 극한은 $\frac4e$이다.`}
    ]}
  ],
  answer:R`$g(-2)=\dfrac12$, $\displaystyle\lim_{t\to0}g(t)^{1/t}=\dfrac4e$`,
  check:[R`$\frac1\pi$과 $2\pi$가 만나 2만 남아요.`, R`$\int\ln u\,du=u\ln u-u$.`],
  traps:[R`$g(0)=1$ 확인 없이 극한을 1로 쓰는 실수.`]
},

// ═══════════════════════════════════════
'2019a4': {
  kind:'기입형',
  title:R`$\lim_{n\to\infty}\iint_{(x-y)^2+x^2\le n}e^{-\lfloor(x-y)^2+x^2\rfloor}dA$`,
  problem:R`좌표평면에서 자연수 $n$에 대하여 영역 $D_n$이
$$D_n=\{(x,y)\in\mathbb R^2\mid(x-y)^2+x^2\le n\}$$일 때, 다음 극한값을 구하시오.
$$\lim_{n\to\infty}\iint_{D_n}e^{-\lfloor(x-y)^2+x^2\rfloor}dx\,dy$$
(단, $\lfloor x\rfloor$는 $x$보다 크지 않은 최대 정수이다.) [2점]`,
  idea: R`$u=x-y$, $v=x$ (야코비안 1) → 원판 $u^2+v^2\le n$. 고리 $k\le u^2+v^2<k+1$의 넓이 $\pi$, 값 $e^{-k}$ → $\pi\sum_{k=0}^{n-1}e^{-k}\to\frac{\pi}{1-e^{-1}}=\frac{\pi e}{e-1}$.`,
  flow:[
    {k:'calc', t:'u = x − y, v = x: |∂(u,v)/∂(x,y)| = 1', d:''},
    {k:'calc', t:'D_n → u² + v² ≤ n (원판)', d:''},
    {k:'calc', t:'k ≤ u² + v² < k + 1: 넓이 π, 값 e^(−k)', d:'고리'},
    {k:'calc', t:'적분 = π Σ_{k=0}^{n−1} e^(−k)', d:''},
    {k:'goal', t:'n → ∞: π/(1 − 1/e) = πe/(e − 1)', d:''}
  ],
  concepts:[C.jacobian, C.polar],
  methods:[
    {name:'변수변환 + 고리 분할', steps:[
      {t:'변환', b:R`$u=x-y$, $v=x$로 변수변환하면 $\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&-1\\1&0\end{vmatrix}=1$이므로 $dx\,dy=du\,dv$이다. 이때 영역과 피적분함수가 모두 $u^2+v^2$로 표현된다.`,
       why:R`영역과 피적분함수가 같은 식 $(x-y)^2+x^2$를 쓰고 있어요. 그 덩어리를 $u^2+v^2$로 만들면 둘 다 원 대칭이 돼요.`},
      {t:'고리', b:R`$\lfloor u^2+v^2\rfloor=k$인 부분은 고리 $\{k\le r^2<k+1\}$이고 그 넓이는 $\pi(k+1)-\pi k=\pi$이다. 따라서 적분값은 $\sum_{k=0}^{n-1}\pi e^{-k}$이다.`},
      {t:'극한', b:R`$n\to\infty$이면 등비급수의 합에 의하여 극한은 $\pi\cdot\frac{1}{1-e^{-1}}=\frac{\pi e}{e-1}$이다.`}
    ]}
  ],
  answer:R`$\dfrac{\pi e}{e-1}$`,
  check:[R`고리 넓이가 $k$에 무관하게 $\pi$ (반지름 제곱이 1씩 증가).`, R`등비급수 첫째항 $e^0=1$.`],
  traps:[R`야코비안을 확인하지 않고 생략하면 감점 소지. 여기선 1이라 결과는 같아요.`]
},
// ═══════════════════════════════════════
// 적분 순서 바꾸기·반복적분
// ═══════════════════════════════════════
'2021a5': {
  kind:'서술형',
  title:R`세 반복적분의 합 (단위원~반지름 2 원, $x\le y$) $f=\frac{x^2}{r^3}$와 $\lfloor x+y\rfloor$`,
  problem:R`함수 $f(x,y)=\dfrac{x^2}{\left(\sqrt{x^2+y^2}\right)^3}$에 대하여 다음 적분의 값을 풀이 과정과 함께 쓰시오.
$$\int_{\frac1{\sqrt2}}^1\!\int_{\sqrt{1-y^2}}^y\big(f(x,y)-\lfloor x+y\rfloor\big)dx\,dy$$
$$+\int_1^{\sqrt2}\!\int_0^yf(x,y)\,dx\,dy+\int_{\sqrt2}^2\!\int_0^{\sqrt{4-y^2}}f(x,y)\,dx\,dy$$
(단, $\lfloor x\rfloor$는 $x$보다 크지 않은 최대 정수이다.) [4점]`,
  idea: R`세 조각 = $\{1\le r\le2,\ \frac\pi4\le\theta\le\frac\pi2\}$. $\iint f=\int_{\pi/4}^{\pi/2}\cos^2\theta\,d\theta\int_1^2dr=\frac\pi8-\frac14$. 첫 조각에서 $1\le x+y<2$ → $\lfloor x+y\rfloor=1$ → 그 넓이 $\frac12-\frac\pi8$를 뺌. 답 $\frac{\pi-3}4$.`,
  flow:[
    {k:'calc', t:'조각 경계: x² + y² = 1, x = y, x² + y² = 4, x = 0', d:''},
    {k:'calc', t:'합친 영역: 1 ≤ r ≤ 2, π/4 ≤ θ ≤ π/2', d:''},
    {k:'calc', t:'∬f = ∫cos²θ dθ · ∫₁² dr = π/8 − 1/4', d:'f·r = cos²θ'},
    {k:'calc', t:'첫 조각: √(1−y²) + y ≥ 1, x + y ≤ 2y ≤ 2 → ⌊x+y⌋ = 1', d:''},
    {k:'calc', t:'첫 조각 넓이 = 1/4 − (π/8 − 1/4) = 1/2 − π/8', d:''},
    {k:'goal', t:'(π/8 − 1/4) − (1/2 − π/8) = (π − 3)/4', d:''}
  ],
  concepts:[C.regionmerge, C.polar],
  methods:[
    {name:'영역 복원 + 극좌표', steps:[
      {t:'영역', b:R`세 적분의 영역을 그려 보면, 첫째는 $\frac1{\sqrt2}\le y\le1$에서 단위원 바깥부터 직선 $x=y$까지, 둘째는 $1\le y\le\sqrt2$에서 $0\le x\le y$, 셋째는 $\sqrt2\le y\le2$에서 $0\le x\le\sqrt{4-y^2}$이다. 이를 합치면 $x\ge0$, $x\le y$, $1\le x^2+y^2\le4$인 영역이고, 극좌표로는 $1\le r\le2$, $\frac\pi4\le\theta\le\frac\pi2$이다.`,
       why:R`세 적분이 나란히 주어지면 "한 영역을 쪼갠 것"이라는 신호예요. $f$가 $\frac{x^2}{r^3}$로 극좌표에 딱 맞으니 영역도 극좌표로 복원하면 한 번에 계산돼요.`},
      {t:R`$f$ 부분`, b:R`극좌표에서 $f\,dA=\frac{r^2\cos^2\theta}{r^3}r\,dr\,d\theta=\cos^2\theta\,dr\,d\theta$이므로 $f$ 부분의 적분은 $\int_{\pi/4}^{\pi/2}\cos^2\theta\,d\theta\cdot1=\left[\frac\theta2+\frac{\sin2\theta}4\right]_{\pi/4}^{\pi/2}=\frac\pi8-\frac14$이다.`},
      {t:'바닥함수 부분', b:R`첫째 조각에서는 $x\ge\sqrt{1-y^2}$이므로 $x+y\ge\sqrt{1-y^2}+y\ge1$이고, $x+y\le2y\le2$이다(등호는 한 점에서만 성립한다). 따라서 $\lfloor x+y\rfloor=1$이고, 이 부분의 적분은 첫째 조각의 넓이 $\int_{1/\sqrt2}^1(y-\sqrt{1-y^2})dy=\frac14-\left(\frac\pi8-\frac14\right)=\frac12-\frac\pi8$이다.`},
      {t:'답', b:R`따라서 구하는 값은 $\left(\frac\pi8-\frac14\right)-\left(\frac12-\frac\pi8\right)=\frac\pi4-\frac34=\frac{\pi-3}4$이다.`}
    ]}
  ],
  answer:R`$\dfrac{\pi-3}{4}$`,
  half:[R`**세 조각 = $1\le r\le2$, $\frac\pi4\le\theta\le\frac\pi2$ → $\iint f=\frac\pi8-\frac14$**.`, R`**첫 조각에서 $\lfloor x+y\rfloor=1$, 넓이 $\frac12-\frac\pi8$ 빼기 → $\frac{\pi-3}4$**.`],
  traps:[R`바닥함수는 첫 조각에만 있어요. 전체 넓이를 빼면 틀려요.`]
},

// ═══════════════════════════════════════
'2017a4': {
  kind:'기입형',
  title:R`$\iint_D3\cos(x^3)\,dA$, $D:0\le x\le1,\ 0\le y\le x^2$`,
  problem:R`좌표평면에서 영역 $D$가
$$D=\{(x,y)\in\mathbb R^2\mid0\le x\le1,\ 0\le y\le x^2\}$$일 때, 중적분 $\displaystyle\iint_D3\cos(x^3)\,dA$의 값을 구하시오. [2점]`,
  idea: R`$y$ 먼저: $\int_0^{x^2}dy=x^2$ → $\int_0^13x^2\cos(x^3)dx=[\sin x^3]_0^1=\sin1$.`,
  flow:[
    {k:'calc', t:'∫₀^(x²) 3cos(x³) dy = 3x² cos(x³)', d:'y와 무관'},
    {k:'calc', t:'u = x³: ∫₀¹ cos u du', d:''},
    {k:'goal', t:'sin 1', d:''}
  ],
  concepts:[C.fubini],
  methods:[
    {name:R`$y$ 먼저 적분`, steps:[
      {t:'계산', b:R`$y$에 대하여 먼저 적분하면 $\int_0^1\int_0^{x^2}3\cos(x^3)\,dy\,dx=\int_0^13x^2\cos(x^3)\,dx$이고, $u=x^3$으로 치환하면 $[\sin(x^3)]_0^1=\sin1$이다.`,
       why:R`피적분함수가 $y$와 무관하니 $y$ 적분은 길이 $x^2$을 곱하는 일이에요. 그 $x^2$이 $\cos(x^3)$의 치환에 필요한 인수와 정확히 맞아요.`}
    ]}
  ],
  answer:R`$\sin1$`,
  check:[R`$(x^3)'=3x^2$ → 계수 3이 딱 맞음.`, R`$x$를 먼저 적분하면 $\cos(x^3)$의 부정적분이 없어 막혀요.`],
  traps:[R`라디안 $\sin1$을 $\sin1^\circ$로 착각하지 않기.`]
},

// ═══════════════════════════════════════
'2016a5': {
  kind:'기입형',
  title:R`$f=\max(y,\sin\sqrt x)$ 적분 + 보정 반복적분의 합`,
  problem:R`좌표평면에서 영역 $D$가
$$D=\{(x,y)\in\mathbb R^2\mid0\le x\le2,\ 0\le y\le9\}$$일 때, 함수 $f:D\to\mathbb R$를 다음과 같이 정의하자.
$$f(x,y)=\begin{cases}y, & y\ge\sin\sqrt x\\\sin\sqrt x, & y<\sin\sqrt x\end{cases}$$두 반복적분의 합
$$\int_0^2\!\int_0^9f(x,y)\,dy\,dx+\int_0^2\!\int_0^{\sin\sqrt x}\big(y-\sin\sqrt x\big)dy\,dx$$의 값을 구하시오. [2점]`,
  idea: R`$y<\sin\sqrt x$ 부분에서 $f+(y-\sin\sqrt x)=y$, 나머지에서 $f=y$ → 합 $=\iint_Dy\,dA=2\cdot\frac{81}2=81$.`,
  flow:[
    {k:'calc', t:'sin √x ≥ 0 (0 ≤ x ≤ 2, √2 < π)', d:'둘째 적분 영역 ⊂ D'},
    {k:'calc', t:'y < sin√x: f + (y − sin√x) = y', d:''},
    {k:'calc', t:'y ≥ sin√x: f = y', d:''},
    {k:'goal', t:'∬_D y dA = 2 · 81/2 = 81', d:''}
  ],
  concepts:[C.maxsplit],
  methods:[
    {name:'점별 합치기', steps:[
      {t:'정리', b:R`둘째 적분의 영역 $\{0\le y<\sin\sqrt x\}$는 $0\le\sin\sqrt x\le1<9$이므로 $D$ 안에 있다. 그 영역에서는 $f+(y-\sin\sqrt x)=\sin\sqrt x+y-\sin\sqrt x=y$이고, 나머지 영역에서는 $f=y$이다. 따라서 두 적분의 합은 $\int_0^2\int_0^9y\,dy\,dx=2\cdot\frac{81}2=81$이다.`,
       why:R`$\sin\sqrt x$의 적분은 계산할 필요가 없어요. 보정 항이 정확히 "$f$가 $y$와 달라지는 부분"을 지우도록 설계돼 있어요.`}
    ]}
  ],
  answer:R`$81$`,
  check:[R`$\sqrt2\approx1.41<\pi$라 $\sin\sqrt x\ge0$.`, R`$\int_0^9y\,dy=\frac{81}2$.`],
  traps:[R`$\int\sin\sqrt x\,dx$를 직접 계산하려다 시간을 쓰는 실수.`]
},

// ═══════════════════════════════════════
'2014a7': {
  kind:'기입형',
  title:R`[기입형 7번] $\int_0^1\int_{\sqrt y}^17y^2\sin(x^7)\,dx\,dy$`,
  problem:R`(2014학년도 전공A 기입형 7번) 반복적분 $\displaystyle\int_0^1\!\int_{\sqrt y}^17y^2\sin(x^7)\,dx\,dy$의 값을 구하시오. [2점]`,
  idea: R`영역 $\sqrt y\le x\le1$ ⇔ $0\le y\le x^2$. 순서 바꿔 $\int_0^1\sin(x^7)\cdot\frac73x^6dx=\frac13(1-\cos1)$.`,
  flow:[
    {k:'calc', t:'√y ≤ x ≤ 1, 0 ≤ y ≤ 1 ⇔ 0 ≤ y ≤ x², 0 ≤ x ≤ 1', d:''},
    {k:'calc', t:'∫₀^(x²) 7y² dy = (7/3)x⁶', d:''},
    {k:'calc', t:'∫₀¹ (7/3)x⁶ sin(x⁷) dx, u = x⁷', d:''},
    {k:'goal', t:'(1/3)(1 − cos 1)', d:''}
  ],
  concepts:[C.fubini],
  methods:[
    {name:'순서 바꾸기', steps:[
      {t:'영역', b:R`적분 영역 $0\le y\le1$, $\sqrt y\le x\le1$은 $0\le x\le1$, $0\le y\le x^2$과 같으므로 적분 순서를 바꿀 수 있다.`},
      {t:'계산', b:R`푸비니 정리에 의하여 적분은 $\int_0^1\sin(x^7)\left(\int_0^{x^2}7y^2dy\right)dx=\int_0^1\frac73x^6\sin(x^7)dx$이다. $u=x^7$로 치환하면 $\frac13[-\cos u]_0^1=\frac{1-\cos1}3$이다.`,
       why:R`$\sin(x^7)$은 부정적분이 없으니 순서를 바꾸라는 신호예요. 바꾸면 $y$ 적분에서 $x^6$이 나와 $u=x^7$ 치환이 딱 맞아요.`}
    ]}
  ],
  answer:R`$\dfrac{1-\cos1}{3}$`,
  check:[R`$\frac73\cdot\frac17=\frac13$.`, R`영역 그림: 포물선 $y=x^2$ 아래, $0\le x\le1$.`],
  traps:[R`순서를 바꿀 때 범위를 $\sqrt y$ 그대로 두면 틀려요.`]
},
// ═══════════════════════════════════════
// 변수변환·극좌표·넓이
// ═══════════════════════════════════════
'2026a8': {
  kind:'서술형',
  title:R`$x^4+y^4-xy^2=0$과 $y=tx$의 교점, $\{f\le0,\ y\ge0\}$의 넓이`,
  problem:R`함수 $f:\mathbb R^2\to\mathbb R$을 $f(x,y)=x^4+y^4-xy^2$이라 하자. $t\ne0$인 상수 $t$에 대하여 직선 $y=tx$와 등위곡선(level curve) $f(x,y)=0$의 원점 이외의 교점을 구하시오. 또한 영역 $\{(x,y)\in\mathbb R^2\mid f(x,y)\le0,\ y\ge0\}$의 넓이를 풀이 과정과 함께 쓰시오. [4점]
※ 다음은 필요하면 사용할 수 있다. $\displaystyle\int_0^\infty\frac{dt}{1+t^4}=\frac{\sqrt2\pi}4$`,
  idea: R`$y=tx$ 대입: $x^4(1+t^4)=t^2x^3$ → $x=\frac{t^2}{1+t^4}$, $y=\frac{t^3}{1+t^4}$. 경계를 $t\in[0,\infty)$로 매개화, $x\,dy-y\,dx=x^2dt$ → 넓이 $\frac12\int_0^\infty\frac{t^4}{(1+t^4)^2}dt=\frac12\cdot\frac14\cdot\frac{\sqrt2\pi}4=\frac{\sqrt2\pi}{32}$.`,
  flow:[
    {k:'calc', t:'y = tx: x⁴(1 + t⁴) − t²x³ = 0 → x = t²/(1 + t⁴)', d:'x ≠ 0'},
    {k:'calc', t:'교점 (t²/(1+t⁴), t³/(1+t⁴))', d:''},
    {k:'thm',  t:'넓이 = ½∮(x dy − y dx), y = tx면 x dy − y dx = x² dt', d:'그린'},
    {k:'calc', t:'y ≥ 0 ↔ t: 0 → ∞ (원점에서 출발해 원점으로)', d:''},
    {k:'calc', t:'∫₀^∞ t⁴/(1+t⁴)² dt = (1/4)∫₀^∞ dt/(1+t⁴) = √2π/16', d:'부분적분'},
    {k:'goal', t:'넓이 = √2π/32', d:''}
  ],
  concepts:[C.greenarea],
  methods:[
    {name:R`$y=tx$ 매개화 + 넓이 공식`, steps:[
      {t:'교점', b:R`$y=tx$를 대입하면 $x^4+t^4x^4-t^2x^3=x^3\left((1+t^4)x-t^2\right)=0$이다. $x\ne0$이므로 $x=\frac{t^2}{1+t^4}$, $y=\frac{t^3}{1+t^4}$이다.`,
       why:R`$f$의 항 차수가 $4,4,3$으로 섞여 있어, 원점을 지나는 직선으로 자르면 $x^3$으로 묶이고 한 점만 남아요. 그래서 $t$ 하나로 곡선 전체를 매개화할 수 있어요.`},
      {t:'영역', b:R`$f\le0$이면 $xy^2\ge x^4+y^4\ge0$이므로 $x\ge0$이고, $y\ge0$이므로 $t\ge0$이다. $t$가 $0$에서 $\infty$로 변하면 곡선은 원점에서 출발하여 원점으로 돌아오며 영역을 반시계 방향으로 감싼다.`},
      {t:'넓이', b:R`그린 정리에서 얻는 넓이 공식 $\frac12\oint(x\,dy-y\,dx)$를 극좌표 매개 $y=tx$에 적용하면 $x\,dy-y\,dx=x^2dt$이므로 넓이는 $\frac12\int_0^\infty x^2dt=\frac12\int_0^\infty\frac{t^4}{(1+t^4)^2}dt$이다. $\frac{t^4}{(1+t^4)^2}=t\cdot\frac{t^3}{(1+t^4)^2}$이고 $\int\frac{t^3}{(1+t^4)^2}dt=-\frac1{4(1+t^4)}$이므로 부분적분하면 $\left[-\frac{t}{4(1+t^4)}\right]_0^\infty+\frac14\int_0^\infty\frac{dt}{1+t^4}=\frac{\sqrt2\pi}{16}$이다. 따라서 넓이는 $\frac{\sqrt2\pi}{32}$이다.`}
    ]}
  ],
  answer:R`교점 $\left(\dfrac{t^2}{1+t^4},\ \dfrac{t^3}{1+t^4}\right)$, 넓이 $\dfrac{\sqrt2\pi}{32}$`,
  half:[R`**$y=tx$ 대입 → 교점 (곡선의 매개화)**.`, R`**$\frac12\oint(x\,dy-y\,dx)=\frac12\int x^2dt$, 부분적분 → $\frac{\sqrt2\pi}{32}$**.`],
  traps:[R`$y\ge0$ 조건 때문에 $t\ge0$ 반쪽만 써요. $t\in\mathbb R$ 전체로 하면 두 배.`]
},

// ═══════════════════════════════════════
'2023a2': {
  kind:'기입형',
  title:R`$\iint_{r\le|1+a|}(x^2+y^2)dA$와 원뿔대 $\Omega$의 $\iiint z(x^2+y^2)dV$`,
  problem:R`실수 $a$에 대하여 좌표평면의 영역 $D(a)$를
$$D(a)=\{(x,y)\mid x^2+y^2\le(1+a)^2\}$$이라 할 때, 중적분 $\displaystyle\iint_{D(a)}(x^2+y^2)\,dA$를 구하시오. 또한 좌표공간의 영역 $\Omega$를
$$\Omega=\{(x,y,z)\mid x^2+y^2\le(1+z)^2,\ 0\le z\le1\}$$이라 할 때, 삼중적분 $\displaystyle\iiint_\Omega z(x^2+y^2)\,dV$의 값을 구하시오. [2점]`,
  idea: R`극좌표 $2\pi\int_0^{|1+a|}r^3dr=\frac\pi2(1+a)^4$. $\Omega$의 $z$ 단면은 $D(z)$ → $\int_0^1z\cdot\frac\pi2(1+z)^4dz=\frac\pi2\cdot\frac{43}{10}=\frac{43\pi}{20}$.`,
  flow:[
    {k:'calc', t:'∬ r²·r dr dθ = 2π·|1+a|⁴/4 = (π/2)(1+a)⁴', d:''},
    {k:'thm',  t:'Ω의 z 단면 = D(z)', d:'단면 적분'},
    {k:'calc', t:'∭ = ∫₀¹ z·(π/2)(1+z)⁴ dz', d:''},
    {k:'calc', t:'w = 1+z: ∫₁²(w−1)w⁴ dw = 63/6 − 31/5 = 43/10', d:''},
    {k:'goal', t:'(π/2)(1+a)⁴, 43π/20', d:''}
  ],
  concepts:[C.polar, C.slicing],
  methods:[
    {name:'극좌표 → 단면', steps:[
      {t:'이중적분', b:R`극좌표로 바꾸면 $\int_0^{2\pi}\int_0^{|1+a|}r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac{(1+a)^4}4=\frac\pi2(1+a)^4$이다.`},
      {t:'삼중적분', b:R`$z$를 고정한 단면은 $D(z)$이므로 앞의 결과에 의하여 $\iiint_\Omega=\int_0^1z\cdot\frac\pi2(1+z)^4dz$이다. $w=1+z$로 치환하면 $\int_1^2(w^5-w^4)dw=\left[\frac{w^6}6-\frac{w^5}5\right]_1^2=\frac{63}6-\frac{31}5=\frac{43}{10}$이므로 값은 $\frac{43\pi}{20}$이다.`,
       why:R`첫 질문의 답이 $a$에 대한 식으로 주어진 이유예요. $a$ 자리에 $z$를 넣으면 바로 단면 적분이 돼요.`}
    ]}
  ],
  answer:R`$\displaystyle\iint_{D(a)}=\frac\pi2(1+a)^4$, $\displaystyle\iiint_\Omega=\frac{43\pi}{20}$`,
  check:[R`반지름 $|1+a|$이지만 4제곱이라 절댓값 불필요.`, R`$\frac{63}6-\frac{31}5=\frac{315-186}{30}=\frac{129}{30}=\frac{43}{10}$.`],
  traps:[R`극좌표에서 $r$ 하나 빠뜨리면 $\frac{2\pi}3(1+a)^3$으로 틀려요.`]
},

// ═══════════════════════════════════════
'2018a4': {
  kind:'기입형',
  title:R`$2x=u+v$, $2y=u-v$로 $\iint_A\frac1{x+y}e^{\frac{x-y}{x+y}}dA$ ($1\le x+y\le3$, 1사분면)`,
  problem:R`좌표평면에서 영역 $A$가
$$A=\{(x,y)\in\mathbb R^2\mid x\ge0,\ y\ge0,\ 1\le x+y\le3\}$$일 때, 변수변환 $2x=u+v$, $2y=u-v$를 사용하여 중적분
$$\iint_A\frac1{x+y}e^{\frac{x-y}{x+y}}\,dx\,dy$$의 값을 구하시오. [2점]`,
  idea: R`$u=x+y$, $v=x-y$, $dx\,dy=\frac12du\,dv$. 영역 $1\le u\le3$, $|v|\le u$. $\frac12\int_1^3\frac1u\int_{-u}^ue^{v/u}dv\,du=\frac12\int_1^3(e-e^{-1})du=e-\frac1e$.`,
  flow:[
    {k:'calc', t:'u = x + y, v = x − y', d:''},
    {k:'calc', t:'|∂(x,y)/∂(u,v)| = |det[[½,½],[½,−½]]| = ½', d:''},
    {k:'calc', t:'x, y ≥ 0 ⇔ |v| ≤ u; 1 ≤ u ≤ 3', d:''},
    {k:'calc', t:'(1/u)∫₋ᵤᵘ e^(v/u) dv = e − e⁻¹', d:'w = v/u'},
    {k:'goal', t:'½·2·(e − 1/e) = e − 1/e', d:''}
  ],
  concepts:[C.jacobian],
  methods:[
    {name:'주어진 변수변환', steps:[
      {t:'야코비안', b:R`$x=\frac{u+v}2$, $y=\frac{u-v}2$이므로 $\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\frac12&\frac12\\\frac12&-\frac12\end{vmatrix}=-\frac12$이고, 변수변환 공식에 의하여 $dx\,dy=\frac12du\,dv$이다.`},
      {t:'영역', b:R`$x\ge0$은 $v\ge-u$와, $y\ge0$은 $v\le u$와 동치이고, $1\le x+y\le3$은 $1\le u\le3$이다.`,
       why:R`지수의 $\frac{x-y}{x+y}=\frac vu$가 $u$를 고정하면 $v$의 일차식이라 안쪽 적분이 바로 돼요. 그리고 $\frac1u$와 $dv$ 길이가 상쇄되도록 설계돼 있어요.`},
      {t:'계산', b:R`$x+y=u$, $\frac{x-y}{x+y}=\frac vu$이므로 적분은 $\frac12\int_1^3\frac1u\left[ue^{v/u}\right]_{-u}^{u}du=\frac12\int_1^3(e-e^{-1})du=e-\frac1e$이다.`}
    ]}
  ],
  answer:R`$e-\dfrac1e$`,
  check:[R`야코비안 절댓값 $\frac12$를 잊지 않기.`, R`$e-\frac1e=2\sinh1\approx2.35$.`],
  traps:[R`$\left|\frac{\partial(u,v)}{\partial(x,y)}\right|=2$와 $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac12$를 혼동하면 4배 차이.`]
},
// ═══════════════════════════════════════
// 그린 정리
// ═══════════════════════════════════════
'2025a2': {
  kind:'기입형',
  title:R`$-1\le xy\le1$, $a\le x\le a+1$의 넓이 $2\ln2$와 $\oint(2x-y)dx+(2x-y)dy$`,
  idea: R`$x>0$이라 $|y|\le\frac1x$ → 넓이 $\int_a^{a+1}\frac2xdx=2\ln\frac{a+1}a=2\ln2$ → $a=1$. $Q_x-P_y=2+1=3$ → $3\cdot2\ln2=6\ln2$.`,
  flow:[
    {k:'calc', t:'x > 0: −1/x ≤ y ≤ 1/x, 세로 길이 2/x', d:''},
    {k:'calc', t:'넓이 = 2 ln((a+1)/a) = 2 ln 2 → a = 1', d:''},
    {k:'thm',  t:'그린: Q_x − P_y = 2 − (−1) = 3', d:'상수'},
    {k:'goal', t:'a = 1, 선적분 = 3 · 2ln2 = 6 ln 2', d:''}
  ],
  concepts:[C.green],
  methods:[
    {name:'넓이 → 그린', steps:[
      {t:'넓이', b:R`$a>0$이므로 $x>0$이고, $-1\le xy\le1$은 $|y|\le\frac1x$와 동치이다. 따라서 넓이는 $\int_a^{a+1}\frac2x\,dx=2\ln\frac{a+1}a$이고, 이것이 $2\ln2$이므로 $a=1$이다.`},
      {t:'선적분', b:R`$P=Q=2x-y$라 하면 $Q_x-P_y=2-(-1)=3$이다. $C$는 $D$의 경계를 시계반대방향으로 도는 곡선이므로 그린 정리에 의하여 $\oint_C=\iint_D3\,dA=3\cdot2\ln2=6\ln2$이다.`,
       why:R`경계가 쌍곡선 2개 + 수직선 2개라 직접 선적분하면 네 조각을 따로 해야 해요. $Q_x-P_y$가 상수라서 **넓이를 먼저 물은 것**이 바로 이 계산을 위한 준비예요.`}
    ]}
  ],
  answer:R`$a=1$, 선적분 $6\ln2$`,
  check:[R`$P_y=-1$이므로 $Q_x-P_y=3$ (부호 주의, $1$이 아님).`, R`반시계 방향 확인 → 부호 그대로.`],
  traps:[R`$Q_x-P_y=2-1=1$로 계산하면 $2\ln2$로 틀려요.`]
},

// ═══════════════════════════════════════
'2020a2': {
  kind:'기입형',
  title:R`$y^3=x^2$와 $y=1$로 둘러싸인 넓이와 $\oint_C-y\,dx+x\,dy$`,
  idea: R`$|x|\le y^{3/2}$, $0\le y\le1$ → 넓이 $\int_0^12y^{3/2}dy=\frac45$. $Q_x-P_y=2$ → $\frac85$.`,
  flow:[
    {k:'calc', t:'y³ = x² ⇔ x = ±y^(3/2), 교점 (±1, 1)', d:'원점 첨점'},
    {k:'calc', t:'넓이 = ∫₀¹ 2y^(3/2) dy = 4/5', d:''},
    {k:'thm',  t:'Q_x − P_y = 1 − (−1) = 2', d:'그린'},
    {k:'goal', t:'4/5, 8/5', d:''}
  ],
  concepts:[C.green],
  methods:[
    {name:'가로로 자르기 + 그린', steps:[
      {t:'넓이', b:R`$y$를 고정하면 영역은 $-y^{3/2}\le x\le y^{3/2}$이므로 넓이는 $\int_0^12y^{3/2}dy=2\cdot\frac25=\frac45$이다.`,
       why:R`$y=x^{2/3}$로 세로로 자르면 $\int_{-1}^1(1-|x|^{2/3})dx$로도 되지만, $y$로 자르면 절댓값 없이 한 번에 끝나요.`},
      {t:'선적분', b:R`$P=-y$, $Q=x$라 하면 $Q_x-P_y=2$이므로 그린 정리에 의하여 선적분의 값은 $2\cdot\frac45=\frac85$이다.`,
       why:R`$-y\,dx+x\,dy$는 "넓이의 2배" 공식 그 자체예요. 그래서 두 질문이 한 세트로 나온 거예요.`}
    ]}
  ],
  answer:R`넓이 $\dfrac45$, 선적분 $\dfrac85$`,
  check:[R`세로 확인: $\int_{-1}^1(1-|x|^{2/3})dx=2\left(1-\frac35\right)=\frac45$.`],
  traps:[R`$\oint-y\,dx+x\,dy$를 넓이 자체로 착각해 $\frac45$로 쓰는 실수(2배).`]
},

// ═══════════════════════════════════════
'2015a2': {
  kind:'기입형',
  title:R`[기입형 2번] 원 $x^2+y^2=4$에서 $\oint(e^{\sin x}-4x^2y)dx+(e^{\cos y}+4xy^2)dy$`,
  idea: R`$Q_x-P_y=4y^2+4x^2$ (지수 항 소거). 극좌표 $\int_0^{2\pi}\int_0^24r^3dr\,d\theta=32\pi$.`,
  flow:[
    {k:'thm',  t:'그린 정리 (반시계, 원판 D)', d:''},
    {k:'calc', t:'Q_x = 4y², P_y = −4x² → Q_x − P_y = 4(x² + y²)', d:'e^(sin x), e^(cos y) 소거'},
    {k:'calc', t:'∫₀^(2π)∫₀² 4r²·r dr dθ = 2π·16', d:'극좌표'},
    {k:'goal', t:'32π', d:''}
  ],
  concepts:[C.green, C.polar],
  methods:[
    {name:'그린 + 극좌표', steps:[
      {t:'회전량', b:R`$P=e^{\sin x}-4x^2y$, $Q=e^{\cos y}+4xy^2$이라 하면 $Q_x=4y^2$, $P_y=-4x^2$이므로 $Q_x-P_y=4(x^2+y^2)$이다.`,
       why:R`$e^{\sin x}$는 $x$만, $e^{\cos y}$는 $y$만의 함수라 교차 미분에서 사라져요. 적분 불가능해 보이는 항은 "그린 정리를 쓰라"는 신호예요.`},
      {t:'적분', b:R`그린 정리에 의하여 선적분은 원판 위의 이중적분과 같고, 극좌표로 계산하면 $\int_0^{2\pi}\int_0^24r^2\cdot r\,dr\,d\theta=2\pi\cdot[r^4]_0^2=32\pi$이다.`}
    ]}
  ],
  answer:R`$32\pi$`,
  check:[R`$\int_0^24r^3dr=16$, $\times2\pi=32\pi$.`, R`방향이 반시계인지 그림으로 확인.`],
  traps:[R`극좌표에서 $r$을 빠뜨리면 $\frac{64\pi}3$으로 틀려요.`]
},
// ═══════════════════════════════════════
// 극한·연속
// ═══════════════════════════════════════
'2019a3': {
  kind:'기입형',
  title:R`$\dfrac{x^ny^n}{x^{30}+y^{30}}$이 원점에서 연속이 되는 최소 자연수 $n$`,
  idea: R`$y=x$: $\frac{x^{2n-30}}2\to0$ ⇔ $n\ge16$. $n=16$: $x^{30}+y^{30}\ge2|xy|^{15}$ → $|f|\le\frac{|xy|}2\to0$. 최소 $16$.`,
  flow:[
    {k:'calc', t:'y = x: f = x^(2n−30)/2', d:'경로 대입'},
    {k:'calc', t:'n = 15면 ½, n ≤ 14면 발산 → n ≥ 16 필요', d:''},
    {k:'thm',  t:'산술–기하: x³⁰ + y³⁰ ≥ 2|xy|¹⁵', d:''},
    {k:'calc', t:'n = 16: |f| ≤ |xy|/2 → 0', d:'조임 정리'},
    {k:'goal', t:'n = 16', d:''}
  ],
  concepts:[C.pathlim],
  methods:[
    {name:'경로로 거르고, 부등식으로 확정', steps:[
      {t:'필요조건', b:R`직선 $y=x$를 따라가면 $f(x,x)=\frac{x^{2n}}{2x^{30}}=\frac{x^{2n-30}}2$이다. $x\to0$일 때 이것이 $0$으로 수렴하려면 $2n>30$, 즉 $n\ge16$이어야 한다.`,
       why:R`분자·분모가 모두 동차식이라 $y=x$에서 가장 크게 나와요. 차수 비교(분자 $2n$ vs 분모 $30$)가 핵심이에요.`},
      {t:'충분조건', b:R`역으로 $n=16$이면 산술·기하평균 부등식에 의하여 $x^{30}+y^{30}\ge2|x|^{15}|y|^{15}$이므로 $|f|\le\frac{|x|^{16}|y|^{16}}{2|x|^{15}|y|^{15}}=\frac{|xy|}2\to0=f(0,0)$이다. 따라서 $f$는 원점에서 연속이고, 최솟값은 $n=16$이다.`}
    ]}
  ],
  answer:R`$16$`,
  check:[R`$n=15$: $y=x$에서 $\frac12$ → 불연속 확인.`, R`차수 비교: 분자 $2n>30$.`],
  traps:[R`$x$축·$y$축 경로만 보면 항상 $0$이라 $n=1$로 착각해요. 대각선 경로가 결정적.`]
},

// ═══════════════════════════════════════
'2014a10': {
  kind:'기입형',
  title:R`[기입형 10번] $\lim_{n\to\infty}\int_0^1n^2xe^{-2nx}dx$`,
  idea: R`$t=2nx$: $\frac14\int_0^{2n}te^{-t}dt=\frac14\left(1-(2n+1)e^{-2n}\right)\to\frac14$.`,
  flow:[
    {k:'calc', t:'t = 2nx, dx = dt/(2n)', d:'n을 적분 밖으로'},
    {k:'calc', t:'= ¼∫₀^(2n) t e^(−t) dt', d:''},
    {k:'calc', t:'∫₀^T t e^(−t) dt = 1 − (T+1)e^(−T)', d:'부분적분'},
    {k:'goal', t:'→ ¼', d:''}
  ],
  concepts:[C.scalesub],
  methods:[
    {name:'치환으로 n 분리', steps:[
      {t:'치환', b:R`$t=2nx$로 치환하면 $dx=\frac{dt}{2n}$이므로 $n^2\int_0^{2n}\frac t{2n}e^{-t}\frac{dt}{2n}=\frac14\int_0^{2n}te^{-t}dt$이다.`,
       why:R`피적분함수가 $x=\frac1{2n}$ 근처에 점점 뾰족하게 몰리는 모양이라, 그 폭 $\frac1n$으로 잡아당기면 $n$이 모두 사라지고 고정된 적분 $\int_0^\infty te^{-t}dt=1$이 남아요.`},
      {t:'극한', b:R`부분적분하면 이 값은 $\frac14\left(1-(2n+1)e^{-2n}\right)$이고, $n\to\infty$이면 $(2n+1)e^{-2n}\to0$이므로 극한은 $\frac14$이다.`}
    ]}
  ],
  answer:R`$\dfrac14$`,
  check:[R`$\int_0^\infty te^{-t}dt=\Gamma(2)=1$.`],
  traps:[R`극한을 먼저 적분 안에 넣으면 각 $x>0$에서 $n^2xe^{-2nx}\to0$이라 $0$으로 틀려요(극한·적분 교환 불가).`]
},

// ═══════════════════════════════════════
// 보존장
// ═══════════════════════════════════════
'2016a4': {
  kind:'기입형',
  title:R`[기입형 4번] 꺾인 선분 경로에서 $\int_C(3+ye^x)dx+e^x\,dy$`,
  idea: R`$P_y=e^x=Q_x$ → 보존장, 퍼텐셜 $f=3x+ye^x$. $f(0,2)-f(-2,0)=2-(-6)=8$.`,
  flow:[
    {k:'calc', t:'P_y = e^x = Q_x, 정의역 ℝ²', d:'보존장'},
    {k:'calc', t:'f = 3x + y e^x', d:'퍼텐셜'},
    {k:'thm',  t:'선적분 = f(끝) − f(시작)', d:'경로 무관'},
    {k:'goal', t:'f(0,2) − f(−2,0) = 2 + 6 = 8', d:''}
  ],
  concepts:[C.consv],
  methods:[
    {name:'퍼텐셜', steps:[
      {t:'판정', b:R`$P=3+ye^x$, $Q=e^x$라 하면 $P_y=e^x=Q_x$이고 $\mathbb R^2$는 단순연결이므로 $(P,Q)$는 보존장이다.`,
       why:R`경로가 선분 세 개라 직접 하면 세 번 계산해야 해요. 이렇게 꺾인 경로를 주는 건 "경로는 중요하지 않다"는 출제 신호예요.`},
      {t:'퍼텐셜', b:R`퍼텐셜 함수를 구하면 $f=\int P\,dx=3x+ye^x+g(y)$이고, $f_y=e^x+g'(y)=e^x$에서 $g$는 상수이므로 $f=3x+ye^x$이다.`},
      {t:'계산', b:R`선적분의 기본정리에 의하여 선적분의 값은 끝점에서의 퍼텐셜 차이이므로 $f(0,2)-f(-2,0)=2-(-6)=8$이다.`}
    ]},
    {name:'그린 정리로 닫기', steps:[
      {t:'선분으로 닫기', b:R`$(0,2)$에서 $(-2,0)$으로 가는 선분을 더하면 닫힌 경로가 되고, $Q_x-P_y=0$이므로 그린 정리에 의하여 전체 선적분은 $0$이다. 따라서 $\int_C$는 $(-2,0)$에서 $(0,2)$로 가는 선분 위의 선적분과 같고, 그 값도 $f$의 차이인 $8$이다.`}
    ]}
  ],
  answer:R`$8$`,
  check:[R`시작 $(-2,0)$, 끝 $(0,2)$ 순서 확인 (반대면 $-8$).`],
  traps:[R`중간 점 $(0,-2)$, $(2,0)$을 끝점으로 착각하는 실수.`]
},
// ═══════════════════════════════════════
// 최댓값·최솟값
// ═══════════════════════════════════════
'2017a5': {
  kind:'기입형',
  title:R`삼각형 영역에서 $f=4x-2xy+y^2$의 최댓값과 최솟값의 합`,
  idea: R`$\nabla f=0$ → $(2,2)$는 빗변 위(내부 임계점 없음). 경계: $y=0$: $4x\in[0,16]$, $x=0$: $y^2\in[0,16]$, 빗변: $3(x-2)^2+4\in[4,16]$. 최대 $16$, 최소 $0$ → 합 $16$.`,
  flow:[
    {k:'thm',  t:'닫힌 유계 영역 + 연속 → 최대·최소 존재', d:''},
    {k:'calc', t:'f_x = 4 − 2y = 0, f_y = −2x + 2y = 0 → (2,2) (빗변 위)', d:'내부 임계점 없음'},
    {k:'calc', t:'y = 0: 4x, x = 0: y², 빗변: 3(x−2)² + 4', d:''},
    {k:'goal', t:'최대 16, 최소 0 → 합 16', d:''}
  ],
  concepts:[C.extbd],
  methods:[
    {name:'임계점 + 경계 세 변', steps:[
      {t:'임계점', b:R`$f_x=4-2y$, $f_y=2y-2x$이므로 임계점은 $(2,2)$이다. 그런데 $2+2=4$이므로 이 점은 경계 위에 있고, 내부에는 임계점이 없다. $D$는 콤팩트이므로 최대·최소는 경계에서 나타난다.`},
      {t:'경계', b:R`경계의 세 변을 조사한다. $y=0$이면 $f=4x\in[0,16]$이고, $x=0$이면 $f=y^2\in[0,16]$이며, $x+y=4$이면 $f=3x^2-12x+16=3(x-2)^2+4\in[4,16]$이다.`},
      {t:'결론', b:R`따라서 최댓값은 $16$ ($(4,0)$, $(0,4)$에서), 최솟값은 $0$ ($(0,0)$에서)이고, 합은 $16$이다.`}
    ]},
    {name:'완전제곱으로 바로', steps:[
      {t:'변형', b:R`$f=(y-x)^2+x(4-x)$로 변형하면 $D$에서 $0\le x\le4$이므로 $f\ge0$이고, $(0,0)$에서 $f=0$이다. 따라서 최솟값은 $0$이다.`,
       why:R`$-2xy+y^2$를 보면 $(y-x)^2$을 만들고 싶어지죠. 남는 $4x-x^2=x(4-x)$는 $D$에서 항상 $0$ 이상이라 최솟값이 한눈에 보여요.`},
      {t:'최대', b:R`최댓값은 경계에서의 값을 비교하여 꼭짓점 $(4,0)$, $(0,4)$에서 $16$이다.`}
    ]}
  ],
  answer:R`$16$ (최댓값 $16$, 최솟값 $0$)`,
  check:[R`꼭짓점 $(0,0),(4,0),(0,4)$ 값 $0,16,16$.`],
  traps:[R`빗변 위 임계점의 값 $4$를 최솟값으로 착각하는 실수.`]
},

// ═══════════════════════════════════════
// 2012 (구 객관식)
// ═══════════════════════════════════════
'2012a23': {
  isNew:true, year:2012, type:'1차', cat:'mint', pts:2, kind:'객관식',
  title:R`[1차 23번] $f(t)=\int_0^{\sqrt t}\int_y^{\sqrt t}\frac{dx\,dy}{2+\sin(x^2)}$일 때 $f'\left(\frac\pi2\right)$`,
  problem:R`(2012학년도 1차 23번) 양의 실수 $t$에 대하여 함수 $f$를
$$f(t)=\int_0^{\sqrt t}\int_y^{\sqrt t}\frac1{2+\sin(x^2)}\,dx\,dy$$로 정의할 때, $f'\left(\dfrac\pi2\right)$의 값은?
① $\frac16$　② $\frac15$　③ $\frac14$　④ $\frac13$　⑤ $\frac12$`,
  idea: R`순서 바꾸기: $0\le y\le x\le\sqrt t$ → $f(t)=\int_0^{\sqrt t}\frac{x}{2+\sin x^2}dx$. $f'(t)=\frac{\sqrt t}{2+\sin t}\cdot\frac1{2\sqrt t}=\frac1{2(2+\sin t)}$ → $\frac16$. 답 ①.`,
  flow:[
    {k:'calc', t:'영역: 0 ≤ y ≤ x ≤ √t', d:''},
    {k:'thm',  t:'순서 바꾸기: f(t) = ∫₀^√t x/(2 + sin x²) dx', d:'푸비니'},
    {k:'calc', t:"f′(t) = √t/(2 + sin t) · 1/(2√t) = 1/(2(2 + sin t))", d:'미적분 기본정리 + 연쇄법칙'},
    {k:'goal', t:'f′(π/2) = 1/6 → ①', d:''}
  ],
  concepts:[C.fubini],
  methods:[
    {name:'순서 바꾸기 + 미적분 기본정리', steps:[
      {t:'순서 변경', b:R`적분 영역 $0\le y\le x\le\sqrt t$에서 적분 순서를 바꾸면 $f(t)=\int_0^{\sqrt t}\int_0^x\frac{dy\,dx}{2+\sin x^2}=\int_0^{\sqrt t}\frac{x}{2+\sin x^2}dx$이다.`,
       why:R`$\frac1{2+\sin x^2}$는 $x$로 적분할 수 없어요. 순서를 바꾸면 $y$ 적분이 $x$를 곱해 주고, 바깥 적분은 미분만 하면 되니 계산할 필요가 없어져요.`},
      {t:'미분', b:R`미적분학의 기본정리와 연쇄법칙에 의하여 $f'(t)=\frac{\sqrt t}{2+\sin t}\cdot\frac1{2\sqrt t}=\frac1{2(2+\sin t)}$이다. 따라서 $f'(\frac\pi2)=\frac1{2\cdot3}=\frac16$이고, 답은 ①이다.`}
    ]}
  ],
  answer:R`① $\dfrac16$`,
  check:[R`$\sin(\sqrt t)^2=\sin t$, $\sin\frac\pi2=1$.`],
  traps:[R`연쇄법칙의 $\frac1{2\sqrt t}$를 빠뜨리면 $\frac{\sqrt t}{3}$으로 틀려요.`]
}

};
})();
