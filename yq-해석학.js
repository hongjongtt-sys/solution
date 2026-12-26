// 예상문항 — 해석학 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['해석학'] || {};
window.YQ = window.YQ || {};
window.YQ['해석학'] = [

// ═════════════ 고른수렴 › 함수열 ═════════════
{cat:'uniform', sub:'seq', kind:'기입형', pts:2, cards:[],
 title:R`$f_n(x)=\frac{nx}{1+n^2x^2}$의 $\sup|f_n|$의 극한`,
 problem:R`구간 $[0,1]$에서 정의된 함수열 $f_n(x)=\dfrac{nx}{1+n^2x^2}$에 대하여 $\displaystyle\lim_{n\to\infty}\sup_{x\in[0,1]}|f_n(x)|$의 값을 구하시오. [2점]`,
 idea:R`$t=nx$로 두면 $\frac{t}{1+t^2}$, 최댓값 $\frac12$ ($t=1$, 곧 $x=\frac1n\in[0,1]$). 모든 $n$에서 sup이 $\frac12$ → 극한 $\frac12$ (점별극한 0으로 **고른수렴하지 않음**).`,
 flow:[{k:'calc',t:'t = nx: t/(1+t²)',d:''},{k:'calc',t:'최대 1/2 (t=1 ⟺ x=1/n)',d:''},{k:'goal',t:'1/2',d:'≠ 0 → 고른수렴 아님'}],
 concepts:[C.unif],
 methods:[
  {name:'치환으로 최댓값', steps:[
   {t:'최댓값', b:R`$t=nx$로 놓고 $g(t)=\dfrac{t}{1+t^2}$라 하면 $g'(t)=\dfrac{1-t^2}{(1+t^2)^2}$이므로 $g$는 $t\ge0$에서 $t=1$일 때 최댓값 $\frac12$를 가진다. $x=\frac1n\in[0,1]$이므로 $\sup_{[0,1]}|f_n|=\frac12$이다.`},
   {t:'답', b:R`모든 $n$에 대하여 $\sup_{[0,1]}|f_n|=\frac12$이므로 구하는 극한값은 $\frac12$이다.`, why:R`점별극한은 $f(x)=0$이지만 $\sup|f_n-f|\not\to0$ → 고른수렴하지 않아요. 이 값이 바로 고른수렴 판정의 핵심 수치예요.`}
  ]},
  {name:'산술–기하 부등식', steps:[
   {t:'부등식', b:R`산술–기하 평균 부등식에 의하여 $1+n^2x^2\ge2nx$이므로 $f_n(x)\le\frac12$이고, 등호는 $nx=1$일 때 성립한다. 따라서 $\sup|f_n|=\frac12$이다.`}
  ]}
 ],
 answer:R`$\dfrac12$`,
 check:[R`최대가 되는 $x=\frac1n$이 구간 안에 있는지 꼭 확인.`],
 traps:[R`점별극한이 0이라 답을 0으로 쓰기 쉬워요. 묻는 건 sup의 극한.`]},

{cat:'uniform', sub:'seq', kind:'서술형', pts:4, cards:[],
 title:R`$f_n(x)=nxe^{-nx^2}$: 점별극한, 적분의 극한, 고른수렴 여부`,
 problem:R`구간 $[0,1]$에서 함수열 $f_n(x)=nxe^{-nx^2}$을 정의하자. 다음 물음에 답하시오. [4점]

(1) $\{f_n\}$의 점별극한 $f$를 구하고, $\displaystyle\lim_{n\to\infty}\int_0^1f_n(x)\,dx$를 구하시오.
(2) $\{f_n\}$이 $[0,1]$에서 $f$로 고른수렴하지 않음을 보이시오.`,
 idea:R`점별극한 0인데 $\int_0^1f_n=\frac{1-e^{-n}}2\to\frac12\ne0=\int f$. 고른수렴이면 적분과 극한을 바꿀 수 있으므로 **대우**로 고른수렴 아님(또는 $\sup=\sqrt{n/2}\,e^{-1/2}\to\infty$).`,
 flow:[{k:'calc',t:'x > 0: nxe^{−nx²} → 0, x = 0: 0',d:''},{k:'calc',t:'∫₀¹ f_n = (1 − e⁻ⁿ)/2 → 1/2',d:''},{k:'thm',t:'고른수렴 ⇒ ∫ lim = lim ∫',d:'대우'},{k:'goal',t:'1/2 ≠ 0 → 고른수렴 아님',d:''}],
 concepts:[C.unif, C.intlim],
 methods:[
  {name:'적분 교환의 대우', steps:[
   {t:'(1) 점별극한', b:R`(1) $x=0$이면 $f_n(0)=0$이다. $x>0$이면 $nxe^{-nx^2}=\dfrac{nx}{e^{nx^2}}\to0$이다(지수함수가 다항식보다 빠르게 증가한다). 따라서 점별극한은 $f\equiv0$이다.`},
   {t:'(1) 적분', b:R`$$\int_0^1nxe^{-nx^2}dx=\left[-\tfrac12e^{-nx^2}\right]_0^1=\dfrac{1-e^{-n}}{2}\to\dfrac12$$이다.`},
   {t:'(2)', b:R`(2) $\{f_n\}$이 $[0,1]$에서 고른수렴한다면 적분과 극한의 순서를 바꿀 수 있으므로 $\lim\int_0^1f_n=\int_0^1f=0$이어야 한다. 그러나 (1)에서 이 극한은 $\frac12\ne0$이므로 모순이다. 따라서 고른수렴하지 않는다.`, why:R`'고른수렴 ⇒ 적분과 극한 교환'의 대우를 쓰는 전형적 방법이에요. 계산이 하나로 끝나요.`}
  ]},
  {name:'sup 직접 계산 (2)', steps:[
   {t:'최댓값', b:R`$f_n'(x)=ne^{-nx^2}(1-2nx^2)=0$에서 $x=\frac1{\sqrt{2n}}$이고, 이때 $f_n=\sqrt{\tfrac n2}\,e^{-1/2}\to\infty$이다. 따라서 $\sup|f_n-0|$은 0으로 수렴하지 않으므로 고른수렴하지 않는다.`}
  ]}
 ],
 answer:R`(1) $f\equiv0$, $\dfrac12$ (2) $\lim\int f_n=\frac12\ne0=\int f$이므로 고른수렴 아님`,
 half:[R`**점별극한 0**과 **$\int f_n=\frac{1-e^{-n}}2$**.`, R`**적분 교환 정리의 대우** 또는 **sup 발산**.`],
 traps:[R`'적분 극한이 다르면 점별수렴도 안 한다'는 틀려요. 점별수렴은 해요.`]},

// ═════════════ 고른수렴 › 함수항 급수 ═════════════
{cat:'uniform', sub:'ser', kind:'기입형', pts:2, cards:[],
 title:R`$f(x)=\sum\frac{\sin nx}{n^3}$의 $f'(0)$`,
 problem:R`$f(x)=\displaystyle\sum_{n=1}^{\infty}\frac{\sin nx}{n^3}$일 때, $f'(0)$의 값을 구하시오. (단, $\displaystyle\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}{6}$) [2점]`,
 idea:R`도함수 급수 $\sum\frac{\cos nx}{n^2}$가 $M_n=\frac1{n^2}$로 **고른수렴** → 항별미분 가능 → $f'(0)=\sum\frac1{n^2}=\frac{\pi^2}6$.`,
 flow:[{k:'thm',t:'M-판정: |cos nx / n²| ≤ 1/n²',d:''},{k:'thm',t:'항별미분 정리',d:''},{k:'goal',t:'f′(0) = π²/6',d:''}],
 concepts:[C.mtest, C.termdiff],
 methods:[
  {name:'항별미분', steps:[
   {t:'조건', b:R`$\sum\frac{\sin nx}{n^3}$은 $x=0$에서 수렴한다. 또 $\left|\frac{\cos nx}{n^2}\right|\le\frac1{n^2}$이고 $\sum\frac1{n^2}<\infty$이므로 바이어슈트라스 M-판정법에 의하여 $\sum\frac{\cos nx}{n^2}$는 $\mathbb R$에서 고른수렴한다. 따라서 항별 미분 정리를 적용할 수 있다.`, why:R`항별미분은 '도함수들의 급수'가 고르게 수렴해야 해요. 원래 급수의 고른수렴만으로는 부족해요.`},
   {t:'계산', b:R`항별 미분 정리에 의하여 $f'(x)=\sum\frac{\cos nx}{n^2}$이므로 $f'(0)=\sum\frac1{n^2}=\frac{\pi^2}{6}$이다.`}
  ]}
 ],
 answer:R`$\dfrac{\pi^2}{6}$`,
 check:[R`도함수 급수가 고른수렴하는지 근거를 확인.`],
 traps:[R`$\sum\frac{\sin nx}{n}$ 꼴이면 항별미분이 안 돼요(도함수 급수 발산).`]},

{cat:'uniform', sub:'ser', kind:'서술형', pts:4, cards:[],
 title:R`$\sum x^n(1-x)$: $[0,1]$에서는 고른수렴하지 않고 $[0,a]$에서는 고른수렴`,
 problem:R`$g(x)=\displaystyle\sum_{n=0}^{\infty}x^n(1-x)$에 대하여 다음 물음에 답하시오. [4점]

(1) $[0,1]$의 각 점에서 $g(x)$의 값을 구하고, 이 급수가 $[0,1]$에서 고른수렴하지 않음을 보이시오.
(2) $0<a<1$일 때 이 급수가 $[0,a]$에서 고른수렴함을 보이시오.`,
 idea:R`부분합 $S_N=1-x^{N+1}$ → $g=1$ ($0\le x<1$), $g(1)=0$. 연속함수의 고른극한은 연속인데 $g$는 불연속 → 고른수렴 아님. $[0,a]$에서는 $|g-S_N|=x^{N+1}\le a^{N+1}\to0$.`,
 flow:[{k:'calc',t:'S_N = 1 − x^{N+1} (망원)',d:''},{k:'calc',t:'g = 1 (x<1), g(1) = 0',d:''},{k:'thm',t:'연속함수의 고른극한은 연속',d:'대우'},{k:'calc',t:'[0,a]: sup |g − S_N| = a^{N+1} → 0',d:''},{k:'goal',t:'',d:''}],
 concepts:[C.unifcont, C.geom, C.unif],
 methods:[
  {name:'부분합 직접 계산', steps:[
   {t:'(1) 부분합', b:R`(1) 부분합은 $S_N(x)=\sum_{n=0}^N(x^n-x^{n+1})=1-x^{N+1}$이다. 따라서 $0\le x<1$이면 $g(x)=1$이고, $x=1$이면 모든 항이 0이므로 $g(1)=0$이다.`},
   {t:'(1) 고른수렴 아님', b:R`각 $S_N$은 다항식이므로 연속이다. 급수가 고른수렴한다면 그 합 $g$도 연속이어야 하는데, $g$는 $x=1$에서 불연속이므로 모순이다. 따라서 이 급수는 $[0,1]$에서 고른수렴하지 않는다.`},
   {t:'(2)', b:R`(2) $x\in[0,a]$이면 $|g(x)-S_N(x)|=x^{N+1}\le a^{N+1}\to0$이다. 이 상한은 $x$에 무관하므로 급수는 $[0,a]$에서 고른수렴한다.`, why:R`고른수렴은 '$x$에 상관없는 하나의 상한이 0으로 가는가'예요. 끝점 1에서 떨어지면 그런 상한을 잡을 수 있어요.`}
  ]},
  {name:'sup로 보기 (1)', steps:[
   {t:'sup', b:R`$[0,1)$에서 $\sup|g-S_N|=\sup x^{N+1}=1$이므로 0으로 수렴하지 않고, 따라서 고른수렴하지 않는다.`}
  ]}
 ],
 answer:R`(1) $g=1\ (0\le x<1)$, $g(1)=0$, 극한이 불연속이므로 고른수렴 아님 (2) $\sup_{[0,a]}|g-S_N|=a^{N+1}\to0$`,
 half:[R`**$S_N=1-x^{N+1}$** 계산.`, R`**고른극한은 연속** 대우 / **$a^{N+1}$ 상한**.`],
 traps:[R`M-판정으로 $[0,1]$에서 $|x^n(1-x)|\le\frac{1}{n+1}$ 같은 상한을 잡으면 $\sum\frac1{n+1}$이 발산해서 판정이 안 돼요.`]},

// ═════════════ 미분·연속성 › 연속·중간값·최대최소 ═════════════
{cat:'diff', sub:'ivt', kind:'기입형', pts:2, cards:['ucontways'],
 title:R`고른연속인 함수 고르기`,
 problem:R`다음 중 주어진 정의역에서 고른연속(평등연속, uniformly continuous)인 함수만을 있는 대로 고르시오. [2점]

ㄱ. $f(x)=\sqrt{x}$, $x\in[0,\infty)$
ㄴ. $g(x)=x^2$, $x\in\mathbb{R}$
ㄷ. $h(x)=\sin\dfrac1x$, $x\in(0,1)$
ㄹ. $k(x)=x\sin\dfrac1x$, $x\in(0,1)$`,
 idea:R`ㄱ: $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$ → 고른연속. ㄴ: 기울기 무한 → 아님. ㄷ: 0 근처 진동, 연속 확장 불가 → 아님. ㄹ: $[0,1]$로 연속 확장 → 콤팩트 → 고른연속.`,
 flow:[{k:'thm',t:'유계 열린구간: 끝점까지 연속 확장 ⟺ 고른연속',d:''},{k:'calc',t:'ㄱ √|x−y| 부등식 / ㄴ x_n = n, y_n = n+1/n',d:''},{k:'calc',t:'ㄷ 극한 없음 / ㄹ x→0 극한 0',d:''},{k:'goal',t:'ㄱ, ㄹ',d:''}],
 concepts:[C.ucont, C.lips],
 methods:[
  {name:'판정 모음 적용', steps:[
   {t:'ㄱ', b:R`ㄱ: $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$이므로 임의의 $\varepsilon>0$에 대하여 $\delta=\varepsilon^2$으로 택하면 된다. 따라서 $f$는 고른연속이다.`, why:R`$\sqrt x$는 0에서 기울기가 무한이라 립시츠는 아니지만 고른연속이에요.`},
   {t:'ㄴ', b:R`ㄴ: $x_n=n,\ y_n=n+\frac1n$이라 하면 $|x_n-y_n|\to0$이지만 $|g(x_n)-g(y_n)|=2+\frac1{n^2}\ge2$이다. 따라서 $g$는 고른연속이 아니다.`},
   {t:'ㄷ', b:R`ㄷ: $x_n=\frac{1}{2n\pi+\pi/2}$, $y_n=\frac{1}{2n\pi}$이라 하면 $|x_n-y_n|\to0$이지만 $|h(x_n)-h(y_n)|=1$이다. 따라서 $h$는 고른연속이 아니다.`},
   {t:'ㄹ', b:R`ㄹ: $x\to0^+$일 때 $|x\sin\frac1x|\le x\to0$이므로 $k(0)=0$으로 정의하면 $k$는 $[0,1]$에서 연속이다(1에서는 $k(1)=\sin1$). 컴팩트 집합 위의 연속함수는 고른연속이므로 $k$는 $(0,1)$에서 고른연속이다. 따라서 답은 ㄱ, ㄹ이다.`}
  ]}
 ],
 answer:R`ㄱ, ㄹ`,
 check:[R`유계인 열린구간에서는 '끝점 극한이 존재 ⟺ 고른연속'.`],
 traps:[R`ㄱ을 '정의역이 무한하니 아니다'로 판단하기 쉬워요. 무한 구간이어도 고른연속일 수 있어요.`]},

{cat:'diff', sub:'ivt', kind:'서술형', pts:4, cards:['discont'],
 title:R`토메 함수: 무리수에서 연속, 유리수에서 불연속`,
 problem:R`함수 $f:(0,1)\to\mathbb{R}$를 $x=\dfrac pq$ ($p,q$는 서로소인 자연수)이면 $f(x)=\dfrac1q$, $x$가 무리수이면 $f(x)=0$으로 정의하자. 다음을 보이시오. [4점]

(1) $f$는 $(0,1)$의 모든 유리수에서 불연속이다.
(2) $f$는 $(0,1)$의 모든 무리수에서 연속이다.`,
 idea:R`(1) 유리수 $a$ 근처에 무리수가 조밀 → 함숫값 0으로 다가가는데 $f(a)=\frac1q>0$. (2) $\varepsilon$보다 큰 값 $\frac1q\ge\varepsilon$을 갖는 점은 **유한 개**($q\le\frac1\varepsilon$) → 무리수 $a$에서 그 점들까지 거리의 최솟값을 $\delta$로.`,
 flow:[{k:'thm',t:'무리수·유리수의 조밀성',d:''},{k:'calc',t:'(1) 무리수열 xₙ → a, f(xₙ) = 0 ≠ f(a)',d:''},{k:'calc',t:'(2) {x : f(x) ≥ ε}는 유한집합',d:'q ≤ 1/ε'},{k:'calc',t:'δ = a와 그 유한집합의 최소 거리',d:''},{k:'goal',t:'|x − a| < δ ⇒ f(x) < ε',d:''}],
 concepts:[C.squeeze],
 methods:[
  {name:'수열 판정 + ε-δ', steps:[
   {t:'(1)', b:R`(1) $a=\frac pq$이면 $f(a)=\frac1q>0$이다. 무리수는 조밀하므로 $a$로 수렴하는 무리수열 $x_n$이 존재하고, $f(x_n)=0\to0\ne f(a)$이다. 따라서 $f$는 $a$에서 불연속이다.`, why:R`수열 판정법: $x_n\to a$인데 $f(x_n)\not\to f(a)$인 수열 하나면 불연속이에요.`},
   {t:'(2) 유한성', b:R`(2) $\varepsilon>0$이라 하자. $f(x)\ge\varepsilon$인 것은 $x=\frac pq$이고 $q\le\frac1\varepsilon$인 것과 동치이다. 이러한 분모 $q$는 유한개이고 각 $q$에 대하여 $p<q$인 $p$도 유한개이므로, 집합 $F=\{x\in(0,1)\mid f(x)\ge\varepsilon\}$은 유한집합이다.`},
   {t:'(2) δ 잡기', b:R`무리수 $a$는 $F$에 속하지 않으므로 $\delta=\min\{|a-r|\mid r\in F\}>0$으로 정할 수 있다($F$가 공집합이면 임의의 $\delta$). $|x-a|<\delta$이면 $x\notin F$이므로 $|f(x)-f(a)|=f(x)<\varepsilon$이다. 따라서 $f$는 $a$에서 연속이다.`}
  ]}
 ],
 answer:R`(1) 무리수열 극한 $0\ne\frac1q$ (2) $f\ge\varepsilon$인 점이 유한 개이므로 $\delta$를 잡을 수 있다`,
 half:[R`**(1) 조밀성 + 수열 판정**.`, R`**(2) $\{f\ge\varepsilon\}$이 유한**임을 보이면 절반 이상.`],
 traps:[R`(2)에서 '$x$에 가까운 유리수의 분모가 크다'만 말하면 논증이 부족해요. 유한 집합의 최소 거리로 $\delta$를 명시하세요.`]},

// ═════════════ 미분·연속성 › 미분·평균값 정리 ═════════════
{cat:'diff', sub:'mvt', kind:'기입형', pts:2, cards:['lhopital'],
 title:R`$\lim_{x\to0}\frac{e^x-1-x-\frac{x^2}2}{x^3}$`,
 problem:R`$\displaystyle\lim_{x\to0}\frac{e^x-1-x-\frac{x^2}{2}}{x^3}$의 값을 구하시오. [2점]`,
 idea:R`테일러: $e^x=1+x+\frac{x^2}2+\frac{x^3}6+\cdots$ → $\frac16$. (로피탈 세 번도 가능)`,
 flow:[{k:'calc',t:'e^x − (1 + x + x²/2) = x³/6 + o(x³)',d:''},{k:'goal',t:'1/6',d:''}],
 concepts:[C.taylorrem],
 methods:[
  {name:'테일러 전개', steps:[
   {t:'전개', b:R`$e^x=1+x+\frac{x^2}2+\frac{x^3}6+\frac{x^4}{24}+\cdots$이므로 분자는 $\frac{x^3}6+\frac{x^4}{24}+\cdots$이다. 이를 $x^3$으로 나누고 $x\to0$으로 보내면 극한값은 $\frac16$이다.`}
  ]},
  {name:'로피탈', steps:[
   {t:'세 번', b:R`$\frac00$ 꼴이므로 로피탈 정리를 세 번 적용하면 $\frac{e^x-1-x}{3x^2}$, $\frac{e^x-1}{6x}$, $\frac{e^x}{6}$이 되고, 극한값은 $\frac16$이다.`, why:R`매번 $\frac00$ 꼴인지 확인한 뒤 미분해야 해요.`}
  ]}
 ],
 answer:R`$\dfrac16$`,
 check:[R`로피탈은 매 단계 $\frac00$ 확인.`],
 traps:[R`분모 $x^3$의 미분을 $3x^2\to6x\to6$으로 정확히.`]},

{cat:'diff', sub:'mvt', kind:'서술형', pts:4, cards:['convex'],
 title:R`젠센 부등식으로 산술–기하 부등식, 그리고 최솟값`,
 problem:R`다음 물음에 답하시오. [4점]

(1) $\varphi(x)=-\ln x\ (x>0)$가 볼록함수임을 보이고, 젠센 부등식을 이용하여 양수 $a,b,c$에 대해 $\dfrac{a+b+c}{3}\ge\sqrt[3]{abc}$임을 보이시오.
(2) 양수 $x,y,z$가 $xyz=8$을 만족할 때 $x+y+z$의 최솟값을 구하시오.`,
 idea:R`$\varphi''=\frac1{x^2}>0$ → 볼록. 젠센: $\varphi\left(\frac{a+b+c}3\right)\le\frac{\varphi(a)+\varphi(b)+\varphi(c)}3$ → 로그로 정리하면 산술–기하. (2) $x+y+z\ge3\sqrt[3]{8}=6$, 등호 $x=y=z=2$.`,
 flow:[{k:'calc',t:'φ″(x) = 1/x² > 0 → 볼록',d:''},{k:'thm',t:'젠센: φ(평균) ≤ φ의 평균',d:''},{k:'calc',t:'−ln(평균) ≤ −(ln a + ln b + ln c)/3',d:''},{k:'goal',t:'산술 ≥ 기하, 최솟값 6',d:''}],
 concepts:[C.amgm],
 methods:[
  {name:'젠센 부등식', steps:[
   {t:'(1) 볼록성', b:R`(1) $\varphi'(x)=-\frac1x$, $\varphi''(x)=\frac1{x^2}>0$이므로 $\varphi$는 $(0,\infty)$에서 볼록함수이다.`},
   {t:'(1) 젠센', b:R`젠센 부등식을 $\varphi$에 적용하면
$$-\ln\dfrac{a+b+c}3\le\dfrac{-\ln a-\ln b-\ln c}{3}=-\ln\sqrt[3]{abc}$$이므로 $\ln\dfrac{a+b+c}3\ge\ln\sqrt[3]{abc}$이다. $\ln$은 증가함수이므로 $\dfrac{a+b+c}{3}\ge\sqrt[3]{abc}$이다.`, why:R`볼록함수는 '평균의 함숫값 ≤ 함숫값의 평균'이에요. $-\ln$을 쓰면 부등호가 원하는 방향으로 뒤집혀요.`},
   {t:'(2)', b:R`(2) (1)에 의하여 $\frac{x+y+z}3\ge\sqrt[3]{8}=2$이므로 $x+y+z\ge6$이고, 등호는 $x=y=z=2$일 때 성립한다. 따라서 최솟값은 $6$이다.`}
  ]}
 ],
 answer:R`(1) $\varphi''>0$, 젠센으로 증명 (2) $6$`,
 half:[R`**$\varphi''=\frac1{x^2}>0$**과 **젠센 부등식의 식**.`, R`**등호 조건 $x=y=z=2$** 확인.`],
 traps:[R`최솟값은 '등호가 실제로 성립함'까지 보여야 해요.`]},

// ═════════════ 미분·연속성 › 명제와 증명 ═════════════
{cat:'diff', sub:'logic', kind:'기입형', pts:2, cards:['epsdelta'],
 title:R`$\lim_{x\to2}x^2=4$의 $\varepsilon$-$\delta$ 증명에서 $\delta=\min(1,\varepsilon/k)$`,
 problem:R`$\displaystyle\lim_{x\to2}x^2=4$를 $\varepsilon$-$\delta$ 논법으로 증명할 때, 임의의 $\varepsilon>0$에 대하여 $\delta=\min\left(1,\dfrac{\varepsilon}{k}\right)$로 택하면 $0<|x-2|<\delta$일 때 $|x^2-4|<\varepsilon$이 항상 성립하도록 하는 자연수 $k$의 최솟값을 구하시오. [2점]`,
 idea:R`$|x^2-4|=|x-2||x+2|$. $|x-2|<1$이면 $1<x<3$ → $|x+2|<5$ → $|x^2-4|<5\delta\le\varepsilon$ → $k=5$. ($k=4$이면 $x$가 3 근처에서 깨짐)`,
 flow:[{k:'calc',t:'|x² − 4| = |x − 2||x + 2|',d:''},{k:'calc',t:'|x − 2| < 1 → |x + 2| < 5',d:''},{k:'goal',t:'k = 5',d:''}],
 concepts:[],
 methods:[
  {name:'인수 묶어 누르기', steps:[
   {t:'상한', b:R`$\delta\le1$이므로 $|x-2|<1$이면 $|x+2|<5$이고, $|x^2-4|=|x-2||x+2|<5|x-2|<5\cdot\frac{\varepsilon}{k}$이다. 따라서 $k\ge5$이면 $|x^2-4|<\varepsilon$이 항상 성립한다.`},
   {t:'최소성', b:R`$k=4$이면 $\varepsilon=4$일 때 $\delta=1$이고, $x=2.9$에서 $|x^2-4|=4.41>4$이므로 성립하지 않는다. 따라서 $k$의 최솟값은 $5$이다.`, why:R`'항상 성립'이므로 반례 하나로 $k=4$를 배제해요.`}
  ]}
 ],
 answer:R`$5$`,
 check:[R`$\delta$의 1은 '$x$를 2 근처에 묶어 두는' 역할.`],
 traps:[R`$|x+2|$를 $4$로 보고 $k=4$라 하면 틀려요($x$는 2보다 클 수 있음).`]},

{cat:'diff', sub:'logic', kind:'서술형', pts:4, cards:['complete'],
 title:R`$\mathbb Q$는 완비가 아님, 단조수렴정리로 $a_{n+1}=\sqrt{2+a_n}$의 극한`,
 problem:R`다음 물음에 답하시오. [4점]

(1) 집합 $A=\{x\in\mathbb{Q}\mid x^2<2\}$는 위로 유계이지만 $\mathbb{Q}$ 안에 최소상계(상한)를 갖지 않음을 설명하시오.
(2) $a_1=1$, $a_{n+1}=\sqrt{2+a_n}$으로 정의된 수열이 수렴함을 보이고 그 극한을 구하시오.`,
 idea:R`(1) $\sup A=\sqrt2\notin\mathbb Q$ (유리수 상계 $s$가 있다면 $s^2<2$이면 더 큰 원소, $s^2>2$이면 더 작은 상계가 있음). (2) 귀납법으로 $a_n<2$, 증가 → 단조수렴 → $L=\sqrt{2+L}$ → $L=2$.`,
 flow:[{k:'calc',t:'(1) 유리수 상계 s: s² < 2 또는 s² > 2',d:'둘 다 모순'},{k:'thm',t:'(2) 귀납: a_n < 2, a_n < a_{n+1}',d:''},{k:'thm',t:'단조수렴정리',d:''},{k:'goal',t:'L² = 2 + L → L = 2',d:''}],
 concepts:[C.supp, C.monobd],
 methods:[
  {name:'완비성과 단조수렴', steps:[
   {t:'(1)', b:R`(1) $2$는 $A$의 상계이므로 $A$는 위로 유계이다. $A$가 $\mathbb Q$ 안에 상한 $s$를 가진다고 가정하자. $s^2=2$인 유리수는 없다. $s^2<2$이면 충분히 작은 유리수 $h>0$에 대하여 $(s+h)^2<2$이므로 $s+h\in A$이고, $s$가 상계라는 데 모순이다. $s^2>2$이면 $(s-h)^2>2$인 유리수 $h>0$이 있어 $s-h$가 더 작은 상계가 되므로 최소성에 모순이다. 따라서 $A$는 $\mathbb Q$ 안에 상한을 갖지 않는다.`, why:R`이것이 '실수는 완비, 유리수는 완비가 아니다'의 핵심 예예요.`},
   {t:'(2) 유계', b:R`(2) 귀납법으로 $a_n<2$를 보인다. $a_1=1<2$이고, $a_n<2$이면 $a_{n+1}=\sqrt{2+a_n}<\sqrt4=2$이다.`},
   {t:'(2) 증가', b:R`$a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0$이므로 $a_{n+1}>a_n$이고, $\{a_n\}$은 증가수열이다.`},
   {t:'(2) 극한', b:R`$\{a_n\}$은 위로 유계인 증가수열이므로 단조수렴 정리에 의하여 수렴한다. 극한을 $L$이라 하면 $L=\sqrt{2+L}$이므로 $L^2-L-2=0$이고, $L\ge1>0$이므로 $L=2$이다.`}
  ]}
 ],
 answer:R`(1) 상한 후보 $\sqrt2$가 유리수가 아님 (2) 단조증가·유계, 극한 $2$`,
 half:[R`**(1) 두 경우로 모순**.`, R`**(2) 유계·증가를 귀납으로** 보이고 **$L=\sqrt{2+L}$**.`],
 traps:[R`(2)에서 수렴을 보이지 않고 바로 $L=\sqrt{2+L}$를 풀면 감점(존재가 먼저).`]},

// ═════════════ 급수·수렴반경 › 거듭제곱급수 ═════════════
{cat:'series', sub:'power', kind:'기입형', pts:2, cards:['taylortable'],
 title:R`$\sum\frac{n!}{n^n}x^n$의 수렴반경`,
 problem:R`거듭제곱급수 $\displaystyle\sum_{n=1}^{\infty}\frac{n!}{n^n}x^n$의 수렴반경을 구하시오. [2점]`,
 idea:R`비판정: $\frac{a_{n+1}}{a_n}=\left(\frac{n}{n+1}\right)^n\to\frac1e$ → $R=e$.`,
 flow:[{k:'calc',t:'a_{n+1}/a_n = (n/(n+1))ⁿ',d:''},{k:'calc',t:'→ 1/e',d:''},{k:'goal',t:'R = e',d:''}],
 concepts:[C.radius],
 methods:[
  {name:'비판정', steps:[
   {t:'비', b:R`$a_n=\frac{n!}{n^n}$이라 하면
$$\dfrac{a_{n+1}}{a_n}=\dfrac{(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{n!}=\dfrac{n^n}{(n+1)^n}=\left(1+\frac1n\right)^{-n}\to e^{-1}$$이므로 비판정법에 의하여 수렴반경은 $R=\dfrac1{1/e}=e$이다.`}
  ]},
  {name:'근판정', steps:[
   {t:'스털링', b:R`스털링 근사 $n!\approx\sqrt{2\pi n}(n/e)^n$에 의하여 $\sqrt[n]{n!/n^n}\to\frac1e$이므로 근판정법으로도 $R=e$이다.`}
  ]}
 ],
 answer:R`$e$`,
 check:[R`$R=1/\lim|a_{n+1}/a_n|$. 역수를 잊지 않기.`],
 traps:[R`$\frac1e$을 그대로 답으로 쓰는 실수.`]},

{cat:'series', sub:'power', kind:'서술형', pts:4, cards:['abel'],
 title:R`$\sum\frac{(-1)^{n+1}x^n}{n}$의 수렴구간과 아벨 정리로 $\ln2$`,
 problem:R`$f(x)=\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}x^n$에 대하여 다음 물음에 답하시오. [4점]

(1) 이 급수의 수렴구간(끝점 포함 여부까지)을 구하시오.
(2) $|x|<1$에서 $f(x)=\ln(1+x)$임을 보이고, 아벨 정리를 이용하여 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}=\ln2$임을 설명하시오.`,
 idea:R`$R=1$. $x=1$: 교대급수 수렴, $x=-1$: $-\sum\frac1n$ 발산 → $(-1,1]$. 항별미분 $f'=\frac1{1+x}$, $f(0)=0$ → $\ln(1+x)$. $x=1$에서 수렴하므로 아벨 정리로 $f$는 $x\to1^-$에서 연속 → $\ln2$.`,
 flow:[{k:'calc',t:'R = 1',d:''},{k:'calc',t:'x=1 교대급수 수렴, x=−1 조화급수 발산',d:''},{k:'calc',t:"f′(x) = Σ(−x)^{n−1} = 1/(1+x)",d:''},{k:'thm',t:'아벨 정리: 끝점에서 수렴 ⇒ 끝점까지 연속',d:''},{k:'goal',t:'(−1,1], ln 2',d:''}],
 concepts:[C.radius, C.pwdiff, C.absconv],
 methods:[
  {name:'항별미분 + 아벨', steps:[
   {t:'(1)', b:R`(1) $\left|\frac{a_{n+1}}{a_n}\right|=\frac{n}{n+1}\to1$이므로 수렴반경은 $R=1$이다. $x=1$이면 $\sum\frac{(-1)^{n+1}}n$은 교대급수 판정법에 의하여 수렴한다. $x=-1$이면 $\sum\frac{(-1)^{n+1}(-1)^n}{n}=-\sum\frac1n$이므로 발산한다. 따라서 수렴구간은 $(-1,1]$이다.`},
   {t:'(2) 함수', b:R`(2) $|x|<1$에서 항별 미분하면 $f'(x)=\sum_{n\ge1}(-1)^{n+1}x^{n-1}=\frac1{1+x}$이고 $f(0)=0$이므로 $f(x)=\ln(1+x)$이다.`, why:R`수렴반경 안에서는 항별미분·항별적분이 자유롭게 돼요.`},
   {t:'(2) 아벨', b:R`급수가 $x=1$에서 수렴하므로 아벨 정리에 의하여
$$\sum_{n=1}^\infty\frac{(-1)^{n+1}}n=\lim_{x\to1^-}f(x)=\lim_{x\to1^-}\ln(1+x)=\ln2$$이다.`}
  ]}
 ],
 answer:R`(1) $(-1,1]$ (2) $f(x)=\ln(1+x)$, 아벨 정리로 $\ln2$`,
 half:[R`**수렴반경 1과 양 끝점 판정**.`, R`**항별미분 → $\ln(1+x)$**와 **아벨 정리 조건(끝점 수렴)**.`],
 traps:[R`'$x=1$을 바로 $\ln(1+x)$에 대입'은 아벨 정리 없이는 근거가 없어요.`]},

// ═════════════ 급수·수렴반경 › 수열·급수의 수렴 ═════════════
{cat:'series', sub:'conv', kind:'기입형', pts:2, cards:['limsup'],
 title:R`$a_n=(-1)^n\left(1+\frac1n\right)+\frac1{2^n}$의 상극한·하극한`,
 problem:R`수열 $a_n=(-1)^n\left(1+\dfrac1n\right)+\dfrac{1}{2^n}$의 상극한 $\limsup a_n$과 하극한 $\liminf a_n$을 각각 구하시오. [2점]`,
 idea:R`짝수항 $\to1$, 홀수항 $\to-1$, 집적값 $\{1,-1\}$ → 상극한 1, 하극한 −1.`,
 flow:[{k:'calc',t:'짝수항 → 1, 홀수항 → −1',d:''},{k:'thm',t:'상극한 = 최대 집적값',d:''},{k:'goal',t:'1, −1',d:''}],
 concepts:[C.subseq, C.cauchyseq],
 methods:[
  {name:'부분수열', steps:[
   {t:'계산', b:R`$a_{2k}=1+\frac1{2k}+\frac1{4^k}\to1$이고 $a_{2k-1}=-1-\frac{1}{2k-1}+\frac{1}{2^{2k-1}}\to-1$이다. 짝수항과 홀수항 부분수열이 $\mathbb N$을 덮으므로 모든 수렴하는 부분수열의 극한은 $\pm1$이고, 따라서 $\limsup a_n=1$, $\liminf a_n=-1$이다.`}
  ]}
 ],
 answer:R`상극한 $1$, 하극한 $-1$`,
 check:[R`$\sup a_n$($=1+\frac12+\frac14$)과 $\limsup$은 달라요.`],
 traps:[R`상한(sup)을 상극한으로 쓰는 실수.`]},

{cat:'series', sub:'conv', kind:'서술형', pts:4, cards:['rearrange'],
 title:R`교대 조화급수의 재배열 $1+\frac13-\frac12+\frac15+\frac17-\frac14+\cdots$`,
 problem:R`교대 조화급수 $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}=\ln2$에 대하여 다음 물음에 답하시오. (단, $H_n=\sum_{k=1}^n\frac1k$이고 $H_n-\ln n$은 수렴한다.) [4점]

(1) 이 급수가 조건수렴함을 보이고, 리만 재배열 정리의 내용을 쓰시오.
(2) 양수 항 두 개, 음수 항 한 개씩 차례로 배열한 급수 $1+\dfrac13-\dfrac12+\dfrac15+\dfrac17-\dfrac14+\cdots$의 합을 구하시오.`,
 idea:R`(1) 교대급수로 수렴, $\sum\frac1n$ 발산 → 조건수렴. 리만: 조건수렴 급수는 재배열로 어떤 실수에도 수렴시키거나 발산시킬 수 있다. (2) $S_{3n}=H_{4n}-\frac12H_{2n}-\frac12H_n\to\ln4-\frac12\ln2=\frac32\ln2$.`,
 flow:[{k:'calc',t:'홀수 역수 2n개 = H_{4n} − ½H_{2n}',d:''},{k:'calc',t:'짝수 역수 n개 = ½Hₙ',d:''},{k:'calc',t:'S_{3n} = H_{4n} − ½H_{2n} − ½Hₙ',d:''},{k:'calc',t:'H_m = ln m + γ + o(1)',d:''},{k:'goal',t:'(3/2) ln 2',d:''}],
 concepts:[C.absconv],
 methods:[
  {name:'조화수로 부분합 표현', steps:[
   {t:'(1)', b:R`(1) 항의 절댓값 $\frac1n$은 감소하면서 0으로 수렴하므로 교대급수 판정법에 의하여 급수는 수렴한다. 그러나 절댓값의 급수 $\sum\frac1n$은 발산하므로 이 급수는 조건수렴한다. **리만 재배열 정리**: 조건수렴하는 급수는 항의 순서를 바꾸어 임의의 실수로 수렴하게 하거나 $\pm\infty$로 발산하게 할 수 있다.`},
   {t:'(2) 부분합', b:R`(2) 재배열한 급수의 처음 $3n$개 항에는 홀수의 역수 $2n$개와 짝수의 역수 $n$개가 있다. $\sum_{k=1}^{2n}\frac1{2k-1}=H_{4n}-\frac12H_{2n}$이고 짝수의 역수의 합은 $\frac12H_n$이므로
$$S_{3n}=H_{4n}-\frac12H_{2n}-\frac12H_n$$이다.`, why:R`$1$부터 $4n$까지의 역수 합에서 짝수 부분 $\frac12H_{2n}$을 빼면 홀수 부분이 남아요.`},
   {t:'(2) 극한', b:R`$H_m=\ln m+\gamma+o(1)$이므로
$$S_{3n}\to\ln4n-\frac12\ln2n-\frac12\ln n=\ln4-\frac12\ln2=\frac32\ln2$$이다. $S_{3n+1}$, $S_{3n+2}$는 $S_{3n}$과 0으로 수렴하는 항만큼 차이 나므로, 급수의 합은 $\frac32\ln2$이다.`}
  ]}
 ],
 answer:R`(1) 조건수렴, 리만 재배열 정리 (2) $\dfrac32\ln2$`,
 half:[R`**조건수렴 근거 + 리만 정리**.`, R`**$S_{3n}=H_{4n}-\frac12H_{2n}-\frac12H_n$**.`],
 traps:[R`$S_{3n}$만 보고 끝내지 말고 나머지 부분합도 같은 극한임을 한 줄 덧붙이기.`]},

// ═════════════ 급수·수렴반경 › 이상적분·급수 계산 ═════════════
{cat:'series', sub:'calc', kind:'기입형', pts:2, cards:[],
 title:R`$\sum\frac{1}{n(n+2)}$`,
 problem:R`급수 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+2)}$의 합을 구하시오. [2점]`,
 idea:R`$\frac1{n(n+2)}=\frac12\left(\frac1n-\frac1{n+2}\right)$ → 망원: $\frac12\left(1+\frac12\right)=\frac34$.`,
 flow:[{k:'calc',t:'부분분수',d:''},{k:'calc',t:'남는 항: 1, 1/2',d:''},{k:'goal',t:'3/4',d:''}],
 concepts:[],
 methods:[
  {name:'망원급수', steps:[
   {t:'부분합', b:R`$\frac1{n(n+2)}=\frac12\left(\frac1n-\frac1{n+2}\right)$이므로 부분합은
$$S_N=\frac12\left(1+\frac12-\frac1{N+1}-\frac1{N+2}\right)\to\frac34$$이다. 따라서 급수의 합은 $\frac34$이다.`}
  ]}
 ],
 answer:R`$\dfrac34$`,
 check:[R`두 칸씩 소거되므로 앞의 두 항이 남아요.`],
 traps:[R`$\frac12$ 계수를 빠뜨리면 $\frac32$.`]},

{cat:'series', sub:'calc', kind:'서술형', pts:4, cards:['integrable'],
 title:R`디리클레 함수는 적분 불가, 단조 계단함수는 적분 가능`,
 problem:R`다음 물음에 답하시오. [4점]

(1) $[0,1]$에서 $D(x)=1\ (x\in\mathbb{Q})$, $D(x)=0\ (x\notin\mathbb{Q})$로 정의된 함수가 리만 적분가능하지 않음을 보이시오.
(2) $[0,1]$에서 $f(0)=0$, $\dfrac1{n+1}<x\le\dfrac1n$이면 $f(x)=\dfrac1n$ ($n=1,2,\dots$)으로 정의된 함수가 리만 적분가능함을 설명하고 $\displaystyle\int_0^1f(x)\,dx$를 구하시오. (단, $\sum\frac1{n^2}=\frac{\pi^2}6$)`,
 idea:R`(1) 모든 분할에서 상합 1, 하합 0. (2) $f$는 **단조증가** → 적분가능 (불연속점 가산). 적분 $=\sum\frac1n\left(\frac1n-\frac1{n+1}\right)=\sum\left(\frac1{n^2}-\frac1n+\frac1{n+1}\right)=\frac{\pi^2}6-1$.`,
 flow:[{k:'calc',t:'(1) U(P) = 1, L(P) = 0',d:'조밀성'},{k:'thm',t:'(2) 단조함수는 적분가능',d:''},{k:'calc',t:'Σ (1/n)(1/n − 1/(n+1)) = Σ 1/(n²(n+1))',d:''},{k:'calc',t:'= Σ 1/n² − Σ(1/n − 1/(n+1)) = π²/6 − 1',d:''},{k:'goal',t:'π²/6 − 1',d:''}],
 concepts:[C.riemann, C.riemann2],
 methods:[
  {name:'상합·하합과 단조성', steps:[
   {t:'(1)', b:R`(1) 임의의 분할 $P$의 각 소구간에는 유리수와 무리수가 모두 있으므로 $M_i=1$, $m_i=0$이고 $U(D,P)=1$, $L(D,P)=0$이다. 따라서 상적분은 1, 하적분은 0으로 서로 다르므로 $D$는 리만 적분가능하지 않다.`},
   {t:'(2) 적분가능성', b:R`(2) $x$가 커지면 $n$이 작아지므로 $\frac1n$은 커진다. 따라서 $f$는 $[0,1]$에서 유계인 단조증가함수이므로 리만 적분가능하다. (불연속점 $\frac1n$은 가산개이므로 르베그 판정법으로도 적분가능하다.)`, why:R`단조함수는 분할을 잘게 할수록 $U-L\le(f(1)-f(0))\cdot\|P\|\to0$이에요.`},
   {t:'(2) 계산', b:R`각 구간 $(\frac1{n+1},\frac1n]$에서 $f=\frac1n$이므로
$$\int_0^1f(x)\,dx=\sum_{n\ge1}\frac1n\left(\frac1n-\frac1{n+1}\right)=\sum_{n\ge1}\frac{1}{n^2(n+1)}$$이다. $\frac{1}{n^2(n+1)}=\frac1{n^2}-\frac1n+\frac1{n+1}$이고 $\sum\left(\frac1{n+1}-\frac1n\right)=-1$이므로 적분값은 $\frac{\pi^2}6-1$이다.`}
  ]}
 ],
 answer:R`(1) 상합 1, 하합 0 (2) 단조라 적분가능, $\dfrac{\pi^2}{6}-1$`,
 half:[R`**(1) 상합·하합이 늘 1, 0**.`, R`**(2) 단조 → 적분가능**과 **구간별 넓이의 급수**.`],
 traps:[R`(2)에서 무한히 많은 구간이라 '이상적분'으로 생각하지 않기. 유계 단조함수의 보통 리만 적분이에요.`]}
];
})();
