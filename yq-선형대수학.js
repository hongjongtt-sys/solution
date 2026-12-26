// 예상문항 — 선형대수학 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['선형대수학'] || {};
window.YQ = window.YQ || {};
window.YQ['선형대수학'] = [

// ═════════════ 고유값과 대각화 › 고유값·행렬식·대각합 ═════════════
{cat:'eigen', sub:'eigval', kind:'기입형', pts:2, cards:['cayham'],
 title:R`케일리–해밀턴으로 $A^3=pA+qI$, $p+q$`,
 problem:R`행렬 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$에 대하여 $A^3=pA+qI$를 만족하는 실수 $p$, $q$가 있을 때, $p+q$의 값을 구하시오. (단, $I$는 단위행렬) [2점]`,
 idea:R`특성다항식 $\lambda^2-5\lambda-2$ → $A^2=5A+2I$ → $A^3=5A^2+2A=27A+10I$ → $37$.`,
 flow:[{k:'calc',t:'tr A = 5, det A = −2',d:''},{k:'thm',t:'케일리–해밀턴: A² − 5A − 2I = O',d:''},{k:'calc',t:'A³ = 5A² + 2A = 27A + 10I',d:''},{k:'goal',t:'37',d:''}],
 concepts:[C.trdet],
 methods:[
  {name:'케일리–해밀턴', steps:[
   {t:'특성다항식', b:R`$A$의 특성다항식은 $\lambda^2-(\mathrm{tr}A)\lambda+\det A=\lambda^2-5\lambda-2$이므로 케일리–해밀턴 정리에 의하여 $A^2=5A+2I$이다.`},
   {t:'차수 낮추기', b:R`따라서 $A^3=A\cdot A^2=5A^2+2A=5(5A+2I)+2A=27A+10I$이고 $p+q=37$이다.`, why:R`$A$와 $I$가 일차독립이라($A$가 스칼라배 행렬이 아님) $p,q$는 유일해요.`}
  ]},
  {name:'다항식 나눗셈', steps:[
   {t:'나머지', b:R`$x^3$을 $x^2-5x-2$로 나누면 $x^3=(x^2-5x-2)(x+5)+27x+10$이다. $A^2-5A-2I=O$이므로 $A^3=27A+10I$이다.`}
  ]}
 ],
 answer:R`$37$`,
 check:[R`직접 계산: $A^3=\begin{pmatrix}37&54\\81&118\end{pmatrix}=27A+10I$ ✓`],
 traps:[R`$\det A=4-6=-2$의 부호 주의.`]},

{cat:'eigen', sub:'eigval', kind:'서술형', pts:4, cards:[],
 title:R`삼중대각행렬의 고윳값과 $\det(A^2-2A)$`,
 problem:R`행렬 $A=\begin{pmatrix}2&1&0\\1&2&1\\0&1&2\end{pmatrix}$에 대하여 다음 물음에 답하시오. [4점]

(1) $A$의 고윳값을 모두 구하고, 대각합·행렬식과의 관계를 확인하시오.
(2) 행렬 $B=A^2-2A$의 고윳값과 $\det B$를 구하시오.`,
 idea:R`$\det(A-\lambda I)=(2-\lambda)[(2-\lambda)^2-2]$ → $2,\ 2\pm\sqrt2$. $p(A)$의 고윳값은 $p(\lambda)$: $\lambda^2-2\lambda$ → $0,\ 2\pm2\sqrt2$ → $\det B=0$.`,
 flow:[{k:'calc',t:'(2−λ)[(2−λ)² − 2] = 0',d:''},{k:'calc',t:'λ = 2, 2±√2 (합 6, 곱 4)',d:''},{k:'thm',t:'p(A)의 고윳값 = p(λ)',d:''},{k:'goal',t:'0, 2±2√2, det B = 0',d:''}],
 concepts:[C.eig, C.trdet, C.polyev],
 methods:[
  {name:'특성다항식 + 다항식 사상', steps:[
   {t:'(1)', b:R`(1) 첫 행을 따라 전개하면 $\det(A-\lambda I)=(2-\lambda)\left[(2-\lambda)^2-1\right]-(2-\lambda)=(2-\lambda)\left[(2-\lambda)^2-2\right]$이므로 고윳값은 $2,\ 2\pm\sqrt2$이다. 고윳값의 합은 $6=\mathrm{tr}A$이고, 곱은 $2\cdot(4-2)=4=\det A$이다.`},
   {t:'(2)', b:R`(2) $A\mathbf v=\lambda\mathbf v$이면 $B\mathbf v=(\lambda^2-2\lambda)\mathbf v$이므로 $B$의 고윳값은 $\lambda^2-2\lambda$이다. $\lambda=2$이면 0이고, $\lambda=2\pm\sqrt2$이면 $(6\pm4\sqrt2)-(4\pm2\sqrt2)=2\pm2\sqrt2$이다. 따라서 $\det B=0\cdot(2+2\sqrt2)(2-2\sqrt2)=0$이다.`, why:R`$B=A(A-2I)$이고 $A-2I$가 고윳값 0을 가지니 $\det B=\det A\cdot\det(A-2I)=0$으로도 바로 보여요.`}
  ]}
 ],
 answer:R`(1) $2,\ 2\pm\sqrt2$ (합 6, 곱 4) (2) $0,\ 2\pm2\sqrt2$, $\det B=0$`,
 half:[R`**특성다항식 인수분해**.`, R`**$p(A)$의 고윳값 = $p(\lambda)$**.`],
 traps:[R`$B$의 고윳값을 $\lambda^2-2$로 계산하는 실수($2A$를 $2I$로 착각).`]},

// ═════════════ 고유값과 대각화 › 대각화·거듭제곱 ═════════════
{cat:'eigen', sub:'diag', kind:'기입형', pts:2, cards:['recurrence'],
 title:R`점화식 $a_{n+2}=a_{n+1}+2a_n$의 $a_{10}$`,
 problem:R`수열 $\{a_n\}$이 $a_1=a_2=1$, $a_{n+2}=a_{n+1}+2a_n\ (n\ge1)$을 만족할 때, 행렬의 대각화를 이용하여 $a_{10}$의 값을 구하시오. [2점]`,
 idea:R`$\begin{pmatrix}a_{n+2}\\a_{n+1}\end{pmatrix}=\begin{pmatrix}1&2\\1&0\end{pmatrix}\begin{pmatrix}a_{n+1}\\a_n\end{pmatrix}$, 고윳값 $2,-1$ → $a_n=\frac{2^n-(-1)^n}{3}$ → $a_{10}=341$.`,
 flow:[{k:'calc',t:'A = [[1,2],[1,0]], λ² − λ − 2 = 0',d:'λ = 2, −1'},{k:'calc',t:'aₙ = α2ⁿ + β(−1)ⁿ',d:''},{k:'calc',t:'α = 1/3, β = −1/3',d:''},{k:'goal',t:'(1024 − 1)/3 = 341',d:''}],
 concepts:[C.power, C.diagcrit],
 methods:[
  {name:'대각화', steps:[
   {t:'고윳값', b:R`$\binom{a_{n+2}}{a_{n+1}}=\begin{pmatrix}1&2\\1&0\end{pmatrix}\binom{a_{n+1}}{a_n}$이고 이 행렬의 특성방정식은 $\lambda^2-\lambda-2=0$이므로 고윳값은 $2,-1$이다. 고윳값이 서로 달라 대각화가능하므로 $a_n=\alpha2^n+\beta(-1)^n$ 꼴이다.`},
   {t:'초기값', b:R`초기조건에서 $2\alpha-\beta=1$, $4\alpha+\beta=1$이므로 $\alpha=\frac13$, $\beta=-\frac13$이고, $a_n=\frac{2^n-(-1)^n}{3}$이다.`},
   {t:'답', b:R`따라서 $a_{10}=\frac{1024-1}{3}=341$이다.`}
  ]},
  {name:'직접 계산 (검산)', steps:[
   {t:'나열', b:R`(검산) 직접 나열하면 $1,1,3,5,11,21,43,85,171,341$이다.`}
  ]}
 ],
 answer:R`$341$`,
 check:[R`$a_3=a_2+2a_1=3$로 일반항 검산.`],
 traps:[R`$(-1)^n$의 부호를 $n=10$에서 $+1$로.`]},

{cat:'eigen', sub:'diag', kind:'서술형', pts:4, cards:['jordan'],
 title:R`대각화 불가능한 $2\times2$ 행렬: 조르당 표준형과 $A^{10}$`,
 problem:R`행렬 $A=\begin{pmatrix}3&1\\-1&1\end{pmatrix}$에 대하여 다음 물음에 답하시오. [4점]

(1) $A$가 대각화 가능하지 않음을 보이고, $A$의 조르당 표준형을 구하시오.
(2) $A^{10}$을 구하시오.`,
 idea:R`특성다항식 $(\lambda-2)^2$, $N=A-2I\ne O$, $N^2=O$ → 고유공간 1차원 → 대각화 불가, 조르당 $\begin{pmatrix}2&1\\0&2\end{pmatrix}$. $A^{10}=(2I+N)^{10}=2^{10}I+10\cdot2^9N$.`,
 flow:[{k:'calc',t:'λ² − 4λ + 4 = (λ−2)²',d:''},{k:'calc',t:'N = A − 2I ≠ O, rank 1 → 고유공간 1차원',d:''},{k:'calc',t:'N² = O',d:''},{k:'calc',t:'(2I + N)¹⁰ = 2¹⁰I + 10·2⁹N',d:'이항정리 (I, N 교환)'},{k:'goal',t:'[[6144, 5120], [−5120, −4096]]',d:''}],
 concepts:[C.diagcrit, C.minpoly],
 methods:[
  {name:'멱영 부분 분리', steps:[
   {t:'(1)', b:R`(1) $\mathrm{tr}A=4$, $\det A=4$이므로 특성다항식은 $(\lambda-2)^2$이다. $A-2I=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$의 랭크가 1이므로 고유공간의 차원은 $2-1=1$로 대수적 중복도 2보다 작다. 따라서 $A$는 대각화가능하지 않고, 조르당 표준형은 $J=\begin{pmatrix}2&1\\0&2\end{pmatrix}$이다.`, why:R`대각화 가능 ⟺ 각 고윳값의 기하적 중복도 = 대수적 중복도. 여기선 1 < 2예요.`},
   {t:'(2)', b:R`(2) $N=A-2I$라 하면 $N^2=O$이고 $2I$와 $N$은 교환가능하므로 이항정리에 의하여
$$A^{10}=2^{10}I+10\cdot2^9N=\begin{pmatrix}1024+5120&5120\\-5120&1024-5120\end{pmatrix}=\begin{pmatrix}6144&5120\\-5120&-4096\end{pmatrix}$$이다.`}
  ]},
  {name:'케일리–해밀턴 나머지', steps:[
   {t:'나머지', b:R`$x^{10}=(x-2)^2q(x)+ax+b$라 하고 $x=2$를 대입한 식과 양변을 미분하여 $x=2$를 대입한 식을 쓰면 $2a+b=1024$, $a=10\cdot2^9=5120$이다. 따라서 $b=-9216$이고, 케일리–해밀턴 정리에 의하여 $A^{10}=5120A-9216I$이다.`}
  ]}
 ],
 answer:R`(1) 고유공간 1차원, $J=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ (2) $\begin{pmatrix}6144&5120\\-5120&-4096\end{pmatrix}$`,
 half:[R`**중복 고윳값 2와 고유공간 차원 1**.`, R`**$N^2=O$을 이용한 이항전개**.`],
 traps:[R`고윳값이 중복이라고 바로 '대각화 불가'라 쓰면 안 돼요($2I$도 중복이지만 대각). 고유공간 차원을 확인해야 해요.`]},

// ═════════════ 고유값과 대각화 › 대칭행렬 ═════════════
{cat:'eigen', sub:'sym', kind:'기입형', pts:2, cards:['posdef'],
 title:R`양의 정부호가 되는 $a$의 범위`,
 problem:R`행렬 $A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&a\end{pmatrix}$가 양의 정부호(positive definite)가 되도록 하는 실수 $a$의 범위를 구하시오. [2점]`,
 idea:R`실베스터 판정: 선행 주소행렬식 $2>0$, $3>0$, $\det A=3a-2>0$ → $a>\frac23$.`,
 flow:[{k:'thm',t:'선행 주소행렬식이 모두 양수 ⟺ 양의 정부호',d:''},{k:'calc',t:'Δ₁ = 2, Δ₂ = 3, Δ₃ = 3a − 2',d:''},{k:'goal',t:'a > 2/3',d:''}],
 concepts:[C.spectral],
 methods:[
  {name:'실베스터 판정', steps:[
   {t:'계산', b:R`실베스터 판정법에 의하여 $A$가 양의 정부호인 것은 모든 선행 주소행렬식이 양수인 것과 동치이다. $\Delta_1=2$, $\Delta_2=4-1=3$, $\Delta_3=2(2a-1)-(-1)(-a)=3a-2$이므로 조건은 $a>\frac23$이다.`}
  ]}
 ],
 answer:R`$a>\dfrac23$`,
 check:[R`$\Delta_3$ 전개에서 부호 $(-1)(-a)$ 주의.`],
 traps:[R`대각성분만 양수($a>0$)로 판단하면 오답.`]},

{cat:'eigen', sub:'sym', kind:'서술형', pts:4, cards:['orthmat'],
 title:R`$3\times3$ 회전행렬의 회전축과 회전각`,
 problem:R`행렬 $Q=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$에 대하여 다음 물음에 답하시오. [4점]

(1) $Q$가 직교행렬이고 $\det Q=1$임을 보이시오.
(2) $Q$가 나타내는 회전변환의 회전축(방향벡터)과 회전각 $\theta\ (0\le\theta\le\pi)$를 구하시오.`,
 idea:R`$Q^TQ=I$, $\det=1$ → 회전. 고윳값 1의 고유벡터 $(1,1,1)$이 회전축. $\mathrm{tr}Q=1+2\cos\theta=0$ → $\theta=\frac{2\pi}3$.`,
 flow:[{k:'calc',t:'열벡터가 표준기저의 재배열 → QᵀQ = I',d:''},{k:'calc',t:'det = 1 (순환치환은 짝치환)',d:''},{k:'calc',t:'Qv = v → v = (1,1,1)',d:''},{k:'calc',t:'tr Q = 1 + 2cos θ = 0',d:''},{k:'goal',t:'축 (1,1,1), θ = 2π/3',d:''}],
 concepts:[C.rot, C.trdet],
 methods:[
  {name:'고윳값 1과 대각합', steps:[
   {t:'(1)', b:R`(1) $Q$의 열은 $\mathbf e_2,\mathbf e_3,\mathbf e_1$로 정규직교이므로 $Q^TQ=I$이다. 첫 행을 따라 전개하면 $\det Q=1\cdot\det\begin{pmatrix}1&0\\0&1\end{pmatrix}=1$이다.`},
   {t:'(2) 축', b:R`(2) $Q(x,y,z)^T=(z,x,y)^T=(x,y,z)^T$인 것은 $x=y=z$인 것과 동치이므로 회전축의 방향은 $(1,1,1)$이다.`},
   {t:'(2) 각', b:R`회전행렬은 축을 포함하는 적당한 정규직교기저에서 $\begin{pmatrix}1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{pmatrix}$이고, 대각합은 기저에 무관하다. 따라서 $1+2\cos\theta=\mathrm{tr}Q=0$에서 $\cos\theta=-\frac12$이고 $\theta=\frac{2\pi}3$이다.`, why:R`대각합은 닮음 불변량이에요. 회전각을 구할 때 가장 빠른 방법이에요.`}
  ]},
  {name:'고윳값으로', steps:[
   {t:'특성다항식', b:R`(검산) $Q$의 특성다항식은 $\lambda^3-1$이므로 고윳값은 $1,\ e^{\pm2\pi i/3}$이고, 회전각은 $\frac{2\pi}3$이다.`}
  ]}
 ],
 answer:R`(1) $Q^TQ=I$, $\det Q=1$ (2) 축 $(1,1,1)$, $\theta=\dfrac{2\pi}{3}$`,
 half:[R`**$Q\mathbf v=\mathbf v$로 축**.`, R`**$\mathrm{tr}=1+2\cos\theta$**.`],
 traps:[R`$\det Q=-1$이면 회전이 아니라 회전 + 반사예요. 먼저 확인.`]},

// ═════════════ 벡터공간·선형변환 › 선형변환·행렬표현·랭크 ═════════════
{cat:'space', sub:'lin', kind:'기입형', pts:2, cards:['linsys'],
 title:R`해가 무수히 많도록 하는 $a$의 값의 합`,
 problem:R`$x,y,z$에 대한 연립일차방정식
$$\begin{cases}x+y+z=1\\x+2y+az=2\\x+4y+a^2z=4\end{cases}$$의 해가 무수히 많도록 하는 모든 실수 $a$의 값의 합을 구하시오. [2점]`,
 idea:R`계수행렬식 $(a-1)(a-2)$. $a=1,2$에서 계수 랭크 2, 첨가행렬 랭크도 2 → 해가 무수히 많음 → 합 3.`,
 flow:[{k:'calc',t:'det = (a−1)(a−2)',d:''},{k:'calc',t:'a ≠ 1, 2: 유일해',d:''},{k:'calc',t:'a = 1, 2: rank A = rank [A|b] = 2',d:''},{k:'goal',t:'1 + 2 = 3',d:''}],
 concepts:[C.rank],
 methods:[
  {name:'행렬식 + 랭크', steps:[
   {t:'행렬식', b:R`계수행렬 $\begin{pmatrix}1&1&1\\1&2&a\\1&4&a^2\end{pmatrix}$의 행렬식은 $(a-1)(a-2)$이다. $a\ne1,2$이면 계수행렬이 가역이므로 해는 유일하다.`},
   {t:R`$a=1$`, b:R`$a=1$이면 둘째 식에서 첫째 식을 빼면 $y=1$, 셋째 식에서 첫째 식을 빼면 $3y=3$이므로 모순이 없고 $z$가 자유변수이다. 따라서 해가 무수히 많다.`},
   {t:R`$a=2$`, b:R`$a=2$이면 둘째 식에서 첫째 식을 빼면 $y+z=1$, 셋째 식에서 첫째 식을 빼면 $3y+3z=3$으로 같은 식이므로 해가 무수히 많다.`, why:R`행렬식이 0이라고 무조건 '무수히 많음'이 아니에요. 첨가행렬 랭크가 더 크면 해가 없어요. 두 값 모두 직접 확인해야 해요.`},
   {t:'답', b:R`따라서 구하는 합은 $1+2=3$이다.`}
  ]}
 ],
 answer:R`$3$`,
 check:[R`우변 $(1,2,4)$가 $(1,a,a^2)$ 꼴($a=2$)이라 일관성이 유지돼요.`],
 traps:[R`행렬식 0 ⇒ 해 없음/무수히 많음 둘 중 하나. 판정 생략 금지.`]},

{cat:'space', sub:'lin', kind:'서술형', pts:4, cards:['detways','invways'],
 title:R`$I+J$ ($J$: 모든 성분이 1)의 행렬식과 역행렬`,
 problem:R`$J$를 모든 성분이 $1$인 $4\times4$ 행렬, $I$를 $4\times4$ 단위행렬이라 하자. $A=I+J$일 때 다음 물음에 답하시오. [4점]

(1) $J$의 고윳값을 구하고, 이를 이용하여 $\det A$를 구하시오.
(2) $J^2=4J$임을 이용하여 $A^{-1}=I+cJ$를 만족하는 상수 $c$를 구하시오.`,
 idea:R`$J$는 랭크 1, 고윳값 $4,0,0,0$ → $A$의 고윳값 $5,1,1,1$ → $\det A=5$. $(I+J)(I+cJ)=I+(1+c+4c)J=I$ → $c=-\frac15$.`,
 flow:[{k:'calc',t:'rank J = 1, J(1,1,1,1)ᵀ = 4(1,1,1,1)ᵀ',d:''},{k:'calc',t:'J의 고윳값 4, 0, 0, 0',d:''},{k:'calc',t:'A의 고윳값 5, 1, 1, 1 → det 5',d:''},{k:'calc',t:'(I+J)(I+cJ) = I + (1+5c)J',d:''},{k:'goal',t:'c = −1/5',d:''}],
 concepts:[C.rankone, C.trdet],
 methods:[
  {name:'랭크 1 행렬의 고윳값', steps:[
   {t:'(1)', b:R`(1) $\mathrm{rank}J=1$이므로 고윳값 0의 고유공간은 3차원이다. $J\mathbf 1=4\mathbf 1$이므로 나머지 고윳값은 4이고, 이는 $\mathrm{tr}J=4$와 일치한다. $A=I+J$의 고윳값은 $5,1,1,1$이므로 $\det A=5$이다.`, why:R`$A=I+J$이면 같은 고유벡터에서 고윳값만 1씩 커져요.`},
   {t:'(2)', b:R`(2) $J^2$의 각 성분은 1을 4번 더한 값이므로 $J^2=4J$이다. 따라서 $(I+J)(I+cJ)=I+cJ+J+cJ^2=I+(1+5c)J$이고, 이것이 $I$가 되려면 $1+5c=0$, 즉 $c=-\frac15$이다.`}
  ]},
  {name:'행 연산 (1)', steps:[
   {t:'합 묶기', b:R`(검산) $A$의 모든 열을 첫 열에 더하면 첫 열의 성분이 모두 5가 된다. 5를 묶어 내고 첫 행을 다른 행에서 빼면 대각성분이 $1,1,1,1$인 상삼각행렬이 되므로 $\det A=5$이다.`}
  ]}
 ],
 answer:R`(1) $J$의 고윳값 $4,0,0,0$, $\det A=5$ (2) $c=-\dfrac15$`,
 half:[R`**$J$의 고윳값 4, 0(중복 3)**.`, R`**$J^2=4J$로 계수 비교**.`],
 traps:[R`$n\times n$이면 $\det(I+J)=n+1$, $c=-\frac1{n+1}$. 크기를 바꿔 출제될 수 있어요.`]},

// ═════════════ 벡터공간·선형변환 › 내적·정규직교기저 ═════════════
{cat:'space', sub:'ortho', kind:'기입형', pts:2, cards:['lsq'],
 title:R`최소제곱 직선 $y=a+bx$의 $a+b$`,
 problem:R`네 점 $(0,1)$, $(1,2)$, $(2,2)$, $(3,4)$에 대한 최소제곱 직선 $y=a+bx$를 구할 때, $a+b$의 값을 구하시오. [2점]`,
 idea:R`정규방정식 $A^TA\binom ab=A^T\mathbf y$: $\begin{pmatrix}4&6\\6&14\end{pmatrix}\binom ab=\binom{9}{18}$ → $a=b=\frac9{10}$ → $\frac95$.`,
 flow:[{k:'calc',t:'AᵀA = [[4,6],[6,14]], Aᵀy = (9, 18)',d:''},{k:'calc',t:'풀이: a = b = 0.9',d:''},{k:'goal',t:'9/5',d:''}],
 concepts:[C.proj],
 methods:[
  {name:'정규방정식', steps:[
   {t:'설정', b:R`$A=\begin{pmatrix}1&0\\1&1\\1&2\\1&3\end{pmatrix}$, $\mathbf y=(1,2,2,4)^T$라 하면 정규방정식 $A^TA\binom ab=A^T\mathbf y$에서 $A^TA=\begin{pmatrix}4&6\\6&14\end{pmatrix}$, $A^T\mathbf y=\binom{9}{18}$이다.`},
   {t:'풀이', b:R`$4a+6b=9$, $6a+14b=18$을 풀면 $b=\frac{9}{10}$, $a=\frac9{10}$이므로 $a+b=\frac95$이다.`}
  ]},
  {name:'통계 공식', steps:[
   {t:'기울기', b:R`(검산) $\bar x=1.5$, $\bar y=2.25$, $S_{xy}=4.5$, $S_{xx}=5$이므로 $b=0.9$, $a=2.25-1.35=0.9$이다.`}
  ]}
 ],
 answer:R`$\dfrac95$`,
 check:[R`회귀직선은 $(\bar x,\bar y)$를 지나요: $0.9+0.9\cdot1.5=2.25$ ✓`],
 traps:[R`$A^T\mathbf y$의 둘째 성분은 $\sum x_iy_i=0+2+4+12=18$.`]},

{cat:'space', sub:'ortho', kind:'서술형', pts:4, cards:['cs'],
 title:R`직교여공간의 기저와 점에서 부분공간까지의 거리`,
 problem:R`$\mathbb{R}^4$의 부분공간 $W=\mathrm{span}\{(1,1,0,0),\ (0,1,1,0)\}$에 대하여 다음 물음에 답하시오. (표준내적) [4점]

(1) 직교여공간 $W^\perp$의 기저를 구하시오.
(2) 벡터 $\mathbf v=(1,0,0,1)$과 $W$ 사이의 거리를 구하시오.`,
 idea:R`$W^\perp$: $x+y=0,\ y+z=0$ → $(1,-1,1,0),(0,0,0,1)$(서로 직교). 거리 = $\mathbf v$의 $W^\perp$ 위 정사영의 길이 $=\sqrt{\frac13+1}=\frac{2}{\sqrt3}$.`,
 flow:[{k:'calc',t:'W^⊥ = {x+y = 0, y+z = 0}',d:''},{k:'calc',t:'기저 u₁ = (1,−1,1,0), u₂ = (0,0,0,1)',d:'u₁ ⊥ u₂'},{k:'thm',t:'dist(v, W) = ‖proj_{W^⊥} v‖',d:''},{k:'calc',t:'(1/3)u₁ + u₂, 길이² = 1/3 + 1',d:''},{k:'goal',t:'2/√3',d:''}],
 concepts:[C.proj, C.dimthm, C.gs],
 methods:[
  {name:'직교여공간으로 사영', steps:[
   {t:'(1)', b:R`(1) $(x,y,z,w)$가 $(1,1,0,0)$, $(0,1,1,0)$에 모두 수직인 것은 $x+y=0$, $y+z=0$인 것과 동치이므로 $y=-x$, $z=x$이고 $w$는 자유이다. 따라서 $W^\perp$의 기저는 $\mathbf u_1=(1,-1,1,0)$, $\mathbf u_2=(0,0,0,1)$이다($\dim W^\perp=4-2=2$).`},
   {t:'(2)', b:R`(2) $\mathbf v$와 $W$ 사이의 거리는 $\mathbf v$의 $W^\perp$ 위로의 정사영의 길이이다. $\mathbf u_1\perp\mathbf u_2$이므로
$$\mathrm{proj}_{W^\perp}\mathbf v=\frac{\mathbf v\cdot\mathbf u_1}{\|\mathbf u_1\|^2}\mathbf u_1+\frac{\mathbf v\cdot\mathbf u_2}{\|\mathbf u_2\|^2}\mathbf u_2=\frac13\mathbf u_1+\mathbf u_2$$이다. $\left\|\frac13\mathbf u_1\right\|^2=\frac13$, $\|\mathbf u_2\|^2=1$이고 두 벡터가 직교하므로 거리는 $\sqrt{\frac13+1}=\frac{2}{\sqrt3}$이다.`, why:R`$\mathbf v=\mathrm{proj}_W\mathbf v+\mathrm{proj}_{W^\perp}\mathbf v$이고, $W$까지의 최단거리는 $W$에 수직인 성분의 길이예요. $W^\perp$의 기저가 직교라서 바로 공식을 쓸 수 있어요.`}
  ]},
  {name:'W 위로 사영 (2)', steps:[
   {t:'정규방정식', b:R`(검산) $W$의 기저로 행렬 $A$를 만들어 $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf v$를 구하면 $\mathrm{proj}_W\mathbf v=\left(\frac23,\frac13,-\frac13,0\right)$이고, $\mathbf v-\mathrm{proj}_W\mathbf v=\left(\frac13,-\frac13,\frac13,1\right)$의 길이는 $\frac2{\sqrt3}$이다.`}
  ]}
 ],
 answer:R`(1) $\{(1,-1,1,0),\ (0,0,0,1)\}$ (2) $\dfrac{2}{\sqrt3}=\dfrac{2\sqrt3}{3}$`,
 half:[R`**$W^\perp$의 연립방정식과 기저**.`, R`**거리 = $W^\perp$ 성분의 길이**.`],
 traps:[R`$W$의 두 생성벡터는 직교가 아니라서 각각에 사영해서 더하면 틀려요. 그래서 $W^\perp$ 쪽이 편해요.`]},

// ═════════════ 이차형식·좌표변환 ═════════════
{cat:'quad', sub:'quad', kind:'기입형', pts:2, cards:['rayleigh'],
 title:R`단위구면 위 이차형식의 최댓값 + 최솟값`,
 problem:R`$x^2+y^2+z^2=1$일 때, $Q(x,y,z)=2x^2+2y^2+2z^2+2xy+2yz+2zx$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값을 구하시오. [2점]`,
 idea:R`행렬 $I+J$ (대각 2, 나머지 1) → 고윳값 $4,1,1$ → $M=4$, $m=1$ → $5$.`,
 flow:[{k:'calc',t:'Q = xᵀAx, A = [[2,1,1],[1,2,1],[1,1,2]]',d:''},{k:'calc',t:'고윳값 4, 1, 1',d:''},{k:'thm',t:'단위구면 위 최대·최소 = 최대·최소 고윳값',d:''},{k:'goal',t:'5',d:''}],
 concepts:[C.spectral, C.rankone],
 methods:[
  {name:'레일리 몫', steps:[
   {t:'행렬', b:R`교차항 $2xy$는 대칭행렬의 성분 1에 대응하므로 $Q$의 행렬은 $A=I+J$ ($J$는 성분이 모두 1인 $3\times3$ 행렬)이다. $J$의 고윳값이 $3,0,0$이므로 $A$의 고윳값은 $4,1,1$이다.`},
   {t:'답', b:R`단위구면 위에서 이차형식의 최댓값과 최솟값은 각각 최대·최소 고윳값이므로 $M=4$ (방향 $\frac{(1,1,1)}{\sqrt3}$), $m=1$이고 $M+m=5$이다.`, why:R`직교대각화로 $Q=4u^2+v^2+w^2$, $u^2+v^2+w^2=1$이 되니 최대 4, 최소 1이에요.`}
  ]}
 ],
 answer:R`$5$`,
 check:[R`교차항 계수의 절반이 행렬 성분.`],
 traps:[R`$2xy$의 계수 2를 그대로 행렬 성분으로 쓰면 고윳값이 달라져요.`]},

{cat:'quad', sub:'quad', kind:'서술형', pts:4, cards:['quadric'],
 title:R`$x^2+y^2+z^2+4xy=1$의 주축변환과 이차곡면 분류`,
 problem:R`이차곡면 $x^2+y^2+z^2+4xy=1$에 대하여 다음 물음에 답하시오. [4점]

(1) 직교대각화를 이용하여 교차항이 없는 표준형으로 나타내고, 그때 사용한 주축(정규직교 고유벡터)을 쓰시오.
(2) 이 이차곡면의 종류를 쓰시오.`,
 idea:R`$A=\begin{pmatrix}1&2&0\\2&1&0\\0&0&1\end{pmatrix}$, 고윳값 $3,-1,1$ → $3u^2-v^2+w^2=1$ → 양수 둘, 음수 하나, 우변 1 → **일엽쌍곡면**.`,
 flow:[{k:'calc',t:'xy-블록 [[1,2],[2,1]]: 3, −1 / z: 1',d:''},{k:'calc',t:'주축 (1,1,0)/√2, (1,−1,0)/√2, (0,0,1)',d:''},{k:'calc',t:'3u² − v² + w² = 1',d:''},{k:'goal',t:'일엽쌍곡면',d:''}],
 concepts:[C.spectral, C.conic],
 methods:[
  {name:'직교대각화', steps:[
   {t:'(1) 고윳값', b:R`(1) $x,y$ 부분의 행렬 $\begin{pmatrix}1&2\\2&1\end{pmatrix}$의 고윳값은 3 (고유벡터 $(1,1)$)과 $-1$ (고유벡터 $(1,-1)$)이고, $z$ 방향의 고윳값은 1이다.`},
   {t:'(1) 표준형', b:R`$P=\begin{pmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}&0\\\frac1{\sqrt2}&-\frac1{\sqrt2}&0\\0&0&1\end{pmatrix}$이라 하고 $\mathbf x=P\mathbf u$로 치환하면 표준형은 $3u^2-v^2+w^2=1$이다.`, why:R`$P$가 직교행렬이라 길이·각을 보존하는 좌표 회전(또는 반사)이에요. 곡면의 모양은 바뀌지 않아요.`},
   {t:'(2)', b:R`(2) 계수 중 양수가 2개, 음수가 1개이고 우변이 양수이므로 이 곡면은 일엽쌍곡면이다.`}
  ]}
 ],
 answer:R`(1) $3u^2-v^2+w^2=1$, 주축 $\frac{1}{\sqrt2}(1,1,0),\ \frac1{\sqrt2}(1,-1,0),\ (0,0,1)$ (2) 일엽쌍곡면`,
 half:[R`**고윳값 $3,-1,1$**.`, R`**부호 (+,+,−) → 일엽쌍곡면**.`],
 traps:[R`음수 계수가 2개면 이엽쌍곡면이에요. 부호 개수로 구분.`]}
];
})();
