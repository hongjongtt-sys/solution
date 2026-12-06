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
    ex:R`$d_*(p_n,p_{2n})=\ln2$ → 코시 아님.`}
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
}

};
})();
