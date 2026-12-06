// 새 해설(v2) — 위상수학
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  prodtop:{name:R`적위상: 기저 $U\times V$, 폐포·내부는 성분별`,
    easy:R`적공간의 기본 열린집합은 "열린집합 × 열린집합"이에요. 그래서 곱집합 $A\times B$의 폐포와 내부는 각 성분에서 따로 구해 곱하면 돼요. 경계는 폐포에서 내부를 빼요.`,
    formal:R`$\overline{A\times B}=\overline A\times\overline B$, $(A\times B)^\circ=A^\circ\times B^\circ$, $b(E)=\overline E\setminus E^\circ$. (일반 집합이면 점마다 기본근방 $U\times V$로 판정.)`,
    ex:R`$\overline{(0,1)}=\mathbb R$ (여가산위상) → $\overline{(0,1)\times G}=\mathbb R\times\overline G$.`},
  mintop:{name:'특수 위상의 최소 근방 찾기',
    easy:R`특수 위상 문제는 "각 점의 가장 작은(기본) 근방이 어떻게 생겼나"부터 그려요. 시에르핀스키 공간에서 $b$의 근방은 전체뿐, 여가산위상의 열린집합은 여집합이 가산, 아래끝위상은 $[x,x+\varepsilon)$처럼 한쪽으로만 뻗어요.`,
    formal:R`$x\in\overline A$ ⇔ $x$의 모든 기본근방이 $A$와 만남. $x\in A^\circ$ ⇔ 어떤 기본근방 $\subseteq A$. $x\in A'$ ⇔ 모든 기본근방이 $A\setminus\{x\}$와 만남.`,
    ex:R`$f(n)=n^2$로 유도된 위상: 열린집합 = $\{n,-n\}$ 블록들의 합집합.`},
  derived:{name:'도집합(극한점)과 폐포',
    easy:R`도집합 $A'$는 "자기 자신 말고도 $A$의 점이 근방마다 있는 점"이에요. $\overline A=A\cup A'$. 비하우스도르프 공간에서는 다른 점이 근방을 공유해서 이상한 극한점이 생겨요.`,
    formal:R`$A'=\{x\mid\forall U\ni x,\ U\cap(A\setminus\{x\})\ne\varnothing\}$, $\overline A=A\cup A'$.`,
    ex:R`시에르핀스키×$\mathbb R$: $(b,0)$의 근방은 늘 $(a,0)$을 포함.`},
  sinecurve:{name:'위상수학자의 사인곡선',
    easy:R`$y=\sin\frac1x$ ($x>0$)의 그래프는 $x\to0^+$에서 $-1$과 1 사이를 무한히 진동해서, 폐포에 선분 $\{0\}\times[-1,1]$이 추가돼요.`,
    formal:R`$G=\{(x,\sin\frac1x):x>0\}$ ⇒ $\overline G=G\cup(\{0\}\times[-1,1])$ (보통위상).`,
    ex:R`$(0,c)$: $x_n=\frac1{\arcsin c+2\pi n}\to0$, $\sin\frac1{x_n}=c$.`},
};

window.V2['위상수학'] = {

// ═══════════════════════════════════════
// 적공간·특수위상의 폐포·내부
// ═══════════════════════════════════════
'2027a4': {
  isNew:true, year:2027, type:'전공A', cat:'basic', pts:2, kind:'기입형',
  title:R`시에르핀스키 공간 $\{a,b\}\times\mathbb R$에서 $A=\{(a,0),(b,1)\}$의 폐포와 도집합`,
  problem:R`집합 $X=\{a,b\}$의 위상 $\mathfrak J_X=\{\varnothing,\{a\},X\}$와 실수 전체의 집합 $\mathbb R$의 보통위상(usual topology) $\mathfrak J_{\mathbb R}$에 대하여 적공간(곱공간, product space) $(X,\mathfrak J_X)\times(\mathbb R,\mathfrak J_{\mathbb R})$의 부분집합
$$A=\{(a,0),(b,1)\}$$
의 폐포(closure) $\overline A$와 유도집합(도집합, set of accumulation points, set of limit points, derived set) $A'$을 구하여 순서대로 쓰시오. [2점]`,
  idea: R`기본근방: $(a,t)$는 $\{a\}\times V$, $(b,t)$는 $X\times V$. 폐포: $(a,0)$, $(b,0)$ (근방 $X\times V$가 $(a,0)$ 포함), $(b,1)$. 도집합: $(b,0)$만 (자기 아닌 점 $(a,0)$이 늘 근방에). $\overline A=\{(a,0),(b,0),(b,1)\}$, $A'=\{(b,0)\}$.`,
  flow:[
    {k:'thm',  t:'a의 최소 근방 {a}, b의 근방은 X뿐', d:''},
    {k:'calc', t:'(a, t): {a} × V가 A와 만남 ⇔ t = 0', d:''},
    {k:'calc', t:'(b, t): X × V가 A와 만남 ⇔ t ∈ {0, 1}', d:''},
    {k:'calc', t:'Ā = {(a,0), (b,0), (b,1)}', d:''},
    {k:'calc', t:'A′: (b,0)의 근방은 (a,0) 포함 ✓, (a,0)·(b,1)은 고립점', d:''},
    {k:'goal', t:'Ā = {(a,0),(b,0),(b,1)}, A′ = {(b,0)}', d:''}
  ],
  concepts:[C.mintop, C.derived, C.prodtop],
  methods:[
    {name:'점별 기본근방 판정', steps:[
      {t:'근방', b:R`$X$에서 $a$의 기본근방 $\{a\}$, $b$의 근방은 $X$뿐. 적공간 기본근방: $(a,t)$는 $\{a\}\times(t-\varepsilon,t+\varepsilon)$, $(b,t)$는 $X\times(t-\varepsilon,t+\varepsilon)$.`,
       why:R`비하우스도르프 성분($X$)이 섞이면 직관이 틀리기 쉬워요. "각 점의 가장 작은 근방"을 먼저 적어 두고 하나씩 판정하는 게 가장 안전해요.`},
      {t:'폐포', b:R`$(a,t)$: $\{a\}\times V$에 $A$의 점은 $(a,0)$뿐 → $t=0$. $(b,t)$: $X\times V$는 $(a,0)$ 또는 $(b,1)$을 담아야 → $t\in\{0,1\}$. $\overline A=\{(a,0),(b,0),(b,1)\}$.`},
      {t:'도집합', b:R`$(a,0)$: $\{a\}\times V$ 안의 $A$의 점은 자기 자신뿐 → ✗. $(b,1)$: $X\times V$ ($V\not\ni0$) 안에는 $(b,1)$만 → ✗. $(b,0)$: $X\times V\ni(a,0)\ne(b,0)$ → ✓. $A'=\{(b,0)\}$.`}
    ]}
  ],
  answer:R`$\overline A=\{(a,0),(b,0),(b,1)\}$, $A'=\{(b,0)\}$`,
  check:[R`$\overline A=A\cup A'$ ✓.`, R`$(a,1)$은 폐포에 없음: 근방 $\{a\}\times V$가 $A$와 안 만남.`],
  traps:[R`보통 $\mathbb R^2$처럼 생각해 $\overline A=A$, $A'=\varnothing$으로 쓰면 틀려요.`]
},

// ═══════════════════════════════════════
'2025b7': {
  kind:'서술형',
  title:R`여가산위상 × 보통위상 $\mathbb R^2$, $S=(0,1)\times\{(x,\sin\frac1x)\}$의 내부·폐포`,
  problem:R`실수 전체의 집합 $\mathbb R$ 위의 여가산위상(cocountable topology, countable complement topology) $\mathfrak J_1$을
$$\mathfrak J_1=\{U\subseteq\mathbb R\mid\mathbb R-U\text{는 가산집합}\}\cup\{\varnothing\}$$
이라 하고, 좌표평면 $\mathbb R^2$ 위의 보통위상(usual topology)을 $\mathfrak J_2$라고 하자. 적공간(곱공간, product space) $(\mathbb R,\mathfrak J_1)\times(\mathbb R^2,\mathfrak J_2)$에서 집합
$$S=\{x\in\mathbb R\mid0<x<1\}\ \times$$ $$\left\{(x,y)\ \middle|\ x>0,\ y=\sin\tfrac1x\right\}$$
의 내부(interior) $S^\circ$와 폐포(closure) $\overline S$를 각각 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`성분별: 여가산위상에서 $(0,1)^\circ=\varnothing$ (공이 아닌 열린집합은 여집합 가산이라 $(0,1)$에 못 들어감), $\overline{(0,1)}=\mathbb R$ (닫힌집합은 가산집합 또는 $\mathbb R$). $G$의 폐포 $G\cup\{0\}\times[-1,1]$. → $S^\circ=\varnothing$, $\overline S=\mathbb R\times(G\cup\{0\}\times[-1,1])$.`,
  flow:[
    {k:'thm',  t:'(A × B)° = A° × B°, cl(A × B) = Ā × B̄', d:''},
    {k:'calc', t:'여가산: (0,1)° = ∅ (열린집합은 여집합 가산)', d:''},
    {k:'calc', t:'여가산: (0,1)의 폐포 = ℝ (닫힌집합은 가산 또는 ℝ)', d:''},
    {k:'calc', t:'G = 사인곡선, Ḡ = G ∪ ({0} × [−1, 1])', d:''},
    {k:'goal', t:'S° = ∅, S̄ = ℝ × (G ∪ {0}×[−1,1])', d:''}
  ],
  concepts:[C.prodtop, C.mintop, C.sinecurve],
  methods:[
    {name:'성분별 계산', steps:[
      {t:'여가산 성분', b:R`공집합이 아닌 열린집합 $U$는 $\mathbb R\setminus U$가 가산 → $U$는 비가산이고 $(0,1)$ 밖의 점도 반드시 포함 ($\mathbb R\setminus(0,1)$이 비가산이라). 따라서 $(0,1)^\circ=\varnothing$. 닫힌집합은 가산집합이거나 $\mathbb R$ → $(0,1)$을 포함하는 닫힌집합은 $\mathbb R$뿐 → $\overline{(0,1)}=\mathbb R$.`,
       why:R`여가산위상은 열린집합이 "아주 크고" 닫힌집합이 "아주 작은" 위상이에요. 그래서 비가산 집합은 내부가 비고 폐포가 전체가 되는 극단적 결과가 나와요.`},
      {t:'사인곡선', b:R`$G$의 점 $(x,\sin\frac1x)$에서 $x\to0^+$이면 $y$가 $[-1,1]$을 무한히 왕복 → 극한점 $\{0\}\times[-1,1]$. 그 외 극한점 없음 ($G$는 $x>0$에서 닫힌 그래프). $\overline G=G\cup(\{0\}\times[-1,1])$.`},
      {t:'결론', b:R`$S^\circ=\varnothing\times G^\circ=\varnothing$. $\overline S=\mathbb R\times\left(G\cup(\{0\}\times[-1,1])\right)$.`}
    ]}
  ],
  answer:R`$S^\circ=\varnothing$, $\overline S=\mathbb R\times\left(\left\{\left(x,\sin\frac1x\right)\middle|x>0\right\}\cup(\{0\}\times[-1,1])\right)$`,
  half:[R`**여가산위상: $(0,1)^\circ=\varnothing$, $\overline{(0,1)}=\mathbb R$**.`, R`**사인곡선 폐포 + 곱 공식 → $S^\circ=\varnothing$, $\overline S$**.`],
  traps:[R`여가산 성분의 폐포를 $[0,1]$로 쓰면 틀려요(보통위상 착각).`]
},

// ═══════════════════════════════════════
'2016a12': {
  kind:'서술형',
  title:R`$(\mathbb R,\mathfrak J_l)\times(\mathbb R,\mathfrak J_u)$에서 닫힌 단위원판의 내부·폐포·경계`,
  problem:R`실수 전체의 집합 $\mathbb R$에서 $\{[a,b)\mid a,b\in\mathbb R\}$를 기저(base, basis)로 하는 위상을 $\mathfrak J_l$이라 하고, $\{(a,b]\mid a,b\in\mathbb R\}$를 기저로 하는 위상을 $\mathfrak J_u$라 하자. 적공간(곱공간, product space) $(\mathbb R,\mathfrak J_l)\times(\mathbb R,\mathfrak J_u)$에서 집합
$$A=\{(x,y)\in\mathbb R\times\mathbb R\mid x^2+y^2\le1\}$$
의 내부(interior) $A^\circ$를 풀이 과정과 함께 쓰시오. 또한 $A$의 폐포(closure) $\overline A$와 $A$의 경계(boundary) $b(A)$를 구하시오. [4점]`,
  idea: R`기본근방 $[x,x+\varepsilon)\times(y-\delta,y]$ (오른쪽·아래로 뻗음). 경계원 위에서 오른쪽·아래가 원 안쪽인 곳: $x<0$, $y>0$인 열린 호. $A^\circ=\{x^2+y^2<1\}\cup\{x^2+y^2=1,x<0,y>0\}$. 보통위상보다 섬세 → $A$는 닫힘 → $\overline A=A$, $b(A)=$ 원 $-$ 그 호.`,
  flow:[
    {k:'thm',  t:'기본근방 [x, x+ε) × (y−δ, y]', d:'오른쪽·아래로 뻗는 상자'},
    {k:'calc', t:'원 내부의 점은 내부점', d:''},
    {k:'calc', t:'경계 (cos θ, sin θ): 오른쪽·아래가 안쪽 ⇔ x < 0, y > 0', d:'(−1,0), (0,1) 제외'},
    {k:'thm',  t:'적위상 ⊇ 보통위상 → A는 닫힘 → Ā = A', d:''},
    {k:'goal', t:'A° = 열린 원판 ∪ 왼쪽 위 열린 호, b(A) = 나머지 원', d:''}
  ],
  concepts:[C.mintop, C.prodtop],
  methods:[
    {name:'기본근방 방향 분석', steps:[
      {t:'근방', b:R`$(x,y)$의 기본근방: $[x,x+\varepsilon)\times(y-\delta,y]$ — 점에서 오른쪽($x$ 증가)·아래쪽($y$ 감소)으로만 퍼지는 상자.`},
      {t:'내부', b:R`$x^2+y^2<1$: 보통 근방이 들어가므로 내부점. 원 위 점 $(x_0,y_0)$: 작은 상자가 $A$ 안 ⇔ 오른쪽·아래 방향이 원 안쪽 ⇔ 바깥 법선 $(x_0,y_0)$과 $(+,0)$, $(0,-)$ 방향의 내적이 음수 ⇔ $x_0<0$, $y_0>0$. $(-1,0)$: 아래로 가면 밖, $(0,1)$: 오른쪽으로 가면 밖 → 제외.`,
       why:R`이 위상은 "오른쪽·아래 반열린 상자"가 근방이라, 원의 어느 쪽 호에서 상자가 원 안으로 들어가는지가 전부예요. 그림으로 네 사분면을 확인하면 왼쪽 위 호만 남아요.`},
      {t:'폐포·경계', b:R`$\mathfrak J_l,\mathfrak J_u$는 보통위상보다 섬세 → 적위상도 보통위상 $\mathbb R^2$보다 섬세 → 보통위상에서 닫힌 $A$는 여기서도 닫힘 → $\overline A=A$. $b(A)=\overline A\setminus A^\circ=\{x^2+y^2=1\}\setminus\{x<0,\ y>0\}$.`}
    ]}
  ],
  answer:R`$A^\circ=\{x^2+y^2<1\}\cup\{x^2+y^2=1,\ x<0,\ y>0\}$, $\overline A=A$, $b(A)=\{x^2+y^2=1\}\setminus\{x<0,\ y>0\}$`,
  half:[R`**기본근방 $[x,x+\varepsilon)\times(y-\delta,y]$ → 왼쪽 위 열린 호가 내부에 포함**.`, R`**섬세한 위상 → $\overline A=A$, $b(A)$ = 나머지 원**.`],
  traps:[R`호의 끝점 $(-1,0)$, $(0,1)$은 내부가 아니에요.`, R`$\mathfrak J_l$과 $\mathfrak J_u$의 방향(오른쪽 vs 아래)을 바꾸면 다른 사분면이 나와요.`]
},

// ═══════════════════════════════════════
'2014a2': {
  kind:'서술형',
  title:R`[서술형 2번] $f(n)=n^2$이 유도한 위상의 적공간에서 $A\times B$의 폐포·내부·경계`,
  problem:R`(2014학년도 전공A 서술형 2번) $\mathbb R$ 위의 보통위상(usual topology)을 $\mathfrak J$, 함수 $f:\mathbb Z\to\mathbb R$를 $f(n)=n^2$이라 하고, $\mathbb Z$ 위의 위상 $\mathfrak J_1$을 $\mathfrak J_1=\{f^{-1}(G)\mid G\in\mathfrak J\}$라 하자. $A=\{0\}\cup\mathbb N$, $B=\{-1,1\}$이라 할 때, 적공간(product space) $(\mathbb Z,\mathfrak J_1)\times(\mathbb Z,\mathfrak J_1)$에서 $A\times B$의 폐포(closure) $\overline{A\times B}$와 $A\times B$의 내부(interior) $(A\times B)^\circ$를 구하시오. 이를 이용하여 $(\mathbb Z,\mathfrak J_1)\times(\mathbb Z,\mathfrak J_1)$에서 $A\times B$의 경계(boundary) $b(A\times B)$를 구하는 과정을 쓰시오. [3점]`,
  idea: R`$\mathfrak J_1$의 열린집합 = 블록 $\{0\},\{\pm1\},\{\pm2\},\dots$의 합집합 ($f$의 상은 이산). $\overline A=\mathbb Z$, $A^\circ=\{0\}$; $B$는 블록이라 열림·닫힘. → $\overline{A\times B}=\mathbb Z\times\{\pm1\}$, $(A\times B)^\circ=\{0\}\times\{\pm1\}$, $b=(\mathbb Z\setminus\{0\})\times\{\pm1\}$.`,
  flow:[
    {k:'calc', t:'f(ℤ) = {0, 1, 4, 9, …}는 ℝ에서 이산 → 각 {k²} 열림', d:''},
    {k:'calc', t:'𝔍₁ = 블록 {0}, {±1}, {±2}, …의 합집합', d:''},
    {k:'calc', t:'Ā = ℤ (모든 블록이 A와 만남), A° = {0}', d:''},
    {k:'calc', t:'B = {±1}: 열림이자 닫힘', d:''},
    {k:'thm',  t:'cl(A × B) = Ā × B̄, (A × B)° = A° × B°', d:''},
    {k:'goal', t:'ℤ × {±1}, {0} × {±1}, b = (ℤ∖{0}) × {±1}', d:''}
  ],
  concepts:[C.mintop, C.prodtop],
  methods:[
    {name:'블록 구조 파악', steps:[
      {t:'위상', b:R`$f^{-1}(G)$는 $n$과 $-n$을 함께 포함하거나 함께 빼요. $\{k^2\}=f(\mathbb Z)\cap(k^2-\frac12,k^2+\frac12)$이므로 각 블록 $\{k,-k\}$는 열림. 즉 $\mathfrak J_1$ = 블록들의 합집합 전체.`,
       why:R`"함수로 끌어온 위상(유도위상)"은 함숫값이 같은 점들을 구별하지 못해요. $n^2$은 $n$과 $-n$을 같게 보니 둘이 한 덩어리(블록)가 돼요.`},
      {t:'성분', b:R`$A=\{0,1,2,\dots\}$: 모든 블록 $\{\pm k\}$와 만남 → $\overline A=\mathbb Z$. $A$에 통째로 들어가는 블록은 $\{0\}$뿐 → $A^\circ=\{0\}$. $B=\{\pm1\}$은 블록 → 열림, 여집합도 블록들의 합 → 닫힘.`},
      {t:'적공간', b:R`$\overline{A\times B}=\mathbb Z\times\{-1,1\}$, $(A\times B)^\circ=\{0\}\times\{-1,1\}$, $b(A\times B)=\overline{A\times B}\setminus(A\times B)^\circ=(\mathbb Z\setminus\{0\})\times\{-1,1\}$.`}
    ]}
  ],
  answer:R`$\overline{A\times B}=\mathbb Z\times\{-1,1\}$, $(A\times B)^\circ=\{0\}\times\{-1,1\}$, $b(A\times B)=(\mathbb Z\setminus\{0\})\times\{-1,1\}$`,
  half:[R`**$\mathfrak J_1$ = 블록 $\{\pm k\}$들의 합집합 → $\overline A=\mathbb Z$, $A^\circ=\{0\}$**.`, R`**곱 공식 + $b=\overline{\ }\setminus{}^\circ$**.`],
  traps:[R`$\mathfrak J_1$을 이산위상으로 착각하면 $\overline A=A$가 되어 틀려요.`]
}

};
})();
