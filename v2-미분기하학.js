// 새 해설(v2) — 미분기하학
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  frenet:{name:'프레네 공식 (단위속력곡선)',
    easy:R`단위속력곡선에서 $T,N,B$는 서로 수직인 단위벡터 세 개예요. 이걸 미분하면 $T'=\kappa N$, $N'=-\kappa T+\tau B$, $B'=-\tau N$. 조건식이 나오면 "양변 미분 → 프레네 공식 대입 → 내적이 0인 항 지우기"가 기본 동작이에요.`,
    formal:R`$\begin{pmatrix}T\\N\\B\end{pmatrix}'=\begin{pmatrix}0&\kappa&0\\-\kappa&0&\tau\\0&-\tau&0\end{pmatrix}\begin{pmatrix}T\\N\\B\end{pmatrix}$, $T\cdot N=N\cdot B=B\cdot T=0$, $T\times N=B$.`,
    ex:R`$\alpha\cdot T=0$ 미분: $1+\kappa(\alpha\cdot N)=0$.`},
  kformula:{name:'일반 매개변수의 곡률·비틀림률 공식',
    easy:R`속력이 1이 아닌 곡선은 $\kappa=\frac{|r'\times r''|}{|r'|^3}$, $\tau=\frac{(r'\times r'')\cdot r'''}{|r'\times r''|^2}$로 바로 계산해요. 재매개화할 필요가 없어요.`,
    formal:R`$\kappa=\dfrac{|r'\times r''|}{|r'|^3}$, $\tau=\dfrac{\det(r',r'',r''')}{|r'\times r''|^2}$.`,
    ex:R`$r'=(1,\frac{\sqrt2}2,-\frac{\sqrt2}2)$, $r''=(0,\frac12,\frac12)$: $\kappa=\frac1{2\sqrt2}$.`},
  sphcurve:{name:R`구면 위 곡선: $\alpha\cdot N=-\frac1\kappa$`,
    easy:R`$|\alpha|$가 일정하면 $\alpha\cdot T=0$이고, 한 번 더 미분하면 $\alpha\cdot N=-\frac1\kappa$가 나와요. 반지름 $R$ 구면이면 $\kappa\ge\frac1R$이고, $\tau=0$이면 구면 위 평면곡선 = 원이에요.`,
    formal:R`$\alpha\cdot\alpha=R^2$ ⇒ $\alpha\cdot T=0$ ⇒ $\alpha\cdot N=-\frac1\kappa$. 원점에서 거리 $d$인 평면과 구의 교선은 반지름 $\sqrt{R^2-d^2}$인 원.`,
    ex:R`단위구, 평면 거리 $\frac12$ → 반지름 $\frac{\sqrt3}2$, $\kappa=\frac2{\sqrt3}$.`},
};

window.V2['미분기하학'] = {

// ═══════════════════════════════════════
// 곡률·비틀림률 (프레네 공식)
// ═══════════════════════════════════════
'2026a4': {
  kind:'기입형',
  title:R`$\alpha\cdot\alpha'=0$, $\alpha\cdot N=-2s^2$, $\alpha(1)\cdot B(1)=12$ → $\kappa(1)$, $|\tau(1)|$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 단위속력곡선(unit speed curve) $\alpha:(0,2)\to\mathbb R^3$이 모든 $s\in(0,2)$에 대하여
$$\alpha(s)\cdot\alpha'(s)=0,\qquad\alpha(s)\cdot N(s)=-2s^2$$
을 만족시킨다. $\alpha(1)\cdot B(1)=12$일 때, 곡선 $\alpha(s)$의 $s=1$에서의 곡률(curvature) $\kappa(1)$과 비틀림률(열률, 꼬임률, torsion)의 절댓값 $|\tau(1)|$을 순서대로 구하시오. (단, $N(s)$는 점 $\alpha(s)$에서의 법선벡터(normal vector)이고, $B(s)$는 점 $\alpha(s)$에서의 종법선벡터(binormal vector)이다.) [2점]`,
  idea: R`$\alpha\cdot T=0$ 미분 → $1+\kappa(\alpha\cdot N)=0$ → $\kappa=\frac1{2s^2}$, $\kappa(1)=\frac12$. $\alpha\cdot N=-2s^2$ 미분 → $\tau(\alpha\cdot B)=-4s$ → $12\tau(1)=-4$ → $|\tau(1)|=\frac13$.`,
  flow:[
    {k:'calc', t:'(α·T)′ = 1 + κ(α·N) = 0', d:'T′ = κN'},
    {k:'calc', t:'α·N = −1/κ = −2s² → κ = 1/(2s²)', d:'κ(1) = 1/2'},
    {k:'calc', t:'(α·N)′ = T·N + α·(−κT + τB) = τ(α·B)', d:'α·T = 0'},
    {k:'calc', t:'τ(α·B) = −4s → 12τ(1) = −4', d:''},
    {k:'goal', t:'κ(1) = 1/2, |τ(1)| = 1/3', d:''}
  ],
  concepts:[C.frenet, C.sphcurve],
  methods:[
    {name:'조건식 미분 + 프레네', steps:[
      {t:R`$\kappa$`, b:R`$\alpha\cdot T=0$을 미분: $T\cdot T+\alpha\cdot\kappa N=1+\kappa(\alpha\cdot N)=0$ → $\alpha\cdot N=-\frac1\kappa$. 조건과 비교 $\kappa=\frac1{2s^2}$, $\kappa(1)=\frac12$.`,
       why:R`$\alpha\cdot\alpha'=0$은 $|\alpha|$가 일정(구면 위 곡선)이라는 뜻이에요. 구면 곡선의 표준 관계 $\alpha\cdot N=-\frac1\kappa$를 끌어내려면 한 번 더 미분하면 돼요.`},
      {t:R`$\tau$`, b:R`$\alpha\cdot N=-2s^2$ 미분: $T\cdot N+\alpha\cdot(-\kappa T+\tau B)=\tau(\alpha\cdot B)=-4s$. $s=1$: $12\tau(1)=-4$ → $\tau(1)=-\frac13$, $|\tau(1)|=\frac13$.`,
       why:R`$B$와의 내적값이 주어졌다는 건 $\tau$가 $B$ 성분에서 나온다는 신호예요. $N'$에만 $\tau B$가 있으니 $\alpha\cdot N$을 미분해야 해요.`}
    ]}
  ],
  answer:R`$\kappa(1)=\dfrac12$, $|\tau(1)|=\dfrac13$`,
  check:[R`$T\cdot N=0$, $\alpha\cdot T=0$이 미분식에서 지워지는지 확인.`, R`답 순서: 곡률 → 비틀림률 절댓값.`],
  traps:[R`$N'=-\kappa T+\tau B$의 부호를 틀려도 절댓값이라 답은 같지만, 서술형에선 감점이에요.`]
},

// ═══════════════════════════════════════
'2024a4': {
  kind:'기입형',
  title:R`$C:y=e^{ax}, yz=b$와 $yz$평면 교점의 접선이 $(2\sqrt2,3,-1)$을 지날 때 $a^2+b^2$, 곡률`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡선 $C$를
$$C=\{(x,y,z)\in\mathbb R^3\mid y=e^{ax},\ yz=b\}\ (\text{단, }a,b\text{는 상수})$$
라 하자. 곡선 $C$와 $yz$-평면의 교점 P에서 곡선 $C$의 접선(tangent line)이 점 $(2\sqrt2,3,-1)$을 지날 때, $a^2+b^2$의 값과 점 P에서의 곡률(curvature)을 순서대로 구하시오. [2점]`,
  idea: R`$r(x)=(x,e^{ax},be^{-ax})$, $P=r(0)=(0,1,b)$, $r'(0)=(1,a,-ab)$. $(2\sqrt2,2,-1-b)\parallel r'(0)$ → $a=\frac{1}{\sqrt2}$, $b=1$ → $a^2+b^2=\frac32$. $\kappa=\frac{|r'\times r''|}{|r'|^3}=\frac1{2\sqrt2}=\frac{\sqrt2}4$.`,
  flow:[
    {k:'calc', t:'r(x) = (x, e^(ax), b e^(−ax)), P = (0, 1, b)', d:''},
    {k:'calc', t:'(2√2, 2, −1 − b) = 2√2·(1, a, −ab)', d:'접선 조건'},
    {k:'calc', t:'a = 1/√2, b = 1 → a² + b² = 3/2', d:''},
    {k:'thm',  t:'κ = |r′ × r″| / |r′|³', d:''},
    {k:'goal', t:'|r′×r″| = 1, |r′| = √2 → κ = √2/4', d:''}
  ],
  concepts:[C.kformula],
  methods:[
    {name:R`$x$로 매개화`, steps:[
      {t:'접선 조건', b:R`$Q-P=(2\sqrt2,2,-1-b)=\lambda(1,a,-ab)$ → $\lambda=2\sqrt2$, $a=\frac1{\sqrt2}$, $-1-b=-2\sqrt2ab=-2b$ → $b=1$. $a^2+b^2=\frac32$.`,
       why:R`"접선이 점을 지난다" = "그 점 − 접점"이 접벡터와 평행. 성분 비로 미지수를 하나씩 풀어요.`},
      {t:'곡률', b:R`$r'(0)=\left(1,\frac{\sqrt2}2,-\frac{\sqrt2}2\right)$, $r''(0)=(0,a^2,a^2b)=\left(0,\frac12,\frac12\right)$. $r'\times r''=\left(\frac{\sqrt2}2,-\frac12,\frac12\right)$, 크기 1. $|r'|=\sqrt2$ → $\kappa=\frac1{2\sqrt2}=\frac{\sqrt2}4$.`}
    ]}
  ],
  answer:R`$a^2+b^2=\dfrac32$, 곡률 $\dfrac{\sqrt2}4$`,
  check:[R`$r'\times r''$: $\left(\frac{\sqrt2}2\cdot\frac12+\frac{\sqrt2}2\cdot\frac12,\ -\frac12,\ \frac12\right)$.`, R`$|r'|^3=(\sqrt2)^3=2\sqrt2$.`],
  traps:[R`$|r'|\ne1$인데 $\kappa=|r''|$를 쓰면 틀려요(단위속력일 때만).`]
},

// ═══════════════════════════════════════
'2022a9': {
  kind:'서술형',
  title:R`$\beta=\int(\tau_\alpha T+\kappa_\alpha B)$가 정칙곡선임을 보이고 $\tau_\alpha(1)\kappa_\beta(1)$`,
  problem:R`단위속력곡선(unit speed curve) $\alpha:\mathbb R\to\mathbb R^3$에 대하여 점 $\alpha(t)$에서의 곡률(curvature)과 비틀림률(열률, 꼬임률, torsion)을 각각 $\kappa_\alpha(t)$, $\tau_\alpha(t)$라 할 때, $\kappa_\alpha(t)\ne0$ $(t\in\mathbb R)$이고 함수 $f:\mathbb R\to\mathbb R$는
$$\tau_\alpha(t)=f(t)\kappa_\alpha(t),\quad f(1)=\sqrt3,\quad f'(1)=-2$$
를 만족시킨다. 점 $\alpha(t)$에서 곡선 $\alpha$의 단위접벡터장(unit tangent vector field) $T(t)$와 단위종법벡터장(unit binormal vector field) $B(t)$에 대하여 곡선 $\beta:\mathbb R\to\mathbb R^3$을
$$\beta(t)=\int_0^t\{\tau_\alpha(s)T(s)+\kappa_\alpha(s)B(s)\}ds$$
로 정의하고, 이 곡선 위의 점 $\beta(t)$에서의 곡률을 $\kappa_\beta(t)$라 하자. 이때, 곡선 $\beta$가 정칙곡선(정규곡선, regular curve)임을 보이고, $\tau_\alpha(1)\kappa_\beta(1)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$|\beta'|=\sqrt{\tau^2+\kappa^2}\ge|\kappa|>0$ → 정칙. $\beta''=\tau'T+\kappa'B$ ($N$항 상쇄), $|\beta'\times\beta''|=|\kappa\tau'-\tau\kappa'|=\kappa^2|f'|$. $\kappa_\beta=\frac{|f'|}{\kappa(1+f^2)^{3/2}}$ → $\tau(1)\kappa_\beta(1)=\frac{f|f'|}{(1+f^2)^{3/2}}=\frac{2\sqrt3}{8}=\frac{\sqrt3}4$.`,
  flow:[
    {k:'calc', t:'β′ = τT + κB, |β′| = √(τ² + κ²) > 0', d:'정칙'},
    {k:'calc', t:'β″ = τ′T + τκN + κ′B − κτN = τ′T + κ′B', d:'N 상쇄'},
    {k:'calc', t:'|β′ × β″| = |κτ′ − τκ′| = κ²|f′|', d:'τ = fκ'},
    {k:'calc', t:'κ_β = κ²|f′| / (κ³(1 + f²)^(3/2))', d:''},
    {k:'goal', t:'τ(1)κ_β(1) = f(1)|f′(1)| / (1 + f(1)²)^(3/2) = √3/4', d:''}
  ],
  concepts:[C.frenet, C.kformula],
  methods:[
    {name:'일반 곡률 공식', steps:[
      {t:'정칙성', b:R`미적분 기본정리로 $\beta'=\tau_\alpha T+\kappa_\alpha B$. $T\perp B$ → $|\beta'|^2=\tau_\alpha^2+\kappa_\alpha^2\ge\kappa_\alpha^2>0$. 따라서 $\beta'\ne0$, 정칙곡선. $\blacksquare$`},
      {t:R`$\beta''$`, b:R`$\beta''=\tau'T+\tau\kappa N+\kappa'B+\kappa(-\tau N)=\tau'T+\kappa'B$.`,
       why:R`$T'$과 $B'$이 모두 $N$ 방향이라 계수가 정확히 상쇄돼요. 이 상쇄 덕분에 $\beta''$이 $T,B$ 평면에 머물러 외적이 간단해져요.`},
      {t:R`$\kappa_\beta$`, b:R`$\beta'\times\beta''=(\tau T+\kappa B)\times(\tau'T+\kappa'B)=(\tau\kappa'-\kappa\tau')(T\times B)$, $T\times B=-N$. $\tau=f\kappa$ → $\kappa\tau'-\tau\kappa'=\kappa(f'\kappa+f\kappa')-f\kappa\kappa'=f'\kappa^2$. $\kappa_\beta=\frac{|f'|\kappa^2}{\kappa^3(1+f^2)^{3/2}}=\frac{|f'|}{\kappa(1+f^2)^{3/2}}$.`},
      {t:'값', b:R`$\tau_\alpha(1)\kappa_\beta(1)=f(1)\kappa\cdot\frac{|f'(1)|}{\kappa(1+f(1)^2)^{3/2}}=\frac{\sqrt3\cdot2}{4^{3/2}}=\frac{2\sqrt3}8=\frac{\sqrt3}4$.`,
       why:R`$\kappa_\alpha(1)$의 값은 주어지지 않았어요. 곱 $\tau_\alpha\kappa_\beta$를 물은 이유가 $\kappa_\alpha$가 약분되게 하려는 것이에요.`}
    ]}
  ],
  answer:R`$|\beta'|\ge|\kappa_\alpha|>0$이므로 정칙곡선, $\tau_\alpha(1)\kappa_\beta(1)=\dfrac{\sqrt3}4$`,
  half:[R`**$\beta'=\tau T+\kappa B$, $|\beta'|=\sqrt{\tau^2+\kappa^2}>0$ → 정칙**.`, R`**$\beta''=\tau'T+\kappa'B$, $|\beta'\times\beta''|=\kappa^2|f'|$ → $\frac{\sqrt3}4$**.`],
  traps:[R`$\beta$는 단위속력이 아니에요. $\kappa_\beta=|\beta''|$로 쓰면 틀려요.`, R`$(1+3)^{3/2}=8$.`]
},

// ═══════════════════════════════════════
'2021a4': {
  kind:'기입형',
  title:R`단위구 위 단위속력곡선, $B\cdot n=\frac12$ → 비틀림률 $a(s)$, 곡률 $b(s)$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 구
$$M=\{(x,y,z)\in\mathbb R^3\mid x^2+y^2+z^2=1\}$$
위에 단위속력곡선(arc-length parametrized curve) $\gamma:[0,1]\to M$이 있다. 각 $s\in[0,1]$에 대하여 점 $\gamma(s)$에서의 $\gamma$의 종법선벡터(binormal vector)를 $B(s)$, 점 $\gamma(s)$에서의 $M$의 법선벡터(normal vector)를 $n(s)$라 하자. 모든 $s\in[0,1]$에 대하여 $B(s)\cdot n(s)=\frac12$을 만족할 때, $\gamma(s)$의 비틀림률(열률, 꼬임률, torsion) $a(s)$와 곡률(curvature) $b(s)$를 구하시오. [2점]`,
  idea: R`$n=\pm\gamma$. $(B\cdot\gamma)'=-\tau(N\cdot\gamma)=\frac\tau\kappa=0$ → $\tau=0$. 평면곡선 + 구면 → 원; 평면 $B\cdot x=\pm\frac12$ (원점 거리 $\frac12$) → 반지름 $\frac{\sqrt3}2$ → $\kappa=\frac2{\sqrt3}$.`,
  flow:[
    {k:'calc', t:'단위구: n = ±γ, γ·N = −1/κ', d:''},
    {k:'calc', t:'(B·γ)′ = −τN·γ + B·T = τ/κ = 0', d:'B·γ 상수'},
    {k:'calc', t:'τ = 0 → B 상수, γ는 평면 B·x = 1/2 위', d:''},
    {k:'calc', t:'구 ∩ 평면(거리 1/2) = 반지름 √3/2인 원', d:''},
    {k:'goal', t:'a(s) = 0, b(s) = 2/√3 = 2√3/3', d:''}
  ],
  concepts:[C.sphcurve, C.frenet],
  methods:[
    {name:'미분 → 평면 원', steps:[
      {t:R`$\tau=0$`, b:R`$n=\gamma$ (부호는 결과에 무관). $B\cdot\gamma=\frac12$ 미분: $-\tau N\cdot\gamma+B\cdot T=-\tau\left(-\frac1\kappa\right)=\frac\tau\kappa=0$ → $\tau=0$.`,
       why:R`구면의 법선은 위치벡터 자체예요. 그래서 "$B\cdot n$ 일정"은 "$B\cdot\gamma$ 일정"이고, 미분하면 $\tau$만 남아요.`},
      {t:'곡률', b:R`$\tau=0$ → $B$ 상수, $B\cdot\gamma=\frac12$ → $\gamma$는 원점에서 거리 $\frac12$인 평면 위. 단위구와의 교선은 반지름 $\sqrt{1-\frac14}=\frac{\sqrt3}2$인 원 → $\kappa=\frac2{\sqrt3}=\frac{2\sqrt3}3$.`}
    ]},
    {name:'공식 검산', steps:[
      {t:R`$\gamma\cdot N$`, b:R`원의 $N$은 원의 중심 $\frac12B$를 향함: $\gamma\cdot N=-\frac{\sqrt3}2$ → $\kappa=\frac{2}{\sqrt3}$ ✓`}
    ]}
  ],
  answer:R`$a(s)=0$, $b(s)=\dfrac{2\sqrt3}{3}$`,
  check:[R`$n=-\gamma$로 잡아도 $\tau=0$, 평면 거리 $\frac12$로 같은 답.`, R`답 순서: 비틀림률 $a$ → 곡률 $b$.`],
  traps:[R`곡률을 대원의 곡률 1로 쓰면 틀려요. 평면이 원점에서 $\frac12$ 떨어져 있어 작은 원이에요.`]
},
// ═══════════════════════════════════════
'2020a3': {
  kind:'기입형',
  title:R`$\gamma=(2t-\cos t,\ t+\sin t,\ 2t+1)$, 접벡터 $\parallel(6,2,4)$인 $t_0$와 비틀림률`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡선
$$\gamma(t)=(2t-\cos t,\ t+\sin t,\ 2t+1)\quad(0<t<2\pi)$$
위의 점 $\gamma(t_0)$에서의 접벡터(tangent vector)가 벡터 $(6,2,4)$와 평행하다. $t_0$의 값과 $t=t_0$일 때 곡선 $\gamma$의 비틀림률(열률, 꼬임률, torsion)을 각각 구하시오. [2점]`,
  idea: R`$\gamma'=(2+\sin t,1+\cos t,2)=k(3,1,2)$ → $k=1$, $\sin t=1$, $\cos t=0$ → $t_0=\frac\pi2$. $\gamma'=(3,1,2)$, $\gamma''=(0,-1,0)$, $\gamma'''=(-1,0,0)$. $\gamma'\times\gamma''=(2,0,-3)$ → $\tau=\frac{-2}{13}$.`,
  flow:[
    {k:'calc', t:'γ′ = (2 + sin t, 1 + cos t, 2) = k(3, 1, 2)', d:'z성분 → k = 1'},
    {k:'calc', t:'sin t = 1, cos t = 0 → t₀ = π/2', d:''},
    {k:'calc', t:'γ′ = (3,1,2), γ″ = (0,−1,0), γ‴ = (−1,0,0)', d:''},
    {k:'thm',  t:'τ = (γ′×γ″)·γ‴ / |γ′×γ″|²', d:''},
    {k:'goal', t:'(2,0,−3)·(−1,0,0)/13 = −2/13', d:''}
  ],
  concepts:[C.kformula],
  methods:[
    {name:'일반 공식', steps:[
      {t:R`$t_0$`, b:R`$(6,2,4)=2(3,1,2)$. $z$성분이 2로 고정 → $\gamma'=(3,1,2)$ → $\sin t=1$, $\cos t=0$ → $t_0=\frac\pi2$.`,
       why:R`$z$성분이 상수(2)라서 비례상수가 바로 정해져요. 평행 조건은 가장 단순한 성분부터 비교하세요.`},
      {t:R`$\tau$`, b:R`$\gamma''=(\cos t,-\sin t,0)\to(0,-1,0)$, $\gamma'''=(-\sin t,-\cos t,0)\to(-1,0,0)$. $\gamma'\times\gamma''=(1\cdot0-2\cdot(-1),\ 2\cdot0-3\cdot0,\ 3\cdot(-1)-0)=(2,0,-3)$. $\tau=\frac{-2}{4+9}=-\frac2{13}$.`}
    ]}
  ],
  answer:R`$t_0=\dfrac\pi2$, $\tau=-\dfrac2{13}$`,
  check:[R`외적 성분 순서 $(y_1z_2-z_1y_2,\ z_1x_2-x_1z_2,\ x_1y_2-y_1x_2)$.`, R`분모는 $|\gamma'\times\gamma''|^2$ (제곱, 루트 없음).`],
  traps:[R`비틀림률 분모를 $|\gamma'|^3$으로 쓰는 실수(그건 곡률 공식).`]
},

// ═══════════════════════════════════════
'2019a6': {
  kind:'기입형',
  title:R`$C:y=x^3-ax+a,\ z=x-1$의 비틀림률과 $(1,1,0)$에서 곡률 3이 되는 $a$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡선 $C$가
$$C=\{(x,y,z)\in\mathbb R^3\mid y=x^3-ax+a,\ z=x-1\}$$
일 때, 이 곡선의 비틀림률(열률, 꼬임률, torsion) $\tau$를 구하시오. 또한 점 $(1,1,0)$에서 곡선 $C$의 곡률(curvature)이 3이 되도록 하는 $a$의 값을 구하시오. (단, $a$는 상수이다.) [2점]`,
  idea: R`$C$는 평면 $z=x-1$ 위 → $\tau=0$. $r=(t,t^3-at+a,t-1)$, $t=1$: $r'=(1,3-a,1)$, $r''=(0,6,0)$, $|r'\times r''|=6\sqrt2$. $\kappa=\frac{6\sqrt2}{(2+(3-a)^2)^{3/2}}=3$ → $a=3$.`,
  flow:[
    {k:'thm',  t:'평면 z − x = −1 위의 곡선 → τ = 0', d:''},
    {k:'calc', t:'r = (t, t³ − at + a, t − 1), t = 1', d:''},
    {k:'calc', t:'r′ × r″ = (−6, 0, 6), |·| = 6√2', d:''},
    {k:'calc', t:'κ = 6√2 / (2 + (3 − a)²)^(3/2) = 3', d:''},
    {k:'goal', t:'(3 − a)² = 0 → a = 3', d:''}
  ],
  concepts:[C.kformula],
  methods:[
    {name:'평면곡선 + 곡률 공식', steps:[
      {t:R`$\tau$`, b:R`$z=x-1$은 평면이고 $C$가 그 위에 있음 → 평면곡선 → $\tau=0$.`,
       why:R`비틀림률은 "평면에서 벗어나는 정도"예요. 곡선이 평면 안에 있으면 계산 없이 0이에요. (확인: $r'''=(0,6,0)\perp r'\times r''$.)`},
      {t:'곡률', b:R`$r'(1)=(1,3-a,1)$, $r''(1)=(0,6,0)$, $r'\times r''=(-6,0,6)$. $\kappa=\frac{6\sqrt2}{(2+(3-a)^2)^{3/2}}=3$ → $(2+(3-a)^2)^{3/2}=2\sqrt2=2^{3/2}$ → $(3-a)^2=0$ → $a=3$.`}
    ]}
  ],
  answer:R`$\tau=0$, $a=3$`,
  check:[R`$(1,1,0)$은 모든 $a$에서 $C$ 위에 있음($y=1-a+a=1$).`, R`$2^{3/2}=2\sqrt2$.`],
  traps:[R`곡률 최댓값이 3이라는 점: $(3-a)^2\ge0$이라 $\kappa\le3$, 등호일 때만.`]
},

// ═══════════════════════════════════════
'2018a6': {
  kind:'기입형',
  title:R`$\beta=\int_2^t(\alpha+s^2N)ds$, $\alpha'(2)\perp\beta''(2)$일 때 $\kappa(2)$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 $\alpha(2)=(0,0,0)$인 단위속력곡선(unit speed curve) $\alpha:\mathbb R\to\mathbb R^3$에 대하여 곡선 $\beta:\mathbb R\to\mathbb R^3$을
$$\beta(t)=\int_2^t\left(\alpha(s)+s^2\boldsymbol N(s)\right)ds$$
라 하자. 두 벡터 $\alpha'(2)$, $\beta''(2)$가 서로 수직일 때, $t=2$에서 $\alpha$의 곡률(curvature) $\kappa$의 값을 구하시오. (단, $\boldsymbol N(s)$는 곡선 $\alpha$의 주법벡터장(principal normal vector field)이다.) [2점]`,
  idea: R`$\beta'=\alpha+t^2N$, $\beta''=T+2tN+t^2(-\kappa T+\tau B)$. $T\cdot\beta''(2)=1-4\kappa(2)=0$ → $\kappa=\frac14$.`,
  flow:[
    {k:'calc', t:'β′ = α + t²N', d:'미적분 기본정리'},
    {k:'calc', t:'β″ = T + 2tN + t²(−κT + τB)', d:'프레네'},
    {k:'calc', t:'T·β″(2) = 1 − 4κ(2)', d:'T ⊥ N, B'},
    {k:'goal', t:'= 0 → κ = 1/4', d:''}
  ],
  concepts:[C.frenet],
  methods:[
    {name:R`$T$ 성분만 보기`, steps:[
      {t:R`$\beta''$`, b:R`$\beta''=\alpha'+2tN+t^2N'=(1-t^2\kappa)T+2tN+t^2\tau B$.`},
      {t:'수직', b:R`$\alpha'(2)=T(2)$와 내적하면 $T$ 성분만 남음: $1-4\kappa(2)=0$ → $\kappa=\frac14$.`,
       why:R`$T$와 수직이라는 조건은 "$T$ 성분이 0"과 같은 말이에요. 프레네 틀은 정규직교라 다른 성분은 볼 필요가 없어요.`}
    ]}
  ],
  answer:R`$\kappa=\dfrac14$`,
  check:[R`$\alpha(2)=0$ 조건은 $\beta''$의 $T$ 성분에 영향 없음 ($\alpha'$만 나타남).`, R`$N'$에서 $-\kappa T$를 빠뜨리지 않기.`],
  traps:[R`$N'=\tau B$만 쓰면 $1=0$이 되어 막혀요. $N'=-\kappa T+\tau B$.`]
},

// ═══════════════════════════════════════
'2016a6': {
  kind:'기입형',
  title:R`$\kappa=\sqrt{s^4+4s^2+3}$, $\alpha=\gamma+\gamma'$의 $0\le t\le1$ 길이`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 단위속력곡선(unit speed curve) $\gamma:\mathbb R\to\mathbb R^3$의 점 $\gamma(s)$에서의 곡률(curvature) $\kappa(s)$는 $\kappa(s)=\sqrt{s^4+4s^2+3}$이다. 곡선 $\alpha:\mathbb R\to\mathbb R^3$을
$$\alpha(t)=\gamma(t)+\gamma'(t)$$
로 정의할 때, $t=0$에서 $t=1$까지 곡선 $\alpha$의 길이를 구하시오. [2점]`,
  idea: R`$\alpha'=T+\kappa N$, $|\alpha'|=\sqrt{1+\kappa^2}=t^2+2$. 길이 $\int_0^1(t^2+2)dt=\frac73$.`,
  flow:[
    {k:'calc', t:'α′ = T + κN', d:'γ″ = κN'},
    {k:'calc', t:'|α′|² = 1 + κ² = (t² + 2)²', d:'T ⊥ N'},
    {k:'goal', t:'∫₀¹ (t² + 2) dt = 7/3', d:''}
  ],
  concepts:[C.frenet],
  methods:[
    {name:'속력 → 길이', steps:[
      {t:'속력', b:R`$\alpha'=\gamma'+\gamma''=T+\kappa N$, $|\alpha'|^2=1+\kappa^2=t^4+4t^2+4=(t^2+2)^2$.`,
       why:R`$\kappa$가 근호 안 4차식으로 주어진 이유예요. $1+\kappa^2$가 완전제곱이 되도록 설계돼 있어요.`},
      {t:'길이', b:R`$\int_0^1(t^2+2)dt=\frac13+2=\frac73$.`}
    ]}
  ],
  answer:R`$\dfrac73$`,
  check:[R`$T\perp N$, 둘 다 단위벡터 → 피타고라스.`, R`$t^2+2>0$이라 절댓값 처리 불필요.`],
  traps:[R`$|\alpha'|=1+\kappa$로 더하면 틀려요(수직 성분은 제곱합의 루트).`]
},

// ═══════════════════════════════════════
'2014a11': {
  kind:'기입형',
  title:R`[기입형 11번] $\kappa=1$, $\tau$ 상수, $\beta=\int_0^sN$의 $\kappa_\beta+\tau_\beta$`,
  problem:R`(2014학년도 전공A 기입형 11번) 3차원 유클리드 공간 $\mathbb R^3$에서 비틀림률(열률, 꼬임률, torsion)과 곡률(curvature)이 각각 상수 $\tau$, 1인 단위속력 곡선 $\alpha$에 대하여, 곡선 $\beta$를 다음과 같이 정의하자.
$$\beta(s)=\int_0^s\boldsymbol N(t)\,dt$$
여기서 $\boldsymbol N(t)$는 곡선 $\alpha$의 주법벡터장(단위주법벡터장, principal normal vector field, unit principal normal vector field)이다. 곡선 $\beta$의 곡률과 비틀림률을 각각 $\kappa_\beta(>0)$, $\tau_\beta$라 할 때, $\kappa_\beta+\tau_\beta$의 값을 구하시오. [2점]`,
  idea: R`$\beta'=N$ (단위속력), $\beta''=-T+\tau B$ → $\kappa_\beta=\sqrt{1+\tau^2}$. $\beta'''=-(1+\tau^2)N\parallel\beta'$ → $\det(\beta',\beta'',\beta''')=0$ → $\tau_\beta=0$. 합 $\sqrt{1+\tau^2}$.`,
  flow:[
    {k:'calc', t:'β′ = N (|β′| = 1)', d:''},
    {k:'calc', t:'β″ = −T + τB → κ_β = √(1 + τ²)', d:''},
    {k:'calc', t:'β‴ = −κN − τ²N = −(1 + τ²)N', d:'κ = 1'},
    {k:'thm',  t:'β‴ ∥ β′ → det = 0 → τ_β = 0', d:''},
    {k:'goal', t:'κ_β + τ_β = √(1 + τ²)', d:''}
  ],
  concepts:[C.frenet, C.kformula],
  methods:[
    {name:'단위속력 곡선 β', steps:[
      {t:R`$\kappa_\beta$`, b:R`$\beta'=N$이므로 단위속력. $\beta''=N'=-T+\tau B$, $\kappa_\beta=|\beta''|=\sqrt{1+\tau^2}$.`},
      {t:R`$\tau_\beta$`, b:R`$\beta'''=-T'+\tau B'=-N-\tau^2N=-(1+\tau^2)N$. $\beta'$과 평행 → $(\beta'\times\beta'')\cdot\beta'''=0$ → $\tau_\beta=0$.`,
       why:R`$\beta'''$이 $\beta'$ 방향이면 세 벡터가 한 평면에 있어 행렬식이 0이에요. 기하적으로 $N(s)$가 고정된 평면 안에서 일정 속도로 도는 원이라 $\beta$도 평면 원이에요.`},
      {t:'답', b:R`$\kappa_\beta+\tau_\beta=\sqrt{1+\tau^2}$.`}
    ]}
  ],
  answer:R`$\sqrt{1+\tau^2}$`,
  check:[R`$\kappa=1$을 $N'=-\kappa T+\tau B$에 대입.`, R`$\tau$가 상수라 $\beta'''$에 $\tau'$ 항이 없음.`],
  traps:[R`$\tau_\beta=\tau$로 착각하기 쉬워요. 계산하면 0이에요.`]
}

};
})();
