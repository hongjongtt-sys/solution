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
    ex:R`무한집합 위 여유한위상은 연결.`},
  subtop:{name:'상대위상: 열린집합마다 교집합',
    easy:R`부분집합 $Y$의 열린집합은 $G\cap Y$ ($G$는 원래 열린집합). 원래 위상을 하나씩 $Y$와 교차시키면 끝. 내부는 그 안에서 $A$에 들어가는 가장 큰 열린집합.`,
    formal:R`$\mathfrak J_Y=\{G\cap Y\mid G\in\mathfrak J\}$, $A^\circ=\bigcup\{U\in\mathfrak J_Y\mid U\subseteq A\}$.`,
    ex:R`$(-1,5)\cap\mathbb Z=\{0,1,2,3,4\}$.`},
  relcount:{name:'관계의 성질·가산성 판정',
    easy:R`반사·대칭·추이는 정의에 바로 대입, 추이는 반례 하나로 깨요. 가산성: 가산의 가산 합집합·유한곱은 가산, 비가산 집합을 품거나 비가산에 대응되면 비가산.`,
    formal:R`$\mathbb Q$ 가산, $\mathbb R-\mathbb Q$ 비가산. $\bigcup_{n}(\text{가산})$ 가산. $\mathbb R/\mathbb Q$: 각 동치류 가산 → 동치류 개수 비가산.`,
    ex:R`$A\cap B\ne\varnothing$ 관계: $\{1\}\sim\{1,2\}\sim\{2\}$, $\{1\}\not\sim\{2\}$.`},
  intcl:{name:'내부·폐포의 항등식',
    easy:R`항상 참: $X-\overline A=(X-A)^\circ$, $\overline{A\cup B}=\overline A\cup\overline B$. 일반적으로 거짓: $\overline{A\cap B}=\overline A\cap\overline B$, $\overline{(\overline A)^\circ}=\overline A$. 반례는 $\mathbb R$의 한 점, 붙은 두 구간.`,
    formal:R`$(X-A)^\circ=X-\overline A$. $\overline{A\cap B}\subseteq\overline A\cap\overline B$ (등호 X).`,
    ex:R`$A=(0,1)$, $B=(1,2)$: $\overline{A\cap B}=\varnothing$, $\overline A\cap\overline B=\{1\}$.`},
  dense:{name:'조밀집합과 "닫힌집합 위에서 같으면 전체에서 같다"',
    easy:R`$A$가 조밀 ⇔ 공집합 아닌 모든 열린집합이 $A$와 만남. 연속함수 $f,g$가 하우스도르프 공간으로 가면 $\{f=g\}$는 닫힘 → 조밀집합에서 같으면 전체에서 같아요.`,
    formal:R`$\overline A=X$ ⇔ $\forall U\ne\varnothing$ 열림, $U\cap A\ne\varnothing$. $Y$가 $T_2$면 $\{f=g\}$ 닫힘.`,
    ex:R`조밀하고 고립점이 비가산이면 분리가능 아님.`},
  princ:{name:'주요곡선·법벡터 미분 (가우스 곡률 0 판정)',
    easy:R`$N'=k\alpha'$이면 $\alpha'$는 주요방향(정리). 곡면 위에서 $N_Y'=0$이면 그 방향의 주곡률이 $0$ → 가우스 곡률 $K=\kappa_1\kappa_2=0$.`,
    formal:R`$dN_p(\alpha')=-S(\alpha')$. $S(\alpha')=0$ ⇒ $\det S=K=0$.`,
    ex:R`직교 틀 $\{\alpha',N_X,N_Y\}$: $N_Y=\pm\alpha'\times N_X$.`}
};

window.V2C = window.V2C || {}; window.V2C['위상수학'] = C;
window.V2['위상수학'] = {

// ═══════════════════════════════════════
// 적공간·특수위상의 폐포·내부
// ═══════════════════════════════════════
'2027a4': {
  isNew:true, year:2027, type:'전공A', cat:'basic', pts:2, kind:'기입형',
  title:R`시에르핀스키 공간 $\{a,b\}\times\mathbb R$에서 $A=\{(a,0),(b,1)\}$의 폐포와 도집합`,
  problem:R`집합 $X=\{a,b\}$의 위상 $\mathfrak J_X=\{\varnothing,\{a\},X\}$와 실수 전체의 집합 $\mathbb R$의 보통위상(usual topology) $\mathfrak J_{\mathbb R}$에 대하여 적공간(곱공간, product space) $(X,\mathfrak J_X)\times(\mathbb R,\mathfrak J_{\mathbb R})$의 부분집합
$$A=\{(a,0),(b,1)\}$$의 폐포(closure) $\overline A$와 유도집합(도집합, set of accumulation points, set of limit points, derived set) $A'$을 구하여 순서대로 쓰시오. [2점]`,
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
      {t:'근방', b:R`$X$에서 $a$를 포함하는 가장 작은 열린집합은 $\{a\}$이고, $b$를 포함하는 열린집합은 $X$뿐이다. 적위상의 기저는 열린집합의 곱이므로, 점 $(a,t)$의 기본근방은 $\{a\}\times(t-\varepsilon,t+\varepsilon)$이고 점 $(b,t)$의 기본근방은 $X\times(t-\varepsilon,t+\varepsilon)$이다.`,
       why:R`비하우스도르프 성분($X$)이 섞이면 직관이 틀리기 쉬워요. "각 점의 가장 작은 근방"을 먼저 적어 두고 하나씩 판정하는 게 가장 안전해요.`},
      {t:'폐포', b:R`점 $p$가 $\overline A$에 속하는 것은 $p$의 모든 기본근방이 $A$와 만나는 것과 동치이다. $(a,t)$의 근방 $\{a\}\times V$에 들어갈 수 있는 $A$의 점은 $(a,0)$뿐이므로 $(a,t)\in\overline A$이려면 $t=0$이어야 한다. $(b,t)$의 근방 $X\times V$는 $(a,0)$ 또는 $(b,1)$을 포함해야 하므로 $t\in\{0,1\}$이다. 따라서 $\overline A=\{(a,0),(b,0),(b,1)\}$이다.`},
      {t:'도집합', b:R`$p\in A'$인 것은 $p$의 모든 근방이 $p$가 아닌 $A$의 점을 포함하는 것과 동치이다. $(a,0)$의 근방 $\{a\}\times V$ 안의 $A$의 점은 자기 자신뿐이므로 $(a,0)\notin A'$이다. $(b,1)$은 $0\notin V$인 근방 $X\times V$를 잡으면 그 안의 $A$의 점이 $(b,1)$뿐이므로 $(b,1)\notin A'$이다. 반면 $(b,0)$의 모든 근방 $X\times V$는 $(a,0)\ne(b,0)$을 포함하므로 $(b,0)\in A'$이다. 따라서 $A'=\{(b,0)\}$이다.`}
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
$$\mathfrak J_1=\{U\subseteq\mathbb R\mid\mathbb R-U\text{는 가산집합}\}\cup\{\varnothing\}$$이라 하고, 좌표평면 $\mathbb R^2$ 위의 보통위상(usual topology)을 $\mathfrak J_2$라고 하자. 적공간(곱공간, product space) $(\mathbb R,\mathfrak J_1)\times(\mathbb R^2,\mathfrak J_2)$에서 집합
$$S=\{x\in\mathbb R\mid0<x<1\}\ \times$$ $$\left\{(x,y)\ \middle|\ x>0,\ y=\sin\tfrac1x\right\}$$의 내부(interior) $S^\circ$와 폐포(closure) $\overline S$를 각각 풀이 과정과 함께 쓰시오. [4점]`,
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
      {t:'여가산 성분', b:R`공집합이 아닌 열린집합 $U$는 $\mathbb R\setminus U$가 가산이므로 비가산집합이다. 그런데 $\mathbb R\setminus(0,1)$은 비가산이므로 $U$는 $(0,1)$ 밖의 점을 반드시 포함하고, 따라서 $(0,1)$에 포함되는 공집합이 아닌 열린집합은 없다. 즉 $(0,1)^\circ=\varnothing$이다. 한편 닫힌집합은 가산집합이거나 $\mathbb R$이므로 $(0,1)$을 포함하는 닫힌집합은 $\mathbb R$뿐이고, $\overline{(0,1)}=\mathbb R$이다.`,
       why:R`여가산위상은 열린집합이 "아주 크고" 닫힌집합이 "아주 작은" 위상이에요. 그래서 비가산 집합은 내부가 비고 폐포가 전체가 되는 극단적 결과가 나와요.`},
      {t:'사인곡선', b:R`$G$의 점 $(x,\sin\frac1x)$에서 $x\to0^+$이면 $y$좌표가 $[-1,1]$을 무한히 왕복하므로, $\{0\}\times[-1,1]$의 모든 점은 $G$의 극한점이다. $x>0$인 부분에서 $G$는 연속함수의 그래프이므로 닫혀 있고 다른 극한점은 없다. 따라서 $\overline G=G\cup(\{0\}\times[-1,1])$이다.`},
      {t:'결론', b:R`적공간에서 $(A\times B)^\circ=A^\circ\times B^\circ$이고 $\overline{A\times B}=\overline A\times\overline B$이다. 따라서 $S^\circ=\varnothing\times G^\circ=\varnothing$이고 $\overline S=\mathbb R\times\left(G\cup(\{0\}\times[-1,1])\right)$이다.`}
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
$$A=\{(x,y)\in\mathbb R\times\mathbb R\mid x^2+y^2\le1\}$$의 내부(interior) $A^\circ$를 풀이 과정과 함께 쓰시오. 또한 $A$의 폐포(closure) $\overline A$와 $A$의 경계(boundary) $b(A)$를 구하시오. [4점]`,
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
      {t:'근방', b:R`적위상의 기저를 생각하면 점 $(x,y)$의 기본근방은 $[x,x+\varepsilon)\times(y-\delta,y]$이다. 즉 기본근방은 그 점에서 오른쪽($x$ 증가 방향)과 아래쪽($y$ 감소 방향)으로만 퍼지는 상자이다.`},
      {t:'내부', b:R`$x^2+y^2<1$인 점은 보통위상의 근방이 $A$에 포함되고 이 근방은 여기서도 열려 있으므로 내부점이다. 원 위의 점 $(x_0,y_0)$에 대해서는 작은 상자가 $A$에 포함되는 것이 오른쪽과 아래쪽 방향이 모두 원의 안쪽을 향하는 것과 동치이다. 바깥 법선이 $(x_0,y_0)$이므로 이는 $(x_0,y_0)\cdot(1,0)<0$이고 $(x_0,y_0)\cdot(0,-1)<0$인 것, 즉 $x_0<0$, $y_0>0$인 것과 동치이다. $(-1,0)$에서는 아래로 가면 원 밖으로 나가고, $(0,1)$에서는 오른쪽으로 가면 원 밖으로 나가므로 두 점은 제외된다.`,
       why:R`이 위상은 "오른쪽·아래 반열린 상자"가 근방이라, 원의 어느 쪽 호에서 상자가 원 안으로 들어가는지가 전부예요. 그림으로 네 사분면을 확인하면 왼쪽 위 호만 남아요.`},
      {t:'폐포·경계', b:R`$\mathfrak J_l$, $\mathfrak J_u$는 모두 보통위상보다 섬세하므로 적위상도 $\mathbb R^2$의 보통위상보다 섬세하다. 보통위상에서 닫힌 $A$는 여기서도 닫혀 있으므로 $\overline A=A$이다. 따라서 $b(A)=\overline A\setminus A^\circ=\{x^2+y^2=1\}\setminus\{x<0,\ y>0\}$이다.`}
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
      {t:'위상', b:R`$f(n)=f(-n)$이므로 $f^{-1}(G)$는 $n$과 $-n$을 함께 포함하거나 함께 포함하지 않는다. 또 $\{k^2\}=f(\mathbb Z)\cap(k^2-\frac12,k^2+\frac12)$이므로 각 블록 $\{k,-k\}=f^{-1}\left((k^2-\frac12,k^2+\frac12)\right)$는 열린집합이다. 따라서 $\mathfrak J_1$은 블록 $\{k,-k\}$들의 합집합 전체로 이루어진다.`,
       why:R`"함수로 끌어온 위상(유도위상)"은 함숫값이 같은 점들을 구별하지 못해요. $n^2$은 $n$과 $-n$을 같게 보니 둘이 한 덩어리(블록)가 돼요.`},
      {t:'성분', b:R`$A=\{0,1,2,\dots\}$는 모든 블록 $\{\pm k\}$와 만나므로 $\overline A=\mathbb Z$이다. $A$에 통째로 포함되는 블록은 $\{0\}$뿐이므로 $A^\circ=\{0\}$이다. $B=\{\pm1\}$은 하나의 블록이므로 열린집합이고, 여집합도 블록들의 합집합이므로 닫힌집합이다.`},
      {t:'적공간', b:R`적공간에서 폐포와 내부는 성분별로 계산되므로 $\overline{A\times B}=\mathbb Z\times\{-1,1\}$, $(A\times B)^\circ=\{0\}\times\{-1,1\}$이다. 따라서 $b(A\times B)=\overline{A\times B}\setminus(A\times B)^\circ=(\mathbb Z\setminus\{0\})\times\{-1,1\}$이다.`}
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
$$f_1(x)=\lfloor x\rfloor,\qquad f_2(x)=\lfloor-x\rfloor$$로 정의하자. 집합 $\{f_1^{-1}(U)\mid U\in\mathfrak J_u\}\cup\{f_2^{-1}(U)\mid U\in\mathfrak J_u\}$을 부분기저(subbase, subbasis)로 하여 생성된 $\mathbb R$의 위상을 $\mathfrak J$라 정의하자. 위상공간 $(\mathbb R,\mathfrak J)$에서 $\sqrt2$를 포함하는 성분(연결성분, component)을 풀이 과정과 함께 쓰시오. 또한 $(\mathbb R,\mathfrak J)$에서 집합 $\left[\frac12,2\right]$의 내부(interior)와 폐포(closure)를 구하시오. [4점]`,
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
      {t:'부분기저', b:R`$f_1^{-1}(U)=\{x:\lfloor x\rfloor\in U\}$이므로 이는 $n\in U$인 구간 $[n,n+1)$들의 합집합이다. 또 $\lfloor-x\rfloor=m$인 것은 $x\in(-m-1,-m]$인 것과 동치이므로 $f_2^{-1}(U)$는 구간 $(k,k+1]$들의 합집합이다.`},
      {t:'기저', b:R`부분기저 원소들의 유한 교집합 중 가장 작은 것을 구한다. 정수 $n$에 대해서는 $[n,n+1)\cap(n-1,n]=\{n\}$이고, 정수가 아닌 $x\in(n,n+1)$에 대해서는 $[n,n+1)\cap(n,n+1]=(n,n+1)$이다. 이 조각들은 서로소이고 $\mathbb R$을 덮으며, 생성된 위상은 이 조각들의 합집합 전체이다.`,
       why:R`부분기저 문제는 "각 점을 포함하는 가장 작은 교집합"을 찾는 게 전부예요. 반열린 구간 두 종류가 겹치면 한 점 또는 열린 구간만 남아요.`},
      {t:'성분', b:R`각 조각은 열려 있고, 그 여집합은 나머지 조각들의 합집합이므로 역시 열려 있다. 따라서 각 조각은 열린·닫힌집합이다. $(1,2)$의 부분위상은 $\{\varnothing,(1,2)\}$로 비이산위상이므로 $(1,2)$는 연결이다. 연결성분은 그 점을 포함하는 최대 연결집합이고, 열린·닫힌 연결집합은 그 자체로 성분이므로 $\sqrt2$의 연결성분은 $(1,2)$이다.`},
      {t:'내부·폐포', b:R`$\left[\frac12,2\right]$에 통째로 포함되는 조각은 $\{1\},(1,2),\{2\}$이므로 내부는 $[1,2]$이다. $\left[\frac12,2\right]$와 만나는 조각은 $(0,1),\{1\},(1,2),\{2\}$이고, 폐포는 이 조각들의 합집합이므로 $(0,2]$이다.`}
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
$$\mathfrak J=\{U\subseteq X\mid f^{-1}(U)\in\mathfrak J_u\}$$로 정의할 때, 3을 원소로 갖는 $X$의 모든 열린집합(open set)의 개수를 풀이 과정과 함께 쓰시오. 또 위상공간 $(X,\mathfrak J)$에서 집합 $B=\{1,2\}$의 도집합(derived set) $B'$을 구하시오. (단, $\mathfrak J_u$는 $\mathbb R^2$ 위의 보통위상이고, $\lfloor x\rfloor$는 $x$를 넘지 않는 최대 정수이다.) [4점]`,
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
      {t:'역상', b:R`$r^2=x^2+y^2$이라 하면 $f^{-1}(0)=\{r^2<1\}$은 열린 원판이고, $f^{-1}(1)=\{1\le r^2<2\}$, $f^{-1}(2)=\{2\le r^2<3\}$, $f^{-1}(3)=\{3\le r^2<4\}$는 안쪽 경계를 포함하는 고리이다. 음수 값은 취하지 않으므로 $f^{-1}(-1)=f^{-1}(-2)=f^{-1}(-3)=\varnothing$이다.`},
      {t:'열린집합', b:R`고리 $k$ ($k\ge1$)를 포함하는 집합의 역상이 열려 있으려면 안쪽 경계원 $r^2=k$의 점의 근방이 들어가야 하므로 고리 $k-1$도 포함해야 한다. 따라서 $U\cap\{0,1,2,3\}$은 $\varnothing,\{0\},\{0,1\},\{0,1,2\},\{0,1,2,3\}$ 중 하나이고, 음수 부분은 역상이 공집합이므로 자유롭게 정할 수 있다.`,
       why:R`상위상은 "역상이 열린가"로만 판단해요. 동심 고리는 안쪽 경계를 포함해서, 바깥 고리만 가져오면 경계 위의 점에서 열린 근방이 안 들어가요.`},
      {t:'개수', b:R`3을 포함하는 열린집합은 $\{0,1,2,3\}\cup N$ ($N\subseteq\{-3,-2,-1\}$) 꼴이므로 그 개수는 $2^3=8$이다.`},
      {t:'도집합', b:R`$k\in\{0,1,2,3\}$의 최소 근방은 $U_k=\{0,\dots,k\}$이고, 음수 $j$의 최소 근방은 $\{j\}$이다. $x\in B'$인 것은 $U_x\cap(B\setminus\{x\})\ne\varnothing$인 것과 동치이다. $0$은 $U_0=\{0\}$이므로 속하지 않고, $1$은 $\{0,1\}\setminus\{1\}$이 $B$와 만나지 않으므로 속하지 않는다. $2$는 $\{0,1,2\}\ni1$이므로 속하고, $3$도 속하며, 음수는 속하지 않는다. 따라서 $B'=\{2,3\}$이다.`}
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
      {t:'근방', b:R`$x\in(0,1)$의 기본근방은 $x<2^{-k}$인 구간 $(0,2^{-k})$들이고, 그중 가장 작은 것은 $2^{-k}>x$를 만족하는 최소의 거듭제곱에 대한 구간이다. $\frac12\in(0,2^{-k})$인 것은 $k=0$인 것과 동치이다.`},
      {t:'판정', b:R`$x\in A'$인 것은 $x$의 모든 기본근방이 $x$가 아닌 $\frac12$을 포함하는 것과 동치이고, 앞에서 본 바에 의하여 이는 $x$의 기본근방이 $(0,1)$뿐인 것, 즉 $x\ge\frac12$인 것과 동치이다($x<\frac12$이면 $(0,\frac12)$이 근방이다). $x=\frac12$은 자기 자신이므로 제외되어 $\left(\frac12,1\right)$을 얻는다. 정수나 다른 구간의 점은 $\frac12$과 만나지 않는 근방을 가지므로 $A'=\left(\frac12,1\right)$이다.`,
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
$$d\big((x,y),(x',y')\big)$$ $$=\min_{k\in\{-2,0,2\}}\sqrt{(x-(x'+k))^2+(y-y')^2}$$라 하자. 집합 $\left\{(x,0)\in A\ \middle|\ d((-1,0),(x,0))\le\dfrac12\right\}$에 속하는 점의 $x$좌표 중 가장 작은 양의 실수를 풀이 과정과 함께 쓰시오.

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
      {t:'첫째 질문', b:R`$-1\le x<1$일 때 $d((-1,0),(x,0))=\min\{|1-x|,|1+x|,|3+x|\}=\min\{1-x,1+x\}$이다. $x>0$이면 $1+x>1$이므로 조건은 $1-x\le\frac12$, 즉 $x\ge\frac12$이다. 따라서 가장 작은 양의 실수는 $\frac12$이다.`,
       why:R`$k=\pm2$를 넣는 건 띠의 왼쪽 끝 $x=-1$과 오른쪽 끝 $x=1$을 붙여 원기둥으로 만든다는 뜻이에요. 그래서 $-1$에서 $\frac12$까지는 오른쪽 끝을 넘어 돌아가는 길로 $\frac12$만 가면 돼요.`},
      {t:'역함수', b:R`$f$는 $(x,y)$를 반지름 $e^y$, 편각 $\pi x\in[-\pi,\pi)$인 점으로 보내므로 전단사이다. 점 $(0,\frac1n)$은 반지름 $\frac1n$, 편각 $\frac\pi2$이므로 $f^{-1}(0,\frac1n)=(\frac12,-\ln n)$이다.`},
      {t:'거리', b:R`따라서 $d_*(p_n,p_m)=\min_k\sqrt{k^2+(\ln m-\ln n)^2}$이고 최솟값은 $k=0$일 때이므로 $d_*(p_n,p_m)=\left|\ln\frac mn\right|$이다.`},
      {t:'코시 아님', b:R`$\varepsilon_0=\frac{\ln2}2$이라 하자. 임의의 $N$에 대하여 $n=N$, $m=2N$으로 놓으면 $d_*(p_n,p_m)=\ln2>\varepsilon_0$이다. 따라서 코시수열의 정의를 만족하지 않으므로 $(p_n)$은 코시수열이 아니다.`,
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
      {t:'A', b:R`$\|(2,0)\|=2$이므로 경우를 나눈다. (i) $\|P\|\ne2$이면 $d=\|P\|+2<4$이므로 $\|P\|<2$이다. (ii) $\|P\|=2$이면 $d=\|P-(2,0)\|<4$이고, 반지름 2인 원 위에서 거리가 4(지름)가 되는 점은 대척점 $(-2,0)$뿐이므로 이 점만 제외된다. 따라서 $A=\{\|P\|\le2\}\setminus\{(-2,0)\}$이다.`,
       why:R`같은 원 위에 있으면 보통거리, 다른 원이면 "원점을 거쳐 가는" 거리예요. 그래서 원판 안쪽은 원점 경유, 경계 원은 직접 거리로 따로 계산해야 해요.`},
      {t:'B', b:R`(i) $\|P\|\ne2$이면 $d=\|P\|+2\ge2>1$이므로 $B$에 속하는 점이 없다. (ii) $\|P\|=2$이면 $\|P-(2,0)\|<1$이어야 하고, 이는 편각 $\theta$에 대하여 $|\theta|<2\arcsin\frac14$인 것과 동치이다. 따라서 $B$는 끝점을 제외한 원 위의 열린 호이다.`}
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
      {t:'거리', b:R`두 점이 서로 다르므로 $e=d(O,(1,3))+d(O,(-1,\frac12))=4+\frac32=\frac{11}2$이다.`},
      {t:'공', b:R`$(x,y)\ne(1,3)$이면 열린공의 조건은 $(|x|+|y|)+4<9$, 즉 $|x|+|y|<5$이다. 중심 $(1,3)$은 $|1|+|3|=4<5$이므로 이미 이 집합에 포함된다. 따라서 열린공은 $\{|x|+|y|<5\}$이다.`,
       why:R`"철도 거리(British rail)"처럼 항상 원점역을 거쳐야 하는 거리예요. 그래서 공은 중심이 어디든 **원점 중심** 마름모가 돼요(반지름이 $d(O,\text{중심})$보다 클 때).`},
      {t:'세기', b:R`이 안의 정수점은 $|x|+|y|\le4$인 점이다. $|x|+|y|=k$인 정수점은 $k=0$일 때 1개, $k\ge1$일 때 $4k$개이므로 개수는 $1+4(1+2+3+4)=41$이다.`}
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
      {t:'열린공', b:R`정의에 의하여 $q\ne p$이면 $d(p,q)=\max\{\|p\|,\|q\|\}\ge\|p\|$이다. 따라서 $r\le\|p\|$이면 $B(p,r)=\{p\}$이고, $r>\|p\|$이면 $B(p,r)=\{q\mid\|q\|<r\}$이다.`,
       why:R`$p$에서 다른 점으로 가려면 거리가 최소 $\|p\|$예요. 그래서 원점이 아닌 점은 혼자 떨어진 섬(고립점)이고, 원점만 "보통" 근방을 가져요.`},
      {t:'폐포', b:R`$p\notin A$, $p\ne O$이면 $\|p\|>0$이므로 $\{p\}=B(p,\|p\|)$는 열린집합이고 $A$와 만나지 않으므로 $p\notin\overline A$이다. $p=O$이면 $r<2$인 임의의 $r$에 대하여 $B(O,r)\ni(\frac r2,0)\in A$이므로 $O\in\overline A$이다. 따라서 $\overline A=A\cup\{(0,0)\}$이다.`},
      {t:'컴팩트', b:R`$B=\{(\frac1n,0)\mid n\in\mathbb N\}\cup\{O\}$의 임의의 열린덮개를 생각하자. $O$를 덮는 열린집합 $U_0$은 어떤 $B(O,r)$을 포함하므로 $\frac1n<r$인 모든 점 $(\frac1n,0)$을 덮는다. 남은 점은 유한개이므로 하나씩 덮는 집합을 골라 더하면 유한부분덮개를 얻는다. 따라서 $B$는 컴팩트이다.`,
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
$$A=\{(a,b,c,d)\in\mathbb{R}^4\mid$$ $$a^2+b^2=1,\ c^2+d^2=1,\ ac+bd=0\}$$이 컴팩트(긴밀, 옹골, compact) 집합임을 보이시오. 또한, 집합 $A$에서 정의된 함수 $f(a,b,c,d)=ad-bc$의 치역을 구하고, 이를 이용하여 집합 $A$가 연결집합(connected set)인지 판별하고 그 이유를 쓰시오. [4점]`,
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
      {t:'닫힘', b:R`$g_1=a^2+b^2$, $g_2=c^2+d^2$, $g_3=ac+bd$는 다항함수이므로 연속이다. $A=g_1^{-1}(\{1\})\cap g_2^{-1}(\{1\})\cap g_3^{-1}(\{0\})$이고, 연속함수에 의한 닫힌집합의 역상은 닫힌집합이며 닫힌집합의 교집합도 닫힌집합이므로 $A$는 닫힌집합이다.`},
      {t:'유계·컴팩트', b:R`$A$의 점은 $\|(a,b,c,d)\|^2=2$를 만족하므로 $A$는 유계이다. 따라서 하이네–보렐 정리에 의하여 $A$는 컴팩트이다.`},
      {t:'치역', b:R`항등식 $(ad-bc)^2+(ac+bd)^2=(a^2+b^2)(c^2+d^2)$에 $A$의 조건을 대입하면 $(ad-bc)^2=1$이므로 $f(A)\subseteq\{-1,1\}$이다. 또 $f(1,0,0,1)=1$, $f(1,0,0,-1)=-1$이므로 $f(A)=\{-1,1\}$이다.`,
       why:R`$(a,b)$, $(c,d)$는 단위벡터이고 $ac+bd=0$은 수직이라는 뜻이에요. $ad-bc$는 두 벡터가 만드는 행렬식(넓이에 방향 부호)이라 $\pm1$뿐이고, 결국 $A$는 "회전"과 "반사" 두 덩어리로 갈라져요.`},
      {t:'연결성', b:R`$f$는 연속이고 연결집합의 연속상은 연결이다. 그런데 $\{-1,1\}$은 연결이 아니므로 $A$는 연결집합이 아니다. 실제로 $A=f^{-1}(\{1\})\sqcup f^{-1}(\{-1\})$은 공집합이 아닌 서로소인 두 열린집합으로의 분리이다.`}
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
$$\Omega=\{(a,b)\mid a,b\in\mathbb{R},\ a<b\}$$ $$\cup\ \{(a,b)-K\mid a,b\in\mathbb{R},\ a<b\}$$라 하고, $\Omega$를 기저로 하는 $\mathbb{R}$ 위의 위상을 $\mathfrak{J}$라 하자. 위상 공간 $(\mathbb{R},\mathfrak{J})$에서 $K$의 도집합(derived set, set of accumulation points) $K'$을 풀이 과정과 함께 쓰시오.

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
      {t:R`도집합 $K'$`, b:R`$\mathfrak J$는 보통위상을 포함하므로 보통위상에서 $K$의 집적점이 아닌 점은 여기서도 집적점이 아니고, 따라서 $K'\subseteq\{0\}$이다. 그런데 $0\notin K$이므로 $0\in(-1,1)-K$이고, 이 집합은 열린집합이며 $K$와 만나지 않는다. 따라서 $0\notin K'$이고 $K'=\varnothing$이다.`,
       why:R`보통위상에서 $K$가 $0$으로 모이는 걸 막으려고 "$-K$" 근방을 만든 위상이에요. 그래서 $0$ 주변에서 $K$를 통째로 빼낸 근방이 존재해요.`},
      {t:'덮개', b:R`$U_0=(-1,2)-K$, $V_1=(\frac12,2)$, $V_n=(\frac1{n+1},\frac1{n-1})$ ($n\ge2$)이라 하자. $U_0$은 $[0,1]\setminus K$를 덮고 $V_n$은 $\frac1n$을 덮으므로 $\{U_0\}\cup\{V_n\}$은 $[0,1]$의 열린덮개이다.`},
      {t:'유한부분덮개 없음', b:R`$U_0$은 $K$의 점을 하나도 덮지 못하고, 각 $V_n$은 $K$의 점을 정확히 하나만 덮는다. $K$는 무한집합이므로 유한개의 집합으로는 $K$를 덮을 수 없고, 이 덮개는 유한부분덮개를 갖지 않는다. 따라서 $[0,1]$은 이 위상에서 컴팩트가 아니다.`,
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
      {t:'구조', b:R`$3\notin A$이므로 $A\cap B=\varnothing$이다. 기저가 $\mathfrak J_A\cup\mathfrak J_B$이므로 $A$와 $B$는 모두 $X$에서 열린집합이고, 서로의 여집합이므로 닫힌집합이기도 하다. $\mathfrak J_A$는 $A$ 위의 여유한위상이고, $B$는 유한집합이므로 여유한위상이 곧 이산위상이다.`,
       why:R`두 조각이 서로 영향을 주지 않으니 폐포·내부를 조각별로 따로 구해 합치면 돼요.`},
      {t:'폐포·내부', b:R`$C_A=\{3-\frac1n\}$은 무한집합이므로 여유한위상에서 이를 포함하는 닫힌집합은 $A$뿐이고 $\overline{C_A}=A$이다. 또 $A\setminus C_A$가 무한집합이므로 $C_A$에 포함되는 공집합이 아닌 열린집합은 없고, 내부는 $\varnothing$이다. $\{3\}$은 이산위상에서 폐포와 내부가 모두 $\{3\}$이다. $A$와 $B$가 열린·닫힌집합이므로 계산을 합치면 $\overline C=A\cup\{3\}$, $C^\circ=\{3\}$이다.`},
      {t:'경계', b:R`따라서 $b(C)=\overline C\setminus C^\circ=[0,1]\cup[2,3)$이다.`},
      {t:'컴팩트', b:R`열린덮개 $\mathcal U$가 주어졌다고 하자. $A$의 한 점을 덮는 $U_1\in\mathcal U$를 고르면 여유한위상의 성질에 의하여 $A\setminus U_1$은 유한집합이므로, 그 점들을 하나씩 덮는 원소를 고른다. $B$의 세 점도 하나씩 덮는 원소를 고르면 유한부분덮개를 얻는다. 따라서 $X$는 컴팩트이다.`}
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
$$\wp(\mathbb{N})\ \cup\ \{\{-2,-3\}\}$$ $$\cup\ \{(\mathbb{N}\cup\{-1\})-F\mid F\text{는 }\mathbb{N}\text{의 유한부분집합}\}$$을 기저(base)로 하는 위상을 $\mathfrak{J}$라 하자.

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
      {t:'근방', b:R`$\{n\}\in\wp(\mathbb N)$이므로 자연수는 모두 고립점이다. $-1$을 포함하는 기저 원소는 $(\mathbb N\cup\{-1\})-F$ 꼴뿐이고, $-2$나 $-3$을 포함하는 기저 원소는 $\{-2,-3\}$뿐이다.`,
       why:R`$-1$은 자연수의 "무한대 점"(한 점 컴팩트화)처럼 만든 점이에요. 그래서 $-1$이 있어야 자연수 무한개를 한 번에 거둬들일 수 있어요.`},
      {t:R`$-1\in A$ → 컴팩트`, b:R`$-1\in A$인 경우를 보자. 열린덮개에서 $-1$을 덮는 $U_0$은 어떤 $(\mathbb N\cup\{-1\})-F$를 포함한다. 남은 점은 $F$와 $A\cap\{-2,-3\}$으로 유한개이므로 하나씩 덮는 원소를 더하면 유한부분덮개를 얻는다. 따라서 $A$는 컴팩트이다.`},
      {t:R`$-1\notin A$ → 비컴팩트`, b:R`$-1\notin A$인 경우, $\{\{n\}\mid n\in\mathbb N\}\cup\{\{-2,-3\}\cap A\}$는 $A$의 열린덮개이다. 각 $\{n\}$은 자연수를 하나만 덮으므로 유한개의 원소로는 $\mathbb N$을 덮을 수 없고, 유한부분덮개가 없다. 따라서 $A$는 컴팩트가 아니다.`},
      {t:'답', b:R`① 앞의 결과에 의하여 $A=\mathbb N\cup S$에서 $-1\in S$이어야 한다. 조건에서 $S\ne\{-1\}$이고, $A\subsetneq X$이므로 $S\ne\{-1,-2,-3\}$이다. 따라서 $S=\{-1,-2\}$ 또는 $\{-1,-3\}$이고 그 개수는 2이다. ② $-1\notin B$, $\mathbb N\subsetneq B\subsetneq X$인 예로 $B=\mathbb N\cup\{-2\}$를 들 수 있다.`}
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
      {t:'위상', b:R`기저 원소들의 합집합을 모두 구하면 $\mathfrak J_{\mathcal B}=\{\varnothing,\{a\},\{c\},\{a,b\},\{a,c\},X\}$이고, 이들의 여집합인 닫힌집합은 $X,\{b,c\},\{a,b\},\{c\},\{b\},\varnothing$이다.`},
      {t:'극한', b:R`점렬이 $x$로 수렴하는 것은 $x$를 포함하는 모든 열린집합이 유한개를 제외한 모든 항을 포함하는 것과 동치이다. $a$의 근방 $\{a\}$는 짝수항을 포함하지 않으므로 $a$는 극한이 아니고, 같은 이유로 $c$도 아니다. $b$를 포함하는 열린집합은 $\{a,b\}$와 $X$뿐이고 둘 다 모든 항을 포함하므로 $\lim x_n=b$이다.`,
       why:R`$b$는 혼자 있는 근방이 없어서 항상 $a$와 붙어 다녀요. 그래서 $a$로 가는 점렬도 $b$로 간다고 볼 수 있고, 이렇게 "근방이 큰 점"이 극한이 돼요.`},
      {t:'정규', b:R`공집합이 아닌 닫힌집합 중 $\{c\}$를 제외한 것은 모두 $b$를 포함하므로, 서로소인 공집합 아닌 닫힌집합의 쌍은 $F_2=\{c\}$와 $F_1\in\{\{b\},\{a,b\}\}$뿐이다. 이때 $G_1=\{a,b\}$, $G_2=\{c\}$로 놓으면 두 집합은 열려 있고 서로소이며 $F_i\subseteq G_i$이다. 따라서 이 공간은 정규공간의 분리 조건을 만족한다.`}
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
$$(x,y)\sim(x',y')\iff(x,y)=(tx',ty')$$인 실수 $t\ne0$가 존재한다.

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
      {t:'동치류', b:R`$(x,y)\sim(0,0)$이면 $(x,y)=t(0,0)=(0,0)$이므로 $[0,0]=\{(0,0)\}$이다. $p\ne O$이면 $[p]=\{tp\mid t\ne0\}$로 원점을 지나는 직선에서 원점을 뺀 집합이다.`},
      {t:'유일성', b:R`$U$를 $[0,0]$을 포함하는 열린집합이라 하자. 상위상의 정의에 의하여 $\pi^{-1}(U)$는 $O$를 포함하는 열린집합이므로 어떤 $\varepsilon>0$에 대하여 $B(O,\varepsilon)\subseteq\pi^{-1}(U)$이다. 임의의 $p\ne O$에 대하여 $t=\frac{\varepsilon}{2\|p\|}$로 놓으면 $tp\in B(O,\varepsilon)$이고, $\pi^{-1}(U)$는 포화집합이므로 $p\in\pi^{-1}(U)$이다. 따라서 $\pi^{-1}(U)=\mathbb R^2$이고 $U=Y$이다.`,
       why:R`원점 근처의 작은 원판은 원점을 지나는 **모든** 직선과 만나요. 열린집합의 역상은 동치류를 통째로 품어야 하니, 결국 모든 직선을 다 품게 돼요.`},
      {t:'$T_1$ 아님', b:R`$[0,0]\ne[1,0]$인데 $[0,0]$을 포함하는 열린집합은 $Y$뿐이고 $[1,0]\in Y$이므로 $[1,0]$을 제외하는 $[0,0]$의 근방이 없다. 따라서 $Y$는 $T_1$ 공간이 아니다. (또는 $\pi^{-1}(\{[1,0]\})$이 원점을 뺀 $x$축으로 닫힌집합이 아니므로 $\{[1,0]\}$이 닫혀 있지 않다고 보아도 된다.)`}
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
      {t:'조건', b:R`이산위상에서 $\{f(n)\}$은 열린집합이므로, $f$가 $n$에서 연속인 것은 $n\in U\subseteq f^{-1}(f(n))$인 $U\in\mathfrak J$가 존재하는 것과 동치이다.`,
       why:R`공역이 이산이면 "가까운 점은 같은 값"이어야 연속이에요. 그런데 여유한위상의 근방은 엄청 커서(유한개만 빼고 전부), 값이 같은 점이 유한개뿐이면 근방이 들어갈 수 없어요.`},
      {t:'판정', b:R`$1\le n\le9$이면 $f^{-1}(f(n))$은 유한집합이고, 여유한위상에서 공집합이 아닌 열린집합은 무한집합이므로 이를 포함할 수 없다. 따라서 $f$는 이 점들에서 불연속이다. $n\ge10$이면 $f^{-1}(3)=\mathbb N\setminus\{1,\dots,9\}$가 열린집합이므로 연속이다. 따라서 $|A|=9$이다.`}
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
$$A=[0,2]\cup[3,5)$$에 $\mathbb R$의 보통위상(usual topology)의 부분공간 위상(상대위상, subspace topology, relative topology)이 주어져 있다. 집합 $B$는 $\mathbb R$의 부분집합이고
$$f(x)=\begin{cases}x, & 0\le x<1\\ x+2, & 1\le x\le2\\ |x-4|+6, & 3\le x<5\end{cases}$$로 정의된 함수 $f:A\to B$가 전사(onto, surjective) 함수이다. 함수 $f$에 의한 $B$의 상위상(quotient topology)을 $\mathfrak J$라 할 때, 위상공간 $(B,\mathfrak J)$의 연결성분(connected component)의 개수를 풀이 과정과 함께 쓰시오. 또한 $(B,\mathfrak J)$가 컴팩트(compact) 공간인지 판정하고 그 이유를 쓰시오. [4점]`,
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
      {t:'$B$ 구하기', b:R`각 조각의 상을 구하면 $[0,1)$은 $[0,1)$로, $[1,2]$는 $[3,4]$로 간다. $[3,4]$에서 $f(x)=10-x$는 감소하므로 상은 $[6,7]$이고, $[4,5)$에서 $f(x)=x+2$의 상은 $[6,7)$이다. 따라서 $B=[0,1)\cup[3,4]\cup[6,7]$이다.`},
      {t:'clopen 분할', b:R`$B_1=[0,1)\cup[3,4]$, $B_2=[6,7]$이라 하자. $f^{-1}(B_1)=[0,2]$, $f^{-1}(B_2)=[3,5)$이고, 두 집합은 $A$의 두 덩어리이므로 각각 $A$에서 열린·닫힌집합이다. 상위상의 정의에 의하여 $B_1$, $B_2$는 모두 열린집합이고, 서로의 여집합이므로 닫힌집합이기도 하다.`,
       why:R`상위상에서는 "역상이 열려 있나?"만 보면 돼요. $A$가 이미 두 덩어리로 끊겨 있으니, 그 경계를 따라 $B$도 끊겨요.`},
      {t:'각 조각 연결', b:R`$f:A\to B$는 상사상이므로 연속이다. $[0,2]$와 $[3,5)$는 연결이므로 연결집합의 연속상인 $B_1$, $B_2$도 연결이다. 또 $B_1$, $B_2$는 열린·닫힌집합이므로 각각이 연결성분이 되고, 연결성분은 $B_1$, $B_2$의 두 개이다.`,
       why:R`$\mathbb R$에서 보면 $[0,1)$과 $[3,4]$는 떨어져 있지만, 상위상에서 $3$의 근방은 역상이 $1$의 근방이어야 해서 $1$ 바로 왼쪽 점들 $[1-\varepsilon,1)$을 끌고 와요. 그래서 $[0,1)$ 끝과 $3$이 붙어 하나가 돼요.`},
      {t:'컴팩트', b:R`$B_1=f([0,2])$는 컴팩트 집합 $[0,2]$의 연속상이므로 컴팩트이다. $B_2$에 대하여, $U\subseteq[6,7]$이 열린 것은 $f^{-1}(U)$가 $[3,5)$에서 열린 것과 동치이고, $f|_{[3,4]}:[3,4]\to[6,7]$가 위상동형이므로 이는 $U$가 보통위상에서 열린 것과 동치이다. 따라서 $B_2$는 보통위상의 $[6,7]$과 같아 컴팩트이고, 컴팩트 집합의 유한 합집합인 $B=B_1\cup B_2$도 컴팩트이다.`,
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
      {t:'연결', b:R`$\mathfrak J_1=\{\varnothing,\{a\},\{a,b\},X\}$라 하면 합집합과 교집합에 대하여 닫혀 있으므로 위상이다. 열린집합들의 여집합 $\{b,c\}$, $\{c\}$는 열린집합이 아니므로 열린·닫힌집합은 $\varnothing$, $X$뿐이고, 따라서 $(X,\mathfrak J_1)$은 연결공간이다.`,
       why:R`$U$, $V$가 포함관계(사슬)면 합·교가 자동으로 닫히고, 여집합은 위상에 들어갈 자리가 없어요.`},
      {t:'비연결', b:R`$\mathfrak J_2=\{\varnothing,\{a\},\{b,c\},X\}$라 하면 $\{a\}\cup\{b,c\}=X$, $\{a\}\cap\{b,c\}=\varnothing$이므로 위상이다. $\{a\}$는 열린·닫힌집합이므로 $(X,\mathfrak J_2)$는 비연결공간이다.`}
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
      {t:'빈 섬유', b:R`$m+n=k\le6$이면 $m\le5$, $n\le5$이므로 그 점은 $X$에 속하지 않는다. $k\ge7$이면 $(1,k-1)$은 $n\ge6$이므로 $X$에 속한다. 또 각 섬유 $f^{-1}(k)$는 유한집합이다.`,
       why:R`역상이 공집합인 점은 "아무 제약이 없는" 점이라 혼자 열린집합이 돼요. 그래서 $1\sim6$이 모두 고립점(성분)으로 떨어져 나가요.`},
      {t:'열린집합', b:R`$f^{-1}(U)=\varnothing$인 것은 $U\subseteq\{1,\dots,6\}$인 것과 동치이다. 각 섬유가 공집합이 아닌 유한집합이므로, $f^{-1}(U)$가 여유한인 것은 $\{7,8,\dots\}\setminus U$가 유한인 것과 동치이다.`},
      {t:'성분', b:R`$k\le6$이면 $\{k\}$는 역상이 공집합이므로 열려 있고, 여집합의 역상은 $X$이므로 여집합도 열려 있다. 따라서 $\{k\}$는 열린·닫힌집합이고 이런 성분이 6개이다. $N_1=\{7,8,\dots\}$의 부분공간 위상은 무한집합 위의 여유한위상이므로 연결이고, $N_1$도 열린·닫힌집합이므로 하나의 성분이다. 따라서 연결성분의 개수는 $7$이다.`}
    ]}
  ],
  answer:R`$7$`,
  check:[R`$k=6$: $(1,5),\dots,(5,1)$ 모두 $m\le11$, $n\le5$ → 빈 섬유 ✓.`, R`$k=7$: $(1,6)\in X$ ✓.`],
  traps:[R`경계를 $m\ge12$ 쪽으로 착각해 $k\le12$ 근처로 세는 실수. "또는"이라 $n\ge6$ 하나만 맞아도 $X$ 안이에요.`]
},
// ═══════════════════════════════════════
// 상대위상
// ═══════════════════════════════════════
'2026b2': {
  kind:'기입형',
  title:R`$\mathfrak J=\{\varnothing,(-1,1),(-1,3),(-1,5),\mathbb R\}$의 $\mathbb Z$ 상대위상과 $\{0,1,2,3\}$의 내부`,
  idea: R`교집합: $\{0\}$, $\{0,1,2\}$, $\{0,1,2,3,4\}$, $\mathbb Z$. $A=\{0,1,2,3\}$ 안에 들어가는 최대 열린집합 $\{0,1,2\}$.`,
  flow:[
    {k:'thm',  t:'상대위상 = {G ∩ ℤ}', d:''},
    {k:'calc', t:'(−1,1)∩ℤ = {0}, (−1,3)∩ℤ = {0,1,2}, (−1,5)∩ℤ = {0,…,4}', d:''},
    {k:'calc', t:'A = {0,1,2,3}에 포함: ∅, {0}, {0,1,2}', d:'{0,…,4}는 4 때문에 ✗'},
    {k:'goal', t:'A° = {0,1,2}', d:''}
  ],
  concepts:[C.subtop],
  methods:[
    {name:'교집합 나열', steps:[
      {t:'상대위상', b:R`상대위상의 열린집합은 $\mathfrak J$의 원소와 $\mathbb Z$의 교집합이므로 $\mathfrak J_{\mathbb Z}=\{\varnothing,\{0\},\{0,1,2\},\{0,1,2,3,4\},\mathbb Z\}$이다.`,
       why:R`열린구간의 왼쪽 끝이 모두 $-1$로 같아서 정수와 겹치면 항상 $0$부터 시작하는 사슬이 돼요.`},
      {t:'내부', b:R`내부는 $A$에 포함되는 열린집합 중 가장 큰 것이므로 $A^\circ=\{0,1,2\}$이다. $3$을 포함하는 열린집합은 $\{0,\dots,4\}$와 $\mathbb Z$뿐이고 둘 다 $A$에 포함되지 않으므로 $3$은 내점이 아니다.`}
    ]}
  ],
  answer:R`$\mathfrak J_{\mathbb Z}=\{\varnothing,\{0\},\{0,1,2\},\{0,1,2,3,4\},\mathbb Z\}$, $A^\circ=\{0,1,2\}$`,
  check:[R`$(-1,1)$은 열린구간이라 $-1$, $1$ 제외 → $\{0\}$.`],
  traps:[R`$(-1,3)\cap\mathbb Z$에 $-1$이나 $3$을 넣는 실수.`]
},

// ═══════════════════════════════════════
// 2012·2013 (구 객관식)
// ═══════════════════════════════════════
'2012a30': {
  isNew:true, year:2012, type:'1차', cat:'basic', pts:1.5, kind:'객관식',
  title:R`[1차 30번] $A\sim B\iff A\cap B\ne\varnothing$ 관계의 반사·대칭·추이`,
  problem:R`(2012학년도 1차 30번) 실수 전체의 집합 $\mathbb R$의 멱집합(power set) $P(\mathbb R)$에 대하여 $X=P(\mathbb R)-\{\varnothing\}$이라 하자. 집합 $X$에서의 관계(relation) $\sim$을
$$A\sim B\iff A\cap B\ne\varnothing\quad(A,B\in X)$$로 정의할 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은? [1.5점]
<보기>
ㄱ. 관계 $\sim$은 반사적(reflexive)이다.
ㄴ. 관계 $\sim$은 대칭적(symmetric)이다.
ㄷ. 관계 $\sim$은 추이적(transitive)이다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`$A\ne\varnothing$이라 $A\cap A=A\ne\varnothing$ (반사 ✓). $\cap$은 교환 (대칭 ✓). $\{1\}\sim\{1,2\}\sim\{2\}$인데 $\{1\}\cap\{2\}=\varnothing$ (추이 ✗). 답 ④.`,
  flow:[
    {k:'calc', t:'ㄱ: A ∩ A = A ≠ ∅ (공집합 제외했으므로)', d:'✓'},
    {k:'calc', t:'ㄴ: A ∩ B = B ∩ A', d:'✓'},
    {k:'calc', t:'ㄷ: {1} ∼ {1,2} ∼ {2}, {1} ≁ {2}', d:'✗'},
    {k:'goal', t:'④ ㄱ, ㄴ', d:''}
  ],
  concepts:[C.relcount],
  methods:[
    {name:'정의 대입 + 반례', steps:[
      {t:'반사·대칭', b:R`$X$에서 공집합을 제외하였으므로 모든 $A\in X$에 대하여 $A\cap A=A\ne\varnothing$이고, 관계는 반사적이다. 교집합은 교환법칙을 만족하므로 관계는 대칭적이다.`,
       why:R`$\varnothing$을 뺀 이유가 바로 반사성을 살리기 위해서예요.`},
      {t:'추이', b:R`$A=\{1\}$, $B=\{1,2\}$, $C=\{2\}$라 하면 $A\sim B$, $B\sim C$이지만 $A\cap C=\varnothing$이므로 $A\not\sim C$이다. 따라서 추이적이 아니다.`}
    ]}
  ],
  answer:R`④ ㄱ, ㄴ`,
  check:[R`추이 반례는 "가운데 집합이 양쪽과 각각 한 점씩 겹치게".`],
  traps:[R`$\varnothing$이 빠진 걸 놓쳐 반사성을 부정하는 실수.`]
},

'2012a31': {
  isNew:true, year:2012, type:'1차', cat:'basic', pts:2, kind:'객관식',
  title:R`[1차 31번] 내부·폐포 항등식 참·거짓`,
  problem:R`(2012학년도 1차 31번) 위상공간 $X$에서 부분집합 $A$의 내부(interior)와 폐포(closure)를 각각 $\mathrm{int}(A)$, $\overline A$로 나타낼 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $\mathrm{int}(X-A)=X-\overline A$
ㄴ. $\overline{\mathrm{int}(\overline A)}=\overline A$
ㄷ. $X-\overline{A\cap B}=(X-\overline A)\cup(X-\overline B)$
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄷ`,
  idea: R`ㄱ 참(여집합 쌍대). ㄴ 거짓: $A=\{0\}\subseteq\mathbb R$ → $\overline A=\{0\}$, 내부 $\varnothing$, 폐포 $\varnothing$. ㄷ: 우변 $=X-(\overline A\cap\overline B)$, 그런데 $\overline{A\cap B}\ne\overline A\cap\overline B$ ($A=(0,1)$, $B=(1,2)$) → 거짓. 답 ①.`,
  flow:[
    {k:'thm',  t:'ㄱ: (X − A)° = X − Ā (여집합 쌍대)', d:'✓'},
    {k:'calc', t:'ㄴ: A = {0}: cl(int(Ā)) = ∅ ≠ {0}', d:'✗'},
    {k:'calc', t:'ㄷ: 우변 = X − (Ā ∩ B̄); A = (0,1), B = (1,2): cl(A∩B) = ∅, Ā∩B̄ = {1}', d:'✗'},
    {k:'goal', t:'① ㄱ', d:''}
  ],
  concepts:[C.intcl],
  methods:[
    {name:'증명 + 반례', steps:[
      {t:'ㄱ', b:R`ㄱ: $x\in(X-A)^\circ$인 것은 $x$의 어떤 근방 $U$가 $X-A$에 포함되는 것, 즉 $U\cap A=\varnothing$인 것과 동치이고, 이는 $x\notin\overline A$인 것과 동치이다. 따라서 ㄱ은 참이다.`},
      {t:'ㄴ', b:R`ㄴ: $\mathbb R$에서 $A=\{0\}$이라 하면 $\overline A=\{0\}$, $\mathrm{int}(\overline A)=\varnothing$이고 $\overline\varnothing=\varnothing\ne\{0\}$이므로 ㄴ은 거짓이다.`,
       why:R`"속이 빈" 닫힌집합(한 점, 선분)은 내부가 없어서 폐포를 다시 해도 복원이 안 돼요.`},
      {t:'ㄷ', b:R`ㄷ: 드모르간 법칙에 의하여 우변은 $X-(\overline A\cap\overline B)$이다. $A=(0,1)$, $B=(1,2)$라 하면 $\overline{A\cap B}=\varnothing$이고 $\overline A\cap\overline B=\{1\}$이므로 좌변은 $\mathbb R$, 우변은 $\mathbb R-\{1\}$이다. 따라서 ㄷ은 거짓이다.`}
    ]}
  ],
  answer:R`① ㄱ`,
  check:[R`ㄷ을 $\overline{A\cup B}$ 공식과 혼동하지 않기 (합집합은 등호).`],
  traps:[R`$\overline{A\cap B}=\overline A\cap\overline B$를 참으로 외우는 실수.`]
},

'2012a32': {
  isNew:true, year:2012, type:'1차', cat:'basic', pts:2.5, kind:'객관식',
  title:R`[1차 32번] $f(x)=x$ ($\mathbb Q$), $0$ (무리수)의 역상 위상 $\mathfrak J_0$: 옳지 않은 것`,
  problem:R`(2012학년도 1차 32번) 실수 전체의 집합 $\mathbb R$에서 함수 $f:\mathbb R\to\mathbb R$를
$$f(x)=\begin{cases}x, & x\in\mathbb Q\\ 0, & x\in\mathbb R-\mathbb Q\end{cases}$$로 정의하자. $\mathbb R$ 위의 보통위상(usual topology) $\mathfrak J$에 대하여 $\{f^{-1}(G)\mid G\in\mathfrak J\}$로 정의된 $\mathbb R$ 위의 위상을 $\mathfrak J_0$이라 하자. 위상공간 $(\mathbb R,\mathfrak J_0)$에 대하여 옳지 않은 것은? (단, $\mathbb Q$는 유리수 전체의 집합이다.) [2.5점]
① $(\mathbb R,\mathfrak J_0)$에서 $\sqrt2$는 $\mathbb R-\mathbb Q$의 내점(interior point)이다.
② $(\mathbb R,\mathfrak J_0)$에서 $\mathbb Q$의 경계(boundary)는 $(\mathbb R-\mathbb Q)\cup\{0\}$이다.
③ 구간 $(-1,1)$에 대하여 $(-1,1)\cup(\mathbb R-\mathbb Q)$는 $(\mathbb R,\mathfrak J_0)$에서 열린집합(open set)이다.
④ 구간 $[-1,1]$에 대하여 $[-1,1]\cup(\mathbb R-\mathbb Q)$는 $(\mathbb R,\mathfrak J_0)$에서 닫힌집합(closed set)이다.
⑤ $(\mathbb R,\mathfrak J_0)$에서 $0$은 $\mathbb R-\mathbb Q$의 집적점(극한점, accumulation point, cluster point, limit point)이다.`,
  idea: R`$0\in G$이면 $f^{-1}(G)=(G\cap\mathbb Q)\cup(\mathbb R-\mathbb Q)$, 아니면 $G\cap\mathbb Q$. 무리수를 품는 열린집합은 반드시 $0$도 품음 → $\sqrt2$는 $\mathbb R-\mathbb Q$의 내점 아님. ①이 거짓, 나머지는 참. 답 ①.`,
  flow:[
    {k:'calc', t:'0 ∈ G: f⁻¹(G) = (G∩ℚ) ∪ (ℝ−ℚ); 0 ∉ G: f⁻¹(G) = G∩ℚ', d:'열린집합 꼴'},
    {k:'calc', t:'무리수를 품는 열린집합 ∋ 0 (유리수) → ① 거짓', d:''},
    {k:'calc', t:'② int ℚ = ℚ − {0}, cl ℚ = ℝ → 경계 (ℝ−ℚ)∪{0} ✓', d:''},
    {k:'calc', t:'③ = f⁻¹((−1,1)) ✓, ④ 여집합 = f⁻¹(ℝ−[−1,1]) ✓, ⑤ 0의 근방 ⊇ ℝ−ℚ ✓', d:''},
    {k:'goal', t:'①', d:''}
  ],
  concepts:[C.quotop],
  methods:[
    {name:'열린집합의 꼴 파악', steps:[
      {t:'열린집합', b:R`$x\in\mathbb R-\mathbb Q$이면 $f(x)=0$이다. 따라서 $f^{-1}(G)$는 $0\in G$이면 무리수 전체와 $0$을 포함하고, $0\notin G$이면 유리수만으로 이루어진다.`,
       why:R`무리수가 모두 $0$으로 보내지니 위상에서 "무리수 전체 + 0"이 한 덩어리처럼 움직여요.`},
      {t:'①', b:R`①: $\sqrt2$를 포함하는 열린집합은 $0\in G$인 $f^{-1}(G)$이므로 $0$도 포함하고, 따라서 $\mathbb R-\mathbb Q$에 포함될 수 없다. 즉 $\sqrt2$는 $\mathbb R-\mathbb Q$의 내점이 아니므로 ①은 거짓이다.`},
      {t:'②~⑤', b:R`②: $q\ne0$인 유리수는 $0$을 포함하지 않는 $q$ 근처의 $G$를 잡으면 $\mathbb Q$의 내점이고, $0$과 무리수는 내점이 아니다. 공집합이 아닌 모든 열린집합이 $\mathbb Q$와 만나므로 $\overline{\mathbb Q}=\mathbb R$이고, 경계는 $(\mathbb R-\mathbb Q)\cup\{0\}$이다. ③은 $f^{-1}((-1,1))$로 표현되므로 열려 있다. ④는 여집합 $\mathbb Q-[-1,1]=f^{-1}(\mathbb R-[-1,1])$이 열려 있으므로 닫혀 있다. ⑤는 $0$의 모든 근방이 무리수 전체를 포함한다는 사실에서 나온다.`}
    ]}
  ],
  answer:R`①`,
  check:[R`"옳지 않은 것" 고르기임을 확인.`],
  traps:[R`보통위상 습관으로 ⑤를 거짓이라 판단하는 실수.`]
},

'2012a33': {
  isNew:true, year:2012, type:'1차', cat:'cpt', pts:2, kind:'객관식',
  title:R`[1차 33번] $x$축 $A$ + 점 $q$의 한점 컴팩트화: 콤팩트·정규·분리가능`,
  problem:R`(2012학년도 1차 33번) $\mathbb R^2$ 위의 점 $q=(0,1)$과 집합 $A=\{(x,y)\in\mathbb R^2\mid y=0\}$에 대하여 $X=A\cup\{q\}$라 하자. $X$ 위의 위상 $\mathfrak J$를
$$\mathfrak J=P(A)\cup\{U\subseteq X\mid q\in U,\ A-U\text{가 유한집합}\}$$으로 정의할 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $P(A)=\{U\mid U\subseteq A\}$이다.)
<보기>
ㄱ. $(X,\mathfrak J)$는 콤팩트공간(compact space)이다.
ㄴ. $(X,\mathfrak J)$는 정규공간(normal space)이다.
ㄷ. $(X,\mathfrak J)$는 분리가능공간(가분공간, separable space)이다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`$A$의 점은 모두 고립점, $q$의 근방은 $A$의 유한개만 빼고 전부(한점 컴팩트화). ㄱ $q$ 덮으면 유한개 남음 ✓. ㄴ $T_2$ + 컴팩트 → 정규 ✓. ㄷ 고립점이 비가산이라 가산 조밀집합 없음 ✗. 답 ④.`,
  flow:[
    {k:'calc', t:'a ∈ A: {a} 열림 (고립점); q의 근방 ⊇ X − (유한)', d:''},
    {k:'calc', t:'ㄱ: q를 덮는 U₀ → 남은 유한개 → 컴팩트', d:'✓'},
    {k:'calc', t:'ㄴ: a, q 분리: {a}, X − {a} → T₂; 컴팩트 T₂ → 정규', d:'✓'},
    {k:'calc', t:'ㄷ: 조밀집합 ⊇ A (고립점), A 비가산', d:'✗'},
    {k:'goal', t:'④ ㄱ, ㄴ', d:''}
  ],
  concepts:[C.bigopen, C.sepax, C.dense],
  methods:[
    {name:'점별 근방', steps:[
      {t:'ㄱ', b:R`ㄱ: 열린덮개에서 $q$를 덮는 $U_0$을 고르면 $A-U_0$은 유한집합이므로, 그 점들을 하나씩 덮는 원소를 더하면 유한부분덮개를 얻는다. 따라서 $X$는 컴팩트이고 ㄱ은 참이다.`},
      {t:'ㄴ', b:R`ㄴ: 서로 다른 $a,b\in A$는 열린집합 $\{a\}$, $\{b\}$로 분리된다. $a\in A$와 $q$는 $\{a\}$와 $X-\{a\}$로 분리되는데, $X-\{a\}$는 $q$를 포함하고 $A$에서 한 점만 빠졌으므로 열린집합이다. 따라서 $X$는 하우스도르프이고, 컴팩트 하우스도르프 공간은 정규공간이므로 ㄴ은 참이다.`},
      {t:'ㄷ', b:R`ㄷ: $D$가 조밀하면 모든 열린집합 $\{a\}$ ($a\in A$)와 만나야 하므로 $A\subseteq D$이고, $D$는 비가산이다. 따라서 가산 조밀부분집합이 없어 분리가능공간이 아니고, ㄷ은 거짓이다.`,
       why:R`고립점은 자기 자신만 품는 열린집합이 있어서 조밀집합에 반드시 들어가야 해요. $x$축은 비가산이라 가산 조밀집합이 불가능해요.`}
    ]}
  ],
  answer:R`④ ㄱ, ㄴ`,
  check:[R`$X-\{a\}$가 열린집합인지: $q$ 포함, $A-(X-\{a\})=\{a\}$ 유한 ✓.`],
  traps:[R`$\mathbb R^2$의 보통위상처럼 생각해 분리가능이라 판단하는 실수.`]
},

'2013a29': {
  isNew:true, year:2013, type:'1차', cat:'basic', pts:1.5, kind:'객관식',
  title:R`[1차 29번] 가산집합 고르기: $\mathbb Q\times(\mathbb R-\mathbb Q)$, $\mathbb Q$의 유한부분집합족, $\mathbb R/\mathbb Q$`,
  problem:R`(2013학년도 1차 29번) 실수 전체의 집합을 $\mathbb R$, 유리수 전체의 집합을 $\mathbb Q$라 할 때, 가산집합(countable set)만을 <보기>에서 있는 대로 고른 것은? [1.5점]
<보기>
ㄱ. $\mathbb Q\times(\mathbb R-\mathbb Q)$
ㄴ. $\{F\mid F\text{는 }\mathbb Q\text{의 유한부분집합}\}$
ㄷ. 상집합(quotient set) $\mathbb R/\!\sim$ (단, $\sim$은 $\mathbb R$에서 $x\sim y\iff x-y\in\mathbb Q$로 정의된 동치관계(equivalence relation)이다.)
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄴ, ㄷ`,
  idea: R`ㄱ $\{1\}\times(\mathbb R-\mathbb Q)$ 비가산 포함 ✗. ㄴ $\bigcup_n\{\text{크기 }n\}$, 각각 $\mathbb Q^n$에 단사 → 가산 ✓. ㄷ 각 동치류 $x+\mathbb Q$ 가산, 합이 $\mathbb R$ → 동치류 비가산 ✗. 답 ②.`,
  flow:[
    {k:'calc', t:'ㄱ ⊇ {1} × (ℝ−ℚ): 비가산', d:'✗'},
    {k:'calc', t:'ㄴ = ⋃ₙ {크기 n인 부분집합}, 각각 ↪ ℚⁿ', d:'✓'},
    {k:'calc', t:'ㄷ: 동치류 x + ℚ 가산, 가산 개면 ℝ 가산 → 모순', d:'✗'},
    {k:'goal', t:'② ㄴ', d:''}
  ],
  concepts:[C.relcount],
  methods:[
    {name:'가산의 합·곱 + 귀류', steps:[
      {t:'ㄱ', b:R`ㄱ: $\mathbb R-\mathbb Q$는 비가산이고 $\{1\}\times(\mathbb R-\mathbb Q)$와 일대일대응하는 부분집합을 가지므로 $\mathbb Q\times(\mathbb R-\mathbb Q)$는 비가산이다.`},
      {t:'ㄴ', b:R`ㄴ: 크기가 $n$인 부분집합 $\{q_1<\dots<q_n\}$을 $(q_1,\dots,q_n)\in\mathbb Q^n$에 대응시키면 단사이고 $\mathbb Q^n$은 가산이다. 따라서 크기 $n$인 유한부분집합 전체는 가산이고, 가산개의 가산집합의 합집합도 가산이므로 유한부분집합 전체는 가산이다.`,
       why:R`"모든 부분집합"이면 비가산이지만 "유한" 부분집합만이면 가산이에요. 이 차이를 묻는 보기예요.`},
      {t:'ㄷ', b:R`ㄷ: 각 동치류 $x+\mathbb Q$는 가산집합이다. 동치류가 가산개라면 $\mathbb R$이 가산집합들의 가산 합집합이 되어 가산이므로 모순이다. 따라서 상집합은 비가산이다.`}
    ]}
  ],
  answer:R`② ㄴ`,
  check:[R`$\mathcal P(\mathbb Q)$ 전체는 비가산(칸토어).`],
  traps:[R`ㄷ을 "$\mathbb Q$로 나눴으니 작다"고 가산으로 착각하는 실수.`]
},

'2013a30': {
  isNew:true, year:2013, type:'1차', cat:'basic', pts:2, kind:'객관식',
  title:R`[1차 30번] 하한위상에 $|x|$를 당긴 위상: $(-2,1)$, $[1,2)$의 내부`,
  problem:R`(2013학년도 1차 30번) 실수 전체의 집합 $\mathbb R$에 대하여 $\{[a,b)\mid a,b\in\mathbb R\}$를 기저(base)로 하는 $\mathbb R$ 위의 위상을 $\mathfrak J$라 하자. 함수 $f:\mathbb R\to\mathbb R$를 $f(x)=|x|$로 정의하고,
$$\mathfrak J_1=\{f^{-1}(G)\mid G\in\mathfrak J\}$$라 하자. 위상공간 $(\mathbb R,\mathfrak J_1)$에서 집합 $(-2,1)$의 내부(interior) $A$와 집합 $[1,2)$의 내부 $B$를 옳게 나타낸 것은? (단, $|x|$는 $x$의 절댓값이고, $(a,b)=\{x\in\mathbb R\mid a<x<b\}$, $[a,b)=\{x\in\mathbb R\mid a\le x<b\}$이다.)
① $A=\varnothing$, $B=\varnothing$　② $A=\varnothing$, $B=(1,2)$　③ $A=(-1,1)$, $B=\varnothing$　④ $A=(-1,1)$, $B=(1,2)$　⑤ $A=(-1,1)$, $B=[1,2)$`,
  idea: R`$f^{-1}(G)$는 항상 $0$에 대해 대칭. $(-2,1)$ 안의 최대 대칭 열린집합: $f^{-1}([0,1))=(-1,1)$. $[1,2)$ 안의 비공 대칭집합 없음 → $\varnothing$. 답 ③.`,
  flow:[
    {k:'thm',  t:'f(x) = |x| → 모든 열린집합이 0에 대해 대칭', d:''},
    {k:'calc', t:'(−2,1) 안 대칭집합 ⊆ (−1,1), f⁻¹([0,1)) = (−1,1) 열림', d:'A = (−1,1)'},
    {k:'calc', t:'[1,2)의 대칭 부분집합 = ∅', d:'B = ∅'},
    {k:'goal', t:'③', d:''}
  ],
  concepts:[C.quotop],
  methods:[
    {name:'대칭성', steps:[
      {t:'대칭', b:R`$x\in f^{-1}(G)$인 것은 $|x|\in G$인 것, 즉 $-x\in f^{-1}(G)$인 것과 동치이므로 $\mathfrak J_1$의 모든 열린집합은 원점에 대하여 대칭이다.`,
       why:R`절댓값으로 당긴 위상이라 $x$와 $-x$를 구분하지 못해요. 그래서 내부는 "대칭인 부분"만 남아요.`},
      {t:'$A$', b:R`$(-2,1)$에 포함되는 대칭인 집합은 $(-1,1)$에 포함된다. 또 $f^{-1}([0,1))=(-1,1)$은 열린집합이므로 내부는 $A=(-1,1)$이다.`},
      {t:'$B$', b:R`어떤 열린집합 $U$가 $x\in U\subseteq[1,2)$를 만족한다고 하면 대칭성에 의하여 $-x\in U$인데 $-x<0$이므로 $[1,2)$에 속하지 않아 모순이다. 따라서 $B=\varnothing$이다.`}
    ]}
  ],
  answer:R`③ $A=(-1,1)$, $B=\varnothing$`,
  check:[R`$f^{-1}([0,1))=\{x:0\le|x|<1\}=(-1,1)$.`],
  traps:[R`하한위상만 생각해 $B=[1,2)$(⑤)를 고르는 실수.`]
},

'2013a31': {
  isNew:true, year:2013, type:'1차', cat:'cpt', pts:2, kind:'객관식',
  title:R`[1차 31번] $A_n=\{k\ge n\}$ 기저의 $\mathbb N$과 $[0,1]$의 곱: 조밀·연속·콤팩트`,
  problem:R`(2013학년도 1차 31번) 자연수 전체의 집합 $\mathbb N$과 자연수 $n$에 대하여 $A_n=\{k\in\mathbb N\mid k\ge n\}$이라 하고, $\{A_n\mid n\in\mathbb N\}$을 기저(base)로 하는 $\mathbb N$ 위의 위상을 $\mathfrak J$라 하자. $X=(\mathbb N,\mathfrak J)$라 하고, $Y=[0,1]$을 $(\mathbb R,\mathfrak J_u)$의 부분공간(subspace)이라 할 때, 적공간(product space) $X\times Y$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $[0,1]=\{x\in\mathbb R\mid0\le x\le1\}$이고, $\mathfrak J_u$는 실수 전체의 집합 $\mathbb R$ 위의 보통위상(usual topology)이다.)
<보기>
ㄱ. 집합 $\{2n\mid n\in\mathbb N\}\times(Y\cap\mathbb Q)$는 $X\times Y$에서 조밀(dense)하다. (단, $\mathbb Q$는 유리수 전체의 집합이다.)
ㄴ. 함수 $f:X\to X\times Y$를 $f(n)=\left(2n,\dfrac1n\right)$로 정의하면 $f$는 연속함수이다.
ㄷ. $X\times Y$는 콤팩트공간이다.
① ㄱ　② ㄷ　③ ㄱ, ㄴ　④ ㄱ, ㄷ　⑤ ㄴ, ㄷ`,
  idea: R`$X$의 열린집합: $\varnothing$, $A_n$(꼬리). ㄱ 기저 $A_n\times V$는 짝수·유리수를 품음 ✓. ㄴ 둘째 성분 $n\mapsto\frac1n$: $(\frac12,1]$의 역상 $\{1\}$은 꼬리가 아님 → 불연속 ✗. ㄷ $X$: $1$을 덮는 열린집합은 $\mathbb N$뿐 → 컴팩트, $Y$ 컴팩트 → 곱 컴팩트 ✓. 답 ④.`,
  flow:[
    {k:'calc', t:'X의 열린집합 = ∅, A_n (꼬리)', d:''},
    {k:'calc', t:'ㄱ: A_n × V ∩ (짝수 × 유리수) ≠ ∅', d:'✓'},
    {k:'calc', t:'ㄴ: n ↦ 1/n, (½,1]의 역상 = {1} 열림 아님', d:'✗'},
    {k:'calc', t:'ㄷ: 1 ∈ U ⇒ U = ℕ → X 컴팩트, Y 컴팩트', d:'✓ (곱)'},
    {k:'goal', t:'④ ㄱ, ㄷ', d:''}
  ],
  concepts:[C.mintop, C.prodtop, C.bigopen],
  methods:[
    {name:'꼬리 위상', steps:[
      {t:'ㄱ', b:R`ㄱ: $X\times Y$의 기저 원소 $A_n\times V$ ($V$는 공집합이 아닌 열린집합)는 $A_n$이 짝수를 포함하고 $V$가 유리수를 포함하므로 주어진 집합과 만난다. 따라서 그 집합은 조밀하다.`},
      {t:'ㄴ', b:R`ㄴ: $\pi_2\circ f(n)=\frac1n$이다. $V=(\frac12,1]$은 $Y$에서 열린집합인데 그 역상은 $\{1\}$이고, $X$의 열린집합은 꼬리 $A_n$들뿐이므로 $\{1\}$은 열린집합이 아니다. 따라서 $f$는 연속이 아니다.`,
       why:R`$X$에서 연속이려면 역상이 항상 "꼬리"여야 해요. 그런데 $\frac1n$은 작은 $n$일수록 크니, 위쪽 구간의 역상이 "머리"가 돼 버려요.`},
      {t:'ㄷ', b:R`ㄷ: $1$을 포함하는 열린집합은 $A_1=\mathbb N$뿐이므로 $X$의 모든 열린덮개는 $\mathbb N$을 원소로 가지고, $X$는 컴팩트이다. $Y$도 컴팩트이므로 티호노프 정리(유한곱)에 의하여 $X\times Y$는 컴팩트이다.`}
    ]}
  ],
  answer:R`④ ㄱ, ㄷ`,
  check:[R`첫째 성분 $n\mapsto2n$은 연속(역상 $A_{\lceil m/2\rceil}$)이니 문제는 둘째 성분.`],
  traps:[R`$X$를 이산공간처럼 생각해 ㄴ을 참으로 고르는 실수.`]
},

'2013a32': {
  isNew:true, year:2013, type:'1차', cat:'cpt', pts:2.5, kind:'객관식',
  title:R`[1차 32번] $\mathbb Q$의 연결성, $(-2,-1)\cup(0,1)\cup\{\sqrt2\}$의 성분 수, $\mathbb R\to\{1,2,3,4\}$ 연속함수`,
  problem:R`(2013학년도 1차 32번) 실수 전체의 집합 $\mathbb R$ 위의 보통위상(usual topology) $\mathfrak J_u$에 대하여 $X=(\mathbb R,\mathfrak J_u)$라 할 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $(a,b)=\{x\in\mathbb R\mid a<x<b\}$이다.) [2.5점]
<보기>
ㄱ. $X$의 부분공간(subspace) $\mathbb Q$는 연결(connected)공간이다. (단, $\mathbb Q$는 유리수 전체의 집합이다.)
ㄴ. $X$의 부분공간 $(-2,-1)\cup(0,1)\cup\{\sqrt2\}$의 성분(component)의 개수는 $3$이다.
ㄷ. $Y=\{1,2,3,4\}$가 $X$의 부분공간일 때, $f(5)\ne f(6)$인 연속함수 $f:X\to Y$가 존재한다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄷ　⑤ ㄴ, ㄷ`,
  idea: R`ㄱ $\mathbb Q=(\mathbb Q\cap(-\infty,\sqrt2))\cup(\mathbb Q\cap(\sqrt2,\infty))$ 분리 ✗. ㄴ 구간 2개 + 한 점 = 3 ✓. ㄷ $\mathbb R$ 연결 → 상 연결, $Y$는 이산 → 상수함수뿐 ✗. 답 ②.`,
  flow:[
    {k:'calc', t:'ㄱ: √2에서 자르면 ℚ 분리', d:'✗'},
    {k:'calc', t:'ㄴ: (−2,−1), (0,1), {√2} 각각 연결·서로 분리', d:'✓ 3개'},
    {k:'calc', t:'ㄷ: f(ℝ) 연결 ⊆ 이산 Y → 한 점 → f(5) = f(6)', d:'✗'},
    {k:'goal', t:'② ㄴ', d:''}
  ],
  concepts:[C.conncomp],
  methods:[
    {name:'연결의 정의와 연속상', steps:[
      {t:'ㄱ', b:R`ㄱ: $U=(-\infty,\sqrt2)\cap\mathbb Q$, $V=(\sqrt2,\infty)\cap\mathbb Q$라 하면 두 집합은 $\mathbb Q$에서 열려 있고 공집합이 아니며 서로소이고 합집합이 $\mathbb Q$이다. 따라서 $\mathbb Q$는 연결이 아니다.`},
      {t:'ㄴ', b:R`ㄴ: 세 조각은 각각 구간이므로 연결이고, 각각이 부분공간에서 열린·닫힌집합이다. 따라서 연결성분은 3개이다.`},
      {t:'ㄷ', b:R`ㄷ: $Y$는 $\mathbb R$의 부분공간으로서 이산공간이다. $\mathbb R$이 연결이므로 연속상 $f(\mathbb R)$도 연결이고, 이산공간의 연결집합은 한 점뿐이므로 $f$는 상수함수이다.`,
       why:R`"연결 공간에서 이산 공간으로 가는 연속함수는 상수"는 자주 쓰는 도구예요.`}
    ]}
  ],
  answer:R`② ㄴ`,
  check:[R`$\{\sqrt2\}$ 한 점도 연결성분 하나.`],
  traps:[R`$\mathbb Q$가 "빽빽하다"고 연결로 착각하는 실수.`]
},

// ═══════════════════════════════════════
// 2012 2차 (구형)
// ═══════════════════════════════════════
'2012b4': {
  isNew:true, old:true, year:2012, type:'2차', cat:'cpt', pts:20, kind:'서술형',
  title:R`[2차 4번] 수직으로 만나는 두 곡면: (Ⅰ) $Y$의 가우스 곡률 $0$ (Ⅱ) $A$ 조밀 (Ⅲ) $f|_A$ 상수면 $f$ 상수`,
  problem:R`(2012학년도 2차 2교시 4번) $\mathbb R^3$ 안의 두 곡면 $X$와 $Y$가 구간 $I$에서 정의된 단위속력곡선 $\alpha:I\to X\cap Y$를 따라 수직으로 만난다.

집합 $A=\{\alpha(t)\mid t\in I\}$ 위의 위상 $\mathfrak J_A$가 $\mathbb R^3$ 위의 보통위상(usual topology)에 대한 상대위상(relative topology)일 때, 곡선 $\alpha$와 집합 $A$는 다음 조건을 만족한다.
<조건>
(가) 곡선 $\alpha$는 $X$의 주요곡선이다.
(나) 모든 $t\in I$에 대하여 $\alpha''(t)$는 $X$와 수직이다.
(다) 위상공간 $(A,\mathfrak J_A)$는 콤팩트(compact)가 아니다.

위상 $\mathfrak J_A$를 이용하여 집합 $X$ 위의 위상 $\mathfrak J$를 다음과 같이 정의하자.
$$\mathfrak J=\mathfrak J_A\ \cup$$ $$\{X-F\mid F\text{는 }(A,\mathfrak J_A)\text{에서 콤팩트 부분집합}\}$$아래의 명제는 조건 (가), (나)로부터 얻을 수 있는 기하학적 성질 (Ⅰ)과 조건 (다)로부터 얻을 수 있는 위상적 성질 (Ⅱ), (Ⅲ)을 나타낸 것이다. 명제 (Ⅰ), (Ⅱ), (Ⅲ)이 참임을 각각 증명하시오. [20점]

(Ⅰ) 곡선 $\alpha$ 위의 모든 점에서 $Y$의 가우스 곡률(Gaussian curvature)은 $0$이다.
(Ⅱ) $A$는 $(X,\mathfrak J)$에서 조밀한 부분집합(dense subset)이다.
(Ⅲ) 연속함수 $f:(X,\mathfrak J)\to Y$에 대하여 $f|_A:A\to Y$가 상수함수이면 $f$는 상수함수이다. (단, $Y$ 위의 위상은 $\mathbb R^3$ 위의 보통위상에 대한 상대위상이다.)

※ 아래의 정리는 증명 없이 사용한다.
[정리 1] 곡면 $X$ 위의 정칙곡선 $\alpha:I\to X$ 위에서 정의된 $X$의 미분가능한 단위법벡터장(unit normal vector field)을 $\mathbf N_X(t)$라 하자 (단, $t\in I$). $\alpha'(t)$가 점 $\alpha(t)$에서 $X$의 주요방향이면, 실수 $k$가 존재하여 $\mathbf N_X'(t)=k\alpha'(t)$를 만족한다. 또한 그 역도 성립한다.
[정리 2] $X$가 위상공간이고 $Y$가 $T_2$ 공간(Hausdorff 공간)일 때, 두 연속함수 $f,g:X\to Y$에 대하여 집합 $\{x\in X\mid f(x)=g(x)\}$는 $X$의 닫힌 부분집합(closed subset)이다.
<참고> 단위속력곡선(unit speed curve): 곡선 위의 각 점에서 속력이 1인 정칙곡선(regular curve). 주요곡선(principal curve): 곡선 위의 각 점에서 접선방향이 주요방향(principal direction)인, 곡면 위의 정칙곡선.`,
  idea: R`(Ⅰ) $\{\alpha',\mathbf N_X,\mathbf N_Y\}$ 정규직교 → $\mathbf N_Y=\pm\alpha'\times\mathbf N_X$. 미분: $\alpha''\times\mathbf N_X+\alpha'\times k\alpha'=0$ ($\alpha''\parallel\mathbf N_X$) → $\mathbf N_Y'=0$ → $Y$의 모양연산자에 고윳값 $0$ → $K=0$. (Ⅱ) 비공 열린집합 $X-F$가 $A$와 안 만나면 $A\subseteq F\subseteq A$ → $A$ 컴팩트, (다)에 모순. (Ⅲ) $g\equiv c$와 $\{f=g\}$ 닫힘(정리 2) ⊇ $A$ 조밀 → $X$ 전체.`,
  flow:[
    {k:'calc', t:'수직으로 만남 → {α′, N_X, N_Y} 정규직교', d:''},
    {k:'calc', t:'(가) N_X′ = kα′ (정리 1), (나) α″ ∥ N_X', d:''},
    {k:'calc', t:'N_Y = ±α′ × N_X → N_Y′ = ±(α″ × N_X + α′ × kα′) = 0', d:''},
    {k:'goal', t:'(Ⅰ) S_Y(α′) = 0 → 주곡률 0 → K = 0', d:''},
    {k:'calc', t:'(Ⅱ) 비공 열린집합 X − F가 A와 서로소면 A ⊆ F → A 컴팩트 (모순)', d:'(다)'},
    {k:'goal', t:'(Ⅲ) {f = c} 닫힘 ⊇ A, Ā = X → f ≡ c', d:'정리 2'}
  ],
  concepts:[C.princ, C.dense],
  methods:[
    {name:'정규직교 틀 + 조밀성', steps:[
      {t:'(Ⅰ) 틀', b:R`(Ⅰ) $\alpha$는 $X$와 $Y$ 위의 곡선이므로 $\alpha'\perp\mathbf N_X$, $\alpha'\perp\mathbf N_Y$이다. 두 곡면이 수직으로 만나므로 $\mathbf N_X\perp\mathbf N_Y$이고, $\alpha$가 단위속력이므로 $\{\alpha',\mathbf N_X,\mathbf N_Y\}$는 정규직교이다. 따라서 $\mathbf N_Y=\pm\alpha'\times\mathbf N_X$이다.`},
      {t:'(Ⅰ) 미분', b:R`양변을 미분하면 $\mathbf N_Y'=\pm(\alpha''\times\mathbf N_X+\alpha'\times\mathbf N_X')$이다. (나)에 의하여 $\alpha''\parallel\mathbf N_X$이므로 첫째 항은 $0$이다. (가)와 정리 1(로드리게스 정리)에 의하여 $\mathbf N_X'=k\alpha'$이므로 둘째 항도 $0$이다. 따라서 $\mathbf N_Y'(t)=0$이다.`,
       why:R`$\mathbf N_Y'=d\mathbf N_Y(\alpha')=-S_Y(\alpha')=0$: $\alpha'$가 $Y$의 주요방향이고 주곡률이 $0$이에요. 가우스 곡률은 두 주곡률의 곱이니 $0$.`},
      {t:'(Ⅰ) 결론', b:R`즉 $S_Y(\alpha')=-\mathbf N_Y'=0$이고 $\alpha'\ne0$이므로 $0$은 $S_Y$의 고윳값이다. 따라서 $K_Y=\det S_Y=0$이다.`},
      {t:'(Ⅱ)', b:R`(Ⅱ) 공집합이 아닌 $U\in\mathfrak J$를 잡자. $U\in\mathfrak J_A$이면 $U\subseteq A$이므로 $U\cap A=U\ne\varnothing$이다. $U=X-F$ 꼴이고 $U\cap A=\varnothing$이라면 $A\subseteq F\subseteq A$이므로 $A=F$가 컴팩트가 되어 (다)에 모순이다. 따라서 공집합이 아닌 모든 열린집합이 $A$와 만나므로 $\overline A=X$이다.`,
       why:R`$\mathfrak J$는 $A$에 "무한대 점" 역할로 $X-A$를 붙인 구조예요. $A$가 컴팩트가 아니라서 그 점들이 $A$에서 떨어지지 못하고 $A$의 폐포에 들어와요.`},
      {t:'(Ⅲ)', b:R`(Ⅲ) $f|_A\equiv c$라 하고 $g:X\to Y$를 상수함수 $g\equiv c$라 하면 $g$는 연속이다. $Y\subseteq\mathbb R^3$은 하우스도르프이므로 정리 2에 의하여 $E=\{x\mid f(x)=g(x)\}$는 닫힌집합이다. $A\subseteq E$이므로 $X=\overline A\subseteq E$이고, 따라서 $f\equiv c$이다.`}
    ]}
  ],
  answer:R`(Ⅰ) $\mathbf N_Y'=\pm(\alpha''\times\mathbf N_X+\alpha'\times k\alpha')=0$ → 주곡률 $0$ → $K_Y=0$; (Ⅱ) $A$와 서로소인 비공 열린집합이 있으면 $A$가 컴팩트 → 모순; (Ⅲ) $\{f=c\}$는 닫히고 조밀집합 $A$를 포함 → $X$ 전체`,
  half:[R`**$\{\alpha',\mathbf N_X,\mathbf N_Y\}$ 정규직교, $\mathbf N_Y=\pm\alpha'\times\mathbf N_X$ 미분 → $0$ → $K=0$**.`, R`**(Ⅱ) $X-F$가 $A$와 서로소 ⇒ $A=F$ 컴팩트 모순 / (Ⅲ) 정리 2 + 조밀**.`],
  traps:[R`(Ⅰ)에서 $\alpha$가 $Y$의 측지선이라는 것만으로 $K=0$을 주장하면 감점. $\mathbf N_Y'=0$까지 보여야 해요.`, R`(Ⅱ)에서 $U\in\mathfrak J_A$인 경우(자명)도 빠뜨리지 않기.`]
}

};
})();
