// 예상문항 — 확률과 통계 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['확률과 통계'] || {};
window.YQ = window.YQ || {};
window.YQ['확률과 통계'] = [

// ═════════════ 확률변수의 변환 › 합의 분포 ═════════════
{cat:'trans', sub:'sum', kind:'기입형', pts:2, cards:['poisson','reprod'],
 title:R`독립인 포아송 $X\sim\mathrm{Poi}(2)$, $Y\sim\mathrm{Poi}(3)$에서 $P(X+Y=2)$`,
 problem:R`서로 독립인 두 확률변수 $X$, $Y$가 각각 평균이 $2$, $3$인 포아송분포를 따를 때, $P(X+Y=2)$의 값을 구하시오. [2점]`,
 idea:R`포아송은 **재생성**: $X+Y\sim\mathrm{Poi}(5)$ → $e^{-5}\frac{5^2}{2!}$.`,
 flow:[{k:'thm',t:'독립 포아송의 합 = 포아송(평균의 합)',d:'MGF: e^{2(eᵗ−1)}·e^{3(eᵗ−1)}'},{k:'calc',t:'X+Y ~ Poi(5)',d:''},{k:'goal',t:'25e⁻⁵/2',d:''}],
 concepts:[C.mgf, C.indep],
 methods:[
  {name:'재생성', steps:[
   {t:'MGF', b:R`$M_{X+Y}(t)=M_X(t)M_Y(t)=e^{2(e^t-1)}e^{3(e^t-1)}=e^{5(e^t-1)}$ → $X+Y\sim\mathrm{Poi}(5)$.`, why:R`독립이면 합의 MGF는 MGF의 곱이고, MGF가 같으면 분포가 같아요.`},
   {t:'확률', b:R`$P(X+Y=2)=e^{-5}\dfrac{5^2}{2!}=\dfrac{25}{2}e^{-5}$.`}
  ]},
  {name:'직접 합', steps:[
   {t:'경우 나누기', b:R`$\sum_{k=0}^2P(X=k)P(Y=2-k)=e^{-5}\left(\frac{3^2}{2}+2\cdot3+\frac{2^2}{2}\right)=e^{-5}\cdot\frac{9+12+4}{2}=\frac{25}2e^{-5}$ ✓`}
  ]}
 ],
 answer:R`$\dfrac{25}{2}e^{-5}$`,
 check:[R`$(2+3)^2/2!$ — 이항정리처럼 맞아떨어지는지 확인.`],
 traps:[R`독립 조건이 없으면 재생성을 쓸 수 없어요.`]},

{cat:'trans', sub:'sum', kind:'서술형', pts:4, cards:['reprod'],
 title:R`독립 지수분포의 합: 합성곱으로 밀도 구하고 $P(X+Y\le2)$`,
 problem:R`두 확률변수 $X$, $Y$가 서로 독립이고 각각 확률밀도함수 $f(x)=e^{-x}\ (x>0)$를 갖는다. $Z=X+Y$라 할 때, 다음 물음에 답하시오. [4점]

(1) 합성곱을 이용하여 $Z$의 확률밀도함수 $f_Z(z)$를 구하시오.
(2) $P(Z\le 2)$를 구하시오.`,
 idea:R`$f_Z(z)=\int_0^z e^{-x}e^{-(z-x)}dx=ze^{-z}$ (감마(2,1)). $P(Z\le2)=\int_0^2ze^{-z}dz=1-3e^{-2}$.`,
 flow:[{k:'thm',t:'f_Z(z) = ∫ f_X(x) f_Y(z−x) dx',d:'적분 범위: 0 < x < z'},{k:'calc',t:'= ∫₀ᶻ e⁻ᶻ dx = z e⁻ᶻ',d:''},{k:'calc',t:'∫₀² z e⁻ᶻ dz (부분적분)',d:''},{k:'goal',t:'1 − 3e⁻²',d:''}],
 concepts:[C.conv, C.expo, C.gammam],
 methods:[
  {name:'합성곱', steps:[
   {t:'적분 범위', b:R`$f_X(x)f_Y(z-x)\ne0$ ⟺ $x>0$, $z-x>0$ → $0<x<z$ (그리고 $z>0$).`, why:R`합성곱에서 가장 많이 틀리는 곳이 적분 범위예요. 두 밀도가 동시에 0이 아닌 구간을 먼저 잡아요.`},
   {t:'(1)', b:R`$f_Z(z)=\int_0^z e^{-x}e^{-(z-x)}dx=\int_0^z e^{-z}dx=ze^{-z}\ (z>0)$.`},
   {t:'(2)', b:R`$\int_0^2 ze^{-z}dz=\left[-ze^{-z}\right]_0^2+\int_0^2e^{-z}dz=-2e^{-2}+1-e^{-2}=1-3e^{-2}$.`}
  ]},
  {name:'MGF와 감마분포', steps:[
   {t:'MGF', b:R`$M_Z(t)=\left(\frac1{1-t}\right)^2$ → $Z\sim\Gamma(2,1)$, 밀도 $\frac{1}{\Gamma(2)}z e^{-z}=ze^{-z}$ ✓.`}
  ]},
  {name:'영역의 확률 (2)', steps:[
   {t:'이중적분', b:R`$P(X+Y\le2)=\int_0^2\int_0^{2-x}e^{-x-y}dy\,dx=\int_0^2(e^{-x}-e^{-2})dx=1-e^{-2}-2e^{-2}$ ✓`}
  ]}
 ],
 answer:R`(1) $f_Z(z)=ze^{-z}\ (z>0)$ (2) $1-3e^{-2}$`,
 half:[R`**합성곱 식과 적분 범위 $0<x<z$**.`, R`**$ze^{-z}$**까지 맞으면 (1) 완성.`],
 traps:[R`적분 범위를 $0$~$\infty$로 두면 $f_Z$가 발산해요.`]},

// ═════════════ 확률변수의 변환 › 순서통계량 ═════════════
{cat:'trans', sub:'ordst', kind:'기입형', pts:2, cards:[],
 title:R`균등분포 3개의 범위 $X_{(3)}-X_{(1)}$의 기댓값`,
 problem:R`$X_1,X_2,X_3$이 서로 독립이고 각각 구간 $(0,1)$에서 균등분포를 따른다. $M=\max(X_1,X_2,X_3)$, $m=\min(X_1,X_2,X_3)$일 때, $E(M-m)$의 값을 구하시오. [2점]`,
 idea:R`$P(M\le x)=x^3$ → $E(M)=\frac34$. 대칭으로 $E(m)=\frac14$ → $\frac12$.`,
 flow:[{k:'calc',t:'F_M(x) = x³ → E(M) = ∫ 3x³ dx = 3/4',d:''},{k:'calc',t:'P(m > x) = (1−x)³ → E(m) = 1/4',d:''},{k:'goal',t:'1/2',d:''}],
 concepts:[C.minsurv, C.unif, C.survival],
 methods:[
  {name:'누적분포함수', steps:[
   {t:'최댓값', b:R`$P(M\le x)=P(\text{셋 다}\le x)=x^3$ → $f_M=3x^2$, $E(M)=\int_0^13x^3dx=\frac34$.`},
   {t:'최솟값', b:R`$P(m>x)=(1-x)^3$ → $E(m)=\int_0^1P(m>x)dx=\frac14$.`, why:R`음이 아닌 확률변수는 $E(X)=\int_0^\infty P(X>x)dx$로 구하면 빨라요.`},
   {t:'답', b:R`$E(M-m)=\frac34-\frac14=\frac12$.`}
  ]},
  {name:'균등 순서통계량 공식', steps:[
   {t:'공식', b:R`$U(0,1)$ $n$개에서 $E(X_{(k)})=\frac{k}{n+1}$ → $\frac34-\frac14=\frac12$.`}
  ]}
 ],
 answer:R`$\dfrac12$`,
 check:[R`$E(X_{(1)})+E(X_{(3)})=1$ (대칭) ✓`],
 traps:[R`$M-m$의 분포를 직접 구하려 하지 말고 기댓값의 선형성을 쓰기.`]},

{cat:'trans', sub:'ordst', kind:'서술형', pts:4, cards:[],
 title:R`지수분포 3개의 최솟값 분포와 최댓값의 기댓값`,
 problem:R`$X_1,X_2,X_3$이 서로 독립이고 각각 확률밀도함수 $f(x)=2e^{-2x}\ (x>0)$를 갖는다. 다음 물음에 답하시오. [4점]

(1) $Y=\min(X_1,X_2,X_3)$의 분포를 구하고 $P\left(Y>\frac12\right)$를 구하시오.
(2) $W=\max(X_1,X_2,X_3)$의 기댓값을 구하시오.`,
 idea:R`(1) $P(Y>y)=(e^{-2y})^3=e^{-6y}$ → 지수(율 6). (2) $E(W)=\int_0^\infty(1-(1-e^{-2w})^3)dw$ 또는 **무기억성**: 첫 고장까지 $\frac16$, 다음 $\frac14$, 마지막 $\frac12$ → $\frac{11}{12}$.`,
 flow:[{k:'thm',t:'P(min > y) = Π P(Xᵢ > y)',d:''},{k:'calc',t:'e⁻⁶ʸ → Exp(6), P(Y>1/2) = e⁻³',d:''},{k:'thm',t:'무기억성: 간격이 Exp(6), Exp(4), Exp(2)',d:''},{k:'goal',t:'E(W) = 1/6 + 1/4 + 1/2 = 11/12',d:''}],
 concepts:[C.minsurv, C.expo, C.survival],
 methods:[
  {name:'생존함수 + 무기억성', steps:[
   {t:'(1)', b:R`$P(Y>y)=\prod P(X_i>y)=e^{-6y}$ → $Y$는 밀도 $6e^{-6y}$인 지수분포. $P(Y>\frac12)=e^{-3}$.`},
   {t:'(2) 간격 분해', b:R`$W=Y+(\text{두 번째까지 추가 시간})+(\text{마지막까지 추가 시간})$. 무기억성으로 남은 2개의 최솟값은 율 4, 남은 1개는 율 2인 지수분포 → $E(W)=\frac16+\frac14+\frac12=\frac{11}{12}$.`, why:R`지수분포는 '지금까지 기다린 시간'을 잊기 때문에, 하나가 끝난 순간 남은 것들은 새로 시작한 것과 같아요.`}
  ]},
  {name:'적분 (2)', steps:[
   {t:'생존함수 적분', b:R`$P(W>w)=1-(1-e^{-2w})^3=3e^{-2w}-3e^{-4w}+e^{-6w}$ → $E(W)=\frac32-\frac34+\frac16=\frac{18-9+2}{12}=\frac{11}{12}$.`}
  ]}
 ],
 answer:R`(1) 밀도 $6e^{-6y}$인 지수분포, $e^{-3}$ (2) $\dfrac{11}{12}$`,
 half:[R`**최솟값 생존함수 = 곱 → 율 6**.`, R`**(2)에서 생존함수 적분식 또는 간격 분해** 중 하나를 바르게.`],
 traps:[R`최댓값의 기댓값을 $3\times\frac12$로 계산하지 않기.`]},

// ═════════════ 확률변수의 변환 › 함수의 분포 ═════════════
{cat:'trans', sub:'func', kind:'기입형', pts:2, cards:[],
 title:R`$U\sim U(0,1)$일 때 $Y=-2\ln U$의 $E(Y^2)$`,
 problem:R`확률변수 $U$가 구간 $(0,1)$에서 균등분포를 따르고 $Y=-2\ln U$일 때, $E(Y^2)$의 값을 구하시오. [2점]`,
 idea:R`$P(Y>y)=P(U<e^{-y/2})=e^{-y/2}$ → $Y$는 평균 2인 지수분포. $E(Y^2)=\mathrm{Var}+E^2=4+4=8$.`,
 flow:[{k:'calc',t:'P(Y > y) = e^{−y/2}',d:'평균 2인 지수분포'},{k:'calc',t:'E(Y²) = 2·2² = 8',d:''},{k:'goal',t:'8',d:''}],
 concepts:[C.monotr, C.expo, C.lotus],
 methods:[
  {name:'분포 구하기', steps:[
   {t:'생존함수', b:R`$P(Y>y)=P(-2\ln U>y)=P(U<e^{-y/2})=e^{-y/2}$ ($y>0$) → 평균 $2$인 지수분포.`},
   {t:'2차 적률', b:R`$E(Y)=2$, $\mathrm{Var}(Y)=4$ → $E(Y^2)=4+4=8$.`}
  ]},
  {name:'LOTUS', steps:[
   {t:'적분', b:R`$E(Y^2)=\int_0^1 4(\ln u)^2du=4\cdot2=8$ ($\int_0^1(\ln u)^2du=2$).`}
  ]}
 ],
 answer:R`$8$`,
 check:[R`지수분포(평균 $\theta$)의 $E(Y^2)=2\theta^2$.`],
 traps:[R`$-\ln U$는 평균 1, $-2\ln U$는 평균 2. 계수를 빠뜨리지 않기.`]},

{cat:'trans', sub:'func', kind:'서술형', pts:4, cards:['jac2'],
 title:R`이변수 변환 $U=X+Y$, $V=\frac{X}{X+Y}$와 독립성`,
 problem:R`두 확률변수 $X$, $Y$가 서로 독립이고 각각 확률밀도함수 $e^{-x}\ (x>0)$를 갖는다. $U=X+Y$, $V=\dfrac{X}{X+Y}$라 할 때, 다음 물음에 답하시오. [4점]

(1) $(U,V)$의 결합확률밀도함수를 구하시오.
(2) $U$와 $V$가 서로 독립임을 보이고, $V$의 분포를 쓰시오.`,
 idea:R`역변환 $x=uv$, $y=u(1-v)$, 야코비안 절댓값 $u$. 결합밀도 $e^{-u}\cdot u$ ($u>0,\ 0<v<1$) → $u$만의 함수 × $v$만의 함수 → 독립, $V\sim U(0,1)$.`,
 flow:[{k:'calc',t:'x = uv, y = u(1−v)',d:''},{k:'calc',t:'|J| = |∂(x,y)/∂(u,v)| = u',d:''},{k:'calc',t:'f(u,v) = e⁻ᵘ·u, u > 0, 0 < v < 1',d:''},{k:'thm',t:'곱으로 분리 + 영역이 직사각형 → 독립',d:''},{k:'goal',t:'V ~ U(0,1)',d:''}],
 concepts:[C.jpdf, C.factor, C.unif],
 methods:[
  {name:'야코비안 변환', steps:[
   {t:'역변환', b:R`$x=uv,\ y=u-uv$. $x>0,y>0$ ⟺ $u>0,\ 0<v<1$.`},
   {t:'야코비안', b:R`$J=\det\begin{pmatrix}v&u\\1-v&-u\end{pmatrix}=-uv-u+uv=-u$ → $|J|=u$.`},
   {t:'(1)', b:R`$f_{U,V}(u,v)=f_{X,Y}(uv,u(1-v))\,|J|=e^{-u}\cdot u$ ($u>0,\ 0<v<1$).`, why:R`$f_{X,Y}(x,y)=e^{-x}e^{-y}=e^{-(x+y)}=e^{-u}$이라 $v$가 사라져요.`},
   {t:'(2)', b:R`$f_{U,V}(u,v)=(ue^{-u})\cdot1$, 영역도 $(0,\infty)\times(0,1)$로 곱 꼴 → 독립. $f_U(u)=ue^{-u}$, $f_V(v)=1\ (0<v<1)$ → $V\sim U(0,1)$.`}
  ]}
 ],
 answer:R`(1) $f_{U,V}(u,v)=ue^{-u}\ (u>0,\ 0<v<1)$ (2) 곱으로 분리되므로 독립, $V\sim U(0,1)$`,
 half:[R`**역변환과 $|J|=u$**가 맞으면 절반.`, R`**곱 분리 + 직사각형 영역**으로 독립 판정.`],
 traps:[R`야코비안을 $\partial(u,v)/\partial(x,y)$로 구했다면 역수를 써야 해요.`, R`영역이 곱 꼴이 아니면 식이 분리돼도 독립이 아니에요.`]},

// ═════════════ 확률변수의 변환 › 밀도·생성함수 기본 ═════════════
{cat:'trans', sub:'basic', kind:'기입형', pts:2, cards:['disttable'],
 title:R`적률생성함수 $\left(\frac13+\frac23e^t\right)^5$의 분산`,
 problem:R`확률변수 $X$의 적률생성함수가 $M_X(t)=\left(\dfrac13+\dfrac23e^t\right)^5$일 때, $\mathrm{Var}(X)$의 값을 구하시오. [2점]`,
 idea:R`이항분포 $B(n,p)$의 MGF $(1-p+pe^t)^n$ → $B(5,\frac23)$, 분산 $5\cdot\frac23\cdot\frac13=\frac{10}9$.`,
 flow:[{k:'thm',t:'(q + peᵗ)ⁿ = B(n,p)의 MGF',d:''},{k:'calc',t:'n=5, p=2/3',d:''},{k:'goal',t:'npq = 10/9',d:''}],
 concepts:[C.mgf, C.binom],
 methods:[
  {name:'분포 알아보기', steps:[
   {t:'식별', b:R`$B(5,\frac23)$ → $\mathrm{Var}=npq=5\cdot\frac23\cdot\frac13=\frac{10}9$.`}
  ]},
  {name:'미분', steps:[
   {t:'적률', b:R`$M'(0)=5\cdot\frac23=\frac{10}3$, $M''(0)=5\cdot4\cdot\left(\frac23\right)^2+5\cdot\frac23=\frac{80}9+\frac{30}9=\frac{110}9$ → $\mathrm{Var}=\frac{110}9-\frac{100}9=\frac{10}9$ ✓`}
  ]}
 ],
 answer:R`$\dfrac{10}{9}$`,
 check:[R`분산은 $M''(0)-M'(0)^2$. $M''(0)$만 쓰지 않기.`],
 traps:[R`$p$와 $q$ 자리를 바꿔 $p=\frac13$으로 보면 평균이 틀려요(분산은 같지만 다른 문항에서 틀림).`]},

{cat:'trans', sub:'basic', kind:'서술형', pts:4, cards:['evways'],
 title:R`기하분포의 MGF로 평균·분산, 그리고 $P(X>k)$`,
 problem:R`확률변수 $X$의 확률질량함수가 $P(X=k)=\left(\dfrac34\right)^{k-1}\dfrac14\ (k=1,2,3,\dots)$이다. 다음 물음에 답하시오. [4점]

(1) $X$의 적률생성함수 $M_X(t)$를 구하고, 이를 이용하여 $E(X)$와 $\mathrm{Var}(X)$를 구하시오.
(2) 자연수 $m$, $n$에 대하여 $P(X>m+n\mid X>m)=P(X>n)$임을 보이시오.`,
 idea:R`$M(t)=\dfrac{pe^t}{1-qe^t}$ ($p=\frac14$). $E=\frac1p=4$, $\mathrm{Var}=\frac{q}{p^2}=12$. $P(X>k)=q^k$이라 조건부확률이 $q^{n}$ → 무기억성.`,
 flow:[{k:'calc',t:'M(t) = Σ qᵏ⁻¹ p eᵏᵗ = peᵗ/(1 − qeᵗ)',d:'qeᵗ < 1'},{k:'calc',t:'E = 1/p = 4, Var = q/p² = 12',d:''},{k:'calc',t:'P(X > k) = qᵏ',d:''},{k:'goal',t:'q^{m+n}/q^m = qⁿ',d:''}],
 concepts:[C.mgf, C.discrete, C.varform, C.survival],
 methods:[
  {name:'MGF 미분', steps:[
   {t:'MGF', b:R`$M(t)=\sum_{k\ge1}q^{k-1}pe^{kt}=pe^t\sum_{j\ge0}(qe^t)^j=\dfrac{pe^t}{1-qe^t}$ ($t<-\ln q$).`},
   {t:'평균', b:R`$M'(t)=\dfrac{pe^t}{(1-qe^t)^2}$ → $M'(0)=\dfrac{p}{p^2}=\dfrac1p=4$.`},
   {t:'분산', b:R`$M''(t)=\dfrac{pe^t(1+qe^t)}{(1-qe^t)^3}$ → $M''(0)=\dfrac{1+q}{p^2}=\dfrac{7/4}{1/16}=28$ → $\mathrm{Var}=28-16=12$.`, why:R`$\ln M(t)$을 두 번 미분하면(누율생성함수) 분산이 바로 나와 계산이 짧아져요.`},
   {t:'(2)', b:R`$P(X>k)=\sum_{j>k}q^{j-1}p=q^k$ (처음 $k$번 모두 실패). $P(X>m+n\mid X>m)=\dfrac{q^{m+n}}{q^m}=q^n=P(X>n)$.`}
  ]},
  {name:'급수로 평균 (확인용)', steps:[
   {t:'꼬리합', b:R`$E(X)=\sum_{k\ge0}P(X>k)=\sum q^k=\frac1{1-q}=4$ ✓`}
  ]}
 ],
 answer:R`(1) $M_X(t)=\dfrac{\frac14e^t}{1-\frac34e^t}$, $E(X)=4$, $\mathrm{Var}(X)=12$ (2) $P(X>k)=\left(\frac34\right)^k$이므로 성립`,
 half:[R`**MGF 등비급수 합**과 **$E=4$**.`, R`**$P(X>k)=q^k$**를 보이면 (2) 해결.`],
 traps:[R`'실패 횟수' 기하분포($k=0,1,\dots$)와 혼동하면 평균이 3이 돼요. 정의역 확인.`]},

// ═════════════ 정규분포와 추정 › 정규분포의 선형결합 ═════════════
{cat:'normal', sub:'lin', kind:'기입형', pts:2, cards:[],
 title:R`$X\sim N(1,4)$, $Y\sim N(2,9)$ 독립, $P(2X-Y>5)$`,
 problem:R`서로 독립인 두 확률변수 $X$, $Y$가 각각 정규분포 $N(1,\,2^2)$, $N(2,\,3^2)$을 따를 때, $P(2X-Y>5)$의 값을 구하시오. (단, $Z$가 표준정규분포를 따를 때 $P(0\le Z\le1)=0.3413$, $P(0\le Z\le1.5)=0.4332$, $P(0\le Z\le2)=0.4772$로 계산한다.) [2점]`,
 idea:R`$2X-Y\sim N(2-2,\ 4\cdot4+9)=N(0,25)$ → $P(Z>1)=0.5-0.3413=0.1587$.`,
 flow:[{k:'thm',t:'독립 정규의 선형결합은 정규',d:''},{k:'calc',t:'평균 2·1 − 2 = 0, 분산 4·4 + 1·9 = 25',d:''},{k:'goal',t:'P(Z > 1) = 0.1587',d:''}],
 concepts:[C.normlin, C.standard],
 methods:[
  {name:'선형결합', steps:[
   {t:'분포', b:R`$E(2X-Y)=2-2=0$, $\mathrm{Var}(2X-Y)=4\mathrm{Var}X+\mathrm{Var}Y=16+9=25$.`, why:R`빼더라도 분산은 더해요: $\mathrm{Var}(-Y)=(-1)^2\mathrm{Var}Y$.`},
   {t:'확률', b:R`$P(2X-Y>5)=P\left(Z>\frac{5-0}{5}\right)=P(Z>1)=0.5-0.3413=0.1587$.`}
  ]}
 ],
 answer:R`$0.1587$`,
 check:[R`분산에 계수 제곱: $2^2\cdot4=16$.`],
 traps:[R`$\mathrm{Var}(2X-Y)=2\cdot4-9$처럼 계산하지 않기.`]},

{cat:'normal', sub:'lin', kind:'서술형', pts:4, cards:['chitf'],
 title:R`정규표본의 $S^2$: 카이제곱분포와 $t$분포`,
 problem:R`$X_1,\dots,X_5$가 정규분포 $N(\mu,\,2^2)$에서 뽑은 확률표본이고, $\bar X$와 $S^2=\dfrac14\sum_{i=1}^5(X_i-\bar X)^2$을 각각 표본평균, 표본분산이라 하자. 다음 물음에 답하시오. (단, $\chi^2_{0.05}(4)=9.488$이다.) [4점]

(1) $P(S^2>c)=0.05$를 만족하는 상수 $c$를 구하시오.
(2) $T=\dfrac{\bar X-\mu}{S/\sqrt5}$가 따르는 분포의 이름과 자유도를 쓰고, 그 근거를 설명하시오.`,
 idea:R`$\frac{(n-1)S^2}{\sigma^2}=\frac{4S^2}{4}=S^2\sim\chi^2(4)$ → $c=9.488$. $T=\dfrac{Z}{\sqrt{\chi^2(4)/4}}$, $\bar X$와 $S^2$ 독립 → $t(4)$.`,
 flow:[{k:'thm',t:'(n−1)S²/σ² ~ χ²(n−1)',d:''},{k:'calc',t:'4S²/4 = S² ~ χ²(4) → c = 9.488',d:''},{k:'thm',t:'X̄ ⫫ S² (정규표본)',d:''},{k:'goal',t:'T ~ t(4)',d:''}],
 concepts:[C.xbar, C.s2],
 methods:[
  {name:'정규표본 정리', steps:[
   {t:'(1)', b:R`$\dfrac{(n-1)S^2}{\sigma^2}=\dfrac{4S^2}{4}=S^2\sim\chi^2(4)$ → $P(S^2>c)=0.05$ ⟺ $c=\chi^2_{0.05}(4)=9.488$.`},
   {t:'(2) 분해', b:R`$T=\dfrac{(\bar X-\mu)/(\sigma/\sqrt5)}{\sqrt{\frac{(n-1)S^2/\sigma^2}{n-1}}}=\dfrac{Z}{\sqrt{W/4}}$, $Z\sim N(0,1)$, $W\sim\chi^2(4)$.`, why:R`분자·분모를 $\sigma$로 나누면 모르는 $\sigma$가 사라져요. 그래서 $\sigma$를 모를 때 $t$분포를 써요.`},
   {t:'(2) 결론', b:R`정규모집단에서 $\bar X$와 $S^2$은 독립 → $Z$와 $W$ 독립 → $T\sim t(4)$ (자유도 $n-1=4$).`}
  ]}
 ],
 answer:R`(1) $c=9.488$ (2) 자유도 $4$인 $t$분포 ($Z/\sqrt{W/4}$ 꼴, $\bar X$와 $S^2$ 독립)`,
 half:[R`**$(n-1)S^2/\sigma^2\sim\chi^2(n-1)$**을 쓰면 절반.`, R`**$t$분포 정의와 독립성** 근거.`],
 traps:[R`자유도를 5로 쓰기 쉬워요. 표본평균을 추정하며 1을 잃어요.`, R`$\sigma^2=4$라서 $4S^2/4$가 우연히 $S^2$이 된 것. 다른 $\sigma$면 $c$가 달라져요.`]},

// ═════════════ 정규분포와 추정 › 신뢰구간 ═════════════
{cat:'normal', sub:'ci', kind:'기입형', pts:2, cards:[],
 title:R`신뢰구간의 길이를 2 이하로 하는 최소 표본 크기`,
 problem:R`표준편차가 $10$인 정규모집단의 모평균 $m$을 크기 $n$인 표본으로 신뢰도 $95\%$로 추정할 때, 신뢰구간의 길이가 $2$ 이하가 되도록 하는 자연수 $n$의 최솟값을 구하시오. (단, $P(|Z|\le1.96)=0.95$) [2점]`,
 idea:R`길이 $2\cdot1.96\cdot\frac{10}{\sqrt n}\le2$ → $\sqrt n\ge19.6$ → $n\ge384.16$ → $385$.`,
 flow:[{k:'calc',t:'길이 = 2·1.96·σ/√n',d:''},{k:'calc',t:'39.2/√n ≤ 2 → √n ≥ 19.6',d:''},{k:'goal',t:'n ≥ 384.16 → 385',d:''}],
 concepts:[C.ci],
 methods:[
  {name:'부등식', steps:[
   {t:'풀이', b:R`$\dfrac{39.2}{\sqrt n}\le2$ ⟺ $\sqrt n\ge19.6$ ⟺ $n\ge384.16$ → 최소 자연수 $385$.`}
  ]}
 ],
 answer:R`$385$`,
 check:[R`'이하'이므로 올림. $384$이면 길이가 2보다 조금 커요.`],
 traps:[R`길이는 $2\times$(오차한계). 오차한계만 2 이하로 두면 $n=97$로 틀려요.`]},

{cat:'normal', sub:'ci', kind:'서술형', pts:4, cards:['testing'],
 title:R`단측 가설검정: 기각 여부와 유의확률`,
 problem:R`어느 공장에서 생산하는 부품의 무게는 정규분포 $N(m,\,15^2)$을 따른다. 귀무가설 $H_0:m=100$, 대립가설 $H_1:m>100$을 유의수준 $5\%$에서 검정하려고 크기 $36$인 표본을 뽑았더니 표본평균이 $104$였다. 다음 물음에 답하시오. (단, $P(0\le Z\le1.6)=0.4452$, $P(0\le Z\le1.645)=0.45$) [4점]

(1) 검정통계량의 값과 기각역을 구하고, $H_0$의 기각 여부를 판정하시오.
(2) 유의확률(p-값)을 구하고 (1)의 판정과 일치함을 설명하시오.`,
 idea:R`$z=\frac{104-100}{15/6}=1.6$, 기각역 $z\ge1.645$ → 기각 못 함. p-값 $P(Z\ge1.6)=0.0548>0.05$ → 같은 결론.`,
 flow:[{k:'calc',t:'z = (X̄ − 100)/(σ/√n) = 4/2.5 = 1.6',d:''},{k:'thm',t:'우측 단측 기각역: z ≥ z₀.₀₅ = 1.645',d:''},{k:'calc',t:'p = P(Z ≥ 1.6) = 0.0548',d:''},{k:'goal',t:'H₀ 기각 못 함',d:''}],
 concepts:[C.xbar, C.standard],
 methods:[
  {name:'기각역과 p-값', steps:[
   {t:'(1) 통계량', b:R`$Z=\dfrac{\bar X-100}{15/\sqrt{36}}$, $H_0$ 아래 $N(0,1)$. 값 $z=\dfrac{4}{2.5}=1.6$.`},
   {t:'(1) 기각역', b:R`$H_1:m>100$ → 우측 단측. $P(Z\ge1.645)=0.05$ → 기각역 $Z\ge1.645$. $1.6<1.645$ → $H_0$를 기각하지 않음.`, why:R`대립가설 방향으로만 기각역을 둬요. 양측이면 $|Z|\ge1.96$.`},
   {t:'(2)', b:R`p-값 $=P(Z\ge1.6)=0.5-0.4452=0.0548$. p-값 $>0.05$이면 기각하지 않음 → (1)과 일치. (p-값 ≤ α ⟺ 통계량이 기각역에 있음)`}
  ]}
 ],
 answer:R`(1) $z=1.6$, 기각역 $Z\ge1.645$, 기각하지 않음 (2) $0.0548$, $0.0548>0.05$이므로 같은 결론`,
 half:[R`**$z=1.6$과 단측 기각역 $1.645$**.`, R`**p-값 0.0548과 α 비교**.`],
 traps:[R`양측 기준 $1.96$을 쓰면 결론은 같아도 기각역이 틀려 감점.`, R`'$H_0$를 채택한다'보다 '기각할 근거가 없다'가 정확한 표현.`]},

// ═════════════ 정규분포와 추정 › 정규근사·중심극한정리 ═════════════
{cat:'normal', sub:'clt', kind:'기입형', pts:2, cards:['cheb'],
 title:R`체비셰프 부등식으로 $P(40<X<60)$의 하한`,
 problem:R`확률변수 $X$의 평균이 $50$, 분산이 $25$일 때, 체비셰프 부등식으로 얻을 수 있는 $P(40<X<60)$의 하한을 구하시오. [2점]`,
 idea:R`$P(|X-\mu|<k\sigma)\ge1-\frac1{k^2}$, $k\sigma=10$, $\sigma=5$ → $k=2$ → $\frac34$.`,
 flow:[{k:'thm',t:'P(|X−μ| ≥ c) ≤ σ²/c²',d:''},{k:'calc',t:'c = 10: 25/100 = 1/4',d:''},{k:'goal',t:'≥ 3/4',d:''}],
 concepts:[],
 methods:[
  {name:'체비셰프', steps:[
   {t:'적용', b:R`$P(40<X<60)=P(|X-50|<10)\ge1-\dfrac{25}{10^2}=\dfrac34$.`}
  ]}
 ],
 answer:R`$\dfrac34$`,
 check:[R`분산 25를 표준편차로 착각해 $25/100$을 $5/100$으로 쓰지 않기.`],
 traps:[R`정규분포라고 가정해 $0.9544$를 쓰면 오답. 분포가 주어지지 않았어요.`]},

{cat:'normal', sub:'clt', kind:'서술형', pts:4, cards:['cheb'],
 title:R`균등분포 48개의 합: 중심극한정리와 체비셰프 비교`,
 problem:R`$X_1,\dots,X_{48}$이 서로 독립이고 각각 구간 $(0,1)$에서 균등분포를 따른다. $S=\sum_{i=1}^{48}X_i$, $\bar X=\dfrac{S}{48}$이라 할 때, 다음 물음에 답하시오. (단, $P(0\le Z\le1)=0.3413$) [4점]

(1) 중심극한정리를 이용하여 $P(S>26)$의 근삿값을 구하시오.
(2) 체비셰프 부등식을 이용하여 $P\left(\left|\bar X-\frac12\right|\ge0.1\right)$의 상한을 구하시오.`,
 idea:R`$E(S)=24$, $\mathrm{Var}(S)=48\cdot\frac1{12}=4$ → $P(Z>1)=0.1587$. $\mathrm{Var}(\bar X)=\frac{1}{576}$ → 상한 $\frac{1/576}{0.01}=\frac{25}{144}$.`,
 flow:[{k:'calc',t:'E(Xᵢ) = 1/2, Var(Xᵢ) = 1/12',d:''},{k:'calc',t:'S ≈ N(24, 4)',d:''},{k:'calc',t:'P(S > 26) ≈ P(Z > 1) = 0.1587',d:''},{k:'calc',t:'Var(X̄) = 1/576 → (1/576)/0.01',d:''},{k:'goal',t:'0.1587, 25/144',d:''}],
 concepts:[C.clt, C.unif, C.xbar],
 methods:[
  {name:'CLT와 체비셰프', steps:[
   {t:'(1)', b:R`$E(S)=48\cdot\frac12=24$, $\mathrm{Var}(S)=48\cdot\frac1{12}=4$. 중심극한정리로 $S\approx N(24,2^2)$ → $P(S>26)\approx P(Z>1)=0.1587$.`, why:R`연속분포의 합이라 연속성 수정이 필요 없어요(이항분포 근사와 달라요).`},
   {t:'(2)', b:R`$\mathrm{Var}(\bar X)=\dfrac{1/12}{48}=\dfrac1{576}$. $P(|\bar X-\frac12|\ge0.1)\le\dfrac{1/576}{0.01}=\dfrac{100}{576}=\dfrac{25}{144}$.`},
   {t:'의미', b:R`CLT로 같은 확률을 근사하면 $P(|Z|\ge2.4)\approx0.016$으로 훨씬 작아요. 체비셰프는 분포를 몰라도 되는 대신 느슨한 상한이에요.`}
  ]}
 ],
 answer:R`(1) $0.1587$ (2) $\dfrac{25}{144}$`,
 half:[R`**$E(S)=24$, $\mathrm{Var}(S)=4$**.`, R`**$\mathrm{Var}(\bar X)=\frac1{576}$**으로 체비셰프 적용.`],
 traps:[R`균등분포 분산 $\frac1{12}$를 $\frac14$로 착각하지 않기.`]},

// ═════════════ 정규분포와 추정 › 표본통계량 ═════════════
{cat:'normal', sub:'stat', kind:'기입형', pts:2, cards:['estimator'],
 title:R`$U(0,\theta)$에서 $c\max X_i$가 불편추정량이 되는 $c$`,
 problem:R`$X_1,X_2,X_3,X_4$가 구간 $(0,\theta)$에서 균등분포를 따르는 확률표본이고 $M=\max(X_1,\dots,X_4)$이다. $cM$이 $\theta$의 불편추정량이 되도록 하는 상수 $c$의 값을 구하시오. [2점]`,
 idea:R`$P(M\le x)=(x/\theta)^4$ → $E(M)=\frac45\theta$ → $c=\frac54$.`,
 flow:[{k:'calc',t:'f_M(x) = 4x³/θ⁴',d:''},{k:'calc',t:'E(M) = 4θ/5',d:''},{k:'goal',t:'c = 5/4',d:''}],
 concepts:[C.unif, C.minsurv],
 methods:[
  {name:'최댓값의 기댓값', steps:[
   {t:'계산', b:R`$E(M)=\int_0^\theta x\cdot\frac{4x^3}{\theta^4}dx=\frac45\theta$ → $E(cM)=\theta$ ⟺ $c=\frac54$.`}
  ]}
 ],
 answer:R`$\dfrac54$`,
 check:[R`일반식 $E(M)=\frac{n}{n+1}\theta$ → $c=\frac{n+1}n$.`],
 traps:[R`$2\bar X$도 불편추정량이지만 묻는 것은 $M$의 상수배.`]},

{cat:'normal', sub:'stat', kind:'서술형', pts:4, cards:['estimator'],
 title:R`포아송 모수의 최대가능도추정량과 불편성`,
 problem:R`$X_1,\dots,X_n$이 평균이 $\lambda\,(>0)$인 포아송분포에서 뽑은 확률표본이다. 다음 물음에 답하시오. [4점]

(1) $\lambda$의 최대가능도추정량 $\hat\lambda$을 구하시오.
(2) $\hat\lambda$이 불편추정량임을 보이고 $\mathrm{Var}(\hat\lambda)$을 구하시오. 또, 관측값이 $2,0,3,1,4$일 때 추정값을 구하시오.`,
 idea:R`$\ln L=-n\lambda+(\sum x_i)\ln\lambda-\sum\ln x_i!$, 미분 $=0$ → $\hat\lambda=\bar X$. $E(\bar X)=\lambda$, $\mathrm{Var}=\frac\lambda n$. 추정값 $2$.`,
 flow:[{k:'calc',t:'L(λ) = Π e^{−λ} λ^{xᵢ}/xᵢ!',d:''},{k:'calc',t:'(ln L)′ = −n + Σxᵢ/λ = 0',d:''},{k:'goal',t:'λ̂ = X̄',d:''},{k:'calc',t:'E = λ, Var = λ/n',d:''},{k:'goal',t:'추정값 2',d:''}],
 concepts:[C.xbar],
 methods:[
  {name:'로그가능도', steps:[
   {t:'(1)', b:R`$\ln L(\lambda)=-n\lambda+\left(\sum x_i\right)\ln\lambda-\sum\ln(x_i!)$. $\dfrac{d}{d\lambda}\ln L=-n+\dfrac{\sum x_i}{\lambda}=0$ → $\lambda=\bar x$. 이계도함수 $-\frac{\sum x_i}{\lambda^2}<0$ → 최대 → $\hat\lambda=\bar X$.`, why:R`곱을 다루기 어려우니 로그를 취해 합으로 바꿔요. 로그는 증가함수라 최대점이 같아요.`},
   {t:'(2)', b:R`$E(\bar X)=\frac1n\sum E(X_i)=\lambda$ → 불편. $\mathrm{Var}(\bar X)=\frac{\lambda}{n}$. 추정값 $\frac{2+0+3+1+4}5=2$.`}
  ]}
 ],
 answer:R`(1) $\hat\lambda=\bar X$ (2) $E(\hat\lambda)=\lambda$, $\mathrm{Var}(\hat\lambda)=\dfrac\lambda n$, 추정값 $2$`,
 half:[R`**로그가능도 미분 = 0**으로 $\bar X$.`, R`**불편성과 분산 $\lambda/n$**.`],
 traps:[R`$\sum x_i=0$이면 $\hat\lambda=0$이 모수공간 밖이에요. 서술 시 '$\sum x_i>0$일 때'를 붙이면 더 정확해요.`]},

// ═════════════ 결합분포 › 조건부 분포 ═════════════
{cat:'joint', sub:'cond', kind:'기입형', pts:2, cards:['bayes'],
 title:R`베이즈 정리: 양성 판정을 받은 사람이 실제 감염자일 확률`,
 problem:R`어느 질병의 감염률은 $1\%$이다. 이 질병의 검사는 감염자를 $95\%$의 확률로 양성 판정하고, 비감염자를 $5\%$의 확률로 양성 판정한다. 임의로 뽑은 한 사람이 양성 판정을 받았을 때, 이 사람이 감염자일 확률을 기약분수로 구하시오. [2점]`,
 idea:R`$\dfrac{0.01\times0.95}{0.01\times0.95+0.99\times0.05}=\dfrac{95}{590}=\dfrac{19}{118}$.`,
 flow:[{k:'thm',t:'P(D|+) = P(D)P(+|D) / P(+)',d:''},{k:'calc',t:'P(+) = 0.0095 + 0.0495 = 0.059',d:''},{k:'goal',t:'19/118',d:''}],
 concepts:[C.condp],
 methods:[
  {name:'베이즈 정리', steps:[
   {t:'전확률', b:R`$P(+)=0.01\cdot0.95+0.99\cdot0.05=0.0095+0.0495=0.059$.`},
   {t:'답', b:R`$P(D\mid+)=\dfrac{0.0095}{0.059}=\dfrac{95}{590}=\dfrac{19}{118}\ (\approx0.161)$.`}
  ]},
  {name:'인원으로 생각하기', steps:[
   {t:'10000명', b:R`감염 100명 중 양성 95명, 비감염 9900명 중 양성 495명 → $\frac{95}{590}$ ✓`}
  ]}
 ],
 answer:R`$\dfrac{19}{118}$`,
 check:[R`$95/590$을 5로 약분 → $19/118$.`],
 traps:[R`검사 정확도 95%를 그대로 답으로 쓰는 실수(기저율 무시).`]},

{cat:'joint', sub:'cond', kind:'서술형', pts:4, cards:[],
 title:R`$f(x,y)=2\ (0<x<y<1)$: 조건부 밀도와 조건부 기댓값`,
 problem:R`$(X,Y)$의 결합확률밀도함수가 $f(x,y)=2\ (0<x<y<1)$, 그 외에서는 $0$이다. 다음 물음에 답하시오. [4점]

(1) $X=x\ (0<x<1)$일 때 $Y$의 조건부 확률밀도함수와 $E(Y\mid X=x)$를 구하시오.
(2) (1)을 이용하여 $E(Y)$를 구하시오.`,
 idea:R`$f_X(x)=2(1-x)$ → $f_{Y|X}(y|x)=\frac1{1-x}$ ($x<y<1$) 균등 → 조건부 기댓값 $\frac{1+x}2$. $E(Y)=E\left[\frac{1+X}2\right]=\frac{1+1/3}{2}=\frac23$.`,
 flow:[{k:'calc',t:'f_X(x) = ∫ₓ¹ 2 dy = 2(1−x)',d:''},{k:'calc',t:'f(y|x) = 1/(1−x), x < y < 1',d:'균등분포'},{k:'calc',t:'E(Y|X=x) = (1+x)/2',d:''},{k:'thm',t:'E(Y) = E[E(Y|X)]',d:''},{k:'goal',t:'2/3',d:''}],
 concepts:[C.condpdf, C.condE, C.jpdf],
 methods:[
  {name:'반복 기댓값', steps:[
   {t:'주변밀도', b:R`$f_X(x)=\int_x^12\,dy=2(1-x)$ ($0<x<1$).`, why:R`$y$의 범위는 $x$보다 크고 1보다 작은 구간이에요. 영역 $0<x<y<1$을 먼저 그려 보세요.`},
   {t:'(1)', b:R`$f_{Y|X}(y\mid x)=\dfrac{2}{2(1-x)}=\dfrac1{1-x}$ ($x<y<1$) → 구간 $(x,1)$의 균등분포 → $E(Y\mid X=x)=\dfrac{1+x}{2}$.`},
   {t:'(2)', b:R`$E(X)=\int_0^1x\cdot2(1-x)dx=\frac13$ → $E(Y)=E\left[\frac{1+X}2\right]=\frac{1+\frac13}{2}=\frac23$.`}
  ]},
  {name:'직접 확인', steps:[
   {t:'주변밀도로', b:R`$f_Y(y)=\int_0^y2\,dx=2y$ → $E(Y)=\int_0^12y^2dy=\frac23$ ✓`}
  ]}
 ],
 answer:R`(1) $f_{Y|X}(y\mid x)=\dfrac1{1-x}\ (x<y<1)$, $E(Y\mid X=x)=\dfrac{1+x}2$ (2) $\dfrac23$`,
 half:[R`**$f_X(x)=2(1-x)$**과 **조건부 밀도 $\frac1{1-x}$**.`, R`**반복 기댓값 법칙** 적용.`],
 traps:[R`조건부 밀도의 범위 $x<y<1$을 빠뜨리면 감점.`]},

// ═════════════ 결합분포 › 독립·공분산 ═════════════
{cat:'joint', sub:'indep', kind:'기입형', pts:2, cards:['binormal'],
 title:R`이변량 정규분포의 조건부 평균과 분산`,
 problem:R`$(X,Y)$가 이변량 정규분포를 따르고 $E(X)=E(Y)=0$, $\mathrm{Var}(X)=\mathrm{Var}(Y)=1$, 상관계수가 $\dfrac12$이다. $E(Y\mid X=2)+\mathrm{Var}(Y\mid X=2)$의 값을 구하시오. [2점]`,
 idea:R`$E(Y|X=x)=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)=\frac x2$, $\mathrm{Var}(Y|X)=\sigma_Y^2(1-\rho^2)=\frac34$ → $1+\frac34=\frac74$.`,
 flow:[{k:'thm',t:'Y|X=x ~ N(μ_Y + ρσ_Y/σ_X (x−μ_X), σ_Y²(1−ρ²))',d:''},{k:'calc',t:'평균 1, 분산 3/4',d:''},{k:'goal',t:'7/4',d:''}],
 concepts:[C.condE],
 methods:[
  {name:'공식', steps:[
   {t:'계산', b:R`$E(Y\mid X=2)=0+\frac12\cdot2=1$, $\mathrm{Var}(Y\mid X=2)=1-\frac14=\frac34$ → $\frac74$.`, why:R`이변량 정규에서는 조건부 분산이 $x$에 관계없이 일정해요.`}
  ]}
 ],
 answer:R`$\dfrac74$`,
 check:[R`조건부 분산은 $1-\rho^2$, $1-\rho$ 아님.`],
 traps:[R`조건부 분산에 $x$를 넣으려 하지 않기.`]},

{cat:'joint', sub:'indep', kind:'서술형', pts:4, cards:['binormal'],
 title:R`공분산 0이지만 독립이 아닌 예 $Y=X^2$`,
 problem:R`확률변수 $X$가 구간 $(-1,1)$에서 균등분포를 따르고 $Y=X^2$이라 하자. 다음 물음에 답하시오. [4점]

(1) $\mathrm{Cov}(X,Y)=0$임을 보이시오.
(2) $X$와 $Y$가 독립이 아님을 보이시오. 또, $(X,Y)$가 이변량 정규분포를 따르는 경우에는 공분산이 $0$이면 독립인 이유를 설명하시오.`,
 idea:R`$\mathrm{Cov}=E(X^3)-E(X)E(X^2)=0$ (홀함수 대칭). 그러나 $P(X>\frac12,\ Y<\frac14)=0\ne P(X>\frac12)P(Y<\frac14)=\frac14\cdot\frac12$. 이변량 정규는 $\rho=0$이면 결합밀도가 곱으로 분리.`,
 flow:[{k:'calc',t:'E(X) = 0, E(X³) = 0',d:''},{k:'goal',t:'Cov = 0',d:''},{k:'calc',t:'{X > 1/2} ∩ {Y < 1/4} = ∅',d:''},{k:'calc',t:'P(X>1/2)P(Y<1/4) = 1/8 ≠ 0',d:''},{k:'thm',t:'이변량 정규: ρ = 0 → 밀도 곱 분리',d:''}],
 concepts:[C.cov, C.indepdef, C.unif],
 methods:[
  {name:'반례 사건', steps:[
   {t:'(1)', b:R`$E(X)=0$, $E(XY)=E(X^3)=\int_{-1}^1\frac{x^3}{2}dx=0$ → $\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$.`},
   {t:'(2) 독립 아님', b:R`$X>\frac12$이면 $Y=X^2>\frac14$ → $P(X>\frac12,\ Y<\frac14)=0$. 그런데 $P(X>\frac12)=\frac14$, $P(Y<\frac14)=P(|X|<\frac12)=\frac12$ → 곱 $\frac18\ne0$ → 독립 아님.`, why:R`공분산은 '선형' 관계만 재요. $Y=X^2$처럼 비선형으로 완전히 결정돼도 공분산이 0일 수 있어요.`},
   {t:'(2) 이변량 정규', b:R`밀도 $\propto\exp\left(-\frac{1}{2(1-\rho^2)}\left[\tilde x^2-2\rho\tilde x\tilde y+\tilde y^2\right]\right)$. $\rho=0$이면 교차항이 사라져 $f(x,y)=f_X(x)f_Y(y)$ → 독립.`}
  ]}
 ],
 answer:R`(1) $E(X^3)=0$이므로 $\mathrm{Cov}=0$ (2) $P(X>\frac12,Y<\frac14)=0\ne\frac18$; 이변량 정규는 $\rho=0$이면 밀도가 곱으로 분리`,
 half:[R`**$\mathrm{Cov}=E(X^3)-0=0$**.`, R`**구체적 사건으로 독립 깨짐** 제시.`],
 traps:[R`'공분산 0 ⟹ 독립'을 일반적으로 쓰면 오답. 정규 결합일 때만.`]},

// ═════════════ 결합분포 › 기댓값·분산 ═════════════
{cat:'joint', sub:'ev', kind:'기입형', pts:2, cards:['indicator'],
 title:R`주사위 5번 던질 때 나온 서로 다른 눈의 개수의 기댓값`,
 problem:R`주사위 한 개를 $5$번 던질 때 나온 서로 다른 눈의 개수를 $X$라 하자. $E(X)$의 값을 기약분수로 구하시오. [2점]`,
 idea:R`눈 $k$가 한 번이라도 나오면 $I_k=1$. $E(X)=\sum E(I_k)=6\left(1-\left(\frac56\right)^5\right)=\frac{4651}{1296}$.`,
 flow:[{k:'thm',t:'X = Σ I_k, E(X) = Σ P(I_k = 1)',d:''},{k:'calc',t:'P(k가 나옴) = 1 − (5/6)⁵',d:''},{k:'goal',t:'6(1 − 3125/7776) = 4651/1296',d:''}],
 concepts:[C.discrete],
 methods:[
  {name:'지시변수', steps:[
   {t:'분해', b:R`$X=I_1+\cdots+I_6$, $I_k=1$ ⟺ 눈 $k$가 적어도 한 번 나옴.`, why:R`지시변수들은 독립이 아니지만, 기댓값의 선형성은 독립이 아니어도 성립해요.`},
   {t:'계산', b:R`$E(I_k)=1-\left(\frac56\right)^5=1-\frac{3125}{7776}=\frac{4651}{7776}$ → $E(X)=6\cdot\frac{4651}{7776}=\frac{4651}{1296}\ (\approx3.59)$.`}
  ]}
 ],
 answer:R`$\dfrac{4651}{1296}$`,
 check:[R`$1\le E(X)\le5$ 범위 확인 ✓`],
 traps:[R`분포를 직접 구하면(1~5개 경우) 계산이 매우 길어요.`]},

{cat:'joint', sub:'ev', kind:'서술형', pts:4, cards:['indicator'],
 title:R`랜덤 순열의 고정점 개수: 평균과 분산`,
 problem:R`$n\ (\ge2)$명이 각자 모자를 벗어 섞은 뒤 임의로 하나씩 다시 가져간다. 자기 모자를 가져간 사람의 수를 $X$라 할 때, 다음 물음에 답하시오. [4점]

(1) 지시변수를 이용하여 $E(X)$를 구하시오.
(2) $\mathrm{Var}(X)$를 구하시오.`,
 idea:R`$X=\sum I_i$, $E(I_i)=\frac1n$ → $E=1$. $E(I_iI_j)=\frac{1}{n(n-1)}$ → $\mathrm{Cov}(I_i,I_j)=\frac1{n^2(n-1)}$ → $\mathrm{Var}=n\cdot\frac1n(1-\frac1n)+n(n-1)\cdot\frac{1}{n^2(n-1)}=1$.`,
 flow:[{k:'calc',t:'E(Iᵢ) = 1/n → E(X) = 1',d:''},{k:'calc',t:'Var(Iᵢ) = (1/n)(1 − 1/n)',d:''},{k:'calc',t:'P(Iᵢ = Iⱼ = 1) = 1/(n(n−1))',d:''},{k:'calc',t:'Cov(Iᵢ, Iⱼ) = 1/(n²(n−1))',d:''},{k:'goal',t:'Var(X) = (1 − 1/n) + 1/n = 1',d:''}],
 concepts:[C.cov, C.varform],
 methods:[
  {name:'분산 = 분산 합 + 공분산 합', steps:[
   {t:'(1)', b:R`$I_i=1$ ⟺ $i$번째 사람이 자기 모자. $P=\frac1n$ → $E(X)=n\cdot\frac1n=1$.`},
   {t:'공분산', b:R`$i\ne j$: $E(I_iI_j)=\frac{(n-2)!}{n!}=\frac{1}{n(n-1)}$ → $\mathrm{Cov}=\frac{1}{n(n-1)}-\frac1{n^2}=\frac{1}{n^2(n-1)}$.`},
   {t:'(2)', b:R`$\mathrm{Var}(X)=\sum\mathrm{Var}(I_i)+\sum_{i\ne j}\mathrm{Cov}(I_i,I_j)=n\cdot\frac1n\left(1-\frac1n\right)+n(n-1)\cdot\frac{1}{n^2(n-1)}=1-\frac1n+\frac1n=1$.`, why:R`순서쌍 $(i,j)$, $i\ne j$는 $n(n-1)$개예요. 무순서쌍으로 세면 앞에 2를 곱해야 해요.`}
  ]},
  {name:'$E(X^2)$로', steps:[
   {t:'계산', b:R`$E(X^2)=E(X)+E(X(X-1))=1+n(n-1)\cdot\frac{1}{n(n-1)}=2$ → $\mathrm{Var}=2-1=1$ ✓`}
  ]}
 ],
 answer:R`(1) $1$ (2) $1$`,
 half:[R`**지시변수 분해로 $E=1$**.`, R`**$E(I_iI_j)=\frac1{n(n-1)}$**을 구하면 (2) 절반.`],
 traps:[R`지시변수가 독립이라 보고 $\mathrm{Var}=1-\frac1n$으로 쓰면 오답.`]}
];
})();
