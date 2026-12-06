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
}

};
})();
