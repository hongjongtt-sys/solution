// 예상문항 — 정수론 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['정수론'] || {};
window.YQ = window.YQ || {};
window.YQ['정수론'] = [

// ═════════════ 합동방정식·CRT › 중국인의 나머지 정리 ═════════════
{cat:'cong', sub:'crt', kind:'기입형', pts:2, cards:[],
 title:R`$x\equiv2\ (3)$, $x\equiv3\ (5)$, $x\equiv2\ (7)$의 최소 양의 해`,
 problem:R`연립합동식 $x\equiv2\pmod3$, $x\equiv3\pmod5$, $x\equiv2\pmod7$을 만족하는 가장 작은 자연수 $x$를 구하시오. [2점]`,
 idea:R`$x\equiv2\pmod{21}$ ($3,7$ 공통) → $x=2+21k\equiv2+k\equiv3\pmod5$ → $k\equiv1$ → $23$.`,
 flow:[{k:'calc',t:'x ≡ 2 (mod 3), (mod 7) → x ≡ 2 (mod 21)',d:''},{k:'calc',t:'2 + 21k ≡ 2 + k ≡ 3 (mod 5) → k ≡ 1',d:''},{k:'goal',t:'23',d:''}],
 concepts:[C.crt],
 methods:[
  {name:'같은 나머지 묶기', steps:[
   {t:'계산', b:R`$x\equiv2\pmod{21}$, $21\equiv1\pmod5$이므로 $2+21k\equiv2+k\equiv3\pmod5$ → $k\equiv1$ → $x=23$.`, why:R`두 법에서 나머지가 같으면 곱의 법에서도 같은 나머지예요.`}
  ]},
  {name:'CRT 공식', steps:[
   {t:'공식', b:R`$M=105$, $M_i=35,21,15$, 역원 $35^{-1}\equiv2\ (3)$, $21^{-1}\equiv1\ (5)$, $15^{-1}\equiv1\ (7)$ → $x\equiv2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1=140+63+30=233\equiv23\pmod{105}$ ✓`}
  ]}
 ],
 answer:R`$23$`,
 check:[R`$23=3\cdot7+2=5\cdot4+3=7\cdot3+2$ ✓`],
 traps:[R`해는 $105$를 법으로 유일. 최소 자연수를 묻는지 확인.`]},

{cat:'cong', sub:'crt', kind:'서술형', pts:4, cards:['euclid'],
 title:R`유클리드 호제법·베주 항등식과 $221x\equiv13\pmod{1001}$`,
 problem:R`다음 물음에 답하시오. [4점]

(1) 유클리드 호제법으로 $\gcd(1001,221)$을 구하고, $221a+1001b=\gcd(1001,221)$을 만족하는 정수 $a,b$를 하나 구하시오.
(2) 합동식 $221x\equiv13\pmod{1001}$의 해의 개수를 구하고, 가장 작은 음이 아닌 해를 구하시오.`,
 idea:R`$1001=4\cdot221+117$, $221=117+104$, $117=104+13$, $104=8\cdot13$ → $13$. 역대입: $13=221\cdot(-9)+1001\cdot2$. (2) $13\mid13$ → 해 $13$개, $17x\equiv1\pmod{77}$ → $x\equiv-9\equiv68$.`,
 flow:[{k:'calc',t:'호제법 → gcd = 13',d:''},{k:'calc',t:'역대입: 13 = 221·(−9) + 1001·2',d:''},{k:'thm',t:'ax ≡ b (mod n): d = gcd(a,n) | b이면 해 d개',d:''},{k:'calc',t:'x ≡ −9 ≡ 68 (mod 77)',d:''},{k:'goal',t:'13개, 68',d:''}],
 concepts:[C.linear],
 methods:[
  {name:'호제법과 역대입', steps:[
   {t:'(1) 호제법', b:R`$1001=4\cdot221+117$, $221=1\cdot117+104$, $117=1\cdot104+13$, $104=8\cdot13$ → $\gcd=13$.`},
   {t:'(1) 역대입', b:R`$13=117-104=117-(221-117)=2\cdot117-221=2(1001-4\cdot221)-221=2\cdot1001-9\cdot221$ → $a=-9$, $b=2$.`},
   {t:'(2)', b:R`$d=13\mid13$ → 해는 법 $1001$에서 $13$개. 양변을 13으로 나누면 $17x\equiv1\pmod{77}$, (1)에서 $221\cdot(-9)\equiv13\pmod{1001}$ → $x\equiv-9\equiv68\pmod{77}$. 최소 음이 아닌 해 $68$ (나머지 $68+77k$).`, why:R`베주 항등식의 계수가 곧 '나눈 뒤의 역원'이에요. 호제법 한 번으로 두 문제가 풀려요.`}
  ]}
 ],
 answer:R`(1) $13$, $a=-9,\ b=2$ (2) $13$개, $68$`,
 half:[R`**호제법과 베주 계수**.`, R`**해의 개수 = gcd**와 **법 77로 줄이기**.`],
 traps:[R`해가 13개인데 법 1001에서 하나만 쓰면 감점. '법 77에서 유일'과 구별.`]},

// ═════════════ 합동방정식·CRT › 오일러 φ·선형합동식 ═════════════
{cat:'cong', sub:'phi', kind:'기입형', pts:2, cards:['arith'],
 title:R`$\varphi(n)=8$인 자연수 $n$의 개수`,
 problem:R`$\varphi(n)=8$을 만족하는 자연수 $n$의 개수를 구하시오. (단, $\varphi$는 오일러 함수) [2점]`,
 idea:R`$p-1\mid8$인 소수 $p\in\{2,3,5\}$만 가능. 조합하면 $15,16,20,24,30$ → 5개.`,
 flow:[{k:'calc',t:'p | n ⇒ p − 1 | 8 → p ∈ {2, 3, 5} (7, 9는 아님)',d:''},{k:'calc',t:'φ = 8 조합 탐색',d:''},{k:'goal',t:'15, 16, 20, 24, 30 → 5',d:''}],
 concepts:[C.phifn],
 methods:[
  {name:'소인수 후보', steps:[
   {t:'후보', b:R`$\varphi(p^k)=p^{k-1}(p-1)$이 8의 약수 → $p\in\{2,3,5\}$, $3^2$ 이상·$5^2$ 이상은 불가.`},
   {t:'조합', b:R`$2^a$: $16$. $2^a\cdot3$: $\varphi=2^{a-1}\cdot2=8$ → $a=3$: $24$. $2^a\cdot5$: $2^{a-1}\cdot4=8$ → $a=2$: $20$. $5\cdot3$: $15$. $2\cdot3\cdot5$: $30$. → 5개.`}
  ]}
 ],
 answer:R`$5$`,
 check:[R`$\varphi(15)=8$, $\varphi(16)=8$, $\varphi(20)=8$, $\varphi(24)=8$, $\varphi(30)=8$ ✓`],
 traps:[R`$\varphi(2m)=\varphi(m)$ ($m$ 홀수)이라 $15$와 $30$이 짝으로 나와요.`]},

{cat:'cong', sub:'phi', kind:'서술형', pts:4, cards:['arith'],
 title:R`$12x\equiv18\pmod{30}$의 해와 $\varphi(n)=\frac n2$의 조건`,
 problem:R`다음 물음에 답하시오. [4점]

(1) 합동식 $12x\equiv18\pmod{30}$의 해를 법 $30$에 대하여 모두 구하시오.
(2) $\varphi(n)=\dfrac n2$을 만족하는 자연수 $n$은 $2$의 거듭제곱뿐임을 보이시오.`,
 idea:R`(1) $\gcd(12,30)=6\mid18$ → 6개, $2x\equiv3\pmod5$ → $x\equiv4$ → $4,9,14,19,24,29$. (2) $\frac{\varphi(n)}n=\prod_{p\mid n}\left(1-\frac1p\right)=\frac12$ → 홀수 소인수가 있으면 $\frac12$보다 작아짐.`,
 flow:[{k:'calc',t:'gcd(12,30) = 6 | 18 → 해 6개',d:''},{k:'calc',t:'2x ≡ 3 (mod 5) → x ≡ 4',d:''},{k:'goal',t:'4, 9, 14, 19, 24, 29',d:''},{k:'calc',t:'φ(n)/n = Π(1 − 1/p)',d:''},{k:'goal',t:'= 1/2 ⟺ 소인수 2뿐',d:''}],
 concepts:[C.linear, C.phifn],
 methods:[
  {name:'gcd로 나누기 / 곱 공식', steps:[
   {t:'(1)', b:R`$6\mid18$ → 양변과 법을 6으로 나눔: $2x\equiv3\pmod5$ → $x\equiv3\cdot3=9\equiv4\pmod5$. 법 30에서 $x=4,9,14,19,24,29$.`},
   {t:'(2)', b:R`$\frac n2$가 정수여야 하므로 $n$은 짝수, $n=2^km$ ($k\ge1$, $m$ 홀수). $\varphi(n)=2^{k-1}\varphi(m)=\frac n2=2^{k-1}m$ → $\varphi(m)=m$ → $m=1$ ($m>1$이면 $\varphi(m)<m$). 따라서 $n=2^k$. 역으로 $\varphi(2^k)=2^{k-1}$ ✓. (곱 공식으로 보면 $\prod_{p\mid n}(1-\frac1p)=\frac12$에서 홀수 소인수가 있으면 $\frac12$보다 작아져요.)`}
  ]}
 ],
 answer:R`(1) $x\equiv4,9,14,19,24,29\pmod{30}$ (2) $\prod(1-\frac1p)=\frac12$ ⟺ 소인수가 2뿐`,
 half:[R`**gcd 6과 축소 합동식**.`, R`**$\varphi(n)/n$ 곱 공식**.`],
 traps:[R`(1)에서 $x\equiv4\pmod5$ 하나만 쓰면 '법 30의 모든 해' 요구를 못 채워요.`]},

// ═════════════ 원시근·위수·이산로그 › 위수·원시근 ═════════════
{cat:'primroot', sub:'order', kind:'기입형', pts:2, cards:[],
 title:R`법 $25$의 원시근의 개수`,
 problem:R`법 $25$에 대한 원시근(primitive root)의 개수를 구하시오. [2점]`,
 idea:R`$25=5^2$은 원시근이 존재, 개수 $\varphi(\varphi(25))=\varphi(20)=8$.`,
 flow:[{k:'thm',t:'원시근 존재: 1, 2, 4, pᵏ, 2pᵏ',d:''},{k:'thm',t:'개수 = φ(φ(n))',d:''},{k:'calc',t:'φ(25) = 20, φ(20) = 8',d:''},{k:'goal',t:'8',d:''}],
 concepts:[C.primroot, C.order],
 methods:[
  {name:'공식', steps:[
   {t:'계산', b:R`$\mathbb Z_{25}^*$는 위수 20인 순환군 → 생성원 $\varphi(20)=8$개.`, why:R`예: 2의 위수는 20 (원시근). 원시근 $g$에서 $g^k$ ($\gcd(k,20)=1$)가 모든 원시근이에요.`}
  ]}
 ],
 answer:R`$8$`,
 check:[R`$2^{10}\equiv-1\pmod{25}$ → 2의 위수 20 ✓`],
 traps:[R`$\varphi(25)=20$을 답으로 쓰는 실수.`]},

{cat:'primroot', sub:'order', kind:'서술형', pts:4, cards:[],
 title:R`법 11의 원시근 2와 지수(이산로그)로 $x^3\equiv7$ 풀기`,
 problem:R`다음 물음에 답하시오. [4점]

(1) $2$가 법 $11$에 대한 원시근임을 보이시오.
(2) 지수(index, 이산로그)를 이용하여 합동식 $x^3\equiv7\pmod{11}$의 해를 구하시오.`,
 idea:R`(1) 위수는 10의 약수: $2^2=4$, $2^5\equiv10\ne1$ → 위수 10. (2) $2^7\equiv7$ → $\mathrm{ind}\,7=7$. $3\,\mathrm{ind}\,x\equiv7\pmod{10}$ → $\mathrm{ind}\,x\equiv9$ → $x\equiv2^9\equiv6$.`,
 flow:[{k:'calc',t:'2² = 4, 2⁵ ≡ −1 → 위수 10',d:''},{k:'calc',t:'2⁷ = 128 ≡ 7 → ind 7 = 7',d:''},{k:'calc',t:'3 ind x ≡ 7 (mod 10) → ind x ≡ 9',d:''},{k:'goal',t:'x ≡ 2⁹ ≡ 6',d:''}],
 concepts:[C.primroot, C.kroot, C.order],
 methods:[
  {name:'지수 변환', steps:[
   {t:'(1)', b:R`2의 위수는 $\varphi(11)=10$의 약수 $1,2,5,10$. $2^2=4$, $2^5=32\equiv-1$ → 2, 5 아님 → 위수 10 → 원시근.`, why:R`위수 후보는 $\frac{10}{q}$ ($q$: 10의 소인수) 꼴만 확인하면 돼요: $2^{5}$, $2^{2}$.`},
   {t:'(2) 지수표', b:R`$2^k\bmod11$: $1,2,4,8,5,10,9,7,3,6$ ($k=0..9$) → $\mathrm{ind}\,7=7$.`},
   {t:'(2) 풀이', b:R`$3\,\mathrm{ind}\,x\equiv7\pmod{10}$, $3^{-1}\equiv7$ → $\mathrm{ind}\,x\equiv49\equiv9$ → $x\equiv2^9\equiv6$. ($\gcd(3,10)=1$이라 해가 유일)`}
  ]},
  {name:'검산', steps:[
   {t:'대입', b:R`$6^3=216=11\cdot19+7$ ✓`}
  ]}
 ],
 answer:R`(1) $2^2\ne1$, $2^5\ne1$ (2) $x\equiv6\pmod{11}$`,
 half:[R`**위수 후보 약수 확인**.`, R`**지수 합동식 $3\,\mathrm{ind}\,x\equiv7\pmod{10}$**.`],
 traps:[R`지수 합동식의 법은 11이 아니라 $\varphi(11)=10$.`]},

// ═════════════ 원시근·위수·이산로그 › 거듭제곱 합동식 ═════════════
{cat:'primroot', sub:'count', kind:'기입형', pts:2, cards:[],
 title:R`$x^3\equiv5\pmod{13}$의 해의 개수`,
 problem:R`합동식 $x^3\equiv5\pmod{13}$의 해의 개수를 법 $13$에 대하여 구하시오. [2점]`,
 idea:R`$d=\gcd(3,12)=3$, 해 존재 ⟺ $5^{12/3}=5^4\equiv1$. $5^2=25\equiv-1$ → $5^4\equiv1$ → 해 3개.`,
 flow:[{k:'thm',t:'xᵏ ≡ a (mod p): a^{(p−1)/d} ≡ 1이면 해 d개',d:''},{k:'calc',t:'d = 3, 5⁴ ≡ 1',d:''},{k:'goal',t:'3',d:''}],
 concepts:[C.kroot, C.cycsub],
 methods:[
  {name:'오일러 판정', steps:[
   {t:'판정', b:R`$5^4=(5^2)^2\equiv(-1)^2=1\pmod{13}$ → 3제곱잉여 → 해 $d=3$개 ($x\equiv7,8,11$).`}
  ]}
 ],
 answer:R`$3$`,
 check:[R`$7^3=343=13\cdot26+5$ ✓`],
 traps:[R`3차식이니 '최대 3개'만 쓰고 존재 판정을 빼지 않기.`]},

{cat:'primroot', sub:'count', kind:'서술형', pts:4, cards:['wilsonfer'],
 title:R`윌슨 정리로 $15!\bmod17$, 페르마 판정의 역이 거짓인 예 341`,
 problem:R`다음 물음에 답하시오. [4점]

(1) 윌슨 정리를 이용하여 $15!$을 $17$로 나눈 나머지를 구하시오.
(2) $2^{340}\equiv1\pmod{341}$임을 보이고, 이것이 '$a^{n-1}\equiv1\pmod n$이면 $n$은 소수'가 거짓임을 보여 주는 예임을 설명하시오. (단, $341=11\times31$)`,
 idea:R`(1) $16!\equiv-1$, $16\equiv-1$ → $15!\equiv1$. (2) $2^{10}=1024\equiv1\pmod{11}$이고 $2^5=32\equiv1\pmod{31}$ → $2^{340}\equiv1$ (CRT). 341은 합성수 → 페르마 의사소수.`,
 flow:[{k:'thm',t:'윌슨: (p−1)! ≡ −1 (mod p)',d:''},{k:'calc',t:'16! = 15!·16 ≡ −15! ≡ −1',d:''},{k:'goal',t:'15! ≡ 1',d:''},{k:'calc',t:'2¹⁰ ≡ 1 (11), 2⁵ ≡ 1 (31) → 2³⁴⁰ ≡ 1',d:''},{k:'goal',t:'341 합성수 → 역은 거짓',d:''}],
 concepts:[C.wilson, C.fermat, C.crt],
 methods:[
  {name:'윌슨 / CRT', steps:[
   {t:'(1)', b:R`$16!\equiv-1\pmod{17}$, $16\equiv-1$ → $15!\cdot(-1)\equiv-1$ → $15!\equiv1$.`},
   {t:'(2) 계산', b:R`법 11: $2^{10}\equiv1$ (페르마), $340=34\cdot10$ → $2^{340}\equiv1$. 법 31: $2^5=32\equiv1$, $340=68\cdot5$ → $2^{340}\equiv1$. CRT로 $2^{340}\equiv1\pmod{341}$.`},
   {t:'(2) 의미', b:R`페르마 소정리는 '$p$ 소수 ⇒ $a^{p-1}\equiv1$'이고 그 역은 성립하지 않아요. $341$은 합성수인데 $2^{340}\equiv1$ → 반례(밑 2에 대한 페르마 의사소수).`, why:R`그래서 페르마 판정은 '합성수 판정'에만 확실하고, 통과했다고 소수라고 단정할 수 없어요.`}
  ]}
 ],
 answer:R`(1) $1$ (2) 법 11, 31에서 각각 1 → $2^{340}\equiv1$; 341은 합성수이므로 역의 반례`,
 half:[R`**윌슨 정리로 $15!\equiv1$**.`, R`**법 11, 31로 나누어 계산**.`],
 traps:[R`(1)에서 $16\equiv-1$을 쓰지 않고 직접 곱하면 계산이 길어져요.`]},

// ═════════════ 르장드르기호·이차잉여 ═════════════
{cat:'legendre', sub:'leg', kind:'기입형', pts:2, cards:['jacobi'],
 title:R`르장드르 기호 $\left(\frac{30}{71}\right)$`,
 problem:R`르장드르 기호 $\left(\dfrac{30}{71}\right)$의 값을 구하시오. [2점]`,
 idea:R`$\left(\frac2{71}\right)=1$ ($71\equiv7\pmod8$), $\left(\frac3{71}\right)=-\left(\frac{71}3\right)=-\left(\frac23\right)=1$, $\left(\frac5{71}\right)=\left(\frac{71}5\right)=\left(\frac15\right)=1$ → $1$.`,
 flow:[{k:'calc',t:'(30/71) = (2/71)(3/71)(5/71)',d:''},{k:'calc',t:'(2/71) = 1 (71 ≡ 7 mod 8)',d:''},{k:'thm',t:'상호법칙: (3/71) = −(71/3) = −(2/3) = 1',d:''},{k:'calc',t:'(5/71) = (71/5) = (1/5) = 1',d:''},{k:'goal',t:'1',d:''}],
 concepts:[C.legendre, C.qrecip],
 methods:[
  {name:'곱셈성 + 상호법칙', steps:[
   {t:'분해', b:R`$30=2\cdot3\cdot5$.`},
   {t:'각 인수', b:R`$71\equiv7\pmod8$ → $\left(\frac2{71}\right)=1$. $3\equiv71\equiv3\pmod4$ → $\left(\frac3{71}\right)=-\left(\frac{71}{3}\right)=-\left(\frac23\right)=-(-1)=1$. $5\equiv1\pmod4$ → $\left(\frac5{71}\right)=\left(\frac{71}5\right)=\left(\frac15\right)=1$.`},
   {t:'답', b:R`$1\cdot1\cdot1=1$ (실제로 $32^2=1024\equiv30\pmod{71}$).`}
  ]}
 ],
 answer:R`$1$`,
 check:[R`$32^2=1024=71\cdot14+30$ ✓`],
 traps:[R`둘 다 $3\pmod4$일 때만 부호가 바뀌어요.`]},

{cat:'legendre', sub:'leg', kind:'서술형', pts:4, cards:['twosq'],
 title:R`두 제곱수의 합으로 나타나는 수: $85$, $21$, $98$`,
 problem:R`페르마의 두 제곱수 정리에 대하여 다음 물음에 답하시오. [4점]

(1) 자연수 $n$이 두 정수의 제곱의 합으로 나타나기 위한 필요충분조건을 소인수분해를 이용하여 쓰시오.
(2) $85$, $21$, $98$이 각각 두 제곱수의 합으로 나타나는지 판정하고, 나타나는 경우 실제로 나타내시오.`,
 idea:R`$n$의 소인수분해에서 $4k+3$꼴 소수의 지수가 모두 짝수. $85=5\cdot17$ ✓ ($2^2+9^2=6^2+7^2$), $21=3\cdot7$ ✗, $98=2\cdot7^2$ ✓ ($7^2+7^2$).`,
 flow:[{k:'thm',t:'4k+3꼴 소수의 지수가 모두 짝수 ⟺ 두 제곱수의 합',d:''},{k:'calc',t:'85 = 5·17 (둘 다 4k+1)',d:''},{k:'calc',t:'21 = 3·7 (지수 1)',d:''},{k:'calc',t:'98 = 2·7² (지수 2)',d:''},{k:'goal',t:'○ × ○',d:''}],
 concepts:[C.legendre],
 methods:[
  {name:'소인수 판정 + 항등식', steps:[
   {t:'(1)', b:R`$n=a^2+b^2$ ⟺ $n$의 소인수분해에서 $p\equiv3\pmod4$인 소수 $p$의 지수가 모두 짝수.`, why:R`$4k+1$꼴 소수는 두 제곱수의 합이고, 합의 곱은 $(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2$로 다시 두 제곱수의 합이에요.`},
   {t:'(2) 85', b:R`$5=1^2+2^2$, $17=1^2+4^2$ → $(1\cdot1-2\cdot4)^2+(1\cdot4+2\cdot1)^2=49+36$ → $85=7^2+6^2$ (또 $2^2+9^2$).`},
   {t:'(2) 21, 98', b:R`$21=3\cdot7$: $3,7$의 지수 1(홀수) → 불가. $98=2\cdot7^2$: $7$의 지수 2 → 가능, $98=7^2+7^2$.`}
  ]}
 ],
 answer:R`(1) $4k+3$꼴 소인수의 지수가 모두 짝수 (2) $85=6^2+7^2$, $21$ 불가, $98=7^2+7^2$`,
 half:[R`**판정 조건**.`, R`**세 수의 판정**.`],
 traps:[R`$21$은 제곱수 합처럼 보여도($16+5$) 안 돼요. 소인수로 판정하세요.`]}
];
})();
