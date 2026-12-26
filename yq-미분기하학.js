// 예상문항 — 미분기하학 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['미분기하학'] || {};
window.YQ = window.YQ || {};
window.YQ['미분기하학'] = [

// ═════════════ 곡선론 › 곡률·비틀림률 ═════════════
{cat:'curve', sub:'frenet', kind:'기입형', pts:2, cards:[],
 title:R`나선 $(3\cos t,3\sin t,4t)$의 $\kappa+\tau$`,
 problem:R`곡선 $\alpha(t)=(3\cos t,\ 3\sin t,\ 4t)$의 곡률을 $\kappa$, 비틀림률을 $\tau$라 할 때, $\kappa+\tau$의 값을 구하시오. [2점]`,
 idea:R`원기둥 나선 $(a\cos t,a\sin t,bt)$: $\kappa=\frac{a}{a^2+b^2}=\frac3{25}$, $\tau=\frac{b}{a^2+b^2}=\frac4{25}$ → $\frac7{25}$.`,
 flow:[{k:'thm',t:'κ = a/(a²+b²), τ = b/(a²+b²)',d:''},{k:'calc',t:'a = 3, b = 4, a²+b² = 25',d:''},{k:'goal',t:'7/25',d:''}],
 concepts:[C.kformula],
 methods:[
  {name:'일반 매개변수 공식', steps:[
   {t:'미분', b:R`$\alpha'=(-3\sin t,3\cos t,4)$이므로 $|\alpha'|=5$이고, $\alpha''=(-3\cos t,-3\sin t,0)$, $\alpha'''=(3\sin t,-3\cos t,0)$이다.`},
   {t:'외적', b:R`$\alpha'\times\alpha''=(12\sin t,-12\cos t,9)$의 크기는 $15$이므로 $\kappa=\frac{|\alpha'\times\alpha''|}{|\alpha'|^3}=\frac{15}{125}=\frac3{25}$이다.`},
   {t:'비틀림률', b:R`$(\alpha'\times\alpha'')\cdot\alpha'''=36\sin^2t+36\cos^2t=36$이므로 $\tau=\frac{36}{15^2}=\frac{36}{225}=\frac4{25}$이다. 따라서 $\kappa+\tau=\frac7{25}$이다.`}
  ]}
 ],
 answer:R`$\dfrac{7}{25}$`,
 check:[R`$\kappa/\tau=a/b=3/4$ 일정 → 일반나선 ✓`],
 traps:[R`$\kappa=\frac1a$(원)로 착각하지 않기.`]},

{cat:'curve', sub:'frenet', kind:'서술형', pts:4, cards:['helix'],
 title:R`$\alpha(t)=(t,t^2,\frac23t^3)$은 일반나선`,
 problem:R`곡선 $\alpha(t)=\left(t,\ t^2,\ \tfrac23t^3\right)$에 대하여 다음 물음에 답하시오. [4점]

(1) 곡률 $\kappa(t)$와 비틀림률 $\tau(t)$를 구하시오.
(2) $\alpha$가 일반나선(general helix)임을 보이시오.`,
 idea:R`$|\alpha'|=1+2t^2$, $\alpha'\times\alpha''=(4t^2,-4t,2)$, 크기 $2(1+2t^2)$. $\kappa=\tau=\frac{2}{(1+2t^2)^2}$ → $\frac\tau\kappa=1$ 상수 → 랑크레 정리로 일반나선.`,
 flow:[{k:'calc',t:'|α′| = 1 + 2t²',d:''},{k:'calc',t:'α′ × α″ = (4t², −4t, 2), 크기 2(1+2t²)',d:''},{k:'calc',t:'κ = τ = 2/(1+2t²)²',d:''},{k:'thm',t:'τ/κ 상수 ⟺ 일반나선 (랑크레)',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.kformula, C.frenet],
 methods:[
  {name:'공식 + 랑크레 정리', steps:[
   {t:'(1)', b:R`(1) $\alpha'=(1,2t,2t^2)$이므로 $|\alpha'|=\sqrt{1+4t^2+4t^4}=1+2t^2$이고, $\alpha''=(0,2,4t)$, $\alpha'''=(0,0,4)$이다. $\alpha'\times\alpha''=(4t^2,-4t,2)$의 크기는 $2(1+2t^2)$이므로
$$\kappa=\frac{2(1+2t^2)}{(1+2t^2)^3}=\frac{2}{(1+2t^2)^2},\qquad\tau=\frac{(\alpha'\times\alpha'')\cdot\alpha'''}{|\alpha'\times\alpha''|^2}=\frac{8}{4(1+2t^2)^2}=\frac{2}{(1+2t^2)^2}$$이다.`},
   {t:'(2)', b:R`(2) $\frac\tau\kappa=1$로 상수이다. 랑크레 정리에 의하면 곡률이 0이 아닌 곡선이 일반나선인 것은 $\frac\tau\kappa$가 상수인 것과 동치이므로, $\alpha$는 일반나선이다.`, why:R`일반나선은 접선이 한 고정 방향과 일정한 각을 이루는 곡선이에요. 여기선 $\mathbf u=\frac1{\sqrt2}(1,0,1)$과 $\mathbf T\cdot\mathbf u=\frac{1+2t^2}{\sqrt2(1+2t^2)}=\frac1{\sqrt2}$로 직접 확인돼요.`}
  ]}
 ],
 answer:R`(1) $\kappa=\tau=\dfrac{2}{(1+2t^2)^2}$ (2) $\tau/\kappa=1$ 상수이므로 일반나선`,
 half:[R`**$|\alpha'|=1+2t^2$와 외적**.`, R`**$\tau/\kappa$ 상수 → 일반나선**.`],
 traps:[R`$|\alpha'|$를 완전제곱으로 정리하지 않으면 계산이 매우 복잡해져요.`]},

// ═════════════ 곡선론 › 평면곡선 ═════════════
{cat:'curve', sub:'plane', kind:'기입형', pts:2, cards:[],
 title:R`$y=x^3$의 $(1,1)$에서 접촉원의 반지름`,
 problem:R`곡선 $y=x^3$의 점 $(1,1)$에서의 접촉원(osculating circle)의 반지름을 구하시오. [2점]`,
 idea:R`$\kappa=\frac{|y''|}{(1+y'^2)^{3/2}}=\frac{6}{10\sqrt{10}}$ → 반지름 $\frac1\kappa=\frac{10\sqrt{10}}6=\frac{5\sqrt{10}}3$.`,
 flow:[{k:'calc',t:'y′ = 3, y″ = 6',d:''},{k:'calc',t:'κ = 6/10^{3/2}',d:''},{k:'goal',t:'ρ = 5√10/3',d:''}],
 concepts:[C.planek],
 methods:[
  {name:'그래프 곡률 공식', steps:[
   {t:'계산', b:R`그래프 $y=f(x)$의 곡률은 $\kappa=\frac{|f''|}{(1+f'^2)^{3/2}}$이고, $x=1$에서 $f'=3$, $f''=6$이므로 $\kappa=\frac{6}{10\sqrt{10}}$이다. 따라서 접촉원의 반지름은 $\rho=\frac1\kappa=\frac{10\sqrt{10}}{6}=\frac{5\sqrt{10}}3$이다.`}
  ]}
 ],
 answer:R`$\dfrac{5\sqrt{10}}{3}$`,
 check:[R`$(1+y'^2)^{3/2}$의 지수 $\frac32$.`],
 traps:[R`곡률과 반지름(역수) 혼동.`]},

{cat:'curve', sub:'plane', kind:'서술형', pts:4, cards:['rotindex'],
 title:R`단순닫힌곡선의 전곡률과 등주부등식(타원)`,
 problem:R`타원 $C:\ \dfrac{x^2}{4}+y^2=1$을 양의 방향으로 한 번 도는 곡선으로 보자. 다음 물음에 답하시오. [4점]

(1) $C$의 부호 있는 곡률 $\kappa$에 대해 $\displaystyle\oint_C\kappa\,ds$의 값을 구하고 그 이유를 쓰시오.
(2) 등주부등식을 이용하여 $C$의 길이 $L$이 $2\sqrt2\,\pi$ 이상임을 보이시오.`,
 idea:R`(1) 단순닫힌곡선의 회전수 1 → $\oint\kappa\,ds=2\pi$. (2) 넓이 $A=\pi\cdot2\cdot1=2\pi$, $L^2\ge4\pi A=8\pi^2$ → $L\ge2\sqrt2\pi$.`,
 flow:[{k:'thm',t:'회전수 정리: 단순닫힌곡선 ∮κ ds = ±2π',d:''},{k:'calc',t:'양의 방향 → 2π',d:''},{k:'thm',t:'등주부등식 L² ≥ 4πA',d:''},{k:'calc',t:'A = 2π → L² ≥ 8π²',d:''},{k:'goal',t:'L ≥ 2√2 π',d:''}],
 concepts:[C.polark],
 methods:[
  {name:'회전수 정리 + 등주부등식', steps:[
   {t:'(1)', b:R`(1) 접선이 이루는 각을 $\theta$라 하면 $\kappa=\frac{d\theta}{ds}$이므로 $\oint\kappa\,ds$는 접선이 한 바퀴 동안 회전한 총각이다. 호프의 회전수 정리에 의하여 단순닫힌곡선의 회전수는 $\pm1$이고, 양의 방향이면 $\oint_C\kappa\,ds=2\pi$이다.`},
   {t:'(1) 확인', b:R`(확인) $\alpha=(2\cos t,\sin t)$로 매개화하면 $\kappa\,ds=\frac{2}{4\sin^2t+\cos^2t}dt$이고 $\int_0^{2\pi}\frac{2\,dt}{4\sin^2t+\cos^2t}=2\pi$이다.`, why:R`$\int_0^{2\pi}\frac{dt}{a^2\sin^2t+b^2\cos^2t}=\frac{2\pi}{ab}$를 쓰면 $2\cdot\frac{2\pi}{2}=2\pi$.`},
   {t:'(2)', b:R`(2) 타원의 넓이는 $A=\pi ab=2\pi$이다. 등주부등식 $L^2\ge4\pi A=8\pi^2$에 의하여 $L\ge2\sqrt2\pi$이다(등호는 원일 때만 성립하므로 실제로는 $L>2\sqrt2\pi$이다).`}
  ]}
 ],
 answer:R`(1) $2\pi$ (회전수 정리) (2) $L^2\ge4\pi\cdot2\pi$ → $L\ge2\sqrt2\pi$`,
 half:[R`**회전수 정리로 $2\pi$**.`, R`**$A=2\pi$와 등주부등식**.`],
 traps:[R`전곡률을 길이와 연결하려 하지 말기. 모양과 무관하게 $2\pi$예요.`]},

// ═════════════ 곡선론 › 곡선의 합동 ═════════════
{cat:'curve', sub:'congr', kind:'기입형', pts:2, cards:[],
 title:R`$\kappa=2,\ \tau=0$인 닫힌 단위속력곡선의 길이`,
 problem:R`단위속력곡선 $\beta(s)$의 곡률이 항상 $2$, 비틀림률이 항상 $0$이다. $\beta$가 닫힌곡선일 때, 한 바퀴의 길이를 구하시오. [2점]`,
 idea:R`$\tau=0$ → 평면곡선, $\kappa=2$ 상수 → 반지름 $\frac12$인 원(곡선론의 기본정리) → 둘레 $\pi$.`,
 flow:[{k:'thm',t:'τ = 0 → 평면곡선',d:''},{k:'thm',t:'곡선론 기본정리: κ, τ가 같으면 합동',d:''},{k:'calc',t:'반지름 1/κ = 1/2인 원',d:''},{k:'goal',t:'π',d:''}],
 concepts:[C.congr],
 methods:[
  {name:'기본정리', steps:[
   {t:'식별', b:R`반지름이 $\frac12$인 원은 $\kappa=2$, $\tau=0$이다. 곡선론의 기본정리에 의하여 곡률과 비틀림률이 같은 단위속력곡선은 강체운동으로 겹쳐지므로 $\beta$는 이 원과 합동이다. 따라서 한 바퀴의 길이는 $2\pi\cdot\frac12=\pi$이다.`}
  ]}
 ],
 answer:R`$\pi$`,
 check:[R`반지름 = $1/\kappa$.`],
 traps:[R`반지름을 2로 착각하면 $4\pi$.`]},

{cat:'curve', sub:'congr', kind:'서술형', pts:4, cards:[],
 title:R`$(t,\cos t,\sin t)$와 $(\cos t,\sin t,t)$의 합동`,
 problem:R`두 곡선 $\alpha(t)=(\cos t,\sin t,t)$, $\beta(t)=(t,\cos t,\sin t)$에 대하여 다음 물음에 답하시오. [4점]

(1) 두 곡선의 곡률과 비틀림률을 각각 구하시오.
(2) 두 곡선이 합동임을 곡선론의 기본정리로 설명하고, $\beta=M\alpha$를 만족하는 회전행렬 $M$을 구하시오.`,
 idea:R`둘 다 $\kappa=\tau=\frac12$, 같은 속력 $\sqrt2$ → 기본정리로 합동. 좌표의 순환치환 $(x,y,z)\mapsto(z,x,y)$, $\det=1$인 회전.`,
 flow:[{k:'calc',t:'둘 다 |α′| = √2, κ = τ = 1/2',d:''},{k:'thm',t:'곡선론 기본정리: 강체운동으로 겹침',d:''},{k:'calc',t:'M = [[0,0,1],[1,0,0],[0,1,0]], det 1',d:''},{k:'goal',t:'β = Mα',d:''}],
 concepts:[C.congr, C.kformula],
 methods:[
  {name:'불변량 비교', steps:[
   {t:'(1) α', b:R`(1) $\alpha'=(-\sin t,\cos t,1)$이므로 $|\alpha'|=\sqrt2$이고, $\alpha'\times\alpha''=(\sin t,-\cos t,1)$의 크기는 $\sqrt2$이다. 따라서 $\kappa=\frac{\sqrt2}{2\sqrt2}=\frac12$이고, $(\alpha'\times\alpha'')\cdot\alpha'''=1$이므로 $\tau=\frac12$이다.`},
   {t:'(1) β', b:R`$\beta'=(1,-\sin t,\cos t)$, $\beta''=(0,-\cos t,-\sin t)$, $\beta'''=(0,\sin t,-\cos t)$이다. $\beta'\times\beta''=(1,\sin t,-\cos t)$의 크기는 $\sqrt2$이므로 $\kappa=\frac12$이고, $(\beta'\times\beta'')\cdot\beta'''=1$이므로 $\tau=\frac12$이다.`},
   {t:'(2)', b:R`(2) 두 곡선은 속력이 $\sqrt2$로 같고 대응하는 점에서 $\kappa$, $\tau$가 같으므로, 곡선론의 기본정리에 의하여 강체운동으로 겹쳐진다. $M=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$이라 하면 $M\alpha=(t,\cos t,\sin t)=\beta$이고 $M^TM=I$, $\det M=1$이므로 $M$은 회전행렬이다.`, why:R`비틀림률의 부호까지 같아야 회전으로 겹쳐요. 반사($\det=-1$)이면 $\tau$의 부호가 바뀌어요.`}
  ]}
 ],
 answer:R`(1) 둘 다 $\kappa=\tau=\frac12$ (2) $M=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$`,
 half:[R`**두 곡선의 $\kappa,\tau$**.`, R`**기본정리 + $\det M=1$**.`],
 traps:[R`$(x,y,z)\mapsto(z,y,x)$처럼 두 좌표만 바꾸면 반사라 $\tau$ 부호가 바뀌어요.`]},

// ═════════════ 곡면의 기본형식 › 회전면 ═════════════
{cat:'fund', sub:'rev', kind:'기입형', pts:2, cards:[],
 title:R`원환면의 가장 바깥 점에서 가우스곡률`,
 problem:R`중심원의 반지름이 $3$, 관의 반지름이 $1$인 원환면(torus) $X(u,v)=((3+\cos u)\cos v,\ (3+\cos u)\sin v,\ \sin u)$의 가장 바깥쪽 점($u=0$)에서의 가우스곡률을 구하시오. [2점]`,
 idea:R`$K=\frac{\cos u}{r(R+r\cos u)}$ → $u=0$: $\frac{1}{1\cdot4}=\frac14$. (주곡률 $1$과 $\frac14$의 곱)`,
 flow:[{k:'thm',t:'K = cos u / (r(R + r cos u))',d:''},{k:'calc',t:'u = 0: 1/(1·4)',d:''},{k:'goal',t:'1/4',d:''}],
 concepts:[C.revsurf, C.tube],
 methods:[
  {name:'주곡률의 곱', steps:[
   {t:'주곡률', b:R`원환면에서 자오선(관의 단면) 방향의 주곡률은 $\frac1r=1$이고, 위선 방향의 주곡률은 $\frac{\cos u}{R+r\cos u}$로 $u=0$에서 $\frac14$이다. 따라서 $K=1\cdot\frac14=\frac14$이다.`, why:R`바깥쪽 점은 두 방향 모두 같은 쪽으로 휘어 타원점($K>0$), 안쪽 점은 안장 모양($K<0$)이에요.`}
  ]}
 ],
 answer:R`$\dfrac14$`,
 check:[R`안쪽 점($u=\pi$): $\frac{-1}{1\cdot2}=-\frac12$.`],
 traps:[R`위선 방향 곡률을 $\frac{1}{R}=\frac13$로 잡는 실수. 위선 반지름은 $R+r=4$.`]},

{cat:'fund', sub:'rev', kind:'서술형', pts:4, cards:[],
 title:R`현수면의 가우스곡률·평균곡률·전곡률`,
 problem:R`현수면 $X(u,v)=(\cosh v\cos u,\ \cosh v\sin u,\ v)$ ($0\le u<2\pi$, $v\in\mathbb{R}$)에 대하여 다음 물음에 답하시오. [4점]

(1) 가우스곡률 $K$와 평균곡률 $H$를 구하시오.
(2) $\displaystyle\iint K\,dA$를 구하시오.`,
 idea:R`$E=G=\cosh^2v$, $F=0$, $L=-1$, $N=1$, $M=0$ → $K=-\frac1{\cosh^4v}$, $H=0$(극소곡면). $dA=\cosh^2v\,du\,dv$ → $\int_0^{2\pi}\int_{-\infty}^\infty-\mathrm{sech}^2v\,dv\,du=-4\pi$.`,
 flow:[{k:'calc',t:'E = G = cosh²v, F = 0',d:''},{k:'calc',t:'L = −1, M = 0, N = 1',d:'n = (cos u, sin u, −sinh v)/cosh v'},{k:'calc',t:'K = −1/cosh⁴v, H = 0',d:''},{k:'calc',t:'∫∫ −sech²v du dv',d:''},{k:'goal',t:'−4π',d:''}],
 concepts:[C.minimal, C.fundform, C.revK],
 methods:[
  {name:'기본형식', steps:[
   {t:'제1기본형식', b:R`$X_u=(-\cosh v\sin u,\cosh v\cos u,0)$, $X_v=(\sinh v\cos u,\sinh v\sin u,1)$이므로 $E=\cosh^2v$, $F=0$, $G=\sinh^2v+1=\cosh^2v$이다.`},
   {t:'제2기본형식', b:R`단위법선은 $\mathbf n=\frac{X_u\times X_v}{|X_u\times X_v|}=\frac{(\cos u,\sin u,-\sinh v)}{\cosh v}$이다. $X_{uu}=(-\cosh v\cos u,-\cosh v\sin u,0)$이므로 $L=-1$, $X_{uv}\cdot\mathbf n=0$이므로 $M=0$, $X_{vv}=(\cosh v\cos u,\cosh v\sin u,0)$이므로 $N=1$이다.`},
   {t:'(1)', b:R`(1) 따라서
$$K=\frac{LN-M^2}{EG-F^2}=-\frac{1}{\cosh^4v},\qquad H=\frac{EN-2FM+GL}{2(EG-F^2)}=\frac{\cosh^2v-\cosh^2v}{2\cosh^4v}=0$$이다.`, why:R`$H=0$인 곡면이 극소곡면이에요. 현수면은 비누막처럼 넓이가 극소인 곡면이에요.`},
   {t:'(2)', b:R`(2) $dA=\sqrt{EG-F^2}\,du\,dv=\cosh^2v\,du\,dv$이므로
$$\iint K\,dA=\int_0^{2\pi}\int_{-\infty}^{\infty}-\mathrm{sech}^2v\,dv\,du=2\pi\cdot(-2)=-4\pi$$이다.`}
  ]},
  {name:'가우스 사상 (2)', steps:[
   {t:'넓이', b:R`(검산) 가우스 사상은 현수면을 단위구면에서 두 극점을 뺀 부분 위로 일대일 대응시키고 $K<0$이므로, $\iint K\,dA=-4\pi$이다.`}
  ]}
 ],
 answer:R`(1) $K=-\dfrac1{\cosh^4v}$, $H=0$ (2) $-4\pi$`,
 half:[R`**$E,F,G$와 $L,M,N$**.`, R`**$K$, $H$ 정리**.`],
 traps:[R`법벡터 방향에 따라 $L,N$의 부호가 바뀌어도 $K$는 같고 $H=0$도 그대로예요.`]},

// ═════════════ 곡면의 기본형식 › 기본형식·가우스곡률 ═════════════
{cat:'fund', sub:'fform', kind:'기입형', pts:2, cards:['pointtype'],
 title:R`$z=x^2-3y^2$의 원점에서 가우스곡률`,
 problem:R`곡면 $z=x^2-3y^2$의 원점에서의 가우스곡률을 구하시오. [2점]`,
 idea:R`그래프 곡면, 원점에서 $f_x=f_y=0$ → $K=f_{xx}f_{yy}-f_{xy}^2=2\cdot(-6)=-12$ (쌍곡점).`,
 flow:[{k:'thm',t:'K = (f_xx f_yy − f_xy²)/(1+f_x²+f_y²)²',d:''},{k:'calc',t:'원점: 2·(−6) − 0',d:''},{k:'goal',t:'−12',d:''}],
 concepts:[C.monge],
 methods:[
  {name:'몽주 공식', steps:[
   {t:'계산', b:R`$z=f(x,y)$의 가우스곡률은 $K=\frac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}$이다. 원점에서 $f_x=f_y=0$이므로 분모는 1이고, $f_{xx}=2$, $f_{yy}=-6$, $f_{xy}=0$이므로 $K=-12$이다. $K<0$이므로 원점은 쌍곡점(안장점)이다.`}
  ]}
 ],
 answer:R`$-12$`,
 check:[R`점근방향: $2dx^2-6dy^2=0$ → $dy=\pm\frac{dx}{\sqrt3}$.`],
 traps:[R`$f_{yy}=-6$의 부호.`]},

{cat:'fund', sub:'fform', kind:'서술형', pts:4, cards:['pointtype'],
 title:R`$z=xy$의 원점에서 기본형식, $K$, $H$, 점근방향`,
 problem:R`곡면 $X(u,v)=(u,\ v,\ uv)$에 대하여 다음 물음에 답하시오. [4점]

(1) 원점에서 제1기본형식과 제2기본형식의 계수 $E,F,G,L,M,N$을 구하고, 가우스곡률과 평균곡률을 구하시오.
(2) 원점에서의 점근방향(법곡률이 $0$인 방향)을 모두 구하시오.`,
 idea:R`원점: $E=G=1$, $F=0$, $L=N=0$, $M=1$ → $K=-1$, $H=0$. 점근방향: $2\,du\,dv=0$ → $u$축, $v$축 방향.`,
 flow:[{k:'calc',t:'X_u = (1,0,v), X_v = (0,1,u)',d:''},{k:'calc',t:'원점: E=G=1, F=0, n = (0,0,1)',d:''},{k:'calc',t:'L = N = 0, M = 1',d:''},{k:'calc',t:'K = −1, H = 0',d:''},{k:'goal',t:'II = 2 du dv = 0 → du = 0 또는 dv = 0',d:''}],
 concepts:[C.fundform, C.eulerf],
 methods:[
  {name:'기본형식', steps:[
   {t:'(1) 제1', b:R`(1) $X_u=(1,0,v)$, $X_v=(0,1,u)$이므로 원점에서 $E=1$, $F=0$, $G=1$이다.`},
   {t:'(1) 제2', b:R`원점에서 단위법선은 $(0,0,1)$이고 $X_{uu}=0$, $X_{uv}=(0,0,1)$, $X_{vv}=0$이므로 $L=0$, $M=1$, $N=0$이다. 따라서 $K=\frac{0-1}{1}=-1$, $H=\frac{0-0+0}{2}=0$이다.`},
   {t:'(2)', b:R`(2) 방향 $(du,dv)$의 법곡률은 $\kappa_n=\frac{\mathrm{II}}{\mathrm I}=\frac{2\,du\,dv}{du^2+dv^2}$이고, 이것이 0인 것은 $du=0$ 또는 $dv=0$인 것과 동치이다. 따라서 점근방향은 $X_u=(1,0,0)$, $X_v=(0,1,0)$ 방향(두 좌표축 방향)이다.`, why:R`곡면이 두 축을 실제로 포함해요($z=xy$에서 $x=0$이나 $y=0$이면 $z=0$). 곡면 위 직선은 점근곡선이에요.`}
  ]}
 ],
 answer:R`(1) $E=G=1, F=0, L=N=0, M=1$; $K=-1$, $H=0$ (2) $(1,0,0)$, $(0,1,0)$ 방향`,
 half:[R`**여섯 계수**.`, R`**$II=0$으로 점근방향**.`],
 traps:[R`$z=xy$를 $45°$ 회전하면 $z=\frac12(x^2-y^2)$와 같은 곡면이라 점근방향도 회전해요. 좌표계 확인.`]},

// ═════════════ 가우스·측지곡률 › 가우스-보네 ═════════════
{cat:'gauss', sub:'gb', kind:'기입형', pts:2, cards:['eulerchar'],
 title:R`종수 2인 닫힌곡면의 전곡률`,
 problem:R`종수(genus)가 $2$인 향이 있는 닫힌곡면(구멍이 두 개인 도넛 모양) $S$에 대하여 $\displaystyle\iint_S K\,dA$의 값을 구하시오. [2점]`,
 idea:R`가우스–보네: $\iint K\,dA=2\pi\chi$, $\chi=2-2g=-2$ → $-4\pi$.`,
 flow:[{k:'thm',t:'∬K dA = 2πχ(S)',d:''},{k:'calc',t:'χ = 2 − 2g = −2',d:''},{k:'goal',t:'−4π',d:''}],
 concepts:[C.gaussbonnet],
 methods:[
  {name:'가우스–보네', steps:[
   {t:'계산', b:R`가우스–보네 정리에 의하여 $\iint_SK\,dA=2\pi\chi(S)=2\pi(2-2g)=2\pi(2-2\cdot2)=-4\pi$이다.`, why:R`곡면을 어떻게 구부려도 전곡률은 위상(구멍 수)에만 의존해요.`}
  ]}
 ],
 answer:R`$-4\pi$`,
 check:[R`구면 $4\pi$, 원환면 $0$.`],
 traps:[R`$\chi=2-g$로 잘못 쓰지 않기.`]},

{cat:'gauss', sub:'gb', kind:'서술형', pts:4, cards:['eulerchar'],
 title:R`측지삼각형: 단위구면의 넓이와 음곡률 곡면의 내각 합`,
 problem:R`가우스–보네 정리를 이용하여 다음 물음에 답하시오. [4점]

(1) 단위구면 위의 측지삼각형의 세 내각이 $\dfrac\pi2,\ \dfrac\pi2,\ \dfrac\pi3$일 때, 이 삼각형의 넓이를 구하시오.
(2) 가우스곡률이 항상 음수인 곡면 위의 측지삼각형의 내각의 합은 $\pi$보다 작음을 보이시오.`,
 idea:R`측지삼각형: $\iint_TK\,dA=(\theta_1+\theta_2+\theta_3)-\pi$ (측지곡률 0). (1) $K=1$ → 넓이 $=\frac{4\pi}3-\pi=\frac\pi3$. (2) 좌변 $<0$ → 내각 합 $<\pi$.`,
 flow:[{k:'thm',t:'∬K dA + ∫κ_g ds + Σ(π − θᵢ) = 2π',d:''},{k:'calc',t:'측지선: κ_g = 0 → ∬K = Σθᵢ − π',d:''},{k:'calc',t:'(1) K = 1: 4π/3 − π',d:''},{k:'goal',t:'π/3 / 내각 합 < π',d:''}],
 concepts:[C.gaussbonnet, C.geodesic],
 methods:[
  {name:'국소 가우스–보네', steps:[
   {t:'식', b:R`단순연결 영역 $T$에 대한 가우스–보네 정리는
$$\iint_TK\,dA+\int_{\partial T}\kappa_g\,ds+\sum(\pi-\theta_i)=2\pi$$이다. 변이 측지선이면 $\kappa_g=0$이므로 $\iint_TK\,dA=\sum\theta_i-\pi$이다.`},
   {t:'(1)', b:R`(1) 단위구면에서 $K=1$이므로 넓이는 $\frac\pi2+\frac\pi2+\frac\pi3-\pi=\frac\pi3$이다.`, why:R`구면에서는 내각 합이 $\pi$를 넘는 만큼(구면 초과)이 넓이예요.`},
   {t:'(2)', b:R`(2) $K<0$이면 $\iint_TK\,dA<0$이므로 $\sum\theta_i-\pi<0$, 즉 $\sum\theta_i<\pi$이다.`}
  ]}
 ],
 answer:R`(1) $\dfrac\pi3$ (2) $\sum\theta_i-\pi=\iint K\,dA<0$`,
 half:[R`**가우스–보네 식에서 $\kappa_g=0$**.`, R`**부호 판정**.`],
 traps:[R`외각 $\pi-\theta_i$와 내각을 혼동하지 않기.`]},

// ═════════════ 가우스·측지곡률 › 측지선·측지곡률 ═════════════
{cat:'gauss', sub:'geod', kind:'기입형', pts:2, cards:[],
 title:R`반지름 2인 구면 위 반지름 1인 위선의 측지곡률`,
 problem:R`반지름이 $2$인 구면 위에 있는 반지름 $1$인 원(위선)의 측지곡률의 절댓값을 구하시오. [2점]`,
 idea:R`$\kappa^2=\kappa_n^2+\kappa_g^2$, $\kappa=1$, 구면의 법곡률 $\kappa_n=\frac12$ → $\kappa_g=\sqrt{1-\frac14}=\frac{\sqrt3}2$.`,
 flow:[{k:'thm',t:'κ² = κ_n² + κ_g²',d:''},{k:'calc',t:'κ = 1, κ_n = 1/2',d:''},{k:'goal',t:'√3/2',d:''}],
 concepts:[C.meusnier, C.parallelkg],
 methods:[
  {name:'곡률 분해', steps:[
   {t:'계산', b:R`반지름 1인 원의 곡률은 $\kappa=1$이다. 반지름 2인 구면은 모든 방향의 법곡률이 $\frac1R=\frac12$이고 $\kappa^2=\kappa_n^2+\kappa_g^2$이므로 $|\kappa_g|=\sqrt{1-\frac14}=\frac{\sqrt3}2$이다.`, why:R`대원(반지름 2)이면 $\kappa=\frac12=\kappa_n$이라 $\kappa_g=0$, 곧 측지선이에요.`}
  ]}
 ],
 answer:R`$\dfrac{\sqrt3}{2}$`,
 check:[R`$0\le|\kappa_g|\le\kappa$ ✓`],
 traps:[R`$\kappa_g=\kappa-\kappa_n$으로 빼면 틀려요. 제곱의 합이에요.`]},

{cat:'gauss', sub:'geod', kind:'서술형', pts:4, cards:['clairaut'],
 title:R`원기둥의 측지선(나선)과 최단거리, 클레로 정리`,
 problem:R`원기둥 $x^2+y^2=1$에 대하여 다음 물음에 답하시오. [4점]

(1) 원기둥을 펼치는 등장사상을 이용하여 점 $(1,0,0)$에서 점 $(-1,0,\pi)$까지 원기둥 위의 최단 경로의 길이를 구하시오.
(2) 클레로 정리를 이용하여 원기둥의 측지선은 모선(자오선)과 일정한 각을 이룸을 설명하시오.`,
 idea:R`(1) 펼치면 가로 $\pi$(반 바퀴), 세로 $\pi$인 직선 → $\pi\sqrt2$. (2) 클레로: $r\sin\psi$ 일정, $r=1$ 일정 → $\psi$ 일정 → 나선(또는 직선·원).`,
 flow:[{k:'thm',t:'원기둥 → 평면 국소 등장 (K = 0)',d:''},{k:'calc',t:'가로 거리 π (반원호), 세로 π',d:''},{k:'goal',t:'√(π² + π²) = π√2',d:''},{k:'thm',t:'클레로: r sin ψ = 일정',d:''},{k:'goal',t:'r = 1 → ψ 일정',d:''}],
 concepts:[C.geodesic, C.egregium],
 methods:[
  {name:'전개 + 클레로', steps:[
   {t:'(1)', b:R`(1) $(\cos\theta,\sin\theta,z)\mapsto(\theta,z)$는 원기둥에서 평면으로의 국소 등장사상이다. 두 점은 $(0,0)$과 $(\pi,\pi)$ (또는 $(-\pi,\pi)$)로 대응하고, 평면에서의 최단 경로는 선분이므로 그 길이는 $\sqrt{\pi^2+\pi^2}=\pi\sqrt2$이다. 이 경로는 원기둥 위에서 나선의 일부이다.`, why:R`등장사상은 곡선의 길이를 보존하므로 평면의 최단 직선이 원기둥의 최단 경로가 돼요. 반대 방향으로 감아도 길이가 같아 최단 경로가 두 개예요.`},
   {t:'(2)', b:R`(2) 클레로 정리에 의하여 회전면의 측지선은 $r\sin\psi=c$ ($r$: 회전축까지의 거리, $\psi$: 자오선과의 각)를 만족한다. 원기둥은 $r=1$이므로 $\sin\psi$가 일정하고, 측지선은 모선과 일정한 각을 이룬다. $\psi=0$이면 모선(직선), $\psi=\frac\pi2$이면 위선(원)이고, 그 사이는 나선이다.`}
  ]}
 ],
 answer:R`(1) $\pi\sqrt2$ (2) $r=1$이라 $\sin\psi$가 일정`,
 half:[R`**펼치기와 직선 거리**.`, R`**클레로 관계식 $r\sin\psi=c$**.`],
 traps:[R`가로 거리를 $2\pi$(한 바퀴)로 잡으면 오답. 반 바퀴예요.`]}
];
})();
