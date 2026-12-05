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
};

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
}

};
})();
