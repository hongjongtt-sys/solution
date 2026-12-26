// 이론서 보강 — 확률과 통계: 카드 합치기(merge), 여러 방법 묶기(more), 미출제 중요 개념(add, nk:true)
// 지수분포·감마분포는 기출 카드와 같게 "평균(척도) θ" 표기를 쓴다.
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['확률과 통계'] = {
home:{
  expo:'trans/basic', mgf:'trans/basic', unif:'trans/basic', jpdf:'joint/indep', binnorm:'normal/clt'
},
merge:{
  'n:확률밀도함수와누적분포함수':'pdfnorm', 'n:변수변환상수배':'monotr', 'n:합성곱convolution':'conv',
  'n:감마분포':'gammam', 'n:균등분포Unif01':'unif', 'n:이항분포':'binom',
  'n:순서통계량과중앙값':'n:순서통계량의밀도공식'
},
more:{
  conv:{ways:[
    {n:'합성곱 적분', f:R`$f_{X+Y}(z)=\int f_X(x)f_Y(z-x)\,dx$`, w:R`밀도가 구간별로 정의되면 $z$의 범위를 나눠 적분 구간을 정한다.`},
    {n:'적률생성함수 곱', f:R`$M_{X+Y}(t)=M_X(t)M_Y(t)$ → 아는 분포의 MGF와 비교`, w:R`같은 족의 합(재생성)일 때 가장 빠름.`},
    {n:'넓이(기하)', f:R`균등 결합밀도면 $P(X+Y\le z)=\dfrac{\text{영역 넓이}}{\text{전체 넓이}}$`, w:R`균등분포 두 개. 미분하면 삼각형 밀도.`},
    {n:'이산 합', f:R`$P(X+Y=k)=\sum_j P(X=j)P(Y=k-j)$`, w:''}
  ]},
  monotr:{ways:[
    {n:'누적분포함수법', f:R`$F_Y(y)=P(g(X)\le y)$를 $X$의 사건으로 바꿔 계산 후 미분`, w:R`항상 쓸 수 있는 기본. 단조가 아니어도 됨.`},
    {n:'단조변환 공식', f:R`$f_Y(y)=f_X(x)\left|\dfrac{dx}{dy}\right|$, $x=g^{-1}(y)$`, w:R`$g$가 단조일 때 바로.`},
    {n:'비단조 (갈래 합)', f:R`$Y=X^2$: $f_Y(y)=\dfrac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y}$`, w:R`역상이 여러 갈래면 각 갈래를 더한다.`},
    {n:'적률생성함수법', f:R`$M_Y(t)=E[e^{tg(X)}]$를 계산해 아는 분포와 비교`, w:R`$Y=aX+b$: $M_Y(t)=e^{bt}M_X(at)$.`}
  ]},
  expo:{ways:[
    {n:'무기억성', f:R`$P(X>s+t\mid X>s)=P(X>t)$`, w:R`"이미 $s$만큼 기다렸다"가 나오면.`},
    {n:'최솟값', f:R`$X_i\sim$ 지수(평균 $\theta_i$) 독립 ⇒ $\min X_i\sim$ 지수, 비율 $\sum\frac1{\theta_i}$`, w:R`$P(X_1\text{이 최소})=\dfrac{1/\theta_1}{\sum1/\theta_i}$.`},
    {n:'합', f:R`평균 $\theta$인 지수 $n$개 독립의 합 $\sim\Gamma(n,\theta)$`, w:''}
  ]},
  ci:{ways:[
    {n:R`모평균 ($\sigma$ 앎)`, f:R`$\bar x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$`, w:''},
    {n:R`모평균 ($\sigma$ 모름, 대표본)`, f:R`$\sigma$ 대신 표본표준편차 $s$`, w:R`소표본·정규모집단이면 $t_{\alpha/2}(n-1)$.`},
    {n:'모비율', f:R`$\hat p\pm z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}n}$`, w:''},
    {n:'길이와 표본 크기', f:R`길이 $L=2z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$ ⇒ $n=\left(\dfrac{2z_{\alpha/2}\sigma}{L}\right)^2$`, w:R`길이를 절반으로 → $n$은 $4$배.`},
    {n:'두 모평균의 차', f:R`$(\bar x-\bar y)\pm z_{\alpha/2}\sqrt{\dfrac{\sigma_1^2}{n}+\dfrac{\sigma_2^2}{m}}$`, w:''}
  ]},
  binnorm:{ways:[
    {n:'정규근사', f:R`$B(n,p)\approx N(np,\ np(1-p))$`, w:R`$np\ge5$, $n(1-p)\ge5$ 정도.`},
    {n:'연속성 수정', f:R`$P(X\le k)\approx P\left(Z\le\dfrac{k+0.5-np}{\sqrt{np(1-p)}}\right)$`, w:R`문제에서 "연속성 수정" 지시가 있을 때만.`},
    {n:'포아송 근사', f:R`$n$ 크고 $p$ 작으면 $B(n,p)\approx\mathrm{Poisson}(np)$`, w:''}
  ]},
  condE:{ways:[
    {n:'표(이산)', f:R`$E[X\mid Y=y]=\sum_x x\dfrac{P(X=x,Y=y)}{P(Y=y)}$`, w:R`그 열(행)만 떼어 정규화.`},
    {n:'연속', f:R`$E[X\mid Y=y]=\int x\,\dfrac{f(x,y)}{f_Y(y)}\,dx$`, w:''},
    {n:'반복 기댓값', f:R`$E[X]=E\big[E[X\mid Y]\big]$`, w:R`단계적 실험(먼저 $Y$, 그다음 $X$).`},
    {n:'전분산 공식', f:R`$V(X)=E\big[V(X\mid Y)\big]+V\big(E[X\mid Y]\big)$`, w:''}
  ]},
  cov:{ways:[
    {n:'계산식', f:R`$\mathrm{Cov}(X,Y)=E[XY]-E[X]E[Y]$`, w:''},
    {n:'합의 분산', f:R`$V(aX+bY)=a^2V(X)+b^2V(Y)+2ab\,\mathrm{Cov}(X,Y)$`, w:''},
    {n:'상관계수', f:R`$\rho=\dfrac{\mathrm{Cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1,1]$`, w:''},
    {n:'독립과의 관계', f:R`독립 ⇒ $\mathrm{Cov}=0$, 역은 거짓`, w:R`반례: $X\sim U(-1,1)$, $Y=X^2$ → $\mathrm{Cov}=E[X^3]=0$이지만 종속.`}
  ]},
  'n:순서통계량의밀도공식':{ways:[
    {n:'최솟값', f:R`$F_{(1)}(x)=1-(1-F(x))^n$`, w:R`"모두 $x$보다 크다"의 여사건.`},
    {n:'최댓값', f:R`$F_{(n)}(x)=F(x)^n$`, w:R`"모두 $x$ 이하".`},
    {n:'$k$번째', f:R`$f_{(k)}(x)=\dfrac{n!}{(k-1)!(n-k)!}F(x)^{k-1}(1-F(x))^{n-k}f(x)$`, w:R`$k-1$개는 아래, $n-k$개는 위, 하나는 $x$ 근처.`},
    {n:'균등분포의 경우', f:R`$U_{(k)}\sim\mathrm{Beta}(k,n-k+1)$, $E[U_{(k)}]=\dfrac{k}{n+1}$`, w:''}
  ]}
},
add:{
'trans/sum':[
  {k:'reprod', name:'재생성: 합이 같은 분포족이 되는 경우',
   easy:R`독립인 같은 족의 합은 모수만 더해져요. MGF 곱으로 한 번에 확인돼요.`,
   ways:[
    {n:'이항', f:R`$B(n_1,p)+B(n_2,p)=B(n_1+n_2,p)$`, w:R`$p$가 같을 때만.`},
    {n:'포아송', f:R`$P(\lambda_1)+P(\lambda_2)=P(\lambda_1+\lambda_2)$`, w:''},
    {n:'정규', f:R`$N(\mu_1,\sigma_1^2)+N(\mu_2,\sigma_2^2)=N(\mu_1+\mu_2,\sigma_1^2+\sigma_2^2)$`, w:''},
    {n:'감마', f:R`$\Gamma(k_1,\theta)+\Gamma(k_2,\theta)=\Gamma(k_1+k_2,\theta)$`, w:R`지수(평균 $\theta$) $=\Gamma(1,\theta)$.`},
    {n:'카이제곱', f:R`$\chi^2(r_1)+\chi^2(r_2)=\chi^2(r_1+r_2)$`, w:''}
   ]}
],
'trans/func':[
  {k:'jac2', nk:true, name:'이변수 변환과 야코비안',
   easy:R`$(X,Y)\to(U,V)$로 바꿀 때 밀도에 야코비안 절댓값을 곱해요. 새 변수의 범위를 꼭 다시 구해요.`,
   formal:R`$f_{U,V}(u,v)=f_{X,Y}(x(u,v),y(u,v))\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|$.`,
   ex:R`$X,Y$ 독립, 평균 $1$ 지수: $U=X+Y$, $V=\frac X{X+Y}$ → $x=uv$, $y=u(1-v)$, $|J|=u$, $f=ue^{-u}$ ($u>0$, $0<v<1$) → $U\sim\Gamma(2,1)$, $V\sim U(0,1)$, 독립.`}
],
'trans/basic':[
  {k:'disttable', nk:true, name:'주요 분포 표: 평균·분산·적률생성함수',
   easy:R`분포를 알아보면 평균·분산은 외운 값으로 바로 써요. MGF 모양으로 분포를 거꾸로 알아낼 수도 있어요.`,
   ways:[
    {n:R`베르누이 $(p)$`, f:R`$E=p$, $V=p(1-p)$, $M=1-p+pe^t$`, w:''},
    {n:R`이항 $B(n,p)$`, f:R`$E=np$, $V=np(1-p)$, $M=(1-p+pe^t)^n$`, w:''},
    {n:R`포아송 $(\lambda)$`, f:R`$P(X=k)=\dfrac{e^{-\lambda}\lambda^k}{k!}$, $E=V=\lambda$, $M=e^{\lambda(e^t-1)}$`, w:''},
    {n:'기하 (첫 성공까지 시행 수)', f:R`$P(X=k)=(1-p)^{k-1}p$, $E=\dfrac1p$, $V=\dfrac{1-p}{p^2}$`, w:R`"실패 횟수"로 정의하면 $E=\frac{1-p}p$.`},
    {n:R`음이항 ($r$번째 성공까지)`, f:R`$E=\dfrac rp$, $V=\dfrac{r(1-p)}{p^2}$`, w:''},
    {n:R`균등 $U(a,b)$`, f:R`$E=\dfrac{a+b}2$, $V=\dfrac{(b-a)^2}{12}$`, w:''},
    {n:R`지수 (평균 $\theta$)`, f:R`$E=\theta$, $V=\theta^2$, $M=\dfrac1{1-\theta t}$`, w:''},
    {n:R`감마 $\Gamma(k,\theta)$`, f:R`$E=k\theta$, $V=k\theta^2$, $M=(1-\theta t)^{-k}$`, w:''},
    {n:R`정규 $N(\mu,\sigma^2)$`, f:R`$M=e^{\mu t+\sigma^2t^2/2}$`, w:''},
    {n:R`카이제곱 $\chi^2(r)$`, f:R`$=\Gamma\left(\frac r2,2\right)$, $E=r$, $V=2r$`, w:''}
   ]},
  {k:'evways', name:'기댓값 구하는 방법 모음',
   easy:R`정의로 계산이 막히면 다른 길이 있어요. 문제 모양에 맞춰 골라요.`,
   ways:[
    {n:'정의', f:R`$E[X]=\sum xp(x)$ 또는 $\int xf(x)\,dx$`, w:''},
    {n:'함수의 기댓값', f:R`$E[g(X)]=\int g(x)f(x)\,dx$ (분포를 다시 구할 필요 없음)`, w:''},
    {n:'꼬리 합', f:R`비음 정수: $E[X]=\sum_{k\ge1}P(X\ge k)$; 비음 연속: $E[X]=\int_0^\infty P(X>t)\,dt$`, w:R`누적분포·생존함수를 이미 구했을 때.`},
    {n:'지시변수 (선형성)', f:R`$X=\sum I_i$ ⇒ $E[X]=\sum P(A_i)$ (독립 불필요)`, w:R`"맞는 개수", "빈 상자 개수".`},
    {n:'적률생성함수', f:R`$E[X]=M'(0)$, $E[X^2]=M''(0)$`, w:''},
    {n:'조건부', f:R`$E[X]=E[E[X\mid Y]]$`, w:R`단계적 실험.`}
   ]},
  {k:'poisson', nk:true, name:'포아송분포',
   easy:R`단위 시간·공간에 드물게 일어나는 사건의 횟수. 평균과 분산이 같아요.`,
   formal:R`$P(X=k)=\dfrac{e^{-\lambda}\lambda^k}{k!}$, $E=V=\lambda$. $B(n,p)$에서 $n\to\infty$, $np=\lambda$ 고정이면 포아송으로 수렴.`,
   ex:R`한 시간 평균 3명 → 두 시간 동안 0명일 확률 $e^{-6}$.`}
],
'normal/lin':[
  {k:'chitf', nk:true, name:R`카이제곱·$t$·$F$ 분포 (정규표본의 통계량)`,
   easy:R`정규모집단에서 뽑은 표본으로 만든 통계량의 분포예요. 모분산을 모를 때 $t$분포를 써요.`,
   formal:R`$Z^2\sim\chi^2(1)$. $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$, $\bar X$와 $S^2$ 독립. $T=\dfrac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$. $\dfrac{U/r_1}{V/r_2}\sim F(r_1,r_2)$.`,
   ex:R`$n=10$, $s=2$: $\mu$의 95% 신뢰구간 $\bar x\pm t_{0.025}(9)\cdot\frac2{\sqrt{10}}$.`}
],
'normal/ci':[
  {k:'testing', nk:true, name:'가설검정의 기본',
   easy:R`귀무가설을 가정했을 때 관측값이 너무 드물면(기각역) 귀무가설을 버려요.`,
   formal:R`유의수준 $\alpha=P(\text{1종 오류})=P(H_0\text{ 기각}\mid H_0\text{ 참})$, $\beta=P(\text{2종 오류})$, 검정력 $1-\beta$. $p$값 $\le\alpha$이면 기각.`,
   ex:R`$H_0:\mu=50$, $\sigma=10$, $n=25$, $\bar x=54$: $z=\frac{54-50}{2}=2>1.96$ → 유의수준 5%에서 기각 (양측).`,
   tip:R`신뢰구간에 $\mu_0$가 없으면 양측검정에서 기각과 같은 결론.`}
],
'normal/clt':[
  {k:'cheb', nk:true, name:'마르코프·체비셰프 부등식과 큰 수의 법칙',
   easy:R`분포를 몰라도 평균·분산만으로 확률의 상한을 줄 수 있어요.`,
   formal:R`마르코프: $X\ge0$ ⇒ $P(X\ge a)\le\dfrac{E[X]}a$. 체비셰프: $P(|X-\mu|\ge k\sigma)\le\dfrac1{k^2}$. 큰 수의 법칙: $\bar X_n\to\mu$ (확률수렴).`,
   ex:R`$P(|X-\mu|<2\sigma)\ge\frac34$ (어떤 분포든).`}
],
'normal/stat':[
  {k:'estimator', nk:true, name:'불편추정량과 최대가능도추정',
   easy:R`추정량의 평균이 모수와 같으면 불편. 최대가능도는 "관측값이 나올 확률을 가장 크게 하는 모수"예요.`,
   formal:R`$E[\hat\theta]=\theta$ ⇒ 불편. $S^2=\frac1{n-1}\sum(X_i-\bar X)^2$은 $\sigma^2$의 불편추정량. MLE: $L(\theta)=\prod f(x_i;\theta)$ 최대 (보통 $\ln L$ 미분 $=0$).`,
   ex:R`지수(평균 $\theta$): $\ln L=-n\ln\theta-\frac{\sum x_i}\theta$ → $\hat\theta=\bar x$. 베르누이: $\hat p=\bar x$.`}
],
'joint/cond':[
  {k:'bayes', nk:true, name:'전확률 공식과 베이즈 정리',
   easy:R`원인이 여러 갈래일 때 결과의 확률은 갈래별로 더하고, 결과를 보고 원인을 거꾸로 추정할 때 베이즈.`,
   formal:R`$P(B)=\sum_iP(A_i)P(B\mid A_i)$, $P(A_j\mid B)=\dfrac{P(A_j)P(B\mid A_j)}{\sum_iP(A_i)P(B\mid A_i)}$.`,
   ex:R`유병률 1%, 민감도 99%, 위양성 5%: 양성일 때 실제 환자일 확률 $\frac{0.0099}{0.0099+0.0495}=\frac16$.`}
],
'joint/indep':[
  {k:'binormal', nk:true, name:'이변량 정규분포',
   easy:R`결합분포가 정규면 상관계수 $0$ ⇔ 독립. 조건부분포도 정규예요.`,
   formal:R`$(X,Y)$ 이변량 정규: $\rho=0$ ⇔ 독립. $Y\mid X=x\sim N\left(\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X),\ \sigma_Y^2(1-\rho^2)\right)$.`,
   ex:R`$\rho=0.5$, 표준정규 둘: $E[Y\mid X=2]=1$, $V(Y\mid X)=0.75$.`,
   tip:R`"주변분포가 각각 정규"만으로는 $\rho=0$ ⇒ 독립이 성립하지 않아요.`}
],
'joint/ev':[
  {k:'indicator', nk:true, name:'지시변수 기법 (기댓값의 선형성)',
   easy:R`세고 싶은 것을 "각 칸이 맞으면 1"인 변수들의 합으로 쓰면, 서로 독립이 아니어도 기댓값은 그냥 더해져요.`,
   formal:R`$X=\sum_{i=1}^nI_{A_i}$ ⇒ $E[X]=\sum P(A_i)$. 분산은 $V(X)=\sum P(A_i)(1-P(A_i))+2\sum_{i<j}\mathrm{Cov}(I_i,I_j)$.`,
   ex:R`편지 $n$통을 무작위로 넣을 때 맞게 들어간 수의 기댓값 $n\cdot\frac1n=1$. 쿠폰 $n$종 모으기: $n\left(1+\frac12+\cdots+\frac1n\right)$.`}
]
}
};
})();
