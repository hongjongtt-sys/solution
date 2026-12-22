// 이론서 보강 — 해석학
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['해석학'] = {
home:{ mvt:'diff/mvt', ucont:'diff/ivt', ftc:'series/calc', geom:'uniform/ser', termdiff:'uniform/ser' },
merge:{},
more:{
  unif:{ways:[
    {n:'sup 판정 (정의)', f:R`$M_n=\sup_x|f_n(x)-f(x)|\to0$ ⇔ 고른수렴`, w:R`$M_n$을 미분 등으로 직접 구할 수 있을 때.`},
    {n:'점 하나로 부정', f:R`$x_n$을 골라 $|f_n(x_n)-f(x_n)|\not\to0$ ⇒ 고른수렴 아님`, w:R`보통 $x_n=\frac1n$ 같은 "움직이는 점".`},
    {n:'연속성 대우', f:R`$f_n$ 연속, 극한 $f$ 불연속 ⇒ 고른수렴 아님`, w:R`$x^n$ on $[0,1]$.`},
    {n:'적분 극한 불일치', f:R`$\lim\int f_n\ne\int\lim f_n$ ⇒ 고른수렴 아님`, w:R`$n^2xe^{-nx}$ 꼴.`},
    {n:'코시 조건', f:R`$\forall\varepsilon\ \exists N:\ m,n\ge N\Rightarrow\sup|f_n-f_m|<\varepsilon$`, w:R`극한함수를 모를 때.`},
    {n:'디니 정리', f:R`컴팩트 위 연속 $f_n$이 단조로 연속함수 $f$에 점별수렴 ⇒ 고른수렴`, w:R`단조성이 보이면 sup 계산 없이 끝.`}
  ]},
  radius:{ways:[
    {n:'비판정', f:R`$R=\lim\left|\dfrac{a_n}{a_{n+1}}\right|$`, w:R`계승·거듭제곱이 섞일 때.`},
    {n:'근판정 (코시–아다마르)', f:R`$\dfrac1R=\limsup|a_n|^{1/n}$`, w:R`항상 성립. $n$제곱이 보일 때.`},
    {n:'빠진 항이 있을 때', f:R`$\sum a_nx^{2n}$: 일반항 $|a_nx^{2n}|$ 전체에 비판정 → $|x|^2<R'$`, w:R`계수비 공식을 그대로 쓰면 틀림.`},
    {n:'끝점', f:R`$x=\pm R$은 따로: $p$-급수·교대급수·발산판정`, w:''}
  ]},
  absconv:{ways:[
    {n:'발산판정', f:R`$a_n\not\to0$ ⇒ 발산`, w:'가장 먼저.'},
    {n:'비교·극한비교', f:R`$\lim\frac{a_n}{b_n}=c\in(0,\infty)$ ⇒ 같이 수렴·발산`, w:R`$p$-급수 $\sum\frac1{n^p}$ ($p>1$ 수렴)와 비교.`},
    {n:'비판정·근판정', f:R`$\lim|a_{n+1}/a_n|<1$ 또는 $\limsup|a_n|^{1/n}<1$ ⇒ 절대수렴`, w:R`극한이 $1$이면 판정 불가.`},
    {n:'적분판정', f:R`$f$ 양·감소 ⇒ $\sum f(n)$과 $\int_1^\infty f$ 같이 수렴`, w:R`$\sum\frac1{n\ln n}$ 발산.`},
    {n:'교대급수', f:R`$b_n\downarrow0$ ⇒ $\sum(-1)^nb_n$ 수렴`, w:R`절대수렴인지는 따로.`},
    {n:'코시 응집', f:R`$a_n\downarrow$: $\sum a_n$ ⇔ $\sum2^ka_{2^k}$`, w:R`$\ln$이 들어간 급수.`}
  ]},
  taylorrem:{ways:[
    {n:'라그랑주 꼴', f:R`$R_n=\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$`, w:'오차 상한 계산.'},
    {n:'적분 꼴', f:R`$R_n=\dfrac1{n!}\int_a^x f^{(n+1)}(t)(x-t)^n\,dt$`, w:''},
    {n:'급수 수렴 판정', f:R`$|f^{(n)}|\le CM^n$ 이면 테일러급수가 $f$로 수렴`, w:R`$e^x$, $\sin x$.`}
  ]},
  improper:{ways:[
    {n:R`$\int_1^\infty\frac{dx}{x^p}$`, f:R`$p>1$ 수렴`, w:''},
    {n:R`$\int_0^1\frac{dx}{x^p}$`, f:R`$p<1$ 수렴`, w:''},
    {n:'비교·극한비교', f:R`$0\le f\le g$, $\int g$ 수렴 ⇒ $\int f$ 수렴`, w:''},
    {n:'감마함수', f:R`$\Gamma(s)=\int_0^\infty x^{s-1}e^{-x}dx$ ($s>0$ 수렴), $\Gamma(n+1)=n!$, $\Gamma(\frac12)=\sqrt\pi$`, w:''}
  ]}
},
add:{
'uniform/seq':[],
'diff/ivt':[
  {k:'ucontways', nk:true, name:'고른연속 판정 모음',
   easy:R`"한 $\delta$로 모든 점에서 통한다"가 고른연속. 판정 방법을 상황별로 골라요.`,
   ways:[
    {n:'하이네–칸토어', f:R`닫힌 유계 구간(컴팩트)에서 연속 ⇒ 고른연속`, w:''},
    {n:'립시츠', f:R`$|f(x)-f(y)|\le L|x-y|$ ⇒ 고른연속`, w:R`도함수가 유계면 평균값 정리로 립시츠.`},
    {n:'수열로 부정', f:R`$x_n-y_n\to0$인데 $|f(x_n)-f(y_n)|\not\to0$ ⇒ 고른연속 아님`, w:R`$x^2$ on $\mathbb R$: $x_n=n+\frac1n$, $y_n=n$.`},
    {n:'끝점 극한', f:R`$f$가 $(a,b)$에서 연속이고 양 끝 극한이 존재 ⇔ 고른연속`, w:R`$\sin\frac1x$ on $(0,1)$ 아님, $x\sin\frac1x$ 맞음.`}
   ]},
  {k:'extthm', nk:true, name:'최대·최소 정리와 연속함수의 상',
   easy:R`닫힌 유계 구간 위 연속함수는 최댓값·최솟값을 가져요. 열린 구간이나 불연속이면 깨질 수 있어요.`,
   formal:R`$f:[a,b]\to\mathbb R$ 연속 ⇒ $f([a,b])=[m,M]$ (최대·최소·중간값 모두 달성). 일반적으로 컴팩트의 연속상은 컴팩트.`,
   ex:R`$f(x)=x$ on $(0,1)$: 최대 없음. $\frac1x$ on $(0,1]$: 유계 아님.`},
  {k:'discont', nk:true, name:'불연속점의 분류와 단조함수',
   easy:R`불연속은 제거가능·도약·본질적 세 종류. 단조함수는 도약 불연속만 가지며 그 점은 많아야 가산개.`,
   formal:R`단조함수의 불연속점 집합은 가산. 토메 함수 ($x=\frac pq$에서 $\frac1q$, 무리수에서 $0$)는 유리수에서 불연속, 무리수에서 연속.`,
   ex:R`$\sin\frac1x$의 $0$은 본질적 불연속.`}
],
'diff/mvt':[
  {k:'lhopital', nk:true, name:'로피탈 정리',
   easy:R`$\frac00$이나 $\frac\infty\infty$ 꼴이면 분자·분모를 각각 미분한 극한으로 바꿔요. 코시 평균값 정리로 증명해요.`,
   formal:R`$f,g$ 미분가능, $g'\ne0$, $\lim f=\lim g=0$ (또는 $\pm\infty$), $\lim\frac{f'}{g'}=L$ ⇒ $\lim\frac fg=L$.`,
   ex:R`$\lim_{x\to0}\frac{x-\sin x}{x^3}=\lim\frac{1-\cos x}{3x^2}=\frac16$.`,
   tip:R`$\lim\frac{f'}{g'}$이 없다고 $\lim\frac fg$가 없는 건 아님 ($\frac{x+\sin x}x$).`},
  {k:'convex', nk:true, name:'볼록함수와 젠센 부등식',
   easy:R`$f''\ge0$이면 아래로 볼록: 현이 그래프 위에 있어요. 평균의 함숫값 ≤ 함숫값의 평균.`,
   formal:R`$f(tx+(1-t)y)\le tf(x)+(1-t)f(y)$. 젠센: $f\left(\sum t_ix_i\right)\le\sum t_if(x_i)$ ($t_i\ge0$, $\sum t_i=1$).`,
   ex:R`$-\ln$ 볼록 → 산술–기하 평균 부등식.`}
],
'diff/logic':[
  {k:'epsdelta', nk:true, name:R`$\varepsilon$-$N$, $\varepsilon$-$\delta$ 증명 템플릿`,
   easy:R`"임의의 $\varepsilon$에 대해 $N$(또는 $\delta$)을 찾아 준다"는 틀을 그대로 쓰면 서술형 절반은 확보.`,
   ways:[
    {n:'수열 극한', f:R`$\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |a_n-L|<\varepsilon$`, w:R`$|a_n-L|\le\frac Cn$로 정리 후 $N>\frac C\varepsilon$.`},
    {n:'함수 극한·연속', f:R`$\forall\varepsilon\ \exists\delta:\ 0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon$`, w:R`$\delta=\min\{1,\ \cdot\}$로 다른 인수를 먼저 묶기.`},
    {n:'부정', f:R`$\exists\varepsilon_0\ \forall N\ \exists n\ge N:\ |a_n-L|\ge\varepsilon_0$`, w:'수렴하지 않음·고른수렴 아님을 보일 때.'}
   ]},
  {k:'complete', nk:true, name:'실수의 완비성: 동치인 공리들',
   easy:R`실수의 "빈틈 없음"을 말하는 여러 정리는 서로 동치예요. 하나를 공리로 두면 나머지가 증명돼요.`,
   ways:[
    {n:'상한 공리', f:R`위로 유계인 공집합 아닌 집합은 상한을 가진다`, w:''},
    {n:'단조수렴 정리', f:R`유계 단조수열은 수렴`, w:''},
    {n:'축소구간 정리', f:R`$[a_n,b_n]$이 줄어들면 교집합이 공집합 아님`, w:''},
    {n:'볼차노–바이어슈트라스', f:R`유계수열은 수렴하는 부분수열을 가진다`, w:''},
    {n:'코시 완비성', f:R`코시수열은 수렴`, w:R`$\mathbb Q$에서는 모두 거짓.`}
   ]}
],
'series/power':[
  {k:'taylortable', nk:true, name:'주요 매클로린 급수와 수렴 범위',
   easy:R`기본 급수 몇 개만 알면 치환·미분·적분으로 대부분 만들어져요.`,
   ways:[
    {n:R`$\frac1{1-x}$`, f:R`$\sum x^n$, $|x|<1$`, w:''},
    {n:R`$e^x$`, f:R`$\sum\frac{x^n}{n!}$, 모든 $x$`, w:''},
    {n:R`$\sin x$, $\cos x$`, f:R`$\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$, $\sum\frac{(-1)^nx^{2n}}{(2n)!}$`, w:''},
    {n:R`$\ln(1+x)$`, f:R`$\sum\frac{(-1)^{n+1}x^n}n$, $-1<x\le1$`, w:R`$x=1$: $\ln2=1-\frac12+\frac13-\cdots$`},
    {n:R`$\arctan x$`, f:R`$\sum\frac{(-1)^nx^{2n+1}}{2n+1}$, $|x|\le1$`, w:R`$x=1$: $\frac\pi4$.`},
    {n:R`$(1+x)^\alpha$`, f:R`$\sum\binom\alpha nx^n$, $|x|<1$`, w:''}
   ]},
  {k:'abel', nk:true, name:'아벨 정리 (끝점에서의 연속)',
   easy:R`거듭제곱급수가 끝점에서도 수렴하면, 그 끝점까지 합함수가 연속이에요. 그래서 끝점 값은 극한으로 구해요.`,
   formal:R`$\sum a_nR^n$ 수렴 ⇒ $\lim_{x\to R^-}\sum a_nx^n=\sum a_nR^n$.`,
   ex:R`$\arctan x$ 급수에서 $x\to1^-$ → $1-\frac13+\frac15-\cdots=\frac\pi4$.`}
],
'series/conv':[
  {k:'contractive', nk:true, name:'축약수열 (점화식 수열의 수렴 판정)',
   easy:R`이웃한 항의 차이가 매번 일정 비율($0<C<1$) 이하로 줄어들면, 단조가 아니어도 그 수열은 수렴해요.`,
   formal:R`$0<C<1$인 $C$가 있어 모든 $n$에 대해 $|x_{n+2}-x_{n+1}|\le C|x_{n+1}-x_n|$이면 $(x_n)$을 **축약수열**이라 한다. 축약수열은 **코시 수열**이므로 수렴한다. 극한 $x$에 대해 $|x-x_n|\le\dfrac{C^{n-1}}{1-C}|x_2-x_1|$, $|x-x_n|\le\dfrac C{1-C}|x_n-x_{n-1}|$.`,
   ex:R`$x_{n+1}=\frac1{2+x_n}$, $x_1=1$: $|x_{n+2}-x_{n+1}|=\frac{|x_{n+1}-x_n|}{(2+x_{n+1})(2+x_n)}\le\frac14|x_{n+1}-x_n|$ → 수렴, 극한 $\sqrt2-1$.`,
   tip:R`$x_{n+1}=f(x_n)$에서 $|f'|\le C<1$이면 평균값 정리로 축약수열 (축소사상 원리). 진동하는 점화식 수열은 단조수렴정리 대신 이것으로.`},
  {k:'limits', nk:true, name:'꼭 알아야 할 극한값',
   easy:R`비교·조임에 쓰는 기준 극한들이에요.`,
   ways:[
    {n:'자연상수', f:R`$\left(1+\frac1n\right)^n\to e$, $\left(1+\frac xn\right)^n\to e^x$`, w:''},
    {n:'거듭제곱근', f:R`$n^{1/n}\to1$, $a^{1/n}\to1$ $(a>0)$`, w:''},
    {n:'증가 속도', f:R`$\ln n\ll n^p\ll a^n\ll n!\ll n^n$ ($p>0$, $a>1$)`, w:R`$\frac{a^n}{n!}\to0$, $\frac{\ln n}{n^p}\to0$.`},
    {n:'스털링', f:R`$n!\sim\sqrt{2\pi n}\left(\frac ne\right)^n$`, w:''}
   ]},
  {k:'rearrange', nk:true, name:'절대수렴과 재배열 (리만 재배열 정리)',
   easy:R`절대수렴하면 순서를 바꿔도 합이 같아요. 조건수렴이면 순서를 바꿔 아무 값이나 만들 수 있어요.`,
   formal:R`$\sum|a_n|<\infty$ ⇒ 모든 재배열의 합 동일. 조건수렴 ⇒ 임의의 $L\in[-\infty,\infty]$로 재배열 가능.`,
   ex:R`$1-\frac12+\frac13-\cdots=\ln2$를 양수 2개·음수 1개 순으로 바꾸면 $\frac32\ln2$.`},
  {k:'limsup', nk:true, name:'상극한·하극한',
   easy:R`수열이 "결국 머무는 값들" 중 가장 큰 것과 작은 것. 같으면 수렴해요.`,
   formal:R`$\limsup a_n=\lim_{n\to\infty}\sup_{k\ge n}a_k$ = 부분수열 극한의 최댓값. $a_n$ 수렴 ⇔ $\limsup=\liminf$ (유한).`,
   ex:R`$a_n=(-1)^n+\frac1n$: $\limsup=1$, $\liminf=-1$.`}
],
'series/calc':[
  {k:'integrable', nk:true, name:'리만 적분가능성 판정 모음',
   easy:R`연속이거나 단조면 적분가능. 불연속점이 "아주 적으면" 괜찮고, 모든 점에서 불연속이면 불가능.`,
   ways:[
    {n:'연속', f:R`$[a,b]$에서 연속 ⇒ 적분가능`, w:''},
    {n:'단조', f:R`$[a,b]$에서 단조 ⇒ 적분가능`, w:R`불연속점이 가산 개라도 OK.`},
    {n:'유계 + 불연속점 측도 0', f:R`유계이고 불연속점 집합의 측도가 $0$ ⇔ 적분가능 (르베그)`, w:R`불연속점이 유한·가산이면 해당.`},
    {n:'다르부 판정', f:R`$\forall\varepsilon\ \exists P:\ U(f,P)-L(f,P)<\varepsilon$`, w:'정의로 증명할 때.'},
    {n:'반례', f:R`디리클레 함수 $1_{\mathbb Q}$: 상합 $1$, 하합 $0$ → 적분 불가`, w:R`토메 함수는 적분가능 (값 $0$).`}
   ]}
]
}
};
})();
