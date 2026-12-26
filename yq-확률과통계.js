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
   {t:'MGF', b:R`$X$와 $Y$가 독립이므로 $M_{X+Y}(t)=M_X(t)M_Y(t)=e^{2(e^t-1)}e^{3(e^t-1)}=e^{5(e^t-1)}$이다. 적률생성함수의 유일성에 의하여 $X+Y\sim\mathrm{Poi}(5)$이다.`, why:R`독립이면 합의 MGF는 MGF의 곱이고, MGF가 같으면 분포가 같아요.`},
   {t:'확률', b:R`따라서 $P(X+Y=2)=e^{-5}\dfrac{5^2}{2!}=\dfrac{25}{2}e^{-5}$이다.`}
  ]},
  {name:'직접 합', steps:[
   {t:'경우 나누기', b:R`$X=k$인 경우로 나누면 독립성에 의하여 $P(X+Y=2)=\sum_{k=0}^2P(X=k)P(Y=2-k)=e^{-5}\left(\frac{3^2}{2}+2\cdot3+\frac{2^2}{2}\right)=e^{-5}\cdot\frac{9+12+4}{2}=\frac{25}2e^{-5}$이다.`}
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
   {t:'적분 범위', b:R`합성곱의 피적분함수 $f_X(x)f_Y(z-x)$가 0이 아니려면 $x>0$이고 $z-x>0$이어야 하므로 적분 범위는 $0<x<z$이고, $z>0$이다.`, why:R`합성곱에서 가장 많이 틀리는 곳이 적분 범위예요. 두 밀도가 동시에 0이 아닌 구간을 먼저 잡아요.`},
   {t:'(1)', b:R`(1) 따라서 $z>0$에서 $f_Z(z)=\int_0^z e^{-x}e^{-(z-x)}dx=\int_0^z e^{-z}dx=ze^{-z}$이다.`},
   {t:'(2)', b:R`(2) 부분적분을 하면 $P(Z\le2)=\int_0^2 ze^{-z}dz=\left[-ze^{-z}\right]_0^2+\int_0^2e^{-z}dz=-2e^{-2}+1-e^{-2}=1-3e^{-2}$이다.`}
  ]},
  {name:'MGF와 감마분포', steps:[
   {t:'MGF', b:R`$X$, $Y$의 적률생성함수는 $\frac1{1-t}$이고 독립이므로 $M_Z(t)=\left(\frac1{1-t}\right)^2$이다. 따라서 $Z\sim\Gamma(2,1)$이고 밀도는 $\frac{1}{\Gamma(2)}z e^{-z}=ze^{-z}$이다.`}
  ]},
  {name:'영역의 확률 (2)', steps:[
   {t:'이중적분', b:R`영역의 확률로 직접 계산하면 $P(X+Y\le2)=\int_0^2\int_0^{2-x}e^{-x-y}dy\,dx=\int_0^2(e^{-x}-e^{-2})dx=1-e^{-2}-2e^{-2}$이다.`}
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
   {t:'최댓값', b:R`$M\le x$인 것은 세 값이 모두 $x$ 이하인 것과 동치이므로 독립성에 의하여 $P(M\le x)=x^3$이다. 따라서 $f_M(x)=3x^2$이고 $E(M)=\int_0^13x^3dx=\frac34$이다.`},
   {t:'최솟값', b:R`$m>x$인 것은 세 값이 모두 $x$보다 큰 것과 동치이므로 $P(m>x)=(1-x)^3$이다. 음이 아닌 확률변수에 대하여 $E(m)=\int_0^1P(m>x)dx$이므로 $E(m)=\frac14$이다.`, why:R`음이 아닌 확률변수는 $E(X)=\int_0^\infty P(X>x)dx$로 구하면 빨라요.`},
   {t:'답', b:R`기댓값의 선형성에 의하여 $E(M-m)=\frac34-\frac14=\frac12$이다.`}
  ]},
  {name:'균등 순서통계량 공식', steps:[
   {t:'공식', b:R`$U(0,1)$에서 뽑은 $n$개의 표본에서 $k$번째 순서통계량의 기댓값은 $E(X_{(k)})=\frac{k}{n+1}$이므로 $E(M-m)=\frac34-\frac14=\frac12$이다.`}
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
   {t:'(1)', b:R`(1) 독립성에 의하여 $P(Y>y)=\prod P(X_i>y)=(e^{-2y})^3=e^{-6y}$이므로 $Y$는 밀도가 $6e^{-6y}$인 지수분포를 따른다. 따라서 $P(Y>\frac12)=e^{-3}$이다.`},
   {t:'(2) 간격 분해', b:R`(2) $W$를 첫 고장까지의 시간 $Y$, 두 번째 고장까지의 추가 시간, 마지막 고장까지의 추가 시간의 합으로 분해한다. 지수분포의 무기억성에 의하여 남은 2개 중 최솟값까지의 추가 시간은 율 4, 남은 1개까지의 추가 시간은 율 2인 지수분포를 따른다. 따라서 $E(W)=\frac16+\frac14+\frac12=\frac{11}{12}$이다.`, why:R`지수분포는 '지금까지 기다린 시간'을 잊기 때문에, 하나가 끝난 순간 남은 것들은 새로 시작한 것과 같아요.`}
  ]},
  {name:'적분 (2)', steps:[
   {t:'생존함수 적분', b:R`$P(W>w)=1-(1-e^{-2w})^3=3e^{-2w}-3e^{-4w}+e^{-6w}$이므로 $E(W)=\int_0^\infty P(W>w)dw=\frac32-\frac34+\frac16=\frac{18-9+2}{12}=\frac{11}{12}$이다.`}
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
   {t:'생존함수', b:R`$y>0$에서 $P(Y>y)=P(-2\ln U>y)=P(U<e^{-y/2})=e^{-y/2}$이므로 $Y$는 평균이 2인 지수분포를 따른다.`},
   {t:'2차 적률', b:R`따라서 $E(Y)=2$, $\mathrm{Var}(Y)=4$이고 $E(Y^2)=\mathrm{Var}(Y)+E(Y)^2=4+4=8$이다.`}
  ]},
  {name:'LOTUS', steps:[
   {t:'적분', b:R`무의식적 통계학자의 법칙(LOTUS)에 의하여 $E(Y^2)=\int_0^1 4(\ln u)^2du$이고 $\int_0^1(\ln u)^2du=2$이므로 $E(Y^2)=8$이다.`}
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
   {t:'역변환', b:R`역변환은 $x=uv$, $y=u-uv$이다. $x>0,y>0$인 것은 $u>0$, $0<v<1$인 것과 동치이다.`},
   {t:'야코비안', b:R`야코비안은 $J=\det\begin{pmatrix}v&u\\1-v&-u\end{pmatrix}=-uv-u+uv=-u$이므로 $|J|=u$이다.`},
   {t:'(1)', b:R`(1) 변수변환 공식에 의하여 $u>0$, $0<v<1$에서 $f_{U,V}(u,v)=f_{X,Y}(uv,u(1-v))\,|J|=e^{-u}\cdot u$이다.`, why:R`$f_{X,Y}(x,y)=e^{-x}e^{-y}=e^{-(x+y)}=e^{-u}$이라 $v$가 사라져요.`},
   {t:'(2)', b:R`(2) $f_{U,V}(u,v)=(ue^{-u})\cdot1$이고 영역도 $(0,\infty)\times(0,1)$로 곱의 꼴이므로 $U$와 $V$는 독립이다. 이때 $f_U(u)=ue^{-u}$, $f_V(v)=1$ ($0<v<1$)이므로 $V\sim U(0,1)$이다.`}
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
   {t:'식별', b:R`$(q+pe^t)^n$은 이항분포 $B(n,p)$의 적률생성함수이므로 적률생성함수의 유일성에 의하여 $X\sim B(5,\frac23)$이다. 따라서 $\mathrm{Var}(X)=npq=5\cdot\frac23\cdot\frac13=\frac{10}9$이다.`}
  ]},
  {name:'미분', steps:[
   {t:'적률', b:R`직접 미분하면 $M'(0)=5\cdot\frac23=\frac{10}3$이고 $M''(0)=5\cdot4\cdot\left(\frac23\right)^2+5\cdot\frac23=\frac{80}9+\frac{30}9=\frac{110}9$이다. 따라서 $\mathrm{Var}(X)=\frac{110}9-\frac{100}9=\frac{10}9$이다.`}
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
   {t:'MGF', b:R`(1) $p=\frac14$, $q=\frac34$라 하면 $t<-\ln q$에서 등비급수의 합에 의하여 $M(t)=\sum_{k\ge1}q^{k-1}pe^{kt}=pe^t\sum_{j\ge0}(qe^t)^j=\dfrac{pe^t}{1-qe^t}$이다.`},
   {t:'평균', b:R`미분하면 $M'(t)=\dfrac{pe^t}{(1-qe^t)^2}$이므로 $E(X)=M'(0)=\dfrac{p}{p^2}=\dfrac1p=4$이다.`},
   {t:'분산', b:R`다시 미분하면 $M''(t)=\dfrac{pe^t(1+qe^t)}{(1-qe^t)^3}$이므로 $E(X^2)=M''(0)=\dfrac{1+q}{p^2}=\dfrac{7/4}{1/16}=28$이다. 따라서 $\mathrm{Var}(X)=28-16=12$이다.`, why:R`$\ln M(t)$을 두 번 미분하면(누율생성함수) 분산이 바로 나와 계산이 짧아져요.`},
   {t:'(2)', b:R`(2) $X>k$인 것은 처음 $k$번이 모두 실패인 것이므로 $P(X>k)=\sum_{j>k}q^{j-1}p=q^k$이다. 따라서 조건부확률의 정의에 의하여 $P(X>m+n\mid X>m)=\dfrac{q^{m+n}}{q^m}=q^n=P(X>n)$이다.`}
  ]},
  {name:'급수로 평균 (확인용)', steps:[
   {t:'꼬리합', b:R`(확인) 자연수 값 확률변수에 대하여 $E(X)=\sum_{k\ge0}P(X>k)$이므로 $E(X)=\sum q^k=\frac1{1-q}=4$이다.`}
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
   {t:'분포', b:R`$X$, $Y$가 독립인 정규분포를 따르므로 $2X-Y$도 정규분포를 따르고, $E(2X-Y)=2-2=0$, $\mathrm{Var}(2X-Y)=4\mathrm{Var}X+\mathrm{Var}Y=16+9=25$이다.`, why:R`빼더라도 분산은 더해요: $\mathrm{Var}(-Y)=(-1)^2\mathrm{Var}Y$.`},
   {t:'확률', b:R`표준화하면 $P(2X-Y>5)=P\left(Z>\frac{5-0}{5}\right)=P(Z>1)=0.5-0.3413=0.1587$이다.`}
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
   {t:'(1)', b:R`(1) 정규모집단에서 $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$이고 여기서 $\dfrac{4S^2}{4}=S^2$이므로 $S^2\sim\chi^2(4)$이다. 따라서 $P(S^2>c)=0.05$인 것은 $c=\chi^2_{0.05}(4)=9.488$인 것과 같다.`},
   {t:'(2) 분해', b:R`(2) $T$의 분자와 분모를 $\sigma$로 나누어 정리하면 $T=\dfrac{(\bar X-\mu)/(\sigma/\sqrt5)}{\sqrt{\frac{(n-1)S^2/\sigma^2}{n-1}}}=\dfrac{Z}{\sqrt{W/4}}$이고, $Z\sim N(0,1)$, $W\sim\chi^2(4)$이다.`, why:R`분자·분모를 $\sigma$로 나누면 모르는 $\sigma$가 사라져요. 그래서 $\sigma$를 모를 때 $t$분포를 써요.`},
   {t:'(2) 결론', b:R`정규모집단에서 $\bar X$와 $S^2$은 독립이므로 $Z$와 $W$도 독립이다. 따라서 $t$분포의 정의에 의하여 $T\sim t(4)$ (자유도 $n-1=4$)이다.`}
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
   {t:'풀이', b:R`95% 신뢰구간의 길이는 $2\times1.96\times\frac{10}{\sqrt n}=\dfrac{39.2}{\sqrt n}$이다. $\dfrac{39.2}{\sqrt n}\le2$인 것은 $\sqrt n\ge19.6$, 즉 $n\ge384.16$인 것과 동치이므로 최소 자연수는 $385$이다.`}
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
   {t:'(1) 통계량', b:R`(1) 검정통계량은 $Z=\dfrac{\bar X-100}{15/\sqrt{36}}$이고 $H_0$ 아래에서 $N(0,1)$을 따른다. 관측값은 $z=\dfrac{4}{2.5}=1.6$이다.`},
   {t:'(1) 기각역', b:R`대립가설이 $H_1:m>100$이므로 우측 단측검정이고, $P(Z\ge1.645)=0.05$이므로 기각역은 $Z\ge1.645$이다. $1.6<1.645$이므로 검정통계량이 기각역에 속하지 않고, $H_0$를 기각하지 않는다.`, why:R`대립가설 방향으로만 기각역을 둬요. 양측이면 $|Z|\ge1.96$.`},
   {t:'(2)', b:R`(2) 유의확률은 $P(Z\ge1.6)=0.5-0.4452=0.0548$이다. 유의확률이 유의수준 $0.05$보다 크므로 $H_0$를 기각하지 않고, 이는 (1)의 결과와 일치한다. (유의확률 $\le\alpha$인 것은 검정통계량이 기각역에 속하는 것과 동치이다.)`}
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
   {t:'적용', b:R`체비셰프 부등식에 의하여 $P(40<X<60)=P(|X-50|<10)\ge1-\dfrac{25}{10^2}=\dfrac34$이다.`}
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
   {t:'(1)', b:R`(1) $E(S)=48\cdot\frac12=24$이고 독립성에 의하여 $\mathrm{Var}(S)=48\cdot\frac1{12}=4$이다. 중심극한정리에 의하여 $S$는 근사적으로 $N(24,2^2)$을 따르므로 $P(S>26)\approx P(Z>1)=0.1587$이다.`, why:R`연속분포의 합이라 연속성 수정이 필요 없어요(이항분포 근사와 달라요).`},
   {t:'(2)', b:R`(2) $\mathrm{Var}(\bar X)=\dfrac{1/12}{48}=\dfrac1{576}$이므로 체비셰프 부등식에 의하여 $P(|\bar X-\frac12|\ge0.1)\le\dfrac{1/576}{0.01}=\dfrac{100}{576}=\dfrac{25}{144}$이다.`},
   {t:'의미', b:R`중심극한정리로 같은 확률을 근사하면 $P(|Z|\ge2.4)\approx0.016$으로 훨씬 작다. 체비셰프 부등식은 분포를 몰라도 쓸 수 있는 대신 상한이 느슨하다.`}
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
   {t:'계산', b:R`$P(M\le x)=\left(\frac x\theta\right)^4$이므로 $M$의 밀도는 $\frac{4x^3}{\theta^4}$이고, $E(M)=\int_0^\theta x\cdot\frac{4x^3}{\theta^4}dx=\frac45\theta$이다. 따라서 $E(cM)=\theta$인 것은 $c=\frac54$인 것과 동치이다.`}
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
   {t:'(1)', b:R`(1) 로그가능도함수는 $\ln L(\lambda)=-n\lambda+\left(\sum x_i\right)\ln\lambda-\sum\ln(x_i!)$이다. $\dfrac{d}{d\lambda}\ln L=-n+\dfrac{\sum x_i}{\lambda}=0$에서 $\lambda=\bar x$이고, 이계도함수 $-\frac{\sum x_i}{\lambda^2}<0$이므로 이 점에서 최대이다. 따라서 $\hat\lambda=\bar X$이다.`, why:R`곱을 다루기 어려우니 로그를 취해 합으로 바꿔요. 로그는 증가함수라 최대점이 같아요.`},
   {t:'(2)', b:R`(2) $E(\bar X)=\frac1n\sum E(X_i)=\lambda$이므로 불편추정량이고, 독립성에 의하여 $\mathrm{Var}(\bar X)=\frac{\lambda}{n}$이다. 관측값을 대입하면 추정값은 $\frac{2+0+3+1+4}5=2$이다.`}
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
   {t:'전확률', b:R`감염을 $D$, 양성 판정을 $+$라 하자. 전확률 공식에 의하여 $P(+)=0.01\cdot0.95+0.99\cdot0.05=0.0095+0.0495=0.059$이다.`},
   {t:'답', b:R`베이즈 정리에 의하여 $P(D\mid+)=\dfrac{0.0095}{0.059}=\dfrac{95}{590}=\dfrac{19}{118}\ (\approx0.161)$이다.`}
  ]},
  {name:'인원으로 생각하기', steps:[
   {t:'10000명', b:R`10000명으로 생각하면 감염자 100명 중 양성은 95명, 비감염자 9900명 중 양성은 495명이므로 구하는 확률은 $\frac{95}{590}$이다.`}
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
   {t:'주변밀도', b:R`$0<x<1$에서 $X$의 주변밀도는 $f_X(x)=\int_x^12\,dy=2(1-x)$이다.`, why:R`$y$의 범위는 $x$보다 크고 1보다 작은 구간이에요. 영역 $0<x<y<1$을 먼저 그려 보세요.`},
   {t:'(1)', b:R`(1) 조건부밀도의 정의에 의하여 $x<y<1$에서 $f_{Y|X}(y\mid x)=\dfrac{2}{2(1-x)}=\dfrac1{1-x}$이다. 즉 조건부분포는 구간 $(x,1)$의 균등분포이므로 $E(Y\mid X=x)=\dfrac{1+x}{2}$이다.`},
   {t:'(2)', b:R`(2) $E(X)=\int_0^1x\cdot2(1-x)dx=\frac13$이므로 반복 기댓값의 법칙에 의하여 $E(Y)=E\left[\frac{1+X}2\right]=\frac{1+\frac13}{2}=\frac23$이다.`}
  ]},
  {name:'직접 확인', steps:[
   {t:'주변밀도로', b:R`(확인) $f_Y(y)=\int_0^y2\,dx=2y$이므로 $E(Y)=\int_0^12y^2dy=\frac23$이다.`}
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
   {t:'계산', b:R`이변량 정규분포에서 $E(Y\mid X=x)=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)$, $\mathrm{Var}(Y\mid X=x)=\sigma_Y^2(1-\rho^2)$이다. 따라서 $E(Y\mid X=2)=0+\frac12\cdot2=1$, $\mathrm{Var}(Y\mid X=2)=1-\frac14=\frac34$이고, 합은 $\frac74$이다.`, why:R`이변량 정규에서는 조건부 분산이 $x$에 관계없이 일정해요.`}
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
   {t:'(1)', b:R`(1) $E(X)=0$이고 $E(XY)=E(X^3)=\int_{-1}^1\frac{x^3}{2}dx=0$이므로 $\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$이다.`},
   {t:'(2) 독립 아님', b:R`(2) $X>\frac12$이면 $Y=X^2>\frac14$이므로 $P(X>\frac12,\ Y<\frac14)=0$이다. 그런데 $P(X>\frac12)=\frac14$, $P(Y<\frac14)=P(|X|<\frac12)=\frac12$이므로 두 확률의 곱은 $\frac18\ne0$이다. 따라서 $X$와 $Y$는 독립이 아니다.`, why:R`공분산은 '선형' 관계만 재요. $Y=X^2$처럼 비선형으로 완전히 결정돼도 공분산이 0일 수 있어요.`},
   {t:'(2) 이변량 정규', b:R`이변량 정규분포의 밀도는 $\exp\left(-\frac{1}{2(1-\rho^2)}\left[\tilde x^2-2\rho\tilde x\tilde y+\tilde y^2\right]\right)$에 비례한다. 공분산이 0이면 $\rho=0$이므로 교차항이 사라져 $f(x,y)=f_X(x)f_Y(y)$가 되고, 따라서 독립이다.`}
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
   {t:'분해', b:R`$I_k$를 눈 $k$가 적어도 한 번 나오면 1, 아니면 0인 지시변수라 하면 $X=I_1+\cdots+I_6$이다.`, why:R`지시변수들은 독립이 아니지만, 기댓값의 선형성은 독립이 아니어도 성립해요.`},
   {t:'계산', b:R`$E(I_k)=1-\left(\frac56\right)^5=1-\frac{3125}{7776}=\frac{4651}{7776}$이므로 기댓값의 선형성에 의하여 $E(X)=6\cdot\frac{4651}{7776}=\frac{4651}{1296}\ (\approx3.59)$이다.`}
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
   {t:'(1)', b:R`(1) $I_i$를 $i$번째 사람이 자기 모자를 가져가면 1인 지시변수라 하면 $X=\sum I_i$이고 $P(I_i=1)=\frac1n$이다. 기댓값의 선형성에 의하여 $E(X)=n\cdot\frac1n=1$이다.`},
   {t:'공분산', b:R`$i\ne j$이면 $E(I_iI_j)=\frac{(n-2)!}{n!}=\frac{1}{n(n-1)}$이므로 $\mathrm{Cov}(I_i,I_j)=\frac{1}{n(n-1)}-\frac1{n^2}=\frac{1}{n^2(n-1)}$이다.`},
   {t:'(2)', b:R`(2) 합의 분산은 분산의 합과 공분산의 합이므로
$$\mathrm{Var}(X)=\sum\mathrm{Var}(I_i)+\sum_{i\ne j}\mathrm{Cov}(I_i,I_j)=n\cdot\frac1n\left(1-\frac1n\right)+n(n-1)\cdot\frac{1}{n^2(n-1)}=1-\frac1n+\frac1n=1$$이다.`, why:R`순서쌍 $(i,j)$, $i\ne j$는 $n(n-1)$개예요. 무순서쌍으로 세면 앞에 2를 곱해야 해요.`}
  ]},
  {name:'$E(X^2)$로', steps:[
   {t:'계산', b:R`$E(X^2)=E(X)+E(X(X-1))=1+n(n-1)\cdot\frac{1}{n(n-1)}=2$이므로 $\mathrm{Var}(X)=2-1=1$이다.`}
  ]}
 ],
 answer:R`(1) $1$ (2) $1$`,
 half:[R`**지시변수 분해로 $E=1$**.`, R`**$E(I_iI_j)=\frac1{n(n-1)}$**을 구하면 (2) 절반.`],
 traps:[R`지시변수가 독립이라 보고 $\mathrm{Var}=1-\frac1n$으로 쓰면 오답.`]}
];
})();
