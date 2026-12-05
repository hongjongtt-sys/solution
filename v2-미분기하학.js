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
}

};
})();
