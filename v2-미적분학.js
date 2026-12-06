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
    ex:R`$\iint_Dy\,dA=2\cdot\frac{81}2=81$.`}
};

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
      {t:R`$A$`, b:R`$x=r\cos\theta$, $y=r\sin\theta$, $0\le\theta\le\frac\pi2$: $A=\int_0^{\pi/2}\int_0^\infty\frac{r}{(1+r^2)^2}dr\,d\theta=\frac\pi2\left[-\frac1{2(1+r^2)}\right]_0^\infty=\frac\pi4$.`,
       why:R`피적분함수가 $x^2+y^2$에만 의존하고 영역이 1사분면 전체라 극좌표가 정확히 맞아요. $r$이 붙어서 $u=1+r^2$ 치환이 바로 돼요.`},
      {t:R`$B$`, b:R`$e^{-x^2-y^2}=e^{-x^2}e^{-y^2}$ → $B=\left(\int_{-\infty}^\infty e^{-x^2}dx\right)\left(\int_0^\infty ye^{-y^2}dy\right)=\sqrt\pi\cdot\frac12$.`}
    ]},
    {name:R`$B$도 극좌표로 (검산)`, steps:[
      {t:'상반평면', b:R`$y\ge0$ 상반평면: $\int_0^\pi\int_0^\infty r\sin\theta\,e^{-r^2}r\,dr\,d\theta=2\cdot\frac{\sqrt\pi}4=\frac{\sqrt\pi}2$ ✓ ($\int_0^\infty r^2e^{-r^2}dr=\frac{\sqrt\pi}4$)`}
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
$$D(t)=\{(x,y)\mid x\ge0,\ y\ge0,$$ $$x^2+y^2\le1,\ x+y\ge t\}\quad(0\le t\le1)$$
과 함수 $f(x,y)=\sqrt{|8x^2+8y^2-1|}$에 대하여 $g(t)=\displaystyle\iint_{D(t)}f(x,y)\,dx\,dy$라 하자. $g(0)$과 $g'\!\left(\frac12\right)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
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
      {t:R`$g(0)$`, b:R`$D(0)$은 사분원: $g(0)=\int_0^{\pi/2}\int_0^1\sqrt{|8r^2-1|}\,r\,dr\,d\theta$. $u=8r^2-1$, $r\,dr=\frac{du}{16}$: $\frac\pi2\cdot\frac1{16}\left(\int_{-1}^0\sqrt{-u}\,du+\int_0^7\sqrt u\,du\right)=\frac\pi{32}\cdot\frac23(1+7\sqrt7)=\frac{\pi(1+7\sqrt7)}{48}$.`},
      {t:R`$g(t)$ 표현`, b:R`$0\le t\le1$이면 선분 $x+y=\tau$ ($0\le x\le\tau\le t$)는 사분원 안에 있어요. $\tau=x+y$, $x$로 변수변환(야코비안 1)하면 잘려 나간 삼각형 부분은 $\int_0^t\left(\int_0^\tau f(x,\tau-x)\,dx\right)d\tau$. 따라서 $g(t)=g(0)-\int_0^t\left(\int_0^\tau f(x,\tau-x)\,dx\right)d\tau$, 미적분 기본정리로 $g'(t)=-\int_0^tf(x,t-x)\,dx$.`,
       why:R`$g(t)$ 전체를 구하려 하면 복잡해요. 묻는 건 $g'$이니 "얼마나 빨리 잘려 나가는가"만 보면 돼요. $\tau=x+y$, $x$로 바꾸면 야코비안이 1이라 깔끔해요.`},
      {t:R`$g'(\frac12)$`, b:R`$y=\frac12-x$: $8\left(x^2+\left(\frac12-x\right)^2\right)-1=16x^2-8x+1=(4x-1)^2$ → $f=|4x-1|$. $\int_0^{1/2}|4x-1|dx=\frac18+\frac18=\frac14$ → $g'\left(\frac12\right)=-\frac14$.`}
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
$$g(t)=\frac1\pi\iint_D(x^2+y^2+1)^t\,dx\,dy$$
라 할 때, $g(-2)$와 $\displaystyle\lim_{t\to0}g(t)^{\frac1t}$의 값을 순서대로 쓰시오. (단, $D=\{(x,y)\in\mathbb R^2:x^2+y^2\le1\}$이다.) [2점]`,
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
      {t:R`$g$`, b:R`$g(t)=\frac1\pi\int_0^{2\pi}\int_0^1(r^2+1)^tr\,dr\,d\theta=\int_0^1(r^2+1)^t2r\,dr=\int_1^2u^tdu$.`},
      {t:R`$g(-2)$`, b:R`$\int_1^2u^{-2}du=1-\frac12=\frac12$.`},
      {t:'극한', b:R`$g(0)=1$ → $\ln g(t)^{1/t}=\frac{\ln g(t)-\ln g(0)}{t}\to\frac{g'(0)}{g(0)}=\int_1^2\ln u\,du=[u\ln u-u]_1^2=2\ln2-1$. 극한 $e^{2\ln2-1}=\frac4e$.`,
       why:R`$g(t)^{1/t}$은 $1^\infty$ 꼴이라 로그를 취하면 미분계수의 정의가 나와요. 적분 안에서 $t$로 미분하면 $u^t\ln u\to\ln u$.`}
    ]},
    {name:'닫힌 꼴로 (검산)', steps:[
      {t:'식', b:R`$g(t)=\frac{2^{t+1}-1}{t+1}$. $\ln g\approx t(2\ln2-1)$ (테일러) → $\frac4e$ ✓`}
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
$$D_n=\{(x,y)\in\mathbb R^2\mid(x-y)^2+x^2\le n\}$$
일 때, 다음 극한값을 구하시오.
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
      {t:'변환', b:R`$u=x-y$, $v=x$ → $\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&-1\\1&0\end{vmatrix}=1$ → $dx\,dy=du\,dv$. 영역·피적분함수 모두 $u^2+v^2$로.`,
       why:R`영역과 피적분함수가 같은 식 $(x-y)^2+x^2$를 쓰고 있어요. 그 덩어리를 $u^2+v^2$로 만들면 둘 다 원 대칭이 돼요.`},
      {t:'고리', b:R`$\lfloor u^2+v^2\rfloor=k$인 고리 $\{k\le r^2<k+1\}$의 넓이 $=\pi(k+1)-\pi k=\pi$. 적분 $=\sum_{k=0}^{n-1}\pi e^{-k}$.`},
      {t:'극한', b:R`$\pi\cdot\frac{1}{1-e^{-1}}=\frac{\pi e}{e-1}$.`}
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
      {t:'영역', b:R`첫째: $\frac1{\sqrt2}\le y\le1$, 단위원 바깥 $\sim$ 직선 $x=y$. 둘째: $1\le y\le\sqrt2$, $0\le x\le y$. 셋째: $\sqrt2\le y\le2$, $0\le x\le\sqrt{4-y^2}$. 합치면 $x\ge0$, $x\le y$, $1\le x^2+y^2\le4$ → 극좌표 $1\le r\le2$, $\frac\pi4\le\theta\le\frac\pi2$.`,
       why:R`세 적분이 나란히 주어지면 "한 영역을 쪼갠 것"이라는 신호예요. $f$가 $\frac{x^2}{r^3}$로 극좌표에 딱 맞으니 영역도 극좌표로 복원하면 한 번에 계산돼요.`},
      {t:R`$f$ 부분`, b:R`$f\,dA=\frac{r^2\cos^2\theta}{r^3}r\,dr\,d\theta=\cos^2\theta\,dr\,d\theta$ → $\int_{\pi/4}^{\pi/2}\cos^2\theta\,d\theta\cdot1=\left[\frac\theta2+\frac{\sin2\theta}4\right]_{\pi/4}^{\pi/2}=\frac\pi8-\frac14$.`},
      {t:'바닥함수 부분', b:R`첫 조각에서 $x\ge\sqrt{1-y^2}$ → $x+y\ge\sqrt{1-y^2}+y\ge1$, $x+y\le2y\le2$ (등호는 한 점) → $\lfloor x+y\rfloor=1$. 넓이 $=\int_{1/\sqrt2}^1(y-\sqrt{1-y^2})dy=\frac14-\left(\frac\pi8-\frac14\right)=\frac12-\frac\pi8$.`},
      {t:'답', b:R`$\left(\frac\pi8-\frac14\right)-\left(\frac12-\frac\pi8\right)=\frac\pi4-\frac34=\frac{\pi-3}4$.`}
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
$$D=\{(x,y)\in\mathbb R^2\mid0\le x\le1,\ 0\le y\le x^2\}$$
일 때, 중적분 $\displaystyle\iint_D3\cos(x^3)\,dA$의 값을 구하시오. [2점]`,
  idea: R`$y$ 먼저: $\int_0^{x^2}dy=x^2$ → $\int_0^13x^2\cos(x^3)dx=[\sin x^3]_0^1=\sin1$.`,
  flow:[
    {k:'calc', t:'∫₀^(x²) 3cos(x³) dy = 3x² cos(x³)', d:'y와 무관'},
    {k:'calc', t:'u = x³: ∫₀¹ cos u du', d:''},
    {k:'goal', t:'sin 1', d:''}
  ],
  concepts:[C.fubini],
  methods:[
    {name:R`$y$ 먼저 적분`, steps:[
      {t:'계산', b:R`$\int_0^1\int_0^{x^2}3\cos(x^3)\,dy\,dx=\int_0^13x^2\cos(x^3)\,dx=[\sin(x^3)]_0^1=\sin1$.`,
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
$$D=\{(x,y)\in\mathbb R^2\mid0\le x\le2,\ 0\le y\le9\}$$
일 때, 함수 $f:D\to\mathbb R$를 다음과 같이 정의하자.
$$f(x,y)=\begin{cases}y, & y\ge\sin\sqrt x\\\sin\sqrt x, & y<\sin\sqrt x\end{cases}$$
두 반복적분의 합
$$\int_0^2\!\int_0^9f(x,y)\,dy\,dx+\int_0^2\!\int_0^{\sin\sqrt x}\big(y-\sin\sqrt x\big)dy\,dx$$
의 값을 구하시오. [2점]`,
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
      {t:'정리', b:R`둘째 적분 영역 $\{0\le y<\sin\sqrt x\}$는 $D$ 안 ($0\le\sin\sqrt x\le1<9$). 그 영역에서 $f+(y-\sin\sqrt x)=\sin\sqrt x+y-\sin\sqrt x=y$, 나머지에서 $f=y$. 따라서 합 $=\int_0^2\int_0^9y\,dy\,dx=2\cdot\frac{81}2=81$.`,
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
      {t:'영역', b:R`$0\le y\le1$, $\sqrt y\le x\le1$ ⇔ $0\le x\le1$, $0\le y\le x^2$.`},
      {t:'계산', b:R`$\int_0^1\sin(x^7)\left(\int_0^{x^2}7y^2dy\right)dx=\int_0^1\frac73x^6\sin(x^7)dx=\frac13[-\cos u]_0^1=\frac{1-\cos1}3$.`,
       why:R`$\sin(x^7)$은 부정적분이 없으니 순서를 바꾸라는 신호예요. 바꾸면 $y$ 적분에서 $x^6$이 나와 $u=x^7$ 치환이 딱 맞아요.`}
    ]}
  ],
  answer:R`$\dfrac{1-\cos1}{3}$`,
  check:[R`$\frac73\cdot\frac17=\frac13$.`, R`영역 그림: 포물선 $y=x^2$ 아래, $0\le x\le1$.`],
  traps:[R`순서를 바꿀 때 범위를 $\sqrt y$ 그대로 두면 틀려요.`]
}

};
})();
