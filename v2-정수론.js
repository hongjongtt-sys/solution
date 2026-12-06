// 새 해설(v2) — 정수론
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  crt:{name:'중국인의 나머지 정리 (CRT)',
    easy:R`법(mod)이 서로소인 수들의 곱이면, 큰 법의 합동식은 작은 법들의 합동식 묶음과 똑같아요. 그래서 작은 법에서 각각 풀고 다시 하나로 합쳐요. 해의 개수는 각 법에서의 해의 개수의 곱이에요.`,
    formal:R`$\gcd(m,n)=1$ ⇒ $\mathbb Z_{mn}\cong\mathbb Z_m\times\mathbb Z_n$. $x\equiv a\ (m)$, $x\equiv b\ (n)$의 해는 $\bmod mn$에서 유일. 다항 합동식 해의 개수 $N(mn)=N(m)N(n)$.`,
    ex:R`$x=19k+1\equiv12\pmod{13}$ → $6k\equiv11$ → $k\equiv4$ → $x=77$.`},
  fermat:{name:'페르마 소정리·오일러 정리 (지수 줄이기)',
    easy:R`소수 $p$와 서로소인 $a$는 $a^{p-1}\equiv1\pmod p$. 그래서 큰 지수는 $p-1$로 나눈 나머지만 남겨요. 일반 법 $n$에서는 $\varphi(n)$으로.`,
    formal:R`$\gcd(a,p)=1$ ⇒ $a^{p-1}\equiv1\ (p)$; 모든 $a$에 대해 $a^p\equiv a\ (p)$. $\gcd(a,n)=1$ ⇒ $a^{\varphi(n)}\equiv1\ (n)$.`,
    ex:R`$25^{99}\equiv6^{99}=6^{5\cdot18+9}\equiv6^9\pmod{19}$.`},
  kroot:{name:R`$x^k\equiv c\pmod p$의 해 (지수의 역원·해의 개수)`,
    easy:R`$\gcd(k,p-1)=1$이면 $k$제곱은 일대일이라 해가 딱 하나: $x\equiv c^{k'}$ ($kk'\equiv1\bmod p-1$). $d=\gcd(k,p-1)>1$이면 해가 0개 또는 정확히 $d$개예요. 해 하나를 찾으면 1의 $d$제곱근을 곱해 나머지를 얻어요.`,
    formal:R`$\mathbb Z_p^\times$는 위수 $p-1$인 순환군. $x\mapsto x^k$의 핵 크기 $=\gcd(k,p-1)=d$. $c$가 $k$제곱잉여 ⇔ $c^{(p-1)/d}\equiv1$, 그때 해는 $d$개.`,
    ex:R`$x^3\equiv8\ (31)$: $d=3$, $x=2\cdot\{1,5,25\}=2,10,19$.`},
  linear:{name:R`선형합동식 $ax\equiv b\pmod n$`,
    easy:R`$d=\gcd(a,n)$이 $b$를 나누면 해가 법 $n$에서 정확히 $d$개, 안 나누면 0개예요. 양변과 법을 $d$로 나눠 하나 구하고 $\frac nd$씩 더해요.`,
    formal:R`$d\mid b$ ⇔ 해 존재. 그때 $\frac adx\equiv\frac bd\pmod{\frac nd}$의 유일해 $x_0$에 대해 해는 $x_0+k\frac nd$ $(k=0,\dots,d-1)$.`,
    ex:R`$21x\equiv45\ (66)$: $d=3$ → $7x\equiv15\ (22)$ → $x\equiv21$ → $21,43,65$.`},
  phifn:{name:'오일러 φ 함수의 성질',
    easy:R`$\varphi(n)$은 $n$ 이하에서 $n$과 서로소인 수의 개수. 서로소인 곱에서는 곱해지고, 소수 거듭제곱은 $\varphi(p^k)=p^k-p^{k-1}$. "$\gcd(n,N)=d$인 $n$의 개수"는 $\varphi\left(\frac Nd\right)$.`,
    formal:R`$\varphi(mn)=\varphi(m)\varphi(n)$ ($\gcd=1$), $\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)$, $\#\{1\le k\le N:\gcd(k,N)=d\}=\varphi(N/d)$.`,
    ex:R`$\varphi(150)=150\cdot\frac12\cdot\frac23\cdot\frac45=40$.`},
  cycsub:{name:R`$x^n\equiv1\pmod p$의 해 = 순환군의 부분군`,
    easy:R`$\mathbb Z_p^\times$는 위수 $p-1$인 순환군이라 $x^n\equiv1$의 해는 위수 $d=\gcd(n,p-1)$인 유일한 부분군이에요. 순환군의 부분군끼리는 위수가 나누어떨어질 때만 포함관계가 있어요.`,
    formal:R`$\{x:x^n=1\}=H_d$, $|H_d|=\gcd(n,p-1)$. $H_a\subseteq H_b$ ⇔ $a\mid b$. $H_a\cap H_b=H_{\gcd(a,b)}$.`,
    ex:R`$p=151$: $x^3\equiv1$ → 3개.`},
  order:{name:'위수(order)와 지수 비교',
    easy:R`$a$의 위수 $d$는 $a^d\equiv1$이 되는 가장 작은 양수예요. $a^k\equiv1$ ⇔ $d\mid k$라서 큰 지수는 $d$로 나눈 나머지만 보면 돼요. 그리고 $a^x\equiv a^y$ ⇔ $x\equiv y\pmod d$.`,
    formal:R`$\mathrm{ord}_n(a)=d$ ⇒ ($a^k\equiv1\Leftrightarrow d\mid k$), $\mathrm{ord}(a^k)=\frac{d}{\gcd(k,d)}$, $d\mid\varphi(n)$.`,
    ex:R`$m^{10}\equiv1\ (100)$ → $m^{294}\equiv m^4$.`},
  primroot:{name:'원시근과 이산로그(지수)',
    easy:R`원시근 $r$은 위수가 $p-1$이라 $1,\dots,p-1$을 모두 $r^k$로 나타내요. 그래서 곱셈 문제를 지수의 덧셈(법 $p-1$) 문제로 바꿀 수 있어요. $r^m$이 원시근 ⇔ $\gcd(m,p-1)=1$, 원시근 개수 $\varphi(p-1)$.`,
    formal:R`$r^x\equiv r^y\ (p)$ ⇔ $x\equiv y\ (p-1)$. $\mathrm{ord}(r^m)=\frac{p-1}{\gcd(m,p-1)}$.`,
    ex:R`$23^{41n}\equiv23$ ⇔ $41n\equiv1\ (88)$.`},
  legendre:{name:'르장드르 기호의 성질',
    easy:R`$\left(\frac ap\right)$는 $a$가 제곱수(이차잉여)면 1, 아니면 $-1$, $p\mid a$면 0. 곱셈적이고, 1부터 $p-1$까지 다 더하면 0이에요(잉여·비잉여가 반반). 원시근 $r$에 대해 $\left(\frac{r^i}p\right)=(-1)^i$.`,
    formal:R`$\left(\frac{ab}p\right)=\left(\frac ap\right)\left(\frac bp\right)$, $\left(\frac ap\right)\equiv a^{\frac{p-1}2}$, $\left(\frac{-1}p\right)=(-1)^{\frac{p-1}2}$, $\left(\frac2p\right)=1\Leftrightarrow p\equiv\pm1\ (8)$, $\sum_{a=1}^{p-1}\left(\frac ap\right)=0$.`,
    ex:R`$157\equiv1\ (4)$ → $\left(\frac{-1}{157}\right)=1$.`},
  wilson:{name:'윌슨 정리와 계승의 합동',
    easy:R`$(p-1)!\equiv-1\pmod p$. 여기서 $p-1\equiv-1,\ p-2\equiv-2,\dots$로 바꾸면 $k!(p-1-k)!\equiv(-1)^{k+1}$이 나와요.`,
    formal:R`$(p-1)!=(p-1-k)!\prod_{j=1}^{k}(p-j)\equiv(p-1-k)!(-1)^kk!$ ⇒ $k!(p-1-k)!\equiv(-1)^{k+1}\pmod p$.`,
    ex:R`$k!(2017-k)!\equiv(-1)^kk\pmod{2017}$.`},
  quadcong:{name:'이차합동식: 완전제곱 → 각 법에서 제곱근 존재',
    easy:R`$x^2+bx+c\equiv0$은 법이 홀수면 4를 곱해 $(2x+b)^2\equiv b^2-4c$로 바꿔요. 그다음 법을 소수 거듭제곱으로 나눠 각각 "제곱수인가"를 판정해요. 법 $p^2$에서 $p$의 배수는 $p^2$의 배수여야 제곱수예요.`,
    formal:R`$\gcd(2,n)=1$ ⇒ $x^2+bx+c\equiv0\ (n)\Leftrightarrow y^2\equiv b^2-4c\ (n)$, $y=2x+b$. $p\nmid a$: $y^2\equiv a\ (p^k)$ 해 존재 ⇔ $\left(\frac ap\right)=1$ (헨젤).`,
    ex:R`$(2x+23)^2\equiv529+4k\pmod{75}$.`},
  qrecip:{name:'이차 상호법칙',
    easy:R`홀수 소수 $p,q$에 대해 $\left(\frac pq\right)$와 $\left(\frac qp\right)$는 둘 중 하나라도 $4k+1$ 꼴이면 같고, 둘 다 $4k+3$ 꼴이면 부호가 반대예요. 그래서 "$a$가 법 $p$의 잉여인가"를 "$p$가 법 $a$의 잉여인가"로 뒤집어 판정할 수 있어요.`,
    formal:R`$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$. 보조: $\left(\frac{-1}p\right)=(-1)^{\frac{p-1}2}$, $\left(\frac2p\right)=(-1)^{\frac{p^2-1}8}$.`,
    ex:R`$\left(\frac5p\right)=\left(\frac p5\right)$ ($5\equiv1\bmod4$).`}
};

window.V2C = window.V2C || {}; window.V2C['정수론'] = C;
window.V2['정수론'] = {

// ═══════════════════════════════════════
// 중국인의 나머지 정리·연립합동식
// ═══════════════════════════════════════
'2022b8': {
  kind:'서술형',
  title:R`$x^5\equiv23\pmod{35}$의 해`,
  problem:R`합동식 $x^5\equiv23\pmod{35}$의 정수해 $x$를 풀이 과정과 함께 쓰시오. (단, $x$는 35와 서로소이고 $0\le x\le34$이다.) [4점]`,
  idea: R`CRT로 분해. mod 5: $x^5\equiv x$ → $x\equiv3$. mod 7: $\gcd(5,6)=1$, $5^{-1}\equiv5\pmod6$ → $x\equiv2^5\equiv4$. 합치면 $x=18$.`,
  flow:[
    {k:'thm',  t:'35 = 5·7 → CRT로 분해', d:''},
    {k:'calc', t:'mod 5: x⁵ ≡ x ≡ 23 ≡ 3', d:'페르마'},
    {k:'calc', t:'mod 7: x ≡ 2^(5⁻¹ mod 6) = 2⁵ ≡ 4', d:'5·5 ≡ 1 (mod 6)'},
    {k:'calc', t:'x = 5k + 3 ≡ 4 (mod 7) → k ≡ 3', d:''},
    {k:'goal', t:'x = 18', d:''}
  ],
  concepts:[C.crt, C.fermat, C.kroot],
  methods:[
    {name:'CRT + 지수의 역원', steps:[
      {t:'mod 5', b:R`페르마: $x^5\equiv x\pmod5$. $23\equiv3$ → $x\equiv3\pmod5$.`},
      {t:'mod 7', b:R`$23\equiv2$. $x^6\equiv1$이므로 지수는 mod 6. $5\cdot5=25\equiv1\pmod6$ → 양변을 5제곱: $x^{25}=x\equiv2^5=32\equiv4\pmod7$.`,
       why:R`$x^5$를 "풀려면" 5제곱을 되돌리는 지수가 필요해요. 지수는 $\varphi(7)=6$을 법으로 움직이니 $5^{-1}\bmod6$을 찾으면 돼요. $\gcd(5,6)=1$이라 해가 유일한 것도 같이 보장돼요.`},
      {t:'합치기', b:R`$x=5k+3$, $5k+3\equiv4\pmod7$ → $5k\equiv1$ → $k\equiv3$ ($5\cdot3=15\equiv1$). $x=18$.`},
      {t:'검산', b:R`$18^2=324\equiv9$, $18^4\equiv81\equiv11$, $18^5\equiv11\cdot18=198\equiv23\pmod{35}$ ✓`}
    ]},
    {name:R`$\varphi(35)$로 한 번에`, steps:[
      {t:'역원', b:R`$\varphi(35)=24$, $\gcd(5,24)=1$, $5\cdot5=25\equiv1\pmod{24}$ → $x\equiv23^5\pmod{35}$. $23^2=529\equiv4$, $23^4\equiv16$, $23^5\equiv16\cdot23=368\equiv18$ ✓`}
    ]}
  ],
  answer:R`$x=18$`,
  half:[R`**CRT 분해: mod 5에서 $x\equiv3$, mod 7에서 $x\equiv4$**.`, R`**$x=5k+3$ 결합 → $18$, 검산**.`],
  traps:[R`mod 7에서 지수의 역원을 mod 7로 구하면 틀려요. 지수는 mod 6($=p-1$).`]
},

// ═══════════════════════════════════════
'2020a7': {
  kind:'서술형',
  title:R`$x\equiv25^{99}\pmod{19\cdot13}$ ⇔ $x\equiv a\ (19)$, $x\equiv b\ (13)$: $a,b,x$`,
  problem:R`합동방정식 $x\equiv25^{99}\pmod{19\cdot13}$과 연립합동방정식
$$\begin{cases}x\equiv a\pmod{19}\\x\equiv b\pmod{13}\end{cases}$$
이 동치가 되도록 하는 정수 $a$, $b$의 값을 각각 구하시오. 또한 합동방정식의 정수해 $x$의 값을 풀이 과정과 함께 쓰시오. (단, $0\le a<19$, $0\le b<13$, $0\le x<247$) [4점]`,
  idea: R`mod 19: $25\equiv6$, $99\equiv9\pmod{18}$, $6^9\equiv1$ → $a=1$. mod 13: $25\equiv-1$ → $b=-1\equiv12$. $x=19k+1\equiv12\pmod{13}$ → $k\equiv4$ → $x=77$.`,
  flow:[
    {k:'calc', t:'mod 19: 25 ≡ 6, 6^18 ≡ 1, 99 = 5·18 + 9', d:''},
    {k:'calc', t:'6² ≡ −2, 6⁸ ≡ 16, 6⁹ ≡ 96 ≡ 1 → a = 1', d:''},
    {k:'calc', t:'mod 13: 25 ≡ −1 → (−1)^99 ≡ 12 → b = 12', d:''},
    {k:'calc', t:'19k + 1 ≡ 12 (13) → 6k ≡ 11 → k ≡ 4', d:'6⁻¹ ≡ 11'},
    {k:'goal', t:'a = 1, b = 12, x = 77', d:''}
  ],
  concepts:[C.fermat, C.crt],
  methods:[
    {name:'페르마로 지수 줄이기 + CRT', steps:[
      {t:R`$a$`, b:R`$25\equiv6\pmod{19}$, $6^{18}\equiv1$ → $6^{99}\equiv6^9$. $6^2=36\equiv-2$, $6^4\equiv4$, $6^8\equiv16$, $6^9\equiv96=5\cdot19+1\equiv1$. $a=1$.`},
      {t:R`$b$`, b:R`$25\equiv-1\pmod{13}$ → $(-1)^{99}=-1\equiv12$. $b=12$.`,
       why:R`밑을 $\pm1$이나 작은 수로 바꾸는 게 첫 번째 요령이에요. mod 13에서는 $25\equiv-1$이라 계산이 사라져요.`},
      {t:R`$x$`, b:R`$x=19k+1$, $19\equiv6\pmod{13}$: $6k\equiv11$. $6\cdot11=66\equiv1$ → $k\equiv121\equiv4$. $x=77$. 검산: $77=4\cdot19+1$, $77=5\cdot13+12$ ✓`}
    ]},
    {name:'위수로 검산', steps:[
      {t:'관찰', b:R`$6^9\equiv1\pmod{19}$이므로 6의 위수는 9의 약수. $6^3=216=11\cdot19+7\equiv7\ne1$ → 위수 9. $99=11\cdot9$ → $6^{99}\equiv1$ ✓`}
    ]}
  ],
  answer:R`$a=1$, $b=12$, $x=77$`,
  half:[R`**페르마로 $a=1$, $b=12$**.`, R`**CRT로 $x=77$, 검산**.`],
  traps:[R`$b=-1$로 쓰면 조건 $0\le b<13$ 위반 → $12$.`]
},

// ═══════════════════════════════════════
'2015a4': {
  kind:'서술형',
  title:R`[서술형 4번] $x^3\equiv8\pmod{2015}$의 $\mathbb Z_{2015}$ 해의 개수`,
  problem:R`(2015학년도 전공A 서술형 4번) 다음 삼차 합동방정식에 대하여 $\mathbb Z_{2015}$에 속하는 해의 개수를 풀이 과정과 함께 쓰시오. [5점]
$$x^3-8\equiv0\pmod{2015}$$
(참고: $2015=5\times13\times31$)`,
  idea: R`CRT: 해의 개수 = 각 소수에서의 개수의 곱. mod 5: $\gcd(3,4)=1$ → 1개. mod 13: $\gcd(3,12)=3$, $x=2$가 해 → 3개 (2,5,6). mod 31: $\gcd(3,30)=3$ → 3개 (2,10,19). $1\cdot3\cdot3=9$.`,
  flow:[
    {k:'thm',  t:'CRT: N(2015) = N(5)·N(13)·N(31)', d:''},
    {k:'calc', t:'mod 5: gcd(3, 4) = 1 → 세제곱 일대일 → 1개', d:''},
    {k:'calc', t:'mod 13: gcd(3, 12) = 3, x = 2 해 → 3개', d:'2, 5, 6'},
    {k:'calc', t:'mod 31: gcd(3, 30) = 3, x = 2 해 → 3개', d:'2, 10, 19'},
    {k:'goal', t:'1·3·3 = 9', d:''}
  ],
  concepts:[C.crt, C.kroot],
  methods:[
    {name:'CRT + 순환군 구조', steps:[
      {t:'분해', b:R`$2015=5\cdot13\cdot31$ (서로소) → $\mathbb Z_{2015}\cong\mathbb Z_5\times\mathbb Z_{13}\times\mathbb Z_{31}$. 해의 개수는 각 성분 해 개수의 곱.`,
       why:R`큰 법에서 해를 직접 찾기는 어렵지만, 소수 법에서는 $\mathbb Z_p^\times$가 순환군이라 "$k$제곱 사상의 핵 크기 $=\gcd(k,p-1)$"로 개수를 바로 셀 수 있어요.`},
      {t:'mod 5', b:R`$\gcd(3,4)=1$ → $x\mapsto x^3$ 전단사 → 해 1개 ($x\equiv2$).`},
      {t:'mod 13', b:R`$\gcd(3,12)=3$, $x=2$가 해 → 해는 $2\omega$ ($\omega^3\equiv1$) 3개. $\omega\in\{1,3,9\}$ → $2,6,18\equiv5$. ($5^3=125\equiv8$, $6^3=216\equiv8$ ✓)`},
      {t:'mod 31', b:R`$\gcd(3,30)=3$, $\omega^2+\omega+1\equiv0$ → $\omega=5,25$ ($25+5+1=31$). 해 $2,10,50\equiv19$ → 3개.`},
      {t:'답', b:R`$1\times3\times3=9$.`}
    ]},
    {name:'인수분해', steps:[
      {t:R`$x^3-8=(x-2)(x^2+2x+4)$`, b:R`판별식 $-12$: mod 5에서 $-12\equiv3$은 비잉여 → 근 1개. mod 13: $-12\equiv1$ 잉여 → 2근 추가. mod 31: $-12\equiv19$, $9^2=81\equiv19$ 잉여 → 2근 추가 ✓`}
    ]}
  ],
  answer:R`$9$`,
  half:[R`**CRT로 소수별 해의 개수의 곱**.`, R`**$\gcd(3,p-1)$: 5→1개, 13→3개, 31→3개 → 9**.`],
  traps:[R`"3차식이니 해가 최대 3개"는 소수 법에서만. 합성수 법 2015에선 9개까지 가능.`, R`$\gcd(3,p-1)=3$이어도 해가 있는지(8이 세제곱잉여인지) 확인 — 여기선 $x=2$가 바로 해.`]
},
// ═══════════════════════════════════════
// 오일러 φ·선형합동식
// ═══════════════════════════════════════
'2026b7': {
  kind:'서술형',
  title:R`$|A|$ ($21x\equiv45\bmod66$), $|B|$ ($x^3\equiv1\bmod151$), $|A|=|B\cup C|$인 $n$의 개수`,
  problem:R`집합 $A$, $B$, $C$가
$$A=\{x\in\mathbb Z\mid21x\equiv45\ (\mathrm{mod}\,66),\,0\le x\le65\},$$
$$B=\{x\in\mathbb Z\mid x^3-1\equiv0\ (\mathrm{mod}\,151),\,0\le x\le150\},$$
$$C=\{x\in\mathbb Z\mid x^n-1\equiv0\ (\mathrm{mod}\,151),\,0\le x\le150\}$$
이다. $A$와 $B$의 원소의 개수를 순서대로 구하시오. 또한 $|A|=|B\cup C|$를 만족시키는 정수 $n$ $(0\le n\le150)$의 개수를 풀이 과정과 함께 쓰시오. (단, 151은 소수이고 $|X|$는 집합 $X$의 원소의 개수이다.) [4점]`,
  idea: R`$|A|=\gcd(21,66)=3$ ($3\mid45$). $|B|=\gcd(3,150)=3$. $C=H_d$, $d=\gcd(n,150)$. $|H_3\cup H_d|=3+d-\gcd(3,d)=3$ ⇔ $d\mid3$ ⇔ $d\in\{1,3\}$. 개수 $\varphi(150)+\varphi(50)=40+20=60$.`,
  flow:[
    {k:'calc', t:'|A| = gcd(21, 66) = 3 (3 | 45)', d:'선형합동식'},
    {k:'calc', t:'|B| = gcd(3, 150) = 3', d:'순환군 ℤ₁₅₁ˣ'},
    {k:'calc', t:'C = H_d, d = gcd(n, 150)', d:'n = 0이면 d = 150'},
    {k:'calc', t:'|B ∪ C| = 3 + d − gcd(3, d) = 3 ⇔ d | 3', d:''},
    {k:'calc', t:'d = 1: φ(150) = 40, d = 3: φ(50) = 20', d:''},
    {k:'goal', t:'|A| = 3, |B| = 3, n의 개수 60', d:''}
  ],
  concepts:[C.linear, C.cycsub, C.phifn],
  methods:[
    {name:'순환군의 부분군', steps:[
      {t:R`$|A|$`, b:R`$\gcd(21,66)=3\mid45$ → 해 3개. ($7x\equiv15\pmod{22}$ → $x\equiv21$ → $A=\{21,43,65\}$)`},
      {t:R`$|B|$, $|C|$`, b:R`$\mathbb Z_{151}^\times$는 위수 150인 순환군. ($x=0$은 $x^3\equiv1$, $x^n\equiv1$ ($n\ge1$)의 해가 아님.) $B=H_3$, $C=H_d$ ($d=\gcd(n,150)$, $n=0$이면 $x^0=1$로 모든 $x$ → $|C|=151$로 제외).`,
       why:R`"$x^n\equiv1$의 해 집합"은 순환군에서 위수 $\gcd(n,p-1)$인 부분군 하나로 정해져요. 그래서 합집합 크기도 부분군의 교집합 $H_{\gcd(3,d)}$로 계산돼요.`},
      {t:'조건', b:R`$|H_3\cup H_d|=3+d-\gcd(3,d)$. $3\mid d$: $=d$ → $d=3$. $3\nmid d$: $=d+2$ → $d=1$. 즉 $d\in\{1,3\}$.`},
      {t:'개수', b:R`$1\le n\le150$에서 $\gcd(n,150)=1$: $\varphi(150)=40$. $\gcd(n,150)=3$: $\varphi(50)=20$. 합 $60$.`}
    ]}
  ],
  answer:R`$|A|=3$, $|B|=3$, $n$의 개수 $60$`,
  half:[R`**$|A|=\gcd(21,66)=3$, $|B|=\gcd(3,150)=3$**.`, R`**$C=H_{\gcd(n,150)}$, $\gcd\in\{1,3\}$ → $40+20=60$**.`],
  traps:[R`$|B\cup C|=|B|+|C|$로 더하면 안 돼요. 공통 원소(최소 1)가 있어요.`, R`$n=0$은 $C$가 전체(151개)라 제외.`]
},

// ═══════════════════════════════════════
'2019b3': {
  kind:'서술형',
  title:R`$|T_m|=4\varphi(m)$ ($T_m=\{a: a^{\varphi(8m)}\equiv1\ (8m)\}$)인 $m\le100$의 개수`,
  problem:R`자연수 $m$에 대하여 집합 $T_m$을
$$T_m=\{a\in\mathbb N\mid a^{\varphi(8m)}\equiv1\pmod{8m},\ 1\le a\le8m\}$$
으로 정의할 때, 집합 $T_m$의 원소의 개수가 $4\varphi(m)$이 되도록 하는 100 이하의 자연수 $m$의 개수를 풀이 과정과 함께 쓰시오. (단, $\mathbb N$은 자연수 전체의 집합이고, $\varphi(n)$ $(n\in\mathbb N)$은 $n$ 이하의 자연수 중에서 $n$과 서로소인 수의 개수로 정의되는 오일러 $\varphi$-함수이다.) [4점]`,
  idea: R`$T_m=\{a:\gcd(a,8m)=1\}$ (오일러 정리 + 역) → $|T_m|=\varphi(8m)$. $m$ 홀수: $\varphi(8m)=4\varphi(m)$ ✓. $m=2^em'$ ($e\ge1$): $\varphi(8m)=8\varphi(m)$ ✗. 홀수 50개.`,
  flow:[
    {k:'thm',  t:'gcd(a, 8m) = 1 ⇒ a^φ(8m) ≡ 1 (오일러)', d:''},
    {k:'calc', t:'gcd > 1이면 aᵏ ≡ 1 불가 → |T_m| = φ(8m)', d:''},
    {k:'calc', t:'m 홀수: φ(8m) = φ(8)φ(m) = 4φ(m)', d:''},
    {k:'calc', t:'m 짝수: φ(8m) = 8φ(m)', d:'φ(2ᵏ) = 2^(k−1)'},
    {k:'goal', t:'m은 홀수 → 50개', d:''}
  ],
  concepts:[C.fermat, C.phifn],
  methods:[
    {name:R`$|T_m|=\varphi(8m)$로 바꾸기`, steps:[
      {t:R`$T_m$`, b:R`$\gcd(a,8m)=1$이면 오일러 정리로 $a^{\varphi(8m)}\equiv1$. $\gcd(a,8m)=g>1$이면 $a^k\equiv1$이면 $g\mid a^k-1$과 $g\mid a^k$에서 $g\mid1$ 모순. 따라서 $T_m$은 $8m$과 서로소인 수 전체, $|T_m|=\varphi(8m)$.`,
       why:R`정의가 복잡해 보여도 "오일러 정리가 성립하는 수 = 서로소인 수"라서 개수는 그냥 $\varphi(8m)$이에요. 역방향(서로소 아니면 불가)까지 써야 감점이 없어요.`},
      {t:'비교', b:R`$m=2^em'$ ($m'$ 홀수). $e=0$: $\varphi(8m)=\varphi(8)\varphi(m)=4\varphi(m)$ ✓. $e\ge1$: $\varphi(8m)=2^{e+2}\varphi(m')$, $\varphi(m)=2^{e-1}\varphi(m')$ → $\varphi(8m)=8\varphi(m)\ne4\varphi(m)$ ✗.`},
      {t:'개수', b:R`$1\le m\le100$의 홀수 → $50$개.`}
    ]}
  ],
  answer:R`$50$`,
  half:[R`**$T_m$ = $8m$과 서로소인 수 → $|T_m|=\varphi(8m)$ (오일러 정리와 역)**.`, R`**$m$ 홀수 ⇔ $\varphi(8m)=4\varphi(m)$ → 50개**.`],
  traps:[R`$\varphi(8m)=\varphi(8)\varphi(m)$은 $m$이 홀수일 때만. 짝수면 $\gcd(8,m)\ne1$.`]
},
// ═══════════════════════════════════════
// 위수·원시근
// ═══════════════════════════════════════
'2027b9': {
  isNew:true, year:2027, type:'전공B', cat:'primroot', pts:4, kind:'서술형',
  title:R`$f(k)=[x^3\equiv k\ (35)$ 해 존재$]$: 법 5·7 공통 원시근 $r$의 $f(r)$, $\sum_{k=0}^{34}f(k)$`,
  problem:R`정수 $k$에 대하여 함수 $f(k)$를
$$f(k)=\begin{cases}1 & (\text{가})\\0 & (\text{나})\end{cases}$$
(가) 합동식 $x^3\equiv k\pmod{35}$가 정수해를 가질 때
(나) 합동식 $x^3\equiv k\pmod{35}$가 정수해를 갖지 않을 때
라 하자. 정수 $r$이 법(modulo) 5와 법 7에 대하여 동시에 원시근(primitive root)일 때, $f(r)$의 값을 구하시오. 또한 $\displaystyle\sum_{k=0}^{34}f(k)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`CRT: $x^3\equiv k\ (35)$ 해 존재 ⇔ mod 5, mod 7 각각 해 존재. mod 5: $\gcd(3,4)=1$ → 모든 $k$. mod 7: $\gcd(3,6)=3$ → 세제곱잉여는 $0$과 $\{1,6\}$ (원시근은 아님) → $f(r)=0$. 합 $=5\times3=15$.`,
  flow:[
    {k:'thm',  t:'CRT: 해 존재 ⇔ mod 5와 mod 7에서 각각 해 존재', d:''},
    {k:'calc', t:'mod 5: gcd(3, 4) = 1 → 세제곱 전단사 → 모든 k', d:''},
    {k:'calc', t:'mod 7: gcd(3, 6) = 3 → 0이 아닌 세제곱 = {1, 6} (2개)', d:'(7−1)/3'},
    {k:'calc', t:'원시근 r (mod 7): r ≡ 3, 5 → 세제곱 아님 → f(r) = 0', d:''},
    {k:'goal', t:'Σf = 5 × (1 + 2) = 15', d:'0 포함'}
  ],
  concepts:[C.crt, C.kroot, C.primroot],
  methods:[
    {name:'CRT + 세제곱잉여 세기', steps:[
      {t:'분해', b:R`$\gcd(5,7)=1$ → $x^3\equiv k\ (35)$ 해 존재 ⇔ $x^3\equiv k\ (5)$와 $x^3\equiv k\ (7)$ 모두 해 존재.`},
      {t:R`$f(r)$`, b:R`mod 7에서 $r$이 원시근이면 $r^{(7-1)/3}=r^2\not\equiv1$ → $r$은 세제곱잉여가 아님(오일러 판정). 따라서 $f(r)=0$.`,
       why:R`원시근 $r$이 세제곱이라면 $r=y^3$이고 $r^2=y^6\equiv1$이 되어 위수가 2 이하가 돼요. 위수가 6이어야 하는 원시근과 모순이니 원시근은 절대 세제곱잉여가 될 수 없어요.`},
      {t:'개수', b:R`mod 5: $x\mapsto x^3$이 $\mathbb Z_5$에서 전단사 → 5개 모두. mod 7: $x^3\in\{0,1,6\}$ → 3개. CRT로 $5\times3=15$.`}
    ]},
    {name:'직접 표 (검산)', steps:[
      {t:'mod 7', b:R`$0^3=0$, $1^3=1$, $2^3=8\equiv1$, $3^3=27\equiv6$, $4^3=64\equiv1$, $5^3=125\equiv6$, $6^3\equiv6$ → $\{0,1,6\}$ ✓. 원시근 3, 5는 없음 ✓`}
    ]}
  ],
  answer:R`$f(r)=0$, $\displaystyle\sum_{k=0}^{34}f(k)=15$`,
  half:[R`**CRT 분해 + mod 7에서 원시근은 세제곱잉여 아님 → $f(r)=0$**.`, R`**mod 5: 5개, mod 7: 3개 ($0,1,6$) → 15**.`],
  traps:[R`$k=0$도 세야 해요($x=0$). 0을 빼면 $4\times2=8$로 틀려요.`, R`mod 5에서도 제한이 있다고 착각하면 안 돼요($\gcd(3,4)=1$).`]
},

// ═══════════════════════════════════════
'2024b9': {
  kind:'서술형',
  title:R`$r^{ab}$이 원시근임을 증명, $r^{ab}\equiv r^a$ 또는 $r^b$인 $(a,b)$ 개수 $=15$인 소수 $p$`,
  problem:R`$r$을 홀수인 소수 $p$의 원시근(primitive root)이라 하고 $X=\{k\in\mathbb N\mid1\le k<p-1,\ \gcd(k,p-1)=1\}$이라 하자. 임의의 $a,b\in X$에 대하여 $r^{ab}$이 $p$의 원시근임을 보이시오.
또한, $a,b\in X$에 대하여 $r^{ab}\equiv r^a\pmod p$ 또는 $r^{ab}\equiv r^b\pmod p$를 만족시키는 순서쌍 $(a,b)$의 개수를 $|X|$의 식으로 나타내고, 이러한 순서쌍의 개수가 15가 되도록 하는 모든 소수 $p$의 값을 풀이 과정과 함께 쓰시오. (단, $|X|$는 집합 $X$의 원소의 개수이다.) [4점]`,
  idea: R`$\gcd(ab,p-1)=1$ → $r^{ab}$ 원시근. $r^{ab}\equiv r^a$ ⇔ $a(b-1)\equiv0\ (p-1)$ ⇔ $b=1$. 개수 $2|X|-1=15$ → $\varphi(p-1)=8$ → $p-1\in\{15,16,20,24,30\}$ → 소수 $p=17,31$.`,
  flow:[
    {k:'thm',  t:'r^m 원시근 ⇔ gcd(m, p − 1) = 1', d:''},
    {k:'calc', t:'gcd(a, p−1) = gcd(b, p−1) = 1 → gcd(ab, p−1) = 1', d:''},
    {k:'calc', t:'r^(ab) ≡ r^a ⇔ ab ≡ a (p−1) ⇔ b ≡ 1 ⇔ b = 1', d:'a 가역'},
    {k:'calc', t:'개수 = |X| + |X| − 1 = 2|X| − 1', d:'포함배제'},
    {k:'calc', t:'|X| = φ(p−1) = 8 → p − 1 ∈ {15, 16, 20, 24, 30}', d:''},
    {k:'goal', t:'p = 17, 31', d:'16, 21, 25는 소수 아님'}
  ],
  concepts:[C.primroot, C.order, C.phifn],
  methods:[
    {name:'지수(이산로그)로 바꾸기', steps:[
      {t:'증명', b:R`$\mathrm{ord}(r^{ab})=\frac{p-1}{\gcd(ab,p-1)}$. 소수 $q\mid p-1$이 $ab$를 나누면 $q\mid a$ 또는 $q\mid b$ → 모순. 따라서 $\gcd(ab,p-1)=1$, 위수 $p-1$ → 원시근. $\blacksquare$`},
      {t:'조건', b:R`$r^{ab}\equiv r^a$ ⇔ $ab\equiv a\pmod{p-1}$ ⇔ $a(b-1)\equiv0$; $a$가 법 $p-1$에서 가역 → $b\equiv1$ → $b=1$ ($1\le b<p-1$). 마찬가지로 $r^{ab}\equiv r^b$ ⇔ $a=1$.`,
       why:R`원시근의 거듭제곱끼리 비교는 지수를 법 $p-1$로 비교하는 것과 같아요. 그러면 곱셈 합동식이 선형 합동식으로 바뀌어 소거가 가능해져요.`},
      {t:'개수', b:R`"$a=1$ 또는 $b=1$": $|X|+|X|-1=2|X|-1$.`},
      {t:R`$p$`, b:R`$2|X|-1=15$ → $|X|=8$. $1\le k<p-1$이지만 $k=p-1$은 $\gcd\ne1$ ($p\ge5$)이라 $|X|=\varphi(p-1)=8$. $\varphi(n)=8$ ⇔ $n\in\{15,16,20,24,30\}$ → $p\in\{16,17,21,25,31\}$ 중 소수 $17$, $31$.`}
    ]},
    {name:R`$\varphi(n)=8$ 찾기`, steps:[
      {t:'후보', b:R`$\varphi(n)=8$이면 $n$의 소인수 $q$는 $q-1\mid8$ → $q\in\{2,3,5\}$. $2^a3^b5^c$ 조합 중 $\varphi=8$: $15,16,20,24,30$ ✓`}
    ]}
  ],
  answer:R`$r^{ab}$은 원시근 ($\gcd(ab,p-1)=1$); 개수 $2|X|-1$; $p=17,\ 31$`,
  half:[R`**$\gcd(ab,p-1)=1$ → $r^{ab}$ 원시근**.`, R`**$b=1$ 또는 $a=1$ → $2|X|-1$, $\varphi(p-1)=8$ → $p=17,31$**.`],
  traps:[R`$\varphi(n)=8$인 $n$을 하나라도 빠뜨리면 $p$를 놓쳐요(특히 30).`, R`$a=b=1$을 두 번 세지 않기.`]
},

// ═══════════════════════════════════════
'2016a13': {
  kind:'서술형',
  title:R`$23$이 법 89의 원시근, $a=23^{41}$, $a^n\equiv23$인 최소 $n$`,
  problem:R`정수 23은 법(modulo) 89에 대한 원시근(primitive root)이고, 89는 소수이다. 정수 $a=23^{41}$에 대하여 $a^n\equiv23\pmod{89}$를 만족하는 가장 작은 양의 정수 $n$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$23^{41n}\equiv23^1$ ⇔ $41n\equiv1\pmod{88}$. 유클리드 호제법: $1=7\cdot88-15\cdot41$ → $41^{-1}\equiv-15\equiv73$. $n=73$.`,
  flow:[
    {k:'thm',  t:'원시근: r^x ≡ r^y ⇔ x ≡ y (mod 88)', d:''},
    {k:'calc', t:'41n ≡ 1 (mod 88)', d:''},
    {k:'calc', t:'88 = 2·41 + 6, 41 = 6·6 + 5, 6 = 5 + 1', d:''},
    {k:'calc', t:'1 = 7·88 − 15·41', d:'역대입'},
    {k:'goal', t:'n ≡ −15 ≡ 73 → n = 73', d:''}
  ],
  concepts:[C.primroot],
  methods:[
    {name:'지수 비교 + 역원', steps:[
      {t:'변환', b:R`$a^n=23^{41n}\equiv23^1$. 23의 위수 88 → $41n\equiv1\pmod{88}$.`,
       why:R`밑이 원시근이면 "같은 값 ⇔ 지수가 법 $p-1$로 같음"이라, 지수 방정식이 일차 합동식으로 바뀌어요.`},
      {t:'역원', b:R`$88=2\cdot41+6$, $41=6\cdot6+5$, $6=1\cdot5+1$. $1=6-5=6-(41-6\cdot6)=7\cdot6-41=7(88-2\cdot41)-41=7\cdot88-15\cdot41$. $41^{-1}\equiv-15\equiv73$.`},
      {t:'답', b:R`$n=73$. 검산 $41\cdot73=2993=34\cdot88+1$ ✓`}
    ]}
  ],
  answer:R`$73$`,
  half:[R`**원시근이라 $41n\equiv1\pmod{88}$**.`, R`**호제법으로 $41^{-1}\equiv73$ → $n=73$**.`],
  traps:[R`지수를 법 89로 비교하면 틀려요. 법 $p-1=88$.`]
},

// ═══════════════════════════════════════
'2014a5': {
  kind:'기입형',
  title:R`[기입형 5번] $m^{18}$의 끝 두 자리 21 → $m^{294}$의 끝 두 자리`,
  problem:R`(2014학년도 전공A 기입형 5번) 10과 서로소인 양의 정수 $m$에 대하여 $m^{18}$의 마지막 두 자리 수가 21이다. $m^{294}$의 마지막 두 자리 수를 구하시오. [2점]`,
  idea: R`$m^{40}\equiv1\ (100)$. $\gcd(18,40)=2$: $2=9\cdot18-4\cdot40$ → $m^2\equiv21^9\equiv81$. $81^5\equiv1$ → $m^{10}\equiv1$ → $m^{294}\equiv m^4\equiv81^2\equiv61$.`,
  flow:[
    {k:'thm',  t:'오일러: m^40 ≡ 1 (mod 100)', d:'φ(100) = 40'},
    {k:'calc', t:'2 = 9·18 − 4·40 → m² ≡ 21⁹ ≡ 81', d:''},
    {k:'calc', t:'81⁵ ≡ 1 → m^10 ≡ 1', d:''},
    {k:'calc', t:'294 ≡ 4 (mod 10) → m^294 ≡ m⁴ = 81²', d:''},
    {k:'goal', t:'61', d:''}
  ],
  concepts:[C.fermat, C.order],
  methods:[
    {name:R`$m^2$ 복원`, steps:[
      {t:R`$m^2$`, b:R`$9\cdot18-4\cdot40=2$ → $m^2=(m^{18})^9(m^{40})^{-4}\equiv21^9$. $21^2\equiv41$, $21^4\equiv81$, $21^8\equiv61$, $21^9\equiv61\cdot21=1281\equiv81$.`,
       why:R`$m$ 자체는 몰라도 $m^{18}$과 $m^{40}(\equiv1)$을 조합하면 지수 $\gcd(18,40)=2$를 만들 수 있어요(베주 항등식). 그래서 $m^2$가 확정돼요.`},
      {t:'위수', b:R`$81^2\equiv61$, $81^4\equiv21$, $81^5\equiv21\cdot81=1701\equiv1$ → $m^{10}\equiv1$.`},
      {t:'답', b:R`$m^{294}=m^{290}m^4\equiv m^4=(m^2)^2\equiv81^2\equiv61$.`}
    ]}
  ],
  answer:R`$61$`,
  check:[R`$m^{18}\equiv m^8$이므로 $m^8\equiv21$: $61^2=3721\equiv21$ ✓ ($m^4\equiv61$과 일치).`, R`이항정리 $21^5=(1+20)^5\equiv1\pmod{100}$.`],
  traps:[R`$m^{294}\equiv m^{294\bmod40}=m^{14}$으로만 줄이고 멈추면 계산이 막혀요. 위수 10까지 줄여야 해요.`]
},
// ═══════════════════════════════════════
// 거듭제곱 합동식의 해의 개수
// ═══════════════════════════════════════
'2021a11': {
  kind:'서술형',
  title:R`$(x^{10}-1)(x^{10}+x^5+1)(x^{36}-1)\equiv0\pmod{61}$의 해의 개수`,
  problem:R`합동방정식
$$(x^{10}-1)(x^{10}+x^5+1)(x^{36}-1)\equiv0\pmod{61}$$
의 법 61에 대한 해의 개수를 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$\mathbb Z_{61}^\times$는 위수 60 순환군. $x^{10}=1$: $H_{10}$. $x^{10}+x^5+1=0$ ⇔ $x^{15}=1$, $x^5\ne1$: $H_{15}\setminus H_5$ (10개). $x^{36}=1$: $H_{12}$. $|H_{10}\cup H_{12}|=20$, $H_{15}\setminus H_5$ 중 새 것 $10-|H_3\setminus H_1|=8$. 합 28.`,
  flow:[
    {k:'thm',  t:'소수 법 → 곱이 0 ⇔ 한 인수가 0', d:'x = 0은 해 아님'},
    {k:'calc', t:'x¹⁰ = 1 → H₁₀, x³⁶ = 1 → H_gcd(36,60) = H₁₂', d:''},
    {k:'calc', t:R`x¹⁰ + x⁵ + 1 = 0 ⇔ x¹⁵ = 1, x⁵ ≠ 1 → H₁₅ \\ H₅ (10개)`, d:'x¹⁵ − 1 = (x⁵ − 1)(x¹⁰ + x⁵ + 1)'},
    {k:'calc', t:'|H₁₀ ∪ H₁₂| = 10 + 12 − |H₂| = 20', d:''},
    {k:'calc', t:R`(H₁₅ \\ H₅) ∩ (H₁₀ ∪ H₁₂) = H₃ \\ H₁ (2개)`, d:''},
    {k:'goal', t:'20 + 10 − 2 = 28', d:''}
  ],
  concepts:[C.cycsub],
  methods:[
    {name:'부분군으로 세기', steps:[
      {t:'인수별', b:R`$x=0$: 값 $(-1)(1)(-1)=1\ne0$ → 해 아님. 나머지는 위수 60 순환군 원소. $x^{10}\equiv1$: $H_{10}$ (10개). $x^{36}\equiv1$: $H_{\gcd(36,60)}=H_{12}$ (12개).`},
      {t:'가운데 인수', b:R`$x^{15}-1=(x^5-1)(x^{10}+x^5+1)$. $x^{10}+x^5+1\equiv0$이면 $x^{15}\equiv1$; 이때 $x^5\equiv1$이면 $1+1+1=3\not\equiv0$이므로 $x^5\ne1$. 역도 성립 → 해 $=H_{15}\setminus H_5$, $15-5=10$개.`,
       why:R`$x^{10}+x^5+1$은 직접 풀기 어려운 꼴이에요. $x^5-1$을 곱해 $x^{15}-1$로 만들면 "부분군" 언어로 바뀌어 개수를 셀 수 있어요.`},
      {t:'합집합', b:R`$|H_{10}\cup H_{12}|=10+12-|H_2|=20$. $(H_{15}\setminus H_5)\cap H_{10}=H_5\setminus H_5=\varnothing$, $\cap H_{12}=H_3\setminus H_1$ (2개). 새로 추가 $10-2=8$. 합 $28$.`}
    ]}
  ],
  answer:R`$28$`,
  half:[R`**$H_{10}$, $H_{12}$, $H_{15}\setminus H_5$로 해 집합 표현**.`, R`**겹침 $H_2$, $H_3\setminus H_1$ 빼서 $20+8=28$**.`],
  traps:[R`단순히 $10+10+12=32$로 더하면 겹침을 놓쳐요.`]
},

// ═══════════════════════════════════════
'2018a13': {
  kind:'서술형',
  title:R`$x^{n+5}-x^n-x^5+1\equiv0\ (131)$의 해가 5개인 $n\le130$의 개수`,
  problem:R`합동식
$$x^{n+5}-x^n-x^5+1\equiv0\pmod{131}$$
의 법 131에 대한 해의 개수가 5가 되도록 하는 130 이하의 자연수 $n$의 개수를 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$(x^n-1)(x^5-1)$. 해 $=H_d\cup H_5$ ($d=\gcd(n,130)$), 크기 $d+5-\gcd(d,5)=5$ ⇔ $d\in\{1,5\}$. 개수 $\varphi(130)+\varphi(26)=48+12=60$.`,
  flow:[
    {k:'calc', t:'x^(n+5) − xⁿ − x⁵ + 1 = (xⁿ − 1)(x⁵ − 1)', d:'인수분해'},
    {k:'calc', t:'해 = H_d ∪ H₅, d = gcd(n, 130)', d:'gcd(5,130) = 5'},
    {k:'calc', t:'|H_d ∪ H₅| = d + 5 − gcd(d, 5) = 5 ⇔ d ∈ {1, 5}', d:''},
    {k:'goal', t:'φ(130) + φ(26) = 48 + 12 = 60', d:''}
  ],
  concepts:[C.cycsub, C.phifn],
  methods:[
    {name:'인수분해 + 부분군', steps:[
      {t:'인수분해', b:R`$x^n(x^5-1)-(x^5-1)=(x^n-1)(x^5-1)$. $x=0$은 값 1 → 해 아님.`,
       why:R`네 항을 두 개씩 묶으면 공통인수 $x^5-1$이 보여요. 소수 법은 정역이라 곱이 0이면 한쪽이 0이에요.`},
      {t:'조건', b:R`$5\mid d$: 합집합 $=H_d$ → $d=5$. $5\nmid d$: $d+5-1=d+4=5$ → $d=1$. 즉 $\gcd(n,130)\in\{1,5\}$.`},
      {t:'개수', b:R`$\gcd(n,130)=1$: $\varphi(130)=1\cdot4\cdot12=48$. $\gcd=5$: $n=5m$, $\gcd(m,26)=1$, $m\le26$ → $\varphi(26)=12$. 합 60.`}
    ]}
  ],
  answer:R`$60$`,
  half:[R`**$(x^n-1)(x^5-1)$, 해 $=H_d\cup H_5$**.`, R`**$d\in\{1,5\}$ → $48+12=60$**.`],
  traps:[R`$d=5$인 경우($H_d=H_5$)를 빠뜨리면 48로 틀려요.`]
},

// ═══════════════════════════════════════
// 르장드르 기호·이차잉여
// ═══════════════════════════════════════
'2025a11': {
  kind:'서술형',
  title:R`$A=\{5^i\}_{i\le100}$ 중 $x^6\equiv-1\ (157)$의 해 개수, 르장드르 기호 합`,
  problem:R`소수 157의 원시근(primitive root) 5에 대하여 집합 $A$를
$$A=\{5^i\mid i\text{는 100 이하의 양의 정수}\}$$
라고 할 때, 합동식 $x^6+1\equiv0\pmod{157}$의 해가 되는 $A$의 원소의 개수를 풀이 과정과 함께 쓰시오. 또한 다음 식의 값을 풀이 과정과 함께 쓰시오.
$$\sum_{i=1}^{155}\left\{\left(\tfrac{5^i}{157}\right)\left(\tfrac{i^3}{157}\right)\left(\tfrac{157-i}{157}\right)+\left(\tfrac{5^i-1}{157}\right)\right\}$$
(단, $\left(\frac{\cdot}{157}\right)$는 정수 $a$에 대한 르장드르 기호(Legendre symbol)이다.) [4점]`,
  idea: R`$5^{6i}\equiv-1=5^{78}$ ⇔ $6i\equiv78\ (156)$ ⇔ $i\equiv13\ (26)$ → $13,39,65,91$: 4개. 합: 첫 항 $(-1)^i\left(\frac i{157}\right)^2=(-1)^i$ ($157\equiv1\bmod4$), 합 $-1$. 둘째 항 $5^i$가 1 이외 모든 잉여 → $\sum_{b=1}^{155}\left(\frac b{157}\right)=-\left(\frac{156}{157}\right)=-1$. 총 $-2$.`,
  flow:[
    {k:'calc', t:'−1 = 5^78 (위수 2인 유일한 원소)', d:''},
    {k:'calc', t:'5^(6i) ≡ 5^78 ⇔ 6i ≡ 78 (156) ⇔ i ≡ 13 (26)', d:''},
    {k:'calc', t:'i ≤ 100: 13, 39, 65, 91 → 4개', d:''},
    {k:'calc', t:'(5ⁱ/p)(i³/p)((p−i)/p) = (−1)ⁱ(i/p)²(−1/p) = (−1)ⁱ', d:'p ≡ 1 (4)'},
    {k:'calc', t:'Σ(−1)ⁱ (i = 1..155) = −1', d:'홀수 78개, 짝수 77개'},
    {k:'calc', t:'Σ((5ⁱ − 1)/p) = Σ_{b=1}^{155}(b/p) = −(−1/p) = −1', d:''},
    {k:'goal', t:'4개, 합 −2', d:''}
  ],
  concepts:[C.primroot, C.legendre],
  methods:[
    {name:'이산로그 + 르장드르 성질', steps:[
      {t:'해의 개수', b:R`$x=5^i$: $x^6\equiv-1=5^{78}$ ⇔ $6i\equiv78\pmod{156}$ ⇔ $i\equiv13\pmod{26}$. $1\le i\le100$: $13,39,65,91$ → 4개.`,
       why:R`원시근으로 쓰면 곱셈이 지수의 덧셈(법 156)이 되고, $-1$은 지수 $78$이에요. 그래서 거듭제곱 방정식이 일차 합동식이 돼요.`},
      {t:'첫 항', b:R`5는 원시근 → 비잉여 → $\left(\frac{5^i}{157}\right)=(-1)^i$. $\left(\frac{i^3}{157}\right)=\left(\frac i{157}\right)$, $\left(\frac{157-i}{157}\right)=\left(\frac{-1}{157}\right)\left(\frac i{157}\right)=\left(\frac i{157}\right)$. 곱 $=(-1)^i$. $\sum_{i=1}^{155}(-1)^i=-1$.`},
      {t:'둘째 항', b:R`$i=1..155$에서 $5^i$는 1($=5^{156}$)을 뺀 $2,\dots,156$을 한 번씩. $\sum_{a=2}^{156}\left(\frac{a-1}{157}\right)=\sum_{b=1}^{155}\left(\frac b{157}\right)=0-\left(\frac{156}{157}\right)=-\left(\frac{-1}{157}\right)=-1$.`,
       why:R`르장드르 기호의 전체 합이 0이라, 빠진 항 하나만 빼면 돼요. "전체에서 빼기"가 이 유형의 핵심 기술이에요.`},
      {t:'합', b:R`$-1+(-1)=-2$.`}
    ]}
  ],
  answer:R`해의 개수 $4$, 합 $-2$`,
  half:[R`**$-1=5^{78}$ → $i\equiv13\ (26)$ → 4개**.`, R`**첫 항 $(-1)^i$ 합 $-1$, 둘째 항 전체합 0에서 빼기 $-1$ → $-2$**.`],
  traps:[R`$\left(\frac{-1}{157}\right)=1$ 확인 필수 ($157\equiv1\bmod4$).`, R`둘째 합에서 $5^i$가 1을 빼고 다 돈다는 점(범위 $i\le155$).`]
},

// ═══════════════════════════════════════
'2023b10': {
  kind:'서술형',
  title:R`$x^2+23x-k\equiv0\ (75)$가 해를 갖지 않는 $k\in[11,20]$`,
  problem:R`$11\le k\le20$인 정수 $k$에 대하여 합동식
$$x^2+23x-k\equiv0\pmod{75}$$
의 정수해가 존재하지 않도록 하는 모든 $k$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$4$배: $(2x+23)^2\equiv529+4k$. mod 3: $y^2\equiv1+k$ → $k\equiv1$이면 불가(13,16,19). mod 25: $y^2\equiv4(k+1)$ → $k+1$이 법 25 제곱수여야: $k+1\in\{14,16,19,21\}$ 가능 → 불가 $11,12,14,16,17,19$. 합집합 $\{11,12,13,14,16,17,19\}$.`,
  flow:[
    {k:'calc', t:'×4: (2x + 23)² ≡ 529 + 4k (mod 75)', d:'2는 가역, y = 2x + 23 전단사'},
    {k:'calc', t:'mod 3: y² ≡ 1 + k → k ≡ 1 (3)이면 불가', d:'k = 13, 16, 19'},
    {k:'calc', t:'mod 25: y² ≡ 4(k + 1) → (k + 1)이 제곱잉여여야', d:''},
    {k:'calc', t:'k + 1 = 12…21 중 가능: 14, 16, 19, 21 (≡ ±1 mod 5)', d:'15, 20은 5의 배수지만 25 배수 아님 → 불가'},
    {k:'goal', t:'k = 11, 12, 13, 14, 16, 17, 19', d:''}
  ],
  concepts:[C.quadcong, C.crt, C.legendre],
  methods:[
    {name:'완전제곱 + CRT', steps:[
      {t:'변형', b:R`$\gcd(4,75)=1$이라 4배는 가역: $4x^2+92x-4k=(2x+23)^2-529-4k$. $y=2x+23$도 $x\mapsto y$가 전단사 → 해 존재 ⇔ $y^2\equiv529+4k\pmod{75}$ 해 존재.`,
       why:R`이차식은 "제곱근이 있는가"로 바꾸면 르장드르 기호로 판정할 수 있어요. 법이 홀수라 2로 나눌 수 있는 게 열쇠예요.`},
      {t:'mod 3', b:R`$529\equiv1$, $4k\equiv k$: $y^2\equiv1+k$. 제곱은 $0,1$뿐 → $1+k\equiv2$, 즉 $k\equiv1\pmod3$이면 해 없음: $k=13,16,19$.`},
      {t:'mod 25', b:R`$529\equiv4$: $y^2\equiv4(k+1)$ ⇔ $(y/2)^2\equiv k+1$. 법 25에서 제곱수: $0$ 또는 $\pm1\pmod5$인 단원. ($5\mid k+1$이지만 $25\nmid k+1$이면 불가.) $k+1=12,\dots,21$: 가능 $14,16,19,21$ → 불가 $k=11,12,14,16,17,19$.`},
      {t:'결론', b:R`둘 중 하나라도 불가면 해 없음: $k=11,12,13,14,16,17,19$.`}
    ]}
  ],
  answer:R`$k=11,\ 12,\ 13,\ 14,\ 16,\ 17,\ 19$`,
  half:[R`**$(2x+23)^2\equiv529+4k$로 완전제곱**.`, R`**mod 3: $k\equiv1$ 불가 / mod 25: $k+1$ 제곱잉여 판정 → 합집합**.`],
  traps:[R`$k+1=15,20$처럼 5의 배수면 법 5에서는 0(제곱수)이라 통과로 착각하기 쉬워요. 법 25에선 불가.`]
},

// ═══════════════════════════════════════
'2017a13': {
  kind:'서술형',
  title:R`$a_k=k!(2017-k)!$, $\sum_{k=3}^{2014}\left(\frac{a_k}{2017}\right)$`,
  problem:R`$1\le k\le2016$인 자연수 $k$에 대하여 $a_k=k!\times(2017-k)!$일 때, 르장드르 기호(Legendre symbol)의 합
$$\sum_{k=3}^{2014}\left(\frac{a_k}{2017}\right)$$
의 값을 풀이 과정과 함께 쓰시오. (참고: 2017은 소수이다.) [4점]`,
  idea: R`윌슨: $k!(p-1-k)!\equiv(-1)^{k+1}$ → $a_k=(p-k)\cdot k!(p-1-k)!\equiv(-1)^kk$. $p\equiv1\ (4)$ → $\left(\frac{a_k}p\right)=\left(\frac kp\right)$. 전체합 0에서 $k=1,2,2015,2016$ 빼기: 모두 1 ($p\equiv1\bmod8$) → $-4$.`,
  flow:[
    {k:'thm',  t:'윌슨: (p − 1)! ≡ −1 → k!(p−1−k)! ≡ (−1)^(k+1)', d:''},
    {k:'calc', t:'a_k = (p − k)·k!(p−1−k)! ≡ (−k)(−1)^(k+1) = (−1)ᵏk', d:''},
    {k:'calc', t:'p = 2017 ≡ 1 (4) → (a_k/p) = (k/p)', d:''},
    {k:'calc', t:'Σ_{k=1}^{2016}(k/p) = 0', d:''},
    {k:'calc', t:'(1/p) = (2/p) = (−2/p) = (−1/p) = 1', d:'2017 ≡ 1 (8)'},
    {k:'goal', t:'0 − 4 = −4', d:''}
  ],
  concepts:[C.wilson, C.legendre],
  methods:[
    {name:'윌슨 + 전체합 0', steps:[
      {t:R`$a_k$ 정리`, b:R`$(p-1)!=(p-1-k)!\cdot(p-1)(p-2)\cdots(p-k)\equiv(p-1-k)!(-1)^kk!$ → $k!(p-1-k)!\equiv(-1)^{k+1}$. $a_k=(p-k)\cdot(p-1-k)!\,k!\equiv-k(-1)^{k+1}=(-1)^kk$.`,
       why:R`계승의 르장드르 기호는 직접 못 구해요. 윌슨 정리로 계승을 $\pm1$로 없애고 $k$만 남기는 게 핵심이에요.`},
      {t:'기호', b:R`$\left(\frac{-1}{2017}\right)=1$ ($2017\equiv1\bmod4$) → $\left(\frac{a_k}{2017}\right)=\left(\frac k{2017}\right)$.`},
      {t:'합', b:R`$\sum_{k=1}^{2016}\left(\frac kp\right)=0$. 빠진 항: $\left(\frac1p\right)=1$, $\left(\frac2p\right)=1$ ($2017\equiv1\bmod8$), $\left(\frac{2015}p\right)=\left(\frac{-2}p\right)=1$, $\left(\frac{2016}p\right)=\left(\frac{-1}p\right)=1$. 답 $0-4=-4$.`}
    ]}
  ],
  answer:R`$-4$`,
  half:[R`**윌슨으로 $a_k\equiv(-1)^kk$, $(-1/p)=1$ → $(k/p)$**.`, R`**전체합 0 − 양끝 4개(모두 1) = $-4$**.`],
  traps:[R`$\left(\frac2{2017}\right)$은 $2017\bmod8=1$로 판정 ($\pm1\bmod8$이면 1).`, R`합의 범위가 3부터 2014까지라 4개를 빼요.`]
},
// ═══════════════════════════════════════
// 2012·2013 (1차 객관식)
// ═══════════════════════════════════════
'2012a16': {
  isNew:true, year:2012, type:'1차', cat:'primroot', pts:2, kind:'객관식',
  title:R`[1차 16번] $x_n\equiv16x_{n-1}\ (27)$, $x_n\equiv x_0$이 되는 최소 $n$`,
  problem:R`(2012학년도 1차 16번) 정수 $x_0$과 27은 서로소이고, 모든 자연수 $n$에 대하여
$$x_n\equiv16x_{n-1}\pmod{27},\quad0<x_n<27$$
이 성립할 때, $x_n\equiv x_0\pmod{27}$이 되는 최소의 자연수 $n$의 값은? (단, 2는 법 27에 관한 원시근(primitive root)이다.)
① 4　② 9　③ 13　④ 18　⑤ 26`,
  idea: R`$x_n\equiv16^nx_0$ → $16^n\equiv1$ → $n=\mathrm{ord}_{27}(16)$. $16=2^4$, $\mathrm{ord}(2)=\varphi(27)=18$ → $\mathrm{ord}(2^4)=\frac{18}{\gcd(4,18)}=9$. ②`,
  flow:[
    {k:'calc', t:'xₙ ≡ 16ⁿx₀, x₀ 가역 → 16ⁿ ≡ 1', d:''},
    {k:'calc', t:'16 = 2⁴, ord(2) = φ(27) = 18', d:''},
    {k:'thm',  t:'ord(aᵏ) = ord(a)/gcd(k, ord(a))', d:''},
    {k:'goal', t:'18/gcd(4, 18) = 9 → ②', d:''}
  ],
  concepts:[C.order, C.primroot],
  methods:[
    {name:'위수 공식', steps:[
      {t:'풀이', b:R`$x_n\equiv16^nx_0$, $\gcd(x_0,27)=1$ → $16^n\equiv1$. $16=2^4$, 2의 위수 18 → $16$의 위수 $\frac{18}{\gcd(4,18)}=9$. ②`,
       why:R`원시근의 거듭제곱은 위수가 $\frac{p-1}{\gcd(k,p-1)}$로 바로 나와요. 법이 27처럼 소수 거듭제곱이어도 원시근이 있으면 같은 공식이에요.`}
    ]}
  ],
  answer:R`② $9$`,
  check:[R`$16^3=4096=151\cdot27+19$, $16^9\equiv19^3=6859=254\cdot27+1$ ✓`, R`$\varphi(27)=18$.`],
  traps:[R`$\varphi(27)=26$으로 착각하면 ⑤. 27은 소수가 아니에요.`]
},

// ═══════════════════════════════════════
'2012a17': {
  isNew:true, year:2012, type:'1차', cat:'legendre', pts:2, kind:'객관식',
  title:R`[1차 17번] 연립합동식 해 존재 / $x^4\equiv-1$이면 $p\equiv1\ (8)$ / $x^2+2x+5-65y^2=2011$`,
  problem:R`(2012학년도 1차 17번) 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 연립합동식 $x\equiv4\pmod{28}$, $x\equiv6\pmod{36}$의 정수해가 존재한다.
ㄴ. 홀수인 소수 $p$에 대하여 합동식 $x^4\equiv-1\pmod p$의 정수해가 존재하면 $p\equiv1\pmod8$이다.
ㄷ. 부정방정식 $x^2+2x+5-65y^2=2011$의 정수해가 존재한다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄷ　⑤ ㄴ, ㄷ`,
  idea: R`ㄱ $\gcd(28,36)=4\nmid6-4$ ✗. ㄴ $x^8\equiv1$, $x^4\ne1$ → 위수 8 → $8\mid p-1$ ✓. ㄷ $(x+1)^2=2007+65y^2\equiv2\pmod5$, 제곱은 $0,1,4$ ✗. ②`,
  flow:[
    {k:'thm',  t:'ㄱ: 해 존재 ⇔ gcd(28, 36) | 6 − 4 → 4 ∤ 2 ✗', d:''},
    {k:'calc', t:'ㄴ: x⁸ ≡ 1, x⁴ ≡ −1 ≠ 1 → ord(x) = 8 | p − 1 ✓', d:''},
    {k:'calc', t:'ㄷ: (x+1)² = 2007 + 65y² ≡ 2 (mod 5) ✗', d:''},
    {k:'goal', t:'② ㄴ', d:''}
  ],
  concepts:[C.crt, C.order, C.legendre],
  methods:[
    {name:'하나씩', steps:[
      {t:'ㄱ', b:R`$x\equiv4\ (28)$ → $x\equiv0\ (4)$, $x\equiv6\ (36)$ → $x\equiv2\ (4)$. 모순 → 해 없음 ✗.`,
       why:R`법이 서로소가 아니면 공통 약수(여기선 4)에서의 나머지가 일치해야 해요. CRT를 쓰기 전 이 확인이 먼저예요.`},
      {t:'ㄴ', b:R`$x^4\equiv-1$이면 $x^8\equiv1$, $x^4\not\equiv1$ ($p$ 홀수) → $x$의 위수는 8의 약수 중 4의 약수가 아닌 것 = 8. 위수 $\mid p-1$ → $p\equiv1\ (8)$ ✓.`},
      {t:'ㄷ', b:R`$(x+1)^2+4-65y^2=2011$ → $(x+1)^2=2007+65y^2\equiv2\pmod5$. 법 5의 제곱수는 $0,1,4$ → 해 없음 ✗. 답 ②`}
    ]}
  ],
  answer:R`② ㄴ`,
  check:[R`ㄷ은 법 5 (65의 인수)에서 보면 $y$가 사라져 판정이 쉬워요.`, R`ㄴ은 역도 성립하지만 보기는 한 방향만 물어요.`],
  traps:[R`ㄱ에서 $\gcd=4$를 확인하지 않고 CRT로 "항상 존재"라 하면 ⑤.`]
},

// ═══════════════════════════════════════
'2013a15': {
  isNew:true, year:2013, type:'1차', cat:'primroot', pts:2, kind:'객관식',
  title:R`[1차 15번] 3이 법 50의 원시근, $x^{12}\equiv-9\ (50)$의 $1\le x\le25$ 해의 합`,
  problem:R`(2013학년도 1차 15번) 정수 3은 법 50에 대한 원시근(primitive root)이다. 1보다 크거나 같고 25보다 작거나 같은 정수 중 합동식
$$x^{12}\equiv-9\pmod{50}$$
의 해를 모두 더한 값은?
① 22　② 24　③ 26　④ 28　⑤ 30`,
  idea: R`$\varphi(50)=20$, $-1=3^{10}$ → $-9=3^{12}$. $x=3^k$: $12k\equiv12\ (20)$ → $k\equiv1\ (5)$ → $3,3^6,3^{11},3^{16}\equiv3,29,47,21$. 25 이하: $3+21=24$. ②`,
  flow:[
    {k:'calc', t:'φ(50) = 20, −1 ≡ 3^10 → −9 ≡ 3^12', d:''},
    {k:'calc', t:'x = 3ᵏ: 12k ≡ 12 (mod 20) ⇔ k ≡ 1 (mod 5)', d:''},
    {k:'calc', t:'k = 1, 6, 11, 16 → 3, 29, 47, 21', d:'3⁶ = 729 ≡ 29'},
    {k:'goal', t:'1~25: 3 + 21 = 24 → ②', d:''}
  ],
  concepts:[C.primroot, C.linear],
  methods:[
    {name:'이산로그', steps:[
      {t:'지수화', b:R`원시근 3의 위수 20 → $3^{10}\equiv-1$ (위수 2인 원소는 $-1$뿐). $-9=-1\cdot3^2=3^{12}$. 해는 50과 서로소이므로 $x=3^k$.`},
      {t:'선형합동', b:R`$3^{12k}\equiv3^{12}$ ⇔ $12k\equiv12\pmod{20}$ ⇔ $3k\equiv3\pmod5$ ⇔ $k\equiv1\pmod5$ → 법 50에서 해 4개.`,
       why:R`$\gcd(12,20)=4$라 해가 4개예요. 지수 방정식이 선형 합동식으로 바뀌면 해의 개수까지 한 번에 보여요.`},
      {t:'값', b:R`$3^1=3$, $3^6=729\equiv29$, $3^{11}=3^{10}\cdot3\equiv-3\equiv47$, $3^{16}=3^{10}\cdot3^6\equiv-29\equiv21$. 1~25: $3,21$ → 24. ②`}
    ]}
  ],
  answer:R`② $24$`,
  check:[R`$3^{12}\cdot21^{-12}$ 대신 $21\equiv3^{16}$으로 확인: $21^{12}\equiv3^{192}=3^{20\cdot9+12}\equiv3^{12}\equiv-9$ ✓`, R`해는 $x$와 $50-x$ 쌍이 아님(짝수 지수라 $\pm x$ 모두 해: $3,47$ / $21,29$ ✓).`],
  traps:[R`$\varphi(50)=20$ (25·2 → $20\cdot1$). 49로 착각하지 않기.`]
},

// ═══════════════════════════════════════
'2013a16': {
  isNew:true, year:2013, type:'1차', cat:'legendre', pts:2, kind:'객관식',
  title:R`[1차 16번] $-2p$가 법 $935$의 이차잉여일 때 $p$의 이차잉여 고르기 ($-11, 5, 17$)`,
  problem:R`(2013학년도 1차 16번) 소수 $p$ $(p>2)$에 대하여 $-2p$가 $935(=5\times11\times17)$의 이차잉여(quadratic residue)일 때, $p$의 이차잉여만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $-11$　ㄴ. $5$　ㄷ. $17$
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄷ`,
  idea: R`$\left(\frac{-2}5\right)=-1$ → $\left(\frac p5\right)=-1$; $\left(\frac{-2}{11}\right)=1$ → $\left(\frac p{11}\right)=1$; $\left(\frac{-2}{17}\right)=1$ → $\left(\frac p{17}\right)=1$. 상호법칙: $\left(\frac{-11}p\right)=\left(\frac p{11}\right)=1$ ✓, $\left(\frac5p\right)=\left(\frac p5\right)=-1$ ✗, $\left(\frac{17}p\right)=\left(\frac p{17}\right)=1$ ✓. ⑤`,
  flow:[
    {k:'calc', t:'(−2/5) = −1, (−2/11) = 1, (−2/17) = 1', d:''},
    {k:'calc', t:'→ (p/5) = −1, (p/11) = 1, (p/17) = 1', d:'곱셈성'},
    {k:'thm',  t:'이차 상호법칙', d:''},
    {k:'calc', t:'(−11/p) = (p/11) = 1, (5/p) = (p/5) = −1, (17/p) = (p/17) = 1', d:''},
    {k:'goal', t:'⑤ ㄱ, ㄷ', d:''}
  ],
  concepts:[C.qrecip, C.legendre, C.crt],
  methods:[
    {name:'상호법칙', steps:[
      {t:'조건', b:R`법 935의 이차잉여 ⇔ 법 5, 11, 17 각각에서 이차잉여. $\left(\frac{-2}5\right)=\left(\frac35\right)=-1$, $\left(\frac{-2}{11}\right)=\left(\frac{-1}{11}\right)\left(\frac2{11}\right)=(-1)(-1)=1$, $\left(\frac{-2}{17}\right)=1\cdot1=1$. 따라서 $\left(\frac p5\right)=-1$, $\left(\frac p{11}\right)=\left(\frac p{17}\right)=1$.`},
      {t:'ㄱ', b:R`$\left(\frac{-11}p\right)=\left(\frac{-1}p\right)\left(\frac{11}p\right)$, 상호법칙 $\left(\frac{11}p\right)=(-1)^{\frac{p-1}2}\left(\frac p{11}\right)=\left(\frac{-1}p\right)$ → $\left(\frac{-11}p\right)=\left(\frac{-1}p\right)^2=1$ ✓.`,
       why:R`$11\equiv3\pmod4$이라 부호가 $p$에 따라 바뀌는데, 마침 $-1$이 붙어 있어서 그 부호가 정확히 상쇄돼요. $-11\equiv1\pmod4$인 수는 상호법칙이 깔끔해요.`},
      {t:'ㄴ, ㄷ', b:R`$5,17\equiv1\pmod4$ → $\left(\frac5p\right)=\left(\frac p5\right)=-1$ ✗, $\left(\frac{17}p\right)=\left(\frac p{17}\right)=1$ ✓. ⑤`}
    ]}
  ],
  answer:R`⑤ ㄱ, ㄷ`,
  check:[R`$(2/11)$: $11\equiv3\pmod8$ → $-1$. $(2/17)$: $17\equiv1\pmod8$ → $1$.`, R`예: $p=47$이 조건을 만족, $-11\equiv36=6^2\pmod{47}$ ✓.`],
  traps:[R`ㄱ을 $\left(\frac{11}p\right)$만 보고 판단하면 부호를 놓쳐요.`]
}

};
})();
