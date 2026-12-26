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
  planek:{name:'평면곡선의 부호 있는 곡률과 접촉원',
    easy:R`평면곡선 $(x(t),y(t))$의 곡률은 $\kappa=\frac{x'y''-y'x''}{(x'^2+y'^2)^{3/2}}$ (부호는 휘는 방향). 접촉원은 반지름 $\frac1{|\kappa|}$, 중심은 곡선이 휘는 쪽 법선 방향으로 그만큼 간 점이에요.`,
    formal:R`중심 $C=\alpha+\dfrac{x'^2+y'^2}{x'y''-y'x''}(-y',x')$, 반지름 $\rho=\dfrac1{|\kappa|}$.`,
    ex:R`$\alpha'=(2,-2)$, $\alpha''=(-2,-4)$: $x'y''-y'x''=-12$.`},
  polark:{name:'극곡선의 길이와 전곡률',
    easy:R`$r=r(\theta)$면 $ds=\sqrt{r^2+r'^2}\,d\theta$, $\kappa\,ds=\frac{r^2+2r'^2-rr''}{r^2+r'^2}d\theta$. 전곡률 $\int\kappa\,ds$는 접선이 도는 총 각도예요. 매끄러운 단순닫힌곡선이면 $2\pi$인데, 첨점이 있으면 달라져요.`,
    formal:R`$L=\int\sqrt{r^2+r'^2}\,d\theta$, $\int\kappa\,ds=\int\frac{r^2+2r'^2-rr''}{r^2+r'^2}d\theta$. 회전($\theta\to\theta-c$)에 불변.`,
    ex:R`$r=1-\cos\theta$: $L=8$, 전곡률 $3\pi$.`},
  congr:{name:'곡선론의 기본정리 (합동 판정)',
    easy:R`두 공간곡선이 합동(회전·평행이동·반사로 겹침)이면 같은 매개변수에서 속력, 곡률, 비틀림률(반사면 부호만)이 같아요. 역으로 셋이 같으면 합동이에요.`,
    formal:R`단위속력곡선 $\alpha,\beta$가 $\kappa_\alpha=\kappa_\beta>0$, $\tau_\alpha=\tau_\beta$ ⇒ 강체운동 $F$로 $\beta=F\circ\alpha$. (반사 허용 시 $\tau_\beta=\pm\tau_\alpha$.)`,
    ex:R`$\alpha=(2t,t^2,0)$, $\beta=(t,\sqrt3t,t^2)$: 속력·곡률 일치, $\tau=0$.`},
  fundform:{name:'제1·제2 기본형식과 $K$, $H$',
    easy:R`$\mathbf x_u,\mathbf x_v$의 내적으로 $E,F,G$, 2계 도함수와 단위법선 $\mathbf n$의 내적으로 $e,f,g$를 구해요. 그러면 $K=\frac{eg-f^2}{EG-F^2}$, $H=\frac{eG-2fF+gE}{2(EG-F^2)}$.`,
    formal:R`$E=\mathbf x_u\cdot\mathbf x_u$, $F=\mathbf x_u\cdot\mathbf x_v$, $G=\mathbf x_v\cdot\mathbf x_v$; $\mathbf n=\frac{\mathbf x_u\times\mathbf x_v}{|\mathbf x_u\times\mathbf x_v|}$, $e=\mathbf x_{uu}\cdot\mathbf n$, $f=\mathbf x_{uv}\cdot\mathbf n$, $g=\mathbf x_{vv}\cdot\mathbf n$. $K=k_1k_2$, $H=\frac{k_1+k_2}2$.`,
    ex:R`$E=9,F=0,G=18$, $e=\sqrt2,f=-\frac1{\sqrt2},g=0$ → $H=\frac{\sqrt2}{18}$.`},
  monge:{name:R`그래프 곡면 $z=f(x,y)$의 곡률·접평면`,
    easy:R`그래프 곡면은 공식이 간단해요: 법선 $(f_x,f_y,-1)$, $K=\frac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}$. 평면과 접한다 = 점 공유 + 법선 평행.`,
    formal:R`$K=\dfrac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}$, $H=\dfrac{(1+f_y^2)f_{xx}-2f_xf_yf_{xy}+(1+f_x^2)f_{yy}}{2(1+f_x^2+f_y^2)^{3/2}}$.`,
    ex:R`$z=\frac14(x^4+y^4)$, $(1,1)$: $K=\frac9{9}=1$.`},
  eulerf:{name:'오일러 공식 (법곡률과 주곡률)',
    easy:R`주방향에서 $\theta$만큼 돈 방향의 법곡률은 $\kappa_n=k_1\cos^2\theta+k_2\sin^2\theta$. 그래서 법곡률의 평균은 평균곡률 $H$, 최대·최소는 두 주곡률이에요.`,
    formal:R`$\kappa_n(\theta)=k_1\cos^2\theta+k_2\sin^2\theta$, $\frac1\pi\int_0^\pi\kappa_n\,d\theta=\frac{k_1+k_2}2=H$. $k_1,k_2$는 $x^2-2Hx+K=0$의 두 근.`,
    ex:R`$k_1+k_2=\frac{11}4$, $k_1k_2=\frac32$ → $2,\frac34$.`},
  revsurf:{name:'회전면: 자오선·위선 방향이 주방향',
    easy:R`회전면에서는 자오선(단면 곡선) 방향과 위선(회전 원) 방향이 바로 주방향이에요($F=f=0$). 자오선 방향 주곡률은 단면 곡선의 곡률, 위선 방향은 "법선이 회전축에 닿기까지 거리"의 역수예요.`,
    formal:R`축 둘레로 $r\mapsto h(r)$을 돌린 곡면: $k_{\text{자오}}=\dfrac{h''}{(1+h'^2)^{3/2}}$, $k_{\text{위선}}=\dfrac{h'}{r\sqrt{1+h'^2}}$ (법선 방향에 따라 부호). $K=k_{\text{자오}}k_{\text{위선}}$.`,
    ex:R`$x=\frac{r^4}4$: $k_{\text{자오}}=\frac{3r^2}{(1+r^6)^{3/2}}$, $k_{\text{위선}}=\frac{r^2}{\sqrt{1+r^6}}$.`},
  minimal:{name:'현수면과 극소곡면 ($H=0$)',
    easy:R`현수선 $y=c\cosh\frac xc$를 돌린 현수면은 어디서나 평균곡률 $H=0$인 극소곡면이에요. 그래서 두 주곡률이 $\pm k$로 부호만 반대이고 $K=-k^2<0$.`,
    formal:R`$X=(cu,\ c\cosh u\cos v,\ c\cosh u\sin v)$: $K=-\dfrac1{c^2\cosh^4u}$, $H=0$.`,
    ex:R`$c=2$, $u=0$: $K=-\frac14$.`},
  gaussbonnet:{name:'가우스–보네 정리',
    easy:R`곡면 위 영역에서 "가우스곡률 총합 + 경계의 측지곡률 총합 + 꼭짓점의 외각 합 $=2\pi\chi$"예요. 원판 모양이면 $\chi=1$, 닫힌 곡면이면 구 $\chi=2$, 토러스 $\chi=0$.`,
    formal:R`$\iint_RK\,dA+\int_{\partial R}\kappa_g\,ds+\sum\theta_i=2\pi\chi(R)$. 닫힌 곡면: $\iint_MK\,dA=2\pi\chi(M)$. 측지선의 $\kappa_g=0$.`,
    ex:R`포물면 반원판: $\pi\left(1-\frac1{\sqrt2}\right)+\int\kappa_g+\frac\pi2+\frac\pi2=2\pi$.`},
  gaussimg:{name:R`$\iint K\,dA$ = 가우스 사상의 (부호 있는) 넓이`,
    easy:R`단위법선을 단위구 위의 점으로 옮기는 게 가우스 사상이에요. $\iint K\,dA$는 그 상의 넓이(방향 고려)예요. 회전면이면 구 위의 띠 넓이 공식 "높이 × 각도"로 바로 계산돼요.`,
    formal:R`$K\,dA=dA_{S^2}$ (방향 포함). 단위구에서 $a\le n_x\le b$, 경도 폭 $\Delta\phi$인 띠의 넓이 $=(b-a)\Delta\phi$ (아르키메데스).`,
    ex:R`포물면 $u\le1$: 법선의 $z$성분 $\frac1{\sqrt{1+u^2}}\in\left[\frac1{\sqrt2},1\right]$ → 넓이 $2\pi\left(1-\frac1{\sqrt2}\right)$.`},
  revK:{name:'회전면의 가우스곡률 적분',
    easy:R`$z$축 둘레로 반지름 $r(z)$를 돌린 회전면은 $K\,dA=-\frac{r''}{(1+r'^2)^{3/2}}dz\,d\theta=d\!\left(-\frac{r'}{\sqrt{1+r'^2}}\right)d\theta$. 그래서 적분은 양 끝의 $r'$값만으로 끝나요.`,
    formal:R`$K=-\dfrac{r''}{r(1+r'^2)^2}$, $dA=r\sqrt{1+r'^2}\,dz\,d\theta$ ⇒ $\iint K\,dA=2\pi\left[-\dfrac{r'}{\sqrt{1+r'^2}}\right]_{z_1}^{z_2}$.`,
    ex:R`$r=z^4-2z^2+5$, $r'(\pm1)=0$ → 0.`},
  tube:{name:'관(tube) 곡면의 곡률',
    easy:R`곡선 $\gamma$ 둘레에 반지름 $\rho$인 원을 붙인 관에서 $K\,dA=-\kappa\cos\varphi\,ds\,d\varphi$ ($\varphi$는 주법선 $N$에서 잰 각). 곡선의 안쪽($N$ 쪽) 절반은 $K<0$, 바깥 절반은 $K>0$.`,
    formal:R`$X=\gamma+\rho(\cos\varphi N+\sin\varphi B)$, $\tau=0$: $dA=\rho(1-\rho\kappa\cos\varphi)ds\,d\varphi$, $K=-\dfrac{\kappa\cos\varphi}{\rho(1-\rho\kappa\cos\varphi)}$ ($\rho\kappa<1$).`,
    ex:R`닫힌 볼록 평면곡선: $\oint\kappa\,ds=2\pi$ → 안쪽 절반 $-4\pi$, 바깥 $+4\pi$.`},
  meusnier:{name:'측지곡률·법곡률 분해 (뫼니에)',
    easy:R`곡면 위 곡선의 곡률 벡터 $\kappa N$을 곡면의 법선 성분(법곡률 $\kappa_n$)과 접평면 성분(측지곡률 $\kappa_g$)으로 나눠요. 그래서 $\kappa^2=\kappa_n^2+\kappa_g^2$. $\kappa_n$은 방향만으로 정해지고(제2기본형식), $\kappa_n=\kappa\cos\phi$ ($\phi$: $N$과 곡면 법선의 각).`,
    formal:R`$\kappa N=\kappa_n\mathbf n+\kappa_g(\mathbf n\times T)$, $\kappa_n=\frac{\mathrm{II}(T)}{\mathrm I(T)}$, $\kappa_g=\kappa\sin\phi$. 구(반지름 $R$): 모든 방향 $|\kappa_n|=\frac1R$.`,
    ex:R`구 위 곡선 $\kappa=\frac{\sqrt5}2$, $R=2$ → $\kappa_g=\sqrt{\frac54-\frac14}=1$.`},
  geodesic:{name:'측지선과 전개(펼치기)',
    easy:R`측지선은 $\kappa_g=0$인 곡선 — 곡면 위의 "직선"이에요. 그래서 곡률 전부가 법곡률: $\kappa=|\kappa_n|$. 원뿔·원기둥처럼 펼칠 수 있는 곡면에서는 펼친 평면 위의 직선이 측지선이에요.`,
    formal:R`$\kappa_g=0$ ⇒ $\kappa=|\kappa_n|=|k_1\cos^2\theta+k_2\sin^2\theta|$. 원뿔(반꼭지각 $\alpha$)은 각 $2\pi\sin\alpha$인 부채꼴로 전개.`,
    ex:R`모선 4, 밑면 반지름 1 → 중심각 $\frac\pi2$인 부채꼴.`},
  parallelkg:{name:'회전면 위선(평행원)의 측지곡률',
    easy:R`반지름 $f(x_0)$인 위선은 곡률 $\frac1f$인 원이에요. 그중 곡면 법선 쪽이 $\frac1{f\sqrt{1+f'^2}}$, 나머지가 측지곡률 $\frac{|f'|}{f\sqrt{1+f'^2}}$. 그래서 위선이 측지선 ⇔ $f'(x_0)=0$.`,
    formal:R`$\kappa_g=\dfrac{|f'(x_0)|}{f(x_0)\sqrt{1+f'(x_0)^2}}$, $K=-\dfrac{f''}{f(1+f'^2)^2}$.`,
    ex:R`$f'(1)=2$, $f(1)=c$: $\kappa_g=\frac{2}{c\sqrt5}$.`},
  egregium:{name:'가우스의 놀라운 정리 (등장사상과 곡률)',
    easy:R`곡면을 늘이거나 찢지 않고 구부리기만 하는(등장사상) 변환은 가우스곡률 $K$를 보존해요. 평균곡률 $H$는 보존되지 않아요 — 종이(평면, $H=0$)를 말아 원기둥($H\ne0$)을 만들 수 있으니까요.`,
    formal:R`국소 등장사상 $f:S_1\to S_2$ ⇒ $K_2(f(p))=K_1(p)$. $K$는 제1기본형식만으로 결정 (Theorema Egregium). $H$, 주곡률은 제2기본형식에 의존.`,
    ex:R`평면 → 원기둥: $K=0$ 보존, $H$: $0\to\frac1{2r}$.`}
};

window.V2C = window.V2C || {}; window.V2C['미분기하학'] = C;
window.V2['미분기하학'] = {

// ═══════════════════════════════════════
// 곡률·비틀림률 (프레네 공식)
// ═══════════════════════════════════════
'2026a4': {
  kind:'기입형',
  title:R`$\alpha\cdot\alpha'=0$, $\alpha\cdot N=-2s^2$, $\alpha(1)\cdot B(1)=12$ → $\kappa(1)$, $|\tau(1)|$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 단위속력곡선(unit speed curve) $\alpha:(0,2)\to\mathbb R^3$이 모든 $s\in(0,2)$에 대하여
$$\alpha(s)\cdot\alpha'(s)=0,\qquad\alpha(s)\cdot N(s)=-2s^2$$을 만족시킨다. $\alpha(1)\cdot B(1)=12$일 때, 곡선 $\alpha(s)$의 $s=1$에서의 곡률(curvature) $\kappa(1)$과 비틀림률(열률, 꼬임률, torsion)의 절댓값 $|\tau(1)|$을 순서대로 구하시오. (단, $N(s)$는 점 $\alpha(s)$에서의 법선벡터(normal vector)이고, $B(s)$는 점 $\alpha(s)$에서의 종법선벡터(binormal vector)이다.) [2점]`,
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
      {t:R`$\kappa$`, b:R`$\alpha\cdot T=0$의 양변을 $s$에 대하여 미분하면, 프레네 공식 $T'=\kappa N$에 의하여
$$T\cdot T+\alpha\cdot\kappa N=1+\kappa(\alpha\cdot N)=0$$이므로 $\alpha\cdot N=-\frac1\kappa$이다. 이를 조건 $\alpha\cdot N=-2s^2$과 비교하면 $\kappa=\frac1{2s^2}$이고, $\kappa(1)=\frac12$이다.`,
       why:R`$\alpha\cdot\alpha'=0$은 $|\alpha|$가 일정(구면 위 곡선)이라는 뜻이에요. 구면 곡선의 표준 관계 $\alpha\cdot N=-\frac1\kappa$를 끌어내려면 한 번 더 미분하면 돼요.`},
      {t:R`$\tau$`, b:R`$\alpha\cdot N=-2s^2$의 양변을 미분하면 $N'=-\kappa T+\tau B$이므로
$$T\cdot N+\alpha\cdot(-\kappa T+\tau B)=\tau(\alpha\cdot B)=-4s$$이다($T\cdot N=0$, $\alpha\cdot T=0$). $s=1$을 대입하면 $12\tau(1)=-4$이므로 $\tau(1)=-\frac13$이고 $|\tau(1)|=\frac13$이다.`,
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
$$C=\{(x,y,z)\in\mathbb R^3\mid y=e^{ax},\ yz=b\}\ (\text{단, }a,b\text{는 상수})$$라 하자. 곡선 $C$와 $yz$-평면의 교점 P에서 곡선 $C$의 접선(tangent line)이 점 $(2\sqrt2,3,-1)$을 지날 때, $a^2+b^2$의 값과 점 P에서의 곡률(curvature)을 순서대로 구하시오. [2점]`,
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
      {t:'접선 조건', b:R`곡선을 $r(x)=(x,e^{ax},be^{-ax})$로 매개화하면 $yz$-평면과의 교점은 $P=r(0)=(0,1,b)$이고 $r'(0)=(1,a,-ab)$이다. 접선이 점 $Q=(2\sqrt2,3,-1)$을 지나므로 $Q-P=(2\sqrt2,2,-1-b)=\lambda(1,a,-ab)$이다. 따라서 $\lambda=2\sqrt2$, $a=\frac1{\sqrt2}$이고, $-1-b=-2\sqrt2ab=-2b$에서 $b=1$이다. 그러므로 $a^2+b^2=\frac32$이다.`,
       why:R`"접선이 점을 지난다" = "그 점 − 접점"이 접벡터와 평행. 성분 비로 미지수를 하나씩 풀어요.`},
      {t:'곡률', b:R`$r'(0)=\left(1,\frac{\sqrt2}2,-\frac{\sqrt2}2\right)$, $r''(0)=(0,a^2,a^2b)=\left(0,\frac12,\frac12\right)$이므로 $r'\times r''=\left(\frac{\sqrt2}2,-\frac12,\frac12\right)$이고 그 크기는 1이다. $|r'(0)|=\sqrt2$이므로
$$\kappa=\frac{|r'\times r''|}{|r'|^3}=\frac1{2\sqrt2}=\frac{\sqrt2}4$$이다.`}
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
$$\tau_\alpha(t)=f(t)\kappa_\alpha(t),\quad f(1)=\sqrt3,\quad f'(1)=-2$$를 만족시킨다. 점 $\alpha(t)$에서 곡선 $\alpha$의 단위접벡터장(unit tangent vector field) $T(t)$와 단위종법벡터장(unit binormal vector field) $B(t)$에 대하여 곡선 $\beta:\mathbb R\to\mathbb R^3$을
$$\beta(t)=\int_0^t\{\tau_\alpha(s)T(s)+\kappa_\alpha(s)B(s)\}ds$$로 정의하고, 이 곡선 위의 점 $\beta(t)$에서의 곡률을 $\kappa_\beta(t)$라 하자. 이때, 곡선 $\beta$가 정칙곡선(정규곡선, regular curve)임을 보이고, $\tau_\alpha(1)\kappa_\beta(1)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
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
      {t:'정칙성', b:R`미적분학의 기본정리에 의하여 $\beta'=\tau_\alpha T+\kappa_\alpha B$이다. $T\perp B$이므로 $|\beta'|^2=\tau_\alpha^2+\kappa_\alpha^2\ge\kappa_\alpha^2>0$이고, 따라서 $\beta'\ne0$이다. 그러므로 $\beta$는 정칙곡선이다. $\blacksquare$`},
      {t:R`$\beta''$`, b:R`프레네 공식 $T'=\kappa N$, $B'=-\tau N$을 이용하여 다시 미분하면
$$\beta''=\tau'T+\tau\kappa N+\kappa'B+\kappa(-\tau N)=\tau'T+\kappa'B$$이다.`,
       why:R`$T'$과 $B'$이 모두 $N$ 방향이라 계수가 정확히 상쇄돼요. 이 상쇄 덕분에 $\beta''$이 $T,B$ 평면에 머물러 외적이 간단해져요.`},
      {t:R`$\kappa_\beta$`, b:R`$T\times B=-N$이므로 $\beta'\times\beta''=(\tau T+\kappa B)\times(\tau'T+\kappa'B)=(\tau\kappa'-\kappa\tau')(T\times B)$이다. $\tau=f\kappa$이면 $\kappa\tau'-\tau\kappa'=\kappa(f'\kappa+f\kappa')-f\kappa\kappa'=f'\kappa^2$이고 $|\beta'|=\kappa\sqrt{1+f^2}$이므로
$$\kappa_\beta=\frac{|\beta'\times\beta''|}{|\beta'|^3}=\frac{|f'|\kappa^2}{\kappa^3(1+f^2)^{3/2}}=\frac{|f'|}{\kappa(1+f^2)^{3/2}}$$이다.`},
      {t:'값', b:R`따라서
$$\tau_\alpha(1)\kappa_\beta(1)=f(1)\kappa\cdot\frac{|f'(1)|}{\kappa(1+f(1)^2)^{3/2}}=\frac{\sqrt3\cdot2}{4^{3/2}}=\frac{\sqrt3}4$$이다.`,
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
$$M=\{(x,y,z)\in\mathbb R^3\mid x^2+y^2+z^2=1\}$$위에 단위속력곡선(arc-length parametrized curve) $\gamma:[0,1]\to M$이 있다. 각 $s\in[0,1]$에 대하여 점 $\gamma(s)$에서의 $\gamma$의 종법선벡터(binormal vector)를 $B(s)$, 점 $\gamma(s)$에서의 $M$의 법선벡터(normal vector)를 $n(s)$라 하자. 모든 $s\in[0,1]$에 대하여 $B(s)\cdot n(s)=\frac12$을 만족할 때, $\gamma(s)$의 비틀림률(열률, 꼬임률, torsion) $a(s)$와 곡률(curvature) $b(s)$를 구하시오. [2점]`,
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
      {t:R`$\tau=0$`, b:R`단위구의 법선은 $n=\gamma$이다(부호는 결과에 영향을 주지 않는다). $\gamma\cdot\gamma=1$을 두 번 미분하면 $\gamma\cdot N=-\frac1\kappa$이다. $B\cdot\gamma=\frac12$를 미분하면 $B'=-\tau N$이므로
$$-\tau N\cdot\gamma+B\cdot T=-\tau\left(-\frac1\kappa\right)=\frac\tau\kappa=0$$이고, 따라서 $\tau=0$이다.`,
       why:R`구면의 법선은 위치벡터 자체예요. 그래서 "$B\cdot n$ 일정"은 "$B\cdot\gamma$ 일정"이고, 미분하면 $\tau$만 남아요.`},
      {t:'곡률', b:R`$\tau=0$이므로 $B$는 상수벡터이고, $B\cdot\gamma=\frac12$에서 $\gamma$는 원점으로부터 거리가 $\frac12$인 평면 위에 있다. 이 평면과 단위구의 교선은 반지름이 $\sqrt{1-\frac14}=\frac{\sqrt3}2$인 원이므로 $\kappa=\frac2{\sqrt3}=\frac{2\sqrt3}3$이다.`}
    ]},
    {name:'공식 검산', steps:[
      {t:R`$\gamma\cdot N$`, b:R`(검산) 원의 주법선 $N$은 원의 중심 $\frac12B$를 향하므로 $\gamma\cdot N=-\frac{\sqrt3}2$이고, $\gamma\cdot N=-\frac1\kappa$에서 $\kappa=\frac{2}{\sqrt3}$이다.`}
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
$$\gamma(t)=(2t-\cos t,\ t+\sin t,\ 2t+1)\quad(0<t<2\pi)$$위의 점 $\gamma(t_0)$에서의 접벡터(tangent vector)가 벡터 $(6,2,4)$와 평행하다. $t_0$의 값과 $t=t_0$일 때 곡선 $\gamma$의 비틀림률(열률, 꼬임률, torsion)을 각각 구하시오. [2점]`,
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
      {t:R`$t_0$`, b:R`$\gamma'(t)=(2+\sin t,\ 1+\cos t,\ 2)$이고 $(6,2,4)=2(3,1,2)$이다. $z$성분이 2로 일정하므로 평행 조건은 $\gamma'(t_0)=(3,1,2)$, 즉 $\sin t_0=1$, $\cos t_0=0$이다. 따라서 $t_0=\frac\pi2$이다.`,
       why:R`$z$성분이 상수(2)라서 비례상수가 바로 정해져요. 평행 조건은 가장 단순한 성분부터 비교하세요.`},
      {t:R`$\tau$`, b:R`$t=\frac\pi2$에서 $\gamma''=(\cos t,-\sin t,0)=(0,-1,0)$, $\gamma'''=(-\sin t,-\cos t,0)=(-1,0,0)$이고 $\gamma'\times\gamma''=(2,0,-3)$이다. 따라서
$$\tau=\frac{(\gamma'\times\gamma'')\cdot\gamma'''}{|\gamma'\times\gamma''|^2}=\frac{-2}{4+9}=-\frac2{13}$$이다.`}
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
$$C=\{(x,y,z)\in\mathbb R^3\mid y=x^3-ax+a,\ z=x-1\}$$일 때, 이 곡선의 비틀림률(열률, 꼬임률, torsion) $\tau$를 구하시오. 또한 점 $(1,1,0)$에서 곡선 $C$의 곡률(curvature)이 3이 되도록 하는 $a$의 값을 구하시오. (단, $a$는 상수이다.) [2점]`,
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
      {t:R`$\tau$`, b:R`곡선 $C$는 평면 $z=x-1$ 위에 있으므로 평면곡선이고, 따라서 $\tau=0$이다.`,
       why:R`비틀림률은 "평면에서 벗어나는 정도"예요. 곡선이 평면 안에 있으면 계산 없이 0이에요. (확인: $r'''=(0,6,0)\perp r'\times r''$.)`},
      {t:'곡률', b:R`$r(x)=(x,\ x^3-ax+a,\ x-1)$로 매개화하면 점 $(1,1,0)$은 $x=1$에 대응하고, $r'(1)=(1,3-a,1)$, $r''(1)=(0,6,0)$, $r'\times r''=(-6,0,6)$이다. 따라서
$$\kappa=\frac{6\sqrt2}{(2+(3-a)^2)^{3/2}}=3$$에서 $(2+(3-a)^2)^{3/2}=2^{3/2}$이므로 $(3-a)^2=0$이고 $a=3$이다.`}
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
$$\beta(t)=\int_2^t\left(\alpha(s)+s^2\boldsymbol N(s)\right)ds$$라 하자. 두 벡터 $\alpha'(2)$, $\beta''(2)$가 서로 수직일 때, $t=2$에서 $\alpha$의 곡률(curvature) $\kappa$의 값을 구하시오. (단, $\boldsymbol N(s)$는 곡선 $\alpha$의 주법벡터장(principal normal vector field)이다.) [2점]`,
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
      {t:R`$\beta''$`, b:R`미적분학의 기본정리에 의하여 $\beta'(t)=\alpha(t)+t^2N(t)$이고, 프레네 공식 $N'=-\kappa T+\tau B$를 이용하면
$$\beta''=\alpha'+2tN+t^2N'=(1-t^2\kappa)T+2tN+t^2\tau B$$이다.`},
      {t:'수직', b:R`$\alpha'(2)=T(2)$와 $\beta''(2)$를 내적하면 $T$ 성분만 남으므로 $1-4\kappa(2)=0$이다. 따라서 $\kappa(2)=\frac14$이다.`,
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
$$\alpha(t)=\gamma(t)+\gamma'(t)$$로 정의할 때, $t=0$에서 $t=1$까지 곡선 $\alpha$의 길이를 구하시오. [2점]`,
  idea: R`$\alpha'=T+\kappa N$, $|\alpha'|=\sqrt{1+\kappa^2}=t^2+2$. 길이 $\int_0^1(t^2+2)dt=\frac73$.`,
  flow:[
    {k:'calc', t:'α′ = T + κN', d:'γ″ = κN'},
    {k:'calc', t:'|α′|² = 1 + κ² = (t² + 2)²', d:'T ⊥ N'},
    {k:'goal', t:'∫₀¹ (t² + 2) dt = 7/3', d:''}
  ],
  concepts:[C.frenet],
  methods:[
    {name:'속력 → 길이', steps:[
      {t:'속력', b:R`$\gamma$는 단위속력곡선이므로 $\alpha'=\gamma'+\gamma''=T+\kappa N$이고 $|\alpha'|^2=1+\kappa^2=t^4+4t^2+4=(t^2+2)^2$이다.`,
       why:R`$\kappa$가 근호 안 4차식으로 주어진 이유예요. $1+\kappa^2$가 완전제곱이 되도록 설계돼 있어요.`},
      {t:'길이', b:R`따라서 구하는 길이는 $\int_0^1|\alpha'(t)|dt=\int_0^1(t^2+2)dt=\frac13+2=\frac73$이다.`}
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
$$\beta(s)=\int_0^s\boldsymbol N(t)\,dt$$여기서 $\boldsymbol N(t)$는 곡선 $\alpha$의 주법벡터장(단위주법벡터장, principal normal vector field, unit principal normal vector field)이다. 곡선 $\beta$의 곡률과 비틀림률을 각각 $\kappa_\beta(>0)$, $\tau_\beta$라 할 때, $\kappa_\beta+\tau_\beta$의 값을 구하시오. [2점]`,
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
      {t:R`$\kappa_\beta$`, b:R`$\beta'=N$이므로 $\beta$는 단위속력곡선이다. 프레네 공식과 $\kappa=1$에 의하여 $\beta''=N'=-T+\tau B$이므로 $\kappa_\beta=|\beta''|=\sqrt{1+\tau^2}$이다.`},
      {t:R`$\tau_\beta$`, b:R`$\tau$가 상수이므로 $\beta'''=-T'+\tau B'=-N-\tau^2N=-(1+\tau^2)N$이다. 이는 $\beta'=N$과 평행하므로 $(\beta'\times\beta'')\cdot\beta'''=0$이고, 따라서 $\tau_\beta=0$이다.`,
       why:R`$\beta'''$이 $\beta'$ 방향이면 세 벡터가 한 평면에 있어 행렬식이 0이에요. 기하적으로 $N(s)$가 고정된 평면 안에서 일정 속도로 도는 원이라 $\beta$도 평면 원이에요.`},
      {t:'답', b:R`따라서 $\kappa_\beta+\tau_\beta=\sqrt{1+\tau^2}$이다.`}
    ]}
  ],
  answer:R`$\sqrt{1+\tau^2}$`,
  check:[R`$\kappa=1$을 $N'=-\kappa T+\tau B$에 대입.`, R`$\tau$가 상수라 $\beta'''$에 $\tau'$ 항이 없음.`],
  traps:[R`$\tau_\beta=\tau$로 착각하기 쉬워요. 계산하면 0이에요.`]
},
// ═══════════════════════════════════════
// 평면곡선 · 곡선의 합동
// ═══════════════════════════════════════
'2025b2': {
  kind:'기입형',
  title:R`극곡선 $r=1-\cos(\theta-\frac\pi3)$의 길이와 전곡률`,
  problem:R`극방정식(polar equation) $r=1-\cos\left(\theta-\frac\pi3\right)$ $(0\le\theta\le2\pi)$로 주어진 평면곡선(plane curve)의 길이와 전곡률(total curvature)의 값을 순서대로 구하시오. (단, 곡선의 방향은 시계반대방향으로 주어져 있다.) [2점]`,
  idea: R`회전이라 $r=1-\cos\varphi$로 계산. $r^2+r'^2=2-2\cos\varphi=4\sin^2\frac\varphi2$ → $L=\int_0^{2\pi}2\sin\frac\varphi2d\varphi=8$. $\kappa ds=\frac{3r}{2r}d\varphi=\frac32d\varphi$ → 전곡률 $3\pi$.`,
  flow:[
    {k:'calc', t:'φ = θ − π/3: 회전일 뿐 → r = 1 − cos φ', d:''},
    {k:'calc', t:'r² + r′² = 4 sin²(φ/2) → L = 8', d:''},
    {k:'calc', t:'r² + 2r′² − rr″ = 3(1 − cos φ)', d:''},
    {k:'calc', t:'κ ds = 3r/(2r) dφ = (3/2) dφ', d:''},
    {k:'goal', t:'길이 8, 전곡률 3π', d:''}
  ],
  concepts:[C.polark],
  methods:[
    {name:'극좌표 공식', steps:[
      {t:'길이', b:R`$\varphi=\theta-\frac\pi3$이라 하면 $r=1-\cos\varphi$, $r'=\sin\varphi$이고 $r^2+r'^2=2-2\cos\varphi=4\sin^2\frac\varphi2$이다. $0\le\varphi\le2\pi$에서 $\sin\frac\varphi2\ge0$이므로
$$L=\int_0^{2\pi}\sqrt{r^2+r'^2}\,d\varphi=\int_0^{2\pi}2\sin\frac\varphi2\,d\varphi=\left[-4\cos\frac\varphi2\right]_0^{2\pi}=8$$이다.`},
      {t:'전곡률', b:R`$r''=\cos\varphi$이므로 극좌표 곡률 공식의 분자는
$$r^2+2r'^2-rr''=(1-\cos\varphi)^2+2\sin^2\varphi-(1-\cos\varphi)\cos\varphi=3-3\cos\varphi$$이다. 따라서 $\kappa\,ds=\frac{r^2+2r'^2-rr''}{r^2+r'^2}d\varphi=\frac{3(1-\cos\varphi)}{2(1-\cos\varphi)}d\varphi=\frac32d\varphi$이고, 전곡률은 $\int_0^{2\pi}\frac32d\varphi=3\pi$이다.`,
       why:R`$\kappa$와 $ds$를 따로 구하면 첨점($r=0$)에서 분모가 0이 돼요. 곱 $\kappa\,ds$로 묶으면 $(1-\cos\varphi)$가 약분되어 깔끔해져요.`}
    ]},
    {name:'접선 회전각으로 해석', steps:[
      {t:'의미', b:R`(해석) 전곡률은 접선의 총 회전각이다. 카디오이드는 첨점에서 접선의 방향이 반대로 꺾이므로, 매끄러운 단순닫힌곡선의 $2\pi$보다 $\pi$만큼 큰 $3\pi$가 된다.`}
    ]}
  ],
  answer:R`길이 $8$, 전곡률 $3\pi$`,
  check:[R`$\sqrt{4\sin^2\frac\varphi2}=2\left|\sin\frac\varphi2\right|$, $[0,2\pi]$에서 양수.`, R`위상 $\frac\pi3$은 회전이라 길이·곡률 불변.`],
  traps:[R`단순닫힌곡선이라고 전곡률을 $2\pi$로 쓰면 틀려요. 첨점이 있어요.`]
},

// ═══════════════════════════════════════
'2023a3': {
  kind:'기입형',
  title:R`$\alpha=(2\sin t-\sin2t,\ 2\cos t-\cos2t)$의 $t=\frac\pi2$ 접촉원 중심·반지름`,
  problem:R`2차원 유클리드 평면에 곡선
$$\alpha(t)=(2\sin t-\sin2t,\ 2\cos t-\cos2t)\quad(0<t<\pi)$$가 있다. 곡선 $\alpha$의 $t=\frac\pi2$에서의 접촉원(osculating circle)의 중심(곡률중심, center of curvature)과 반지름(곡률반경, radius of curvature)을 구하시오. [2점]`,
  idea: R`$t=\frac\pi2$: $\alpha=(2,1)$, $\alpha'=(2,-2)$, $\alpha''=(-2,-4)$. $x'y''-y'x''=-12$, $|\alpha'|^2=8$. 반지름 $\frac{8^{3/2}}{12}=\frac{4\sqrt2}3$. 중심 $(2,1)+\frac8{-12}(2,2)=\left(\frac23,-\frac13\right)$.`,
  flow:[
    {k:'calc', t:'α = (2, 1), α′ = (2, −2), α″ = (−2, −4)', d:''},
    {k:'calc', t:'x′y″ − y′x″ = −8 − 4 = −12, |α′|² = 8', d:''},
    {k:'calc', t:'ρ = 8^(3/2)/12 = 4√2/3', d:''},
    {k:'calc', t:'C = α + (8/(−12))(−y′, x′) = (2,1) − (2/3)(2, 2)', d:''},
    {k:'goal', t:'중심 (2/3, −1/3), 반지름 4√2/3', d:''}
  ],
  concepts:[C.planek],
  methods:[
    {name:'곡률중심 공식', steps:[
      {t:'값', b:R`$t=\frac\pi2$에서 $\alpha=(2,1)$이고 $\alpha'=(2\cos t-2\cos2t,\ -2\sin t+2\sin2t)=(2,-2)$, $\alpha''=(-2\sin t+4\sin2t,\ -2\cos t+4\cos2t)=(-2,-4)$이다.`},
      {t:'반지름', b:R`$x'y''-y'x''=2(-4)-(-2)(-2)=-12$이므로 곡률반경은
$$\rho=\frac{(x'^2+y'^2)^{3/2}}{|x'y''-y'x''|}=\frac{16\sqrt2}{12}=\frac{4\sqrt2}3$$이다.`},
      {t:'중심', b:R`곡률중심은 $C=\alpha+\frac{x'^2+y'^2}{x'y''-y'x''}(-y',x')$이므로
$$C=(2,1)+\frac8{-12}(2,2)=\left(\frac23,-\frac13\right)$$이다. (검산: $|C-\alpha|=\frac43\sqrt2=\rho$이다.)`,
       why:R`$(-y',x')$는 접선을 반시계 90° 돌린 법선이에요. 부호 있는 곡률이 음수면 곡선이 시계방향으로 휘니, 공식이 자동으로 반대쪽(곡선이 휘는 쪽)으로 보내줘요.`}
    ]},
    {name:'단위법선으로', steps:[
      {t:R`$N$`, b:R`$T=\frac1{\sqrt2}(1,-1)$이고, $\alpha''$에서 $T$ 방향 성분을 빼면 $(-2,-4)-\frac{(-2,-4)\cdot(2,-2)}{8}(2,-2)=(-3,-3)$이므로 $N=-\frac1{\sqrt2}(1,1)$이다. 따라서 $C=\alpha+\rho N=(2,1)-\frac43(1,1)=\left(\frac23,-\frac13\right)$이다.`}
    ]}
  ],
  answer:R`중심 $\left(\dfrac23,-\dfrac13\right)$, 반지름 $\dfrac{4\sqrt2}3$`,
  check:[R`$|C-\alpha|=\rho$로 검산.`, R`$8^{3/2}=16\sqrt2$.`],
  traps:[R`법선 방향 부호를 반대로 잡으면 중심이 $\left(\frac{10}3,\frac73\right)$로 틀려요.`]
},

// ═══════════════════════════════════════
'2017a8': {
  kind:'기입형',
  title:R`평면 위 $\gamma$, $\beta=\frac12T+N$의 길이가 항상 $3t$일 때 $\kappa(1)$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$의 한 평면에 있고 곡률(curvature)이 양인 단위속력곡선(unit speed curve) $\gamma:\mathbb R\to\mathbb R^3$에 대하여, 점 $\gamma(s)$에서의 접선벡터(tangent vector)를 $\boldsymbol T(s)$, 주법선벡터(principal normal vector)를 $\boldsymbol N(s)$라 하자. 곡선 $\beta:\mathbb R\to\mathbb R^3$을 $\beta(s)=\frac12\boldsymbol T(s)+\boldsymbol N(s)$로 정의할 때, 모든 양수 $t$에 대하여 $s=0$에서 $s=t$까지 곡선 $\beta$의 길이는 $3t$이다. $s=1$일 때, 곡선 $\gamma$의 곡률을 구하시오. [2점]`,
  idea: R`평면 → $\tau=0$, $N'=-\kappa T$. $\beta'=-\kappa T+\frac\kappa2N$, $|\beta'|=\frac{\sqrt5}2\kappa=3$ → $\kappa=\frac6{\sqrt5}$.`,
  flow:[
    {k:'thm',  t:'평면곡선 → τ = 0 → N′ = −κT', d:''},
    {k:'calc', t:'β′ = (κ/2)N − κT', d:''},
    {k:'calc', t:'|β′| = (√5/2)κ', d:''},
    {k:'calc', t:'∫₀ᵗ|β′| = 3t (∀t) → |β′| ≡ 3', d:'미분'},
    {k:'goal', t:'κ = 6/√5 = 6√5/5', d:''}
  ],
  concepts:[C.frenet],
  methods:[
    {name:'속력 일정', steps:[
      {t:R`$\beta'$`, b:R`$\gamma$는 평면곡선이므로 $\tau=0$이고 프레네 공식은 $T'=\kappa N$, $N'=-\kappa T$이다. 따라서 $\beta'=\frac\kappa2N-\kappa T$이고 $|\beta'|^2=\kappa^2+\frac{\kappa^2}4=\frac54\kappa^2$이다.`},
      {t:'조건', b:R`$\int_0^t|\beta'(s)|ds=3t$의 양변을 $t$에 대하여 미분하면 $|\beta'(t)|=3$이므로 $\frac{\sqrt5}2\kappa=3$이다. 따라서 모든 $s$에서 $\kappa=\frac6{\sqrt5}=\frac{6\sqrt5}5$이다.`,
       why:R`"모든 $t$에 대해 길이가 $3t$"는 속력이 항상 3이라는 뜻이에요. 미적분 기본정리로 적분 조건을 점별 조건으로 바꿔요.`}
    ]}
  ],
  answer:R`$\dfrac{6\sqrt5}{5}$`,
  check:[R`평면이 아니면 $N'$에 $\tau B$가 붙어 답이 달라져요 — "한 평면에 있고" 조건 사용.`, R`$\kappa>0$이라 양수 근.`],
  traps:[R`$|\beta'|=\frac32\kappa$처럼 성분을 그냥 더하면 틀려요.`]
},

// ═══════════════════════════════════════
'2015a7': {
  kind:'기입형',
  title:R`[기입형 7번] $\alpha=(2t,t^2,at^3)$와 $\beta=(t,bt,t^2)$가 합동일 때 $a^2+b^2$`,
  problem:R`(2015학년도 전공A 기입형 7번) 좌표공간 $\mathbb R^3$에서 두 곡선 $\alpha(t)=(2t,\ t^2,\ at^3)$, $\beta(t)=(t,\ bt,\ t^2)$이 합동이 되도록 하는 두 상수 $a$, $b$에 대하여, $a^2+b^2$의 값을 구하시오. [2점]`,
  idea: R`합동 ⇒ 속력·곡률·비틀림률 일치. $|\alpha'|^2=4+4t^2+9a^2t^4$, $|\beta'|^2=1+b^2+4t^2$ → $a=0$, $b^2=3$. 곡률 둘 다 $\frac1{2(1+t^2)^{3/2}}$, $\tau=0$ ✓. $a^2+b^2=3$.`,
  flow:[
    {k:'thm',  t:'합동 ⇒ 속력·κ·τ 일치 (기본정리)', d:''},
    {k:'calc', t:'|α′|² = 4 + 4t² + 9a²t⁴, |β′|² = 1 + b² + 4t²', d:''},
    {k:'calc', t:'t⁴: a = 0, 상수: b² = 3', d:''},
    {k:'calc', t:'κ_α = κ_β = 1/(2(1 + t²)^(3/2)), τ = 0', d:'검산'},
    {k:'goal', t:'a² + b² = 3', d:''}
  ],
  concepts:[C.congr, C.kformula],
  methods:[
    {name:'불변량 비교', steps:[
      {t:'속력', b:R`합동인 두 곡선은 대응하는 점에서 속력이 같다. $\alpha'=(2,2t,3at^2)$, $\beta'=(1,b,2t)$이므로 $|\alpha'|^2=4+4t^2+9a^2t^4$, $|\beta'|^2=1+b^2+4t^2$이고, 이것이 항등적으로 같으려면 $9a^2=0$, $4=1+b^2$이다. 따라서 $a=0$, $b^2=3$이고 $a^2+b^2=3$이다.`,
       why:R`강체운동은 거리를 보존하니 속력이 같아야 해요. 다항식 항등이라 계수 비교로 바로 결정돼요.`},
      {t:'검산', b:R`(검산) $a=0$이면 $\alpha=(2t,t^2,0)$이고 $\kappa_\alpha=\frac{|(2,2t,0)\times(0,2,0)|}{(4+4t^2)^{3/2}}=\frac4{8(1+t^2)^{3/2}}$이다. $\beta$는 $|\beta'\times\beta''|=|(1,b,2t)\times(0,0,2)|=2\sqrt{1+b^2}=4$이므로 같은 곡률을 가진다. 두 곡선 모두 평면곡선이므로 $\tau=0$이고, 곡선론의 기본정리에 의하여 합동이다.`}
    ]}
  ],
  answer:R`$3$`,
  check:[R`$\beta$는 평면 $y=bx$ 위 → $\tau_\beta=0$ → $\alpha$도 $\tau=0$ 필요 → $a=0$과 일치.`, R`속력만 맞추고 곡률 검산을 생략하지 않기.`],
  traps:[R`대응하는 매개변수가 같다고 가정한 풀이예요(출제 의도). 기입형이라 3만 쓰면 돼요.`]
},
// ═══════════════════════════════════════
// 기본형식·가우스곡률·평균곡률 (+ 2027 B2 교선)
// ═══════════════════════════════════════
'2027b2': {
  isNew:true, year:2027, type:'전공B', cat:'curve', pts:2, kind:'기입형',
  title:R`$x^2+y^2+z^2-2xy-2yz-2zx=0$과 $x+y+z=3$의 교선의 곡률·비틀림률`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡면
$$x^2+y^2+z^2-2xy-2yz-2zx=0$$
(단, $(x,y,z)\ne(0,0,0)$)
과 평면 $x+y+z=3$의 교선을 $C$라 하자. 점 $\left(\frac32,\frac32,0\right)$에서 곡선 $C$의 곡률(curvature)과 비틀림률(열률, 꼬임률, torsion)을 구하여 순서대로 쓰시오. [2점]`,
  idea: R`평면 위에서 $x^2+y^2+z^2=9-2S$ ($S=xy+yz+zx$) → $9-4S=0$, $S=\frac94$, $x^2+y^2+z^2=\frac92$. 교선 = 구(반지름 $\frac3{\sqrt2}$) ∩ 평면(원점 거리 $\sqrt3$) = 반지름 $\sqrt{\frac92-3}=\sqrt{\frac32}$인 원. $\kappa=\sqrt{\frac23}=\frac{\sqrt6}3$, $\tau=0$.`,
  flow:[
    {k:'calc', t:'x + y + z = 3 ⇒ x² + y² + z² = 9 − 2S', d:'S = xy + yz + zx'},
    {k:'calc', t:'곡면식: 9 − 2S − 2S = 0 → S = 9/4 → x² + y² + z² = 9/2', d:''},
    {k:'thm',  t:'C = 구 ∩ 평면 = 원', d:'평면곡선 → τ = 0'},
    {k:'calc', t:'평면까지 거리 √3, 반지름 √(9/2 − 3) = √(3/2)', d:''},
    {k:'goal', t:'κ = √6/3, τ = 0', d:''}
  ],
  concepts:[C.sphcurve, C.planek],
  methods:[
    {name:'구와 평면의 교선으로 바꾸기', steps:[
      {t:'변형', b:R`$S=xy+yz+zx$라 하자. 평면 $x+y+z=3$ 위에서 $(x+y+z)^2=9$이므로 $x^2+y^2+z^2=9-2S$이다. 곡면의 식은 $x^2+y^2+z^2-2S=9-4S=0$이 되므로 $S=\frac94$이고 $x^2+y^2+z^2=\frac92$이다. 따라서 $C$는 구 $x^2+y^2+z^2=\frac92$와 평면 $x+y+z=3$의 교선이다.`,
       why:R`곡면 자체는 원뿔이라 다루기 어렵지만, 평면과 함께 쓰면 "$x+y+z$"와 "$x^2+y^2+z^2$"의 관계로 구면 방정식이 돼요. 교선이 원이라는 게 바로 보여요.`},
      {t:'원', b:R`원점에서 평면 $x+y+z=3$까지의 거리는 $\frac3{\sqrt3}=\sqrt3$이므로 교선은 반지름이 $\rho=\sqrt{\frac92-3}=\sqrt{\frac32}$인 원이다. (점 $\left(\frac32,\frac32,0\right)$은 $\frac94+\frac94=\frac92$를 만족한다.)`},
      {t:'답', b:R`원의 곡률은 반지름의 역수이므로 $\kappa=\frac1\rho=\sqrt{\frac23}=\frac{\sqrt6}3$이고, 평면곡선이므로 $\tau=0$이다.`}
    ]}
  ],
  answer:R`곡률 $\dfrac{\sqrt6}3$, 비틀림률 $0$`,
  check:[R`원의 중심 $(1,1,1)$: $\left|\left(\frac12,\frac12,-1\right)\right|=\sqrt{\frac32}$ ✓`, R`답 순서: 곡률 → 비틀림률.`],
  traps:[R`구의 반지름 $\frac3{\sqrt2}$를 곡률반경으로 쓰면 틀려요. 작은 원이에요.`]
},

// ═══════════════════════════════════════
'2022b2': {
  kind:'기입형',
  title:R`$\int_0^\pi\kappa_n(\theta)d\theta=\frac{11\pi}8$, $K=\frac32$일 때 주곡률`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에 놓인 곡면 $M$ 위의 점 $\mathbf p$에서 모든 접벡터(tangent vector)의 집합을 $T_{\mathbf p}(M)$, $\mathbf p$에서의 주벡터(principal vector) 중 하나를 $\mathbf e$라 하자. $T_{\mathbf p}(M)$에 속하는 단위접벡터(unit tangent vector) $\mathbf v$와 $\mathbf e$의 사잇각을 $\theta$라 할 때, $\mathbf p$에서 $\mathbf v$ 방향으로의 법곡률(normal curvature) $\kappa_n(\theta)$가
$$\int_0^\pi\kappa_n(\theta)\,d\theta=\frac{11\pi}8$$를 만족한다고 하자. 점 $\mathbf p$에서 곡면 $M$의 가우스곡률(Gaussian curvature)이 $\frac32$일 때, $\mathbf p$에서 $M$의 주곡률(principal curvature)의 값을 모두 쓰시오. (단, 주벡터는 주곡률방향(주방향, principal direction)의 단위접벡터이다.) [2점]`,
  idea: R`오일러 공식 적분 → $\frac\pi2(k_1+k_2)=\frac{11\pi}8$ → $k_1+k_2=\frac{11}4$. $k_1k_2=\frac32$ → $4x^2-11x+6=0$ → $2,\frac34$.`,
  flow:[
    {k:'thm',  t:'κ_n(θ) = k₁cos²θ + k₂sin²θ', d:'오일러 공식'},
    {k:'calc', t:'∫₀^π = (π/2)(k₁ + k₂) = 11π/8 → k₁ + k₂ = 11/4', d:''},
    {k:'calc', t:'k₁k₂ = K = 3/2', d:''},
    {k:'goal', t:'4x² − 11x + 6 = 0 → 2, 3/4', d:''}
  ],
  concepts:[C.eulerf],
  methods:[
    {name:'오일러 공식 + 근과 계수', steps:[
      {t:'적분', b:R`오일러 공식에 의하여 $\kappa_n(\theta)=k_1\cos^2\theta+k_2\sin^2\theta$이다. $\int_0^\pi\cos^2\theta\,d\theta=\int_0^\pi\sin^2\theta\,d\theta=\frac\pi2$이므로 $\frac\pi2(k_1+k_2)=\frac{11\pi}8$이고, $k_1+k_2=\frac{11}4$이다.`,
       why:R`법곡률을 한 바퀴(반 바퀴) 평균내면 평균곡률 $H$가 나와요. 적분 조건은 "$H$를 알려준다"는 뜻이에요.`},
      {t:'주곡률', b:R`$k_1k_2=K=\frac32$이므로 $k_1,k_2$는 $x^2-\frac{11}4x+\frac32=0$, 즉 $4x^2-11x+6=(x-2)(4x-3)=0$의 두 근이다. 따라서 주곡률은 $2$와 $\frac34$이다.`}
    ]}
  ],
  answer:R`$2$, $\dfrac34$`,
  check:[R`$2\cdot\frac34=\frac32$ ✓, $2+\frac34=\frac{11}4$ ✓`, R`"모두 쓰시오" → 두 값 다.`],
  traps:[R`$\int_0^\pi\cos^2\theta\,d\theta$를 $\pi$로 쓰면 $k_1+k_2=\frac{11}8$로 틀려요.`]
},

// ═══════════════════════════════════════
'2020b8': {
  kind:'서술형',
  title:R`$\mathbf x(u,v)=(u^2+v,\ u-v^2,\ uv)$의 $(1,2)$에서 접평면과 평균곡률`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡면 $\mathbf x(u,v)=(u^2+v,\ u-v^2,\ uv)$ 위의 $u=1$, $v=2$인 점 P에서의 접평면(tangent plane)의 방정식을 구하시오. 또한 점 P에서 곡면 $\mathbf x$의 평균곡률(mean curvature) $H$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`P$=(3,-3,2)$, $\mathbf x_u=(2,1,2)$, $\mathbf x_v=(1,-4,1)$, 외적 $(9,0,-9)$ → 접평면 $x-z=1$. $E=9,F=0,G=18$; $\mathbf n=\frac{(1,0,-1)}{\sqrt2}$, $e=\sqrt2$, $f=-\frac1{\sqrt2}$, $g=0$ → $H=\frac{\sqrt2\cdot18}{2\cdot162}=\frac{\sqrt2}{18}$.`,
  flow:[
    {k:'calc', t:'P = (3, −3, 2), x_u = (2, 1, 2), x_v = (1, −4, 1)', d:''},
    {k:'calc', t:'x_u × x_v = (9, 0, −9) → 접평면 x − z = 1', d:''},
    {k:'calc', t:'E = 9, F = 0, G = 18', d:''},
    {k:'calc', t:'n = (1, 0, −1)/√2: e = √2, f = −1/√2, g = 0', d:'x_uu = (2,0,0), x_uv = (0,0,1), x_vv = (0,−2,0)'},
    {k:'goal', t:'H = (eG − 2fF + gE)/(2(EG − F²)) = √2/18', d:''}
  ],
  concepts:[C.fundform],
  methods:[
    {name:'기본형식 공식', steps:[
      {t:'접평면', b:R`$\mathbf x_u=(2u,1,v)$, $\mathbf x_v=(1,-2v,u)$이므로 $P=\mathbf x(1,2)=(3,-3,2)$에서 $\mathbf x_u=(2,1,2)$, $\mathbf x_v=(1,-4,1)$이고 $\mathbf x_u\times\mathbf x_v=(9,0,-9)$이다. 따라서 접평면은 $9(x-3)-9(z-2)=0$, 즉 $x-z=1$이다.`},
      {t:'계수', b:R`제1기본형식의 계수는 $E=9$, $F=2-4+2=0$, $G=18$이다. 단위법선은 $\mathbf n=\frac1{\sqrt2}(1,0,-1)$이고 $\mathbf x_{uu}=(2,0,0)$, $\mathbf x_{uv}=(0,0,1)$, $\mathbf x_{vv}=(0,-2,0)$이므로 제2기본형식의 계수는 $e=\sqrt2$, $f=-\frac1{\sqrt2}$, $g=0$이다.`,
       why:R`$F=0$이라 $f$는 $H$에 영향을 주지 않아요(공식의 $-2fF$ 항). 계산 전에 $F=0$을 먼저 확인하면 실수를 줄일 수 있어요.`},
      {t:R`$H$`, b:R`따라서
$$H=\frac{eG-2fF+gE}{2(EG-F^2)}=\frac{18\sqrt2}{2\cdot162}=\frac{\sqrt2}{18}$$이다.`}
    ]},
    {name:'모양 연산자 행렬로 (검산)', steps:[
      {t:'행렬', b:R`(검산) $F=0$이므로 형태작용소의 대각합은 $\frac{e}{E}+\frac gG=\frac{\sqrt2}9$이고, $H=\frac12\cdot\frac{\sqrt2}9=\frac{\sqrt2}{18}$이다.`}
    ]}
  ],
  answer:R`접평면 $x-z=1$, $H=\dfrac{\sqrt2}{18}$`,
  half:[R`**$\mathbf x_u\times\mathbf x_v=(9,0,-9)$ → $x-z=1$**.`, R`**$E,F,G=9,0,18$, $e,f,g=\sqrt2,-\frac1{\sqrt2},0$ → $H=\frac{\sqrt2}{18}$**.`],
  traps:[R`법선의 방향($\pm$)에 따라 $H$의 부호가 바뀌어요. $\mathbf x_u\times\mathbf x_v$ 방향을 쓰면 $+\frac{\sqrt2}{18}$.`]
},

// ═══════════════════════════════════════
'2019b5': {
  kind:'서술형',
  title:R`$z=\frac14(x^4+y^4)$과 평면 $x+y-z=d$가 접할 때 $d$와 접점의 $K$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡면 $M:z=\frac14(x^4+y^4)$과 평면 $H:x+y-z=d$가 한 점 $p$에서 접할 때, 상수 $d$의 값을 구하시오. 또한 접점 $p$에서 곡면 $M$의 가우스곡률(Gaussian curvature) $K$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`법선 $(x^3,y^3,-1)\parallel(1,1,-1)$ → $(1,1)$, $p=\left(1,1,\frac12\right)$, $d=\frac32$. $K=\frac{3\cdot3-0}{(1+1+1)^2}=1$.`,
  flow:[
    {k:'calc', t:'M의 법선 (fₓ, f_y, −1) = (x³, y³, −1)', d:''},
    {k:'calc', t:'∥ (1, 1, −1) → x = y = 1, p = (1, 1, 1/2)', d:''},
    {k:'calc', t:'d = 1 + 1 − 1/2 = 3/2', d:''},
    {k:'thm',  t:'K = (fₓₓf_yy − fₓ_y²)/(1 + fₓ² + f_y²)²', d:''},
    {k:'goal', t:'K = 9/9 = 1', d:''}
  ],
  concepts:[C.monge],
  methods:[
    {name:'그래프 곡면 공식', steps:[
      {t:'접점', b:R`$f=\frac14(x^4+y^4)$이라 하면 곡면 $M$의 법선은 $(x^3,y^3,-1)$에 평행하고 평면 $H$의 법선은 $(1,1,-1)$이다. 두 곡면이 접하므로 두 법선이 평행하고, $z$성분이 같으므로 $x^3=y^3=1$, 즉 $x=y=1$이다. 따라서 $p=\left(1,1,\frac12\right)$이고 $d=1+1-\frac12=\frac32$이다.`,
       why:R`"접한다" = 점을 공유 + 법선이 평행. 실수 범위에서 $x^3=1$의 해는 1뿐이라 접점이 유일해요.`},
      {t:R`$K$`, b:R`$p$에서 $f_x=f_y=1$, $f_{xx}=3x^2=3$, $f_{yy}=3$, $f_{xy}=0$이므로 그래프 곡면의 가우스곡률 공식에 의하여
$$K=\frac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}=\frac{9}{9}=1$$이다.`}
    ]}
  ],
  answer:R`$d=\dfrac32$, $K=1$`,
  half:[R`**법선 평행 → $p=(1,1,\frac12)$, $d=\frac32$**.`, R`**그래프 공식 $K=\frac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}=1$**.`],
  traps:[R`분모 지수는 2 (평균곡률은 $\frac32$). 헷갈리면 $K$는 "길이²"의 역수 단위라 2제곱이라고 기억해요.`]
},
// ═══════════════════════════════════════
// 회전면의 주곡률·법곡률
// ═══════════════════════════════════════
'2025a9': {
  kind:'서술형',
  title:R`현수면 $X=(1+2u,\ 2\cosh u\cos v,\ 2\cosh u\sin v)$, $(0,\frac\pi4)$의 접평면·$K$·$H$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡면
$$X(u,v)=(1+2u,\ 2\cosh u\cos v,\ 2\cosh u\sin v)$$위의 $u=0$, $v=\frac\pi4$인 점 P에서 접평면(tangent plane)의 방정식을 풀이 과정과 함께 쓰시오. 또한 점 P에서 곡면 $X$의 가우스곡률(Gaussian curvature) $K$와 평균곡률(mean curvature) $H$의 값을 각각 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`P$=(1,\sqrt2,\sqrt2)$, $X_u=(2,0,0)$, $X_v=(0,-\sqrt2,\sqrt2)$ → 법선 $\parallel(0,1,1)$ → $y+z=2\sqrt2$. $E=G=4$, $F=0$; $e=-2$, $f=0$, $g=2$ → $K=\frac{-4}{16}=-\frac14$, $H=\frac{-8+8}{32}=0$.`,
  flow:[
    {k:'calc', t:'P = (1, √2, √2), X_u = (2, 0, 0), X_v = (0, −√2, √2)', d:''},
    {k:'calc', t:'X_u × X_v ∥ (0, 1, 1) → y + z = 2√2', d:''},
    {k:'calc', t:'E = 4, F = 0, G = 4', d:''},
    {k:'calc', t:'n = −(0,1,1)/√2: e = −2, f = 0, g = 2', d:'X_uu = (0, √2, √2), X_vv = (0, −√2, −√2)'},
    {k:'goal', t:'K = (eg − f²)/(EG − F²) = −1/4, H = 0', d:'현수면 = 극소곡면'}
  ],
  concepts:[C.fundform, C.minimal],
  methods:[
    {name:'기본형식', steps:[
      {t:'접평면', b:R`$X_u=(2,2\sinh u\cos v,2\sinh u\sin v)$, $X_v=(0,-2\cosh u\sin v,2\cosh u\cos v)$이므로 $P=X(0,\frac\pi4)=(1,\sqrt2,\sqrt2)$에서 $X_u=(2,0,0)$, $X_v=(0,-\sqrt2,\sqrt2)$이다. $X_u\times X_v=(0,-2\sqrt2,-2\sqrt2)$는 $(0,1,1)$에 평행하므로 접평면은 $(y-\sqrt2)+(z-\sqrt2)=0$, 즉 $y+z=2\sqrt2$이다.`},
      {t:'계수', b:R`$P$에서 $E=4$, $F=0$, $G=4$이고 단위법선은 $\mathbf n=-\frac1{\sqrt2}(0,1,1)$이다. $X_{uu}=(0,\sqrt2,\sqrt2)$이므로 $e=-2$, $X_{uv}=(0,0,0)$ ($\sinh0=0$)이므로 $f=0$, $X_{vv}=-(0,\sqrt2,\sqrt2)$이므로 $g=2$이다.`},
      {t:R`$K$, $H$`, b:R`따라서
$$K=\frac{eg-f^2}{EG-F^2}=\frac{-4}{16}=-\frac14,\qquad H=\frac{eG+gE}{2EG}=\frac{-8+8}{32}=0$$이다.`,
       why:R`$x=1+2u$, $\sqrt{y^2+z^2}=2\cosh u$ → 반지름 $=2\cosh\frac{x-1}2$인 현수선을 $x$축으로 돌린 현수면이에요. 현수면은 극소곡면이라 $H=0$이 당연한 결과예요.`}
    ]},
    {name:'회전면 공식 (검산)', steps:[
      {t:'주곡률', b:R`(검산) 이 곡면은 $x$축을 회전축으로 하는 회전면이고 단면은 $r=2\cosh\frac{x-1}2$이다. $P$에서 자오선의 곡률은 $\frac{r''}{(1+r'^2)^{3/2}}=\frac12$이고 위선 방향의 법곡률의 크기는 $\frac1{r\sqrt{1+r'^2}}=\frac12$이며 부호가 반대이다. 따라서 $K=-\frac14$, $H=0$이다.`}
    ]}
  ],
  answer:R`접평면 $y+z=2\sqrt2$, $K=-\dfrac14$, $H=0$`,
  half:[R`**$X_u\times X_v\parallel(0,1,1)$ → $y+z=2\sqrt2$**.`, R`**$E=G=4$, $e=-g$ → $K=-\frac14$, $H=0$**.`],
  traps:[R`법선 방향을 반대로 잡으면 $e,g$ 부호가 바뀌지만 $K$, $H=0$은 그대로예요.`]
},

// ═══════════════════════════════════════
'2018b5': {
  kind:'서술형',
  title:R`$X=(u\cos v,\ u\sin v,\ \frac1u)$의 $(1,0,1)$에서 주곡률과 $\mathbf w$ 방향 법곡률`,
  problem:R`곡면
$$X(u,v)=\left(u\cos v,\ u\sin v,\ \frac1u\right)\quad(u>0,\ -\pi<v<\pi)$$위의 점 $p=(1,0,1)$에서 주곡률(principal curvature) $k_1$, $k_2$ $(k_1>k_2)$의 값을 풀이 과정과 함께 쓰시오. 또한 점 $p$에서 단위접벡터(unit tangent vector) $\mathbf w=\frac1{\sqrt3}(1,1,-1)$ 방향으로의 법곡률(normal curvature)을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$p$: $u=1,v=0$. $X_u=(1,0,-1)$, $X_v=(0,1,0)$, $E=2,F=0,G=1$; $\mathbf n=\frac1{\sqrt2}(1,0,1)$, $e=\sqrt2$, $f=0$, $g=-\frac{\sqrt2}2$. 주곡률 $\frac{\sqrt2}2,-\frac{\sqrt2}2$. $\mathbf w=\frac1{\sqrt3}(X_u+X_v)$ → $\kappa_n=\frac{e+g}{E+G}=\frac{\sqrt2/2}{3}=\frac{\sqrt2}6$.`,
  flow:[
    {k:'calc', t:'X_u = (1, 0, −1), X_v = (0, 1, 0), E = 2, F = 0, G = 1', d:'u = 1, v = 0'},
    {k:'calc', t:'n = (1, 0, 1)/√2, e = √2, f = 0, g = −√2/2', d:'X_uu = (0,0,2), X_vv = (−1,0,0)'},
    {k:'thm',  t:'F = f = 0 → 주곡률 = e/E, g/G', d:'회전면'},
    {k:'calc', t:'k₁ = √2/2, k₂ = −√2/2', d:''},
    {k:'calc', t:'w = (X_u + X_v)/√3 → (a, b) = (1/√3, 1/√3)', d:''},
    {k:'goal', t:'κ_n = (ea² + gb²)/(Ea² + Gb²) = √2/6', d:''}
  ],
  concepts:[C.revsurf, C.fundform, C.eulerf],
  methods:[
    {name:'제2기본형식 / 제1기본형식', steps:[
      {t:'계수', b:R`$X_u=(\cos v,\sin v,-\frac1{u^2})$, $X_v=(-u\sin v,u\cos v,0)$이므로 $p$ ($u=1$, $v=0$)에서 $X_u=(1,0,-1)$, $X_v=(0,1,0)$이고 $E=2$, $F=0$, $G=1$이다. $X_u\times X_v=(1,0,1)$이므로 $\mathbf n=\frac1{\sqrt2}(1,0,1)$이다. $X_{uu}=(0,0,2)$, $X_{uv}=(0,1,0)$, $X_{vv}=(-1,0,0)$이므로 $e=\sqrt2$, $f=0$, $g=-\frac1{\sqrt2}$이다.`},
      {t:'주곡률', b:R`$F=f=0$이므로 좌표방향이 주방향이고, 주곡률은 $\frac eE=\frac{\sqrt2}2$, $\frac gG=-\frac{\sqrt2}2$이다. 따라서 $k_1=\frac{\sqrt2}2$, $k_2=-\frac{\sqrt2}2$이다.`,
       why:R`회전면은 $F=f=0$이라 행렬을 대각화할 필요 없이 $e/E$, $g/G$가 바로 주곡률이에요.`},
      {t:'법곡률', b:R`$\mathbf w=aX_u+bX_v=(a,b,-a)=\frac1{\sqrt3}(1,1,-1)$에서 $a=b=\frac1{\sqrt3}$이다. 따라서
$$\kappa_n=\frac{\mathrm{II}(\mathbf w)}{\mathrm I(\mathbf w)}=\frac{ea^2+gb^2}{Ea^2+Gb^2}=\frac{\sqrt2\cdot\frac13-\frac{\sqrt2}2\cdot\frac13}{2\cdot\frac13+\frac13}=\frac{\sqrt2}6$$이다.`}
    ]},
    {name:'오일러 공식으로', steps:[
      {t:'각도', b:R`단위 주방향 $\mathbf e_1=\frac{X_u}{\sqrt2}$와 $\mathbf w$의 사잇각을 $\theta$라 하면 $\cos\theta=\mathbf w\cdot\mathbf e_1=\frac{2}{\sqrt6}$이므로 $\cos^2\theta=\frac23$이다. 오일러 공식에 의하여 $\kappa_n=\frac{\sqrt2}2\cdot\frac23-\frac{\sqrt2}2\cdot\frac13=\frac{\sqrt2}6$이다.`}
    ]}
  ],
  answer:R`$k_1=\dfrac{\sqrt2}2$, $k_2=-\dfrac{\sqrt2}2$, 법곡률 $\dfrac{\sqrt2}6$`,
  half:[R`**$E,F,G=2,0,1$, $e,f,g=\sqrt2,0,-\frac{\sqrt2}2$ → $\pm\frac{\sqrt2}2$**.`, R`**$\mathbf w=\frac1{\sqrt3}(X_u+X_v)$ → $\frac{\mathrm{II}}{\mathrm I}=\frac{\sqrt2}6$**.`],
  traps:[R`$\mathbf w$의 좌표 $(a,b)$를 구할 때 $X_u$가 단위벡터가 아님에 주의($|X_u|=\sqrt2$).`]
},

// ═══════════════════════════════════════
'2015b3': {
  kind:'서술형',
  title:R`[서술형 3번] $4x=(y^2+z^2)^2$ 위 점의 $K(u)$, $\mathbf w$ 방향 법곡률 $=ak_1+bk_2$의 $ab$`,
  problem:R`(2015학년도 전공B 서술형 3번) 곡면 $M=\{(x,y,z)\in\mathbb R^3\mid4x=(y^2+z^2)^2\}$ 위의 점 $p=\left(\frac14u^4,\ u,\ 0\right)$ $(u>0)$에서의 접평면(tangent plane)을 $T_p(M)=\{\mathbf v_p\in\mathbb R^3\mid\mathbf v_p$는 $p$에서의 곡면 $M$의 접벡터$\}$라 하고 이 점에서의 주곡률(principal curvature)을 각각 $k_1(u)$, $k_2(u)$라 하자. 또, $T_p(M)$에 속하는 두 개의 단위접벡터(unit tangent vector) $\mathbf w_p$와 $(0,0,1)_p$가 이루는 각이 $\frac\pi6$이라고 하자. 점 $p$에서 곡면 $M$의 가우스 곡률 $K(u)$를 풀이 과정과 함께 쓰고, $\mathbf w_p$ 방향으로의 법곡률(normal curvature) $k(\mathbf w_p)$를 $ak_1(u)+bk_2(u)$ ($a,b$는 상수)로 나타낼 때 $ab$의 값을 풀이 과정과 함께 쓰시오. [5점]`,
  idea: R`$x=\frac{r^4}4$를 $x$축으로 돌린 회전면. 자오선 곡률 $\frac{3r^2}{(1+r^6)^{3/2}}$, 위선 곡률 $\frac{r^2}{(1+r^6)^{1/2}}$ → $K=\frac{3u^4}{(1+u^6)^2}$. $(0,0,1)_p$는 위선(주)방향 → 오일러: $\kappa=\cos^2\frac\pi6k_{\text{위}}+\sin^2\frac\pi6k_{\text{자}}$ → $ab=\frac34\cdot\frac14=\frac3{16}$.`,
  flow:[
    {k:'calc', t:'M: x = r⁴/4, r = √(y² + z²) → x축 회전면', d:''},
    {k:'calc', t:'X(r, θ) = (r⁴/4, r cos θ, r sin θ), p: r = u, θ = 0', d:''},
    {k:'calc', t:'k_자 = 3r²/(1 + r⁶)^(3/2), k_위 = r²/(1 + r⁶)^(1/2)', d:''},
    {k:'calc', t:'K = 3u⁴/(1 + u⁶)²', d:''},
    {k:'thm',  t:'(0,0,1)_p = 위선 방향 = 주방향 → 오일러 공식', d:''},
    {k:'goal', t:'κ = (3/4)k_위 + (1/4)k_자 → ab = 3/16', d:''}
  ],
  concepts:[C.revsurf, C.eulerf],
  methods:[
    {name:'회전면 매개화', steps:[
      {t:'기본형식', b:R`$M$은 $x$축을 회전축으로 하는 회전면이므로 $X(r,\theta)=\left(\frac{r^4}4,r\cos\theta,r\sin\theta\right)$로 매개화할 수 있다. $X_r=(r^3,\cos\theta,\sin\theta)$, $X_\theta=(0,-r\sin\theta,r\cos\theta)$이므로 $E=1+r^6$, $F=0$, $G=r^2$이고, $\mathbf n=\frac{(1,-r^3\cos\theta,-r^3\sin\theta)}{\sqrt{1+r^6}}$이다. 따라서 $e=X_{rr}\cdot\mathbf n=\frac{3r^2}{\sqrt{1+r^6}}$, $f=0$, $g=X_{\theta\theta}\cdot\mathbf n=\frac{r^4}{\sqrt{1+r^6}}$이다.`},
      {t:R`$K$`, b:R`따라서
$$K=\frac{eg}{EG}=\frac{3r^6/(1+r^6)}{(1+r^6)r^2}=\frac{3r^4}{(1+r^6)^2}$$이고, $r=u$를 대입하면 $K(u)=\frac{3u^4}{(1+u^6)^2}$이다.`},
      {t:R`$ab$`, b:R`$p$는 $\theta=0$에 대응하고, 이때 $X_\theta\parallel(0,0,1)$이므로 $(0,0,1)_p$는 위선 방향의 주방향이다. $\mathbf w_p$와 이 주방향의 사잇각이 $\frac\pi6$이므로 오일러 공식에 의하여
$$k(\mathbf w_p)=k_{\text{위}}\cos^2\frac\pi6+k_{\text{자}}\sin^2\frac\pi6=\frac34k_{\text{위}}+\frac14k_{\text{자}}$$이다. 어느 쪽을 $k_1$이라 하여도 $\{a,b\}=\{\frac34,\frac14\}$이므로 $ab=\frac3{16}$이다.`,
       why:R`$\mathbf w$의 구체적 성분을 몰라도 "주방향과 이루는 각"만 알면 오일러 공식으로 법곡률이 정해져요. 그래서 $(0,0,1)$이 주방향이라는 걸 보이는 게 핵심이에요.`}
    ]}
  ],
  answer:R`$K(u)=\dfrac{3u^4}{(1+u^6)^2}$, $ab=\dfrac3{16}$`,
  half:[R`**회전면 매개화 → $E,G,e,g$ → $K=\frac{3u^4}{(1+u^6)^2}$**.`, R`**$(0,0,1)$이 주방향 → 오일러 공식 → $ab=\frac3{16}$**.`],
  traps:[R`$\mathbf w$와 $(0,0,1)$의 각이 $\frac\pi6$이니 $\cos^2$은 위선 쪽 곡률에 붙어요. 반대로 붙여도 곱은 같지만 서술 과정은 정확히.`]
},
// ═══════════════════════════════════════
// 가우스–보네·전곡률
// ═══════════════════════════════════════
'2027a11': {
  isNew:true, year:2027, type:'전공A', cat:'gauss', pts:4, kind:'서술형',
  title:R`타원 $(3\cos t,2\sin t,0)$ 둘레 반지름 1인 관 $S$: 안쪽 $S_0$, 바깥 $S_1$의 $\iint K\,dA$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에 곡선
$$\gamma(t)=(3\cos t,\ 2\sin t,\ 0)\quad(0\le t<2\pi)$$가 있다. 실수 $t$ $(0\le t<2\pi)$에 대하여, $\gamma(t)$를 지나고 $\gamma'(t)$에 수직인 평면 위에 놓여 있고 중심이 $\gamma(t)$이고 반지름의 길이가 1인 원을 $C_t$라 할 때, 곡면 $S$를 $S=\bigcup_{t\in[0,2\pi)}C_t$라 하자. 곡면 $S$와 평면 $z=1$, $z=-1$의 교선을 각각 $\Gamma_+$, $\Gamma_-$라 할 때, $S-(\Gamma_+\cup\Gamma_-)$의 연결성분(connected component) 중에서 점 $(2,0,0)$을 포함하는 것을 $S_0$, 다른 것을 $S_1$이라 하자. $S$의 가우스 곡률(Gaussian curvature)을 $K$라 할 때, $\displaystyle\iint_{S_0}K\,dA$, $\displaystyle\iint_{S_1}K\,dA$의 값을 각각 풀이 과정과 함께 쓰시오. (단, $dA$는 $S$의 면적요소이다.) [4점]`,
  idea: R`관 $X=\gamma+\cos\varphi N+\sin\varphi B$ ($B=e_z$): $K\,dA=-\kappa\cos\varphi\,ds\,d\varphi$. $\Gamma_\pm$는 $\varphi=\pm\frac\pi2$. $S_0$(안쪽, $|\varphi|<\frac\pi2$): $-\oint\kappa\,ds\cdot2=-4\pi$. $S_1$: $+4\pi$. (합 0 = 토러스 $2\pi\chi$.)`,
  flow:[
    {k:'calc', t:'X(t, φ) = γ + cos φ N + sin φ B, B = (0, 0, 1)', d:'평면곡선 τ = 0'},
    {k:'calc', t:'z = sin φ = ±1 → Γ± : φ = ±π/2', d:''},
    {k:'calc', t:'(2,0,0) = γ(0) + N(0) → φ = 0 → S₀: |φ| < π/2 (안쪽)', d:''},
    {k:'thm',  t:'K dA = −κ cos φ ds dφ', d:'ρκ ≤ 3/4 < 1'},
    {k:'calc', t:'∮κ ds = 2π (단순닫힌 볼록곡선)', d:'회전지수'},
    {k:'goal', t:'S₀: −2π·2 = −4π, S₁: +4π', d:''}
  ],
  concepts:[C.tube, C.gaussbonnet],
  methods:[
    {name:'관 매개화', steps:[
      {t:'매개화', b:R`$\gamma$는 $xy$평면 위의 곡선이므로 $\tau=0$이고 $B=(0,0,1)$이다. $C_t$는 $N(t)$, $B$가 생성하는 평면 위의 원이므로 $S$는
$$X(t,\varphi)=\gamma(t)+\cos\varphi\,N(t)+\sin\varphi\,B$$로 매개화된다. $z=\sin\varphi$이므로 $\Gamma_\pm$는 $\varphi=\pm\frac\pi2$에 대응한다. $t=0$에서 $\gamma=(3,0,0)$, $N=(-1,0,0)$이고 $\varphi=0$이 $(2,0,0)$이므로, 안쪽 부분 $S_0$은 $|\varphi|<\frac\pi2$에 대응한다.`},
      {t:R`$K\,dA$`, b:R`호의 길이 $s$를 매개변수로 쓰면 $X_s=(1-\kappa\cos\varphi)T$, $X_\varphi=-\sin\varphi N+\cos\varphi B$이고 $\mathbf n=\cos\varphi N+\sin\varphi B$이다. 따라서 $E=(1-\kappa\cos\varphi)^2$, $F=0$, $G=1$, $e=-\kappa\cos\varphi(1-\kappa\cos\varphi)$, $f=0$, $g=1$이고
$$K=\frac{-\kappa\cos\varphi}{1-\kappa\cos\varphi},\qquad dA=(1-\kappa\cos\varphi)\,ds\,d\varphi$$이므로 $K\,dA=-\kappa\cos\varphi\,ds\,d\varphi$이다. (타원의 최대곡률은 $\frac34<1$이므로 $S$는 정칙곡면이다.)`,
       why:R`관은 회전면이 아니라 직접 공식을 외우기보다 "프레네 틀로 매개화"하는 게 안전해요. $K\,dA$가 $\kappa$와 $\cos\varphi$의 곱으로 깔끔하게 분리돼서 두 적분이 따로 계산돼요.`},
      {t:'적분', b:R`$\gamma$는 단순닫힌 볼록 평면곡선이므로 $\oint\kappa\,ds=2\pi$이다. $\int_{-\pi/2}^{\pi/2}\cos\varphi\,d\varphi=2$, $\int_{\pi/2}^{3\pi/2}\cos\varphi\,d\varphi=-2$이므로
$$\iint_{S_0}K\,dA=-2\pi\cdot2=-4\pi,\qquad \iint_{S_1}K\,dA=4\pi$$이다.`}
    ]},
    {name:'가우스 사상·가우스–보네로 검산', steps:[
      {t:'검산', b:R`(검산) 바깥쪽 절반의 가우스 사상은 $\Gamma_+$ ($\mathbf n=e_z$)에서 $\Gamma_-$까지 단위구 전체를 한 번 덮으므로 그 넓이는 $4\pi$이다. 또 가우스–보네 정리에 의하여 원환면 전체의 곡률합은 $2\pi\chi=0$이므로 안쪽은 $-4\pi$이다.`}
    ]}
  ],
  answer:R`$\displaystyle\iint_{S_0}K\,dA=-4\pi$, $\displaystyle\iint_{S_1}K\,dA=4\pi$`,
  half:[R`**관 매개화, $\Gamma_\pm\leftrightarrow\varphi=\pm\frac\pi2$, $K\,dA=-\kappa\cos\varphi\,ds\,d\varphi$**.`, R`**$\oint\kappa\,ds=2\pi$ → $-4\pi$, $4\pi$** (합 0 = 토러스 검산).`],
  traps:[R`$S_0$이 안쪽(구멍 쪽)이라 $K<0$ → 음수. 부호를 바꿔 쓰면 틀려요.`, R`타원이라 $\kappa$가 상수가 아니지만 $\oint\kappa\,ds=2\pi$만 필요해요.`]
},

// ═══════════════════════════════════════
'2024b7': {
  kind:'서술형',
  title:R`회전타원면 $x^2+4y^2+4z^2=4$ 일부의 $K$와 $\iint_MK\,dA$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡면
$$M:x^2+4y^2+4z^2=4,\quad0<x<\frac{4\sqrt5}5,\quad0<z<\sqrt3y$$위의 점 $\left(\sqrt2,\frac12,\frac12\right)$에서의 가우스곡률(Gaussian curvature) $K$를 구하시오. 또한, 곡면 $M$에서의 가우스 곡률합(가우스 전곡률, total Gaussian curvature) $\displaystyle\iint_MK\,dA$를 풀이 과정과 함께 쓰시오. (단, $dA$는 곡면 $M$의 면적소(area element)이다.) [4점]`,
  idea: R`$\frac{x^2}4+y^2+z^2=1$: $K=\frac1{a^2b^2c^2\left(\frac{x^2}{a^4}+\frac{y^2}{b^4}+\frac{z^2}{c^4}\right)^2}=\frac1{4(\frac18+\frac12)^2}=\frac{16}{25}$. 가우스 상: 법선 $x$성분 $0\to\frac1{\sqrt2}$, 경도 폭 $\frac\pi3$ → 넓이 $\frac{\pi}3\cdot\frac1{\sqrt2}=\frac{\sqrt2\pi}6$.`,
  flow:[
    {k:'calc', t:'x²/4 + y² + z² = 1 (x축 회전타원면)', d:''},
    {k:'thm',  t:'K = 1/(a²b²c²(x²/a⁴ + y²/b⁴ + z²/c⁴)²)', d:''},
    {k:'calc', t:'K = 1/(4·(1/8 + 1/2)²) = 16/25', d:''},
    {k:'thm',  t:'K > 0 → ∬K dA = 가우스 상의 넓이', d:''},
    {k:'calc', t:'n_x = (x/4)/√(1 − 3x²/16): 0 → 1/√2, 경도 폭 π/3', d:''},
    {k:'goal', t:'∬K dA = (1/√2)·(π/3) = √2π/6', d:''}
  ],
  concepts:[C.gaussimg, C.revsurf],
  methods:[
    {name:'타원면 공식 + 가우스 사상', steps:[
      {t:R`$K$`, b:R`타원면 $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$의 가우스곡률은 $K=\frac{1}{a^2b^2c^2\left(\frac{x^2}{a^4}+\frac{y^2}{b^4}+\frac{z^2}{c^4}\right)^2}$이다. $a=2$, $b=c=1$이고 주어진 점에서 $\frac{x^2}{16}+y^2+z^2=\frac2{16}+\frac14+\frac14=\frac58$이므로
$$K=\frac1{4\cdot\frac{25}{64}}=\frac{16}{25}$$이다.`},
      {t:'가우스 상', b:R`$K>0$이므로 $\iint_MK\,dA$는 가우스 사상의 상의 넓이와 같다. 단위법선은 $\mathbf n\propto\left(\frac x4,y,z\right)$이고 $y^2+z^2=1-\frac{x^2}4$이므로 $n_x=\frac{x/4}{\sqrt{1-\frac{3x^2}{16}}}$이다. 이는 $x$에 대하여 증가하고 $x=0$에서 0, $x=\frac{4\sqrt5}5$에서 $\frac{1/\sqrt5}{\sqrt{2/5}}=\frac1{\sqrt2}$이다. 또 $(n_y,n_z)\parallel(y,z)$이므로 경도의 범위는 그대로 $0<\theta<\frac\pi3$이다.`,
       why:R`$K>0$인 곡면에서 가우스 사상은 일대일이라 $\iint K\,dA$는 단위구 위 상의 넓이예요. 회전대칭이라 "높이 차 × 각도" (아르키메데스 띠 공식)로 바로 계산돼요.`},
      {t:'넓이', b:R`단위구에서 $0<n_x<\frac1{\sqrt2}$이고 경도 폭이 $\frac\pi3$인 영역의 넓이는 아르키메데스 정리에 의하여 $\left(\frac1{\sqrt2}-0\right)\cdot\frac\pi3=\frac{\sqrt2\pi}6$이다. 따라서 $\iint_MK\,dA=\frac{\sqrt2\pi}6$이다.`}
    ]},
    {name:'회전면 공식으로', steps:[
      {t:'적분', b:R`(검산) $x$축 회전면으로 보면 $r(x)=\sqrt{1-\frac{x^2}4}$이고 $\iint K\,dA=\frac\pi3\left[-\frac{r'}{\sqrt{1+r'^2}}\right]_0^{4\sqrt5/5}$이다. $-\frac{r'}{\sqrt{1+r'^2}}=n_x$이므로 값은 $\frac\pi3\cdot\frac1{\sqrt2}$이다.`}
    ]}
  ],
  answer:R`$K=\dfrac{16}{25}$, $\displaystyle\iint_MK\,dA=\dfrac{\sqrt2\pi}6$`,
  half:[R`**타원면 $K$ 공식 → $\frac{16}{25}$**.`, R`**가우스 상: $n_x\in(0,\frac1{\sqrt2})$, 각 $\frac\pi3$ → $\frac{\sqrt2\pi}6$**.`],
  traps:[R`$0<z<\sqrt3y$는 $yz$평면에서 각도 $0<\theta<\frac\pi3$ (전체 $2\pi$가 아님).`]
},

// ═══════════════════════════════════════
'2021b10': {
  kind:'서술형',
  title:R`$r=u^4-2u^2+5$를 $z$축 회전, $-1\le z\le1$에서 $\iint K\,dA$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡선 $\gamma(u)=(0,\ u^4-2u^2+5,\ u)$ $(u\in\mathbb R)$를 $z$축을 중심으로 $360^\circ$ 회전시켜 얻은 회전체를 $M$이라 하고, $M$의 가우스 곡률(Gaussian curvature)을 $K$라 하자. 영역 $S=\{(x,y,z)\in M\mid-1\le z\le1\}$에 대하여 $\displaystyle\iint_SK\,dA$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`회전면 $K\,dA=d\!\left(-\frac{r'}{\sqrt{1+r'^2}}\right)d\theta$ → $2\pi\left[-\frac{r'}{\sqrt{1+r'^2}}\right]_{-1}^1$. $r'=4u^3-4u$, $r'(\pm1)=0$ → 0.`,
  flow:[
    {k:'calc', t:'X(u, θ) = (r cos θ, r sin θ, u), r = u⁴ − 2u² + 5', d:''},
    {k:'thm',  t:'K = −r″/(r(1 + r′²)²), dA = r√(1 + r′²) du dθ', d:''},
    {k:'calc', t:'K dA = −r″/(1 + r′²)^(3/2) du dθ = d(−r′/√(1 + r′²)) dθ', d:''},
    {k:'calc', t:'r′(±1) = 4 − 4 = 0', d:''},
    {k:'goal', t:'∬K dA = 2π(0 − 0) = 0', d:''}
  ],
  concepts:[C.revK, C.gaussbonnet],
  methods:[
    {name:'회전면 적분 공식', steps:[
      {t:'정리', b:R`회전면 $X(u,\theta)=(r(u)\cos\theta,r(u)\sin\theta,u)$, $r(u)=u^4-2u^2+5$에서 $E=1+r'^2$, $F=0$, $G=r^2$이고, 바깥 법선에 대하여 $e=-\frac{r''}{\sqrt{1+r'^2}}$, $g=\frac r{\sqrt{1+r'^2}}$이다. 따라서 $K=-\frac{r''}{r(1+r'^2)^2}$이고 $K\,dA=-\frac{r''}{(1+r'^2)^{3/2}}du\,d\theta$이다.`},
      {t:'적분', b:R`$\frac{d}{du}\left(\frac{r'}{\sqrt{1+r'^2}}\right)=\frac{r''}{(1+r'^2)^{3/2}}$이고 $r'(u)=4u^3-4u$이므로 $r'(\pm1)=0$이다. 따라서
$$\iint_SK\,dA=-2\pi\left[\frac{r'}{\sqrt{1+r'^2}}\right]_{-1}^1=0$$이다.`,
       why:R`$K$를 직접 적분하면 복잡하지만, 회전면에서 $K\,dA$는 완전미분이라 경계의 기울기 $r'$만 보면 돼요. 가우스–보네 관점에선 경계 원이 측지선(평행원이 $r'=0$인 곳)이라 $\kappa_g=0$이고 $\chi(\text{원통})=0$이라 0인 것과 같아요.`}
    ]},
    {name:'가우스–보네', steps:[
      {t:'경계', b:R`(검산) $z=\pm1$인 평행원은 $r'=0$인 곳이므로 측지선이고 $\kappa_g=0$이다. $S$는 띠 모양이므로 $\chi=0$이고, 가우스–보네 정리에 의하여 $\iint K\,dA+0=0$이다.`}
    ]}
  ],
  answer:R`$0$`,
  half:[R`**회전면 $K\,dA=-\frac{r''}{(1+r'^2)^{3/2}}du\,d\theta$ (완전미분)**.`, R`**$r'(\pm1)=0$ → 0** (또는 경계 측지선 + $\chi=0$).`],
  traps:[R`$K$의 부호가 $z$에 따라 바뀌지만 전체 합은 0이에요. 일부만 적분하지 않도록.`]
},

// ═══════════════════════════════════════
'2014a12': {
  kind:'기입형',
  title:R`[기입형 12번] 포물면 $X=(u\cos v,u\sin v,\frac12u^2)$ 반원판 경계의 $\left|\int\kappa_g\,ds\right|$`,
  problem:R`(2014학년도 전공A 기입형 12번) 3차원 유클리드 공간 $\mathbb R^3$에 놓인 곡면
$$M:X(u,v)=\left(u\cos v,\ u\sin v,\ \frac12u^2\right)\quad(u\ge0,\ 0\le v\le2\pi)$$에 포함되는 영역 $S=\{X(u,v)\mid0\le u\le1,\ 0\le v\le\pi\}$가 있다. $S$의 경계(boundary) $\partial S$의 측지곡률을 $\kappa_g$라 할 때, $\partial S$의 측지곡률합(전측지곡률, total geodesic curvature) $\int_{\partial S}\kappa_g\,ds$의 절댓값을 구하시오. (단, $s$는 호의 길이를 나타내는 매개변수이다.) [2점]
○ 도움말: 정칙곡선 $\alpha_1,\dots,\alpha_n$들로 이루어진 조각별 정칙곡선 $\alpha$의 측지곡률합은 $\int_\alpha\kappa_g\,ds=\sum_{i=1}^n\int_{\alpha_i}\kappa_g\,ds$로 정의된다.`,
  idea: R`가우스–보네: $\iint K+\int\kappa_g+\sum\theta=2\pi$. $\iint K$ = 가우스 상(반쪽 극관) $\pi\left(1-\frac1{\sqrt2}\right)$. 외각: $u=1$ 호 양 끝 직각 $\frac\pi2\times2$, 원점은 두 자오선이 이어진 매끄러운 점(0). → $\int\kappa_g=\frac\pi{\sqrt2}$.`,
  flow:[
    {k:'thm',  t:'∬K dA + ∫κ_g ds + Σθᵢ = 2π (원판)', d:''},
    {k:'calc', t:'∬K dA: 법선 z성분 ∈ [1/√2, 1], 반 바퀴 → π(1 − 1/√2)', d:'가우스 상'},
    {k:'calc', t:'외각: 자오선⊥위선 → π/2 × 2, 원점 0', d:'v = 0, π 자오선은 한 포물선'},
    {k:'calc', t:'∫κ_g = 2π − π − π + π/√2', d:''},
    {k:'goal', t:'|∫κ_g ds| = π/√2 = √2π/2', d:''}
  ],
  concepts:[C.gaussbonnet, C.gaussimg],
  methods:[
    {name:'가우스–보네', steps:[
      {t:'곡률합', b:R`$\mathbf n\propto(-u\cos v,-u\sin v,1)$이므로 $n_z=\frac1{\sqrt{1+u^2}}\in\left[\frac1{\sqrt2},1\right]$이고 경도의 폭은 $\pi$이다. $K>0$이므로 곡률합은 가우스 사상의 상의 넓이와 같고, $\iint_SK\,dA=\pi\left(1-\frac1{\sqrt2}\right)$이다.`},
      {t:'외각', b:R`$\partial S$는 위선의 호($u=1$)와 자오선 $v=0$, $v=\pi$로 이루어진다. 위선과 자오선은 직교하므로 두 꼭짓점에서의 외각은 각각 $\frac\pi2$이다. 원점에서 두 자오선은 하나의 포물선을 이루어 매끄럽게 이어지므로 외각은 0이다.`,
       why:R`원점은 매개변수 $(u,v)$로는 꼭짓점처럼 보이지만, 곡면 위에서는 포물선 $z=\frac12x^2$ ($y=0$) 위의 매끄러운 점이에요. 여기서 외각을 $\frac\pi2$로 잘못 넣는 게 가장 흔한 실수예요.`},
      {t:'답', b:R`$S$는 원판과 위상동형이므로 $\chi=1$이고, 가우스–보네 정리에 의하여
$$\int_{\partial S}\kappa_g\,ds=2\pi-\pi\left(1-\frac1{\sqrt2}\right)-\pi=\frac\pi{\sqrt2}$$이다. (자오선은 측지선이므로 이 값은 모두 위선 호에서 나온다.)`}
    ]},
    {name:'위선의 측지곡률 직접', steps:[
      {t:'계산', b:R`(검산) 위선 $u=1$은 반지름 1인 원이므로 곡률은 1이고, 측지곡률은 $\kappa_g=\kappa\cos\phi$ ($\phi$는 주법선과 접평면 사이의 각)$=\frac1{\sqrt2}$이다. 길이가 $\pi$이므로 측지곡률합은 $\frac\pi{\sqrt2}$이다.`}
    ]}
  ],
  answer:R`$\dfrac{\pi}{\sqrt2}=\dfrac{\sqrt2}2\pi$`,
  check:[R`자오선은 측지선 → $\kappa_g=0$.`, R`원점에서 외각 0 (두 자오선이 매끄럽게 이어짐).`],
  traps:[R`원점에도 외각 $\frac\pi2$를 넣으면 $\int\kappa_g=\frac\pi{\sqrt2}-\frac\pi2$로 틀려요.`]
},
// ═══════════════════════════════════════
// 측지선·측지곡률·뫼니에 정리
// ═══════════════════════════════════════
'2026b11': {
  kind:'서술형',
  title:R`삼차함수 회전면, 위선 $\alpha,\beta,\gamma$의 $\kappa_g=0,0,\frac25$ → $f(0)$, $\alpha$ 위 $K$`,
  problem:R`최고차항의 계수가 2인 삼차함수 $f(x)$가 $-1<x<2$에서 $f(x)>0$이다. 3차원 유클리드 공간 $\mathbb R^3$에서 곡선 $y=f(x)$, $z=0$ $(-1<x<2)$를 $x$축 둘레로 $360^\circ$ 회전시켜 얻은 회전면(surface of revolution)을 $M$이라 하고, 곡면 $M$이 평면 $x=0$과 만나서 생기는 원을 $\alpha$, 평면 $x=\frac23$와 만나서 생기는 원을 $\beta$, 평면 $x=1$과 만나서 생기는 원을 $\gamma$라 하자. 곡면 $M$에 놓인 곡선으로서 $\alpha$, $\beta$, $\gamma$의 측지곡률(geodesic curvature)이 각각 $0$, $0$, $\frac25$이다. $f(0)$의 값과 곡선 $\alpha$ 위의 점에서 $M$의 가우스 곡률(Gaussian curvature)을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`위선 $\kappa_g=\frac{|f'|}{f\sqrt{1+f'^2}}$. $\kappa_g=0$ ⇒ $f'(0)=f'(\frac23)=0$ ⇒ $f'=6x^2-4x$, $f=2x^3-2x^2+c$. $x=1$: $\frac{2}{c\sqrt5}=\frac25$ → $c=\sqrt5$. $K=-\frac{f''}{f(1+f'^2)^2}$, $f''(0)=-4$ → $\frac4{\sqrt5}$.`,
  flow:[
    {k:'thm',  t:'위선의 κ_g = |f′|/(f√(1 + f′²))', d:'뫼니에 분해'},
    {k:'calc', t:'κ_g = 0 at x = 0, 2/3 → f′(0) = f′(2/3) = 0', d:''},
    {k:'calc', t:'f′ = 6x(x − 2/3) = 6x² − 4x → f = 2x³ − 2x² + c', d:''},
    {k:'calc', t:'x = 1: f′ = 2, f = c → 2/(c√5) = 2/5 → c = √5', d:''},
    {k:'thm',  t:'K = −f″/(f(1 + f′²)²)', d:'회전면'},
    {k:'goal', t:'f(0) = √5, K = 4/√5 = 4√5/5', d:'f″(0) = −4'}
  ],
  concepts:[C.parallelkg, C.meusnier, C.revsurf],
  methods:[
    {name:'위선의 측지곡률 공식', steps:[
      {t:R`$\kappa_g$`, b:R`반지름이 $f$인 위선의 곡률은 $\frac1f$이고, 그 중 곡면 법선 방향 성분인 법곡률은 $\kappa_n=\frac1{f\sqrt{1+f'^2}}$이다. $\kappa^2=\kappa_n^2+\kappa_g^2$이므로
$$\kappa_g=\sqrt{\frac1{f^2}-\kappa_n^2}=\frac{|f'|}{f\sqrt{1+f'^2}}$$이다.`,
       why:R`위선이 측지선이 되는 건 단면 곡선이 그 점에서 수평($f'=0$)일 때예요 — 곡면의 "허리나 볼록한 부분"을 도는 원만 곡면 위에서 직진해요.`},
      {t:R`$f$`, b:R`$\alpha$, $\beta$가 측지선이므로 $f'(0)=f'(\frac23)=0$이고, 최고차 계수가 2이므로 $f'(x)=6x\left(x-\frac23\right)=6x^2-4x$, $f=2x^3-2x^2+c$이다. $x=1$에서 $f'(1)=2$, $f(1)=c$이므로 $\frac{2}{c\sqrt5}=\frac25$에서 $c=\sqrt5$이고, $f(0)=\sqrt5$이다.`},
      {t:R`$K$`, b:R`$x$축 회전면의 가우스곡률은 $K=-\frac{f''}{f(1+f'^2)^2}$이다. $x=0$에서 $f''(0)=-4$, $f'(0)=0$, $f(0)=\sqrt5$이므로 $K=\frac{4}{\sqrt5}=\frac{4\sqrt5}5$이다.`}
    ]}
  ],
  answer:R`$f(0)=\sqrt5$, $\alpha$ 위에서 $K=\dfrac{4\sqrt5}5$`,
  half:[R`**위선 $\kappa_g=\frac{|f'|}{f\sqrt{1+f'^2}}$ → $f'(0)=f'(\frac23)=0$, $c=\sqrt5$**.`, R`**$K=-\frac{f''}{f(1+f'^2)^2}=\frac4{\sqrt5}$**.`],
  traps:[R`$\alpha$에서 $f'=0$이라 $K$ 분모가 $f$뿐이에요. 부호: $f''(0)<0$(볼록하게 튀어나온 곳) → $K>0$.`, R`(참고) 이렇게 정해진 $f$는 $x$가 $-1$ 가까이에서 음수가 되어 문제의 "$f>0$" 조건과 엄밀히는 맞지 않아요. 출제 의도대로 계산한 값이 정답($\sqrt5$)이에요.`]
},

// ═══════════════════════════════════════
'2023b9': {
  kind:'서술형',
  title:R`$M:z=x^2-y^2$와 평면 $x+y+z=1$의 교선 $\gamma$, $p=(\frac12,\frac12,0)$의 $\kappa_g$, $\kappa_n$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 두 곡면 $M$, $N$을
$$M=\{(x,y,z)\in\mathbb R^3\mid x^2-y^2-z=0\},$$ $$N=\{(x,y,z)\in\mathbb R^3\mid x+y+z=1\}$$이라 하고, 곡선 $\gamma$를 $M$과 $N$의 교선이라 하자. 곡면 $M$에 놓인 곡선으로서 $\gamma$의 점 $p=\left(\frac12,\frac12,0\right)$에서의 측지곡률(geodesic curvature)과 법곡률(normal curvature)을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$T\parallel\nabla M\times\nabla N=(1,-1,-1)\times(1,1,1)\parallel(0,-1,1)$. $\kappa_n=\frac{\mathrm{II}(T)}{\mathrm I(T)}$: $\frac{-(2\cdot0-2\cdot\frac12)}{\sqrt3}=\frac1{\sqrt3}$. $\gamma$는 평면곡선 → 주법선 $\parallel T\times\mathbf n_N\parallel(-2,1,1)$, 곡면 법선과의 $\cos\phi=\frac{2\sqrt2}3$ → $\kappa=\frac{\sqrt6}4$, $\kappa_g=\kappa\sin\phi=\frac{\sqrt6}{12}$.`,
  flow:[
    {k:'calc', t:'n_M ∥ (1, −1, −1), n_N ∥ (1, 1, 1) at p', d:''},
    {k:'calc', t:'T ∥ n_M × n_N ∥ (0, −1, 1)', d:''},
    {k:'calc', t:'κ_n = −(f_xx a² + f_yy b²)/√(1 + |∇f|²) = 1/√3', d:'n = (1,−1,−1)/√3'},
    {k:'calc', t:'γ ⊂ 평면 N → 주법선 ∥ T × n_N ∥ (−2, 1, 1)', d:''},
    {k:'calc', t:'cos φ = |(−2,1,1)·(1,−1,−1)|/(√6√3) = 2√2/3', d:''},
    {k:'goal', t:'κ = κ_n/cos φ = √6/4, κ_g = κ sin φ = √6/12', d:''}
  ],
  concepts:[C.meusnier, C.monge],
  methods:[
    {name:'평면곡선의 주법선 이용', steps:[
      {t:'접선', b:R`$p$에서 $\nabla(x^2-y^2-z)=(1,-1,-1)$, $\nabla(x+y+z)=(1,1,1)$이고, 교선의 접선은 두 법선에 모두 수직이다. 외적이 $(0,-2,2)$이므로 $T=\frac1{\sqrt2}(0,-1,1)$이다.`},
      {t:R`$\kappa_n$`, b:R`$M$은 $z=f(x,y)=x^2-y^2$의 그래프이고 $f_{xx}=2$, $f_{yy}=-2$, $f_{xy}=0$이다. 단위법선을 $\mathbf n=\frac{(f_x,f_y,-1)}{\sqrt3}=\frac{(1,-1,-1)}{\sqrt3}$으로 잡으면, 단위접벡터 $T=(a,b,c)$ 방향의 법곡률은
$$\kappa_n=\frac{-(f_{xx}a^2+2f_{xy}ab+f_{yy}b^2)}{\sqrt3}=\frac{-(0-1)}{\sqrt3}=\frac{\sqrt3}3$$이다.`,
       why:R`법곡률은 "곡면과 방향"만으로 정해져서 곡선의 2계 정보가 필요 없어요. 그래프 곡면이면 $f$의 2계 도함수로 바로 계산돼요.`},
      {t:R`$\kappa$, $\kappa_g$`, b:R`$\gamma$는 평면 $N$ 위에 있으므로 주법선 $N_\gamma$는 $T$와 $N$의 법선에 모두 수직이고, $N_\gamma\parallel T\times\mathbf n_N\parallel(-2,1,1)$이다. $N_\gamma$와 $\mathbf n_M$의 사잇각 $\phi$는 $\cos\phi=\frac{4}{\sqrt6\sqrt3}=\frac{2\sqrt2}3$, $\sin\phi=\frac13$을 만족한다. 뫼니에 정리 $\kappa_n=\kappa\cos\phi$에 의하여 $\kappa=\frac{1/\sqrt3}{2\sqrt2/3}=\frac{\sqrt6}4$이고, 측지곡률은 $\kappa_g=\kappa\sin\phi=\frac{\sqrt6}{12}$이다.`,
       why:R`교선의 곡률 $\kappa$를 직접 구하려면 매개화가 필요하지만, "평면 안의 곡선"이라는 사실 하나로 주법선 방향이 결정돼요. 그다음은 뫼니에 분해로 끝나요.`}
    ]},
    {name:'매개화 직접 (검산)', steps:[
      {t:'매개화', b:R`(검산) $s=x+y$, $d=x-y$라 하면 두 식에서 $s+sd=1$, 즉 $d=\frac{1-s}s$이고 $s=1$이 $p$에 대응한다. 이 매개화로 곡률을 계산하면 $\kappa=\frac{\sqrt6}4$이고, $\kappa_g=\sqrt{\kappa^2-\kappa_n^2}=\sqrt{\frac38-\frac13}=\frac{\sqrt6}{12}$이다.`}
    ]}
  ],
  answer:R`측지곡률 $\dfrac{\sqrt6}{12}$, 법곡률 $\dfrac{\sqrt3}3$`,
  half:[R`**$T\parallel(0,-1,1)$, $\kappa_n=\frac{\mathrm{II}(T)}{\mathrm I(T)}=\frac{\sqrt3}3$**.`, R`**평면곡선 → $N_\gamma\parallel(-2,1,1)$, $\cos\phi=\frac{2\sqrt2}3$ → $\kappa_g=\frac{\sqrt6}{12}$**.`],
  traps:[R`법곡률 부호는 법선 방향 선택에 따라 바뀌어요. 풀이에 사용한 $\mathbf n$을 명시하세요.`]
},

// ═══════════════════════════════════════
'2017b5': {
  kind:'서술형',
  title:R`구 $x^2+y^2+z^2=4$와 원기둥 $(x-1)^2+y^2=1$의 교선: $\gamma(\theta)$와 $(0,0,2)$의 $|\kappa_g|$`,
  problem:R`3차원 유클리드 공간 $\mathbb R^3$에서 곡선 $\gamma$를 두 곡면
$$S_1=\{(x,y,z)\mid x^2+y^2+z^2=4,\ z>0\},$$ $$S_2=\{(x,y,z)\mid(x-1)^2+y^2=1,\ z>0\}$$의 교선이라 하자. 그림에서의 각 $\theta$ $(0<\theta<2\pi)$를 매개변수로 하는 곡선 $\gamma:(0,2\pi)\to\mathbb R^3$의 매개변수표현(parametrized representation) $\gamma(\theta)$를 하나 구하시오. 또한 곡면 $S_1$ 위에 놓인 곡선으로서 $\gamma$의 점 $(0,0,2)$에서의 측지곡률(geodesic curvature)의 절댓값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$\gamma=(1+\cos\theta,\sin\theta,z)$, $z^2=4-(2+2\cos\theta)=4\sin^2\frac\theta2$ → $z=2\sin\frac\theta2$. $(0,0,2)$: $\theta=\pi$. $\gamma'=(0,-1,0)$, $\gamma''=(1,0,-\frac12)$ → $\kappa=\frac{\sqrt5}2$. 구 반지름 2 → $|\kappa_n|=\frac12$ → $|\kappa_g|=\sqrt{\frac54-\frac14}=1$.`,
  flow:[
    {k:'calc', t:'γ(θ) = (1 + cos θ, sin θ, 2 sin(θ/2))', d:'z² = 2 − 2cos θ'},
    {k:'calc', t:'(0,0,2) ↔ θ = π', d:''},
    {k:'calc', t:'γ′(π) = (0, −1, 0), γ″(π) = (1, 0, −1/2)', d:''},
    {k:'calc', t:'κ = |γ′ × γ″|/|γ′|³ = √5/2', d:''},
    {k:'thm',  t:'구(R = 2): |κ_n| = 1/2 (모든 방향)', d:''},
    {k:'goal', t:'|κ_g| = √(5/4 − 1/4) = 1', d:''}
  ],
  concepts:[C.meusnier, C.kformula],
  methods:[
    {name:'곡률 → 뫼니에 분해', steps:[
      {t:'매개화', b:R`$\gamma$는 $S_2$ 위에 있으므로 $x=1+\cos\theta$, $y=\sin\theta$로 놓을 수 있다. $S_1$의 식에 대입하면 $z^2=4-(1+\cos\theta)^2-\sin^2\theta=2-2\cos\theta=4\sin^2\frac\theta2$이고, $z>0$, $0<\theta<2\pi$이므로 $z=2\sin\frac\theta2$이다. 따라서 $\gamma(\theta)=\left(1+\cos\theta,\ \sin\theta,\ 2\sin\frac\theta2\right)$이다.`},
      {t:R`$\kappa$`, b:R`$\gamma'=(-\sin\theta,\cos\theta,\cos\frac\theta2)$, $\gamma''=(-\cos\theta,-\sin\theta,-\frac12\sin\frac\theta2)$이므로 주어진 점($\theta=\pi$)에서 $\gamma'=(0,-1,0)$, $\gamma''=(1,0,-\frac12)$이다. $\gamma'\times\gamma''=\left(\frac12,0,1\right)$의 크기는 $\frac{\sqrt5}2$이고 $|\gamma'|=1$이므로 $\kappa=\frac{\sqrt5}2$이다.`},
      {t:R`$\kappa_g$`, b:R`반지름 2인 구는 모든 점과 모든 방향에서 $|\kappa_n|=\frac1R=\frac12$이다. $\kappa^2=\kappa_n^2+\kappa_g^2$이므로 $|\kappa_g|=\sqrt{\frac54-\frac14}=1$이다.`,
       why:R`구면에서는 법곡률이 방향과 상관없이 $\frac1R$이라 계산할 게 없어요. 곡선의 곡률 $\kappa$ 하나만 구하면 측지곡률이 바로 나와요.`}
    ]}
  ],
  answer:R`$\gamma(\theta)=\left(1+\cos\theta,\ \sin\theta,\ 2\sin\frac\theta2\right)$, $|\kappa_g|=1$`,
  half:[R`**$z^2=4\sin^2\frac\theta2$ → $\gamma(\theta)$**.`, R`**$\kappa=\frac{\sqrt5}2$, 구 $|\kappa_n|=\frac12$ → $|\kappa_g|=1$**.`],
  traps:[R`$z=2\left|\sin\frac\theta2\right|$인데 $0<\theta<2\pi$라 절댓값이 필요 없어요.`]
},

// ═══════════════════════════════════════
'2016b5': {
  kind:'서술형',
  title:R`원뿔(반지름 1, 모선 4) 옆면의 측지선: $p$에서 주곡률과 측지선의 곡률`,
  problem:R`3차원 유클리드 공간에 밑면이 반지름의 길이가 1인 원이고 모선의 길이가 4인 원뿔이 있다. 이 원뿔의 옆면에 있는 점 $p$와 밑면에 있는 점 $q$는 같은 모선 위에 있고, 선분 $pq$의 길이는 1이다. 점 $q$에서 출발하여 원뿔의 옆면을 돌아 점 $p$를 지나는 측지선(geodesic) $\gamma$에 대하여, 점 $p$에서 원뿔의 옆면의 주곡률(principal curvature)을 각각 $\kappa_1$, $\kappa_2$라 하고, 점 $p$에서 측지선 $\gamma$의 곡률(curvature)을 $\kappa$라 하자. $\kappa_1$, $\kappa_2$의 값을 구하고, 이를 이용하여 $\kappa$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`모선 방향 주곡률 0, 위선 방향 $\frac{\cos\alpha}{\rho}$ ($\sin\alpha=\frac14$, $\rho=3\cdot\frac14$) $=\frac{\sqrt{15}}3$. 전개: 중심각 $\frac\pi2$ 부채꼴, $q=(4,0)$, $p=(0,3)$, 직선 방향 $(-4,3)$ → 모선과 $\cos\theta=\frac35$. $\kappa=\frac{\sqrt{15}}3\cdot\frac{16}{25}=\frac{16\sqrt{15}}{75}$.`,
  flow:[
    {k:'calc', t:'sin α = 1/4 (반꼭지각), 꼭짓점–p 거리 3', d:''},
    {k:'calc', t:'모선 방향: κ₁ = 0 (직선)', d:''},
    {k:'calc', t:'위선 방향: κ₂ = cos α/ρ = (√15/4)/(3/4) = √15/3', d:'ρ = 3 sin α'},
    {k:'calc', t:'전개: 중심각 2π·(1/4) = π/2, q = (4, 0), p = (0, 3)', d:''},
    {k:'calc', t:'측지선 = 선분 qp, 모선과 각 θ: cos θ = 3/5', d:''},
    {k:'goal', t:'κ = |κ_n| = κ₂ sin²θ = (√15/3)(16/25) = 16√15/75', d:'측지선 → κ_g = 0'}
  ],
  concepts:[C.geodesic, C.eulerf, C.meusnier],
  methods:[
    {name:'전개 + 오일러 공식', steps:[
      {t:'주곡률', b:R`원뿔의 반꼭지각을 $\alpha$라 하면 $\sin\alpha=\frac14$, $\cos\alpha=\frac{\sqrt{15}}4$이다. 모선은 직선이므로 그 방향의 법곡률은 0이고, 주곡률 하나는 $\kappa_1=0$이다. $p$는 꼭짓점에서 거리가 3이므로 $p$를 지나는 위선의 반지름은 $\rho=3\sin\alpha=\frac34$이고 곡률은 $\frac43$이다. 위선의 주법선과 곡면 법선이 이루는 각이 $\alpha$이므로 $\kappa_2=\frac43\cos\alpha=\frac{\sqrt{15}}3$이다.`,
       why:R`원뿔은 펼칠 수 있는 곡면이라 $K=0$, 한 주곡률이 0이에요(모선 방향). 나머지는 위선을 뫼니에로 분해해 법곡률만 취하면 돼요.`},
      {t:'측지선 방향', b:R`옆면을 펼치면 반지름 4, 중심각 $2\pi\cdot\frac14=\frac\pi2$인 부채꼴이 된다. $q$는 한 변 위의 반지름 4인 점, 한 바퀴 돈 $p$는 다른 변 위의 반지름 3인 점이므로 $q=(4,0)$, $p=(0,3)$으로 놓을 수 있다. 측지선은 전개도에서 선분이므로 방향은 $\frac{(-4,3)}5$이고, $p$에서 모선 방향 $(0,1)$과의 사잇각 $\theta$는 $\cos\theta=\frac35$, $\sin\theta=\frac45$를 만족한다.`},
      {t:R`$\kappa$`, b:R`$\gamma$는 측지선이므로 $\kappa_g=0$이고 $\kappa=|\kappa_n|$이다. 오일러 공식에 의하여
$$\kappa=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta=\frac{\sqrt{15}}3\cdot\frac{16}{25}=\frac{16\sqrt{15}}{75}$$이다.`}
    ]}
  ],
  answer:R`$\kappa_1=0$, $\kappa_2=\dfrac{\sqrt{15}}3$, $\kappa=\dfrac{16\sqrt{15}}{75}$`,
  half:[R`**$\kappa_1=0$ (모선), $\kappa_2=\frac{\cos\alpha}{\rho}=\frac{\sqrt{15}}3$**.`, R`**전개 부채꼴 $\frac\pi2$ → $\cos\theta=\frac35$ → $\kappa=\kappa_2\sin^2\theta=\frac{16\sqrt{15}}{75}$**.`],
  traps:[R`위선의 곡률 $\frac43$을 그대로 $\kappa_2$로 쓰면 틀려요. 법선 성분 $\cos\alpha$배.`, R`$\sin^2\theta$는 위선 방향과의 각이 아니라 모선과의 각 $\theta$ 기준이에요.`]
},
// ═══════════════════════════════════════
// 2012·2013 (1차 객관식)
// ═══════════════════════════════════════
'2012a34': {
  isNew:true, year:2012, type:'1차', cat:'curve', pts:2, kind:'객관식',
  title:R`[1차 34번] 정규곡선: $\kappa=0$이면 직선, $\tau=0$이면 평면곡선, $\kappa$ 상수면 원?`,
  problem:R`(2012학년도 1차 34번) 3차원 공간 $\mathbb R^3$에 놓여 있는 정규곡선(정칙곡선, regular curve) $C$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $C$ 위의 모든 점에서 곡률(curvature)이 0이면 $C$는 직선이거나 직선의 일부이다.
ㄴ. $C$ 위의 모든 점에서 열률(비틀림률, 꼬임률, torsion)이 정의되고 그 값이 0이면 $C$는 적당한 평면에 놓여 있다.
ㄷ. $C$ 위의 모든 점에서 곡률이 양의 상수로 일정하면 $C$는 원이거나 원의 일부이다.
① ㄱ　② ㄷ　③ ㄱ, ㄴ　④ ㄱ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ $T'=0$ → $T$ 상수 → 직선 ✓. ㄴ $B'=-\tau N=0$ → $B$ 상수, $(\alpha\cdot B)'=0$ → 평면 ✓. ㄷ 나선 $(a\cos t,a\sin t,bt)$는 $\kappa$ 상수지만 원 아님 ✗. ③`,
  flow:[
    {k:'calc', t:'ㄱ: κ = 0 → T′ = 0 → α = p + sT ✓', d:''},
    {k:'calc', t:'ㄴ: τ = 0 → B 상수 → (α − α₀)·B = 0 ✓', d:''},
    {k:'calc', t:'ㄷ: 원형 나선은 κ = a/(a² + b²) 상수 ✗', d:'반례'},
    {k:'goal', t:'③ ㄱ, ㄴ', d:''}
  ],
  concepts:[C.frenet],
  methods:[
    {name:'프레네 + 반례', steps:[
      {t:'ㄱ, ㄴ', b:R`단위속력으로 재매개화하여 생각한다. ㄱ: $T'=\kappa N=0$이면 $T$가 상수이므로 $C$는 직선이다. ㄴ: $\tau$가 정의되므로 $\kappa\ne0$이고, $B'=-\tau N=0$이므로 $B$는 상수이다. $\frac{d}{ds}[(\alpha-\alpha(0))\cdot B]=T\cdot B=0$이므로 $(\alpha-\alpha(0))\cdot B=0$이고, $C$는 평면 위에 있다. 따라서 ㄱ, ㄴ은 참이다.`},
      {t:'ㄷ', b:R`ㄷ: 나선 $(\cos t,\sin t,t)$는 곡률이 $\frac12$로 일정하지만 평면 위에 있지 않으므로 원이 아니다(곡률이 일정하고 $\tau=0$이어야 원이다). 따라서 ㄷ은 거짓이고 답은 ③이다.`,
       why:R`곡선은 곡률과 비틀림률 두 개로 결정돼요(기본정리). 곡률만으로는 부족하다는 걸 나선 하나로 보이는 게 표준 반례예요.`}
    ]}
  ],
  answer:R`③ ㄱ, ㄴ`,
  check:[R`ㄴ에서 "열률이 정의되고"는 $\kappa\ne0$이라는 뜻.`, R`ㄷ 반례: 원형 나선.`],
  traps:[R`ㄷ을 옳다고 하면 ⑤. 평면 곡선이라는 조건이 없어요.`]
},

// ═══════════════════════════════════════
'2012a35': {
  isNew:true, year:2012, type:'1차', cat:'fund', pts:2, kind:'객관식',
  title:R`[1차 35번] $\mathbb R^2$에서 곡면 $S$ 위로의 등장사상이 존재할 때 ($f^{-1}$, $K$, $H$)`,
  problem:R`(2012학년도 1차 35번) 2차원 유클리드 공간 $\mathbb R^2$에서 3차원 공간 $\mathbb R^3$ 상의 매끄러운 곡면(smooth surface) $S$ 위로의 등장사상(등거리사상, isometry) $f:\mathbb R^2\to S$가 존재할 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $f$의 역사상 $f^{-1}$도 등장사상이다.
ㄴ. $S$의 모든 점에서 가우스 곡률(Gaussian curvature)이 0이다.
ㄷ. $S$의 모든 점에서 평균곡률(mean curvature)이 0이다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ 위로의 등장사상(전단사, 내적 보존)의 역도 등장 ✓. ㄴ 놀라운 정리: $K$ 보존, 평면 $K=0$ ✓. ㄷ 평면 → 원기둥 등장, $H=\frac1{2r}\ne0$ ✗. ④`,
  flow:[
    {k:'thm',  t:'ㄱ: 전단사 + 길이 보존 → 역사상도 길이 보존 ✓', d:''},
    {k:'thm',  t:'ㄴ: Theorema Egregium → K_S = K_평면 = 0 ✓', d:''},
    {k:'calc', t:'ㄷ: 원기둥 (평면을 만 것) H = 1/(2r) ≠ 0 ✗', d:'반례'},
    {k:'goal', t:'④ ㄱ, ㄴ', d:''}
  ],
  concepts:[C.egregium],
  methods:[
    {name:'놀라운 정리', steps:[
      {t:'ㄱ', b:R`ㄱ: 위로의 등장사상은 전단사이고 제1기본형식을 보존하므로 그 역사상도 제1기본형식을 보존한다. 따라서 $f^{-1}$도 등장사상이고 ㄱ은 참이다.`},
      {t:'ㄴ, ㄷ', b:R`ㄴ: 가우스의 빼어난 정리에 의하여 $K$는 제1기본형식만으로 결정되므로 $K_S=K_{\mathbb R^2}=0$이고 ㄴ은 참이다. ㄷ: $H$는 제2기본형식에 의존한다. 평면을 감은 원기둥 $f(u,v)=(\cos u,\sin u,v)$는 (위로는 아니지만) 국소 등장사상인데 $H=\frac12\ne0$이므로 ㄷ은 거짓이다. 답은 ④이다.`,
       why:R`"등장사상으로 보존되는 것 = 내재적(intrinsic) 양"이에요. $K$는 내재적이고 $H$는 외재적이라 구분하는 게 이 문제의 전부예요.`}
    ]}
  ],
  answer:R`④ ㄱ, ㄴ`,
  check:[R`$K=k_1k_2$는 내재적, $H=\frac{k_1+k_2}2$는 외재적.`, R`원기둥 주곡률 $\frac1r,0$ → $K=0$, $H\ne0$.`],
  traps:[R`평면에서 왔으니 "다 평면과 같다"고 ㄷ까지 고르면 ⑤.`]
},

// ═══════════════════════════════════════
'2013a33': {
  isNew:true, year:2013, type:'1차', cat:'curve', pts:2, kind:'객관식',
  title:R`[1차 33번] 나선 $\alpha=(3\cos\frac t5,3\sin\frac t5,\frac45t)$와 $\beta$ ($z$ 부호 반대): $\kappa$, $\tau$, 회전 합동`,
  problem:R`(2013학년도 1차 33번) 좌표공간에서 두 단위속력 곡선
$$\alpha(t)=\left(3\cos\tfrac t5,\ 3\sin\tfrac t5,\ \tfrac45t\right),$$
$$\beta(t)=\left(3\cos\tfrac t5,\ 3\sin\tfrac t5,\ -\tfrac45t\right)$$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 곡선 $\alpha$의 곡률(curvature) $\kappa_\alpha$와 곡선 $\beta$의 곡률 $\kappa_\beta$에 대하여 $\kappa_\alpha=\kappa_\beta$이다.
ㄴ. 곡선 $\alpha$의 열률(꼬임률, 비틀림률, torsion) $\tau_\alpha$와 곡선 $\beta$의 열률 $\tau_\beta$에 대하여 $\tau_\alpha=-\tau_\beta$이다.
ㄷ. $\beta(t)=L(\alpha(t))$이고 $L$을 나타내는 행렬의 행렬식이 1인 직교변환(orthogonal transformation) $L$이 존재한다.
① ㄱ　② ㄷ　③ ㄱ, ㄴ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`나선 $(a\cos,a\sin,bt)$ 꼴: $\kappa=\frac a{a^2+b^2}$, $\tau=\frac b{a^2+b^2}$ (단위속력 형태) → $\kappa=\frac3{25}$ 같고, $\tau=\pm\frac4{25}$ ✓✓. 회전($\det=1$)은 $\tau$ 보존 → $\tau$ 부호가 다르니 불가 ✗. ③`,
  flow:[
    {k:'calc', t:'κ_α = κ_β = 3/25', d:'|α″| = 3/25'},
    {k:'calc', t:'τ_α = 4/25, τ_β = −4/25', d:''},
    {k:'thm',  t:'det = 1 직교변환은 κ, τ 모두 보존 (det = −1은 τ 부호 반전)', d:''},
    {k:'calc', t:'τ_β ≠ τ_α → 회전으로 불가 (반사 z → −z만 가능) ✗', d:''},
    {k:'goal', t:'③ ㄱ, ㄴ', d:''}
  ],
  concepts:[C.congr, C.frenet],
  methods:[
    {name:'곡률·비틀림률 계산 + 불변성', steps:[
      {t:'ㄱ, ㄴ', b:R`ㄱ, ㄴ: $\alpha''=-\frac3{25}(\cos\frac t5,\sin\frac t5,0)$이므로 두 곡선 모두 $\kappa=\frac3{25}$이다. $\tau=\frac{\det(\alpha',\alpha'',\alpha''')}{\kappa^2}$로 계산하면 $\alpha$는 $\frac4{25}$이고, $\beta$는 $z$성분의 부호만 다르므로 $-\frac4{25}$이다. 따라서 ㄱ, ㄴ은 참이다.`},
      {t:'ㄷ', b:R`ㄷ: $\det L=1$인 직교변환(회전)은 $T,N,B$를 함께 회전시키므로 $\tau=-B'\cdot N$을 보존한다. $\tau_\beta\ne\tau_\alpha$이므로 그러한 $L$은 없고 ㄷ은 거짓이다. ($z\mapsto-z$인 반사는 $\det=-1$이다.) 답은 ③이다.`,
       why:R`반사는 오른손 좌표계를 왼손으로 바꿔서 $B=T\times N$의 방향을 뒤집어요. 그래서 비틀림률 부호가 바뀌어요 — 거울 속 오른나사가 왼나사가 되는 것과 같아요.`}
    ]}
  ],
  answer:R`③ ㄱ, ㄴ`,
  check:[R`단위속력 확인: $|\alpha'|^2=\frac9{25}+\frac{16}{25}=1$ ✓.`, R`ㄷ의 "행렬식 1"이 핵심 조건.`],
  traps:[R`$\beta(t)=L(\alpha(t))$인 직교변환은 존재해요(반사). "행렬식 1"을 놓치면 ⑤.`]
},

// ═══════════════════════════════════════
'2013a34': {
  isNew:true, year:2013, type:'1차', cat:'gauss', pts:2, kind:'객관식',
  title:R`[1차 34번] 원환면 $(\sqrt{x^2+y^2}-2)^2+z^2=1$과 $y+z=0$의 교선, $(1,0,0)$의 $|\kappa_n|$`,
  problem:R`(2013학년도 1차 34번) 좌표공간에 원환면(torus)
$$T=\{(x,y,z)\mid(\sqrt{x^2+y^2}-2)^2+z^2=1\}$$과 평면 $P=\{(x,y,z)\mid y+z=0\}$이 있다. 원환면 $T$와 평면 $P$의 교집합에 놓여 있는 단위속력 곡선 $\alpha:(-1,1)\to T\cap P$가 $\alpha(0)=(1,0,0)$을 만족시킬 때, 점 $(1,0,0)$에서 곡선 $\alpha$의 원환면 $T$에 대한 법곡률(normal curvature)의 절댓값은?
① 0　② $\frac13$　③ $\frac23$　④ 1　⑤ $\frac43$`,
  idea: R`$(1,0,0)$은 안쪽 적도. 주방향: 위선($y$방향, $\kappa_n=+1$)과 자오선($z$방향, $\kappa_n=-1$) (법선 $(-1,0,0)$ 기준). 교선 방향 $T\parallel(0,1,-1)$ → 두 주방향과 $45^\circ$ → 오일러: $\frac12(1)+\frac12(-1)=0$. ①`,
  flow:[
    {k:'calc', t:'(1,0,0): 안쪽 적도, 법선 ∥ (1, 0, 0)', d:''},
    {k:'calc', t:'T ∥ ∇T × ∇P ∥ (−2,0,0) × (0,1,1) ∥ (0, 1, −1)', d:''},
    {k:'calc', t:'주곡률: 위선(반지름 1) ±1, 자오선(반지름 1) ∓1', d:'안쪽: K < 0'},
    {k:'thm',  t:'오일러: κ_n = k₁cos²45° + k₂sin²45°', d:''},
    {k:'goal', t:'(1 − 1)/2 = 0 → ①', d:''}
  ],
  concepts:[C.eulerf, C.revsurf],
  methods:[
    {name:'주방향 + 오일러 공식', steps:[
      {t:'방향', b:R`$F=(r-2)^2+z^2$ ($r=\sqrt{x^2+y^2}$)이라 하면 $(1,0,0)$에서 $\nabla F=(-2,0,0)$이고 평면의 법선은 $(0,1,1)$이다. 교선의 접선은 두 법선에 수직이므로 $T=\frac{(0,1,-1)}{\sqrt2}$이고, 이는 위선 방향 $(0,1,0)$과 자오선 방향 $(0,0,1)$ 사이의 $45^\circ$ 방향이다.`},
      {t:'주곡률', b:R`회전면에서는 위선과 자오선 방향이 주방향이다. 법선을 $\mathbf n=(-1,0,0)$(관의 바깥쪽)으로 잡으면, 자오선 원(중심 $(2,0,0)$, 반지름 1)의 곡률벡터는 $+x$ 방향이므로 $\kappa_n=-1$이고, 위선 원(중심 원점, 반지름 1)의 곡률벡터는 $-x$ 방향이므로 $\kappa_n=+1$이다.`,
       why:R`원환면 안쪽은 말안장 모양($K<0$)이라 두 주곡률의 부호가 반대예요. 정확히 $45^\circ$ 방향이면 두 값이 상쇄되어 법곡률이 0 — 점근방향이에요.`},
      {t:'답', b:R`오일러 공식에 의하여 $\kappa_n=1\cdot\frac12+(-1)\cdot\frac12=0$이므로 답은 ①이다.`}
    ]},
    {name:'헤시안 직접 (검산)', steps:[
      {t:'계산', b:R`(검산) 음함수 곡면의 법곡률은 $\kappa_n=\frac{T^THT}{|\nabla F|}$이다. $(1,0,0)$에서 $F_{yy}=-2$, $F_{zz}=2$, $F_{yz}=0$이므로 $T^THT=\frac{-2+2}2=0$이다.`}
    ]}
  ],
  answer:R`① $0$`,
  check:[R`$(1,0,0)$이 $P$ 위에 있는지: $0+0=0$ ✓.`, R`안쪽 적도의 위선 반지름 $=2-1=1$.`],
  traps:[R`법곡률을 곡선의 곡률과 혼동하면 안 돼요. 교선 자체는 곡률이 0이 아니지만 법곡률(곡면 법선 성분)은 0이에요.`]
}

};
})();
