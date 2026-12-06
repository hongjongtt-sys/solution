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
  subbase:{name:'부분기저 → 기저 → 위상',
    easy:R`부분기저의 원소들을 유한 개씩 교집합한 것이 기저, 기저의 합집합 전체가 위상이에요. 실제로는 "각 점을 포함하는 가장 작은 교집합"을 찾으면 그게 그 점의 최소 근방이에요.`,
    formal:R`$\mathcal B=\{S_1\cap\dots\cap S_n\mid S_i\in\mathcal S\}$, $\mathfrak J=\{\bigcup\mathcal B'\}$. 최소 근방 $U_x=\bigcap\{S\in\mathcal S:x\in S\}$ (유한하게 결정될 때).`,
    ex:R`$[n,n+1)\cap(n-1,n]=\{n\}$, $[n,n+1)\cap(n,n+1]=(n,n+1)$.`},
  quotop:{name:'함수로 정한 위상 (상위상·유도위상)',
    easy:R`$\mathfrak J=\{U\mid f^{-1}(U)\text{ 열림}\}$이면, $U$가 열린지는 원래 공간에서 $f^{-1}(U)$를 보고 판단해요. 준위집합(같은 값을 갖는 점들)의 모양을 그려 보는 게 출발점이에요.`,
    formal:R`상위상: $U$ 열림 ⇔ $f^{-1}(U)$ 열림. 유한공간에서 점 $x$의 최소 근방 = $x$를 포함하는 가장 작은 열린집합; $x\in B'$ ⇔ 최소 근방 $\cap(B\setminus\{x\})\ne\varnothing$.`,
    ex:R`$\lfloor r^2\rfloor$의 준위집합은 동심 고리 → 열린 $U$는 $\{0,1,\dots,m-1\}$ 꼴.`},
  atoms:{name:'열린 조각(원자)으로 나뉜 공간',
    easy:R`공간이 서로소인 최소 열린집합 조각들로 나뉘면 각 조각은 열려 있고 동시에 닫혀 있어요. 그러면 내부 = 안에 통째로 든 조각의 합, 폐포 = 조금이라도 만나는 조각의 합, 연결성분 = 그 조각 자체(조각 안이 비이산이면).`,
    formal:R`$X=\bigsqcup A_i$, 각 $A_i$ 열림 ⇒ 각 $A_i$는 닫힘. $E^\circ=\bigcup_{A_i\subseteq E}A_i$, $\overline E=\bigcup_{A_i\cap E\ne\varnothing}A_i$.`,
    ex:R`조각 $\{n\}$, $(n,n+1)$: $\left[\frac12,2\right]^\circ=[1,2]$, $\overline{\ \cdot\ }=(0,2]$.`},
  metball:{name:'이상한 거리 → 열린공을 경우 나눠 그리기',
    easy:R`정의가 경우별로 나뉜 거리는 **기준점의 성질(노름 등)** 로 경우를 나눠 $d(P,Q_0)<r$을 각각 부등식으로 풀어요. 한 점짜리 공 $\{p\}$가 나오면 그 점은 고립점이에요.`,
    formal:R`$B(p,r)=\{q\mid d(p,q)<r\}$. $B(p,r)=\{p\}$인 $r>0$이 있으면 $\{p\}$가 열린집합 → $p$는 고립점, $p\notin\overline{A\setminus\{p\}}$.`,
    ex:R`$d(p,q)=\max\{\|p\|,\|q\|\}$: $B(p,\|p\|)=\{p\}$ ($p\ne O$).`},
  cauchy:{name:'코시수열이 아님을 보이기',
    easy:R`"뒤로 가도 서로 가까워지지 않는 두 항"을 찾으면 돼요. 보통 $n$과 $2n$번째 항의 거리가 상수임을 보여요.`,
    formal:R`$\exists\varepsilon_0>0\ \forall N\ \exists m,n\ge N:\ d(x_m,x_n)\ge\varepsilon_0$.`,
    ex:R`$d_*(p_n,p_{2n})=\ln2$ → 코시 아님.`},
  heine:{name:'하이네–보렐: 유클리드 공간에서 컴팩트 = 유계 닫힌집합',
    easy:R`$\mathbb R^n$(보통위상)에서는 "닫혀 있고 + 유계"만 보이면 컴팩트예요. 닫힘은 **연속함수의 역상** $g^{-1}(\{c\})$으로 보이는 게 가장 빨라요.`,
    formal:R`$K\subseteq\mathbb R^n$ 컴팩트 ⇔ $K$ 닫힘 ∧ 유계. $g$ 연속, $F$ 닫힘 ⇒ $g^{-1}(F)$ 닫힘.`,
    ex:R`$a^2+b^2=1$, $c^2+d^2=1$ → $\|\cdot\|=\sqrt2$ (유계).`},
  conimg:{name:'연결집합의 연속상은 연결 → 치역으로 비연결 판정',
    easy:R`$A$가 연결이면 연속함수 $f$의 치역 $f(A)$도 연결(=구간)이어야 해요. 치역이 $\{-1,1\}$처럼 떨어져 있으면 $A$는 연결이 아니에요.`,
    formal:R`$f:A\to\mathbb R$ 연속, $f(A)$ 비연결 ⇒ $A$ 비연결. 분리: $A=f^{-1}(\{1\})\sqcup f^{-1}(\{-1\})$.`,
    ex:R`$(ad-bc)^2+(ac+bd)^2=(a^2+b^2)(c^2+d^2)$ → $f=\pm1$.`},
  bigopen:{name:'"거의 다 덮는" 열린집합으로 컴팩트 판정',
    easy:R`어떤 점의 **모든 근방이 유한개 빼고 전부**를 포함하면, 그 점 하나 덮는 순간 거의 다 덮이니 컴팩트. 반대로 점들이 **한 점씩만** 덮이는 무한집합이 있으면, 그 점들을 하나씩 덮는 덮개로 컴팩트가 깨져요.`,
    formal:R`컴팩트: 임의의 열린덮개 → $U_0\ni p$가 $X\setminus(\text{유한})$ 덮음 → 유한부분덮개. 비컴팩트: 각 원소가 무한집합 $S$의 점을 많아야 하나씩만 덮는 열린덮개 구성.`,
    ex:R`여유한위상의 공간은 항상 컴팩트. $K$-위상의 $[0,1]$은 비컴팩트.`},
  seqlim:{name:'특수 위상에서 점렬의 극한',
    easy:R`$x_n\to L$은 "$L$의 **모든** 열린근방이 결국 점렬을 다 품는다"는 뜻. 점렬이 번갈아 가는 값들을 모두 포함하는 근방만 가진 점이 극한이에요. 하우스도르프가 아니면 극한이 여러 개일 수도 있어요.`,
    formal:R`$x_n\to L$ ⇔ $\forall U\ni L$ 열림, $\exists N\ \forall n\ge N:\ x_n\in U$.`,
    ex:R`$a,b,a,b,\dots$: 최소 근방이 $\{a,b\}$인 $b$만 극한.`},
  sepax:{name:R`분리공리 $T_1$·정규: 정의대로 점검`,
    easy:R`$T_1$: 서로 다른 두 점마다 "한쪽만 품는" 열린집합 ⇔ 한 점 집합이 모두 닫힘. 정규: 서로소인 두 닫힌집합을 서로소인 열린집합으로 감싸기. 유한공간은 닫힌집합을 다 나열해 쌍을 확인해요.`,
    formal:R`$T_1$ ⇔ $\forall x\ne y\ \exists U\ni x,\ y\notin U$ ⇔ $\{x\}$ 닫힘. 정규: $F_1\cap F_2=\varnothing$ ⇒ $\exists G_i\supseteq F_i$ 열림, $G_1\cap G_2=\varnothing$.`,
    ex:R`$[0,0]$의 근방이 $Y$뿐 → $T_1$ 아님.`},
  conncomp:{name:'연결성분 세기: 열린닫힌집합으로 자르고, 연속상으로 붙이기',
    easy:R`$\varnothing$, $X$가 아닌 **열린닫힌집합(clopen)** 이 있으면 비연결. 조각을 clopen으로 잘라내고, 각 조각이 연결인지(연결집합의 연속상, 여유한위상의 무한집합 등) 확인해 개수를 세요.`,
    formal:R`$X$ 비연결 ⇔ $\exists$ clopen $C\ne\varnothing,X$. $f$ 연속, $A$ 연결 ⇒ $f(A)$ 연결. 연결이면서 clopen인 집합은 연결성분.`,
    ex:R`무한집합 위 여유한위상은 연결.`}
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
},
// ═══════════════════════════════════════
// 기저·상위상으로 정한 위상
// ═══════════════════════════════════════
'2020a11': {
  kind:'서술형',
  title:R`$\lfloor x\rfloor$, $\lfloor -x\rfloor$의 역상을 부분기저로 한 위상: $\sqrt2$의 성분, $[\frac12,2]$의 내부·폐포`,
  problem:R`실수 전체의 집합 $\mathbb R$의 보통 위상을 $\mathfrak J_u$라 하고, 함수 $f_i:\mathbb R\to(\mathbb R,\mathfrak J_u)$ $(i=1,2)$를
$$f_1(x)=\lfloor x\rfloor,\qquad f_2(x)=\lfloor-x\rfloor$$
로 정의하자. 집합 $\{f_1^{-1}(U)\mid U\in\mathfrak J_u\}\cup\{f_2^{-1}(U)\mid U\in\mathfrak J_u\}$을 부분기저(subbase, subbasis)로 하여 생성된 $\mathbb R$의 위상을 $\mathfrak J$라 정의하자. 위상공간 $(\mathbb R,\mathfrak J)$에서 $\sqrt2$를 포함하는 성분(연결성분, component)을 풀이 과정과 함께 쓰시오. 또한 $(\mathbb R,\mathfrak J)$에서 집합 $\left[\frac12,2\right]$의 내부(interior)와 폐포(closure)를 구하시오. [4점]`,
  idea: R`$f_1$ 역상: $[n,n+1)$들의 합, $f_2$ 역상: $(k,k+1]$들의 합. 교집합 → 기저 $\{n\}$, $(n,n+1)$ (서로소 조각). 조각은 열림·닫힘, $(1,2)$ 안은 비이산 → 성분 $(1,2)$. 내부 $\{1\}\cup(1,2)\cup\{2\}=[1,2]$, 폐포 $(0,1)\cup\{1\}\cup(1,2)\cup\{2\}=(0,2]$.`,
  flow:[
    {k:'calc', t:'f₁⁻¹(U) = ⋃[n, n+1), f₂⁻¹(U) = ⋃(k, k+1]', d:''},
    {k:'calc', t:'[n,n+1) ∩ (n−1,n] = {n}, [n,n+1) ∩ (n,n+1] = (n,n+1)', d:'기저'},
    {k:'thm',  t:'ℝ = ⊔{n} ⊔ ⊔(n, n+1): 각 조각 열림·닫힘', d:''},
    {k:'calc', t:'(1,2)의 부분위상은 비이산 → 연결, 열림·닫힘 → 성분 = (1,2)', d:''},
    {k:'goal', t:'[1/2, 2]° = [1, 2], 폐포 = (0, 2]', d:''}
  ],
  concepts:[C.subbase, C.atoms],
  methods:[
    {name:'조각(원자) 분해', steps:[
      {t:'부분기저', b:R`$f_1^{-1}(U)$는 $\{x:\lfloor x\rfloor\in U\}$ → $[n,n+1)$ ($n\in U$)들의 합. $f_2^{-1}(U)$: $\lfloor-x\rfloor=m$ ⇔ $x\in(-m-1,-m]$ → $(k,k+1]$들의 합.`},
      {t:'기저', b:R`최소 교집합: 정수 $n$은 $[n,n+1)\cap(n-1,n]=\{n\}$, 비정수 $x\in(n,n+1)$은 $[n,n+1)\cap(n,n+1]=(n,n+1)$. 이 조각들은 서로소이고 $\mathbb R$을 덮음.`,
       why:R`부분기저 문제는 "각 점을 포함하는 가장 작은 교집합"을 찾는 게 전부예요. 반열린 구간 두 종류가 겹치면 한 점 또는 열린 구간만 남아요.`},
      {t:'성분', b:R`각 조각은 열려 있고, 여집합(나머지 조각의 합)도 열려 있어 닫힘. $(1,2)$의 부분위상은 $\{\varnothing,(1,2)\}$ (비이산) → 연결. 열림·닫힘인 연결집합이므로 $\sqrt2$의 성분 $=(1,2)$.`},
      {t:'내부·폐포', b:R`$\left[\frac12,2\right]$에 통째로 든 조각: $\{1\},(1,2),\{2\}$ → 내부 $[1,2]$. 만나는 조각: $(0,1),\{1\},(1,2),\{2\}$ → 폐포 $(0,2]$.`}
    ]}
  ],
  answer:R`성분 $(1,2)$, $\left[\frac12,2\right]^\circ=[1,2]$, $\overline{\left[\frac12,2\right]}=(0,2]$`,
  half:[R`**기저 $\{n\}$, $(n,n+1)$ — 열림·닫힘 조각**.`, R`**성분 $(1,2)$; 내부 $[1,2]$, 폐포 $(0,2]$**.`],
  traps:[R`$\frac12$이 $(0,1)$ 조각 일부라 내부에 못 들어가고, 대신 폐포에 $(0,1)$ 전체가 들어가요.`]
},

// ═══════════════════════════════════════
'2018a12': {
  kind:'서술형',
  title:R`$f=\lfloor x^2+y^2\rfloor$로 정한 $X=\{-3,\dots,3\}$의 위상: 3을 포함하는 열린집합 수, $B=\{1,2\}$의 도집합`,
  problem:R`위상공간 $(\mathbb R^2,\mathfrak J_u)$의 부분공간(subspace) $A=\{(x,y)\in\mathbb R^2\mid x^2+y^2<4\}$와 집합 $X=\{-3,-2,-1,0,1,2,3\}$에 대하여 함수 $f:A\to X$를 $f(x,y)=\lfloor x^2+y^2\rfloor$로 정의하자. 집합 $X$ 위의 위상 $\mathfrak J$를
$$\mathfrak J=\{U\subseteq X\mid f^{-1}(U)\in\mathfrak J_u\}$$
로 정의할 때, 3을 원소로 갖는 $X$의 모든 열린집합(open set)의 개수를 풀이 과정과 함께 쓰시오. 또 위상공간 $(X,\mathfrak J)$에서 집합 $B=\{1,2\}$의 도집합(derived set) $B'$을 구하시오. (단, $\mathfrak J_u$는 $\mathbb R^2$ 위의 보통위상이고, $\lfloor x\rfloor$는 $x$를 넘지 않는 최대 정수이다.) [4점]`,
  idea: R`$f^{-1}(k)=\{k\le r^2<k+1\}$ ($k=0..3$) 동심 고리, 음수는 공집합. $f^{-1}(U)$ 열림 ⇔ $U\cap\{0,..,3\}=\{0,..,m-1\}$ 꼴. 3 포함 → $\{0,1,2,3\}\cup N$, $N\subseteq\{-3,-2,-1\}$: $2^3=8$개. 최소 근방 $U_k=\{0,..,k\}$ → $B'=\{2,3\}$.`,
  flow:[
    {k:'calc', t:'f⁻¹(0) = 원판 r² < 1, f⁻¹(k) = 고리 k ≤ r² < k+1', d:'음수 값의 역상 = ∅'},
    {k:'thm',  t:'고리들의 합이 열림 ⇔ 안쪽부터 빠짐없이: {0, …, m−1}', d:''},
    {k:'calc', t:'3 ∈ U → U ⊇ {0,1,2,3}, 음수 부분 자유', d:''},
    {k:'calc', t:'개수 2³ = 8', d:''},
    {k:'calc', t:'최소 근방 U_k = {0, …, k}, 음수는 {k}', d:''},
    {k:'goal', t:'B′: 2 (U₂ ∋ 1), 3 (U₃ ∋ 1,2) → {2, 3}', d:''}
  ],
  concepts:[C.quotop],
  methods:[
    {name:'준위집합 그리기', steps:[
      {t:'역상', b:R`$f^{-1}(0)=\{r^2<1\}$ (열린 원판), $f^{-1}(1)=\{1\le r^2<2\}$, $f^{-1}(2)$, $f^{-1}(3)=\{3\le r^2<4\}$ (고리, 안쪽 경계 포함). $f^{-1}(-1)=f^{-1}(-2)=f^{-1}(-3)=\varnothing$.`},
      {t:'열린집합', b:R`고리 $k$를 포함하면 그 안쪽 경계원 $r^2=k$ 근방이 필요 → 고리 $k-1$도 포함해야 열림. 따라서 $U\cap\{0,1,2,3\}\in\{\varnothing,\{0\},\{0,1\},\{0,1,2\},\{0,1,2,3\}\}$, 음수 부분은 자유.`,
       why:R`상위상은 "역상이 열린가"로만 판단해요. 동심 고리는 안쪽 경계를 포함해서, 바깥 고리만 가져오면 경계 위의 점에서 열린 근방이 안 들어가요.`},
      {t:'개수', b:R`3을 포함 → $\{0,1,2,3\}\cup N$, $N\subseteq\{-3,-2,-1\}$ → $2^3=8$개.`},
      {t:'도집합', b:R`$0..3$의 최소 근방 $U_k=\{0,\dots,k\}$, 음수 $j$는 $\{j\}$. $x\in B'$ ⇔ $U_x\cap(B\setminus\{x\})\ne\varnothing$: $0$ ✗, $1$: $\{0,1\}\setminus\{1\}$ ✗, $2$: $\{0,1,2\}\ni1$ ✓, $3$ ✓, 음수 ✗. $B'=\{2,3\}$.`}
    ]}
  ],
  answer:R`3을 포함하는 열린집합 $8$개, $B'=\{2,3\}$`,
  half:[R`**열린 $U$: $\{0,..,m-1\}\cup$(음수 부분) → 3 포함 8개**.`, R`**최소 근방 $\{0,..,k\}$ → $B'=\{2,3\}$**.`],
  traps:[R`음수 원소는 역상이 공집합이라 자유롭게 넣고 뺄 수 있어요. 빼먹으면 1개로 틀려요.`]
},

// ═══════════════════════════════════════
'2015a9': {
  kind:'기입형',
  title:R`[기입형 9번] 기저 $\{m\}$, $(n,n+2^{-k})$인 위상에서 $\{\frac12\}$의 도집합`,
  problem:R`(2015학년도 전공A 기입형 9번) 실수 전체의 집합 $\mathbb R$에 다음 조건 ①, ②에 의해 정의되는 부분집합족(family of subsets) $\mathcal B$를 기저로 하는 위상 $\mathfrak J$가 주어졌다고 하자.
① 모든 정수 $m$에 대하여 $\{m\}\in\mathcal B$이다.
② 모든 정수 $n$과 음이 아닌 모든 정수 $k$에 대하여 $(n,\ n+2^{-k})\in\mathcal B$이다.
위상공간 $(\mathbb R,\mathfrak J)$에서 집합 $A=\left\{\frac12\right\}$의 도집합(derived set) $A'$을 구하시오. [2점]`,
  idea: R`$x\in(0,1)$의 기본근방 $(0,2^{-k})$ ($2^{-k}>x$). 모두 $\frac12$를 포함 ⇔ $\frac12<x$ (그래야 가장 작은 것이 $(0,1)$). → $A'=\left(\frac12,1\right)$.`,
  flow:[
    {k:'calc', t:'x ∈ (n, n+1): 기본근방 (n, n + 2^(−k)), 2^(−k) > x − n', d:'정수는 {m}'},
    {k:'calc', t:'1/2 ∈ (0, 2^(−k)) ⇔ k = 0', d:'2^(−1) = 1/2 포함 안 됨'},
    {k:'calc', t:'x의 모든 근방이 1/2 포함 ⇔ x의 최소 근방 = (0, 1) ⇔ x > 1/2', d:''},
    {k:'goal', t:"A′ = (1/2, 1)", d:'x = 1/2 자신 제외'}
  ],
  concepts:[C.mintop, C.derived],
  methods:[
    {name:'최소 근방', steps:[
      {t:'근방', b:R`$x\in(0,1)$의 기본근방은 $(0,2^{-k})$ 중 $x<2^{-k}$인 것. 가장 작은 것은 $2^{-k}$가 $x$보다 큰 최소 거듭제곱. $\frac12\in(0,2^{-k})$ ⇔ $k=0$.`},
      {t:'판정', b:R`$x\in A'$ ⇔ 모든 기본근방이 $\frac12$ ($\ne x$)를 포함 ⇔ $x$의 근방이 $(0,1)$뿐 ⇔ $x\ge\frac12$ (그보다 작으면 $(0,\frac12)$이 근방). $x=\frac12$ 자신은 제외 → $\left(\frac12,1\right)$. 다른 $x$(정수, 다른 구간)는 $\frac12$과 만나지 않는 근방이 있음.`,
       why:R`이 위상의 근방은 왼쪽 끝 $n$에 붙어 있는 구간들이라, 오른쪽에 있는 점일수록 근방이 커서 왼쪽 점들을 "볼 수밖에" 없어요. 그래서 $\frac12$보다 오른쪽 점들이 극한점이 돼요.`}
    ]}
  ],
  answer:R`$A'=\left(\dfrac12,\ 1\right)$`,
  check:[R`$x=\frac12$: 근방 $(0,1)$에 $A\setminus\{\frac12\}=\varnothing$ → 아님.`, R`$x=0.6$: 근방 $(0,1)$만 → $\frac12$ 포함 ✓.`],
  traps:[R`$\frac12$보다 왼쪽 $(0,\frac12)$을 답으로 쓰는 실수(근방이 왼쪽 끝에 고정된 방향 착각).`]
},
// ═══════════════════════════════════════
// 거리공간
// ═══════════════════════════════════════
'2026a12': {
  kind:'서술형',
  problem:R`집합 $A=\{(x,y)\in\mathbb{R}^2\mid -1\le x<1\}$ 위에서 거리함수 $d$를
$$d\big((x,y),(x',y')\big)$$ $$=\min_{k\in\{-2,0,2\}}\sqrt{(x-(x'+k))^2+(y-y')^2}$$
라 하자. 집합 $\left\{(x,0)\in A\ \middle|\ d((-1,0),(x,0))\le\dfrac12\right\}$에 속하는 점의 $x$좌표 중 가장 작은 양의 실수를 풀이 과정과 함께 쓰시오.

또한 $\mathbb{R}^2_{*}=\mathbb{R}^2-\{(0,0)\}$에 대하여 함수 $f:A\to\mathbb{R}^2_{*}$을 $f(x,y)=e^{y}(\cos\pi x,\ \sin\pi x)$라 하고, $\mathbb{R}^2_{*}$ 위에서 거리함수 $d_{*}$을 $d_{*}\big((u,v),(u',v')\big)=d\big(f^{-1}(u,v),\ f^{-1}(u',v')\big)$이라 하자. 거리공간 $(\mathbb{R}^2_{*},d_{*})$의 수열(sequence) $\left\{\left(0,\dfrac1n\right)\right\}$이 코시수열(Cauchy sequence)이 아님을 보이시오. [4점]`,
  title:R`원기둥 거리 $d$의 공, $f(x,y)=e^y(\cos\pi x,\sin\pi x)$로 옮긴 $d_*$에서 $\left(0,\frac1n\right)$이 코시가 아님`,
  idea: R`$k=\pm2$는 "$x$축 방향으로 $2$만큼 감아 붙인" 원기둥 거리. $d((-1,0),(x,0))=\min\{1-x,1+x\}\le\frac12$ → 최소 양수 $\frac12$. $f^{-1}(0,\frac1n)=(\frac12,-\ln n)$ → $d_*(p_n,p_m)=|\ln\frac mn|$, $m=2n$이면 $\ln2$.`,
  flow:[
    {k:'calc', t:'y = 0: d = min{|1−x|, |1+x|, |3+x|} = min{1−x, 1+x}', d:'k = 2, 0, −2'},
    {k:'calc', t:'x > 0이면 1−x ≤ ½ ⇔ x ≥ ½', d:'끝을 넘어 돌아가는 거리'},
    {k:'goal', t:'최소 양수 ½', d:''},
    {k:'calc', t:'f = 극좌표 (반지름 e^y, 편각 πx), f⁻¹(0, 1/n) = (½, −ln n)', d:''},
    {k:'calc', t:'d*(p_n, p_m) = |ln(m/n)|', d:'k = 0일 때 최소'},
    {k:'goal', t:'m = 2n이면 ln 2 → 코시 아님', d:''}
  ],
  concepts:[C.metball, C.cauchy],
  methods:[
    {name:'원기둥 거리 → 로그 거리', steps:[
      {t:'첫째 질문', b:R`$d((-1,0),(x,0))=\min\{|1-x|,|1+x|,|3+x|\}=\min\{1-x,1+x\}$ ($-1\le x<1$). $x>0$이면 $1+x>1$이므로 $1-x\le\frac12$ ⇔ $x\ge\frac12$. 가장 작은 양수 $\frac12$.`,
       why:R`$k=\pm2$를 넣는 건 띠의 왼쪽 끝 $x=-1$과 오른쪽 끝 $x=1$을 붙여 원기둥으로 만든다는 뜻이에요. 그래서 $-1$에서 $\frac12$까지는 오른쪽 끝을 넘어 돌아가는 길로 $\frac12$만 가면 돼요.`},
      {t:'역함수', b:R`$f$는 반지름 $e^y$, 편각 $\pi x\in[-\pi,\pi)$인 극좌표 → 전단사. $(0,\frac1n)$: 반지름 $\frac1n$, 편각 $\frac\pi2$ → $f^{-1}=(\frac12,-\ln n)$.`},
      {t:'거리', b:R`$d_*(p_n,p_m)=\min_k\sqrt{k^2+(\ln m-\ln n)^2}=\left|\ln\frac mn\right|$ ($k=0$).`},
      {t:'코시 아님', b:R`$\varepsilon_0=\frac{\ln2}2$. 임의의 $N$에 대해 $n=N$, $m=2N$이면 $d_*(p_n,p_m)=\ln2>\varepsilon_0$. 따라서 코시수열이 아님.`,
       why:R`보통거리로는 $(0,\frac1n)\to(0,0)$이라 코시지만, $d_*$에서는 원점이 "$y=-\infty$"로 밀려나 버려요. 반지름이 절반이 될 때마다 거리 $\ln2$씩 걸어야 해서 결코 모이지 않아요.`}
    ]}
  ],
  answer:R`가장 작은 양의 $x$좌표 $\dfrac12$; $d_*(p_n,p_{2n})=\ln2$이므로 코시수열이 아니다`,
  half:[R`**$d=\min\{1-x,1+x\}$ → $x\ge\frac12$, 답 $\frac12$**.`, R`**$f^{-1}(0,\frac1n)=(\frac12,-\ln n)$, $d_*=|\ln\frac mn|$, $m=2n$ → $\ln2$ (코시 정의의 부정 명시)**.`],
  traps:[R`$k$를 무시하고 보통거리로 계산하면 $x\ge\frac12$가 안 나오고 $-\frac12$ 이하만 남아요.`, R`코시가 아님을 보일 때 "$\exists\varepsilon_0\ \forall N\ \exists m,n\ge N$" 형식을 정확히 써야 감점이 없어요.`]
},

// ═══════════════════════════════════════
'2023b2': {
  kind:'기입형',
  title:R`$\|P\|\ne\|Q\|$이면 $\|P\|+\|Q\|$인 거리의 공 $A=B((2,0),4)$, $B=B((2,0),1)$`,
  idea: R`기준점 $\|(2,0)\|=2$. $\|P\|\ne2$: $\|P\|+2<r$. $\|P\|=2$: 보통거리 $<r$. $A$: $\|P\|<2$ 전부 + 원 위에서 $(-2,0)$ 제외 → 닫힌 원판 $-\{(-2,0)\}$. $B$: 원판 부분 없음, 원 위 짧은 열린 호.`,
  flow:[
    {k:'thm',  t:'기준점 노름 2 → ‖P‖ = 2인지로 경우 나누기', d:''},
    {k:'calc', t:'A: ‖P‖ ≠ 2 → ‖P‖ < 2; ‖P‖ = 2 → ‖P − (2,0)‖ < 4', d:'(−2,0)만 4'},
    {k:'goal', t:'A = 닫힌 원판 ‖P‖ ≤ 2에서 (−2,0) 제거', d:''},
    {k:'calc', t:'B: ‖P‖ + 2 ≥ 2 > 1 → 원 밖·안 없음', d:''},
    {k:'goal', t:'B = 반지름 2 원 위, (2,0)과 현의 길이 < 1인 열린 호', d:''}
  ],
  concepts:[C.metball],
  methods:[
    {name:'노름으로 경우 나누기', steps:[
      {t:'A', b:R`(i) $\|P\|\ne2$: $\|P\|+2<4$ ⇔ $\|P\|<2$. (ii) $\|P\|=2$: $\|P-(2,0)\|<4$, 지름 $4$가 되는 대척점 $(-2,0)$만 제외. $A=\{\|P\|\le2\}\setminus\{(-2,0)\}$.`,
       why:R`같은 원 위에 있으면 보통거리, 다른 원이면 "원점을 거쳐 가는" 거리예요. 그래서 원판 안쪽은 원점 경유, 경계 원은 직접 거리로 따로 계산해야 해요.`},
      {t:'B', b:R`(i) $\|P\|\ne2$: $\|P\|+2\ge2>1$ → 없음. (ii) $\|P\|=2$: $\|P-(2,0)\|<1$ → $|\theta|<2\arcsin\frac14$인 열린 호 (끝점 제외).`}
    ]}
  ],
  answer:R`$A$: 반지름 $2$인 닫힌 원판에서 점 $(-2,0)$을 뺀 집합. $B$: 원 $x^2+y^2=4$ 위에서 $(2,0)$과의 보통거리가 $1$ 미만인 열린 호 (양 끝점 제외)`,
  check:[R`$A$의 경계 원은 포함(실선), $(-2,0)$만 빈 점.`, R`$B$는 면이 아닌 **호**이고 끝점은 빈 점.`],
  traps:[R`$B$를 $(2,0)$ 중심 반지름 $1$ 원판으로 그리는 실수. 원 밖 점은 거리가 최소 $2$예요.`]
},

// ═══════════════════════════════════════
'2020b2': {
  kind:'기입형',
  title:R`$e(P,Q)=d(O,P)+d(O,Q)$ (택시거리 경유)의 거리와 공 안의 격자점 개수`,
  idea: R`$e((1,3),(-1,\frac12))=4+\frac32=\frac{11}2$. $(x,y)\ne(1,3)$: $|x|+|y|+4<9$ ⇔ $|x|+|y|<5$, $(1,3)$도 포함 → 정수점 $|x|+|y|\le4$: $1+4(1+2+3+4)=41$.`,
  flow:[
    {k:'calc', t:'e = (1 + 3) + (1 + ½) = 11/2', d:''},
    {k:'calc', t:'(x,y) ≠ (1,3): |x| + |y| + 4 < 9 ⇔ |x| + |y| < 5', d:''},
    {k:'calc', t:'(1,3) 자신도 |1| + |3| = 4 < 5', d:'중심 따로 확인'},
    {k:'calc', t:'|x| + |y| = k인 정수점 4k개 (k ≥ 1)', d:''},
    {k:'goal', t:'11/2, 41개', d:''}
  ],
  concepts:[C.metball],
  methods:[
    {name:'원점 경유 거리', steps:[
      {t:'거리', b:R`서로 다른 두 점이므로 $e=d(O,(1,3))+d(O,(-1,\frac12))=4+\frac32=\frac{11}2$.`},
      {t:'공', b:R`$(x,y)\ne(1,3)$이면 $(|x|+|y|)+4<9$ ⇔ $|x|+|y|<5$. 중심 $(1,3)$은 이미 이 안에 있음.`,
       why:R`"철도 거리(British rail)"처럼 항상 원점역을 거쳐야 하는 거리예요. 그래서 공은 중심이 어디든 **원점 중심** 마름모가 돼요(반지름이 $d(O,\text{중심})$보다 클 때).`},
      {t:'세기', b:R`정수점은 $|x|+|y|\le4$. $k=0$: $1$개, $k\ge1$: $4k$개 → $1+4\cdot10=41$.`}
    ]}
  ],
  answer:R`거리 $\dfrac{11}2$, 정수점 $41$개`,
  check:[R`중심 $(1,3)$이 마름모 안에 있는지 따로 확인(밖이면 $+1$).`, R`$2k^2+2k+1$ ($k=4$) $=41$로 교차 확인.`],
  traps:[R`$|x|+|y|<5$의 경계 $=5$인 점(20개)을 넣으면 $61$로 틀려요.`]
},

// ═══════════════════════════════════════
'2017a12': {
  kind:'서술형',
  title:R`$d(p,q)=\max\{\|p\|,\|q\|\}$ ($p\ne q$)의 거리위상: $\overline{A}$와 컴팩트 무한집합`,
  idea: R`$p\ne O$이면 $B(p,\|p\|)=\{p\}$ → 고립점. $B(O,r)$은 보통 원판. 그래서 $\overline A=A\cup\{O\}$. 컴팩트 무한집합: 원점으로 수렴하는 수열 + 원점, 예 $\{(\frac1n,0)\}\cup\{O\}$.`,
  flow:[
    {k:'calc', t:'q ≠ p: max{‖p‖, ‖q‖} < r ⇔ ‖p‖ < r 그리고 ‖q‖ < r', d:''},
    {k:'thm',  t:'p ≠ O: B(p, ‖p‖) = {p} → 고립점', d:''},
    {k:'calc', t:'B(O, r) = 보통 열린원판', d:''},
    {k:'goal', t:'Ā = A ∪ {(0,0)}', d:''},
    {k:'goal', t:'B = {(1/n, 0)} ∪ {(0,0)}: 원점 근방이 유한개 빼고 덮음', d:''}
  ],
  concepts:[C.metball],
  methods:[
    {name:'열린공 계산 → 폐포·컴팩트', steps:[
      {t:'열린공', b:R`$B(p,r)=\{p\}$ ($r\le\|p\|$), $\{q\mid\|q\|<r\}$ ($r>\|p\|$).`,
       why:R`$p$에서 다른 점으로 가려면 거리가 최소 $\|p\|$예요. 그래서 원점이 아닌 점은 혼자 떨어진 섬(고립점)이고, 원점만 "보통" 근방을 가져요.`},
      {t:'폐포', b:R`$p\notin A$, $p\ne O$: $\{p\}$가 열린집합이고 $A$와 만나지 않음 → $p\notin\overline A$. $p=O$: $B(O,r)\ni(\frac r2,0)\in A$ ($r<2$) → $O\in\overline A$. $\overline A=A\cup\{(0,0)\}$.`},
      {t:'컴팩트', b:R`$B=\{(\frac1n,0)\mid n\in\mathbb N\}\cup\{O\}$. 열린덮개에서 $O$를 덮는 $U_0\supset B(O,r)$은 $\frac1n<r$인 모든 점을 덮고, 남은 유한개는 하나씩 → 유한부분덮개.`,
       why:R`고립점만 무한히 모으면 컴팩트가 될 수 없어요(각 점을 한 점 공으로 덮으면 유한개로 못 줄임). 그래서 반드시 원점을 넣고, 원점으로 모여드는 점들을 골라야 해요.`}
    ]}
  ],
  answer:R`$\overline A=A\cup\{(0,0)\}$; 예: $B=\left\{\left(\frac1n,0\right)\middle|\ n\in\mathbb N\right\}\cup\{(0,0)\}$`,
  half:[R`**$p\ne O$이면 $B(p,\|p\|)=\{p\}$ (고립점) → $\overline A=A\cup\{O\}$**.`, R`**원점 포함, 원점으로 보통 수렴하는 무한집합 + 유한부분덮개 논증**.`],
  traps:[R`보통위상처럼 생각해 $\overline A=[0,1]\times\{0\}$으로 쓰면 오답. $(1,0)$은 고립점이라 폐포에 안 들어가요.`, R`$\{(\frac1n,0)\}$만 쓰고 원점을 빼면 컴팩트가 아니에요.`]
},
// ═══════════════════════════════════════
// 컴팩트성
// ═══════════════════════════════════════
'2024a9': {
  kind:'서술형',
  problem:R`보통 위상(usual topology)이 주어진 4차원 좌표공간 $\mathbb{R}^4$에서
$$A=\{(a,b,c,d)\in\mathbb{R}^4\mid$$ $$a^2+b^2=1,\ c^2+d^2=1,\ ac+bd=0\}$$
이 컴팩트(긴밀, 옹골, compact) 집합임을 보이시오. 또한, 집합 $A$에서 정의된 함수 $f(a,b,c,d)=ad-bc$의 치역을 구하고, 이를 이용하여 집합 $A$가 연결집합(connected set)인지 판별하고 그 이유를 쓰시오. [4점]`,
  title:R`$\mathbb R^4$의 $A=\{a^2+b^2=1,\ c^2+d^2=1,\ ac+bd=0\}$: 컴팩트, $f=ad-bc$의 치역, 연결성`,
  idea: R`다항식 역상 → 닫힘, $\|\cdot\|=\sqrt2$ → 유계 → 하이네–보렐. 라그랑주 항등식 $(ad-bc)^2+(ac+bd)^2=(a^2+b^2)(c^2+d^2)=1$ → $f=\pm1$, 둘 다 나옴. 연속상이 비연결 → $A$ 비연결.`,
  flow:[
    {k:'calc', t:'A = g₁⁻¹(1) ∩ g₂⁻¹(1) ∩ g₃⁻¹(0) → 닫힌집합', d:'다항식 연속'},
    {k:'calc', t:'a² + b² + c² + d² = 2 → 유계', d:''},
    {k:'thm',  t:'하이네–보렐 → 컴팩트', d:''},
    {k:'calc', t:'(ad − bc)² + (ac + bd)² = (a² + b²)(c² + d²) → f² = 1', d:'라그랑주 항등식'},
    {k:'calc', t:'(1,0,0,1) → 1, (1,0,0,−1) → −1', d:'두 값 모두 실현'},
    {k:'goal', t:'f(A) = {−1, 1} 비연결 → A 비연결', d:'연속상'}
  ],
  concepts:[C.heine, C.conimg],
  methods:[
    {name:'하이네–보렐 + 연속상', steps:[
      {t:'닫힘', b:R`$g_1=a^2+b^2$, $g_2=c^2+d^2$, $g_3=ac+bd$ 연속. $A=g_1^{-1}(\{1\})\cap g_2^{-1}(\{1\})\cap g_3^{-1}(\{0\})$: 닫힌집합의 역상의 교집합 → 닫힘.`},
      {t:'유계·컴팩트', b:R`$\|(a,b,c,d)\|^2=2$ → 유계. 하이네–보렐 → 컴팩트.`},
      {t:'치역', b:R`$(ad-bc)^2+(ac+bd)^2=(a^2+b^2)(c^2+d^2)$ 대입 → $(ad-bc)^2=1$. $(1,0,0,1)\mapsto1$, $(1,0,0,-1)\mapsto-1$ → $f(A)=\{-1,1\}$.`,
       why:R`$(a,b)$, $(c,d)$는 단위벡터이고 $ac+bd=0$은 수직이라는 뜻이에요. $ad-bc$는 두 벡터가 만드는 행렬식(넓이에 방향 부호)이라 $\pm1$뿐이고, 결국 $A$는 "회전"과 "반사" 두 덩어리로 갈라져요.`},
      {t:'연결성', b:R`$f$ 연속, 연결집합의 연속상은 연결인데 $\{-1,1\}$은 비연결 → $A$는 연결 아님. 분리 $A=f^{-1}(\{1\})\sqcup f^{-1}(\{-1\})$.`}
    ]}
  ],
  answer:R`$A$는 컴팩트; $f(A)=\{-1,1\}$; $A$는 연결집합이 아니다 (연속상 $\{-1,1\}$이 비연결)`,
  half:[R`**닫힘(연속함수 역상) + 유계 → 하이네–보렐**.`, R`**라그랑주 항등식 → $f=\pm1$, 연속상 비연결 → $A$ 비연결**.`],
  traps:[R`$f^2=1$만 쓰고 두 값이 **실제로** 나오는 점을 안 보이면 치역 감점.`, R`"$f(A)$가 비연결이므로" 앞에 $f$의 연속성을 꼭 언급.`]
},

// ═══════════════════════════════════════
'2023a10': {
  kind:'서술형',
  problem:R`집합 $K=\left\{\dfrac1n\ \middle|\ n\text{은 자연수}\right\}$에 대하여 집합 $\Omega$를
$$\Omega=\{(a,b)\mid a,b\in\mathbb{R},\ a<b\}$$ $$\cup\ \{(a,b)-K\mid a,b\in\mathbb{R},\ a<b\}$$
라 하고, $\Omega$를 기저로 하는 $\mathbb{R}$ 위의 위상을 $\mathfrak{J}$라 하자. 위상 공간 $(\mathbb{R},\mathfrak{J})$에서 $K$의 도집합(derived set, set of accumulation points) $K'$을 풀이 과정과 함께 쓰시오.

또한 $[0,1]$이 $(\mathbb{R},\mathfrak{J})$의 컴팩트(compact, 옹골) 부분집합인지 판별하고 그 이유를 쓰시오. [4점]`,
  title:R`$K$-위상 ($(a,b)$와 $(a,b)-K$ 기저)에서 $K'$과 $[0,1]$의 컴팩트성`,
  idea: R`$K$-위상 ⊇ 보통위상 → $K'\subseteq\{0\}$. $(-1,1)-K$가 $0$의 근방이고 $K$와 안 만남 → $K'=\varnothing$. 덮개 $\{(-1,2)-K\}\cup\{V_n\}$ ($V_n$은 $\frac1n$ 하나만) → 유한부분덮개 없음.`,
  flow:[
    {k:'thm',  t:'더 촘촘한 위상 → 집적점은 줄어듦: K′ ⊆ {0}', d:''},
    {k:'calc', t:'0 ∈ (−1,1) − K, 이 근방 ∩ K = ∅', d:''},
    {k:'goal', t:'K′ = ∅', d:''},
    {k:'calc', t:'U₀ = (−1,2) − K, V₁ = (½, 2), V_n = (1/(n+1), 1/(n−1))', d:'V_n은 1/n만 포함'},
    {k:'goal', t:'K의 무한히 많은 점을 유한개로 못 덮음 → 컴팩트 아님', d:''}
  ],
  concepts:[C.derived, C.bigopen],
  methods:[
    {name:'근방으로 K 밀어내기', steps:[
      {t:R`도집합 $K'$`, b:R`$\mathfrak J\supseteq$ 보통위상이므로 $K'\subseteq\{0\}$. $0\notin K$라 $0\in(-1,1)-K$(열린집합), $((-1,1)-K)\cap K=\varnothing$ → $0\notin K'$. $K'=\varnothing$.`,
       why:R`보통위상에서 $K$가 $0$으로 모이는 걸 막으려고 "$-K$" 근방을 만든 위상이에요. 그래서 $0$ 주변에서 $K$를 통째로 빼낸 근방이 존재해요.`},
      {t:'덮개', b:R`$U_0=(-1,2)-K$, $V_1=(\frac12,2)$, $V_n=(\frac1{n+1},\frac1{n-1})$ ($n\ge2$). $U_0$는 $[0,1]\setminus K$, $V_n$은 $\frac1n$을 덮음.`},
      {t:'유한부분덮개 없음', b:R`$U_0$는 $K$의 점을 하나도 못 덮고, 각 $V_n$은 $K$의 점을 정확히 하나만 덮음. $K$가 무한이므로 유한개로 덮을 수 없음 → 컴팩트 아님.`,
       why:R`보통위상에서는 $0$의 근방이 $K$의 거의 전부를 삼켜서 컴팩트가 됐는데, 그 역할을 $U_0$가 못 하게 막았어요. "$0$이 집적점이 아님"이 바로 컴팩트가 깨지는 이유예요.`}
    ]}
  ],
  answer:R`$K'=\varnothing$; $[0,1]$은 $(\mathbb R,\mathfrak J)$에서 컴팩트가 아니다`,
  half:[R`**$0\in(-1,1)-K$, 이 근방이 $K$와 서로소 → $K'=\varnothing$**.`, R`**$K$의 점을 하나씩만 덮는 덮개 구성 → 유한부분덮개 없음**.`],
  traps:[R`보통위상 습관대로 $K'=\{0\}$으로 쓰는 실수.`, R`"$[0,1]$은 닫힌 유계라 컴팩트"는 보통위상에서만 성립.`]
},

// ═══════════════════════════════════════
'2019a12': {
  kind:'서술형',
  title:R`여유한위상 부분공간 $A=[0,1]\cup[2,3)$, $B=\{3,4,5\}$의 합에서 $b(C)$와 컴팩트성`,
  idea: R`$A\cap B=\varnothing$ → 위상적 직합. $\mathfrak J_A$: 여유한위상, $\mathfrak J_B$: 이산. $C\cap A$ 무한 → 폐포 $A$, 내부 $\varnothing$; $C\cap B=\{3\}$ → 폐포·내부 $\{3\}$. $b(C)=A$. 컴팩트: 여유한 조각 + 유한 조각.`,
  flow:[
    {k:'calc', t:'A ∩ B = ∅ → X = A ⊔ B (각각 열린·닫힌)', d:''},
    {k:'calc', t:'𝔍_A = 여유한위상, 𝔍_B = 이산위상', d:''},
    {k:'calc', t:'C ∩ A 무한 → 폐포 A, 내부 ∅; C ∩ B = {3} → 폐포 = 내부 = {3}', d:''},
    {k:'goal', t:'b(C) = (A ∪ {3}) − {3} = A = [0,1] ∪ [2,3)', d:''},
    {k:'goal', t:'A 한 점 덮으면 유한개만 남음 + B 세 점 → 컴팩트', d:''}
  ],
  concepts:[C.bigopen],
  methods:[
    {name:'조각별 계산', steps:[
      {t:'구조', b:R`$3\notin A$ → $A\cap B=\varnothing$. 기저가 $\mathfrak J_A\cup\mathfrak J_B$ → $A$, $B$ 모두 $X$에서 열린·닫힌집합. $\mathfrak J_A$는 $A$ 위 여유한위상, $B$는 유한집합이라 이산위상.`,
       why:R`두 조각이 서로 영향을 주지 않으니 폐포·내부를 조각별로 따로 구해 합치면 돼요.`},
      {t:'폐포·내부', b:R`$C_A=\{3-\frac1n\}$ 무한 → 여유한위상에서 $\overline{C_A}=A$, 내부 $\varnothing$(여집합이 무한). $\{3\}$: 이산 → 폐포·내부 모두 $\{3\}$. $\overline C=A\cup\{3\}$, $C^\circ=\{3\}$.`},
      {t:'경계', b:R`$b(C)=\overline C\setminus C^\circ=[0,1]\cup[2,3)$.`},
      {t:'컴팩트', b:R`열린덮개 $\mathcal U$에서 $A$의 한 점을 덮는 $U_1$ → $A\setminus U_1$ 유한 → 하나씩. $B$의 세 점도 하나씩 → 유한부분덮개.`}
    ]}
  ],
  answer:R`$b(C)=[0,1]\cup[2,3)$ $(=A)$; $(X,\mathfrak J')$은 컴팩트`,
  half:[R`**$\mathfrak J_A$ 여유한, $\mathfrak J_B$ 이산 → $\overline C=A\cup\{3\}$, $C^\circ=\{3\}$ → $b(C)=A$**.`, R`**한 열린집합이 $A$의 유한개 빼고 덮음 + $B$ 유한 → 유한부분덮개**.`],
  traps:[R`$3$을 경계에 넣는 실수: $\{3\}$은 이산 조각에서 열린집합이라 내부점이에요.`, R`$3-\frac1n$의 $n=1$항 $2$도 $[2,3)$ 안에 있음 확인.`]
},

// ═══════════════════════════════════════
'2014b3': {
  kind:'서술형',
  problem:R`자연수 전체의 집합 $\mathbb{N}$에 대하여, 집합 $X=\mathbb{N}\cup\{-1,-2,-3\}$ 위에
$$\wp(\mathbb{N})\ \cup\ \{\{-2,-3\}\}$$ $$\cup\ \{(\mathbb{N}\cup\{-1\})-F\mid F\text{는 }\mathbb{N}\text{의 유한부분집합}\}$$
을 기저(base)로 하는 위상을 $\mathfrak{J}$라 하자.

① $\mathbb{N}\subsetneq A\subsetneq X$, $A\ne\mathbb{N}\cup\{-1\}$이고 $(A,\mathfrak{J}_A)$가 컴팩트(compact)이다.

② $\mathbb{N}\subsetneq B\subsetneq X$이고 $(B,\mathfrak{J}_B)$가 컴팩트가 아니다.

①을 만족하는 $A$를 모두 구하고, ②를 만족하는 $B$의 예를 하나 제시하고 예가 되는 이유를 설명하시오. (단, $\wp(\mathbb{N})=\{G\mid G\subseteq\mathbb{N}\}$이고, $Y\subset X$일 때 $\mathfrak{J}_Y=\{G\cap Y\mid G\in\mathfrak{J}\}$이다.) [3점]`,
  title:R`[서술형 3번] $X=\mathbb N\cup\{-1,-2,-3\}$의 기저 위상에서 컴팩트 부분공간 찾기`,
  idea: R`$n\in\mathbb N$은 고립점, $-1$의 근방은 자연수를 유한개만 빼고 포함, $-2,-3$의 최소 근방 $\{-2,-3\}$. $-1\in A$면 컴팩트, 아니면 $\{\{n\}\}$ 덮개로 비컴팩트. $A\subsetneq X$이므로 ① $\mathbb N\cup\{-1,-2\}$, $\mathbb N\cup\{-1,-3\}$. ② 예 $\mathbb N\cup\{-2\}$.`,
  flow:[
    {k:'calc', t:'n ∈ ℕ: {n} 열림 (고립점)', d:''},
    {k:'calc', t:'−1의 근방 ⊇ (ℕ ∪ {−1}) − F (F 유한)', d:'거의 다 덮음'},
    {k:'thm',  t:'−1 ∈ A ⇔ A 컴팩트', d:''},
    {k:'goal', t:'① −1 포함, −2·−3 중 정확히 하나: 2개', d:'A ≠ X, A ≠ ℕ∪{−1}'},
    {k:'goal', t:'② B = ℕ ∪ {−2}: {{n}} ∪ {{−2}} 덮개에 유한부분덮개 없음', d:''}
  ],
  concepts:[C.bigopen, C.mintop],
  methods:[
    {name:'점별 최소 근방', steps:[
      {t:'근방', b:R`$\{n\}\in\wp(\mathbb N)$ → 고립점. $-1$을 포함하는 기저는 $(\mathbb N\cup\{-1\})-F$뿐. $-2,-3$을 포함하는 기저는 $\{-2,-3\}$뿐.`,
       why:R`$-1$은 자연수의 "무한대 점"(한 점 컴팩트화)처럼 만든 점이에요. 그래서 $-1$이 있어야 자연수 무한개를 한 번에 거둬들일 수 있어요.`},
      {t:R`$-1\in A$ → 컴팩트`, b:R`$-1$을 덮는 $U_0\supseteq(\mathbb N\cup\{-1\})-F$. 남은 $F$와 $A\cap\{-2,-3\}$는 유한 → 하나씩 → 유한부분덮개.`},
      {t:R`$-1\notin A$ → 비컴팩트`, b:R`$\{\{n\}\mid n\in\mathbb N\}\cup\{\{-2,-3\}\cap A\}$는 열린덮개인데 각 $\{n\}$이 자연수 하나만 덮음 → 유한부분덮개 없음.`},
      {t:'답', b:R`① $A=\mathbb N\cup S$, $-1\in S$, $S\ne\{-1\}$(조건), $S\ne\{-1,-2,-3\}$($A\subsetneq X$) → 2개. ② $B=\mathbb N\cup\{-2\}$ ($-1\notin B$, $\mathbb N\subsetneq B\subsetneq X$).`}
    ]}
  ],
  answer:R`① $A=\mathbb N\cup\{-1,-2\}$, $\mathbb N\cup\{-1,-3\}$ ② 예: $B=\mathbb N\cup\{-2\}$ (열린덮개 $\{\{n\}\}\cup\{\{-2\}\}$에 유한부분덮개가 없음)`,
  half:[R`**$-1$의 근방이 자연수를 유한개 빼고 모두 포함 → $-1\in A$면 컴팩트**.`, R`**$-1\notin B$ → $\{\{n\}\}$ 덮개로 비컴팩트**.`],
  traps:[R`조건 $A\ne\mathbb N\cup\{-1\}$과 $A\subsetneq X$(진부분집합) 때문에 $\mathbb N\cup\{-1\}$과 $X$ 자신은 빼야 해요. 기존 앱 답은 $X$를 포함한 3개로 잘못돼 있었어요(원본: $\mathbb N\subsetneq A\subsetneq X$).`, R`②에서 $B=\mathbb N\cup\{-1\}$은 컴팩트라 예가 될 수 없어요.`]
},
// ═══════════════════════════════════════
// 분리공리
// ═══════════════════════════════════════
'2022b6': {
  kind:'서술형',
  title:R`$X=\{a,b,c\}$, 기저 $\{\{a\},\{a,b\},\{c\}\}$: 점렬 $a,b,a,b,\dots$의 극한과 정규성`,
  idea: R`위상 $\{\varnothing,\{a\},\{c\},\{a,b\},\{a,c\},X\}$. $b$의 최소 근방 $\{a,b\}$ → 극한 $b$ ($a$는 $\{a\}$, $c$는 $\{c\}$로 탈락). 닫힌집합 $\{b\},\{c\},\{a,b\},\{b,c\},X$: $\{c\}$ 말고는 모두 $b$ 포함 → 서로소 쌍은 $\{c\}$와 $\{b\}$ 또는 $\{a,b\}$ → $G_1=\{a,b\}$, $G_2=\{c\}$.`,
  flow:[
    {k:'calc', t:'열린집합: ∅, {a}, {c}, {a,b}, {a,c}, X', d:'기저의 합집합'},
    {k:'calc', t:'닫힌집합: X, {b,c}, {a,b}, {c}, {b}, ∅', d:'여집합'},
    {k:'thm',  t:'극한 L: L의 모든 근방이 a, b를 둘 다 포함', d:''},
    {k:'goal', t:'lim x_n = b (최소 근방 {a,b})', d:''},
    {k:'calc', t:'{c} 외 닫힌집합은 모두 b 포함 → 서로소 쌍의 하나는 {c}', d:''},
    {k:'goal', t:'G₁ = {a,b}, G₂ = {c}', d:''}
  ],
  concepts:[C.mintop, C.seqlim, C.sepax],
  methods:[
    {name:'위상 나열 → 정의 점검', steps:[
      {t:'위상', b:R`$\mathfrak J_{\mathcal B}=\{\varnothing,\{a\},\{c\},\{a,b\},\{a,c\},X\}$, 닫힌집합 $\{X,\{b,c\},\{a,b\},\{c\},\{b\},\varnothing\}$.`},
      {t:'극한', b:R`$a$: 근방 $\{a\}$에 짝수항 없음 ✗. $c$: $\{c\}$ ✗. $b$: $b$를 포함하는 열린집합은 $\{a,b\}$, $X$뿐, 둘 다 모든 항 포함 ✓. $\lim x_n=b$.`,
       why:R`$b$는 혼자 있는 근방이 없어서 항상 $a$와 붙어 다녀요. 그래서 $a$로 가는 점렬도 $b$로 간다고 볼 수 있고, 이렇게 "근방이 큰 점"이 극한이 돼요.`},
      {t:'정규', b:R`공집합 아닌 닫힌집합 중 $\{c\}$ 외에는 모두 $b$를 포함 → 서로소 쌍은 $F_2=\{c\}$, $F_1\in\{\{b\},\{a,b\}\}$. $G_1=\{a,b\}$, $G_2=\{c\}$: 열림, 서로소, $F_i\subseteq G_i$.`}
    ]}
  ],
  answer:R`$\lim x_n=b$; 서로소인 닫힌집합 쌍은 $\{c\}$와 $\{b\}$ 또는 $\{a,b\}$뿐이므로 $G_1=\{a,b\}$, $G_2=\{c\}$로 항상 분리된다`,
  half:[R`**위상·닫힌집합 나열 → $b$의 근방이 모두 $\{a,b\}$ 포함 → 극한 $b$**.`, R`**서로소 닫힌집합 쌍을 모두 찾아 $G_1=\{a,b\}$, $G_2=\{c\}$ 제시**.`],
  traps:[R`홀수항이 $a$라서 $a$를 극한으로 쓰는 실수.`, R`정규성은 "모든" 서로소 쌍에 대해 보여야 해요. 쌍이 이것뿐임을 꼭 언급.`]
},

// ═══════════════════════════════════════
'2021a6': {
  kind:'서술형',
  problem:R`$\mathbb{R}^2$ 위에 동치관계(equivalence relation) $\sim$을 다음과 같이 정의하자.
$$(x,y)\sim(x',y')\iff(x,y)=(tx',ty')$$
인 실수 $t\ne0$가 존재한다.

원소 $(x,y)\in\mathbb{R}^2$에 대하여 $\sim$에 관한 동치류(equivalence class)를 $[x,y]$라 하고, $\sim$에 관한 상집합(quotient set)을 $Y=\mathbb{R}^2/\!\sim$, 상사상(quotient map)을 $\pi:\mathbb{R}^2\to Y$ $(\pi(x,y)=[x,y])$라 하자. $\mathbb{R}^2$ 위에 보통위상(usual topology)이 주어진 위상공간을 $X$라 하고, 상집합 $Y$ 위의 $\pi:X\to Y$에 대한 상위상(quotient topology)을 $\mathfrak{J}$라 하자. 즉, $\mathfrak{J}$는 $Y$ 위의 $X/\!\sim$의 상위상이다.

이때 $[0,0]$을 포함하는 $\mathfrak{J}$의 원소가 유일함을 증명하고, $(Y,\mathfrak{J})$가 $T_1$-공간이 아닌 이유를 서술하시오. (단, 보통위상은 거리함수 $d((x_1,y_1),(x_2,y_2))=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}$로부터 유도되는 위상이다.) [4점]`,
  title:R`$(x,y)\sim t(x',y')$의 상공간: $[0,0]$을 포함하는 열린집합은 $Y$뿐, $T_1$ 아님`,
  idea: R`$[0,0]=\{O\}$, 나머지 동치류는 원점 뺀 직선. $U\ni[0,0]$ 열림 → $\pi^{-1}(U)\supseteq B(O,\varepsilon)$, 포화집합이라 모든 직선을 포함 → $U=Y$. $[0,0]$과 $[1,0]$을 분리 못 함 → $T_1$ 아님.`,
  flow:[
    {k:'calc', t:'[0,0] = {(0,0)}, [p] = 원점을 뺀 직선', d:''},
    {k:'thm',  t:'U 열림 ⇔ π⁻¹(U) 열림 (상위상), π⁻¹(U)는 포화집합', d:''},
    {k:'calc', t:'B(O, ε) ⊆ π⁻¹(U) → 모든 직선이 원판과 만남 → π⁻¹(U) = ℝ²', d:''},
    {k:'goal', t:'[0,0]을 포함하는 열린집합 = Y', d:''},
    {k:'goal', t:'[0,0]을 품고 [1,0]을 안 품는 열린집합 없음 → T₁ 아님', d:''}
  ],
  concepts:[C.quotop, C.sepax],
  methods:[
    {name:'포화집합 + 원판', steps:[
      {t:'동치류', b:R`$(x,y)\sim(0,0)$ ⇔ $(x,y)=(0,0)$. $p\ne O$: $[p]=\{tp\mid t\ne0\}$.`},
      {t:'유일성', b:R`$U\ni[0,0]$ 열림 → $\pi^{-1}(U)$ 열림, $O\in\pi^{-1}(U)$ → $B(O,\varepsilon)\subseteq\pi^{-1}(U)$. 임의의 $p\ne O$: $t=\frac{\varepsilon}{2\|p\|}$이면 $tp\in B(O,\varepsilon)$, 포화이므로 $p\in\pi^{-1}(U)$. $\pi^{-1}(U)=\mathbb R^2$, $U=Y$.`,
       why:R`원점 근처의 작은 원판은 원점을 지나는 **모든** 직선과 만나요. 열린집합의 역상은 동치류를 통째로 품어야 하니, 결국 모든 직선을 다 품게 돼요.`},
      {t:'$T_1$ 아님', b:R`$[0,0]\ne[1,0]$인데 $[0,0]$을 포함하는 열린집합은 $Y$뿐이고 $[1,0]\in Y$ → $T_1$ 아님. (또는 $\pi^{-1}(\{[1,0]\})$ = 원점 뺀 $x$축은 닫혀 있지 않음 → $\{[1,0]\}$ 닫힘 아님.)`}
    ]}
  ],
  answer:R`$[0,0]$을 포함하는 $\mathfrak J$의 원소는 $Y$뿐이고, 따라서 $[0,0]$을 포함하면서 $[1,0]$을 포함하지 않는 열린집합이 없으므로 $T_1$-공간이 아니다`,
  half:[R`**$\pi^{-1}(U)\supseteq B(O,\varepsilon)$ + 포화 → $\pi^{-1}(U)=\mathbb R^2$**.`, R`**$T_1$ 정의 + $[0,0]$, $[1,0]$ 반례**.`],
  traps:[R`$[0,0]$을 원점 지나는 직선 전체로 착각하는 실수($t\ne0$이라 원점은 혼자).`, R`$T_1$ 정의(한쪽만 품는 열린집합)를 정확히 쓰고 반례 두 점을 명시.`]
},

// ═══════════════════════════════════════
// 연속
// ═══════════════════════════════════════
'2014a14': {
  kind:'기입형',
  title:R`[기입형 14번] 여유한위상 → 이산위상으로 가는 계단함수의 불연속점 개수`,
  idea: R`이산 공역 → $n$에서 연속 ⇔ $n\in U\subseteq f^{-1}(f(n))$인 열린 $U$. 여유한위상의 비공 열린집합은 무한 → $f^{-1}(1)$, $f^{-1}(2)$ (유한)의 점은 불연속, $f^{-1}(3)$ (여유한)의 점은 연속. $|A|=9$.`,
  flow:[
    {k:'thm',  t:'공역 이산: n에서 연속 ⇔ f⁻¹(f(n))이 n의 근방', d:''},
    {k:'calc', t:'정의역 비공 열린집합 = 여유한(무한)', d:''},
    {k:'calc', t:'f⁻¹(1) = {1..4}, f⁻¹(2) = {5..9} 유한 → 불연속', d:''},
    {k:'calc', t:'f⁻¹(3) = {10, 11, …} 여유한 → 열림 → 연속', d:''},
    {k:'goal', t:'A = {1, …, 9}, |A| = 9', d:''}
  ],
  concepts:[C.mintop],
  methods:[
    {name:'점에서의 연속 = 근방 조건', steps:[
      {t:'조건', b:R`$\{f(n)\}$이 열림 → $n$에서 연속 ⇔ $n\in U\subseteq f^{-1}(f(n))$인 $U\in\mathfrak J$ 존재.`,
       why:R`공역이 이산이면 "가까운 점은 같은 값"이어야 연속이에요. 그런데 여유한위상의 근방은 엄청 커서(유한개만 빼고 전부), 값이 같은 점이 유한개뿐이면 근방이 들어갈 수 없어요.`},
      {t:'판정', b:R`$1\le n\le9$: $f^{-1}(f(n))$ 유한 → 비공 열린집합 포함 불가 → 불연속. $n\ge10$: $f^{-1}(3)=\mathbb N\setminus\{1,\dots,9\}$ 열림 → 연속. $|A|=9$.`}
    ]}
  ],
  answer:R`$9$`,
  check:[R`$5\le n<10$은 $5$개, $1\le n<5$는 $4$개 → $4+5=9$.`],
  traps:[R`"계단의 경계점($5$, $10$)만 불연속"이라는 보통위상 습관 → 오답.`]
},
// ═══════════════════════════════════════
// 연결성
// ═══════════════════════════════════════
'2027b7': {
  isNew:true, year:2027, type:'전공B', cat:'cpt', pts:4, kind:'서술형',
  title:R`$A=[0,2]\cup[3,5)$에서 계단·접기 함수 $f$의 상위상: 연결성분 개수와 컴팩트성`,
  problem:R`실수 전체의 집합 $\mathbb R$의 부분집합
$$A=[0,2]\cup[3,5)$$
에 $\mathbb R$의 보통위상(usual topology)의 부분공간 위상(상대위상, subspace topology, relative topology)이 주어져 있다. 집합 $B$는 $\mathbb R$의 부분집합이고
$$f(x)=\begin{cases}x, & 0\le x<1\\ x+2, & 1\le x\le2\\ |x-4|+6, & 3\le x<5\end{cases}$$
로 정의된 함수 $f:A\to B$가 전사(onto, surjective) 함수이다. 함수 $f$에 의한 $B$의 상위상(quotient topology)을 $\mathfrak J$라 할 때, 위상공간 $(B,\mathfrak J)$의 연결성분(connected component)의 개수를 풀이 과정과 함께 쓰시오. 또한 $(B,\mathfrak J)$가 컴팩트(compact) 공간인지 판정하고 그 이유를 쓰시오. [4점]`,
  idea: R`$B=[0,1)\cup[3,4]\cup[6,7]$. $f$는 상사상이라 연속 → $B_1=f([0,2])=[0,1)\cup[3,4]$, $B_2=f([3,5))=[6,7]$ 모두 연결. 역상 $[0,2]$, $[3,5)$가 $A$에서 clopen → $B_1$, $B_2$ clopen → 연결성분 $2$개. $B_1=f([0,2])$는 컴팩트의 연속상, $B_2$는 보통위상 $[6,7]$과 같아 컴팩트 → $B$ 컴팩트.`,
  flow:[
    {k:'calc', t:'B = [0,1) ∪ [3,4] ∪ [6,7]', d:'|x−4|+6: 3→7, 4→6, 5⁻→7⁻ (접힘)'},
    {k:'thm',  t:'상위상: U 열림 ⇔ f⁻¹(U) 열림 → f 연속', d:''},
    {k:'calc', t:'f⁻¹(B₁) = [0,2], f⁻¹(B₂) = [3,5) 모두 A에서 clopen', d:'B₁ = [0,1)∪[3,4], B₂ = [6,7]'},
    {k:'calc', t:'B₁ = f([0,2]), B₂ = f([3,5)): 연결집합의 연속상 → 연결', d:''},
    {k:'goal', t:'연결성분 2개', d:''},
    {k:'calc', t:'B₁ = f([0,2]): 컴팩트의 연속상; B₂: f|[3,4]가 [6,7]로의 위상동형 → 보통위상, 컴팩트', d:''},
    {k:'goal', t:'B = B₁ ∪ B₂ 컴팩트 (A는 컴팩트 아님에도)', d:''}
  ],
  concepts:[C.quotop, C.conncomp, C.heine],
  methods:[
    {name:'역상으로 clopen 판정 + 연속상', steps:[
      {t:'$B$ 구하기', b:R`$[0,1)\mapsto[0,1)$, $[1,2]\mapsto[3,4]$, $[3,4]\mapsto[6,7]$ (감소), $[4,5)\mapsto[6,7)$. $B=[0,1)\cup[3,4]\cup[6,7]$.`},
      {t:'clopen 분할', b:R`$B_1=[0,1)\cup[3,4]$, $B_2=[6,7]$. $f^{-1}(B_1)=[0,2]$, $f^{-1}(B_2)=[3,5)$는 $A$의 두 덩어리라 각각 $A$에서 열린·닫힌집합 → 상위상 정의로 $B_1$, $B_2$ 모두 열림(서로의 여집합이라 닫힘도).`,
       why:R`상위상에서는 "역상이 열려 있나?"만 보면 돼요. $A$가 이미 두 덩어리로 끊겨 있으니, 그 경계를 따라 $B$도 끊겨요.`},
      {t:'각 조각 연결', b:R`$f:A\to B$는 연속(상사상). $[0,2]$, $[3,5)$는 연결 → 연속상 $B_1$, $B_2$ 연결. 따라서 연결성분은 $B_1$, $B_2$ 두 개.`,
       why:R`$\mathbb R$에서 보면 $[0,1)$과 $[3,4]$는 떨어져 있지만, 상위상에서 $3$의 근방은 역상이 $1$의 근방이어야 해서 $1$ 바로 왼쪽 점들 $[1-\varepsilon,1)$을 끌고 와요. 그래서 $[0,1)$ 끝과 $3$이 붙어 하나가 돼요.`},
      {t:'컴팩트', b:R`$B_1=f([0,2])$: 컴팩트 $[0,2]$의 연속상 → 컴팩트. $B_2$: $U\subseteq[6,7]$ 열림 ⇔ $f^{-1}(U)$가 $[3,5)$에서 열림 ⇔ $U$가 보통위상에서 열림($f|_{[3,4]}$가 $[3,4]\to[6,7]$ 위상동형) → $B_2$는 보통위상의 $[6,7]$, 컴팩트. $B=B_1\cup B_2$ 컴팩트.`,
       why:R`$[3,5)$는 끝이 열려 컴팩트가 아니지만, $|x-4|+6$으로 접으면 $[4,5)$가 $[3,4]$ 위에 겹쳐 올라가 빠진 끝 $7$이 $x=3$으로 채워져요. 이게 이 문제의 핵심 장치예요.`}
    ]}
  ],
  answer:R`연결성분 $2$개 ($[0,1)\cup[3,4]$와 $[6,7]$); $(B,\mathfrak J)$는 컴팩트 공간이다`,
  half:[R`**$f^{-1}(B_1)=[0,2]$, $f^{-1}(B_2)=[3,5)$ clopen + 연결집합의 연속상 → 성분 2개**.`, R`**$B_1=f([0,2])$ 컴팩트, $B_2$는 $[6,7]$(보통위상) → $B$ 컴팩트**.`],
  traps:[R`$\mathbb R$의 부분집합으로 보고 $[0,1)$, $[3,4]$, $[6,7]$ 세 조각으로 세는 실수. 상위상에서는 $[0,1)$과 $[3,4]$가 붙어요.`, R`$A$가 컴팩트가 아니니 $B$도 아니라고 쓰는 실수. 접기로 빠진 끝이 채워져요.`]
},

// ═══════════════════════════════════════
'2021b2': {
  kind:'기입형',
  title:R`$X=\{a,b,c\}$ 위에서 원소 4개인 연결 위상과 비연결 위상`,
  idea: R`4개짜리 위상 $=\{\varnothing,U,V,X\}$. 사슬 $U\subset V$면 연결: $\{\varnothing,\{a\},\{a,b\},X\}$. 서로 여집합이면 비연결: $\{\varnothing,\{a\},\{b,c\},X\}$.`,
  flow:[
    {k:'thm',  t:'비연결 ⇔ ∅, X 아닌 clopen 존재', d:''},
    {k:'calc', t:'|𝔍| = 4: ∅, X 외에 U, V 두 개', d:''},
    {k:'calc', t:'U ⊂ V (사슬) → 여집합이 위상에 없음 → 연결', d:''},
    {k:'calc', t:'V = X − U → U가 clopen → 비연결', d:''},
    {k:'goal', t:'𝔍₁ = {∅,{a},{a,b},X}, 𝔍₂ = {∅,{a},{b,c},X}', d:''}
  ],
  concepts:[C.conncomp],
  methods:[
    {name:'두 열린집합의 관계로 구분', steps:[
      {t:'연결', b:R`$\mathfrak J_1=\{\varnothing,\{a\},\{a,b\},X\}$: 합·교 닫힘 ✓. 여집합 $\{b,c\}$, $\{c\}$는 열린집합 아님 → clopen은 $\varnothing$, $X$뿐 → 연결.`,
       why:R`$U$, $V$가 포함관계(사슬)면 합·교가 자동으로 닫히고, 여집합은 위상에 들어갈 자리가 없어요.`},
      {t:'비연결', b:R`$\mathfrak J_2=\{\varnothing,\{a\},\{b,c\},X\}$: $\{a\}\cup\{b,c\}=X$, 교 $\varnothing$ ✓. $\{a\}$가 clopen → 비연결.`}
    ]}
  ],
  answer:R`$\mathfrak J_1=\{\varnothing,\{a\},\{a,b\},X\}$, $\mathfrak J_2=\{\varnothing,\{a\},\{b,c\},X\}$ (예시)`,
  check:[R`위상 공리(합집합·교집합 닫힘) 확인.`, R`원소 개수 정확히 4.`],
  traps:[R`$\{\varnothing,\{a\},\{b\},X\}$는 $\{a,b\}$가 빠져 위상이 아니에요.`]
},

// ═══════════════════════════════════════
'2015a10': {
  kind:'기입형',
  title:R`[기입형 10번] 여유한위상에서 $f(m,n)=m+n$이 유도한 $\mathbb N$ 위상의 연결성분 개수`,
  idea: R`$X$ 밖 = $m\le11$이고 $n\le5$. $f^{-1}(k)=\varnothing$ ⇔ $k\le6$. 열린집합: $U\subseteq\{1..6\}$ 또는 $\{7,8,\dots\}\setminus U$ 유한. $1..6$ 각각 clopen(6개) + $\{7,8,\dots\}$ 여유한·연결(1개) = $7$.`,
  flow:[
    {k:'calc', t:'(m,n) ∉ X ⇔ m ≤ 11, n ≤ 5', d:''},
    {k:'calc', t:'f⁻¹(k) = ∅ ⇔ k ≤ 6 (k = 7이면 (1,6) ∈ X)', d:''},
    {k:'calc', t:'U 열림 ⇔ U ⊆ {1..6} 또는 {7,8,…} − U 유한', d:''},
    {k:'calc', t:'{k} (k ≤ 6) clopen → 성분 6개', d:''},
    {k:'calc', t:'{7,8,…}: 여유한위상 → 연결, clopen → 성분 1개', d:''},
    {k:'goal', t:'7개', d:''}
  ],
  concepts:[C.quotop, C.conncomp],
  methods:[
    {name:'빈 섬유 찾기 → clopen 분리', steps:[
      {t:'빈 섬유', b:R`$m+n=k\le6$이면 $m\le5$, $n\le5$ → $X$ 밖. $k\ge7$: $(1,k-1)$은 $n\ge6$ → $X$ 안. 각 섬유는 유한.`,
       why:R`역상이 공집합인 점은 "아무 제약이 없는" 점이라 혼자 열린집합이 돼요. 그래서 $1\sim6$이 모두 고립점(성분)으로 떨어져 나가요.`},
      {t:'열린집합', b:R`$f^{-1}(U)=\varnothing$ ⇔ $U\subseteq\{1..6\}$. $f^{-1}(U)$ 여유한 ⇔ $\{7,\dots\}\setminus U$ 유한(섬유가 유한·비공).`},
      {t:'성분', b:R`$\{k\}$ ($k\le6$): 열림, 여집합도 열림 → clopen, 6개. $N_1=\{7,8,\dots\}$: 부분공간이 여유한위상(무한) → 연결, $N_1$ clopen → 1개. 합 $7$.`}
    ]}
  ],
  answer:R`$7$`,
  check:[R`$k=6$: $(1,5),\dots,(5,1)$ 모두 $m\le11$, $n\le5$ → 빈 섬유 ✓.`, R`$k=7$: $(1,6)\in X$ ✓.`],
  traps:[R`경계를 $m\ge12$ 쪽으로 착각해 $k\le12$ 근처로 세는 실수. "또는"이라 $n\ge6$ 하나만 맞아도 $X$ 안이에요.`]
}

};
})();
