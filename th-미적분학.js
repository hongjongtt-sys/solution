// 이론서 보강 — 미적분학 (다변수)
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['미적분학'] = {
home:{ polar:'mint/chvar' },
merge:{},
more:{
  fubini:{ways:[
    {n:'영역 다시 쓰기', f:R`$\{a\le x\le b,\ g_1(x)\le y\le g_2(x)\}$ → $\{c\le y\le d,\ h_1(y)\le x\le h_2(y)\}$`, w:'영역을 반드시 그림으로.'},
    {n:'바꿔야 하는 신호', f:R`$e^{x^2}$, $\frac{\sin x}x$, $\sin(y^2)$처럼 안쪽 적분이 불가능`, w:''},
    {n:'영역 나누기', f:R`경계가 구간마다 바뀌면 적분을 둘로`, w:''},
    {n:'적분 + 미분', f:R`$F(t)=\int_0^t\!\int_y^t g\,dx\,dy$ → 순서 바꾼 뒤 기본정리로 $F'$`, w:''}
  ]},
  jacobian:{ways:[
    {n:'극좌표', f:R`$dA=r\,dr\,d\theta$`, w:''},
    {n:'원주좌표', f:R`$dV=r\,dr\,d\theta\,dz$`, w:''},
    {n:'구면좌표', f:R`$dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$`, w:''},
    {n:'일차변환', f:R`$u=ax+by$, $v=cx+dy$ ⇒ $dx\,dy=\dfrac{du\,dv}{|ad-bc|}$`, w:''},
    {n:'역방향', f:R`$\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|=\left|\dfrac{\partial(u,v)}{\partial(x,y)}\right|^{-1}$`, w:R`$u,v$를 $x,y$로 표현하기 쉬울 때.`}
  ]},
  green:{ways:[
    {n:'넓이 공식', f:R`$|D|=\oint x\,dy=-\oint y\,dx=\frac12\oint(x\,dy-y\,dx)$`, w:''},
    {n:'구멍 있는 영역', f:R`바깥 경계 반시계 + 안쪽 경계 시계`, w:''},
    {n:'특이점 있는 장', f:R`$\oint\dfrac{-y\,dx+x\,dy}{x^2+y^2}=2\pi\times$(원점 감는 횟수)`, w:R`$Q_x=P_y$여도 원점이 안에 있으면 $0$이 아님.`}
  ]},
  consv:{ways:[
    {n:'평면', f:R`단순연결 영역에서 $P_y=Q_x$ ⇔ 보존장`, w:''},
    {n:'공간', f:R`$\nabla\times\mathbf F=\mathbf 0$ (단순연결) ⇔ 보존장`, w:''},
    {n:'퍼텐셜 찾기', f:R`$f=\int P\,dx+g(y)$, $f_y=Q$로 $g$ 결정`, w:''},
    {n:'반례', f:R`$\left(\frac{-y}{x^2+y^2},\frac x{x^2+y^2}\right)$: $P_y=Q_x$이지만 원점 주위 적분 $2\pi$`, w:''}
  ]}
},
add:{
'mint/param':[
  {k:'gaussint', nk:true, name:'가우스 적분·감마·베타 함수',
   easy:R`$\int e^{-x^2}$는 제곱해서 극좌표로 바꾸면 풀려요. 감마·베타 함수는 거듭제곱·삼각함수 적분을 한 번에 처리해요.`,
   formal:R`$\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$. $B(a,b)=\int_0^1t^{a-1}(1-t)^{b-1}dt=\dfrac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}=2\int_0^{\pi/2}\sin^{2a-1}\theta\cos^{2b-1}\theta\,d\theta$.`,
   ex:R`$\int_0^{\pi/2}\sin^4\theta\,d\theta=\frac12B\left(\frac52,\frac12\right)=\frac{3\pi}{16}$.`},
  {k:'leibniz', nk:true, name:'적분 기호 아래 미분 (라이프니츠 법칙)',
   easy:R`매개변수 $t$가 피적분함수와 적분 끝에 모두 있으면, 각각 미분해 더해요.`,
   formal:R`$\dfrac d{dt}\int_{a(t)}^{b(t)}f(x,t)\,dx=f(b,t)b'-f(a,t)a'+\int_a^b\dfrac{\partial f}{\partial t}dx$.`,
   ex:R`$F(t)=\int_0^1\frac{x^t-1}{\ln x}dx$ → $F'(t)=\frac1{t+1}$ → $F(t)=\ln(t+1)$.`}
],
'green/green':[
  {k:'stokes', nk:true, name:'스토크스 정리와 발산 정리',
   easy:R`그린 정리의 3차원 버전. 곡면 경계의 선적분 ↔ 곡면 위 회전, 닫힌 곡면의 유량 ↔ 내부 발산.`,
   formal:R`$\oint_{\partial S}\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S$. $\iint_{\partial V}\mathbf F\cdot d\mathbf S=\iiint_V\nabla\cdot\mathbf F\,dV$.`,
   ex:R`$\mathbf F=(x,y,z)$, 단위구: $\iiint3\,dV=4\pi$.`},
  {k:'lineint', nk:true, name:'선적분 기본: 스칼라·벡터',
   easy:R`곡선을 매개화해서 $dx=x'dt$ 등으로 바꾸면 일변수 적분이에요.`,
   ways:[
    {n:'스칼라 (길이 요소)', f:R`$\int_Cf\,ds=\int f(\mathbf r(t))|\mathbf r'(t)|\,dt$`, w:'방향과 무관.'},
    {n:'벡터 (일)', f:R`$\int_C\mathbf F\cdot d\mathbf r=\int\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$`, w:'방향 바꾸면 부호 반대.'},
    {n:'원 매개화', f:R`$(a\cos t,a\sin t)$, $ds=a\,dt$`, w:''}
   ]}
],
'mvcalc/lim':[
  {k:'differentiable', nk:true, name:'이변수 미분가능성: 편미분 존재 ≠ 미분가능',
   easy:R`편미분이 있어도 연속이 아닐 수 있어요. 편도함수가 연속이면 미분가능.`,
   formal:R`$f$ 미분가능 ⇔ $\dfrac{f(\mathbf a+\mathbf h)-f(\mathbf a)-\nabla f\cdot\mathbf h}{|\mathbf h|}\to0$. $C^1$ ⇒ 미분가능 ⇒ 연속, 편미분 존재.`,
   ex:R`$f=\frac{xy}{x^2+y^2}$, $f(0,0)=0$: $f_x=f_y=0$ 존재하지만 원점에서 불연속.`},
  {k:'gradient', nk:true, name:'기울기·방향도함수·연쇄법칙',
   easy:R`기울기 벡터 방향이 가장 가파른 증가 방향이고, 등위곡선과 수직이에요.`,
   formal:R`$D_{\mathbf u}f=\nabla f\cdot\mathbf u$ (최댓값 $|\nabla f|$). $\frac{d}{dt}f(x(t),y(t))=f_xx'+f_yy'$. 음함수: $\frac{dy}{dx}=-\frac{F_x}{F_y}$.`,
   ex:R`$f=x^2+y^2$의 $(1,1)$에서 최대 증가율 $2\sqrt2$.`}
],
'mvcalc/ext':[
  {k:'hessian', nk:true, name:'이변수 극값 판정 (헤시안)',
   easy:R`임계점에서 $D=f_{xx}f_{yy}-f_{xy}^2$의 부호로 극대·극소·안장점을 가려요.`,
   formal:R`$D>0$, $f_{xx}>0$ 극소; $D>0$, $f_{xx}<0$ 극대; $D<0$ 안장점; $D=0$ 판정 불가.`,
   ex:R`$f=x^3-3x+y^2$: $(1,0)$ 극소, $(-1,0)$ 안장점.`},
  {k:'lagrange', nk:true, name:'라그랑주 승수법',
   easy:R`조건 $g=c$ 위에서 최대·최소는 두 기울기가 평행한 점에서 생겨요.`,
   formal:R`$\nabla f=\lambda\nabla g$, $g=c$를 연립. 경계가 있으면 끝점도 비교.`,
   ex:R`$x^2+y^2=1$에서 $x+y$의 최댓값 $\sqrt2$ ($x=y=\frac1{\sqrt2}$).`}
]
}
};
})();
