// 이론서 보강 — 미분기하학
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['미분기하학'] = {
home:{ fundform:'fund/fform', eulerf:'fund/fform' },
merge:{},
more:{
  kformula:{ways:[
    {n:'단위속력', f:R`$\kappa=|\alpha''|$, $\tau=-\mathbf B'\cdot\mathbf N$`, w:R`호의 길이로 매개화되어 있을 때.`},
    {n:'일반 매개변수', f:R`$\kappa=\dfrac{|\alpha'\times\alpha''|}{|\alpha'|^3}$, $\tau=\dfrac{(\alpha'\times\alpha'')\cdot\alpha'''}{|\alpha'\times\alpha''|^2}$`, w:'가장 많이 쓰는 기본형.'},
    {n:R`평면 $y=f(x)$`, f:R`$\kappa=\dfrac{|f''|}{(1+f'^2)^{3/2}}$`, w:''},
    {n:'평면 매개곡선', f:R`$\kappa=\dfrac{|x'y''-x''y'|}{(x'^2+y'^2)^{3/2}}$`, w:R`절댓값을 떼면 부호 있는 곡률.`},
    {n:R`극곡선 $r=r(\theta)$`, f:R`$\kappa=\dfrac{|r^2+2r'^2-rr''|}{(r^2+r'^2)^{3/2}}$`, w:''},
    {n:'원형 나선', f:R`$(a\cos t,a\sin t,bt)$: $\kappa=\dfrac a{a^2+b^2}$, $\tau=\dfrac b{a^2+b^2}$`, w:'검산용.'}
  ]},
  fundform:{ways:[
    {n:R`가우스·평균곡률 ($e,f,g$: 제2기본형식)`, f:R`$K=\dfrac{eg-f^2}{EG-F^2}$, $H=\dfrac{eG-2fF+gE}{2(EG-F^2)}$`, w:''},
    {n:'주곡률', f:R`$\kappa_{1,2}=H\pm\sqrt{H^2-K}$; $F=f=0$이면 $\kappa_1=\frac eE$, $\kappa_2=\frac gG$`, w:'좌표곡선이 곡률선일 때.'},
    {n:R`그래프 $z=f(x,y)$`, f:R`$K=\dfrac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}$`, w:R`임계점에서는 $K=\det(\text{헤시안})$.`},
    {n:'제1기본형식만으로 (F=0)', f:R`$K=-\dfrac1{2\sqrt{EG}}\left[\left(\dfrac{E_v}{\sqrt{EG}}\right)_v+\left(\dfrac{G_u}{\sqrt{EG}}\right)_u\right]$`, w:R`놀라운 정리: $K$는 내재적. $E=1$, $G=g(u)^2$이면 $K=-\frac{g''}{g}$.`}
  ]},
  gaussbonnet:{ways:[
    {n:'영역 (경계 있음)', f:R`$\iint_RK\,dA+\oint_{\partial R}\kappa_g\,ds+\sum\theta_i=2\pi\chi(R)$`, w:R`$\theta_i$는 꼭짓점의 외각. 원판 모양이면 $\chi=1$.`},
    {n:'닫힌 곡면', f:R`$\iint_SK\,dA=2\pi\chi(S)=4\pi(1-g)$`, w:R`구 $4\pi$, 토러스 $0$.`},
    {n:'측지삼각형', f:R`내각의 합 $=\pi+\iint_TK\,dA$`, w:R`구면삼각형 넓이 $=$ (내각합 $-\pi$)$\cdot r^2$.`}
  ]},
  meusnier:{ways:[
    {n:'분해', f:R`$\kappa^2=\kappa_n^2+\kappa_g^2$`, w:''},
    {n:'법곡률', f:R`$\kappa_n=\alpha''\cdot\mathbf U=\mathrm{II}(\mathbf T,\mathbf T)$`, w:R`단위속력, $\mathbf U$: 곡면 단위법벡터.`},
    {n:'측지곡률', f:R`$\kappa_g=\alpha''\cdot(\mathbf U\times\mathbf T)$`, w:R`측지선 ⇔ $\kappa_g=0$.`},
    {n:'뫼니에', f:R`$\kappa\cos\theta=\kappa_n$ ($\theta$: 주법선 $\mathbf N$과 $\mathbf U$ 사이 각)`, w:''}
  ]}
},
add:{
'curve/frenet':[
  {k:'helix', nk:true, name:'곡선의 판정: 평면곡선·일반나선·원',
   easy:R`$\kappa$, $\tau$만 보고 곡선 모양을 알 수 있어요.`,
   ways:[
    {n:'평면곡선', f:R`$\tau\equiv0$ ⇔ 평면 위`, w:''},
    {n:'원', f:R`$\tau=0$, $\kappa=$상수 ⇔ 반지름 $\frac1\kappa$인 원(의 일부)`, w:''},
    {n:'원형 나선', f:R`$\kappa$, $\tau$ 모두 $0$ 아닌 상수`, w:''},
    {n:'일반나선 (랑크레)', f:R`$\dfrac\tau\kappa=$상수 ⇔ 접선이 고정 방향과 일정한 각`, w:''},
    {n:'구면 곡선', f:R`반지름 $r$ 구 위 ⇔ $\rho^2+(\rho'\sigma)^2=r^2$ ($\rho=\frac1\kappa$, $\sigma=\frac1\tau$)`, w:''}
   ]}
],
'curve/plane':[
  {k:'rotindex', nk:true, name:'회전수 정리·등주부등식',
   easy:R`단순닫힌 평면곡선은 접선이 정확히 한 바퀴 돌아요. 둘레가 같으면 원이 가장 넓어요.`,
   formal:R`단순닫힌곡선: $\oint\kappa_s\,ds=\pm2\pi$. 등주부등식: $L^2\ge4\pi A$ (등호 ⇔ 원). 4정점 정리: 볼록 닫힌곡선의 곡률은 극값을 $4$개 이상 가진다.`,
   ex:R`타원 $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$의 전곡률 $2\pi$.`}
],
'fund/fform':[
  {k:'pointtype', nk:true, name:'곡면의 점 분류와 점근방향',
   easy:R`$K$의 부호로 점 모양이 정해져요. 법곡률이 $0$인 방향이 점근방향이에요.`,
   ways:[
    {n:'타원점', f:R`$K>0$ (구, 타원면)`, w:'점근방향 없음.'},
    {n:'쌍곡점', f:R`$K<0$ (안장)`, w:R`점근방향 2개: $e\,du^2+2f\,du\,dv+g\,dv^2=0$.`},
    {n:'포물점', f:R`$K=0$, $H\ne0$ (원기둥)`, w:''},
    {n:'평면점', f:R`$\kappa_1=\kappa_2=0$`, w:''},
    {n:'배꼽점', f:R`$\kappa_1=\kappa_2$ ($H^2=K$)`, w:'구는 모든 점이 배꼽점.'}
   ]},
  {k:'isometry', nk:true, name:'국소 등장사상과 펼칠 수 있는 곡면',
   easy:R`제1기본형식이 같으면 길이·각·넓이·$K$가 같아요. 원기둥·원뿔은 평면으로 펼쳐져요($K=0$).`,
   formal:R`$E,F,G$가 같으면 국소 등장. 등장 ⇒ $K$ 보존 (놀라운 정리). 역은 일반적으로 거짓.`,
   ex:R`현수면과 나선면은 국소 등장 (둘 다 $H=0$).`}
],
'gauss/gb':[
  {k:'eulerchar', nk:true, name:'오일러 지표 표',
   easy:R`가우스–보네의 오른쪽 $2\pi\chi$를 바로 쓰기 위한 표예요.`,
   ways:[
    {n:'구', f:R`$\chi=2$`, w:''},
    {n:'토러스', f:R`$\chi=0$`, w:''},
    {n:R`종수 $g$ 곡면`, f:R`$\chi=2-2g$`, w:''},
    {n:'원판(단순연결 영역)', f:R`$\chi=1$`, w:''},
    {n:'고리(원환)', f:R`$\chi=0$`, w:''},
    {n:'다면체 분할', f:R`$\chi=V-E+F$`, w:''}
   ]}
],
'gauss/geod':[
  {k:'clairaut', nk:true, name:'측지선의 예와 클레로 정리',
   easy:R`평면의 직선, 구의 대원, 원기둥의 나선이 측지선. 회전면에서는 "반지름 × 자오선과의 사잇각 사인"이 보존돼요.`,
   formal:R`회전면 측지선: $r\cos\psi=$ 상수 ($\psi$: 위선과 이루는 각). 자오선은 항상 측지선, 위선은 $r'=0$인 곳만 측지선.`,
   ex:R`구의 적도는 측지선, 다른 위선은 아님.`}
]
}
};
})();
