// 예상문항 — 미적분학 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['미적분학'] || {};
window.YQ = window.YQ || {};
window.YQ['미적분학'] = [

// ═════════════ 중적분·좌표변환 › 적분 순서 바꾸기 ═════════════
{cat:'mint', sub:'order', kind:'기입형', pts:2, cards:[],
 title:R`$\int_0^1\int_x^1e^{y^2}dy\,dx$`,
 problem:R`반복적분 $\displaystyle\int_0^1\int_x^1e^{y^2}\,dy\,dx$의 값을 구하시오. [2점]`,
 idea:R`$e^{y^2}$은 원시함수가 없으니 순서를 바꿈: $0\le x\le y\le1$ → $\int_0^1ye^{y^2}dy=\frac{e-1}2$.`,
 flow:[{k:'calc',t:'영역: 0 ≤ x ≤ y ≤ 1',d:''},{k:'calc',t:'∫₀¹ ∫₀^y e^{y²} dx dy = ∫₀¹ y e^{y²} dy',d:''},{k:'goal',t:'(e − 1)/2',d:''}],
 concepts:[C.fubini],
 methods:[
  {name:'순서 바꾸기', steps:[
   {t:'영역', b:R`$e^{y^2}$은 초등함수로 부정적분할 수 없으므로 적분 순서를 바꾼다. 영역 $0\le x\le1$, $x\le y\le1$은 $0\le y\le1$, $0\le x\le y$와 같다.`, why:R`안쪽 적분이 초등함수로 안 될 때가 순서를 바꾸라는 신호예요.`},
   {t:'계산', b:R`따라서 적분은 $\int_0^1ye^{y^2}dy=\left[\tfrac12e^{y^2}\right]_0^1=\frac{e-1}2$이다.`}
  ]}
 ],
 answer:R`$\dfrac{e-1}{2}$`,
 check:[R`영역 그림에서 삼각형 꼭짓점 $(0,0),(0,1),(1,1)$.`],
 traps:[R`바꾼 뒤 $x$의 범위를 $y\le x\le1$로 잘못 잡는 실수.`]},

{cat:'mint', sub:'order', kind:'서술형', pts:4, cards:[],
 title:R`적분 순서 바꾸기와 두 반복적분 합치기`,
 problem:R`다음 물음에 답하시오. [4점]

(1) $\displaystyle\int_0^1\int_{\sqrt y}^1\sqrt{1+x^3}\,dx\,dy$의 값을 구하시오.
(2) $\displaystyle\int_0^1\int_0^{x}y\,dy\,dx+\int_1^2\int_0^{2-x}y\,dy\,dx$를 하나의 반복적분으로 나타내고 그 값을 구하시오.`,
 idea:R`(1) $0\le y\le x^2$, $0\le x\le1$ → $\int_0^1x^2\sqrt{1+x^3}dx=\frac{2}{9}(2\sqrt2-1)$. (2) 두 영역 합 = 삼각형 $y\le x\le2-y$, $0\le y\le1$ → $\int_0^1y(2-2y)dy=\frac13$.`,
 flow:[{k:'calc',t:'(1) √y ≤ x ≤ 1 ⟺ 0 ≤ y ≤ x²',d:''},{k:'calc',t:'∫₀¹ x²√(1+x³) dx = (2/9)(2√2 − 1)',d:''},{k:'calc',t:'(2) 영역 합 = {0≤y≤1, y≤x≤2−y}',d:''},{k:'goal',t:'1/3',d:''}],
 concepts:[C.fubini, C.regionmerge],
 methods:[
  {name:'영역 다시 읽기', steps:[
   {t:'(1)', b:R`(1) 영역 $0\le y\le1$, $\sqrt y\le x\le1$은 $0\le x\le1$, $0\le y\le x^2$과 같으므로 적분은 $\int_0^1x^2\sqrt{1+x^3}\,dx$이다. $w=1+x^3$으로 치환하면 $\frac13\int_1^2\sqrt w\,dw=\frac29(2\sqrt2-1)$이다.`},
   {t:'(2) 영역', b:R`(2) 첫째 영역은 $0\le y\le x\le1$이고 둘째 영역은 $1\le x\le2$, $0\le y\le2-x$이다. 두 영역을 합치면 꼭짓점이 $(0,0),(2,0),(1,1)$인 삼각형이고, 이는 $\{0\le y\le1,\ y\le x\le2-y\}$로 쓸 수 있다.`, why:R`두 적분이 '위쪽 경계가 다른 두 조각'이면 반대 순서로 보면 하나의 영역이 돼요.`},
   {t:'(2) 값', b:R`따라서 하나의 반복적분은 $\int_0^1\int_y^{2-y}y\,dx\,dy$이고, 그 값은 $\int_0^1y(2-2y)dy=1-\frac23=\frac13$이다.`}
  ]}
 ],
 answer:R`(1) $\dfrac{2}{9}(2\sqrt2-1)$ (2) $\displaystyle\int_0^1\int_y^{2-y}y\,dx\,dy=\frac13$`,
 half:[R`**(1) 영역 변환**.`, R`**(2) 삼각형 영역으로 합치기**.`],
 traps:[R`(1)에서 $y$의 상한을 $\sqrt x$로 잘못 뒤집는 실수.`]},

// ═════════════ 중적분·좌표변환 › 변수변환 ═════════════
{cat:'mint', sub:'chvar', kind:'기입형', pts:2, cards:[],
 title:R`$\iint_{x^2+y^2\le4}e^{-(x^2+y^2)}dA$`,
 problem:R`$D=\{(x,y)\mid x^2+y^2\le4\}$일 때, $\displaystyle\iint_De^{-(x^2+y^2)}\,dA$의 값을 구하시오. [2점]`,
 idea:R`극좌표 $dA=r\,dr\,d\theta$ → $2\pi\int_0^2re^{-r^2}dr=\pi(1-e^{-4})$.`,
 flow:[{k:'thm',t:'dA = r dr dθ',d:''},{k:'calc',t:'2π · [−½e^{−r²}]₀²',d:''},{k:'goal',t:'π(1 − e⁻⁴)',d:''}],
 concepts:[C.polar],
 methods:[
  {name:'극좌표', steps:[
   {t:'계산', b:R`극좌표로 바꾸면 $\int_0^{2\pi}\int_0^2e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12(1-e^{-4})=\pi(1-e^{-4})$이다.`}
  ]}
 ],
 answer:R`$\pi(1-e^{-4})$`,
 check:[R`반지름 $\to\infty$이면 $\pi$ (가우스 적분의 제곱).`],
 traps:[R`야코비안 $r$을 빠뜨리면 적분이 안 돼요.`]},

{cat:'mint', sub:'chvar', kind:'서술형', pts:4, cards:[],
 title:R`$u=xy$, $v=\frac yx$ 변환으로 넓이와 $\iint xy\,dA$`,
 problem:R`제1사분면의 영역 $D=\left\{(x,y)\ \middle|\ 1\le xy\le3,\ 1\le\dfrac yx\le4\right\}$에 대하여 다음 물음에 답하시오. [4점]

(1) $u=xy$, $v=\dfrac yx$로 변수변환할 때 야코비안 $\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|$를 구하시오.
(2) $D$의 넓이와 $\displaystyle\iint_Dxy\,dA$를 구하시오.`,
 idea:R`$\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}y&x\\-\frac y{x^2}&\frac1x\end{pmatrix}=\frac{2y}x=2v$ → 역수 $\frac1{2v}$. 넓이 $\int_1^3\int_1^4\frac{dv}{2v}du=\ln4$, $\iint xy=\int\int\frac{u}{2v}=4\ln2$.`,
 flow:[{k:'calc',t:'∂(u,v)/∂(x,y) = 2y/x = 2v',d:''},{k:'calc',t:'|J| = 1/(2v)',d:''},{k:'calc',t:'넓이 = ∫₁³∫₁⁴ 1/(2v) dv du = ln 4',d:''},{k:'goal',t:'∬xy dA = ∫∫ u/(2v) = 4 ln 2',d:''}],
 concepts:[C.jacobian],
 methods:[
  {name:'역야코비안', steps:[
   {t:'(1)', b:R`(1) $\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}y&x\\-y/x^2&1/x\end{vmatrix}=\frac yx+\frac yx=\frac{2y}{x}=2v$이다. 역함수의 야코비안은 원래 야코비안의 역수이므로 $\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|=\dfrac1{2v}$이다.`, why:R`$x,y$를 $u,v$로 푸는 것보다 반대 방향 야코비안을 구해 역수를 취하는 게 빨라요.`},
   {t:'(2) 넓이', b:R`(2) 새 영역은 $1\le u\le3$, $1\le v\le4$인 직사각형이므로 넓이는 $\int_1^3\int_1^4\frac{1}{2v}dv\,du=2\cdot\frac{\ln4}{2}=\ln4$이다.`},
   {t:'(2) 적분', b:R`같은 방법으로 $\iint_Dxy\,dA=\int_1^3\int_1^4\frac{u}{2v}dv\,du=\frac{\ln4}{2}\cdot\frac{9-1}{2}=2\ln4=4\ln2$이다.`}
  ]},
  {name:'직접 풀기 (확인)', steps:[
   {t:'역변환', b:R`(확인) 역변환은 $x=\sqrt{u/v}$, $y=\sqrt{uv}$이고, 이로부터 직접 야코비안을 계산해도 $\frac{1}{2v}$이다.`}
  ]}
 ],
 answer:R`(1) $\dfrac1{2v}$ (2) 넓이 $\ln4$, $\iint xy\,dA=4\ln2$`,
 half:[R`**야코비안 $\frac1{2v}$**.`, R`**직사각형 영역에서 적분**.`],
 traps:[R`역수를 취하지 않고 $2v$를 그대로 쓰면 오답.`]},

// ═════════════ 중적분·좌표변환 › 매개변수가 든 적분 ═════════════
{cat:'mint', sub:'param', kind:'기입형', pts:2, cards:['gaussint'],
 title:R`$\int_0^\infty x^4e^{-x^2}dx$`,
 problem:R`$\displaystyle\int_0^\infty x^4e^{-x^2}\,dx$의 값을 구하시오. (단, $\displaystyle\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}2$) [2점]`,
 idea:R`$t=x^2$ → $\frac12\Gamma\left(\frac52\right)=\frac12\cdot\frac32\cdot\frac12\sqrt\pi=\frac{3\sqrt\pi}8$.`,
 flow:[{k:'calc',t:'t = x² → ½∫ t^{3/2} e^{−t} dt = ½Γ(5/2)',d:''},{k:'calc',t:'Γ(5/2) = (3/2)(1/2)√π',d:''},{k:'goal',t:'3√π/8',d:''}],
 concepts:[],
 methods:[
  {name:'감마함수', steps:[
   {t:'치환', b:R`$x=\sqrt t$로 치환하면 $dx=\frac{dt}{2\sqrt t}$이므로 $\int_0^\infty x^4e^{-x^2}dx=\frac12\int_0^\infty t^{3/2}e^{-t}dt=\frac12\Gamma(\tfrac52)$이다. $\Gamma(\tfrac52)=\frac32\cdot\frac12\sqrt\pi$이므로 값은 $\frac{3\sqrt\pi}8$이다.`}
  ]},
  {name:'부분적분 두 번', steps:[
   {t:'점화', b:R`$I_n=\int_0^\infty x^ne^{-x^2}dx$라 하면 부분적분에 의하여 $I_n=\frac{n-1}2I_{n-2}$이다. 따라서 $I_4=\frac32\cdot\frac12\cdot\frac{\sqrt\pi}2=\frac{3\sqrt\pi}8$이다.`}
  ]}
 ],
 answer:R`$\dfrac{3\sqrt\pi}{8}$`,
 check:[R`$\Gamma(\frac12)=\sqrt\pi$.`],
 traps:[R`치환 후 앞의 $\frac12$을 빠뜨리면 $\frac{3\sqrt\pi}4$.`]},

{cat:'mint', sub:'param', kind:'서술형', pts:4, cards:['leibniz'],
 title:R`적분 기호 아래 미분: $\int_0^1\frac{x^a-1}{\ln x}dx$`,
 problem:R`$a>-1$에 대하여 $I(a)=\displaystyle\int_0^1\frac{x^a-1}{\ln x}\,dx$라 하자. 다음 물음에 답하시오. [4점]

(1) $I'(a)$를 구하시오. (적분 기호 아래 미분이 가능하다고 가정한다.)
(2) $I(a)$를 구하고, $\displaystyle\int_0^1\frac{x^2-1}{\ln x}dx$의 값을 구하시오.`,
 idea:R`$\frac{\partial}{\partial a}\frac{x^a-1}{\ln x}=x^a$ → $I'(a)=\frac1{a+1}$, $I(0)=0$ → $I(a)=\ln(a+1)$ → $\ln3$.`,
 flow:[{k:'calc',t:'∂/∂a (x^a − 1)/ln x = x^a',d:'(x^a)′ = x^a ln x'},{k:'calc',t:"I′(a) = ∫₀¹ x^a dx = 1/(a+1)",d:''},{k:'calc',t:'I(0) = 0',d:''},{k:'goal',t:'I(a) = ln(a+1), I(2) = ln 3',d:''}],
 concepts:[],
 methods:[
  {name:'라이프니츠 법칙', steps:[
   {t:'(1)', b:R`(1) $\frac{\partial}{\partial a}x^a=x^a\ln x$이므로 $\frac{\partial}{\partial a}\frac{x^a-1}{\ln x}=x^a$이다. 적분 기호 아래에서 미분하면(라이프니츠 법칙) $I'(a)=\int_0^1x^adx=\frac{1}{a+1}$이다.`, why:R`분모의 $\ln x$가 미분으로 나오는 $\ln x$와 약분돼요. 이 '약분'을 노리고 매개변수 $a$를 넣는 게 요령이에요.`},
   {t:'(2)', b:R`(2) $I(0)=\int_0^10\,dx=0$이므로 $I'(a)=\frac1{a+1}$을 적분하면 $I(a)=\ln(a+1)$이다. 따라서 $a=2$일 때 $\int_0^1\frac{x^2-1}{\ln x}dx=\ln3$이다.`}
  ]},
  {name:'이중적분 (확인)', steps:[
   {t:'표현', b:R`(확인) $\frac{x^a-1}{\ln x}=\int_0^ax^t\,dt$이므로 푸비니 정리에 의하여 $I(a)=\int_0^a\int_0^1x^tdx\,dt=\int_0^a\frac{dt}{t+1}=\ln(a+1)$이다.`}
  ]}
 ],
 answer:R`(1) $\dfrac1{a+1}$ (2) $I(a)=\ln(a+1)$, $\ln3$`,
 half:[R`**편미분 $x^a$**와 **$I'(a)=\frac1{a+1}$**.`, R`**초기값 $I(0)=0$**.`],
 traps:[R`적분상수를 정하지 않고 $\ln(a+1)+C$로 두면 감점.`]},

// ═════════════ 선적분·그린 정리 › 그린 정리 ═════════════
{cat:'green', sub:'green', kind:'기입형', pts:2, cards:['lineint'],
 title:R`$\oint_C(-y^3dx+x^3dy)$, $C$: 단위원`,
 problem:R`$C$가 양의 방향인 단위원 $x^2+y^2=1$일 때, $\displaystyle\oint_C(-y^3\,dx+x^3\,dy)$의 값을 구하시오. [2점]`,
 idea:R`그린: $\iint(Q_x-P_y)dA=\iint3(x^2+y^2)dA=3\cdot\frac\pi2=\frac{3\pi}2$.`,
 flow:[{k:'thm',t:'∮P dx + Q dy = ∬(Q_x − P_y) dA',d:''},{k:'calc',t:'3x² + 3y²',d:''},{k:'calc',t:'극좌표: 3∫∫ r³ dr dθ = 3π/2',d:''},{k:'goal',t:'3π/2',d:''}],
 concepts:[C.green, C.polar],
 methods:[
  {name:'그린 정리', steps:[
   {t:'계산', b:R`$P=-y^3$, $Q=x^3$이라 하면 $Q_x-P_y=3x^2+3y^2$이다. 그린 정리와 극좌표에 의하여 선적분은 $\int_0^{2\pi}\int_0^13r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac34=\frac{3\pi}2$이다.`}
  ]}
 ],
 answer:R`$\dfrac{3\pi}{2}$`,
 check:[R`$P=-y^3$ → $P_y=-3y^2$, 빼면 $+3y^2$.`],
 traps:[R`$Q_x-P_y$의 순서와 부호.`]},

{cat:'green', sub:'green', kind:'서술형', pts:4, cards:['stokes'],
 title:R`그린 정리로 타원의 넓이, 발산 정리로 구면을 지나는 유량`,
 problem:R`다음 물음에 답하시오. [4점]

(1) 그린 정리를 이용하여 곡선 $x=2\cos t$, $y=3\sin t$ $(0\le t\le2\pi)$로 둘러싸인 영역의 넓이를 구하시오.
(2) 발산 정리를 이용하여 벡터장 $\mathbf F=(x,y,z)$가 단위구면을 바깥 방향으로 지나는 유량 $\displaystyle\iint_S\mathbf F\cdot\mathbf n\,dS$를 구하시오.`,
 idea:R`(1) 넓이 $=\frac12\oint(x\,dy-y\,dx)=\frac12\int_0^{2\pi}6\,dt=6\pi$. (2) $\mathrm{div}\mathbf F=3$ → $3\cdot\frac43\pi=4\pi$.`,
 flow:[{k:'thm',t:'넓이 = ½∮(x dy − y dx)',d:''},{k:'calc',t:'x dy − y dx = 6 dt',d:''},{k:'goal',t:'6π',d:''},{k:'thm',t:'∬F·n dS = ∭div F dV',d:''},{k:'goal',t:'3·(4π/3) = 4π',d:''}],
 concepts:[C.greenarea, C.green],
 methods:[
  {name:'그린·발산 정리', steps:[
   {t:'(1)', b:R`(1) $P=-\frac y2$, $Q=\frac x2$이면 $Q_x-P_y=1$이므로 그린 정리에 의하여 넓이는 $\frac12\oint(x\,dy-y\,dx)$이다. $x\,dy-y\,dx=(2\cos t\cdot3\cos t+3\sin t\cdot2\sin t)dt=6\,dt$이므로 넓이는 $\frac12\cdot12\pi=6\pi$이다.`, why:R`타원 넓이 공식 $\pi ab=6\pi$와 일치해요.`},
   {t:'(2)', b:R`(2) $\mathrm{div}\mathbf F=1+1+1=3$이므로 발산 정리에 의하여 유량은 $\iiint_B3\,dV=3\cdot\frac43\pi=4\pi$이다.`}
  ]},
  {name:'직접 계산 (2)', steps:[
   {t:'면적분', b:R`(직접 계산) 단위구면에서 바깥 법선은 $\mathbf n=(x,y,z)$이므로 $\mathbf F\cdot\mathbf n=x^2+y^2+z^2=1$이고, 유량은 구면의 넓이 $4\pi$와 같다.`}
  ]}
 ],
 answer:R`(1) $6\pi$ (2) $4\pi$`,
 half:[R`**넓이 공식으로 바꾸기**.`, R`**발산 3과 부피**.`],
 traps:[R`(1)에서 $\frac12$을 빼먹으면 $12\pi$.`]},

// ═════════════ 선적분·그린 정리 › 보존장 ═════════════
{cat:'green', sub:'cons', kind:'기입형', pts:2, cards:[],
 title:R`보존장 $(2xy+z,\ x^2,\ x)$의 선적분`,
 problem:R`벡터장 $\mathbf F=(2xy+z,\ x^2,\ x)$에 대하여, 원점에서 점 $(1,2,3)$까지 가는 임의의 매끄러운 곡선 $C$를 따른 선적분 $\displaystyle\int_C\mathbf F\cdot d\mathbf r$의 값을 구하시오. [2점]`,
 idea:R`퍼텐셜 $f=x^2y+xz$ → $f(1,2,3)-f(0,0,0)=2+3=5$.`,
 flow:[{k:'calc',t:'f = x²y + xz, ∇f = F',d:''},{k:'thm',t:'선적분 = f(끝) − f(시작)',d:''},{k:'goal',t:'5',d:''}],
 concepts:[C.consv],
 methods:[
  {name:'퍼텐셜', steps:[
   {t:'찾기', b:R`퍼텐셜 함수 $f$를 구한다. $f_x=2xy+z$에서 $f=x^2y+xz+g(y,z)$이고, $f_y=x^2$에서 $g_y=0$, $f_z=x$에서 $g_z=0$이다. 따라서 $f=x^2y+xz$이고 $\mathbf F=\nabla f$이다.`},
   {t:'값', b:R`선적분의 기본정리에 의하여 선적분은 경로에 무관하고 $f(1,2,3)-f(0,0,0)=2+3=5$이다.`}
  ]}
 ],
 answer:R`$5$`,
 check:[R`$\nabla\times\mathbf F=\mathbf 0$ 확인.`],
 traps:[R`곡선이 주어지지 않은 것이 '보존장'이라는 힌트예요.`]},

{cat:'green', sub:'cons', kind:'서술형', pts:4, cards:[],
 title:R`$\left(\frac{-y}{x^2+y^2},\frac{x}{x^2+y^2}\right)$: 회전 0인데 보존장이 아님`,
 problem:R`$\mathbb{R}^2\setminus\{(0,0)\}$에서 정의된 벡터장 $\mathbf F=\left(\dfrac{-y}{x^2+y^2},\ \dfrac{x}{x^2+y^2}\right)$에 대하여 다음 물음에 답하시오. [4점]

(1) $\dfrac{\partial Q}{\partial x}=\dfrac{\partial P}{\partial y}$임을 보이고, 양의 방향 단위원 $C$를 따른 $\displaystyle\oint_C\mathbf F\cdot d\mathbf r$를 구하시오.
(2) $\mathbf F$가 $\mathbb R^2\setminus\{(0,0)\}$에서 보존장이 아닌 이유와, 오른쪽 반평면 $\{x>0\}$에서는 보존장인 이유를 퍼텐셜을 들어 설명하시오.`,
 idea:R`$Q_x=P_y=\frac{y^2-x^2}{(x^2+y^2)^2}$. 단위원 선적분 $2\pi\ne0$ → 보존장 아님(영역이 단순연결이 아님). $x>0$에서는 $f=\arctan\frac yx$가 퍼텐셜.`,
 flow:[{k:'calc',t:'Q_x = P_y = (y² − x²)/(x²+y²)²',d:''},{k:'calc',t:'∮ = ∫₀^{2π} 1 dt = 2π',d:''},{k:'thm',t:'보존장이면 닫힌곡선 선적분 0',d:''},{k:'calc',t:'x > 0: f = arctan(y/x), ∇f = F',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.consv, C.green],
 methods:[
  {name:'닫힌곡선 판정 + 단순연결', steps:[
   {t:'(1) 편미분', b:R`(1) $Q_x=\frac{(x^2+y^2)-2x^2}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}$이고 $P_y=\frac{-(x^2+y^2)+2y^2}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}$이므로 두 값은 같다.`},
   {t:'(1) 선적분', b:R`단위원을 $x=\cos t$, $y=\sin t$로 매개화하면 $\oint_C\mathbf F\cdot d\mathbf r=\int_0^{2\pi}(\sin^2t+\cos^2t)dt=2\pi$이다.`},
   {t:'(2)', b:R`(2) 보존장이면 닫힌곡선 위의 선적분이 0이어야 하는데 (1)에서 $2\pi$이므로 $\mathbf F$는 보존장이 아니다. $Q_x=P_y$가 보존장임을 보장하려면 영역이 단순연결이어야 하는데, 원점을 뺀 평면은 단순연결이 아니다. 반면 $x>0$인 영역은 단순연결이고 $f=\arctan\frac yx$ ($=\theta$)에 대하여 $\nabla f=\mathbf F$이므로 보존장이다.`, why:R`$\mathbf F=\nabla\theta$인데 편각 $\theta$는 원점을 한 바퀴 돌면 $2\pi$ 늘어나 한 값으로 정할 수 없어요.`}
  ]}
 ],
 answer:R`(1) $Q_x=P_y$, $2\pi$ (2) 닫힌곡선 적분이 0이 아님(단순연결 아님); $x>0$에서 $f=\arctan\frac yx$`,
 half:[R`**$2\pi$ 계산**.`, R`**단순연결 조건과 퍼텐셜 제시**.`],
 traps:[R`'$Q_x=P_y$이므로 보존장'은 영역 조건 없이는 틀린 결론이에요.`]},

// ═════════════ 극한·연속·최대최소 › 극한·연속 ═════════════
{cat:'mvcalc', sub:'lim', kind:'기입형', pts:2, cards:['gradient'],
 title:R`$f=x^2y+e^{xy}$의 $(1,0)$에서 $(3,4)$ 방향 방향도함수`,
 problem:R`함수 $f(x,y)=x^2y+e^{xy}$의 점 $(1,0)$에서 벡터 $(3,4)$ 방향의 방향도함수를 구하시오. [2점]`,
 idea:R`$\nabla f=(2xy+ye^{xy},\ x^2+xe^{xy})$ → $(1,0)$에서 $(0,2)$. 단위벡터 $\left(\frac35,\frac45\right)$ → $\frac85$.`,
 flow:[{k:'calc',t:'∇f(1,0) = (0, 2)',d:''},{k:'calc',t:'u = (3,4)/5',d:''},{k:'goal',t:'8/5',d:''}],
 concepts:[],
 methods:[
  {name:'기울기 내적', steps:[
   {t:'계산', b:R`$f_x=2xy+ye^{xy}$, $f_y=x^2+xe^{xy}$이므로 $(1,0)$에서 $\nabla f=(0,2)$이다. $(3,4)$ 방향의 단위벡터는 $\mathbf u=(\frac35,\frac45)$이고 $f$는 미분가능하므로 $D_{\mathbf u}f=\nabla f\cdot\mathbf u=\frac85$이다.`}
  ]}
 ],
 answer:R`$\dfrac85$`,
 check:[R`방향벡터를 단위벡터로 바꿨는지.`],
 traps:[R`$(3,4)$를 그대로 내적하면 8.`]},

{cat:'mvcalc', sub:'lim', kind:'서술형', pts:4, cards:['differentiable'],
 title:R`편미분은 있지만 미분불가능한 $\frac{xy}{x^2+y^2}$ vs 미분가능한 $\frac{x^2y^2}{x^2+y^2}$`,
 problem:R`$(x,y)\ne(0,0)$에서 $f(x,y)=\dfrac{xy}{x^2+y^2}$, $g(x,y)=\dfrac{x^2y^2}{x^2+y^2}$이고 $f(0,0)=g(0,0)=0$이다. 다음 물음에 답하시오. [4점]

(1) $f_x(0,0)$, $f_y(0,0)$이 존재함을 보이고, $f$가 원점에서 미분가능하지 않음을 보이시오.
(2) $g$가 원점에서 미분가능함을 보이시오.`,
 idea:R`(1) 축 위에서 $f=0$ → 편미분 0. 직선 $y=x$에서 $f=\frac12$ → 불연속 → 미분불가능. (2) $g_x=g_y=0$, $\frac{|g|}{\sqrt{x^2+y^2}}\le\frac{x^2y^2}{(x^2+y^2)^{3/2}}\le\frac{(x^2+y^2)^2/4}{(x^2+y^2)^{3/2}}\to0$.`,
 flow:[{k:'calc',t:'f(x,0) = f(0,y) = 0 → 편미분 0',d:''},{k:'calc',t:'y = x: f = 1/2 ≠ 0 → 불연속',d:''},{k:'thm',t:'미분가능 ⇒ 연속 (대우)',d:''},{k:'calc',t:'g: |g − 0 − 0|/r ≤ r/4 → 0',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.pathlim],
 methods:[
  {name:'정의로 판정', steps:[
   {t:'(1) 편미분', b:R`(1) 편미분의 정의에 의하여 $f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-0}{h}=0$이고, 같은 방법으로 $f_y(0,0)=0$이다.`},
   {t:'(1) 미분불가능', b:R`직선 $y=x$를 따라가면 $f(x,x)=\frac12\to\frac12\ne f(0,0)$이므로 $f$는 원점에서 연속이 아니다. 미분가능한 함수는 연속이므로 $f$는 원점에서 미분가능하지 않다.`, why:R`이변수에서는 '편미분 존재'가 '미분가능'이나 '연속'을 보장하지 않아요.`},
   {t:'(2)', b:R`(2) $g_x(0,0)=g_y(0,0)=0$이다. $r=\sqrt{x^2+y^2}$이라 하면 $x^2y^2\le\frac{(x^2+y^2)^2}4$이므로 $\frac{|g(x,y)-0-0\cdot x-0\cdot y|}{r}\le\frac{r^4/4}{r^3}=\frac r4\to0$이다. 따라서 미분가능성의 정의에 의하여 $g$는 원점에서 미분가능하다(선형근사 $L=0$).`}
  ]}
 ],
 answer:R`(1) 편미분 $0$, $y=x$에서 극한 $\frac12$ → 불연속 → 미분불가능 (2) 오차/$r\le\frac r4\to0$`,
 half:[R`**편미분 정의 계산**과 **경로 반례**.`, R`**미분가능성 정의식과 부등식**.`],
 traps:[R`(2)에서 '편미분이 연속이라' 미분가능을 보이려면 편미분의 연속성까지 보여야 해요. 정의로 하는 게 간단해요.`]},

// ═════════════ 극한·연속·최대최소 › 최댓값·최솟값 ═════════════
{cat:'mvcalc', sub:'ext', kind:'기입형', pts:2, cards:['hessian'],
 title:R`$f=x^3-3x+y^2$의 극솟값`,
 problem:R`함수 $f(x,y)=x^3-3x+y^2$의 극솟값을 구하시오. [2점]`,
 idea:R`임계점 $(\pm1,0)$. 헤시안 $\det=6x\cdot2$: $(1,0)$에서 $12>0$, $f_{xx}=6>0$ → 극소 $-2$. $(-1,0)$은 안장점.`,
 flow:[{k:'calc',t:'f_x = 3x² − 3, f_y = 2y → (±1, 0)',d:''},{k:'calc',t:'D = f_xx f_yy − f_xy² = 12x',d:''},{k:'calc',t:'(1,0): D > 0, f_xx > 0 → 극소',d:''},{k:'goal',t:'f(1,0) = −2',d:''}],
 concepts:[],
 methods:[
  {name:'헤시안 판정', steps:[
   {t:'계산', b:R`$f_x=3x^2-3$, $f_y=2y$이므로 임계점은 $(\pm1,0)$이고, $f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$이다. $(1,0)$에서 $D=12>0$이고 $f_{xx}=6>0$이므로 극소이며 극솟값은 $1-3=-2$이다. $(-1,0)$에서는 $D=-12<0$이므로 안장점이다.`}
  ]}
 ],
 answer:R`$-2$`,
 check:[R`안장점의 값 $2$를 극댓값으로 쓰지 않기.`],
 traps:[R`$(-1,0)$에서 $x$ 방향만 보면 극대처럼 보이지만 $y$ 방향은 증가 → 안장점.`]},

{cat:'mvcalc', sub:'ext', kind:'서술형', pts:4, cards:['lagrange'],
 title:R`라그랑주 승수법: 구면 위 $x+2y+2z$의 최대·최소, $xy=4$ 위 $x^2+y^2$의 최소`,
 problem:R`라그랑주 승수법을 이용하여 다음을 구하시오. [4점]

(1) $x^2+y^2+z^2=9$일 때 $f=x+2y+2z$의 최댓값과 최솟값
(2) $xy=4$일 때 $g=x^2+y^2$의 최솟값`,
 idea:R`(1) $\nabla f=\lambda\nabla h$ → $(x,y,z)\parallel(1,2,2)$ → $(x,y,z)=\pm(1,2,2)$ → $\pm9$. (2) $2x=\lambda y$, $2y=\lambda x$ → $x^2=y^2$, $xy=4$ → $x=y=\pm2$ → $8$.`,
 flow:[{k:'thm',t:'∇f = λ∇(제약식)',d:''},{k:'calc',t:'(1) (x,y,z) = t(1,2,2), 9t² = 9',d:''},{k:'goal',t:'최대 9, 최소 −9',d:''},{k:'calc',t:'(2) x² = y², xy = 4 → x = y = ±2',d:''},{k:'goal',t:'8',d:''}],
 concepts:[C.extbd],
 methods:[
  {name:'라그랑주 승수법', steps:[
   {t:'(1)', b:R`(1) 라그랑주 승수법에 의하여 $(1,2,2)=\lambda(2x,2y,2z)$이므로 $(x,y,z)=t(1,2,2)$이고, 제약조건에서 $9t^2=9$, $t=\pm1$이다. 이때 $f=\pm9$이다. 구면은 콤팩트이므로 최대·최소가 존재하고, 최댓값은 $9$, 최솟값은 $-9$이다.`},
   {t:'(2)', b:R`(2) $2x=\lambda y$, $2y=\lambda x$에서 $4xy=\lambda^2xy$이고 $xy=4\ne0$이므로 $\lambda=\pm2$, 즉 $x=\pm y$이다. $xy=4$이므로 $x=y=\pm2$이고, 최솟값은 $g=8$이다.`, why:R`(2)의 제약곡선은 콤팩트가 아니라 최대는 없지만, $g\ge2|xy|=8$ (산술–기하)로 최솟값임이 확인돼요.`}
  ]},
  {name:'코시–슈바르츠 (1)', steps:[
   {t:'부등식', b:R`코시–슈바르츠 부등식에 의하여 $|x+2y+2z|\le\sqrt{1+4+4}\sqrt{x^2+y^2+z^2}=9$이고, 등호는 $(x,y,z)\parallel(1,2,2)$일 때 성립한다.`}
  ]}
 ],
 answer:R`(1) 최댓값 $9$, 최솟값 $-9$ (2) $8$`,
 half:[R`**연립식 세우기**.`, R`**후보점에서 값 비교 + 존재 근거**.`],
 traps:[R`(2)에서 $x=-y$인 경우는 $xy=-x^2<0$이라 제약을 못 만족해요.`]}
];
})();
