// 예상문항 — 복소해석학 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['복소해석학'] || {};
window.YQ = window.YQ || {};
window.YQ['복소해석학'] = [

// ═════════════ 해석함수의 성질 › 리우빌·최대계수 ═════════════
{cat:'entire', sub:'liou', kind:'기입형', pts:2, cards:['fta'],
 title:R`$|f(z)|\le2|z|^2$인 전해석함수, $f(1)=1+i$일 때 $f(2)$`,
 problem:R`전해석함수(entire function) $f$가 모든 복소수 $z$에 대하여 $|f(z)|\le2|z|^2$을 만족하고 $f(1)=1+i$일 때, $f(2)$의 값을 구하시오. [2점]`,
 idea:R`$f(0)=0$, $g(z)=\frac{f(z)}{z^2}$는 $|g|\le2$인 유계 전해석함수(0은 제거가능) → 리우빌로 상수 $a$ → $f=az^2$, $a=1+i$ → $f(2)=4+4i$.`,
 flow:[{k:'calc',t:'f(0) = 0, |f(z)/z²| ≤ 2',d:''},{k:'thm',t:'제거가능 특이점 → g 전해석',d:''},{k:'thm',t:'리우빌: 유계 전해석 = 상수',d:''},{k:'goal',t:'f = (1+i)z², f(2) = 4+4i',d:''}],
 concepts:[C.liouville, C.removable, C.cauchyest],
 methods:[
  {name:'리우빌', steps:[
   {t:R`$g=f/z^2$`, b:R`$|f(z)|\le2|z|^2$ → $f(0)=0$이고 $f'(0)=\lim\frac{f(z)}{z}=0$. 그래서 $g(z)=\frac{f(z)}{z^2}$는 0에서 제거가능, 전해석, $|g|\le2$.`},
   {t:'결론', b:R`리우빌 정리로 $g\equiv a$ → $f(z)=az^2$. $f(1)=a=1+i$ → $f(2)=4(1+i)$.`}
  ]},
  {name:'코시 부등식', steps:[
   {t:'계수', b:R`$|a_n|\le\frac{\max_{|z|=r}|f|}{r^n}\le\frac{2r^2}{r^n}\to0$ ($n\ge3$, $r\to\infty$). $a_0=a_1=0$ → $f=a_2z^2$.`}
  ]}
 ],
 answer:R`$4+4i$`,
 check:[R`$|a|=\sqrt2\le2$이라 조건과 모순 없음 ✓`],
 traps:[R`'2차 이하 다항식'까지만 쓰고 $a_0,a_1=0$을 놓치면 답이 정해지지 않아요.`]},

{cat:'entire', sub:'liou', kind:'서술형', pts:4, cards:['schwarz'],
 title:R`슈바르츠 보조정리: $|f(\frac12)|\le\frac12$, 등호이면 $f(z)=z$`,
 problem:R`$D=\{z\mid|z|<1\}$에서 해석적인 함수 $f$가 $|f(z)|\le1$, $f(0)=0$을 만족한다. 다음 물음에 답하시오. [4점]

(1) $\left|f\left(\frac12\right)\right|\le\frac12$임을 보이고, $f\left(\frac12\right)=\frac12$이면 $f(z)=z$임을 보이시오.
(2) 추가로 $f'(0)=0$이면 모든 $z\in D$에 대하여 $|f(z)|\le|z|^2$임을 보이시오.`,
 idea:R`$g(z)=\frac{f(z)}{z}$ (0에서 $f'(0)$)는 해석, 최대 절댓값 원리로 $|g|\le1$ → $|f(z)|\le|z|$. 내부에서 $|g|=1$이면 $g$ 상수. (2) $h=\frac{f}{z^2}$에 같은 논증.`,
 flow:[{k:'calc',t:'g(z) = f(z)/z, g(0) = f′(0)',d:''},{k:'thm',t:'최대 절댓값 원리: |z| = r에서 |g| ≤ 1/r → r→1',d:''},{k:'calc',t:'|f(z)| ≤ |z|',d:''},{k:'thm',t:'내부 최대 → 상수',d:''},{k:'goal',t:'f(z) = z / |f| ≤ |z|²',d:''}],
 concepts:[C.maxmod, C.removable],
 methods:[
  {name:'최대 절댓값 원리', steps:[
   {t:'보조함수', b:R`$g(z)=\frac{f(z)}{z}$ ($z\ne0$), $g(0)=f'(0)$ → $D$에서 해석. $0<r<1$, $|z|\le r$에서 최대 절댓값 원리: $|g(z)|\le\max_{|w|=r}\frac{|f(w)|}{r}\le\frac1r$. $r\to1$ → $|g|\le1$.`, why:R`경계 $|z|=1$에서 직접 볼 수 없으니 반지름 $r<1$에서 보고 극한을 취해요.`},
   {t:'(1)', b:R`$|f(\frac12)|=\frac12|g(\frac12)|\le\frac12$. 등호이면 $|g(\frac12)|=1$, 내부에서 최댓값 → $g\equiv c$, $|c|=1$, $g(\frac12)=1$ → $c=1$ → $f(z)=z$.`},
   {t:'(2)', b:R`$f(0)=f'(0)=0$ → $h(z)=\frac{f(z)}{z^2}$이 해석(0에서 $\frac{f''(0)}2$). 같은 논증으로 $|h|\le1$ → $|f(z)|\le|z|^2$.`}
  ]}
 ],
 answer:R`(1) $|f(\frac12)|\le\frac12$, 등호이면 $f(z)=z$ (2) $|f(z)|\le|z|^2$`,
 half:[R`**$g=f/z$의 해석성과 $|g|\le1$**.`, R`**등호 → 내부 최댓값 → 상수**.`],
 traps:[R`등호 조건에서 상수 $c$가 단위복소수임만 쓰고 $c=1$까지 정하지 않으면 감점.`]},

// ═════════════ 해석함수의 성질 › 조화함수 ═════════════
{cat:'entire', sub:'harm', kind:'기입형', pts:2, cards:[],
 title:R`$u=x^3-3xy^2+2x$의 조화켤레 $v$, $v(1,1)$`,
 problem:R`$u(x,y)=x^3-3xy^2+2x$의 조화켤레(harmonic conjugate) $v(x,y)$가 $v(0,0)=0$을 만족할 때, $v(1,1)$의 값을 구하시오. [2점]`,
 idea:R`$u=\mathrm{Re}(z^3+2z)$ → $v=\mathrm{Im}(z^3+2z)=3x^2y-y^3+2y$ → $v(1,1)=4$.`,
 flow:[{k:'calc',t:'u = Re(z³ + 2z)',d:''},{k:'calc',t:'v = 3x²y − y³ + 2y',d:''},{k:'goal',t:'4',d:''}],
 concepts:[C.harmconj, C.cr],
 methods:[
  {name:'함수 알아보기', steps:[
   {t:'식별', b:R`$z^3=(x^3-3xy^2)+i(3x^2y-y^3)$ → $u=\mathrm{Re}(z^3+2z)$, $v=3x^2y-y^3+2y$, $v(1,1)=3-1+2=4$.`}
  ]},
  {name:'코시–리만 적분', steps:[
   {t:'적분', b:R`$v_y=u_x=3x^2-3y^2+2$ → $v=3x^2y-y^3+2y+\phi(x)$. $v_x=6xy+\phi'=-u_y=6xy$ → $\phi$ 상수 $=0$.`}
  ]}
 ],
 answer:R`$4$`,
 check:[R`$u_{xx}+u_{yy}=6x-6x=0$ (조화) ✓`],
 traps:[R`$v_x=-u_y$의 부호를 틀리면 $v$의 부호가 바뀌어요.`]},

{cat:'entire', sub:'harm', kind:'서술형', pts:4, cards:[],
 title:R`평균값 성질로 $\int_0^{2\pi}\ln|1+\frac12e^{i\theta}|d\theta$, $\int_0^{2\pi}e^{\cos\theta}\cos(\sin\theta)d\theta$`,
 problem:R`조화함수의 평균값 성질을 이용하여 다음 적분값을 구하시오. [4점]

(1) $\displaystyle\int_0^{2\pi}\ln\left|1+\tfrac12e^{i\theta}\right|\,d\theta$
(2) $\displaystyle\int_0^{2\pi}e^{\cos\theta}\cos(\sin\theta)\,d\theta$`,
 idea:R`(1) $\ln|1+z|$는 $|z|<1$에서 조화($=\mathrm{Re}\,\mathrm{Log}(1+z)$) → 반지름 $\frac12$ 원 위 평균 = 중심값 $\ln1=0$. (2) $\mathrm{Re}\,e^{z}$의 단위원 위 평균 = $\mathrm{Re}\,e^0=1$ → $2\pi$.`,
 flow:[{k:'thm',t:'조화함수: 원 위 평균 = 중심값',d:''},{k:'calc',t:'(1) ln|1+z| = Re Log(1+z), 중심값 0',d:''},{k:'calc',t:'(2) e^{e^{iθ}} 실수부 = e^{cos θ} cos(sin θ)',d:''},{k:'goal',t:'0, 2π',d:''}],
 concepts:[C.meanval, C.harmonic],
 methods:[
  {name:'평균값 성질', steps:[
   {t:'(1)', b:R`$|z|<1$에서 $1+z\ne0$이고 $\mathrm{Re}(1+z)>0$ → $\mathrm{Log}(1+z)$ 해석 → $u(z)=\ln|1+z|$ 조화. 원 $|z|=\frac12$ 위 평균: $\frac1{2\pi}\int_0^{2\pi}u(\tfrac12e^{i\theta})d\theta=u(0)=0$ → 적분 $0$.`, why:R`로그의 실수부 $\ln|\cdot|$는 0이 아닌 해석함수에 대해 늘 조화예요.`},
   {t:'(2)', b:R`$e^{e^{i\theta}}=e^{\cos\theta}e^{i\sin\theta}$의 실수부 $=e^{\cos\theta}\cos(\sin\theta)$. $\mathrm{Re}\,e^z$는 조화 → 평균 $=\mathrm{Re}\,e^0=1$ → 적분 $2\pi$.`}
  ]},
  {name:'코시 적분 공식 (2)', steps:[
   {t:'선적분', b:R`$\oint_{|z|=1}\frac{e^z}{z}dz=2\pi i$, $z=e^{i\theta}$ → $i\int_0^{2\pi}e^{e^{i\theta}}d\theta=2\pi i$ → 실수부 비교로 $2\pi$ ✓`}
  ]}
 ],
 answer:R`(1) $0$ (2) $2\pi$`,
 half:[R`**함수가 조화임**을 근거와 함께.`, R`**평균 = 중심값** 적용.`],
 traps:[R`(1)에서 반지름이 1이면 $z=-1$에서 로그가 정의되지 않아요. 반지름 $\frac12$라서 문제없어요.`]},

// ═════════════ 해석함수의 성질 › 해석성 조건 ═════════════
{cat:'entire', sub:'anal', kind:'기입형', pts:2, cards:['cif'],
 title:R`$\oint_{|z|=2}\frac{e^z}{(z-1)^3}dz$`,
 problem:R`$C$가 양의 방향인 원 $|z|=2$일 때, $\displaystyle\oint_C\frac{e^z}{(z-1)^3}\,dz$의 값을 구하시오. [2점]`,
 idea:R`코시 적분 공식(도함수): $\oint\frac{f(z)}{(z-a)^{n+1}}dz=\frac{2\pi i}{n!}f^{(n)}(a)$, $n=2$ → $\frac{2\pi i}{2}e=\pi ie$.`,
 flow:[{k:'thm',t:'∮ f/(z−a)^{n+1} = 2πi f⁽ⁿ⁾(a)/n!',d:''},{k:'calc',t:'n = 2, f = eᶻ, a = 1',d:''},{k:'goal',t:'πie',d:''}],
 concepts:[C.cauchy, C.resthm],
 methods:[
  {name:'코시 적분 공식', steps:[
   {t:'계산', b:R`$a=1$은 원 안, $f=e^z$ 해석 → $\frac{2\pi i}{2!}e^1=\pi ie$.`}
  ]},
  {name:'유수', steps:[
   {t:'로랑', b:R`$e^z=e\cdot e^{z-1}=e\sum\frac{(z-1)^k}{k!}$ → $(z-1)^{-1}$ 계수 $\frac e2$ → $2\pi i\cdot\frac e2$ ✓`}
  ]}
 ],
 answer:R`$\pi ie$`,
 check:[R`$n!$으로 나누는 것 잊지 않기.`],
 traps:[R`거듭제곱 3이므로 2계 도함수($n=2$).`]},

{cat:'entire', sub:'anal', kind:'서술형', pts:4, cards:['branch'],
 title:R`주치 로그 $\mathrm{Log}(-1-i)$와 $i^i$의 모든 값`,
 problem:R`복소로그의 주치(principal value) $\mathrm{Log}\,z=\ln|z|+i\,\mathrm{Arg}\,z$ ($-\pi<\mathrm{Arg}\,z\le\pi$)에 대하여 다음 물음에 답하시오. [4점]

(1) $\mathrm{Log}(-1-i)$를 구하시오.
(2) $i^i=e^{i\log i}$의 모든 값을 구하고, 그중 주치를 쓰시오. 또, 모든 값이 실수인 이유를 설명하시오.`,
 idea:R`(1) $|{-1-i}|=\sqrt2$, 편각 $-\frac{3\pi}4$ → $\ln\sqrt2-\frac{3\pi}4i$. (2) $\log i=i\left(\frac\pi2+2k\pi\right)$ → $i^i=e^{-\pi/2-2k\pi}$, 주치 $e^{-\pi/2}$.`,
 flow:[{k:'calc',t:'|−1−i| = √2, Arg = −3π/4',d:''},{k:'calc',t:'log i = i(π/2 + 2kπ)',d:''},{k:'calc',t:'i·log i = −(π/2 + 2kπ) (실수)',d:''},{k:'goal',t:'e^{−π/2 − 2kπ}, 주치 e^{−π/2}',d:''}],
 concepts:[],
 methods:[
  {name:'다가함수의 가지', steps:[
   {t:'(1)', b:R`$-1-i$는 제3사분면, $\mathrm{Arg}=-\frac{3\pi}4$ (구간 $(-\pi,\pi]$) → $\mathrm{Log}(-1-i)=\ln\sqrt2-\frac{3\pi}{4}i=\frac12\ln2-\frac{3\pi}4i$.`, why:R`$\frac{5\pi}{4}$는 주치 구간 밖이라 쓰면 안 돼요.`},
   {t:'(2)', b:R`$\log i=\ln1+i\left(\frac\pi2+2k\pi\right)$ → $i\log i=-\frac\pi2-2k\pi$ → $i^i=e^{-\pi/2-2k\pi}$ ($k\in\mathbb Z$). 주치($k=0$) $e^{-\pi/2}$. $|i|=1$이라 로그의 실수부가 0이고, $i$를 곱하면 순허수가 실수가 되므로 모든 값이 실수.`}
  ]}
 ],
 answer:R`(1) $\frac12\ln2-\frac{3\pi}4i$ (2) $e^{-\pi/2-2k\pi}\ (k\in\mathbb Z)$, 주치 $e^{-\pi/2}$`,
 half:[R`**주치 편각 $-\frac{3\pi}4$**.`, R`**$\log i$의 모든 값 → $i^i$**.`],
 traps:[R`$i^i$를 하나의 값으로만 쓰면 '모든 값' 요구를 못 채워요.`]},

// ═════════════ 적분·유수정리 › 유수정리·실적분 ═════════════
{cat:'residue', sub:'res', kind:'기입형', pts:2, cards:['realint'],
 title:R`$\int_{-\infty}^{\infty}\frac{dx}{(x^2+1)^2}$`,
 problem:R`이상적분 $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{(x^2+1)^2}$의 값을 유수정리를 이용하여 구하시오. [2점]`,
 idea:R`위 반평면 극점 $z=i$ (2위) 유수 $\frac{d}{dz}\frac1{(z+i)^2}\Big|_{i}=\frac{-2}{(2i)^3}=\frac1{4i}$ → $2\pi i\cdot\frac1{4i}=\frac\pi2$.`,
 flow:[{k:'calc',t:'위 반평면 극점 z = i (2위)',d:''},{k:'calc',t:'Res = −2/(2i)³ = 1/(4i)',d:''},{k:'thm',t:'큰 반원 적분 → 0 (차수 차 ≥ 2)',d:''},{k:'goal',t:'π/2',d:''}],
 concepts:[C.resthm],
 methods:[
  {name:'유수', steps:[
   {t:'유수', b:R`$\frac{1}{(z-i)^2(z+i)^2}$, $\mathrm{Res}_{z=i}=\frac{d}{dz}(z+i)^{-2}\big|_i=-2(2i)^{-3}=\frac{-2}{-8i}=\frac1{4i}$.`},
   {t:'적분', b:R`$2\pi i\cdot\frac{1}{4i}=\frac\pi2$.`}
  ]},
  {name:'치환 (검산)', steps:[
   {t:R`$x=\tan t$`, b:R`$\int_{-\pi/2}^{\pi/2}\cos^2t\,dt=\frac\pi2$ ✓`}
  ]}
 ],
 answer:R`$\dfrac\pi2$`,
 check:[R`$(2i)^3=-8i$.`],
 traps:[R`2위 극점인데 1위 공식을 쓰면 오답.`]},

{cat:'residue', sub:'res', kind:'서술형', pts:4, cards:['realint'],
 title:R`$\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$와 $\int_0^\infty\frac{\cos x}{x^2+4}dx$`,
 problem:R`유수정리를 이용하여 다음 적분값을 구하시오. [4점]

(1) $\displaystyle\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$
(2) $\displaystyle\int_0^{\infty}\frac{\cos x}{x^2+4}\,dx$`,
 idea:R`(1) $z=e^{i\theta}$ → $\oint\frac{dz}{i(2z+1)(z+2)}$, 안의 극점 $-\frac12$ → $\frac{2\pi}3$. (2) $\int_{-\infty}^\infty\frac{e^{ix}}{x^2+4}=2\pi i\cdot\frac{e^{-2}}{4i}=\frac{\pi}{2e^2}$, 절반 → $\frac{\pi}{4e^2}$.`,
 flow:[{k:'calc',t:'(1) cos θ = (z + 1/z)/2, dθ = dz/(iz)',d:''},{k:'calc',t:'1/(i(2z²+5z+2)), 극점 −1/2 안',d:''},{k:'goal',t:'2π/3',d:''},{k:'thm',t:'(2) 조던 보조정리, e^{iz}',d:''},{k:'goal',t:'π/(4e²)',d:''}],
 concepts:[C.resthm, C.jordan],
 methods:[
  {name:'단위원 치환 / 조던', steps:[
   {t:'(1) 변환', b:R`$5+4\cos\theta=5+2\left(z+\frac1z\right)=\frac{2z^2+5z+2}{z}$, $d\theta=\frac{dz}{iz}$ → $\oint_{|z|=1}\frac{dz}{i(2z+1)(z+2)}$.`},
   {t:'(1) 유수', b:R`$|z|<1$의 극점은 $-\frac12$. $\mathrm{Res}=\frac{1}{i\cdot2\cdot(-\frac12+2)}=\frac{1}{3i}$ → $2\pi i\cdot\frac1{3i}=\frac{2\pi}3$.`},
   {t:'(2)', b:R`$f(z)=\frac{e^{iz}}{z^2+4}$, 위 반평면 극점 $2i$: $\mathrm{Res}=\frac{e^{-2}}{4i}$. 조던 보조정리로 큰 반원 적분 → 0 → $\int_{-\infty}^\infty\frac{e^{ix}}{x^2+4}dx=\frac{\pi}{2e^2}$. 실수부·우함수 → $\int_0^\infty=\frac{\pi}{4e^2}$.`, why:R`$\cos z$는 위 반평면에서 커지므로 $\cos$ 대신 $e^{iz}$를 쓰고 실수부를 취해요.`}
  ]}
 ],
 answer:R`(1) $\dfrac{2\pi}3$ (2) $\dfrac{\pi}{4e^2}$`,
 half:[R`**(1) 치환 후 단위원 안 극점 $-\frac12$**.`, R`**(2) $e^{iz}$와 극점 $2i$의 유수**.`],
 traps:[R`(1)에서 $z=-2$는 단위원 밖. (2)에서 전체 적분의 절반임을 잊지 않기.`]},

// ═════════════ 적분·유수정리 › 켤레 z̄ 선적분 ═════════════
{cat:'residue', sub:'zbar', kind:'기입형', pts:2, cards:[],
 title:R`$\oint_{|z|=2}\bar z\,dz$`,
 problem:R`$C$가 양의 방향인 원 $|z|=2$일 때, $\displaystyle\oint_C\bar z\,dz$의 값을 구하시오. [2점]`,
 idea:R`원 위에서 $\bar z=\frac{4}{z}$ → $\oint\frac4zdz=8\pi i$.`,
 flow:[{k:'calc',t:'|z| = 2 → z z̄ = 4 → z̄ = 4/z',d:''},{k:'goal',t:'4·2πi = 8πi',d:''}],
 concepts:[C.zbarint],
 methods:[
  {name:'켤레를 1/z로', steps:[
   {t:'계산', b:R`$\oint\frac4z\,dz=4\cdot2\pi i=8\pi i$.`, why:R`$\bar z$는 해석함수가 아니라 코시 정리를 바로 못 써요. 원 위에서만 $\bar z=\frac{r^2}z$로 바꿀 수 있어요.`}
  ]},
  {name:'매개화', steps:[
   {t:R`$z=2e^{i\theta}$`, b:R`$\int_0^{2\pi}2e^{-i\theta}\cdot2ie^{i\theta}d\theta=4i\cdot2\pi$ ✓`}
  ]}
 ],
 answer:R`$8\pi i$`,
 check:[R`일반식 $\oint_{|z|=r}\bar z\,dz=2\pi ir^2$ (넓이의 $2i$배).`],
 traps:[R`'닫힌 곡선이라 0'은 해석함수일 때만.`]},

{cat:'residue', sub:'zbar', kind:'서술형', pts:4, cards:[],
 title:R`$\oint_{|z|=1}\bar z^2e^z dz$와 $\bar z$ 적분의 경로 의존성`,
 problem:R`다음 물음에 답하시오. [4점]

(1) $C$가 양의 방향인 단위원 $|z|=1$일 때, $\displaystyle\oint_C\bar z^{\,2}e^z\,dz$의 값을 구하시오.
(2) $0$에서 $1+i$까지의 선분을 $\gamma_1$, $0\to1\to1+i$로 가는 꺾은선을 $\gamma_2$라 할 때, $\displaystyle\int_{\gamma_1}\bar z\,dz$와 $\displaystyle\int_{\gamma_2}\bar z\,dz$를 각각 구하고 두 값이 다른 이유를 설명하시오.`,
 idea:R`(1) $\bar z=\frac1z$ → $\oint\frac{e^z}{z^2}dz=2\pi i\cdot(e^z)'|_0=2\pi i$. (2) 선분: $\int_0^1\overline{(1+i)t}(1+i)dt=1$, 꺾은선: $\frac12+\left(\frac12+i\right)=1+i$. $\bar z$가 해석적이 아니라 경로에 의존.`,
 flow:[{k:'calc',t:'(1) z̄² = 1/z² on |z| = 1',d:''},{k:'calc',t:'∮ eᶻ/z² = 2πi·1',d:''},{k:'calc',t:'(2) γ₁: |1+i|²/2 = 1',d:''},{k:'calc',t:'γ₂: 1/2 + (1/2 + i)',d:''},{k:'goal',t:'2πi / 1 ≠ 1+i',d:''}],
 concepts:[C.zbarint, C.cr, C.cauchy],
 methods:[
  {name:'매개화', steps:[
   {t:'(1)', b:R`단위원 위 $\bar z^2=\frac1{z^2}$ → $\oint\frac{e^z}{z^2}dz=2\pi i\cdot\frac{d}{dz}e^z\big|_0=2\pi i$.`},
   {t:'(2) 선분', b:R`$z=(1+i)t$: $\int_0^1(1-i)t\cdot(1+i)dt=2\int_0^1t\,dt=1$.`},
   {t:'(2) 꺾은선', b:R`$0\to1$: $z=t$, $\int_0^1t\,dt=\frac12$. $1\to1+i$: $z=1+it$, $\int_0^1(1-it)\,i\,dt=i+\frac12$. 합 $1+i$.`},
   {t:'이유', b:R`$\bar z=x-iy$는 $u_x=1\ne-1=v_y$로 코시–리만을 만족하지 않아 해석적이 아님 → 원시함수가 없어 경로에 따라 값이 달라요.`, why:R`해석함수는 단순연결 영역에서 원시함수가 있어 적분이 끝점에만 의존해요.`}
  ]}
 ],
 answer:R`(1) $2\pi i$ (2) $\int_{\gamma_1}=1$, $\int_{\gamma_2}=1+i$, $\bar z$가 해석적이 아니므로`,
 half:[R`**(1) $\bar z=\frac1z$ 치환**.`, R`**(2) 두 경로 매개화 + 비해석성 근거**.`],
 traps:[R`(1)에서 $\bar z^2$를 $\frac1{z}$로 잘못 바꾸면 $2\pi i\cdot e^0$이 되어 우연히 같은 값이 나오니 과정을 정확히.`]},

// ═════════════ 적분·유수정리 › 편각원리·루셰 ═════════════
{cat:'residue', sub:'arg', kind:'기입형', pts:2, cards:[],
 title:R`$z^5+3z^2+1$의 $1<|z|<2$ 안의 근의 개수`,
 problem:R`다항식 $p(z)=z^5+3z^2+1$의 영점 중 $1<|z|<2$인 것의 개수를 구하시오. (중복도 포함) [2점]`,
 idea:R`$|z|=1$: $|3z^2|=3>|z^5+1|\le2$ → 안에 2개. $|z|=2$: $|z^5|=32>|3z^2+1|\le13$ → 안에 5개. $|z|=1$ 위 근 없음 → $5-2=3$.`,
 flow:[{k:'thm',t:'루셰: |f| > |g| on C ⇒ f, f+g 근 개수 같음',d:''},{k:'calc',t:'|z| = 1: 3z² 우세 → 2개',d:''},{k:'calc',t:'|z| = 2: z⁵ 우세 → 5개',d:''},{k:'goal',t:'3',d:''}],
 concepts:[C.rouche],
 methods:[
  {name:'루셰 두 번', steps:[
   {t:'|z|=1', b:R`$|z^5+1|\le2<3=|3z^2|$ → $|z|<1$에 $3z^2$와 같은 2개. 이 부등식은 원 위 근이 없음도 보장.`},
   {t:'|z|=2', b:R`$|3z^2+1|\le13<32$ → $|z|<2$에 5개.`},
   {t:'답', b:R`$5-2=3$.`}
  ]}
 ],
 answer:R`$3$`,
 check:[R`$|z|=1$ 위의 근이 없음을 루셰 부등식이 보장.`],
 traps:[R`$|z|=1$에서 $z^5$를 주항으로 잡으면 부등식이 성립하지 않아요.`]},

{cat:'residue', sub:'arg', kind:'서술형', pts:4, cards:[],
 title:R`편각원리: $\oint\frac{f'}{f}$와 $\oint z\frac{f'}{f}$`,
 problem:R`$f(z)=\dfrac{(z-1)^2(z+3)}{z^2+1}$이고 $C$가 양의 방향인 원 $|z|=2$일 때, 다음 물음에 답하시오. [4점]

(1) $\displaystyle\frac{1}{2\pi i}\oint_C\frac{f'(z)}{f(z)}\,dz$의 값을 구하시오.
(2) $\displaystyle\oint_C z\frac{f'(z)}{f(z)}\,dz$의 값을 구하시오.`,
 idea:R`$\frac{f'}{f}=\frac{2}{z-1}+\frac1{z+3}-\frac1{z-i}-\frac1{z+i}$. $|z|<2$ 안: 영점 1(2중), 극점 $\pm i$ → (1) $2-2=0$. (2) $2\pi i(2\cdot1-i-(-i))=4\pi i$.`,
 flow:[{k:'calc',t:'f′/f = 2/(z−1) + 1/(z+3) − 1/(z−i) − 1/(z+i)',d:''},{k:'calc',t:'C 안: z = 1 (2중 영점), ±i (극점), −3은 밖',d:''},{k:'thm',t:'(1/2πi)∮ f′/f = Z − P',d:''},{k:'goal',t:'0, 4πi',d:''}],
 concepts:[C.argprin, C.argp],
 methods:[
  {name:'로그 미분', steps:[
   {t:'분해', b:R`$\ln f=2\ln(z-1)+\ln(z+3)-\ln(z-i)-\ln(z+i)$ → $\frac{f'}f=\frac2{z-1}+\frac1{z+3}-\frac1{z-i}-\frac1{z+i}$.`},
   {t:'(1)', b:R`$|z|<2$ 안의 항만 유수: $2-1-1=0$ (영점 2개 − 극점 2개).`},
   {t:'(2)', b:R`$z\frac{f'}f$의 유수: $z=1$에서 $2\cdot1$, $z=i$에서 $-i$, $z=-i$에서 $-(-i)=i$ → 합 $2$ → $4\pi i$.`, why:R`일반적으로 $\frac1{2\pi i}\oint g\frac{f'}{f}=\sum g(\text{영점})-\sum g(\text{극점})$ (중복도 포함).`}
  ]}
 ],
 answer:R`(1) $0$ (2) $4\pi i$`,
 half:[R`**$\frac{f'}{f}$ 분해와 $C$ 안의 영점·극점 판정**.`, R`**$Z-P$ 공식**.`],
 traps:[R`$z=-3$은 원 밖이라 제외. 2중 영점은 2로 세기.`]},

// ═════════════ 급수·특이점·사상 › 테일러·로랑 급수 ═════════════
{cat:'series', sub:'laurent', kind:'기입형', pts:2, cards:['laurentways'],
 title:R`$\frac{1}{(z-1)(z-2)}$의 $1<|z|<2$ 로랑 급수에서 $z^{-2}$의 계수`,
 problem:R`함수 $f(z)=\dfrac{1}{(z-1)(z-2)}$를 $1<|z|<2$에서 로랑 급수로 전개할 때, $z^{-2}$의 계수를 구하시오. [2점]`,
 idea:R`$f=\frac{1}{z-2}-\frac1{z-1}$. $\frac1{z-2}=-\frac12\sum\left(\frac z2\right)^n$ (음수 거듭제곱 없음), $-\frac1{z-1}=-\frac1z\sum z^{-n}=-\sum z^{-n-1}$ → $z^{-2}$ 계수 $-1$.`,
 flow:[{k:'calc',t:'부분분수: 1/(z−2) − 1/(z−1)',d:''},{k:'calc',t:'|z| < 2: 1/(z−2) = −½Σ(z/2)ⁿ',d:''},{k:'calc',t:'|z| > 1: 1/(z−1) = Σ z^{−n−1}',d:''},{k:'goal',t:'−1',d:''}],
 concepts:[C.seriesmul, C.laurentres],
 methods:[
  {name:'영역별 등비급수', steps:[
   {t:'전개', b:R`$1<|z|$이므로 $\frac1{z-1}=\frac1z\cdot\frac1{1-1/z}=\sum_{n\ge0}z^{-n-1}$. $|z|<2$이므로 $\frac1{z-2}=-\frac12\cdot\frac1{1-z/2}=-\sum_{n\ge0}\frac{z^n}{2^{n+1}}$.`, why:R`$|w|<1$이 되도록 비율을 고르는 게 핵심이에요. 영역에 따라 $z/2$ 또는 $1/z$를 써요.`},
   {t:'계수', b:R`$f=-\sum\frac{z^n}{2^{n+1}}-\sum z^{-n-1}$ → $z^{-2}$ 계수 $-1$.`}
  ]}
 ],
 answer:R`$-1$`,
 check:[R`$z^{-1}$ 계수 $-1$, 양의 거듭제곱은 $-\frac{1}{2^{n+1}}$.`],
 traps:[R`$|z|<1$ 전개를 쓰면 음수 거듭제곱이 없어서 0이라 착각해요.`]},

{cat:'series', sub:'laurent', kind:'서술형', pts:4, cards:['laurentways'],
 title:R`$\frac{1-\cos z}{z^4}$와 $z^2\sin\frac1z$의 특이점 분류와 유수`,
 problem:R`다음 두 함수의 $z=0$에서의 고립특이점의 종류를 판정하고, $z=0$에서의 유수를 각각 구하시오. [4점]

(1) $f(z)=\dfrac{1-\cos z}{z^4}$
(2) $g(z)=z^2\sin\dfrac1z$`,
 idea:R`(1) $1-\cos z=\frac{z^2}2-\frac{z^4}{24}+\cdots$ → $\frac1{2z^2}-\frac1{24}+\cdots$: 2위 극, $z^{-1}$ 계수 0. (2) $z^2\left(\frac1z-\frac1{6z^3}+\cdots\right)=z-\frac{1}{6z}+\cdots$: 음의 거듭제곱 무한 → 진성, 유수 $-\frac16$.`,
 flow:[{k:'calc',t:'(1) 테일러: 1/(2z²) − 1/24 + …',d:''},{k:'goal',t:'2위 극, Res = 0',d:''},{k:'calc',t:'(2) sin(1/z) = Σ (−1)ᵏ z^{−(2k+1)}/(2k+1)!',d:''},{k:'goal',t:'진성 특이점, Res = −1/6',d:''}],
 concepts:[C.singtype, C.essential, C.laurentres],
 methods:[
  {name:'로랑 급수로 판정', steps:[
   {t:'(1)', b:R`$\frac{1-\cos z}{z^4}=\frac{1}{z^4}\left(\frac{z^2}{2!}-\frac{z^4}{4!}+\frac{z^6}{6!}-\cdots\right)=\frac{1}{2z^2}-\frac1{24}+\frac{z^2}{720}-\cdots$ → 주요부의 최고차 $z^{-2}$ → 2위 극점. $z^{-1}$ 항 없음 → 유수 0.`, why:R`우함수라서 홀수 거듭제곱이 없어요. 그래서 유수가 자동으로 0이에요.`},
   {t:'(2)', b:R`$\sin\frac1z=\frac1z-\frac{1}{3!z^3}+\frac1{5!z^5}-\cdots$ → $g=z-\frac{1}{6z}+\frac{1}{120z^3}-\cdots$. 음의 거듭제곱이 무한히 많음 → 진성 특이점. $z^{-1}$ 계수 $-\frac16$.`}
  ]}
 ],
 answer:R`(1) 2위 극점, 유수 $0$ (2) 진성 특이점, 유수 $-\dfrac16$`,
 half:[R`**각 함수의 로랑 급수 전개**.`, R`**주요부 항의 개수로 분류**.`],
 traps:[R`(1)을 분모 차수만 보고 4위 극점으로 판정하는 실수.`]},

// ═════════════ 급수·특이점·사상 › 일차분수변환 ═════════════
{cat:'series', sub:'mobius', kind:'기입형', pts:2, cards:[],
 title:R`케일리 변환 $T(z)=\frac{z-i}{z+i}$의 $T(1)$`,
 problem:R`상반평면 $\{z\mid\mathrm{Im}\,z>0\}$을 단위원판 $\{w\mid|w|<1\}$로 보내는 일차분수변환 $T(z)=\dfrac{z-i}{z+i}$에 대하여 $T(1)$의 값을 $a+bi$ 꼴로 구하시오. [2점]`,
 idea:R`$\frac{1-i}{1+i}=\frac{(1-i)^2}{2}=\frac{-2i}{2}=-i$. 실축은 단위원으로 가므로 $|T(1)|=1$ ✓.`,
 flow:[{k:'calc',t:'(1−i)/(1+i) = (1−i)²/2',d:''},{k:'goal',t:'−i',d:''}],
 concepts:[C.mobius],
 methods:[
  {name:'계산', steps:[
   {t:'유리화', b:R`$\frac{1-i}{1+i}\cdot\frac{1-i}{1-i}=\frac{1-2i-1}{2}=-i$.`, why:R`실수 $x$는 $i$와 $-i$에서 같은 거리라 $|T(x)|=1$, 곧 실축이 단위원으로 가요.`}
  ]}
 ],
 answer:R`$-i$`,
 check:[R`$|T(1)|=1$ ✓`],
 traps:[R`분모 유리화에서 $(1-i)^2=-2i$.`]},

{cat:'series', sub:'mobius', kind:'서술형', pts:4, cards:['conformal'],
 title:R`띠 영역 $0<\mathrm{Im}\,z<\pi$를 단위원판으로 보내는 등각사상`,
 problem:R`띠 영역 $S=\{z\mid0<\mathrm{Im}\,z<\pi\}$에 대하여 다음 물음에 답하시오. [4점]

(1) $w=e^z$에 의한 $S$의 상을 구하시오.
(2) $S$를 단위원판 $\{\zeta\mid|\zeta|<1\}$ 위로 일대일 대응시키는 등각사상을 하나 구하시오.`,
 idea:R`$z=x+iy$ → $e^z=e^xe^{iy}$, 편각 $y\in(0,\pi)$, 크기 $e^x\in(0,\infty)$ → 상반평면. 케일리 변환과 합성: $\zeta=\frac{e^z-i}{e^z+i}$.`,
 flow:[{k:'calc',t:'e^z = eˣ e^{iy}',d:''},{k:'calc',t:'편각 y ∈ (0, π), 크기 eˣ ∈ (0, ∞)',d:''},{k:'goal',t:'상반평면',d:''},{k:'calc',t:'케일리 변환 (w−i)/(w+i)',d:''},{k:'goal',t:'ζ = (eᶻ − i)/(eᶻ + i)',d:''}],
 concepts:[C.mobius],
 methods:[
  {name:'지수사상 + 케일리 변환', steps:[
   {t:'(1)', b:R`$w=e^xe^{iy}$에서 $y$는 $(0,\pi)$의 편각, $e^x$는 모든 양수 → $S$의 상은 $\{w\mid\mathrm{Im}\,w>0\}$ (상반평면). 지수함수는 이 띠에서 단사.`, why:R`수평선 $y=c$는 편각 $c$인 반직선으로, 수직선 $x=c$는 반지름 $e^c$인 반원으로 가요.`},
   {t:'(2)', b:R`상반평면 → 단위원판: $T(w)=\frac{w-i}{w+i}$. 합성 $\zeta=\frac{e^z-i}{e^z+i}$. 두 사상 모두 도함수가 0이 아닌 해석적 전단사 → 등각사상.`}
  ]}
 ],
 answer:R`(1) 상반평면 $\mathrm{Im}\,w>0$ (2) $\zeta=\dfrac{e^z-i}{e^z+i}$`,
 half:[R`**$e^z$가 띠를 상반평면으로**.`, R`**케일리 변환과 합성**.`],
 traps:[R`띠의 폭이 $2\pi$이면 상이 $\mathbb C\setminus[0,\infty)$가 돼요. 폭 확인.`]}
];
})();
