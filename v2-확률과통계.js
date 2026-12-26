// 새 해설(v2) — 확률과 통계
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  mgf:{name:'적률생성함수 (MGF)',
    easy:R`분포마다 고유한 "지문" $M(t)=E[e^{tX}]$예요. 지문이 같으면 같은 분포이고, $t=0$에서 미분하면 평균·제곱의 평균이 나와요.`,
    formal:R`$M'(0)=E[X]$, $M''(0)=E[X^2]$. 독립이면 $M_{X+Y}=M_XM_Y$.`,
    ex:R`$M(t)=\frac1{1-t}$ → $M'(t)=\frac1{(1-t)^2}$, $M''(t)=\frac2{(1-t)^3}$ → $E[X]=1$, $E[X^2]=2$.`},
  expo:{name:'지수분포',
    easy:R`"다음 사건까지 기다리는 시간"의 분포예요. 평균이 $\theta$이면 밀도는 $\frac1\theta e^{-x/\theta}$.`,
    formal:R`평균 $\theta$: $E[X]=\theta$, $V(X)=\theta^2$, $M(t)=\frac1{1-\theta t}$.`,
    ex:R`$M(t)=\frac1{1-t}$이면 평균 1인 지수분포 → $E=1$, $V=1$.`},
  indep:{name:'독립과 기댓값의 곱',
    easy:R`서로 영향을 주지 않는 두 확률변수는 곱의 평균이 평균의 곱이에요. 각자의 함수끼리도 마찬가지예요.`,
    formal:R`$X,Y$ 독립 ⟹ $E[g(X)h(Y)]=E[g(X)]\,E[h(Y)]$.`,
    ex:R`$E[X^2(Y-1)^2]=E[X^2]\,E[(Y-1)^2]$.`},
  varform:{name:'분산 공식',
    easy:R`분산은 "제곱의 평균 − 평균의 제곱"이에요. 고등학교에서 배운 그대로예요.`,
    formal:R`$V(X)=E[X^2]-(E[X])^2$, $E[(X-\mu)^2]=V(X)$.`,
    ex:''},
  discrete:{name:'이산확률분포의 평균',
    easy:R`값 × 확률을 모두 더해요. 확률이 모두 같으면 그냥 값들의 평균이에요.`,
    formal:R`$E[g(X)]=\sum_k g(k)P(X=k)$`,
    ex:R`$X$가 $1\sim5$에서 각각 $\frac15$ → $E[X]=3$.`},
  cov:{name:'공분산',
    easy:R`$X$가 평균보다 클 때 $Y$도 평균보다 큰 경향(양수)인지, 작아지는 경향(음수)인지를 재는 값이에요. **직선적인** 관계만 재요.`,
    formal:R`$\mathrm{Cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]=E[XY]-E[X]E[Y]$`,
    ex:R`$Y=X$이면 $\mathrm{Cov}=V(X)$, $Y=-X$이면 $-V(X)$.`},
  indepdef:{name:'독립의 정의와 판정',
    easy:R`모든 칸에서 "함께 일어날 확률 = 각각의 확률의 곱"이어야 독립이에요. **한 칸이라도** 어긋나면 독립이 아니에요.`,
    formal:R`$X,Y$ 독립 ⟺ 모든 $x,y$에 대해 $P(X=x,Y=y)=P(X=x)P(Y=y)$. 독립 ⟹ $\mathrm{Cov}=0$, 하지만 **역은 거짓**.`,
    ex:R`$Y=X^2$, $X=\pm1$ (반반)이면 $\mathrm{Cov}=0$인데 $Y$는 $X$로 결정되니 종속.`},
  jpmf:{name:'결합확률질량함수 (표)',
    easy:R`$X$와 $Y$가 **동시에** 어떤 값을 가질 확률을 표로 정리한 거예요. 표 전체의 합은 1이고, 한 행을 더하면 $X$만의 확률(주변확률)이 나와요.`,
    formal:R`$p(x,y)=P(X=x,Y=y)$, $\sum_{x,y}p=1$, $P(X=x)=\sum_y p(x,y)$.`,
    ex:R`$X=0$ 행을 더하면 $P(X=0)$.`},
  condp:{name:'조건부확률',
    easy:R`"$B$가 일어났다고 할 때" $A$의 확률은, $B$ 안에서 $A$가 차지하는 비율이에요. 고등학교 공식 그대로예요.`,
    formal:R`$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$`,
    ex:R`표에서 조건에 맞는 칸만 모아 분모로, 그중 $A$도 만족하는 칸을 분자로.`},
  jpdf:{name:'결합확률밀도함수',
    easy:R`연속확률변수 두 개의 "넓이 대신 부피"로 확률을 재는 함수예요. 영역 위에서 이중적분한 값이 확률이에요.`,
    formal:R`$P((X,Y)\in A)=\iint_A f(x,y)\,dx\,dy$, $f_X(x)=\int f(x,y)\,dy$.`,
    ex:''},
  factor:{name:'독립 판정: 곱으로 쪼개지는가',
    easy:R`결합밀도가 "$x$만의 함수 × $y$만의 함수"로 쪼개지고, 0이 아닌 영역이 **직사각형 모양**($x$의 범위와 $y$의 범위가 서로 상관없음)이면 독립이에요.`,
    formal:R`$f(x,y)=g(x)h(y)$ 이고 지지집합이 $A\times B$ 꼴 ⟺ $X,Y$ 독립. 이때 $f_X\propto g$, $f_Y\propto h$.`,
    ex:R`$x>0,\ y>0$ (사분면)은 직사각형 모양, $0<x<y$는 아님.`},
  halfnorm:{name:'반쪽 정규분포 넓이',
    easy:R`표준정규분포 곡선 $\frac1{\sqrt{2\pi}}e^{-t^2/2}$ 아래 전체 넓이가 1이고 좌우 대칭이라, 오른쪽 절반($t>0$)의 넓이는 $\frac12$이에요.`,
    formal:R`$\displaystyle\frac1{\sqrt{2\pi}}\int_0^\infty e^{-t^2/2}dt=\frac12$`,
    ex:''},
  condpdf:{name:'조건부확률밀도함수',
    easy:R`"$Y=y$로 정해졌을 때" $X$의 분포예요. 결합밀도에서 $y$를 고정한 단면을 잘라 그 넓이가 1이 되도록 $f_Y(y)$로 나눈 거예요.`,
    formal:R`$f_{X|Y}(x\mid y)=\dfrac{f(x,y)}{f_Y(y)}$ ($f_Y(y)>0$), $\int f_{X|Y}(x\mid y)dx=1$.`,
    ex:''},
  condE:{name:'조건부기댓값',
    easy:R`조건부 분포로 구한 평균이에요. 이산이면 "조건에 맞는 칸만 모아 비율로 평균", 연속이면 조건부밀도로 적분해요.`,
    formal:R`$E[X\mid Y=y]=\sum_x x\,P(X=x\mid Y=y)$ 또는 $\int x f_{X|Y}(x\mid y)dx$.`,
    ex:R`$Y=1$ 열만 보고 그 열 안에서 $X$의 평균.`},
  binom:{name:'이항분포와 재생성',
    easy:R`같은 확률 $p$의 동전을 $n$번, $m$번 따로 던져 앞면 수를 더하면 그냥 $n+m$번 던진 것과 같아요.`,
    formal:R`$X\sim B(n,p)$, $Y\sim B(m,p)$ 독립 ⟹ $X+Y\sim B(n+m,p)$. $P(X=k)=\binom nk p^kq^{n-k}$.`,
    ex:R`$B(n,p)+B(2n,p)=B(3n,p)$.`},
  unif:{name:'균등분포',
    easy:R`구간 $(a,b)$에서 아무 값이나 "공평하게" 뽑는 분포예요. 밀도는 높이 $\frac1{b-a}$인 직사각형이고, 확률 = 길이 비율.`,
    formal:R`$f(x)=\frac1{b-a}\ (a<x<b)$, $E=\frac{a+b}2$, $V=\frac{(b-a)^2}{12}$.`,
    ex:R`$U(0,2)$: 밀도 $\frac12$.`},
  minsurv:{name:'최솟값의 분포 = "둘 다 크다"',
    easy:R`"가장 작은 값이 $t$보다 크다"는 "**모두** $t$보다 크다"와 같아요. 독립이면 각각의 확률을 곱하면 돼요. 그래서 최솟값은 $P(\min>t)$부터 구하는 게 정석이에요.`,
    formal:R`$P(\min\{X_1,\dots,X_n\}>t)=\prod P(X_i>t)$ (독립). 최댓값은 $P(\max\le t)=\prod P(X_i\le t)$.`,
    ex:R`부품 두 개가 직렬 연결이면 시스템 수명 = 최솟값.`},
  survival:{name:'생존함수 $P(X>t)$',
    easy:R`"$t$보다 오래 버틸 확률"이에요. $1-F(t)$이고, 지수분포는 $e^{-t/\theta}$로 아주 간단해요.`,
    formal:R`$S(t)=P(X>t)=1-F(t)$. 지수분포(평균 $\theta$): $S(t)=e^{-t/\theta}$.`,
    ex:R`평균 5: $P(X>10)=e^{-2}$.`}
,
  pit:{name:R`확률적분변환 $F(X)\sim U(0,1)$`,
    easy:R`어떤 연속확률변수든 자기 누적분포함수에 넣으면 $0$과 $1$ 사이에 **고르게** 퍼져요. "$X$가 하위 몇 %에 있나"를 나타내는 값이라, 하위 30% 이하일 확률은 정확히 0.3이니까요.`,
    formal:R`$F$가 연속·순증가이면 $U=F(X)$에 대해 $P(U\le u)=P(X\le F^{-1}(u))=u$ ($0<u<1$) → $U\sim U(0,1)$.`,
    ex:R`$P(\ln F(X)<-2)=P(F(X)<e^{-2})=e^{-2}$.`},
  monotr:{name:'단조함수로 변환한 분포',
    easy:R`$Y=g(X)$에서 $g$가 증가함수면 "$Y\le y$" ⟺ "$X\le g^{-1}(y)$"로 바로 바꿀 수 있어요. 그다음은 $X$의 누적분포에 넣기만 하면 돼요.`,
    formal:R`$g$ 증가: $F_Y(y)=F_X(g^{-1}(y))$, $f_Y(y)=f_X(g^{-1}(y))\left|\frac{d}{dy}g^{-1}(y)\right|$.`,
    ex:R`$Y=-2\ln(1-U)$ ($U\sim U(0,1)$)는 평균 2인 지수분포.`},
  floor:{name:'최대정수(가우스) 기호가 든 사건',
    easy:R`$[a]=2$ ⟺ $2\le a<3$. 이렇게 **부등식으로 풀어서** 영역으로 바꾸면 돼요.`,
    formal:R`$[a]=n$ ⟺ $n\le a<n+1$.`,
    ex:R`$\left[\frac XY\right]=2$ ⟺ $\frac X3<Y\le\frac X2$ ($Y>0$).`}
,
  gf:{name:'생성함수',
    easy:R`수열 $a_0,a_1,a_2,\dots$를 계수로 하는 멱급수 $g(x)=\sum a_nx^n$이에요. 점화식에 $x^n$을 곱해 모두 더하면 $g$에 대한 방정식이 돼요.`,
    formal:R`$\sum_{n\ge1}a_{n-1}x^n=xg(x)$, $\sum_{n\ge0}(-x)^n=\frac1{1+x}$ ($|x|<1$), $\frac1{(1+x)^2}=\sum(-1)^n(n+1)x^n$.`,
    ex:''},
  pdfnorm:{name:'확률밀도함수의 조건',
    easy:R`밀도는 음수가 아니고, 전체 넓이(적분)가 1이어야 해요. 모르는 상수가 있으면 "넓이 = 1"로 정해요. 구간별로 나뉘어 있으면 각 조각을 따로 적분해 더해요.`,
    formal:R`$f\ge0$, $\int_{-\infty}^\infty f=1$, $E[X]=\int xf(x)dx$.`,
    ex:''}
,
  normlin:{name:'정규분포의 선형결합',
    easy:R`서로 독립인 정규분포들을 상수배하고 더해도 **다시 정규분포**예요. 평균은 그대로 계산하고, 분산은 **계수의 제곱**을 곱해서 더해요(빼기여도 분산은 더함!).`,
    formal:R`$X_i\sim N(\mu_i,\sigma_i^2)$ 독립 ⟹ $\sum a_iX_i+b\sim N\left(\sum a_i\mu_i+b,\ \sum a_i^2\sigma_i^2\right)$.`,
    ex:R`$X-Y$의 분산 $=V(X)+V(Y)$.`},
  standard:{name:'표준화',
    easy:R`정규분포 확률은 "평균에서 표준편차 몇 개만큼 떨어졌나"로 바꿔서 표준정규분포 $Z$로 읽어요. 고등학교에서 하던 그대로예요.`,
    formal:R`$X\sim N(\mu,\sigma^2)$ ⟹ $Z=\frac{X-\mu}\sigma\sim N(0,1)$, $P(X>c)=P\left(Z>\frac{c-\mu}\sigma\right)$. 대칭: $P(Z\ge-t)=P(Z\le t)$.`,
    ex:R`$N(70,4^2)$에서 $P(Y>72)=P(Z>0.5)$.`},
  xbar:{name:'표본평균의 분포',
    easy:R`정규모집단에서 $n$개를 뽑아 평균내면 평균은 그대로, 분산은 $n$으로 나눠져요(표준편차는 $\sqrt n$으로 나눔).`,
    formal:R`$X_i\sim N(\mu,\sigma^2)$ iid ⟹ $\bar X\sim N\left(\mu,\frac{\sigma^2}n\right)$.`,
    ex:R`$N(2500,80^2)$에서 $n=100$ → $V(\bar X)=64$.`}
,
  ci:{name:'모평균·모비율의 신뢰구간',
    easy:R`"추정값 ± (몇 배) × 표준오차"예요. 표준오차는 추정값의 표준편차이고, 몇 배는 신뢰도로 정해요(90% → 1.64 또는 1.645, 95% → 1.96).`,
    formal:R`모평균: $\bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}$. 모비율: $\hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}n}$. 선형결합 $\sum c_i\theta_i$의 표준오차 $=\sqrt{\sum c_i^2\,\mathrm{SE}_i^2}$.`,
    ex:R`$P(|Z|>z)=0.1$이면 $P(Z<z)=0.95$.`},
  binnorm:{name:'이항분포의 정규근사',
    easy:R`시행 횟수 $n$이 크면 이항분포 $B(n,p)$는 평균 $np$, 분산 $npq$인 정규분포와 거의 같아져요.`,
    formal:R`$X\sim B(n,p)$, $n$ 충분히 크면 $X\approx N(np,npq)$.`,
    ex:R`$B(400,0.2)\approx N(80,8^2)$.`},
  clt:{name:'중심극한정리',
    easy:R`원래 분포가 정규가 아니어도, 표본을 많이 뽑아 평균내면 표본평균은 **정규분포에 가까워져요**. 평균은 그대로, 분산은 $n$으로 나눠요.`,
    formal:R`$X_i$ iid, 평균 $\mu$, 분산 $\sigma^2$ ⟹ $\bar X\approx N\left(\mu,\frac{\sigma^2}n\right)$ ($n$ 큼).`,
    ex:R`감마분포에서 100개 평균 → 정규근사.`},
  gammam:{name:'감마분포의 평균·분산 (MGF로)',
    easy:R`MGF가 $\frac1{(1-\theta t)^k}$ 꼴이면 감마분포 $\Gamma(k,\theta)$예요. 평균 $k\theta$, 분산 $k\theta^2$. 기억이 안 나면 MGF를 두 번 미분하면 돼요.`,
    formal:R`$M(t)=(1-\theta t)^{-k}$, $M'(0)=k\theta$, $M''(0)=k(k+1)\theta^2$, $V=k\theta^2$.`,
    ex:R`$\frac1{(1-2t)^4}$: 평균 8, 분산 16.`},
  s2:{name:'편차제곱합의 기댓값 (불편분산)',
    easy:R`표본에서 표본평균과의 차이를 제곱해 더하면, 평균적으로 $(n-1)\sigma^2$이 나와요. 그래서 표본분산은 $n$이 아니라 $n-1$로 나눠요.`,
    formal:R`$E\left[\sum_{i=1}^n(X_i-\bar X)^2\right]=(n-1)\sigma^2$. 포아송 $\lambda$의 분산 $=\lambda$.`,
    ex:R`$\sigma^2=5$, 기댓값 140 → $n-1=28$.`}
,
  negbin:{name:'음이항분포 (r번째 성공까지의 시행 횟수)',
    easy:R`"$r$번째 성공이 $k$번째 시행에서" = 앞 $k-1$번 중 $r-1$번 성공 + 마지막 성공. 마지막 칸을 고정하고 나머지만 골라요.`,
    formal:R`$P(X=k)={}_{k-1}\mathrm C_{r-1}p^rq^{k-r}$ $(k\ge r)$, $E[X]=\frac rp$, $V(X)=\frac{rq}{p^2}$.`,
    ex:R`$r=1$이면 기하분포 $P(X=k)=q^{k-1}p$.`},
  lotus:{name:R`함수의 기댓값 $E[g(X)]=\int g(x)f(x)\,dx$`,
    easy:R`$Y=g(X)$의 평균은 $Y$의 분포를 새로 구하지 않고, $X$의 밀도에 $g(x)$를 곱해 적분하면 돼요.`,
    formal:R`연속: $E[g(X)]=\int g(x)f_X(x)dx$, 이산: $\sum g(x)p(x)$. 일반적으로 $E[g(X)]\neq g(E[X])$.`,
    ex:R`$E[X^2]=\int x^2f(x)dx$, $E[1/X]\neq1/E[X]$.`},
  conv:{name:'합성곱 (합의 밀도)',
    easy:R`$Z=X+Y=z$가 되려면 $X=x$, $Y=z-x$인 모든 경우를 더해야 해요. 연속이라 적분해요. **적분 범위는 두 밀도가 동시에 0이 아닌 구간**이고, $z$에 따라 바뀌어서 경우가 나뉘어요.`,
    formal:R`$X,Y$ 독립: $f_Z(z)=\int f_X(x)f_Y(z-x)\,dx$.`,
    ex:R`균등 두 개의 합 → 삼각형 모양 밀도.`},
  region:{name:'영역의 넓이로 확률 구하기 (균일한 결합밀도)',
    easy:R`결합밀도가 상수 $c$인 영역에서는 확률 = $c\times$(해당 부분의 넓이)예요. 그래서 그림을 그리고 **넓이만 계산**하면 돼요.`,
    formal:R`$f(x,y)=c$ on $D$ ⟹ $P((X,Y)\in A)=c\cdot|A\cap D|$, $c=\frac1{|D|}$.`,
    ex:R`넓이 $\frac12$인 삼각형에서 밀도 2.`},
  cdfm:{name:'누적분포함수법 (CDF method)',
    easy:R`새 확률변수 $Z$의 분포를 구할 때, 먼저 $G(z)=P(Z\le z)$를 **원래 변수들의 영역 확률**로 바꿔 계산하고, 미분해서 밀도를 얻어요.`,
    formal:R`$G(z)=P(Z\le z)$, $g(z)=G'(z)$. 범위가 바뀌는 지점에서 경우를 나눔.`,
    ex:''}
};
window.V2C = window.V2C || {}; window.V2C['확률과 통계'] = C;
window.V2['확률과 통계'] = {

// ═══════════════════════════════════════
'2016a8': {
  kind:'기입형',
  idea: R`$2Y$를 따로 떼어 보면 **$X$와 완전히 같은 분포(평균 2인 지수분포)**가 돼요. 그러면 문제는 "똑같은 지수분포 두 개를 더하면?"이 되고, 답은 감마분포예요. 합성곱, 적률생성함수, 누적분포 직접 계산의 세 가지 길이 모두 같은 답에 도착해요.`,
  flow:[
    {k:'thm',  t:'지수분포의 상수배', d:'Y ~ 평균 1 → 2Y ~ 평균 2 (X와 같은 분포)'},
    {k:'thm',  t:'독립인 두 확률변수의 합', d:'합성곱 / 적률생성함수의 곱 / 누적분포 직접'},
    {k:'calc', t:'계산', d:'g(z) = ¼·z·e^(−z/2)'},
    {k:'goal', t:'감마분포 Γ(2, 2) 확인 + 적분 = 1 검산', d:''}
  ],
  concepts:[
    {name:'확률밀도함수와 누적분포함수',
     easy:R`연속확률변수에서는 "한 점의 확률"이 0이라서, 그래프 아래 **넓이**로 확률을 재요. 그 그래프가 확률밀도함수 $f$이고, 왼쪽 끝부터 $x$까지의 넓이가 누적분포함수 $F(x)=P(X\le x)$예요. 그래서 $F$를 미분하면 $f$가 나와요.`,
     formal:R`$F(x)=\int_{-\infty}^x f(t)\,dt$, $F'(x)=f(x)$, $\int_{-\infty}^\infty f=1$.`,
     ex:R`고등학교 정규분포에서 "넓이 = 확률"로 표를 읽던 것과 같은 원리예요.`},
    {name:'지수분포',
     easy:R`"다음 사건이 일어날 때까지 기다리는 시간"을 나타내는 분포예요. 평균이 $\theta$이면 밀도는 $\frac1\theta e^{-x/\theta}$이고, 오래 기다릴수록 확률이 지수적으로 줄어요.`,
     formal:R`$f(x)=\frac{1}{\theta}e^{-x/\theta}\ (x>0)$, $F(x)=1-e^{-x/\theta}$, $E[X]=\theta$. 상수배: $cY$는 평균 $c\theta$인 지수분포.`,
     ex:R`이 문제에서 $X$는 평균 2, $Y$는 평균 1인 지수분포예요.`},
    {name:'변수변환 (상수배)',
     easy:R`$W=2Y$의 분포를 구할 때는 누적분포부터 써요. $P(2Y\le w)=P(Y\le w/2)$처럼 사건을 $Y$에 대한 말로 바꾼 뒤 미분하면 돼요.`,
     formal:R`$W=cY\ (c>0)$이면 $f_W(w)=\frac{1}{c}f_Y\!\left(\frac{w}{c}\right)$.`,
     ex:R`$f_W(w)=\frac12 f_Y(w/2)=\frac12e^{-w/2}$. 앞의 $\frac12$(야코비안)를 빠뜨리는 실수가 많아요.`},
    {name:'합성곱 (convolution)',
     easy:R`$Z=X+W=z$가 되려면 $X=x$, $W=z-x$인 모든 경우를 더해야 해요. 연속이니까 "더하기" 대신 적분해요. 적분 범위는 두 밀도가 둘 다 0이 아닌 구간이에요.`,
     formal:R`$X, W$ 독립이면 $f_Z(z)=\int f_X(x)\,f_W(z-x)\,dx$.`,
     ex:R`이 문제는 $x>0$, $z-x>0$ → $0<x<z$.`},
    {name:'적률생성함수 (MGF)',
     easy:R`분포마다 고유한 "지문" 같은 함수 $M(t)=E[e^{tX}]$예요. 지문이 같으면 같은 분포예요. 그리고 **독립인 것끼리 더하면 지문은 곱해져요.** 그래서 합의 분포를 적분 없이 구할 수 있어요.`,
     formal:R`$M_{X+W}(t)=M_X(t)M_W(t)$ (독립), $M_{cY}(t)=M_Y(ct)$. 지수분포(평균 $\theta$): $M(t)=\frac{1}{1-\theta t}$, 감마 $\Gamma(k,\theta)$: $\frac{1}{(1-\theta t)^k}$.`,
     ex:''},
    {name:'감마분포',
     easy:R`평균이 같은 지수분포를 $k$개 더한 분포예요. "사건이 $k$번 일어날 때까지 기다리는 시간"이에요.`,
     formal:R`$\Gamma(k,\theta)$: $f(z)=\frac{1}{\Gamma(k)\theta^k}z^{k-1}e^{-z/\theta}\ (z>0)$. $k=2,\theta=2$이면 $\frac14ze^{-z/2}$.`,
     ex:R`$\Gamma(2)=1!=1$.`}
  ],
  methods:[
    {name:'합성곱', steps:[
      {t:'$W=2Y$의 분포',
       b:R`$W=2Y$라 하고 $W$의 분포를 먼저 구한다. $w>0$에서
$$F_W(w)=P(2Y\le w)=P\!\left(Y\le\tfrac w2\right)=1-e^{-w/2}$$이므로 미분하면
$$f_W(w)=\tfrac12e^{-w/2}\quad(w>0)$$이다. 즉 $W$는 $X$와 같은 분포를 따른다.`,
       why:R`$Z=X+2Y$를 바로 다루면 계수 2 때문에 복잡해요. $2Y$를 하나의 확률변수로 보면 "독립인 두 변수의 합"이라는 익숙한 모양이 돼요.`},
      {t:'합성곱 세우기',
       b:R`$X$와 $W$는 독립이므로 $Z=X+W$의 확률밀도함수는 합성곱
$$g(z)=\int f_X(x)f_W(z-x)\,dx$$로 주어진다. $f_X(x)\ne0$이려면 $x>0$, $f_W(z-x)\ne0$이려면 $z-x>0$이어야 하므로 적분 범위는 $0<x<z$이다.`},
      {t:'적분 계산',
       b:R`따라서 $z>0$에서
$$g(z)=\int_0^z\tfrac12e^{-x/2}\cdot\tfrac12e^{-(z-x)/2}\,dx$$이다. 지수를 합치면 $-\frac x2-\frac{z-x}{2}=-\frac z2$로 $x$가 사라지므로
$$g(z)=\tfrac14e^{-z/2}\int_0^z dx=\tfrac14ze^{-z/2}$$이다.`},
      {t:'검산',
       b:R`(검산)
$$\int_0^\infty\tfrac14ze^{-z/2}dz=\tfrac14\cdot\Gamma(2)\cdot2^2=1$$이다. 또 $E[Z]=E[X]+2E[Y]=2+2=4$이고, 이는 $\Gamma(2,2)$의 평균 $k\theta=4$와 일치한다.`}
    ]},
    {name:'적률생성함수', steps:[
      {t:'$X$의 MGF',
       b:R`$X$의 적률생성함수를 구하면 $t<\frac12$에서
$$M_X(t)=\int_0^\infty e^{tx}\cdot\tfrac12e^{-x/2}dx=\tfrac12\int_0^\infty e^{-(\frac12-t)x}dx=\frac{1/2}{1/2-t}=\frac{1}{1-2t}$$이다.`},
      {t:'$2Y$의 MGF',
       b:R`$M_Y(s)=\frac{1}{1-s}$이므로
$$M_{2Y}(t)=E[e^{t\cdot2Y}]=M_Y(2t)=\frac{1}{1-2t}$$이다. 적률생성함수가 같으면 분포가 같으므로 $2Y$는 $X$와 같은 분포를 따른다.`},
      {t:'곱해서 분포 알아보기',
       b:R`$X$와 $2Y$는 독립이므로
$$M_Z(t)=M_X(t)\,M_{2Y}(t)=\frac{1}{(1-2t)^2}$$이고, 이는 $\Gamma(k=2,\theta=2)$의 적률생성함수이다. 적률생성함수의 유일성에 의하여
$$g(z)=\frac{1}{\Gamma(2)\,2^2}z^{2-1}e^{-z/2}=\tfrac14ze^{-z/2}\quad(z>0)$$이다.`,
       why:R`적분을 한 번도 안 하고 "지문 맞추기"로 끝나요. 감마분포의 MGF 모양 $\frac{1}{(1-\theta t)^k}$를 외워 두면 기입형에서 가장 빨라요.`}
    ]},
    {name:'누적분포 직접', steps:[
      {t:'$Y$로 조건을 나눠 확률 쓰기',
       b:R`$z>0$에서 $X+2Y\le z$이려면 $0<y<\frac z2$이고 $X\le z-2y$이어야 한다. $Y$의 값으로 조건을 나누면
$$G(z)=P(X+2Y\le z)=\int_0^{z/2}e^{-y}\,P(X\le z-2y)\,dy=\int_0^{z/2}e^{-y}\left(1-e^{-(z-2y)/2}\right)dy$$이다.`},
      {t:'적분 계산',
       b:R`$e^{-y}\cdot e^{-(z-2y)/2}=e^{-z/2}$이므로
$$G(z)=\int_0^{z/2}e^{-y}dy-e^{-z/2}\int_0^{z/2}dy=\left(1-e^{-z/2}\right)-\tfrac z2e^{-z/2}$$이다.`},
      {t:'미분',
       b:R`이를 미분하면
$$g(z)=G'(z)=\tfrac12e^{-z/2}-\left(\tfrac12e^{-z/2}-\tfrac z4e^{-z/2}\right)=\tfrac14ze^{-z/2}$$이다.`,
       why:R`정의대로 가는 가장 기본적인 길이에요. 공식이 기억나지 않을 때도 항상 쓸 수 있어요.`}
    ]}
  ],
  answer:R`$g(z)=\dfrac14ze^{-z/2}\ (z>0)$, 그 외에는 $0$`,
  check:[
    R`$\int_0^\infty g=1$인지 확인`,
    R`범위 "$z>0$ (그 외 0)"까지 써야 완전한 답이에요.`,
    R`평균 검산: $E[Z]=2+2\cdot1=4$`
  ],
  traps:[
    R`$2Y$의 밀도를 $e^{-w/2}$로 쓰고 앞의 $\frac12$를 빠뜨리는 실수가 많아요.`,
    R`합성곱 적분 범위를 $0\sim\infty$로 잡으면 틀려요. $0<x<z$예요.`,
    R`$Z=X+2Y$를 "$X+Y$의 2배"로 착각하지 않기.`
  ]
},

// ═══════════════════════════════════════
'2021b9': {
  kind:'서술형',
  idea: R`"중앙값이 $y$ 이하" ⇔ "3개 중 **적어도 2개**가 $y$ 이하". 이렇게 바꾸면 각 값이 $y$ 이하일 확률이 $y$인 **이항분포** 문제가 돼요. 거꾸로 순서통계량 밀도 공식으로 밀도를 먼저 구해도 돼요.`,
  flow:[
    {k:'thm',  t:'순서통계량 사건 바꾸기', d:'Y ≤ y ⇔ y 이하인 값이 2개 이상'},
    {k:'thm',  t:'이항분포 B(3, y)', d:'Unif(0,1)에서 P(Xᵢ ≤ y) = y'},
    {k:'calc', t:'누적분포함수', d:'F(y) = 3y² − 2y³'},
    {k:'calc', t:'미분', d:'f(y) = 6y(1 − y)'},
    {k:'goal', t:'Beta(2,2) 확인 + 범위 밖 정의', d:''}
  ],
  concepts:[
    {name:'균등분포 Unif(0,1)',
     easy:R`0과 1 사이에서 아무 숫자나 "공평하게" 하나 뽑는 분포예요. 구간의 길이가 곧 확률이에요.`,
     formal:R`$f(x)=1\ (0<x<1)$, $F(x)=P(X\le x)=x\ (0\le x\le1)$.`,
     ex:R`$P(X\le0.3)=0.3$.`},
    {name:'확률표본',
     easy:R`같은 분포에서 **서로 영향 없이(독립)** 여러 번 뽑은 값들이에요. 그래서 각각이 $y$ 이하일 확률을 곱해서 계산할 수 있어요.`,
     formal:R`$X_1,\dots,X_n$이 독립이고 같은 분포(iid).`,
     ex:''},
    {name:'순서통계량과 중앙값',
     easy:R`뽑은 값을 작은 순서로 줄 세운 것이 순서통계량 $X_{(1)}\le X_{(2)}\le X_{(3)}$이에요. 3개일 때 가운데인 $X_{(2)}$가 중앙값이에요.`,
     formal:R`$\{X_{(k)}\le y\}=\{y\text{ 이하인 관측값이 }k\text{개 이상}\}$`,
     ex:R`값이 $0.7, 0.2, 0.5$이면 줄 세워 $0.2, 0.5, 0.7$ → 중앙값 $0.5$. "$0.6$ 이하가 2개 이상"이므로 중앙값 $\le0.6$이 맞아요.`},
    {name:'이항분포',
     easy:R`성공 확률이 $p$인 시행을 $n$번 독립으로 할 때 성공 횟수의 분포예요. 고등학교에서 배운 그대로예요.`,
     formal:R`$P(N=k)=\binom nk p^k(1-p)^{n-k}$`,
     ex:R`여기서는 "$X_i\le y$"를 성공으로 보면 $n=3$, $p=y$.`},
    {name:'순서통계량의 밀도 공식',
     easy:R`$k$번째 값이 $y$ 근처에 오려면 ① 하나는 $y$ 바로 근처, ② $k-1$개는 $y$ 아래, ③ 나머지는 $y$ 위에 있어야 해요. 이 세 그룹으로 나누는 경우의 수를 곱해요.`,
     formal:R`$f_{X_{(k)}}(y)=\dfrac{n!}{(k-1)!\,(n-k)!}F(y)^{k-1}f(y)\,(1-F(y))^{n-k}$`,
     ex:R`$n=3,k=2$: $\frac{3!}{1!\,1!}y\cdot1\cdot(1-y)=6y(1-y)$.`},
    {name:'베타분포',
     easy:R`0과 1 사이 값의 분포 중 모양을 조절할 수 있는 분포예요. 균등분포 표본의 순서통계량은 항상 베타분포가 돼요.`,
     formal:R`Unif(0,1) 표본 $n$개의 $X_{(k)}\sim\mathrm{Beta}(k,n-k+1)$.`,
     ex:R`이 문제는 $\mathrm{Beta}(2,2)$.`}
  ],
  methods:[
    {name:'이항분포로 세기', steps:[
      {t:'사건 바꾸기',
       b:R`$0\le y\le1$을 고정하고 $N$을 $y$ 이하인 $X_i$의 개수라 하자. 세 값의 중앙값이 $y$ 이하인 것은 적어도 두 개의 값이 $y$ 이하인 것과 같으므로
$$Y\le y\iff N\ge2$$이다.`,
       why:R`줄 세웠을 때 가운데 값이 $y$ 이하라면, 맨 앞과 가운데 두 개가 모두 $y$ 이하예요. 거꾸로 2개 이상이 $y$ 이하라면 가운데 값도 $y$ 이하예요. "정확히 2개"가 아니라 "**2개 이상**"인 점이 중요해요.`},
      {t:'$N$의 분포',
       b:R`$X_1,X_2,X_3$은 독립이고 각각 $P(X_i\le y)=y$이므로
$$N\sim B(3,\,y)$$이다.`},
      {t:'누적분포함수',
       b:R`따라서
$$F_Y(y)=P(N=2)+P(N=3)=\binom32y^2(1-y)+\binom33y^3=3y^2-2y^3$$이고, 정리하면
$$F_Y(y)=\begin{cases}0 & y<0\\ 3y^2-2y^3 & 0\le y\le1\\ 1 & y>1\end{cases}$$이다.`,
       why:R`누적분포함수는 모든 실수에서 정의해야 해요. 범위 밖을 빠뜨리면 서술형에서 감점될 수 있어요.`},
      {t:'확률밀도함수',
       b:R`확률밀도함수는 누적분포함수를 미분하여
$$f_Y(y)=F_Y'(y)=6y-6y^2=6y(1-y)\quad(0<y<1),\qquad\text{그 외 }0$$이다.`},
      {t:'검산',
       b:R`(검산) $F_Y(0)=0$, $F_Y(1)=1$이고 $F_Y(\tfrac12)=\tfrac34-\tfrac14=\tfrac12$로 대칭성과 맞는다. 또 $\int_0^16y(1-y)dy=6\left(\tfrac12-\tfrac13\right)=1$이다.`}
    ]},
    {name:'밀도 공식 먼저', steps:[
      {t:'공식에 대입',
       b:R`$k$번째 순서통계량의 밀도 공식 $f_{(k)}(y)=\frac{n!}{(k-1)!(n-k)!}F(y)^{k-1}f(y)(1-F(y))^{n-k}$에 $n=3$, $k=2$, $F(y)=y$, $f(y)=1$을 대입하면
$$f_Y(y)=\frac{3!}{1!\,1!}\,y^{1}\cdot1\cdot(1-y)^{1}=6y(1-y)\quad(0<y<1)$$이다.`,
       why:R`"$y$ 근처에 오는 값 1개, 아래 1개, 위 1개"로 3개를 나누는 방법이 $3!=6$가지이고, 각각의 확률(밀도)이 $1\cdot y\cdot(1-y)$예요.`},
      {t:'적분해서 누적분포함수',
       b:R`이를 적분하면 $0\le y\le1$에서
$$F_Y(y)=\int_0^y6t(1-t)\,dt=3y^2-2y^3$$이고, $y<0$이면 $0$, $y>1$이면 $1$이다.`}
    ]}
  ],
  answer:R`$F_Y(y)=3y^2-2y^3\ (0\le y\le1)$, $y<0$이면 $0$, $y>1$이면 $1$
$f_Y(y)=6y(1-y)\ (0<y<1)$, 그 외 $0$`,
  half:[
    R`**누적분포함수 하나를 정확히**: "$Y\le y\iff$ 2개 이상" → 이항 계산 → $3y^2-2y^3$. 이것만으로 절반이에요.`,
    R`**범위 밖 정의**($y<0$이면 0, $y>1$이면 1)까지 쓰기.`,
    R`**밀도는 미분 한 줄**: $6y(1-y)$. 누적분포만 맞으면 거의 자동으로 따라와요.`
  ],
  traps:[
    R`"정확히 2개가 $y$ 이하"만 계산하면 $3y^2(1-y)$가 되어 틀려요. 3개 모두인 경우($y^3$)를 더해야 해요.`,
    R`순서통계량 공식에서 $3!$ 대신 $\binom32=3$을 쓰는 실수 주의.`,
    R`$X_i$가 "독립"이라는 근거를 한 번은 언급해야 이항분포를 쓸 수 있어요.`
  ]
},

// ═══════════════════════════════════════
'2027a3': {
  isNew:true, year:2027, type:'전공A', cat:'joint', pts:2,
  title:R`$M_X=M_Y=\frac1{1-t}$, $Z=X(Y-1)$의 기댓값과 분산`,
  problem:R`서로 독립인 두 연속확률변수 $X$, $Y$의 적률생성함수(moment generating function)가
$$M_X(t)=M_Y(t)=\frac{1}{1-t}\quad(t<1)$$이다. 확률변수 $Z$가 $Z=X(Y-1)$일 때, 기댓값 $\mathrm{E}(Z)$와 분산 $\mathrm{V}(Z)$의 값을 구하여 순서대로 쓰시오. [2점]`,
  kind:'기입형',
  idea: R`$\frac1{1-t}$는 **평균 1인 지수분포**의 지문이에요. 그러면 $E=1$, $E[X^2]=2$, $V=1$을 바로 알고, $X$와 $Y$가 독립이라 곱의 평균은 평균의 곱으로 쪼개져요. $E(Z)=1\times0=0$, $V(Z)=E[Z^2]=2\times1=2$.`,
  flow:[
    {k:'thm',  t:'MGF로 분포 알아보기', d:'1/(1−t) → 평균 1 지수분포 (또는 미분)'},
    {k:'calc', t:'E[X]=1, E[X²]=2, V(Y)=1', d:''},
    {k:'thm',  t:'독립 → 곱의 평균 = 평균의 곱', d:'E[Z]=E[X]E[Y−1], E[Z²]=E[X²]E[(Y−1)²]'},
    {k:'goal', t:'E(Z)=0, V(Z)=2', d:''}
  ],
  concepts:[C.mgf, C.expo, C.indep, C.varform],
  methods:[
    {name:'분포 알아보기', steps:[
      {t:'$X,Y$는 평균 1인 지수분포',
       b:R`평균이 $\theta$인 지수분포의 적률생성함수는 $\frac1{1-\theta t}$이므로, 적률생성함수의 유일성에 의하여 $X$, $Y$는 평균 1인 지수분포를 따른다. 따라서
$$E[X]=E[Y]=1,\quad V(X)=V(Y)=1,\quad E[X^2]=V(X)+1^2=2$$이다.`},
      {t:'$E(Z)$',
       b:R`$X$와 $Y$가 독립이므로 $X$와 $Y-1$도 독립이고
$$E(Z)=E[X]\cdot E[Y-1]=1\cdot(1-1)=0$$이다.`},
      {t:'$V(Z)$',
       b:R`같은 이유로
$$E[Z^2]=E[X^2(Y-1)^2]=E[X^2]\cdot E[(Y-1)^2]=2\cdot V(Y)=2\cdot1=2$$이다. 여기서 $Y$의 평균이 1이므로 $E[(Y-1)^2]$은 $V(Y)$와 같다. 따라서
$$V(Z)=E[Z^2]-(E[Z])^2=2-0=2$$이다.`,
       why:R`$V(Z)\ne V(X)\cdot V(Y-1)$이에요. 분산은 곱으로 쪼개지지 않으니 반드시 $E[Z^2]$를 먼저 구해요.`}
    ]},
    {name:'MGF 미분만으로', steps:[
      {t:'적률 구하기',
       b:R`적률생성함수를 미분하면
$$M(t)=(1-t)^{-1},\ M'(t)=(1-t)^{-2},\ M''(t)=2(1-t)^{-3}$$이므로
$$E[X]=M'(0)=1,\qquad E[X^2]=M''(0)=2$$이다.`},
      {t:'전개해서 계산',
       b:R`독립성을 이용하여 전개하면 $E[Z]=E[XY]-E[X]=1\cdot1-1=0$이고, $E[Z^2]=E[X^2]\,E[Y^2-2Y+1]=2\,(2-2+1)=2$이다. 따라서 $V(Z)=2-0^2=2$이다.`,
       why:R`분포 이름이 기억나지 않아도 미분 두 번이면 필요한 값이 다 나와요.`}
    ]}
  ],
  answer:R`$\mathrm{E}(Z)=0,\ \mathrm{V}(Z)=2$`,
  check:[
    R`순서대로: 기댓값 먼저, 분산 나중.`,
    R`$E[X^2]=2$ (분산 1이 아님) 확인.`
  ],
  traps:[
    R`$V(Z)=V(X)V(Y-1)=1$로 계산하는 실수. 독립이어도 분산은 곱으로 쪼개지지 않아요.`,
    R`$E[(Y-1)^2]$를 $E[Y^2]-1=1$로 잘못 전개하지 않기. $E[Y^2]-2E[Y]+1=1$ (결과는 같지만 과정 주의).`
  ]
},

// ═══════════════════════════════════════
'2027b8': {
  isNew:true, year:2027, type:'전공B', cat:'joint', pts:4,
  title:R`$Y$가 $X$의 함수일 때 $\mathrm{Cov}(X,Y)$와 독립성 판단`,
  problem:R`이산확률변수 $X$의 확률분포가 다음과 같다.
$$\begin{array}{c|ccccc|c} k & 1 & 2 & 3 & 4 & 5 & \text{계}\\ \hline P(X=k) & \frac15 & \frac15 & \frac15 & \frac15 & \frac15 & 1\end{array}$$확률변수 $Y$가
$$Y=\begin{cases}5X, & X\in\{1,2,3\}\\ 30-5X, & X\in\{4,5\}\end{cases}$$일 때, 공분산(covariance) $\mathrm{Cov}(X,Y)$를 풀이 과정과 함께 쓰시오. 또한 $X$와 $Y$가 서로 독립인지 판단하고, 그 이유를 쓰시오. [4점]`,
  kind:'서술형',
  idea: R`표를 만들면 $Y$는 $5,10,15,10,5$로 **$X=3$을 기준으로 좌우 대칭인 산 모양**이에요. 직선적인 경향이 없으니 공분산은 0. 그런데 $Y$는 $X$로 완전히 결정되니 독립은 아니에요. **"공분산 0이어도 독립이 아닐 수 있다"**를 묻는 문제예요.`,
  diagram:`<svg viewBox="0 0 300 190" width="300" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans KR, sans-serif" font-size="11">
<line x1="40" y1="160" x2="285" y2="160" stroke="#7a6e63"/><line x1="40" y1="160" x2="40" y2="15" stroke="#7a6e63"/>
<line x1="160" y1="20" x2="160" y2="160" stroke="#b5730c" stroke-dasharray="4 3"/>
<text x="163" y="30" fill="#b5730c">X=3 기준 대칭</text>
<polyline points="80,125 120,90 160,55 200,90 240,125" fill="none" stroke="#1a4a9f" stroke-width="1.5"/>
<g fill="#1a4a9f"><circle cx="80" cy="125" r="4"/><circle cx="120" cy="90" r="4"/><circle cx="160" cy="55" r="4"/><circle cx="200" cy="90" r="4"/><circle cx="240" cy="125" r="4"/></g>
<g text-anchor="middle" fill="#5a5047"><text x="80" y="175">1</text><text x="120" y="175">2</text><text x="160" y="175">3</text><text x="200" y="175">4</text><text x="240" y="175">5</text><text x="275" y="175">X</text></g>
<g text-anchor="end" fill="#5a5047"><text x="34" y="129">5</text><text x="34" y="94">10</text><text x="34" y="59">15</text><text x="34" y="22">Y</text></g>
<line x1="35" y1="97" x2="285" y2="97" stroke="#1a6b40" stroke-dasharray="2 3"/><text x="282" y="92" text-anchor="end" fill="#1a6b40">E[Y]=9</text>
</svg>`,
  flow:[
    {k:'calc', t:'표 만들기', d:'X: 1,2,3,4,5 → Y: 5,10,15,10,5 (각 확률 1/5)'},
    {k:'calc', t:'E[X]=3, E[Y]=9, E[XY]=27', d:''},
    {k:'thm',  t:'공분산 공식', d:'Cov = E[XY] − E[X]E[Y] = 27 − 27 = 0'},
    {k:'thm',  t:'독립 판정 (한 칸 반례)', d:'P(X=1, Y=15) = 0 ≠ 1/5 · 1/5'},
    {k:'goal', t:'Cov = 0, 독립 아님', d:''}
  ],
  concepts:[C.discrete, C.cov, C.indepdef],
  methods:[
    {name:'공식 $E[XY]-E[X]E[Y]$', steps:[
      {t:'$Y$의 값 표',
       b:R`$X=4$이면 $Y=30-20=10$, $X=5$이면 $Y=30-25=5$이므로 각 값을 표로 정리하면
$$\begin{array}{c|ccccc} X & 1&2&3&4&5\\ \hline Y & 5&10&15&10&5\\ XY & 5&20&45&40&25\end{array}$$이다.`},
      {t:'평균 세 개',
       b:R`각 확률이 $\frac15$이므로
$$E[X]=\frac{15}5=3,\quad E[Y]=\frac{45}5=9,\quad E[XY]=\frac{135}5=27$$이다.`},
      {t:'공분산',
       b:R`따라서
$$\mathrm{Cov}(X,Y)=E[XY]-E[X]E[Y]=27-3\cdot9=0$$이다.`},
      {t:'독립 판단',
       b:R`그러나 $P(X=1)=\frac15$, $P(Y=15)=P(X=3)=\frac15$인데
$$P(X=1,\ Y=15)=0\ne\frac15\cdot\frac15=\frac1{25}$$이므로 $X$와 $Y$는 **독립이 아니다**. 즉 공분산이 0이라고 해서 독립인 것은 아니다.`,
       why:R`독립이 아님을 보일 때는 **반례 한 칸**이면 충분해요. $X=1$이면 $Y$는 무조건 5라서 $Y=15$가 될 수 없어요.`}
    ]},
    {name:'편차의 곱 / 대칭', steps:[
      {t:'편차표',
       b:R`편차의 곱을 표로 정리하면
$$\begin{array}{c|ccccc} X-3 & -2&-1&0&1&2\\ Y-9 & -4&1&6&1&-4\\ \hline \text{곱} & 8&-1&0&1&-8\end{array}$$이므로
$$\mathrm{Cov}=\frac15(8-1+0+1-8)=0$$이다.`},
      {t:'왜 0이 되나 (그림)',
       b:R`$Y$는 $X=3$을 기준으로 좌우 대칭이고($Y(3-d)=Y(3+d)$), $X-3$은 좌우에서 부호만 반대이다. 따라서 왼쪽과 오른쪽의 편차의 곱이 서로 상쇄된다. 이처럼 "산 모양"의 관계는 증가하는 경향도 감소하는 경향도 없으므로 공분산이 0이 된다.`,
       why:R`공분산은 **직선적인** 관계만 재요. 산 모양처럼 곡선 관계는 아무리 강해도 공분산이 0이 될 수 있어요.`}
    ]}
  ],
  answer:R`$\mathrm{Cov}(X,Y)=0$, $X$와 $Y$는 독립이 아니다 (예: $P(X=1,Y=15)=0\ne P(X=1)P(Y=15)=\frac1{25}$)`,
  half:[
    R`**공분산 0**: 표 → $E[X]=3$, $E[Y]=9$, $E[XY]=27$ → $0$. 계산만 정확하면 절반.`,
    R`**독립 아님 + 반례 한 칸**을 식으로 쓰기. "공분산이 0이니까 독립"이라고 쓰면 0점이에요.`
  ],
  traps:[
    R`"Cov = 0 ⟹ 독립"은 거짓이에요. 이 문제가 노리는 함정이에요.`,
    R`$X\in\{4,5\}$일 때 $Y=30-5X$를 $5X$로 계산하지 않기.`,
    R`독립이 아님을 "$Y$가 $X$의 함수니까"라고만 쓰면 근거가 약해요. 확률 식으로 반례를 보이세요.`
  ]
},

// ═══════════════════════════════════════
'2022a4': {
  kind:'기입형',
  title:R`결합확률질량함수 표에서 $p\times\frac1q$와 $P(X+Y\le4\mid Y-X=2)$`,
  problem:R`두 확률변수 $X$와 $Y$의 결합확률질량함수(joint probability mass function)가 다음과 같다.
$$\begin{array}{c|cccc} X\backslash Y & 1 & 2 & 3 & 4\\ \hline 0 & p & \frac1{24} & \frac1{12} & \frac18\\ 1 & 0 & \frac1{12} & \frac18 & \frac1{24}\\ 2 & \frac1{12} & \frac18 & \frac1{12} & q\end{array}$$
$X$의 기댓값이 $E(X)=\dfrac{11}{12}$일 때, $p\times\dfrac1q$의 값과 조건부확률 $P(X+Y\le4\mid Y-X=2)$의 값을 순서대로 쓰시오. [2점]`,
  idea: R`모르는 수가 $p,q$ 두 개 → 식 두 개: **표 전체 합 = 1**, **$E(X)=\frac{11}{12}$**. 분모를 24로 통일하면 계산이 쉬워요. 조건부확률은 "$Y-X=2$인 칸"만 골라서 그 안의 비율을 재요.`,
  flow:[
    {k:'calc', t:'분모 24로 통일, 행별 합', d:'X=0: p+6/24, X=1: 6/24, X=2: 7/24+q'},
    {k:'thm',  t:'전체 합 = 1', d:'p + q = 5/24'},
    {k:'thm',  t:'E(X) = 11/12', d:'6/24 + 2(7/24+q) = 22/24 → q = 1/24, p = 4/24'},
    {k:'calc', t:'Y−X=2인 칸: (0,2),(1,3),(2,4)', d:'1/24, 3/24, 1/24'},
    {k:'goal', t:'p/q = 4, 조건부확률 = 4/5', d:''}
  ],
  concepts:[C.jpmf, C.discrete, C.condp],
  methods:[
    {name:'분모 24로 통일', steps:[
      {t:'표를 24분의 몇으로',
       b:R`모든 칸을 분모 24로 통일하면
$$\begin{array}{c|cccc|c} X\backslash Y&1&2&3&4&\text{행 합}\\ \hline 0&24p&1&2&3&24p+6\\ 1&0&2&3&1&6\\ 2&2&3&2&24q&24q+7\end{array}\quad(\times\tfrac1{24})$$이다.`},
      {t:'두 식 세우기',
       b:R`확률의 전체 합이 1이므로 $\frac{24p+6+6+24q+7}{24}=1$이고 $p+q=\frac5{24}$이다. 또
$$E(X)=0\cdot P(X=0)+1\cdot\frac6{24}+2\cdot\frac{24q+7}{24}=\frac{11}{12}=\frac{22}{24}$$에서 $6+48q+14=22$이므로 $q=\frac1{24}$이고, $p=\frac4{24}=\frac16$이다.`},
      {t:R`$p\times\frac1q$`,
       b:R`따라서
$$p\times\frac1q=\frac16\times24=4$$이다.`},
      {t:'조건부확률',
       b:R`$Y-X=2$인 칸은 $(0,2)$, $(1,3)$, $(2,4)$이고 확률은 각각 $\frac1{24}$, $\frac3{24}$, $q=\frac1{24}$이므로 합은 $\frac5{24}$이다. 그중 $X+Y\le4$인 것은 $(0,2)$와 $(1,3)$이고 확률의 합은 $\frac4{24}$이다. 따라서 조건부확률의 정의에 의하여
$$P(X+Y\le4\mid Y-X=2)=\frac{4/24}{5/24}=\frac45$$이다.`,
       why:R`조건이 주어지면 표 전체가 아니라 **조건에 맞는 칸들만의 세계**에서 비율을 재면 돼요. 분모 24는 약분되어 사라져요.`}
    ]}
  ],
  answer:R`$4,\ \dfrac45$`,
  check:[
    R`$q=\frac1{24}$를 넣고 표 전체 합이 1인지 다시 확인.`,
    R`$E(X)$ 계산에서 $X=0$ 행은 0이 곱해져 사라짐(그래서 $p$가 안 나옴).`,
    R`"순서대로": $p\times\frac1q$ 먼저.`
  ],
  traps:[
    R`$E(X)$를 열($Y$) 방향으로 더하는 실수. $X$는 행이에요.`,
    R`조건부확률에서 분모를 전체(1)로 두면 틀려요.`,
    R`$(2,4)$ 칸이 $q$라는 걸 놓치기 쉬워요.`
  ]
},

// ═══════════════════════════════════════
'2025b6': {
  kind:'서술형',
  title:R`결합밀도 $\frac1{\sqrt{2\pi}}e^{-\frac12(x+y^2)}$의 독립성 판정과 $P(X\le2\mid Y\le2)$`,
  problem:R`두 확률변수 $X$와 $Y$의 결합확률밀도함수(joint probability density function)가
$$f(x,y)=\begin{cases}\dfrac{1}{\sqrt{2\pi}}e^{-\frac12(x+y^2)}, & x>0,\ y>0\\[4pt] 0, & \text{그 외의 경우}\end{cases}$$일 때, 확률변수 $X$와 $Y$가 서로 독립인지를 판별하고 그 이유를 쓰시오.
또한 조건부확률 $P(X\le2\mid Y\le2)$의 값을 풀이 과정과 함께 쓰시오. [4점]
※ 다음은 필요하면 사용할 수 있다.
$$\frac1{\sqrt{2\pi}}\int_{-\infty}^{\infty}e^{-\frac{t^2}{2}}dt=1$$`,
  idea: R`지수법칙으로 $e^{-\frac12(x+y^2)}=e^{-x/2}\cdot e^{-y^2/2}$ → **$x$ 부분 × $y$ 부분**으로 쪼개지고, 범위도 $x>0$, $y>0$이 따로따로 → 독립. 독립이면 "$Y\le2$라는 조건"은 $X$에 아무 영향이 없으니 $P(X\le2\mid Y\le2)=P(X\le2)=1-e^{-1}$.`,
  flow:[
    {k:'calc', t:'지수 쪼개기', d:'f = [½e^(−x/2)] · [2·(1/√2π)e^(−y²/2)]'},
    {k:'thm',  t:'곱 + 직사각형 지지집합 → 독립', d:'f_X = ½e^(−x/2), f_Y = √(2/π)e^(−y²/2)'},
    {k:'thm',  t:'독립이면 조건은 무관', d:'P(X≤2 | Y≤2) = P(X≤2)'},
    {k:'calc', t:'지수분포 누적', d:'1 − e^(−2/2) = 1 − e^(−1)'},
    {k:'goal', t:'독립, 1 − 1/e', d:''}
  ],
  concepts:[C.jpdf, C.factor, C.expo, C.halfnorm, C.condp, C.indepdef],
  methods:[
    {name:'주변밀도 구하고 곱 확인', steps:[
      {t:'$X$의 주변밀도',
       b:R`$x>0$에서 $X$의 주변밀도는
$$f_X(x)=\int_0^\infty\frac1{\sqrt{2\pi}}e^{-\frac x2}e^{-\frac{y^2}2}dy=e^{-\frac x2}\cdot\frac1{\sqrt{2\pi}}\int_0^\infty e^{-\frac{y^2}2}dy=e^{-\frac x2}\cdot\frac12$$이다. 여기서 $\frac1{\sqrt{2\pi}}\int_0^\infty e^{-y^2/2}dy=\frac12$은 표준정규밀도의 대칭성에 의하여 주어진 적분값의 절반이다.`},
      {t:'$Y$의 주변밀도',
       b:R`$y>0$에서 $Y$의 주변밀도는
$$f_Y(y)=\frac1{\sqrt{2\pi}}e^{-\frac{y^2}2}\int_0^\infty e^{-\frac x2}dx=\frac1{\sqrt{2\pi}}e^{-\frac{y^2}2}\cdot2=\sqrt{\frac2\pi}\,e^{-\frac{y^2}2}$$이다.`},
      {t:'독립 판정',
       b:R`$x>0,y>0$에서
$$f_X(x)f_Y(y)=\frac12e^{-\frac x2}\cdot\frac2{\sqrt{2\pi}}e^{-\frac{y^2}2}=\frac1{\sqrt{2\pi}}e^{-\frac12(x+y^2)}=f(x,y)$$이고, 그 외의 영역에서는 양쪽 모두 0이다. 따라서 모든 $(x,y)$에서 $f=f_Xf_Y$이므로 $X$와 $Y$는 **독립**이다.`,
       why:R`"모든 점에서" 같아야 해요. 범위가 $x>0,\ y>0$처럼 서로 얽혀 있지 않은(직사각형) 덕분에 영역 밖에서도 성립해요. 만약 범위가 $0<x<y$였다면 독립이 아니에요.`},
      {t:'조건부확률',
       b:R`독립이므로
$$P(X\le2\mid Y\le2)=\frac{P(X\le2,\ Y\le2)}{P(Y\le2)}=\frac{P(X\le2)P(Y\le2)}{P(Y\le2)}=P(X\le2)$$이다. $X$는 평균 2인 지수분포를 따르므로
$$P(X\le2)=\int_0^2\tfrac12e^{-x/2}dx=1-e^{-1}$$이다.`}
    ]},
    {name:'바로 적분', steps:[
      {t:'분자·분모 직접 계산',
       b:R`분자와 분모를 직접 적분하면
$$\frac{\int_0^2\!\int_0^2 f\,dx\,dy}{\int_0^2\!\int_0^\infty f\,dx\,dy}=\frac{(1-e^{-1})\cdot\Phi_+}{1\cdot\Phi_+}=1-e^{-1}$$이다. 여기서 $\Phi_+=\int_0^2\sqrt{\frac2\pi}e^{-y^2/2}dy$는 계산하지 않아도 약분된다.`,
       why:R`독립을 모를 때도 이렇게 직접 쓰면 $y$ 부분이 분자·분모에서 똑같이 나와서 지워져요. 독립의 의미를 계산으로 확인하는 셈이에요.`}
    ]}
  ],
  answer:R`독립($f(x,y)=f_X(x)f_Y(y)$), $\ P(X\le2\mid Y\le2)=1-e^{-1}$`,
  half:[
    R`**독립**: 주변밀도 두 개 구하고 곱이 $f$와 같음을 보이기(또는 인수분해 + 직사각형 범위). 이유까지 써야 점수.`,
    R`**조건부확률**: 독립 → $P(X\le2)=1-e^{-1}$.`
  ],
  traps:[
    R`$f_Y$의 계수를 $\frac1{\sqrt{2\pi}}$로 두면 적분이 $\frac12$이 되어 밀도가 아니에요. $y>0$만이라 2배($\sqrt{2/\pi}$).`,
    R`"$e^{-\frac12(x+y^2)}$가 곱으로 쪼개진다"만 쓰고 범위 조건을 언급하지 않으면 근거가 부족할 수 있어요.`,
    R`$P(X\le2)$를 $1-e^{-2}$로 계산하는 실수. 평균이 2라서 $e^{-2/2}$.`
  ]
},

// ═══════════════════════════════════════
'2018a7': {
  kind:'기입형',
  title:R`결합확률분포 표에서 조건부기댓값 $E[X\mid Y=1]$`,
  problem:R`두 이산확률변수 $X$, $Y$의 결합확률분포가 다음과 같다.
$$\begin{array}{c|cccc} X\backslash Y & 0 & 1 & 2 & 3\\ \hline 0 & \frac1{15} & \frac2{15} & 0 & \frac15\\ 1 & 0 & \frac15 & \frac2{15} & \frac1{15}\\ 2 & \frac1{15} & \frac1{15} & \frac1{15} & 0\end{array}$$조건 $Y=1$이 주어졌을 때, 확률변수 $X$의 조건부기댓값(conditional expectation) $E[X\mid Y=1]$을 구하시오. [2점]`,
  idea: R`$Y=1$인 **세로 한 줄**만 보면 돼요. 분모 15로 통일하면 $2,3,1$ → 합 6. 그 줄 안에서의 비율 $\frac26,\frac36,\frac16$이 조건부확률이고, 평균은 $\frac{0\cdot2+1\cdot3+2\cdot1}6=\frac56$.`,
  flow:[
    {k:'calc', t:'Y=1 열: 2/15, 3/15, 1/15', d:'P(Y=1) = 6/15'},
    {k:'thm',  t:'조건부확률 = 열 안의 비율', d:'2/6, 3/6, 1/6'},
    {k:'goal', t:'E[X|Y=1] = (0·2+1·3+2·1)/6 = 5/6', d:''}
  ],
  concepts:[C.jpmf, C.condp, C.condE],
  methods:[
    {name:'열 하나만 보기', steps:[
      {t:'$Y=1$ 열',
       b:R`$Y=1$인 열을 보면 $P(X=0,Y=1)=\frac2{15}$, $P(X=1,Y=1)=\frac15=\frac3{15}$, $P(X=2,Y=1)=\frac1{15}$이므로 $P(Y=1)=\frac6{15}$이다.`},
      {t:'조건부확률과 평균',
       b:R`따라서 조건부확률은
$$P(X=x\mid Y=1)=\frac{2}{6},\ \frac36,\ \frac16\quad(x=0,1,2)$$이고, 조건부기댓값은
$$E[X\mid Y=1]=0\cdot\frac26+1\cdot\frac36+2\cdot\frac16=\frac56$$이다.`,
       why:R`분모 15가 약분되어 사라지므로, 처음부터 분자 $2,3,1$만 가지고 가중평균을 내면 빨라요.`}
    ]}
  ],
  answer:R`$\dfrac56$`,
  check:[R`$\frac15=\frac3{15}$으로 바꿨는지 확인.`, R`열($Y=1$)을 골랐는지, 행을 고르지 않았는지 확인.`],
  traps:[R`$E[X]$(전체 평균)를 구하는 실수. 조건이 있으면 그 열만 써요.`, R`분모를 1(전체)로 두면 $\frac5{15}=\frac13$이 나와 틀려요.`]
},

// ═══════════════════════════════════════
'2016a7': {
  kind:'기입형',
  title:R`A는 $n$번, B는 $2n$번 동전 던지기: 앞면 합이 2일 때 A가 1일 확률이 $\frac6{13}$인 $n$`,
  problem:R`앞면이 나올 확률이 $p\ (0<p<1)$인 동전을 학생 A가 $n$번 던지고, 학생 B가 $2n$번 던진다. 학생 A가 던져서 앞면이 나온 횟수와 학생 B가 던져서 앞면이 나온 횟수의 합이 $2$일 때, 학생 A가 던져서 앞면이 나온 횟수가 $1$일 확률이 $\dfrac{6}{13}$이다. $n$의 값을 구하시오. [2점]`,
  idea: R`$p$가 모르는 값이지만 **분자와 분모에서 $p^2q^{3n-2}$가 똑같이 나와 지워져요.** 결국 "앞면 2개가 $3n$번 중 어디에 있나"를 세는 문제: A에 1개·B에 1개인 경우 $n\times2n$ ÷ 전체 $\binom{3n}2$.`,
  flow:[
    {k:'thm',  t:'A ~ B(n,p), B ~ B(2n,p), 합 ~ B(3n,p)', d:''},
    {k:'calc', t:'P(A=1, B=1) = n·2n·p²q^(3n−2)', d:'P(합=2) = C(3n,2)·p²q^(3n−2)'},
    {k:'calc', t:'비율 = 2n² / C(3n,2) = 4n / (3(3n−1))', d:'p가 사라짐'},
    {k:'goal', t:'4n/(3(3n−1)) = 6/13 → n = 9', d:''}
  ],
  concepts:[C.binom, C.condp],
  methods:[
    {name:'이항분포 식', steps:[
      {t:'분자',
       b:R`$q=1-p$라 하자. A가 1번, B가 1번 앞면이 나올 확률은 A와 B의 시행이 독립이므로
$$P(A=1,B=1)=\binom n1pq^{n-1}\cdot\binom{2n}1pq^{2n-1}=2n^2p^2q^{3n-2}$$이다.`},
      {t:'분모',
       b:R`A와 B의 앞면 횟수의 합은 독립인 $3n$번의 시행에서 앞면의 횟수이므로 $B(3n,p)$를 따르고
$$P(\text{합}=2)=\binom{3n}2p^2q^{3n-2}=\frac{3n(3n-1)}2p^2q^{3n-2}$$이다.`},
      {t:'방정식',
       b:R`조건부확률의 정의에 의하여
$$\frac{2n^2}{\frac{3n(3n-1)}2}=\frac{4n}{3(3n-1)}=\frac6{13}$$이므로 $52n=18(3n-1)=54n-18$이고, $n=9$이다.`}
    ]},
    {name:'자리 세기', steps:[
      {t:'$3n$개의 던지기 중 앞면 2개의 자리',
       b:R`합이 2라는 조건 아래에서 앞면 2개가 $3n$번 중 어느 두 자리에 있는지는 각각 확률이 $p^2q^{3n-2}$로 **모두 같다**. A에 1개(자리 $n$가지), B에 1개(자리 $2n$가지)인 경우이므로 $\dfrac{n\cdot2n}{\binom{3n}2}=\dfrac6{13}$이고, $n=9$이다.`,
       why:R`확률 문제를 "경우의 수 비율"로 바꾸는 시각이에요. 기입형에서 가장 빨라요.`}
    ]}
  ],
  answer:'$9$',
  check:[R`$n=9$ 대입: $\frac{4\cdot9}{3\cdot26}=\frac{36}{78}=\frac6{13}$ ✓`],
  traps:[R`B의 경우의 수를 $n$으로 쓰는 실수. B는 $2n$번 던져요.`, R`$\binom{3n}2$를 $(3n)^2$으로 쓰지 않기.`]
},

// ═══════════════════════════════════════
'2014a5': {
  kind:'서술형',
  title:R`[서술형 5번] 결합밀도에서 $f_Y(y)$, $f_{X|Y}(x\mid2)$, $E[X\mid Y=2]$`,
  problem:R`(2014학년도 전공A 서술형 5번) 두 연속확률변수 $X$와 $Y$의 결합확률밀도함수(joint probability density function) $f(x,y)$를
$$f(x,y)=\begin{cases}\dfrac15xy(1-x+y), & 0<x<1,\ 1<y<3\\ 0, & \text{그 외의 경우}\end{cases}$$라 하자. $Y$의 주변확률밀도함수(marginal probability density function) $f_Y(y)$를 구하고, 이를 이용하여 $Y=2$가 주어졌다는 가정 하에 $X$의 조건부확률밀도함수(conditional probability density function) $f_{X|Y}(x\mid2)$와 $X$의 조건부기댓값(conditional expectation) $E[X\mid Y=2]$를 구하시오. [3점]`,
  idea: R`세 단계가 순서대로 이어져요: ① $x$로 적분해서 $f_Y$ ② $y=2$를 넣고 $f_Y(2)$로 나눠 조건부밀도 ③ $x$를 곱해 적분. 각 단계에서 **적분이 1인지** 검산하면 실수를 잡을 수 있어요.`,
  flow:[
    {k:'calc', t:'f_Y(y) = ∫₀¹ f dx', d:'= y(3y+1)/30, 1<y<3'},
    {k:'thm',  t:'조건부밀도 = f(x,2)/f_Y(2)', d:'f_Y(2) = 7/15 → (6/7)x(3−x)'},
    {k:'calc', t:'E[X|Y=2] = ∫₀¹ x·(6/7)x(3−x) dx', d:'= (6/7)(1 − 1/4)'},
    {k:'goal', t:'9/14', d:''}
  ],
  concepts:[C.jpdf, C.condpdf, C.condE],
  methods:[
    {name:'정의대로 3단계', steps:[
      {t:'주변밀도 $f_Y$',
       b:R`$1<y<3$에서 $Y$의 주변확률밀도함수는
$$f_Y(y)=\int_0^1\frac15xy(1-x+y)dx=\frac y5\int_0^1\big((1+y)x-x^2\big)dx=\frac y5\left(\frac{1+y}2-\frac13\right)=\frac{y(3y+1)}{30}$$이고, 그 외에서는 0이다. (검산: $\int_1^3\frac{3y^2+y}{30}dy=\frac{1}{30}\Big[y^3+\frac{y^2}2\Big]_1^3=\frac{30}{30}=1$이다.)`},
      {t:'조건부밀도',
       b:R`$f_Y(2)=\frac{2\cdot7}{30}=\frac7{15}$이고 $f(x,2)=\frac25x(3-x)$이므로, 조건부확률밀도함수의 정의에 의하여 $0<x<1$에서
$$f_{X|Y}(x\mid2)=\frac{\frac25x(3-x)}{\frac7{15}}=\frac67x(3-x)=\frac{18x-6x^2}7$$이고, 그 외에서는 0이다. (검산: $\frac67\left(\frac32-\frac13\right)=1$이다.)`,
       why:R`$y=2$로 결합밀도를 "자른" 단면은 넓이가 1이 아니라 $f_Y(2)$예요. 그래서 나눠서 넓이를 1로 맞춰요.`},
      {t:'조건부기댓값',
       b:R`따라서
$$E[X\mid Y=2]=\int_0^1x\cdot\frac67x(3-x)dx=\frac67\int_0^1(3x^2-x^3)dx=\frac67\left(1-\frac14\right)=\frac9{14}$$이다.`}
    ]}
  ],
  answer:R`$f_Y(y)=\dfrac{y(3y+1)}{30}\ (1<y<3)$, $f_{X|Y}(x\mid2)=\dfrac67x(3-x)\ (0<x<1)$, $E[X\mid Y=2]=\dfrac9{14}$`,
  half:[
    R`**$f_Y(y)=\frac{y(3y+1)}{30}$ + 범위 $1<y<3$**: 첫 단계만 맞아도 부분점수.`,
    R`**$f(x,2)/f_Y(2)$ 공식 + $\frac67x(3-x)$**.`,
    R`**$\frac9{14}$**: 마지막 적분.`
  ],
  traps:[
    R`이 문제는 2014 전공A **서술형 5번**이에요(기입형 5번은 정수론). 번호가 따로 매겨져 있어요.`,
    R`$f_Y$를 $y$로 적분해서 구하는 실수. 다른 변수($x$)를 적분해서 없애요.`,
    R`범위(그 외 0)를 빠뜨리지 않기.`
  ]
},

// ═══════════════════════════════════════
'2023b8': {
  kind:'서술형',
  title:R`삼각형 위 균일 결합밀도, $Z=Y-X$의 누적분포 $G(z)$와 $P(g(Z)>\frac12)$`,
  problem:R`두 확률변수 $X$와 $Y$의 결합확률밀도함수(joint probability density function) $f(x,y)$를
$$f(x,y)=\begin{cases}2, & 0<x<2-y<1\\ 0, & \text{그 외의 경우}\end{cases}$$라 하고 확률변수 $Z$를 $Z=Y-X$라 하자. $Z$의 누적분포함수(cumulative distribution function) $G(z)$를 풀이 과정과 함께 쓰시오. 또한 $g(z)$를 $Z$의 확률밀도함수(probability density function)라 할 때, $\mathrm{P}\left(g(Z)>\dfrac12\right)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`조건 $0<x<2-y<1$을 풀면 꼭짓점 $(0,1),(1,1),(0,2)$인 **삼각형**(넓이 $\frac12$)이고 밀도 2는 상수 → 확률 = 2 × 넓이. 직선 $y-x=z$가 삼각형을 자르는 모양이 $z=1$을 기준으로 바뀌어서 두 경우로 나눠요. 마지막은 "$g(Z)>\frac12$"를 **$Z$의 범위**로 바꾸는 게 포인트.`,
  diagram:`<svg viewBox="0 0 300 220" width="300" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans KR, sans-serif" font-size="11">
<line x1="40" y1="190" x2="280" y2="190" stroke="#7a6e63"/><line x1="60" y1="210" x2="60" y2="10" stroke="#7a6e63"/>
<polygon points="60,130 180,130 60,30" fill="#b5730c" fill-opacity=".15" stroke="#b5730c" stroke-width="1.5"/>
<line x1="60" y1="80" x2="90" y2="55" stroke="#1a4a9f" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="94" y="52" fill="#1a4a9f">y−x = 1.5</text>
<line x1="120" y1="130" x2="150" y2="105" stroke="#1a6b40" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="154" y="104" fill="#1a6b40">y−x = 0.5</text>
<g fill="#5a5047"><text x="44" y="134">1</text><text x="44" y="34">2</text><text x="176" y="204">1</text><text x="272" y="204">x</text><text x="66" y="18">y</text></g>
<text x="78" y="112" fill="#b5730c">밀도 2</text>
<text x="150" y="160" fill="#7a6e63" font-size="10">두 점선 사이 = 1/2 &lt; Z &lt; 3/2</text>
</svg>`,
  flow:[
    {k:'calc', t:'영역 해석', d:'1<y<2, 0<x<2−y → 삼각형 (0,1),(1,1),(0,2), 넓이 1/2'},
    {k:'thm',  t:'균일밀도 → 확률 = 2 × 넓이', d:''},
    {k:'calc', t:'0<z≤1: Y−X≤z 부분은 작은 삼각형', d:'G = z²/2'},
    {k:'calc', t:'1<z<2: 여사건이 작은 삼각형', d:'G = 1 − (2−z)²/2'},
    {k:'calc', t:'g(z) = z (0<z≤1), 2−z (1<z<2)', d:'g > 1/2 ⟺ 1/2 < z < 3/2'},
    {k:'goal', t:'G(3/2) − G(1/2) = 7/8 − 1/8 = 3/4', d:''}
  ],
  concepts:[C.jpdf, C.region, C.cdfm],
  methods:[
    {name:'넓이로 누적분포', steps:[
      {t:'영역 그리기',
       b:R`$0<x<2-y<1$은 $1<y<2$이고 $0<x<2-y$인 것과 동치이다. 따라서 영역은 꼭짓점이 $(0,1),(1,1),(0,2)$인 직각삼각형이고 넓이는 $\frac12$이며, 밀도 2와 곱하면 1이 되어 확률밀도함수의 조건을 만족한다. $Z=Y-X$의 값은 세 꼭짓점에서 $1,0,2$이므로 $0<Z<2$이다.`},
      {t:R`$0<z\le1$`,
       b:R`$0<z\le1$이면 $y-x\le z$인 부분은 꼭짓점 $(1,1)$ 근처의 작은 삼각형으로, 꼭짓점은 $(1-z,1)$, $(1,1)$과 빗변 위의 점 $\left(1-\frac z2,1+\frac z2\right)$이다. 밑변이 $z$, 높이가 $\frac z2$이므로 넓이는 $\frac{z^2}4$이고, $G(z)=2\cdot\frac{z^2}4=\frac{z^2}2$이다.`,
       why:R`빗변은 $x+y=2$. 직선 $y-x=z$와 만나는 점은 두 식을 연립해 $x=1-\frac z2,\ y=1+\frac z2$.`},
      {t:R`$1<z<2$`,
       b:R`$1<z<2$이면 여사건 $y-x>z$는 꼭짓점 $(0,2)$ 근처의 작은 삼각형으로, 꼭짓점은 $(0,z)$, $(0,2)$, $\left(1-\frac z2,1+\frac z2\right)$이다. 세로 밑변이 $2-z$, 가로 높이가 $1-\frac z2=\frac{2-z}2$이므로 넓이는 $\frac{(2-z)^2}4$이고, $G(z)=1-\frac{(2-z)^2}2$이다.`},
      {t:'정리',
       b:R`따라서
$$G(z)=\begin{cases}0 & z\le0\\ \frac{z^2}2 & 0<z\le1\\ 1-\frac{(2-z)^2}2 & 1<z<2\\ 1 & z\ge2\end{cases}$$이다.`},
      {t:R`$P(g(Z)>\frac12)$`,
       b:R`$G$를 미분하면 $g(z)=z$ $(0<z\le1)$, $2-z$ $(1<z<2)$이고 그 외에서는 0이다. $g(z)>\frac12$인 것은 $\frac12<z<\frac32$인 것과 동치이므로
$$P\left(g(Z)>\tfrac12\right)=P\left(\tfrac12<Z<\tfrac32\right)=G\left(\tfrac32\right)-G\left(\tfrac12\right)=\tfrac78-\tfrac18=\tfrac34$$이다.`,
       why:R`$g(Z)$는 "확률변수 $Z$를 함수 $g$에 넣은 것"이에요. 그래서 $g$가 $\frac12$보다 큰 $z$ 구간을 먼저 찾고, $Z$가 그 구간에 있을 확률을 구해요.`}
    ]},
    {name:'치환 $s=x+(2-y)$로', steps:[
      {t:'좌표 바꾸기',
       b:R`$u=2-y$로 치환하면 영역은 $0<x<u<1$ (밀도 2)이고 $Z=2-(x+u)$이므로 $S=X+U$의 분포만 구하면 된다. $s<1$이면 $P(S\le s)=2\cdot\frac{s^2}4=\frac{s^2}2$이고, $s\ge1$이면 $P(S>s)=\frac{(2-s)^2}2$이다. 이를 $G(z)=P(S\ge2-z)$에 대입하면 같은 결과를 얻는다.`,
       why:R`영역을 "$0<x<u<1$"이라는 표준 삼각형으로 바꾸는 시각이에요. 계산은 같지만 그림이 단순해져요.`}
    ]}
  ],
  answer:R`$G(z)=0\ (z\le0),\ \frac{z^2}2\ (0<z\le1),\ 1-\frac{(2-z)^2}2\ (1<z<2),\ 1\ (z\ge2)$, $\ P\left(g(Z)>\frac12\right)=\frac34$`,
  half:[
    R`**영역 그림 + 두 경우의 넓이** → $G(z)$ 식. 범위 밖(0, 1)까지 쓰기.`,
    R`**$g$를 미분으로 구하고 $\frac12<z<\frac32$로 바꾸기** → $\frac34$.`
  ],
  traps:[R`밀도 2를 곱하는 걸 잊으면 $G$가 절반이 돼요.`, R`$P(g(Z)>\frac12)$를 $P(Z>\frac12)$로 착각하지 않기.`, R`$z=1$에서 두 식이 이어지는지($\frac12=\frac12$) 검산.`]
},

// ═══════════════════════════════════════
'2017a14': {
  kind:'서술형',
  title:R`$X,Y\sim U(0,2)$ 독립, $Z=X+Y$의 밀도 $f_Z(z)$와 $E[Z]$`,
  problem:R`두 연속확률변수 $X$, $Y$는 서로 독립이고 각각 구간 $(0,2)$에서 균등분포(uniform distribution)를 따른다. 확률변수 $Z=X+Y$의 확률밀도함수(probability density function) $f_Z(z)$와 평균 $E[Z]$를 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$(X,Y)$는 $2\times2$ 정사각형 위에서 균일(밀도 $\frac14$). $x+y\le z$인 부분의 넓이는 $z=2$를 기준으로 모양이 바뀌어요(삼각형 → 정사각형에서 삼각형 뺀 것). 미분하면 **삼각형 모양 밀도**. 평균은 그냥 $E[X]+E[Y]=2$.`,
  flow:[
    {k:'thm',  t:'독립 균등 → 정사각형 위 균일, 밀도 1/4', d:''},
    {k:'calc', t:'0<z≤2: 넓이 z²/2 → F = z²/8', d:'f = z/4'},
    {k:'calc', t:'2<z<4: 넓이 4 − (4−z)²/2 → F = 1 − (4−z)²/8', d:'f = (4−z)/4'},
    {k:'thm',  t:'평균의 선형성', d:'E[Z] = 1 + 1 = 2'},
    {k:'goal', t:'삼각형 밀도, E[Z] = 2', d:''}
  ],
  concepts:[C.unif, C.conv, C.region, C.cdfm],
  methods:[
    {name:'합성곱', steps:[
      {t:'식 세우기',
       b:R`$X$, $Y$의 밀도는 $(0,2)$에서 $\frac12$이고 둘은 독립이므로 합성곱 공식에 의하여 $f_Z(z)=\int f_X(x)f_Y(z-x)dx=\frac14\times L(z)$이다. 여기서 $L(z)$는 $0<x<2$와 $0<z-x<2$를 동시에 만족하는 $x$ 구간의 길이이다.`},
      {t:'경우 나누기',
       b:R`$0<z\le2$이면 조건은 $0<x<z$이므로 길이는 $z$이고 $f_Z(z)=\frac z4$이다. $2<z<4$이면 조건은 $z-2<x<2$이므로 길이는 $4-z$이고 $f_Z(z)=\frac{4-z}4$이다. 그 외에서는 $f_Z(z)=0$이다.`,
       why:R`$x$는 $(0,2)$ 안, $z-x$도 $(0,2)$ 안 ⟺ $z-2<x<z$. 두 구간 $(0,2)$와 $(z-2,z)$의 겹치는 길이를 재는 거예요.`},
      {t:'평균',
       b:R`기댓값의 선형성에 의하여 $E[Z]=E[X]+E[Y]=1+1=2$이다. (또는 $f_Z$가 $z=2$를 기준으로 좌우 대칭이므로 평균이 2이다.)`}
    ]},
    {name:'넓이(누적분포)로', steps:[
      {t:R`$F_Z(z)=\frac14\times$넓이`,
       b:R`결합밀도가 $\frac14$이므로 $F_Z(z)$는 $\frac14\times(\text{넓이})$이다. $0<z\le2$이면 직각삼각형의 넓이 $\frac{z^2}2$에서 $F=\frac{z^2}8$이고 $f=\frac z4$이다. $2<z<4$이면 전체 넓이 4에서 귀퉁이 삼각형 $\frac{(4-z)^2}2$를 빼서 $F=1-\frac{(4-z)^2}8$이고 $f=\frac{4-z}4$이다.`}
    ]}
  ],
  answer:R`$f_Z(z)=\frac z4\ (0<z\le2),\ \frac{4-z}4\ (2<z<4)$, 그 외 $0$; $\ E[Z]=2$`,
  half:[R`**두 구간의 식 + 그 외 0**: 경우 나누기가 핵심.`, R`**$E[Z]=2$**: 선형성 한 줄.`],
  traps:[R`밀도 $\frac14$를 빼먹고 $f_Z=z$로 쓰면 적분이 1이 아니에요.`, R`$E[Z]$를 적분으로 계산하다 실수하기보다 $E[X]+E[Y]$로.`]
},

// ═══════════════════════════════════════
'2019a7': {
  kind:'기입형',
  title:R`직렬 시스템(지수분포 두 부품)의 수명 $Z$: $P(Z>10)$`,
  problem:R`두 개의 부품 ㉮와 ㉯로 구성된 시스템이 있다. 이 시스템의 수명은 작동을 시작한 후 두 부품 중 하나가 고장 날 때까지 걸리는 시간이다. 부품 ㉮가 고장 날 때까지 걸린 시간 $X$와 부품 ㉯가 고장 날 때까지 걸린 시간 $Y$는 서로 독립이고, 두 확률변수 $X$, $Y$의 확률밀도함수는 각각
$$f_X(x)=\frac15e^{-\frac x5}\ (x>0),\qquad f_Y(y)=\frac1{10}e^{-\frac y{10}}\ (y>0)$$이다. 이 시스템의 수명 $Z$에 대하여 확률 $P(Z>10)$을 구하시오. [2점]`,
  idea: R`"둘 중 하나가 고장 나면 끝" → $Z=\min\{X,Y\}$. $Z>10$ ⟺ **둘 다** 10보다 오래 버팀 → $e^{-10/5}\cdot e^{-10/10}=e^{-3}$.`,
  flow:[
    {k:'thm',  t:'Z = min{X, Y}', d:'하나라도 고장 나면 시스템 정지'},
    {k:'thm',  t:'min > t ⟺ 둘 다 > t (독립 → 곱)', d:''},
    {k:'calc', t:'P(X>10) = e^(−2), P(Y>10) = e^(−1)', d:''},
    {k:'goal', t:'e^(−3)', d:''}
  ],
  concepts:[C.expo, C.survival, C.minsurv],
  methods:[
    {name:'생존확률의 곱', steps:[
      {t:'정리',
       b:R`시스템은 두 부품 중 하나가 고장 나면 멈추므로 $Z=\min\{X,Y\}$이다. $Z>10$인 것은 $X>10$이고 $Y>10$인 것과 동치이고, $X$와 $Y$가 독립이므로 $P(Z>10)=P(X>10)P(Y>10)$이다.`},
      {t:'계산',
       b:R`$P(X>10)=e^{-10/5}=e^{-2}$, $P(Y>10)=e^{-10/10}=e^{-1}$이므로 $P(Z>10)=e^{-3}$이다.`,
       why:R`참고: $Z$ 자체도 지수분포이고 "고장률"이 더해져요: $\frac15+\frac1{10}=\frac3{10}$ → $P(Z>t)=e^{-3t/10}$, $t=10$이면 $e^{-3}$.`}
    ]}
  ],
  answer:R`$e^{-3}$`,
  check:[R`$P(X>10)$을 $1-e^{-2}$로 쓰지 않았는지(그건 $P(X\le10)$).`],
  traps:[R`시스템 수명을 $X+Y$나 $\max$로 착각하지 않기. "하나라도 고장" = 최솟값.`]
},

// ═══════════════════════════════════════
'2017a7': {
  kind:'기입형',
  title:R`$f_X=\frac29(x-1)$ on $(1,4)$, 두 독립 표본의 최솟값 $Y$: $P(Y<\frac52)$`,
  problem:R`연속확률변수 $X$의 확률밀도함수(probability density function) $f_X(x)$는
$$f_X(x)=\frac29x-\frac29\quad(1<x<4)$$이다. $X$와 같은 분포를 따르고 서로 독립인 2개의 연속확률변수 $X_1$, $X_2$에 대하여 $Y=\min\{X_1,X_2\}$일 때, 확률 $P\left(Y<\dfrac52\right)$를 구하시오. (단, $\min\{a,b\}$는 $a$와 $b$ 중 크지 않은 수이다.) [2점]`,
  idea: R`최솟값은 여사건으로: $P(Y<\frac52)=1-P(\text{둘 다}\ge\frac52)$. $P(X\le\frac52)$는 삼각형 넓이 $\frac{(x-1)^2}9$에서 $\frac14$ → $P(X>\frac52)=\frac34$ → $1-\left(\frac34\right)^2=\frac7{16}$.`,
  flow:[
    {k:'calc', t:'F(x) = (x−1)²/9', d:'F(5/2) = (3/2)²/9 = 1/4'},
    {k:'thm',  t:'min < t ⟺ "둘 다 ≥ t"의 여사건', d:''},
    {k:'goal', t:'1 − (3/4)² = 7/16', d:''}
  ],
  concepts:[C.survival, C.minsurv],
  methods:[
    {name:'여사건', steps:[
      {t:'누적분포',
       b:R`$1<x<4$에서 누적분포함수는 $F(x)=\int_1^x\frac29(t-1)dt=\frac{(x-1)^2}9$이므로 $F\left(\frac52\right)=\frac{(3/2)^2}9=\frac14$이다.`,
       why:R`밀도가 일차함수라 그래프 아래는 삼각형이에요. 밑변 $x-1$, 높이 $\frac29(x-1)$ → 넓이 $\frac{(x-1)^2}9$.`},
      {t:'최솟값',
       b:R`$Y\ge\frac52$인 것은 $X_1\ge\frac52$이고 $X_2\ge\frac52$인 것과 동치이므로, 여사건과 독립성을 이용하면
$$P\left(Y<\tfrac52\right)=1-P\left(X_1\ge\tfrac52\right)P\left(X_2\ge\tfrac52\right)=1-\left(\tfrac34\right)^2=\tfrac7{16}$$이다.`}
    ]}
  ],
  answer:R`$\dfrac7{16}$`,
  check:[R`$F(4)=1$인지로 밀도 확인: $\frac{9}{9}=1$ ✓`],
  traps:[R`$P(Y<\frac52)=P(X<\frac52)^2=\frac1{16}$로 쓰면 틀려요. 그건 최댓값의 경우예요.`]
},

// ═══════════════════════════════════════
'2024a11': {
  kind:'서술형',
  title:R`확률적분변환: $F(X)$의 밀도와 $P(-2<\ln F(X)<1)$`,
  problem:R`연속확률변수 $X$의 누적분포함수(cumulative distribution function) $F(x)$가 연속인 순증가함수(strictly increasing function)라 하자. 확률변수 $F(X)$의 확률밀도함수(probability density function)를 풀이 과정과 함께 쓰시오. 또한, $P(-2<\ln F(X)<1)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$U=F(X)$라 두면 $P(U\le u)=P(X\le F^{-1}(u))=F(F^{-1}(u))=u$ → **$U(0,1)$ 균등분포**, 밀도 1. 그러면 $-2<\ln U<1$ ⟺ $e^{-2}<U<e$인데 $U<1$이라 위쪽은 자동 → $1-e^{-2}$.`,
  flow:[
    {k:'thm',  t:'F 순증가·연속 → 역함수 F⁻¹', d:'U ≤ u ⟺ X ≤ F⁻¹(u)'},
    {k:'calc', t:'P(U ≤ u) = u (0<u<1)', d:'→ U ~ U(0,1), 밀도 1'},
    {k:'calc', t:'−2 < ln U < 1 ⟺ e⁻² < U < e', d:'U < 1이라 e는 의미 없음'},
    {k:'goal', t:'1 − e⁻²', d:''}
  ],
  concepts:[C.pit, C.monotr, C.unif],
  methods:[
    {name:'누적분포법', steps:[
      {t:R`$U=F(X)$의 누적분포`,
       b:R`$U=F(X)$라 하자. $F$가 연속인 순증가함수이므로 역함수가 존재하고, $0<u<1$에서
$$P(U\le u)=P(F(X)\le u)=P(X\le F^{-1}(u))=F(F^{-1}(u))=u$$이다. 또 $u\le0$이면 $P(U\le u)=0$이고, $u\ge1$이면 1이다.`},
      {t:'밀도',
       b:R`이를 미분하면 $f_U(u)=1$ ($0<u<1$)이고 그 외에서는 0이다. 즉 $F(X)$는 균등분포 $U(0,1)$을 따른다.`},
      {t:'확률',
       b:R`$\ln$은 증가함수이고 $0<U<1$이므로
$$P(-2<\ln U<1)=P(e^{-2}<U<e)=P(e^{-2}<U<1)=1-e^{-2}$$이다.`,
       why:R`$\ln$은 증가함수라 부등호 방향이 그대로예요. $U$는 항상 1보다 작으니 $U<e$는 언제나 참이에요.`}
    ]}
  ],
  answer:R`$f_{F(X)}(u)=1\ (0<u<1)$, 그 외 $0$; $\ P(-2<\ln F(X)<1)=1-e^{-2}$`,
  half:[R`**$P(F(X)\le u)=u$** 전개(역함수 사용 근거 포함).`, R`**$e^{-2}<U<1$로 바꾸기 → $1-e^{-2}$**.`],
  traps:[R`$P(e^{-2}<U<e)=e-e^{-2}$로 쓰면 1보다 커져요. $U$의 범위가 $(0,1)$이에요.`, R`"순증가·연속"을 역함수 존재 근거로 꼭 언급.`]
},

// ═══════════════════════════════════════
'2020b7': {
  kind:'서술형',
  title:R`$X\sim U(0,3)$, $Y=2\ln\frac3{3-X}$의 누적분포·밀도와 $P(|Y-2|>2)$`,
  problem:R`확률변수 $X$가 구간 $(0,3)$에서 균등분포(uniform distribution)를 따른다. 확률변수 $Y$를 $Y=2\ln\left(\dfrac{3}{3-X}\right)$이라 할 때, $Y$의 누적분포함수(cumulative distribution function) $F_Y(y)=P(Y\le y)$를 풀이 과정과 함께 쓰시오. 또한 $Y$의 확률밀도함수와 $P(|Y-2|>2)$의 값을 각각 구하시오. [4점]`,
  idea: R`$Y\le y$를 $X$에 대한 부등식으로 풀면 $X\le3-3e^{-y/2}$ → $F_Y(y)=1-e^{-y/2}$: **평균 2인 지수분포**. $|Y-2|>2$ ⟺ $Y>4$ 또는 $Y<0$, $Y>0$이라 $P(Y>4)=e^{-2}$.`,
  flow:[
    {k:'calc', t:'Y의 범위: 3/(3−X) ∈ (1, ∞) → Y > 0', d:''},
    {k:'thm',  t:'증가함수 변환 → 부등식 풀기', d:'Y ≤ y ⟺ X ≤ 3 − 3e^(−y/2)'},
    {k:'calc', t:'F_Y(y) = 1 − e^(−y/2) (y>0)', d:'f_Y = ½e^(−y/2): 평균 2 지수분포'},
    {k:'calc', t:'|Y−2| > 2 ⟺ Y > 4 (Y>0)', d:''},
    {k:'goal', t:'e⁻²', d:''}
  ],
  concepts:[C.unif, C.monotr, C.expo, C.survival],
  methods:[
    {name:'부등식 풀기', steps:[
      {t:'범위',
       b:R`$0<X<3$이면 $0<3-X<3$이므로 $\frac3{3-X}>1$이고, 따라서 $Y>0$이다. 그러므로 $y\le0$이면 $F_Y(y)=0$이다.`},
      {t:R`$y>0$에서 $F_Y$`,
       b:R`$y>0$이면 $\ln$과 지수함수가 증가함수이므로
$$Y\le y\iff\ln\frac3{3-X}\le\frac y2\iff\frac3{3-X}\le e^{y/2}\iff3-X\ge3e^{-y/2}\iff X\le3-3e^{-y/2}$$이다. $X\sim U(0,3)$이므로
$$F_Y(y)=\frac{3-3e^{-y/2}}3=1-e^{-y/2}$$이다.`,
       why:R`$\ln$, 지수함수는 증가함수라 부등호 방향이 그대로. $\frac3{3-X}$는 $X$가 커질수록 커지는 함수예요.`},
      {t:'밀도와 확률',
       b:R`이를 미분하면 $f_Y(y)=\frac12e^{-y/2}$ ($y>0$)이므로 $Y$는 평균 2인 지수분포를 따른다. $|Y-2|>2$인 것은 $Y>4$ 또는 $Y<0$인 것과 동치이고 $P(Y<0)=0$이므로, 구하는 확률은 $P(Y>4)=e^{-4/2}=e^{-2}$이다.`}
    ]}
  ],
  answer:R`$F_Y(y)=1-e^{-y/2}\ (y>0)$, $0\ (y\le0)$; $f_Y(y)=\frac12e^{-y/2}\ (y>0)$; $P(|Y-2|>2)=e^{-2}$`,
  half:[R`**$Y\le y\iff X\le3-3e^{-y/2}$** 변형과 $F_Y$ 식(범위 포함).`, R`**밀도 미분 + $P(Y>4)=e^{-2}$**.`],
  traps:[R`$|Y-2|>2$에서 $Y<0$ 쪽을 계산하려다 헷갈리지 않기. $Y>0$이라 확률 0.`, R`$y\le0$ 범위를 빠뜨리지 않기.`]
},

// ═══════════════════════════════════════
'2015a6': {
  kind:'기입형',
  title:R`$f_X=2x$, $Y\sim U(0,1)$ 독립, $M=\left[\frac XY\right]$: $P(M=2)$`,
  problem:R`두 연속확률변수 $X$와 $Y$는 독립이고, $X$와 $Y$의 확률밀도함수(probability density function)를 각각 $f_X(x)=2x\ (0<x<1)$, $f_Y(y)=1\ (0<y<1)$이라고 하자. $M=\left[\dfrac XY\right]$라 할 때, 확률 $P(M=2)$를 구하시오. (단, $[a]$는 $a$보다 크지 않은 최대정수이다.) [2점]`,
  idea: R`$[X/Y]=2$ ⟺ $2\le\frac XY<3$ ⟺ $\frac X3<Y\le\frac X2$. $X=x$로 고정하면 $Y$가 그 구간에 있을 확률은 길이 $\frac x2-\frac x3=\frac x6$. 이걸 $2x$로 가중평균: $\int_0^12x\cdot\frac x6dx=\frac19$.`,
  flow:[
    {k:'thm',  t:'[a] = 2 ⟺ 2 ≤ a < 3', d:'→ X/3 < Y ≤ X/2'},
    {k:'calc', t:'X=x 고정: P = x/2 − x/3 = x/6', d:'Y ~ U(0,1)'},
    {k:'calc', t:'∫₀¹ 2x · x/6 dx = 1/9', d:''},
    {k:'goal', t:'1/9', d:''}
  ],
  concepts:[C.floor, C.jpdf, C.unif],
  methods:[
    {name:'조건부로 적분', steps:[
      {t:'사건 바꾸기', b:R`$M=2$인 것은 $2\le\frac XY<3$인 것과 동치이고, $Y>0$이므로 이는 $\frac X3<Y\le\frac X2$와 같다.`},
      {t:'적분',
       b:R`$X$와 $Y$가 독립이므로 결합밀도는 $2x\cdot1$이다. 따라서
$$P(M=2)=\int_0^1\int_{x/3}^{x/2}2x\,dy\,dx=\int_0^12x\cdot\frac x6dx=\frac13\int_0^1x^2dx=\frac19$$이다.`,
       why:R`$x/2<1$이라 $Y$의 범위가 $(0,1)$을 벗어나지 않아요. 그래서 경우를 나눌 필요가 없어요.`}
    ]}
  ],
  answer:R`$\dfrac19$`,
  check:[R`구간 $\frac x3<y\le\frac x2$의 위·아래를 바꾸지 않았는지.`],
  traps:[R`$[a]=2$를 $2<a\le3$으로 쓰면 범위가 틀려요(결과는 같지만 습관 주의).`]
},

// ═══════════════════════════════════════
'2026b6': {
  kind:'서술형',
  title:R`조각별 밀도의 상수 $c$, $P(X\ge4)$, 4개 중 우수 제품이 더 많을 확률`,
  problem:R`어떤 공장에서 생산하는 제품의 수명 $X$의 확률밀도함수(probability density function)가 다음과 같다.
$$f(x)=\begin{cases}\dfrac{c}{x^3}, & x>2\\[4pt] \dfrac{c}{16}x, & 0\le x\le2\\[4pt] 0, & x<0\end{cases}$$이 공장에서 생산하는 제품은 수명이 $4$ 이상인 경우 우수 제품으로 분류되고, $4$ 미만인 경우 일반 제품으로 분류된다. 상수 $c$의 값과 임의로 선택한 제품이 우수 제품일 확률 $P(X\ge4)$의 값을 순서대로 구하시오.
또한 임의로 4개의 제품을 선택했을 때, 우수 제품이 일반 제품보다 더 많이 포함되어 있을 확률을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`두 조각의 넓이가 각각 $\frac c8$로 같아서 합 $\frac c4=1$ → $c=4$. $P(X\ge4)=\int_4^\infty\frac4{x^3}=\frac18$. 4개 중 우수가 더 많다 = 우수 3개 또는 4개 → 이항분포 $B(4,\frac18)$.`,
  flow:[
    {k:'calc', t:'∫₀² (c/16)x dx = c/8, ∫₂^∞ c/x³ dx = c/8', d:'합 c/4 = 1 → c = 4'},
    {k:'calc', t:'P(X ≥ 4) = ∫₄^∞ 4/x³ dx = 1/8', d:''},
    {k:'thm',  t:'우수 개수 ~ B(4, 1/8)', d:'더 많다 ⟺ 3개 또는 4개'},
    {k:'calc', t:'4·(1/8)³(7/8) + (1/8)⁴ = 28/4096 + 1/4096', d:''},
    {k:'goal', t:'c = 4, 1/8, 29/4096', d:''}
  ],
  concepts:[C.pdfnorm, C.binom],
  methods:[
    {name:'넓이 → 이항분포', steps:[
      {t:R`$c$`,
       b:R`확률밀도함수의 전체 적분은 1이어야 한다. $\int_0^2\frac c{16}x\,dx=\frac c{16}\cdot2=\frac c8$이고 $\int_2^\infty\frac c{x^3}dx=\frac c{2\cdot2^2}=\frac c8$이므로 합은 $\frac c4=1$이고, $c=4$이다.`},
      {t:R`$P(X\ge4)$`,
       b:R`따라서 $P(X\ge4)=\int_4^\infty\frac4{x^3}dx=\frac4{2\cdot16}=\frac18$이다.`},
      {t:'4개 중 우수가 더 많을 확률',
       b:R`4개 중 우수 제품의 수를 $N$이라 하면 각 제품은 독립이므로 $N\sim B\left(4,\frac18\right)$이다. "우수 제품이 일반 제품보다 많다"는 것은 $N\ge3$인 것과 동치이므로
$$P(N=3)+P(N=4)=\binom43\left(\tfrac18\right)^3\tfrac78+\left(\tfrac18\right)^4=\frac{28+1}{4096}=\frac{29}{4096}$$이다.`,
       why:R`4개를 나눠 갖는 경우라 $N=2$이면 "같다"예요. 더 많으려면 3개 이상.`}
    ]}
  ],
  answer:R`$c=4$, $P(X\ge4)=\dfrac18$, 확률 $\dfrac{29}{4096}$`,
  half:[R`**$c=4$와 $\frac18$**(두 조각 적분).`, R`**$B(4,\frac18)$에서 $N\ge3$** → $\frac{29}{4096}$.`],
  traps:[R`$\int_2^\infty\frac c{x^3}dx=\frac c{2x^2}\Big|$에서 $\frac c8$을 $\frac c4$로 계산하는 실수.`, R`$N=2$(동수)를 포함하지 않기.`]
},

// ═══════════════════════════════════════
'2020a8': {
  kind:'서술형',
  title:R`점화식 $a_n+a_{n-1}=(-1)^n$의 생성함수 $g$, 밀도 $f=g$ on $(-\frac13,1)$의 기댓값`,
  problem:R`점화식
$$a_0=1,\quad a_n+a_{n-1}=(-1)^n\ (n\ge1)$$을 만족하는 수열 $\{a_n\}$의 생성함수(generating function) $g(x)$를 풀이 과정과 함께 쓰시오. 또한 함수
$$f(x)=\begin{cases}g(x), & -\frac13<x<1\\ 0, & \text{그 외의 경우}\end{cases}$$가 연속확률변수 $X$의 확률밀도함수일 때, 확률변수 $X$의 기댓값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`점화식에 $x^n$을 곱해 $n\ge1$까지 더하면 $(g-1)+xg=\frac1{1+x}-1$ → $g=\frac1{(1+x)^2}$. 그다음은 $E[X]=\int_{-1/3}^1\frac x{(1+x)^2}dx$를 $\frac1{1+x}-\frac1{(1+x)^2}$로 쪼개 적분 → $\ln3-1$.`,
  flow:[
    {k:'calc', t:'Σ(aₙ + aₙ₋₁)xⁿ = Σ(−x)ⁿ (n≥1)', d:'(g − 1) + xg = 1/(1+x) − 1'},
    {k:'calc', t:'g(1+x) = 1/(1+x)', d:'g = 1/(1+x)²'},
    {k:'thm',  t:'밀도 확인: ∫ = 1', d:'[−1/(1+x)] from −1/3 to 1 = −1/2 + 3/2'},
    {k:'calc', t:'x/(1+x)² = 1/(1+x) − 1/(1+x)²', d:''},
    {k:'goal', t:'E[X] = ln 3 − 1', d:''}
  ],
  concepts:[C.gf, C.pdfnorm],
  methods:[
    {name:'생성함수 방정식', steps:[
      {t:R`$g$에 대한 식`,
       b:R`$g(x)=\sum_{n\ge0}a_nx^n$이라 하자. 점화식의 양변에 $x^n$을 곱하여 $n=1$부터 더하면
$$\sum_{n\ge1}a_nx^n+\sum_{n\ge1}a_{n-1}x^n=\sum_{n\ge1}(-x)^n$$이므로
$$(g-1)+xg=\frac1{1+x}-1$$이다. 따라서 $g(1+x)=\frac1{1+x}$이고 $g(x)=\frac1{(1+x)^2}$이다.`,
       why:R`검산: $a_1=(-1)-a_0=-2$, $a_2=1-(-2)=3$. $\frac1{(1+x)^2}=1-2x+3x^2-\cdots$ ✓ (일반항 $a_n=(-1)^n(n+1)$)`},
      {t:'밀도 확인',
       b:R`$\int_{-1/3}^1\frac{dx}{(1+x)^2}=\left[-\frac1{1+x}\right]_{-1/3}^1=-\frac12+\frac32=1$이고 $f\ge0$이므로 $f$는 확률밀도함수의 조건을 만족한다.`},
      {t:'기댓값',
       b:R`$\frac x{(1+x)^2}=\frac{(1+x)-1}{(1+x)^2}=\frac1{1+x}-\frac1{(1+x)^2}$이므로
$$E[X]=\left[\ln(1+x)+\frac1{1+x}\right]_{-1/3}^1=\left(\ln2+\tfrac12\right)-\left(\ln\tfrac23+\tfrac32\right)=\ln3-1$$이다.`}
    ]}
  ],
  answer:R`$g(x)=\dfrac1{(1+x)^2}$, $\ E[X]=\ln3-1$`,
  half:[R`**$(g-1)+xg=\frac1{1+x}-1$ → $g=\frac1{(1+x)^2}$**.`, R`**부분분수 분해 후 적분 → $\ln3-1$**.`],
  traps:[R`$\sum_{n\ge1}(-x)^n$을 $\frac1{1+x}$로 쓰면 1이 남아요. $n=0$항을 빼야 해요.`, R`$\ln\frac23$의 부호 처리: $\ln2-\ln\frac23=\ln3$.`]
},

// ═══════════════════════════════════════
'2025a4': {
  kind:'기입형',
  title:R`$Y=\sum_{i=1}^9(-1)^{i+1}X_i$ ($X_i\sim N(0,1)$): $V(Y)$와 $P(Y\ge-7)=P(X_1\le a)$의 $a$`,
  problem:R`서로 독립인 확률변수 $X_1,X_2,\cdots,X_9$가 모두 표준정규분포 $N(0,1)$을 따른다. 확률변수 $Y$를 $Y=\sum_{i=1}^{9}(-1)^{i+1}X_i$라고 하면 $P(Y\ge-7)=P(X_1\le a)$를 만족시키는 실수 $a$가 존재한다. 이때, $Y$의 분산 $V(Y)$와 $a$의 값을 순서대로 구하시오. [2점]`,
  idea: R`부호가 $+,-,+,\dots$로 바뀌어도 **분산은 계수의 제곱**이라 전부 $+1$ → $V(Y)=9$, $Y\sim N(0,9)$. $P(Y\ge-7)=P\left(Z\ge-\frac73\right)=P\left(Z\le\frac73\right)$ (대칭) → $a=\frac73$.`,
  flow:[
    {k:'thm',  t:'선형결합: 분산은 계수² 합', d:'(±1)² = 1 → V(Y) = 9'},
    {k:'thm',  t:'Y ~ N(0, 9)', d:'표준화: (Y)/3'},
    {k:'thm',  t:'대칭 P(Z ≥ −t) = P(Z ≤ t)', d:''},
    {k:'goal', t:'9, 7/3', d:''}
  ],
  concepts:[C.normlin, C.standard],
  methods:[
    {name:'표준화 + 대칭', steps:[
      {t:'분포', b:R`정규분포를 따르는 독립인 확률변수의 일차결합은 정규분포를 따른다. $E(Y)=0$이고 $V(Y)=\sum(\pm1)^2\cdot1=9$이므로 $Y\sim N(0,3^2)$이다.`,
       why:R`확률을 구하려면 먼저 '무슨 분포인지'를 알아야 표준화나 공식을 쓸 수 있어요. 분포 → 평균·분산 → 표준화 순서가 기본이에요.`},
      {t:'확률', b:R`표준화하면 $P(Y\ge-7)=P\left(Z\ge-\frac73\right)$이고, 표준정규분포의 대칭성에 의하여 이는 $P\left(Z\le\frac73\right)=P\left(X_1\le\frac73\right)$이다. 따라서 $a=\frac73$이다.`}
    ]}
  ],
  answer:R`$V(Y)=9,\ a=\dfrac73$`,
  check:[R`$a$가 양수인지(대칭으로 부호가 바뀜).`],
  traps:[R`$-$부호 때문에 분산이 상쇄돼 $V(Y)=1$이라고 하는 실수.`, R`$a=-\frac73$으로 쓰지 않기.`]
},

// ═══════════════════════════════════════
'2021a3': {
  kind:'기입형',
  title:R`두 회사 배터리 표본평균의 차 $\bar X-\bar Y$: 분산 $a$와 $P(\bar X-\bar Y\le320)=P(Z\le b)$`,
  problem:R`A 회사와 B 회사에서 생산하는 전기자동차용 배터리의 수명은 각각 정규분포 $N(2500,80^2)$, $N(2200,66^2)$을 따른다고 한다. A 회사의 제품에서 $100$개를 임의로 추출한 표본의 평균수명을 $\overline X$, B 회사의 제품에서 $121$개를 임의로 추출한 표본의 평균수명을 $\overline Y$라 할 때, $\overline X-\overline Y$의 분산 $\mathrm{Var}(\overline X-\overline Y)$는 $a$이고,
$$P(\overline X-\overline Y\le320)=P(Z\le b)$$이다. 상수 $a$와 $b$의 값을 각각 구하시오. (단, 배터리 수명의 단위는 $100\,\mathrm{km}$이고, $Z$는 표준정규분포를 따르는 확률변수이다.) [2점]`,
  idea: R`$V(\bar X)=\frac{80^2}{100}=64$, $V(\bar Y)=\frac{66^2}{121}=36$ (숫자가 딱 떨어지게 설계). 차의 분산은 **합** → $a=100$, 표준편차 10. 평균 차 300 → $\frac{320-300}{10}=2=b$.`,
  flow:[
    {k:'thm',  t:'표본평균: 분산 σ²/n', d:'64, 36'},
    {k:'thm',  t:'차의 분산 = 분산의 합', d:'a = 100'},
    {k:'calc', t:'X̄ − Ȳ ~ N(300, 10²)', d:'(320 − 300)/10 = 2'},
    {k:'goal', t:'a = 100, b = 2', d:''}
  ],
  concepts:[C.xbar, C.normlin, C.standard],
  methods:[
    {name:'표본평균 → 선형결합', steps:[
      {t:'분산', b:R`$V(\bar X)=\frac{6400}{100}=64$, $V(\bar Y)=\frac{4356}{121}=36$이고 $\bar X$와 $\bar Y$는 독립이므로 $V(\bar X-\bar Y)=64+36=100$이다. 따라서 $a=100$이다.`},
      {t:'표준화', b:R`$\bar X-\bar Y$는 정규분포를 따르고 $E(\bar X-\bar Y)=300$이므로, 표준화하면 $P(\bar X-\bar Y\le320)=P\left(Z\le\frac{20}{10}\right)$이다. 따라서 $b=2$이다.`,
       why:R`정규분포 확률은 표준정규분포표로만 읽을 수 있어서, $Z=\frac{X-\mu}\sigma$로 바꿔 표의 값과 맞춰요.`}
    ]}
  ],
  answer:R`$a=100,\ b=2$`,
  check:[R`$66^2=4356=36\times121$ ✓`],
  traps:[R`차의 분산을 $64-36=28$로 빼면 틀려요.`, R`$\bar X$의 분산을 $80^2$ 그대로 쓰지 않기.`]
},

// ═══════════════════════════════════════
'2018b2': {
  kind:'서술형',
  title:R`필기 $N(82,6^2)$, 면접 $N(80,8^2)$ 독립, 평균 $T=\frac{X+Y}2$: $P(T\ge90)=P(Z\ge k)$`,
  problem:R`어느 회사의 입사 시험 지원자들의 필기시험 점수와 면접시험 점수는 각각 정규분포 $N(82,6^2)$, $N(80,8^2)$을 따르고 서로 독립이라고 한다. 이 회사의 입사 시험 지원자 중에서 임의로 뽑은 한 지원자의 필기시험 점수를 확률변수 $X$, 면접시험 점수를 확률변수 $Y$라 하자. 이 지원자의 평균 점수를 $T=\dfrac{X+Y}2$라 할 때, 평균 점수가 90점 이상일 확률은 $P(T\ge90)=P(Z\ge k)$이다. 이때 $k$의 값을 풀이 과정과 함께 쓰시오. (단, $Z$는 표준정규분포를 따르는 확률변수이다.) [4점]`,
  idea: R`$T=\frac12X+\frac12Y$: 평균 $\frac{82+80}2=81$, 분산 $\frac14(36+64)=25$ → 표준편차 5. $\frac{90-81}5=1.8$.`,
  flow:[
    {k:'thm',  t:'독립 정규의 선형결합 → 정규', d:''},
    {k:'calc', t:'E(T) = 81, V(T) = (36 + 64)/4 = 25', d:'σ = 5'},
    {k:'calc', t:'(90 − 81)/5 = 1.8', d:''},
    {k:'goal', t:'k = 1.8', d:''}
  ],
  concepts:[C.normlin, C.standard],
  methods:[
    {name:'선형결합', steps:[
      {t:R`$T$의 분포`, b:R`$X,Y$가 독립인 정규분포를 따르므로 $T=\frac12X+\frac12Y$도 정규분포를 따른다. $E(T)=81$이고 $V(T)=\left(\frac12\right)^2\cdot36+\left(\frac12\right)^2\cdot64=25$이므로 $T\sim N(81,5^2)$이다.`,
       why:R`독립인 정규확률변수의 일차결합은 다시 정규분포예요. 그래서 $T$의 평균·분산만 구하면 분포가 완전히 정해져요.`},
      {t:'표준화', b:R`표준화하면 $P(T\ge90)=P\left(Z\ge\frac{90-81}5\right)=P(Z\ge1.8)$이므로 $k=1.8$이다.`}
    ]}
  ],
  answer:R`$k=1.8$`,
  half:[R`**독립 정규의 선형결합은 정규** + **$V(T)=25$** (계수 제곱 $\frac14$).`, R`**표준화 → 1.8**.`],
  traps:[R`$V(T)=\frac12(36+64)=50$으로 계수 $\frac12$를 제곱하지 않는 실수.`, R`정규분포가 되는 근거(독립)를 한 줄 쓰기.`]
},

// ═══════════════════════════════════════
'2015a5': {
  kind:'기입형',
  title:R`키 $X\sim N(175,5^2)$, 몸무게 $Y=\frac25X+\alpha$ ($\alpha\sim N(0,(2\sqrt3)^2)$): $P(Y>72)=P(Z>k)$`,
  problem:R`모집단 $A$는 어떤 지역의 20세 남자들로 이루어져 있다. 모집단 $A$에 속하는 남자의 키는 평균 $175\,\mathrm{cm}$, 표준편차 $5\,\mathrm{cm}$인 정규분포를 따른다고 한다. 모집단 $A$에서 임의로 뽑은 남자의 키(cm)와 몸무게(kg)를 각각 확률변수 $X$, $Y$라 할 때, $Y=\dfrac25X+\alpha$가 성립한다고 하자. 여기서, $\alpha$는 평균 0, 표준편차 $2\sqrt3$인 정규분포를 따르는 확률변수이고, $X$와 $\alpha$는 독립이다. 확률 $P(Y>72)=P(Z>k)$일 때, $k$의 값을 구하시오. (단, $Z$는 표준정규분포를 따르는 확률변수이다.) [2점]`,
  idea: R`$E(Y)=\frac25\cdot175=70$, $V(Y)=\frac4{25}\cdot25+12=16$ → $\sigma=4$. $\frac{72-70}4=0.5$.`,
  flow:[
    {k:'calc', t:'E(Y) = (2/5)·175 + 0 = 70', d:''},
    {k:'calc', t:'V(Y) = (2/5)²·25 + (2√3)² = 4 + 12 = 16', d:'σ = 4'},
    {k:'goal', t:'k = (72 − 70)/4 = 0.5', d:''}
  ],
  concepts:[C.normlin, C.standard],
  methods:[
    {name:'선형결합', steps:[
      {t:'분포', b:R`$X$와 $\alpha$가 독립인 정규분포를 따르므로 $Y=\frac25X+\alpha$도 정규분포를 따르고, $E(Y)=70$, $V(Y)=\frac4{25}\cdot25+12=16$이다. 따라서 $Y\sim N(70,4^2)$이다.`},
      {t:'표준화', b:R`표준화하면 $P(Y>72)=P\left(Z>\frac24\right)$이므로 $k=0.5$이다.`,
       why:R`표준화하면 어떤 정규분포든 $N(0,1)$ 하나로 통일돼서, 문제에 주어진 표 값을 그대로 쓸 수 있어요.`}
    ]}
  ],
  answer:R`$k=0.5$`,
  check:[R`$(2\sqrt3)^2=12$.`],
  traps:[R`$V(\frac25X)=\frac25\cdot25$로 계수를 제곱하지 않는 실수.`]
},

// ═══════════════════════════════════════
'2026a2': {
  kind:'기입형',
  title:R`수박 무게 $X+Y$의 표준편차, $\mu_1+\mu_2$의 95% 신뢰구간에서 $c$`,
  problem:R`A 과수원에서 판매하는 수박의 무게 $X$와 B 과수원에서 판매하는 수박의 무게 $Y$는 각각 정규분포 $N(\mu_1,400^2)$, $N(\mu_2,300^2)$을 따르며 서로 독립이다. $X+Y$의 표준편차를 구하시오.
A 과수원에서 임의로 추출한 수박 100개의 무게의 표본평균이 3000이었고, B 과수원에서 임의로 추출한 수박 100개의 무게의 표본평균이 2000이었을 때, $\mu_1+\mu_2$에 대한 95% 신뢰구간은 $(5000-1.96\times c,\ 5000+1.96\times c)$이다. $c$의 값을 구하시오. (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(Z\le1.96)=0.975$이다.) [2점]`,
  idea: R`$\sqrt{400^2+300^2}=500$ (3:4:5 삼각형!). 신뢰구간의 $c$는 $\bar X+\bar Y$의 표준편차: $\sqrt{\frac{400^2}{100}+\frac{300^2}{100}}=\sqrt{1600+900}=50$.`,
  flow:[
    {k:'thm',  t:'독립 → 분산의 합', d:'√(400² + 300²) = 500'},
    {k:'thm',  t:'표본평균의 분산 σ²/n', d:'1600 + 900 = 2500'},
    {k:'goal', t:'500, c = 50', d:''}
  ],
  concepts:[C.normlin, C.xbar, C.ci],
  methods:[
    {name:'분산 더하기', steps:[
      {t:R`$X+Y$`, b:R`$X$와 $Y$가 독립이므로 $V(X+Y)=400^2+300^2=250000$이고, 표준편차는 500이다.`,
       why:R`독립이면 분산이 더해져요(표준편차는 더하면 안 됨). $400^2+300^2=500^2$인 3:4:5 구조도 같이 기억하면 계산이 빨라요.`},
      {t:R`$c$`, b:R`$\bar X+\bar Y$의 표준편차는 $\sqrt{\frac{160000}{100}+\frac{90000}{100}}=\sqrt{2500}=50$이다. $\bar x+\bar y=5000$이므로 95% 신뢰구간은 $5000\pm1.96\times50$이고, $c=50$이다.`}
    ]}
  ],
  answer:R`표준편차 $500$, $c=50$`,
  check:[R`$c$는 표본평균 합의 표준편차($=500/\sqrt{100}$)와 같은지 확인: $500/10=50$ ✓`],
  traps:[R`표준편차를 $400+300=700$으로 더하는 실수. 분산을 더하고 제곱근.`]
},

// ═══════════════════════════════════════
'2023a4': {
  kind:'기입형',
  title:R`두 도시 찬성 비율의 평균 $\frac{p_1+p_2}2$의 90% 신뢰구간 $(a\pm1.645b)$`,
  problem:R`어떤 정책에 대한 A, B 두 도시 시민의 의견을 알아보기 위하여 각 도시에서 확률표본을 선택하여 이 정책에 대한 찬성 여부를 알아본 결과는 다음과 같다.
A, B 두 도시의 이 정책에 대한 찬성 비율을 각각 $p_1$, $p_2$라 할 때, 찬성 비율의 평균 $\dfrac{p_1+p_2}2$에 대한 90% 신뢰구간은 $(a-1.645\times b,\ a+1.645\times b)$이다. $a$, $b$의 값을 각각 구하시오. (단, 확률변수 $Z$가 $N(0,1)$을 따를 때, $P(0\le Z\le1.645)=0.45$로 계산한다.) [2점]`,
  idea: R`추정값 $a=\frac{0.7+0.8}2=0.75$. 각 표본비율의 분산 $\frac{0.7\cdot0.3}{350}=0.0006$, $\frac{0.8\cdot0.2}{160}=0.001$. 평균내면 분산에 $\frac14$: $\frac{0.0016}4=0.0004$ → $b=0.02$.`,
  flow:[
    {k:'calc', t:'a = (0.7 + 0.8)/2 = 0.75', d:''},
    {k:'thm',  t:'표본비율의 분산 p̂q̂/n', d:'0.0006, 0.001'},
    {k:'thm',  t:'선형결합 ½p̂₁ + ½p̂₂', d:'분산 (1/4)(0.0016) = 0.0004'},
    {k:'goal', t:'a = 0.75, b = 0.02', d:''}
  ],
  concepts:[C.ci, C.normlin],
  methods:[
    {name:'표준오차 결합', steps:[
      {t:R`$a$`, b:R`표본비율은 $\hat p_1=0.7$, $\hat p_2=0.8$이므로 $\frac{p_1+p_2}2$의 추정값은 $a=0.75$이다.`},
      {t:R`$b$`, b:R`두 표본은 독립이므로 $\frac{\hat p_1+\hat p_2}2$의 분산의 추정값은
$$b^2=\frac14\left(\frac{0.21}{350}+\frac{0.16}{160}\right)=\frac14(0.0006+0.001)=0.0004$$이다. 따라서 $b=0.02$이다.`,
       why:R`$\frac{p_1+p_2}2=\frac12p_1+\frac12p_2$라서 계수 $\frac12$의 제곱 $\frac14$이 분산에 곱해져요.`}
    ]}
  ],
  answer:R`$a=0.75,\ b=0.02$`,
  check:[R`$0.21/350=0.0006$, $0.16/160=0.001$ 나눗셈 확인.`],
  traps:[R`$\frac14$을 빼먹으면 $b=0.04$가 돼요.`]
},

// ═══════════════════════════════════════
'2019b2': {
  kind:'서술형',
  title:R`$N(\mu,9^2)$에서 $n=36$: $P(|\bar X-\mu|>c)=0.1$인 $c$, $\bar x=60$일 때 90% 신뢰구간`,
  problem:R`어느 지역 고등학생들의 몸무게(kg)는 정규분포 $N(\mu,9^2)$을 따른다고 한다. 이 지역의 고등학생 중에서 임의로 추출한 36명의 몸무게에 대한 표본평균을 $\overline X$라 하자.
$$P(|\overline X-\mu|>c)=0.1$$을 만족시키는 상수 $c$의 값을 풀이 과정과 함께 쓰시오.
또한 36명의 표본으로부터 관측된 표본평균의 값이 60일 때, 모평균 $\mu$에 대한 90% 신뢰구간(confidence interval)을 풀이 과정과 함께 쓰시오. (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(Z<1.64)=0.95$이고, 모평균에 대한 신뢰구간은 양면신뢰구간(two-sided confidence interval)을 의미한다.) [4점]`,
  idea: R`$\bar X\sim N(\mu,1.5^2)$. 양쪽 꼬리 합이 0.1 → 한쪽 0.05 → $\frac c{1.5}=1.64$ → $c=2.46$. 신뢰구간은 바로 그 $c$를 써서 $60\pm2.46$.`,
  flow:[
    {k:'thm',  t:'X̄ ~ N(μ, 9²/36) = N(μ, 1.5²)', d:''},
    {k:'calc', t:'P(|Z| > c/1.5) = 0.1', d:'한쪽 0.05 → c/1.5 = 1.64'},
    {k:'calc', t:'c = 2.46', d:''},
    {k:'thm',  t:'90% 신뢰구간 = x̄ ± c', d:'P(|X̄−μ| ≤ c) = 0.9'},
    {k:'goal', t:'(57.54, 62.46)', d:''}
  ],
  concepts:[C.xbar, C.standard, C.ci],
  methods:[
    {name:'표준화', steps:[
      {t:'표본평균 분포', b:R`모집단이 정규분포를 따르므로 표본평균은 $\bar X\sim N\left(\mu,\frac{81}{36}\right)=N(\mu,1.5^2)$을 따른다.`},
      {t:R`$c$`, b:R`표준화하면 $P(|\bar X-\mu|>c)=P\left(|Z|>\frac c{1.5}\right)=0.1$이고, 대칭성에 의하여 $P\left(Z<\frac c{1.5}\right)=0.95$이다. 따라서 $\frac c{1.5}=1.64$이고 $c=2.46$이다.`},
      {t:'신뢰구간', b:R`$P(|\bar X-\mu|\le2.46)=0.9$는 $P(\bar X-2.46\le\mu\le\bar X+2.46)=0.9$와 같다. 관측값 $\bar x=60$을 대입하면 90% 신뢰구간은 $(57.54,\ 62.46)$이다.`,
       why:R`신뢰구간은 "$\mu$에서 $c$ 이내"를 "$\bar X$에서 $c$ 이내"로 뒤집은 것이에요. 그래서 앞에서 구한 $c$를 그대로 써요.`}
    ]}
  ],
  answer:R`$c=2.46$, 90% 신뢰구간 $(57.54,\ 62.46)$`,
  half:[R`**$\bar X\sim N(\mu,1.5^2)$와 $\frac c{1.5}=1.64$** → $c=2.46$.`, R`**$60\pm2.46$** 구간.`],
  traps:[R`표본평균의 표준편차를 9 그대로 쓰는 실수.`, R`양쪽 꼬리 0.1을 한쪽 0.1로 보고 1.28을 쓰지 않기.`]
},

// ═══════════════════════════════════════
'2022b7': {
  kind:'서술형',
  title:R`$M_X(t)=\frac1{(1-2t)^4}$의 분산, 중심극한정리로 $P(\bar X\ge9)=P(Z\ge c)$`,
  problem:R`확률변수 $X$의 적률생성함수(moment generating function) $M_X(t)$가
$$M_X(t)=\frac1{(1-2t)^4}\quad\left(t<\frac12\right)$$이다. 확률변수 $X$의 분산을 풀이 과정과 함께 쓰시오.
또한, $X_1,X_2,\cdots,X_{100}$이 적률생성함수가 $M_X(t)$인 분포로부터 뽑힌 확률표본일 때, 이들의 평균 $\overline X=\frac1{100}\sum_{i=1}^{100}X_i$에 대하여 $\overline X$가 9 이상이 될 확률은 중심극한정리(central limit theorem)를 적용하면 근사적으로 $P(Z\ge c)$이다. 상수 $c$의 값을 풀이 과정과 함께 쓰시오. (단, $Z$는 표준정규분포를 따르는 확률변수이다.) [4점]`,
  idea: R`$\frac1{(1-2t)^4}$는 감마 $\Gamma(4,2)$: 평균 8, 분산 $4\cdot2^2=16$. 중심극한정리로 $\bar X\approx N\left(8,\frac{16}{100}\right)=N(8,0.4^2)$ → $\frac{9-8}{0.4}=2.5$.`,
  flow:[
    {k:'thm',  t:'MGF 모양 → Γ(4, 2)', d:'또는 M′(0) = 8, M″(0) = 80'},
    {k:'calc', t:'V(X) = 80 − 64 = 16', d:''},
    {k:'thm',  t:'중심극한정리', d:'X̄ ≈ N(8, 16/100) = N(8, 0.4²)'},
    {k:'goal', t:'V = 16, c = 2.5', d:''}
  ],
  concepts:[C.mgf, C.gammam, C.clt, C.standard],
  methods:[
    {name:'MGF 미분', steps:[
      {t:'적률',
       b:R`적률생성함수를 미분하면 $M(t)=(1-2t)^{-4}$, $M'(t)=8(1-2t)^{-5}$, $M''(t)=80(1-2t)^{-6}$이다. 따라서 $E[X]=M'(0)=8$, $E[X^2]=M''(0)=80$이고 $V(X)=80-64=16$이다.`},
      {t:'중심극한정리',
       b:R`중심극한정리에 의하여 $\bar X$는 근사적으로 $N\left(8,\frac{16}{100}\right)$을 따르고 표준편차는 0.4이다. 따라서 $P(\bar X\ge9)\approx P\left(Z\ge\frac{9-8}{0.4}\right)=P(Z\ge2.5)$이고 $c=2.5$이다.`,
       why:R`원래 분포가 정규가 아니어도 $n$이 크면 표본평균은 정규분포에 가까워져요. 그래서 감마분포여도 표준정규로 바꿀 수 있어요.`}
    ]},
    {name:'감마분포로', steps:[
      {t:'이름 맞히기', b:R`$(1-\theta t)^{-k}$ 꼴은 감마분포 $\Gamma(k,\theta)$의 적률생성함수이므로 $X\sim\Gamma(k=4,\theta=2)$이다. 따라서 평균은 $k\theta=8$, 분산은 $k\theta^2=16$이다.`}
    ]}
  ],
  answer:R`$V(X)=16$, $c=2.5$`,
  half:[R`**MGF 미분 두 번 → $V=16$**.`, R`**중심극한정리로 $N(8,0.4^2)$ → 2.5**.`],
  traps:[R`$E[X^2]=M''(0)$을 분산으로 착각하지 않기.`, R`$\bar X$의 표준편차를 $\frac{16}{100}$(분산)으로 나누지 않기.`]
},

// ═══════════════════════════════════════
'2024b2': {
  kind:'기입형',
  title:R`포아송(5) 표본: $E\left(\sum(X_i-\bar X)^2\right)=140$인 $n$`,
  problem:R`포아송분포(Poisson distribution) $Poisson(5)$로부터의 확률표본(random sample) $X_1,X_2,\cdots,X_n$에 대하여 $\overline X$를 $\overline X=\frac1n\sum_{i=1}^nX_i$라 하자. $E\left(\sum_{i=1}^n(X_i-\overline X)^2\right)=140$일 때, $n$의 값을 구하시오. [2점]
※ 다음은 필요하면 사용할 수 있다.
확률변수 $X$가 $Poisson(\lambda)$를 따르면 $P(X=x)=\dfrac{\lambda^xe^{-\lambda}}{x!}\ (x=0,1,2,\cdots)$이다.`,
  idea: R`편차제곱합의 기댓값은 $(n-1)\sigma^2$, 포아송(5)의 분산은 5 → $5(n-1)=140$ → $n=29$.`,
  flow:[
    {k:'thm',  t:'E[Σ(Xᵢ − X̄)²] = (n−1)σ²', d:''},
    {k:'thm',  t:'포아송: 분산 = λ = 5', d:''},
    {k:'goal', t:'5(n−1) = 140 → n = 29', d:''}
  ],
  concepts:[C.s2],
  methods:[
    {name:'공식', steps:[
      {t:'공식 유도(참고)',
       b:R`$\sum(X_i-\bar X)^2=\sum X_i^2-n\bar X^2$이다. $E[X_i^2]=\sigma^2+\mu^2$, $E[\bar X^2]=\frac{\sigma^2}n+\mu^2$이므로 $E\left(\sum(X_i-\bar X)^2\right)=n(\sigma^2+\mu^2)-(\sigma^2+n\mu^2)=(n-1)\sigma^2$이다.`,
       why:R`표본분산을 $n-1$로 나누는 이유가 바로 이 공식이에요: 편차제곱합의 기댓값이 $n\sigma^2$이 아니라 $(n-1)\sigma^2$이거든요.`},
      {t:'답', b:R`포아송분포 $Poisson(5)$의 분산은 5이므로 $5(n-1)=140$이고, $n=29$이다.`}
    ]}
  ],
  answer:'$29$',
  check:[R`$n\sigma^2=140$으로 계산해 28이 나오지 않았는지.`],
  traps:[R`$(n-1)$이 아니라 $n$을 쓰는 실수.`]
},

// ═══════════════════════════════════════
'2014a15': {
  kind:'기입형',
  title:R`[기입형 15번] $B(400,0.2)$의 정규근사: $P(80\le X\le92)=P(0\le Z\le k)$`,
  problem:R`(2014학년도 전공A 기입형 15번) 어느 도시의 성인 중 20%가 A 통신사를 이용한다고 한다. 이 도시의 성인 400명을 임의로 조사할 때, A 통신사를 이용하는 성인이 80명 이상 92명 이하가 될 확률을 이항분포의 정규근사를 이용하여 구하면 $P(0\le Z\le k)$이다. $k$의 값을 구하시오. (단, $Z$는 표준정규분포를 따르는 확률변수이고 연속성 보정은 하지 않는다.) [2점]`,
  idea: R`$B(400,0.2)$: 평균 80, 분산 $400\cdot0.2\cdot0.8=64$ → 표준편차 8. $\frac{92-80}8=1.5$.`,
  flow:[
    {k:'thm',  t:'정규근사 N(np, npq)', d:'N(80, 8²)'},
    {k:'calc', t:'(80−80)/8 = 0, (92−80)/8 = 1.5', d:''},
    {k:'goal', t:'k = 1.5', d:''}
  ],
  concepts:[C.binnorm, C.standard],
  methods:[
    {name:'표준화', steps:[
      {t:'근사', b:R`이용자 수를 $X$라 하면 $X\sim B(400,0.2)$이고 $np=80$, $npq=64$이다. $n$이 충분히 크므로 $X$는 근사적으로 $N(80,8^2)$을 따른다.`,
       why:R`이항분포는 $n$이 크면 $N(np,npq)$와 모양이 거의 같아요. 400번이나 더하는 대신 정규분포 넓이로 바꿔 계산해요.`},
      {t:'답', b:R`표준화하면 $P(80\le X\le92)\approx P\left(\frac{80-80}8\le Z\le\frac{92-80}8\right)=P(0\le Z\le1.5)$이므로 $k=1.5$이다.`}
    ]}
  ],
  answer:R`$k=1.5$`,
  check:[R`연속성 보정을 하지 않는다는 조건 확인(하면 79.5, 92.5).`],
  traps:[R`표준편차를 $\sqrt{80}$으로 쓰지 않기($q=0.8$ 곱해야 함).`]
},

// ═══════════════════ 2012·2013 (1차 객관식) ═══════════════════
'2013a35': {
  isNew:true, year:2013, type:'1차', cat:'trans', pts:2, kind:'객관식',
  title:R`[1차 35번] 동전 3개 모두 앞면 5번 성공까지의 시행 횟수 $X$ (음이항분포)`,
  problem:R`(2013학년도 1차 35번) 동전 3개를 동시에 던져서 모두 앞면이 나오는 경우를 성공이라고 하자. 동전 3개를 동시에 던지는 시행을 독립적으로 반복할 때, 5번 성공할 때까지의 시행 횟수를 확률변수 $X$라 하자. 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $P(X\le4)=0$
ㄴ. $\displaystyle\sum_{k=1}^{\infty}P(X=k)=1$
ㄷ. $P(X=13)={}_{12}\mathrm{C}_4\left(\frac18\right)^5\left(\frac78\right)^8$
① ㄴ　② ㄱ, ㄴ　③ ㄱ, ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`성공확률 $p=\frac18$. $X=13$ ⟺ "앞 12번 중 성공 4번" 그리고 "13번째가 5번째 성공". 그래서 $\,{}_{12}\mathrm C_4p^5q^8$. 5번 성공하려면 최소 5번 던져야 하니 ㄱ 참, 확률분포라 ㄴ 참. 답 ⑤.`,
  flow:[
    {k:'calc', t:'p = (½)³ = ⅛', d:''},
    {k:'thm',  t:'ㄱ: 성공 5번엔 최소 5회', d:'P(X ≤ 4) = 0 → 참'},
    {k:'thm',  t:'ㄴ: 언젠가 5번 성공할 확률 1', d:'확률질량함수의 합 = 1 → 참'},
    {k:'calc', t:'ㄷ: 앞 12회 중 4번 성공 × 마지막 성공', d:'₁₂C₄ (⅛)⁴(⅞)⁸ · ⅛ → 참'},
    {k:'goal', t:'⑤', d:''}
  ],
  concepts:[C.binom, C.negbin],
  methods:[
    {name:'마지막 시행 고정', steps:[
      {t:'성공확률', b:R`세 동전이 모두 앞면일 확률은 $p=\left(\frac12\right)^3=\frac18$이므로 $q=\frac78$이다. $X$는 5번째 성공까지의 시행 횟수이므로 음이항분포를 따른다.`},
      {t:'ㄱ', b:R`ㄱ: 4회 이하의 시행에서는 성공이 많아야 4번이므로 $P(X\le4)=0$이다. ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`ㄴ: $k\ge5$에서 $P(X=k)={}_{k-1}\mathrm C_4p^5q^{k-5}$이고, 음이항급수에 의하여 그 합은 $p^5\sum_{j\ge0}{}_{j+4}\mathrm C_4q^j=p^5(1-q)^{-5}=1$이다. ㄴ은 **참**이다.`,
       why:R`$\sum_j{}_{j+4}\mathrm C_4q^j=(1-q)^{-5}$은 음이항 전개예요. 직관적으로는 "결국 5번 성공한다"는 확률이 1.`},
      {t:'ㄷ', b:R`ㄷ: $X=13$인 것은 13번째 시행이 성공이고 앞의 12번 중 정확히 4번 성공하는 것이므로 $P(X=13)={}_{12}\mathrm C_4\left(\frac18\right)^4\left(\frac78\right)^8\cdot\frac18={}_{12}\mathrm C_4\left(\frac18\right)^5\left(\frac78\right)^8$이다. ㄷ은 **참**이다.`}
    ]}
  ],
  answer:'⑤ ㄱ, ㄴ, ㄷ',
  check:[R`$\,{}_{13}\mathrm C_5$가 아니라 $\,{}_{12}\mathrm C_4$인지(마지막은 반드시 성공).`],
  traps:[R`이항분포처럼 $\,{}_{13}\mathrm C_5$로 세면 마지막이 실패인 경우까지 섞여요.`]
},

'2013a36': {
  isNew:true, year:2013, type:'1차', cat:'trans', pts:2, kind:'객관식',
  title:R`[1차 36번] $f(x)=\frac23x\ (1<x<2)$일 때 $E\!\left[\frac2X\right]$`,
  problem:R`(2013학년도 1차 36번) 연속확률변수 $X$의 확률밀도함수(probability density function) $f(x)$가
$$f(x)=\frac23x\quad(1<x<2)$$이다. 확률변수 $Y=\dfrac2X$에 대하여 $Y$의 기댓값 $E[Y]$의 값은?
① $\frac13$　② $\frac23$　③ $1$　④ $\frac43$　⑤ $\frac53$`,
  idea: R`$Y$의 밀도를 구할 필요 없이 $E[g(X)]=\int g(x)f(x)dx$. $\int_1^2\frac2x\cdot\frac23x\,dx=\int_1^2\frac43dx=\frac43$. 답 ④.`,
  flow:[
    {k:'thm',  t:'E[g(X)] = ∫ g(x) f(x) dx', d:''},
    {k:'calc', t:'(2/x)·(2/3)x = 4/3', d:'x가 약분됨'},
    {k:'goal', t:'∫₁² 4/3 dx = 4/3 → ④', d:''}
  ],
  concepts:[C.pdfnorm, C.lotus],
  methods:[
    {name:'바로 적분', steps:[
      {t:'계산', b:R`기댓값의 정의에 의하여 $E\left[\frac2X\right]=\int_1^2\frac2x\cdot\frac23x\,dx=\int_1^2\frac43\,dx=\frac43$이다. 따라서 답은 ④이다.`,
       why:R`$Y$의 분포를 새로 구하지 않아도, $X$의 밀도에 $\frac2x$를 곱해 적분하면 $E[Y]$가 나와요. 이 문제는 $x$가 약분돼서 특히 간단해요.`}
    ]},
    {name:'Y의 밀도 구하기 (확인용)', steps:[
      {t:'변환', b:R`$y=\frac2x$라 하면 $x=\frac2y$, $1<y<2$이고 $\left|\frac{dx}{dy}\right|=\frac2{y^2}$이다. 변수변환 공식에 의하여 $f_Y(y)=\frac23\cdot\frac2y\cdot\frac2{y^2}=\frac8{3y^3}$이다.`},
      {t:'기댓값', b:R`따라서 $E[Y]=\int_1^2y\cdot\frac8{3y^3}dy=\frac83\left[-\frac1y\right]_1^2=\frac83\cdot\frac12=\frac43$으로 같은 값이다.`}
    ]}
  ],
  answer:R`④ $\frac43$`,
  check:[R`$\int_1^2\frac23x\,dx=\frac23\cdot\frac32=1$ — 밀도함수 맞음.`],
  traps:[R`$E[2/X]=2/E[X]$로 계산하는 실수($E[X]=\frac{14}9$ → $\frac97$, 보기에 없음).`]
},

'2013a37': {
  isNew:true, year:2013, type:'1차', cat:'normal', pts:2, kind:'객관식',
  title:R`[1차 37번] $n=300$, $\hat p=0.6$일 때 모비율의 99% 신뢰구간`,
  problem:R`(2013학년도 1차 37번) 어느 지역의 성인 $300$명을 대상으로 조사한 결과, 영양제를 주 2회 이상 복용하는 사람이 $180$명이었다. 이 지역의 성인 중 영양제를 주 2회 이상 복용하는 사람의 비율에 대한 99% 신뢰구간은? (단, $\sqrt2$는 $1.41$로 계산하고, $Z\sim N(0,1)$일 때 $P(|Z|\le2.58)=0.99$이다. 소수점 아래 다섯째 자리에서 반올림한다.)
① $(0.5472,\ 0.6528)$　② $(0.5372,\ 0.6628)$　③ $(0.5272,\ 0.6728)$　④ $(0.5172,\ 0.6828)$　⑤ $(0.5072,\ 0.6928)$`,
  idea: R`$\hat p=0.6$, 표준오차 $\sqrt{\frac{0.6\cdot0.4}{300}}=\sqrt{0.0008}=0.02\sqrt2=0.0282$. $2.58\times0.0282=0.072756$ → $0.6\pm0.0728$. 답 ③.`,
  flow:[
    {k:'calc', t:'p̂ = 180/300 = 0.6', d:''},
    {k:'calc', t:'SE = √(0.24/300) = √0.0008 = 0.02√2 ≈ 0.0282', d:''},
    {k:'calc', t:'2.58 × 0.0282 = 0.072756', d:''},
    {k:'goal', t:'(0.5272, 0.6728) → ③', d:''}
  ],
  concepts:[C.ci, C.binnorm],
  methods:[
    {name:'공식 대입', steps:[
      {t:'표준오차', b:R`표본비율은 $\hat p=\frac{180}{300}=0.6$이므로 표준오차는 $\sqrt{\frac{0.6\times0.4}{300}}=\sqrt{\frac{0.24}{300}}=\sqrt{0.0008}=0.02\sqrt2\approx0.0282$이다.`,
       why:R`모비율의 신뢰구간 폭은 '표준오차 × $z$값'이에요. 표준오차 $\sqrt{\hat p\hat q/n}$을 먼저 정확히 구해야 보기와 비교할 수 있어요.`},
      {t:'구간', b:R`따라서 99% 신뢰구간은 $0.6\pm2.58\times0.0282=0.6\pm0.072756$, 즉 $(0.527244,\ 0.672756)$이고, 반올림하면 $(0.5272,\ 0.6728)$이다.`}
    ]}
  ],
  answer:R`③ $(0.5272,\ 0.6728)$`,
  check:[R`보기는 모두 중심 $0.6$ → 반폭만 비교: $0.0528,0.0628,0.0728,0.0828,0.0928$.`],
  traps:[R`$\sqrt{0.0008}$을 $0.028$로 계산하지 않고 $\sqrt2=1.41$을 쓰라는 조건을 지키기.`]
},

'2012a36': {
  isNew:true, year:2012, type:'1차', cat:'joint', pts:2, kind:'객관식',
  title:R`[1차 36번] 상자 A·B에서 흰 공, 흰 공이 A에서 나왔을 조건부확률 $\frac27$ → $m$`,
  problem:R`(2012학년도 1차 36번) 상자 A에 빨간 공 2개와 흰 공 3개가 들어 있고, 상자 B에 빨간 공 2개와 흰 공 $m$개가 들어 있다. 상자 A가 선택될 확률이 $\frac13$이고 상자 B가 선택될 확률이 $\frac23$이다. 두 상자 A, B 중 하나를 선택하여 그 상자에서 임의로 추출한 한 개의 공이 흰 공일 때, 이 흰 공이 상자 A에서 추출되었을 조건부 확률이 $\frac27$이다. $m$의 값은?
① 5　② 6　③ 7　④ 8　⑤ 9`,
  idea: R`$P(A\cap W)=\frac13\cdot\frac35=\frac15$, $P(B\cap W)=\frac23\cdot\frac m{m+2}$. 베이즈: $\frac{1/5}{1/5+P(B\cap W)}=\frac27$ → $P(W)=\frac7{10}$ → $P(B\cap W)=\frac12$ → $4m=3m+6$ → $m=6$. 답 ②.`,
  flow:[
    {k:'calc', t:'P(A ∩ W) = ⅓ · ⅗ = ⅕', d:''},
    {k:'thm',  t:'베이즈: P(A|W) = P(A ∩ W)/P(W) = 2/7', d:'P(W) = 7/10'},
    {k:'calc', t:'P(B ∩ W) = 7/10 − 1/5 = 1/2', d:'(2/3)·m/(m+2) = 1/2'},
    {k:'goal', t:'m = 6 → ②', d:''}
  ],
  concepts:[C.condp],
  methods:[
    {name:'베이즈 정리', steps:[
      {t:'전체 흰 공 확률', b:R`흰 공을 꺼내는 사건을 $W$라 하자. $P(A\cap W)=\frac13\cdot\frac35=\frac15$이고 베이즈 정리에 의하여 $P(A\mid W)=\frac{P(A\cap W)}{P(W)}$이므로 $\frac27=\frac{1/5}{P(W)}$이고, $P(W)=\frac7{10}$이다.`,
       why:R`'흰 공일 때 A에서 나왔을 확률'은 베이즈 정리로 $\frac{P(A\cap W)}{P(W)}$예요. 분모 $P(W)$를 먼저 구하면 $m$에 대한 식이 하나 나와요.`},
      {t:'B 쪽', b:R`따라서 $P(B\cap W)=\frac7{10}-\frac15=\frac12$이고, 이것이 $\frac23\cdot\frac m{m+2}$와 같으므로 $4m=3(m+2)$이고 $m=6$이다.`}
    ]}
  ],
  answer:'② 6',
  check:[R`검산: $m=6$이면 $P(B\cap W)=\frac23\cdot\frac68=\frac12$, $\frac{1/5}{7/10}=\frac27$ ✓`],
  traps:[R`상자 선택 확률($\frac13,\frac23$)을 빼고 $\frac35$와 $\frac m{m+2}$만 비교하는 실수.`]
},

'2012a37': {
  isNew:true, year:2012, type:'1차', cat:'joint', pts:2, kind:'객관식',
  title:R`[1차 37번] $f(x,y)=\frac{3x-y}{12}$일 때 $E(X\mid Y=1)$`,
  problem:R`(2012학년도 1차 37번) 두 이산형 확률변수 $X$와 $Y$의 결합확률질량함수(joint probability mass function) $f(x,y)=P(X=x,\ Y=y)$를
$$f(x,y)=\frac{3x-y}{12},\quad x=1,2,\ y=1,2$$라 하자. $Y=1$일 때, $X$의 조건부 기댓값(조건부 평균) $E(X\mid Y=1)$의 값은?
① $\frac54$　② $\frac43$　③ $\frac{13}9$　④ $\frac{12}7$　⑤ $\frac95$`,
  idea: R`$Y=1$ 행만 보면 $f(1,1)=\frac2{12}$, $f(2,1)=\frac5{12}$ → 합 $\frac7{12}$. 조건부 확률 $\frac27,\frac57$ → $E=1\cdot\frac27+2\cdot\frac57=\frac{12}7$. 답 ④.`,
  flow:[
    {k:'calc', t:'f(1,1) = 2/12, f(2,1) = 5/12', d:'P(Y = 1) = 7/12'},
    {k:'calc', t:'P(X = 1|Y = 1) = 2/7, P(X = 2|Y = 1) = 5/7', d:''},
    {k:'goal', t:'E = 2/7 + 10/7 = 12/7 → ④', d:''}
  ],
  concepts:[C.jpmf, C.condE],
  methods:[
    {name:'표로', steps:[
      {t:'Y = 1인 칸', b:R`$Y=1$인 칸의 확률은 $x=1$일 때 $\frac{3-1}{12}=\frac2{12}$, $x=2$일 때 $\frac{6-1}{12}=\frac5{12}$이므로 $P(Y=1)=\frac7{12}$이다.`},
      {t:'조건부 기댓값', b:R`따라서 조건부기댓값은 $E(X\mid Y=1)=\frac{1\cdot2+2\cdot5}{2+5}=\frac{12}7$이고, 답은 ④이다.`,
       why:R`조건부 기댓값은 "그 행만 남기고 다시 확률이 1이 되도록 나눈 평균"이에요. 분모 12는 약분돼요.`}
    ]}
  ],
  answer:R`④ $\frac{12}7$`,
  check:[R`전체 합 $\frac{2+1+5+4}{12}=1$ ✓ (결합분포 맞음)`],
  traps:[R`$P(Y=1)$로 나누지 않고 $\frac{12}{12}=1$로 쓰는 실수.`]
},

'2012a38': {
  isNew:true, year:2012, type:'1차', cat:'normal', pts:2, kind:'객관식',
  title:R`[1차 38번] $\mu_1-\mu_2$의 95% 신뢰구간 길이 4.9일 때 $n$`,
  problem:R`(2012학년도 1차 38번) 정규분포 $N(\mu_1,36)$과 $N(\mu_2,64)$를 각각 따르는 두 모집단 $X$, $Y$가 서로 독립이라 하자. 모집단 $X$에서 추출된 크기가 $n$인 확률표본의 표본평균을 $\overline X$, 모집단 $Y$에서 추출된 크기가 $n$인 확률표본의 표본평균을 $\overline Y$라 하자. 모평균의 차 $\mu_1-\mu_2$에 대한 95% 신뢰구간의 길이가 $4.9$일 때, $n$의 값은? (단, $Z\sim N(0,1)$일 때, $P(|Z|\le1.96)=0.95$이다.)
① 36　② 49　③ 64　④ 81　⑤ 100`,
  idea: R`$\bar X-\bar Y$의 분산 $\frac{36}n+\frac{64}n=\frac{100}n$ → 표준편차 $\frac{10}{\sqrt n}$. 길이 $=2\times1.96\times\frac{10}{\sqrt n}=4.9$ → $\sqrt n=8$ → $n=64$. 답 ③.`,
  flow:[
    {k:'thm',  t:'V(X̄ − Ȳ) = 36/n + 64/n = 100/n', d:'독립 → 분산의 합'},
    {k:'calc', t:'길이 = 2 · 1.96 · 10/√n = 39.2/√n', d:''},
    {k:'goal', t:'39.2/√n = 4.9 → √n = 8 → n = 64', d:''}
  ],
  concepts:[C.xbar, C.normlin, C.ci],
  methods:[
    {name:'길이 공식', steps:[
      {t:'표준오차', b:R`두 표본은 독립이므로 $\bar X-\bar Y$의 표준편차는 $\sigma_{\bar X-\bar Y}=\sqrt{\frac{36}n+\frac{64}n}=\frac{10}{\sqrt n}$이다.`},
      {t:'길이', b:R`95% 신뢰구간의 길이는 $2\times1.96\times\frac{10}{\sqrt n}=\frac{39.2}{\sqrt n}$이고 이것이 $4.9$이므로 $\sqrt n=8$, 즉 $n=64$이다.`,
       why:R`신뢰구간의 '길이'는 위아래 폭을 합친 것이라 반폭의 2배예요. 여기서 2를 빼먹으면 $n=16$으로 틀려요.`}
    ]}
  ],
  answer:'③ 64',
  check:[R`길이는 반폭의 **2배**인지 확인($1.96\times\frac{10}{\sqrt n}=4.9$로 풀면 $n=16$, 보기에 없음).`],
  traps:[R`분산을 빼서 $\frac{64-36}n$으로 계산하는 실수 — 차의 분산도 **더해요**.`]
}


};
})();
