// 이론서 보강 — 정수론
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['정수론'] = {
home:{},
merge:{},
more:{
  crt:{ways:[
    {n:'공식', f:R`$x\equiv\sum a_iM_iy_i\pmod M$, $M_i=\frac M{m_i}$, $M_iy_i\equiv1\pmod{m_i}$`, w:''},
    {n:'단계적 대입', f:R`$x=a_1+m_1t$를 둘째 식에 대입 → $t$ 결정`, w:'식이 두세 개일 때 가장 빠름.'},
    {n:'법이 서로소가 아닐 때', f:R`$x\equiv a\ (m)$, $x\equiv b\ (n)$ 해 존재 ⇔ $a\equiv b\pmod{\gcd(m,n)}$, 해는 법 $\mathrm{lcm}(m,n)$으로 유일`, w:''},
    {n:'합동식 분해', f:R`$f(x)\equiv0\pmod{mn}$ 해 개수 $=$ (법 $m$ 해 수)$\times$(법 $n$ 해 수)`, w:''}
  ]},
  linear:{ways:[
    {n:'해의 존재와 개수', f:R`$ax\equiv b\pmod n$: $d=\gcd(a,n)\mid b$ ⇔ 해 존재, 해는 법 $n$으로 $d$개`, w:''},
    {n:'역원', f:R`확장 유클리드 $ax+ny=1$ → $a^{-1}\equiv x$`, w:''},
    {n:'일차 디오판토스', f:R`$ax+by=c$: $d\mid c$ ⇔ 해 존재, $x=x_0+\frac bdt$, $y=y_0-\frac adt$`, w:''}
  ]},
  legendre:{ways:[
    {n:'오일러 판정', f:R`$\left(\frac ap\right)\equiv a^{\frac{p-1}2}\pmod p$`, w:''},
    {n:R`$-1$`, f:R`$\left(\frac{-1}p\right)=1$ ⇔ $p\equiv1\pmod4$`, w:''},
    {n:R`$2$`, f:R`$\left(\frac2p\right)=1$ ⇔ $p\equiv\pm1\pmod8$`, w:''},
    {n:'상호법칙', f:R`$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$`, w:R`둘 중 하나라도 $\equiv1\pmod4$면 뒤집어도 같음.`},
    {n:'곱셈성', f:R`$\left(\frac{ab}p\right)=\left(\frac ap\right)\left(\frac bp\right)$`, w:'소인수분해 후 하나씩.'},
    {n:'가우스 보조정리', f:R`$\left(\frac ap\right)=(-1)^\mu$, $\mu=\#\{a,2a,\dots,\frac{p-1}2a$ 중 법 $p$ 나머지가 $\frac p2$보다 큰 것$\}$`, w:''}
  ]},
  primroot:{ways:[
    {n:'존재', f:R`$n=1,2,4,p^k,2p^k$ ($p$ 홀수 소수)`, w:''},
    {n:'개수', f:R`$\varphi(\varphi(n))$개`, w:''},
    {n:'판정', f:R`$\varphi(n)$의 모든 소인수 $q$에 대해 $g^{\varphi(n)/q}\not\equiv1$`, w:''},
    {n:'다른 원시근', f:R`$g^k$, $\gcd(k,\varphi(n))=1$`, w:''},
    {n:'소수 거듭제곱으로 올리기', f:R`$g$가 법 $p$ 원시근이면 $g$ 또는 $g+p$가 법 $p^2$ 원시근`, w:''}
  ]},
  order:{ways:[
    {n:'기본', f:R`$a^m\equiv1$ ⇔ $\mathrm{ord}(a)\mid m$; $\mathrm{ord}(a)\mid\varphi(n)$`, w:''},
    {n:'거듭제곱의 위수', f:R`$\mathrm{ord}(a^k)=\dfrac{\mathrm{ord}(a)}{\gcd(k,\mathrm{ord}(a))}$`, w:''},
    {n:'위수 $d$인 원소 개수', f:R`원시근이 있으면 $d\mid\varphi(n)$마다 $\varphi(d)$개`, w:''}
  ]},
  kroot:{ways:[
    {n:'해의 존재', f:R`$x^k\equiv a\pmod p$ ($p\nmid a$): $d=\gcd(k,p-1)$, 해 존재 ⇔ $a^{\frac{p-1}d}\equiv1$`, w:''},
    {n:'해의 개수', f:R`존재하면 정확히 $d$개`, w:''},
    {n:'지수(이산로그)로', f:R`$g$ 원시근, $x=g^y$, $a=g^b$ → $ky\equiv b\pmod{p-1}$`, w:''},
    {n:R`$k$잉여의 개수`, f:R`$\frac{p-1}d$개`, w:''}
  ]}
},
add:{
'cong/crt':[
  {k:'fta', nk:true, name:'산술의 기본정리 (소인수분해의 존재와 유일성)',
   easy:R`1보다 큰 자연수는 소수들의 곱으로 나타낼 수 있고, 곱하는 순서만 빼면 그 방법은 딱 하나예요.`,
   formal:R`1보다 큰 모든 정수 $n$은 소수이거나 소수들의 곱이며, 이 표현은 순서를 무시하면 **유일**하다: $n=p_1^{k_1}p_2^{k_2}\cdots p_r^{k_r}$ ($p_1<\cdots<p_r$ 소수, $k_i\ge1$). 존재는 강한 귀납법(또는 정렬원리), 유일성은 **유클리드 보조정리** ($p\mid ab\Rightarrow p\mid a$ 또는 $p\mid b$)로 증명한다.`,
   ex:R`$\tau(n)=\prod(k_i+1)$, $\sigma(n)=\prod\frac{p_i^{k_i+1}-1}{p_i-1}$, $\varphi(n)=n\prod(1-\frac1{p_i})$ 모두 소인수분해 꼴에서 바로 계산. $\gcd$·$\mathrm{lcm}$은 지수의 $\min$·$\max$.`,
   tip:R`정수를 다루는 네 가지 꼴 — 나눗셈 정리 꼴 $a=bq+r$, 일차결합 꼴 $ax+by$, 소인수분해 꼴, 십진 꼴 — 중 무엇으로 볼지 먼저 고르기. 유일 인수분해가 실패하는 예($\mathbb Z[\sqrt{-5}]$: $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$)는 현대대수 UFD와 연결.`},
  {k:'wellorder', nk:true, name:'정렬원리와 수학적 귀납법',
   easy:R`음이 아닌 정수들로 된 집합은 (비어 있지 않으면) 반드시 가장 작은 수가 있어요. 이 '가장 작은 것'을 잡는 게 정수론 증명의 단골 수법이에요.`,
   formal:R`**정렬원리**: $\mathbb Z_{\ge0}$의 공집합이 아닌 부분집합은 최소원을 갖는다. **수학적 귀납법**(약한: $P(1)$, $P(k)\Rightarrow P(k+1)$ / 강한: $P(1),\dots,P(k)\Rightarrow P(k+1)$)과 정렬원리는 서로 동치이다.`,
   ex:R`베주 항등식 증명: $S=\{ax+by>0\}$의 최소원 $d$를 잡고, $a$를 $d$로 나눈 나머지가 $S$에 속하면 $d$보다 작아 모순 → $d\mid a$, $d\mid b$ → $d=\gcd(a,b)$.`,
   tip:R`'최소 반례를 잡으면 더 작은 반례가 생긴다 → 모순' (무한강하법)도 정렬원리. 음수가 섞인 집합이나 실수 집합에는 그대로 쓸 수 없음.`},
  {k:'euclid', nk:true, name:'유클리드 호제법과 베주 항등식',
   easy:R`최대공약수는 나눗셈을 반복해 구하고, 거꾸로 올라가면 $ax+by=\gcd$인 $x,y$가 나와요.`,
   formal:R`$\gcd(a,b)=\gcd(b,a\bmod b)$. 베주: $\exists x,y$, $ax+by=\gcd(a,b)$. $\gcd(a,b)=1$ ⇔ $ax+by=1$ 해 존재.`,
   ex:R`$\gcd(240,46)=2$: $2=240\cdot(-9)+46\cdot47$.`}
],
'cong/phi':[
  {k:'arith', nk:true, name:R`수론적 함수: $\tau$, $\sigma$, $\mu$와 곱셈성`,
   easy:R`약수 개수·약수 합 같은 함수는 서로소인 수에 대해 곱으로 쪼개져요.`,
   ways:[
    {n:'약수 개수', f:R`$\tau(p_1^{a_1}\cdots p_r^{a_r})=\prod(a_i+1)$`, w:''},
    {n:'약수 합', f:R`$\sigma(p^a)=\dfrac{p^{a+1}-1}{p-1}$, 곱셈적`, w:R`완전수 ($\sigma(n)=2n$, 짝수): $2^{p-1}(2^p-1)$, $2^p-1$ 소수.`},
    {n:'오일러 φ', f:R`$\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)$, $\sum_{d\mid n}\varphi(d)=n$`, w:''},
    {n:'뫼비우스 반전', f:R`$F(n)=\sum_{d\mid n}f(d)$ ⇔ $f(n)=\sum_{d\mid n}\mu(d)F\left(\frac nd\right)$`, w:R`$\mu(n)=0$ (제곱인수), $(-1)^r$ ($r$개 서로 다른 소수 곱).`}
   ]}
],
'legendre/leg':[
  {k:'twosq', nk:true, name:'두 제곱수의 합 정리',
   easy:R`$4k+1$꼴 소수는 두 제곱수의 합, $4k+3$꼴은 아니에요.`,
   formal:R`홀수 소수 $p=a^2+b^2$ ⇔ $p\equiv1\pmod4$. $n$이 두 제곱수의 합 ⇔ $4k+3$꼴 소인수의 지수가 모두 짝수.`,
   ex:R`$13=4+9$, $21=3\cdot7$은 불가, $45=9\cdot5=36+9$.`},
  {k:'pyth', nk:true, name:'피타고라스 세 쌍',
   easy:R`$a^2+b^2=c^2$의 서로소 해는 공식 하나로 모두 만들어져요.`,
   formal:R`원시 피타고라스 세 쌍: $a=m^2-n^2$, $b=2mn$, $c=m^2+n^2$ ($m>n>0$, $\gcd(m,n)=1$, $m\not\equiv n\pmod2$).`,
   ex:R`$(m,n)=(2,1)$: $(3,4,5)$; $(3,2)$: $(5,12,13)$; $(4,1)$: $(15,8,17)$.`},
  {k:'jacobi', nk:true, name:'야코비 기호',
   easy:R`법이 소수가 아닌 홀수일 때 르장드르 기호를 곱으로 확장. 계산은 편하지만 값 $1$이 제곱잉여를 보장하지 않아요.`,
   formal:R`$\left(\frac an\right)=\prod\left(\frac a{p_i}\right)^{e_i}$ ($n=\prod p_i^{e_i}$). 상호법칙·$-1$·$2$ 공식이 그대로 성립.`,
   ex:R`$\left(\frac2{15}\right)=\left(\frac23\right)\left(\frac25\right)=(-1)(-1)=1$이지만 $2$는 법 $15$ 제곱잉여 아님.`}
],
'primroot/count':[
  {k:'wilsonfer', nk:true, name:'소수 판정 관련 정리 모음',
   easy:R`소수만이 만족하는 합동식들. 반례(가짜 소수)도 함께 알아 둬요.`,
   ways:[
    {n:'윌슨', f:R`$p$ 소수 ⇔ $(p-1)!\equiv-1\pmod p$`, w:'필요충분.'},
    {n:'페르마 소정리', f:R`$p$ 소수, $p\nmid a$ ⇒ $a^{p-1}\equiv1$`, w:R`역은 거짓: $561=3\cdot11\cdot17$ (카마이클 수).`},
    {n:'메르센·페르마 수', f:R`$2^n-1$ 소수 ⇒ $n$ 소수; $2^n+1$ 소수 ⇒ $n=2^k$`, w:''}
   ]}
]
}
};
})();
