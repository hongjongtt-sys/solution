// 새 해설(v2) — 선형대수학
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  eig:{name:'고윳값·고유벡터의 정의',
    easy:R`$A\mathbf v=\lambda\mathbf v$ ($\mathbf v\neq0$): $A$를 곱해도 방향은 그대로, 길이만 $\lambda$배가 되는 벡터가 고유벡터, 그 배율이 고윳값이에요. "$A\mathbf v=$ (자기 자신의 몇 배)"인 식이 보이면 바로 고윳값을 읽어요.`,
    formal:R`$\lambda$가 고윳값 ⟺ $A-\lambda I$ 비가역 ⟺ $\det(A-\lambda I)=0$ ⟺ $\mathrm{Null}(A-\lambda I)\neq\{0\}$. 그 영공간이 고유공간.`,
    ex:R`$A(1,1,2)^T=(4,4,8)^T=4(1,1,2)^T$ → 고윳값 4. "$A-3I$가 역행렬을 갖지 않는다" → 3이 고윳값.`},
  trdet:{name:'대각합 = 고윳값의 합, 행렬식 = 고윳값의 곱',
    easy:R`고윳값을 (중복도까지) 다 더하면 대각합, 다 곱하면 행렬식이에요. 복소 고윳값도 포함해서 세요.`,
    formal:R`$n\times n$ 행렬의 특성다항식 근 $\lambda_1,\dots,\lambda_n$(중복 포함): $\mathrm{tr}A=\sum\lambda_i$, $\det A=\prod\lambda_i$.`,
    ex:R`고윳값 $3,\ \tfrac12\pm\tfrac{\sqrt7}2i$: 합 $3+1=4$, 곱 $3\cdot|\alpha|^2=3\cdot2=6$.`},
  indepev:{name:'서로 다른 고윳값의 고유벡터는 일차독립',
    easy:R`고윳값이 다르면 고유벡터끼리 겹칠 수 없어요. $n\times n$에서 서로 다른 고윳값 $n$개 → 고유벡터로 기저를 만들 수 있어 대각화 가능.`,
    formal:R`$\lambda_i$가 서로 다르면 대응 고유벡터 $\mathbf v_i$는 일차독립. 고유벡터 $n$개가 기저 ⟺ 대각화가능, 이때 $A=PDP^{-1}$.`,
    ex:R`세 고유벡터가 기저이면 $\det A=\lambda_1\lambda_2\lambda_3$ (각 고윳값을 한 번씩 셀 수 있음).`},
  polyev:{name:R`다항식 행렬 $p(A)$의 고윳값은 $p(\lambda)$`,
    easy:R`$A\mathbf v=\lambda\mathbf v$이면 $A^2\mathbf v=\lambda^2\mathbf v$, … 그래서 $p(A)\mathbf v=p(\lambda)\mathbf v$. 고윳값에 다항식을 그대로 넣으면 돼요.`,
    formal:R`$\mathrm{spec}(p(A))=\{p(\lambda):\lambda\in\mathrm{spec}(A)\}$ (중복도 포함, 복소수 위에서).`,
    ex:R`$B=A^2-A+5I$, $A$의 고윳값 3 → $B$의 고윳값 $9-3+5=11$.`},
  minpoly:{name:'최소다항식과 대각화',
    easy:R`$m(A)=O$이 되는 가장 낮은 차수의 (최고차 계수 1) 다항식. 대각화가능 행렬이면 $m(x)=\prod(x-\lambda_i)$ (서로 다른 고윳값마다 한 번씩)이라 차수 = 서로 다른 고윳값 개수.`,
    formal:R`$A$ 대각화가능 ⟺ $m_A$가 중근 없이 일차식들로 분해. "$(A-aI)(A-bI)(A-cI)=O$, $a,b,c$ 서로 다름"이면 대각화가능이고 고윳값 $\subseteq\{a,b,c\}$.`,
    ex:R`$\mathrm{diag}(2,2,5)$: 특성다항식 3차, 최소다항식 $(x-2)(x-5)$ 2차.`},
  realcp:{name:'실행렬의 복소 고윳값은 켤레쌍',
    easy:R`성분이 실수면 특성다항식 계수도 실수 → 허근 $\alpha$가 있으면 $\bar\alpha$도 근. $3\times3$이면 나머지 하나는 실수.`,
    formal:R`$\alpha\bar\alpha=|\alpha|^2$, $\alpha+\bar\alpha=2\,\mathrm{Re}\,\alpha$.`,
    ex:R`$|\alpha|=\sqrt2$, $\mathrm{Re}\,\alpha=\frac12$ → $\alpha=\frac12\pm\frac{\sqrt7}2i$.`},
  rankone:{name:R`$\alpha I+\beta\mathbf u\mathbf u^T$의 고윳값`,
    easy:R`$\mathbf u\mathbf u^T$는 $\mathbf u$ 방향을 $|\mathbf u|^2$배, $\mathbf u$에 수직인 방향은 0으로 보내요. 그래서 $\alpha I+\beta\mathbf u\mathbf u^T$의 고윳값은 $\mathbf u$ 방향 $\alpha+\beta|\mathbf u|^2$ (1개), 수직 방향 $\alpha$ ($n-1$개).`,
    formal:R`$(\mathbf u\mathbf u^T)\mathbf u=|\mathbf u|^2\mathbf u$, $\mathbf w\perp\mathbf u$이면 $(\mathbf u\mathbf u^T)\mathbf w=\mathbf 0$.`,
    ex:R`$\mathbf u=(2,-2,1,0)$, $|\mathbf u|^2=9$: $5I-\frac29\mathbf u\mathbf u^T$의 고윳값 $3,5,5,5$.`},
  rot:{name:'회전·반사변환의 고윳값',
    easy:R`축 둘레 $180^\circ$ 회전: 축 방향은 그대로(고윳값 1), 축에 수직인 평면은 뒤집힘(고윳값 $-1$, 2개).`,
    formal:R`축 단위벡터 $\mathbf n$: $T=2\mathbf n\mathbf n^T-I$. 일반 $\theta$ 회전의 고윳값 $1,e^{\pm i\theta}$.`,
    ex:R`$180^\circ$: $1,-1,-1$ → $\det=1$, $\mathrm{tr}=-1$.`},
  matrep:{name:R`순서기저에 대한 행렬표현 $[L]_\alpha$`,
    easy:R`기저 벡터 $\mathbf v_j$를 $L$에 넣고, 그 결과를 **다시 같은 기저로** 나타낸 계수를 $j$번째 열에 세워요. "넣고 → 좌표로 바꾸고 → 열로".`,
    formal:R`$L(\mathbf v_j)=\sum_ia_{ij}\mathbf v_i$ ⇒ $[L]_\alpha=(a_{ij})$. 표준행렬 $A$와는 $[L]_\alpha=P^{-1}AP$ ($P$의 열 = 기저 벡터).`,
    ex:R`고유벡터로 기저를 잡으면 $[L]_\alpha$가 대각행렬 — 대각화의 정체.`},
  diagcrit:{name:'대각화 가능 판정',
    easy:R`고유벡터만으로 기저를 만들 수 있으면 대각화 가능. 고윳값이 모두 다르면 자동으로 가능, 중복이면 고유공간 차원을 확인.`,
    formal:R`$n\times n$ $A$ 대각화가능 ⟺ $\sum\dim E_\lambda=n$ ⟺ 각 $\lambda$에서 기하적 중복도 = 대수적 중복도. 삼각행렬의 고윳값 = 대각성분.`,
    ex:R`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$: 고윳값 1(중복 2), 고유공간 1차원 → 대각화 불가.`},
  power:{name:R`거듭제곱 $A^n=PD^nP^{-1}$`,
    easy:R`대각행렬은 거듭제곱이 쉬워요(대각성분만 $n$제곱). 성분 하나만 필요하면 그 열에 해당하는 벡터를 고유벡터로 분해해서 $A^n$을 곱하는 게 빨라요.`,
    formal:R`$A=PDP^{-1}$ ⇒ $A^n=PD^nP^{-1}$. $\mathbf x=\sum c_i\mathbf v_i$ ⇒ $A^n\mathbf x=\sum c_i\lambda_i^n\mathbf v_i$.`,
    ex:R`$(A^n)_{23}$ = $A^n\mathbf e_3$의 2번째 성분.`},
  spectral:{name:'대칭행렬의 직교대각화 (스펙트럼 정리)',
    easy:R`실대칭행렬은 고윳값이 모두 실수이고, **서로 다른 고윳값의 고유벡터끼리는 수직**이에요. 그래서 정규직교 고유벡터로 $P$를 만들면 $P^T=P^{-1}$, $D=P^TAP$.`,
    formal:R`$A^T=A$ ⇒ $\exists$ 직교행렬 $P$: $P^TAP=D$. $A\mathbf u=\lambda\mathbf u$, $A\mathbf v=\mu\mathbf v$, $\lambda\neq\mu$ ⇒ $\mathbf u\cdot\mathbf v=0$.`,
    ex:R`3×3에서 두 고유공간을 알면 나머지 고유벡터는 그 둘에 **수직인 방향**(외적).`},
  gs:{name:'그람–슈미트 정규직교화',
    easy:R`같은 고유공간 안의 두 벡터가 수직이 아니면, 두 번째에서 첫 번째 방향 성분을 빼서 수직으로 만들고 길이를 1로 맞춰요.`,
    formal:R`$\mathbf w_2=\mathbf v_2-\frac{\mathbf v_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1$, 그다음 각각 $\frac{\mathbf w}{|\mathbf w|}$.`,
    ex:R`$(1,2,-3)-\frac{-6}{6}(1,-2,1)=(2,0,-2)$.`},
  cross:{name:'외적으로 수직 벡터 구하기',
    easy:R`$\mathbb{R}^3$에서 두 벡터 모두에 수직인 방향은 외적 $\mathbf a\times\mathbf b$ 한 번으로 나와요.`,
    formal:R`$\mathbf a\times\mathbf b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$.`,
    ex:R`$(1,-2,1)\times(1,2,-3)=(4,4,4)\parallel(1,1,1)$.`},
  invev:{name:R`역행렬·스칼라배의 고윳값`,
    easy:R`$A\mathbf v=\lambda\mathbf v$이면 $A^{-1}\mathbf v=\frac1\lambda\mathbf v$. 고유벡터는 그대로, 고윳값만 역수. $cA$면 $c\lambda$.`,
    formal:R`$A$ 가역, $\lambda\neq0$. $\mathrm{Null}(A^{-1}-\mu I)=\mathrm{Null}(A-\frac1\mu I)$.`,
    ex:R`$A^{-1}-\frac12I$의 영공간 = $A$의 고윳값 2의 고유공간.`},
  proj:{name:'부분공간 위로의 정사영',
    easy:R`부분공간의 **직교기저** $\{\mathbf w_1,\mathbf w_2\}$를 알면, 정사영은 각 방향 성분을 따로 구해 더한 것: $\mathrm{proj}_W\mathbf u=\sum\frac{\mathbf u\cdot\mathbf w_i}{\mathbf w_i\cdot\mathbf w_i}\mathbf w_i$. 주어진 생성벡터가 수직이 아니면 먼저 그람–슈미트.`,
    formal:R`$W=\langle\mathbf w_1,\dots\rangle$ 직교기저 ⇒ $\mathrm{proj}_W=\sum P_{\mathbf w_i}$, $P_{\mathbf w}=\frac{\mathbf w\mathbf w^T}{\mathbf w^T\mathbf w}$. 일반: $A(A^TA)^{-1}A^T$.`,
    ex:R`$\langle(1,0,0),(1,1,1)\rangle=\langle(1,0,0),(0,1,1)\rangle$ — 수직인 기저로 바꿔서 계산.`},
  rank:{name:'랭크와 가역성',
    easy:R`랭크 = 독립인 열의 개수 = $n-$(영공간 차원). $n\times n$ 행렬은 랭크가 $n$일 때만 가역(역변환 존재). 대각행렬이면 0이 아닌 대각성분 개수.`,
    formal:R`$\mathrm{rank}T+\dim\ker T=n$. $T$ 가역 ⟺ $\ker T=\{0\}$ ⟺ $\det\neq0$.`,
    ex:R`$\mathrm{diag}(0,-1,-1)$: 랭크 2, $\mathrm{diag}(1,0,0)$: 랭크 1.`},
  reflect:{name:R`반사변환 $T(\mathbf x)=\mathbf x-2(\mathbf x\cdot\mathbf u)\mathbf u$`,
    easy:R`단위벡터 $\mathbf u$에 수직인 직선(평면)을 거울로 삼아 뒤집는 변환. 길이를 보존하고, $\mathbf u$ 방향은 $-1$배, 수직 방향은 그대로.`,
    formal:R`$|\mathbf u|=1$ ⇒ $\|T\mathbf x\|^2=\|\mathbf x\|^2-4(\mathbf x\cdot\mathbf u)^2+4(\mathbf x\cdot\mathbf u)^2=\|\mathbf x\|^2$. 행렬 $I-2\mathbf u\mathbf u^T$.`,
    ex:R`$\mathbf u=\frac1{\sqrt2}(1,1)$: 직선 $y=-x$에 대한 대칭, $T(x,y)=(-y,-x)$.`},
  gram:{name:'그람 행렬과 좌표 변환의 행렬식',
    easy:R`정규직교기저 좌표에서는 내적이 그냥 좌표의 내적이에요. 그래서 $\mathbf v_i$들의 내적표(그람 행렬)는 좌표행렬 $M$으로 $G=MM^T$, 행렬식은 $\det G=(\det M)^2$ — 기저를 어떻게 골라도 같은 값.`,
    formal:R`$\mathbf v_i=\sum_ja_{ij}\mathbf u_j$, $\{\mathbf u_j\}$ 정규직교 ⇒ $\mathbf v_i\cdot\mathbf v_k=\sum_ja_{ij}a_{kj}$, $G=MM^T$, $|\det M|=\sqrt{\det G}$ = 평행사변형 넓이.`,
    ex:R`$\mathbf v_1=(1,2,2)$, $\mathbf v_2=(1,-1,2)$: $G=\begin{pmatrix}9&3\\3&6\end{pmatrix}$, $\det=45$.`},
  conic:{name:'이차형식의 주축 변환과 이차곡선 판정',
    easy:R`$ax^2+2bxy+cy^2$의 행렬 $\begin{pmatrix}a&b\\b&c\end{pmatrix}$의 고유벡터 방향으로 축을 돌리면 $xy$항이 사라지고 계수는 고윳값. 두 고윳값 부호가 반대면 쌍곡선, 같으면 타원, 하나가 0이면 포물선(계열).`,
    formal:R`$\mathbf x^TA\mathbf x$, $A=P\,\mathrm{diag}(\lambda_1,\lambda_2)P^T$. $\lambda_1\lambda_2<0$ 쌍곡선. $a=c$이면 고유벡터 $(1,1),(1,-1)$ — 45° 회전.`,
    ex:R`$\begin{pmatrix}14a&a^2\\a^2&14a\end{pmatrix}$: 고윳값 $14a\pm a^2$.`},
  dimthm:{name:'차원 정리와 일차독립·기저 기본',
    easy:R`$\mathbb{R}^n$ 안에서는 일차독립인 벡터가 많아야 $n$개. 부분공간은 차원 $d$이면 $\mathbb{R}^d$와 동형. 선형사상은 (상의 차원)+(핵의 차원)=(정의역 차원).`,
    formal:R`$\dim\mathrm{im}L+\dim\ker L=\dim V$. $\langle v_1,\dots,v_k\rangle$은 항상 부분공간. $Ax=v_1$, $Ax=v_2$ 해가 있으면 $Ax=av_1+bv_2$도 해 있음(선형성).`,
    ex:R`$L(B)=AB-BA$: 핵 = $A$와 교환되는 행렬 (서로 다른 고윳값이면 2차원) → 상 2차원.`},
};

window.V2C = window.V2C || {}; window.V2C['선형대수학'] = C;
window.V2['선형대수학'] = {

// ═══════════════════════════════════════
'2027a8': {
  isNew:true, year:2027, type:'전공A', cat:'eigen', pts:4,
  kind:'서술형',
  title:R`$(A-I)(A-3I)(A-5I)=O$, $A=\alpha I+\beta\mathbf u\mathbf u^T$: $\det A$, $\alpha$, $\beta$`,
  problem:R`모든 성분이 실수인 $4\times4$ 행렬 $A$가 다음 <조건>을 만족시킨다.
<조건>
(가) $(A-I)(A-3I)(A-5I)=O$
(나) $\mathrm{rank}(A-I)=4$
(다) 행렬 $\frac13A-I$의 영공간(null space)은 벡터 $\mathbf u=\begin{pmatrix}2\\-2\\1\\0\end{pmatrix}$으로 생성된다.
$A=\alpha I+\beta\mathbf u\mathbf u^T$를 만족시키는 두 실수 $\alpha,\beta$가 존재할 때, 행렬 $A$의 행렬식(determinant)과 $\alpha,\beta$의 값을 풀이 과정과 함께 구하시오. (단, $I$는 $4\times4$ 단위행렬, $O$는 $4\times4$ 영행렬, $\mathrm{rank}(A-I)$는 행렬 $A-I$의 계수(계급수, 유효차수, rank), $\mathbf u^T$는 $\mathbf u$의 전치행렬(transpose matrix)이다.) [4점]`,
  idea: R`(가) → 대각화가능, 고윳값 $\subseteq\{1,3,5\}$. (나) → 1은 고윳값 아님. (다) $\frac13A-I$의 영공간 = $A-3I$의 영공간 → 3의 고유공간은 1차원($\mathbf u$). 나머지 3차원은 5 → $\det A=3\cdot5^3=375$. $\alpha I+\beta\mathbf u\mathbf u^T$는 $\mathbf u$ 방향 $\alpha+9\beta$, 수직 방향 $\alpha$ → $\alpha=5$, $\alpha+9\beta=3$ → $\beta=-\frac29$.`,
  flow:[
    {k:'thm',  t:'(가) 최소다항식이 서로 다른 일차식의 곱', d:'대각화가능, 고윳값 ∈ {1, 3, 5}'},
    {k:'calc', t:'(나) rank(A − I) = 4 → A − I 가역', d:'1은 고윳값 아님'},
    {k:'calc', t:'(다) Null(⅓A − I) = Null(A − 3I) = ⟨u⟩', d:'3의 중복도 1'},
    {k:'calc', t:'남은 중복도 3 → 고윳값 5', d:'det A = 3·5³ = 375'},
    {k:'thm',  t:'αI + βuuᵀ: u 방향 α + 9β, u⊥ 방향 α', d:'|u|² = 9'},
    {k:'goal', t:'det A = 375, α = 5, β = −2/9', d:''}
  ],
  concepts:[C.minpoly, C.eig, C.trdet, C.rankone],
  methods:[
    {name:'고윳값 구조 → 대입', steps:[
      {t:'대각화가능', b:R`$p(x)=(x-1)(x-3)(x-5)$이라 하면 (가)에 의하여 $p(A)=O$이므로 $A$의 최소다항식은 $p(x)$를 나눈다. $p(x)$는 중근이 없는 일차식들의 곱이므로 최소다항식도 그러하고, 따라서 $A$는 대각화가능하며 고윳값은 $1,3,5$ 중에서만 나온다.`},
      {t:'중복도', b:R`(나)에서 $A-I$가 가역이므로 1은 고윳값이 아니다. (다)에서 $\frac13A-I=\frac13(A-3I)$이므로 두 행렬의 영공간은 같고, 따라서 고윳값 3의 고유공간은 $\langle\mathbf u\rangle$로 1차원이다. $A$는 대각화가능하므로 고유공간의 차원의 합이 4이고, 고윳값 5의 고유공간은 3차원이다.`},
      {t:'행렬식', b:R`따라서 $\det A=3\cdot5\cdot5\cdot5=375$이다.`},
      {t:R`$\alpha,\beta$`, b:R`$|\mathbf u|^2=4+4+1+0=9$이다. $A\mathbf u=\alpha\mathbf u+\beta\mathbf u(\mathbf u^T\mathbf u)=(\alpha+9\beta)\mathbf u$이고, $\mathbf w\perp\mathbf u$이면 $A\mathbf w=\alpha\mathbf w$이다. $\mathbf u$는 고윳값 3의 고유벡터이므로 $\alpha+9\beta=3$이고, 3차원 공간 $\mathbf u^\perp$는 고윳값 5의 고유공간이므로 $\alpha=5$이다. 따라서 $\beta=-\frac29$이다.`,
       why:R`$\mathbf u^\perp$에 있는 벡터는 3의 고유벡터일 수 없으니(3의 고유공간은 $\mathbf u$뿐) 그쪽 고윳값 $\alpha$는 5여야 해요.`}
    ]},
    {name:'행렬식 직접 계산 (검산)', steps:[
      {t:'행렬식 보조정리', b:R`(검산) 행렬식 보조정리에 의하여 $\det(\alpha I+\beta\mathbf u\mathbf u^T)=\alpha^{3}(\alpha+\beta|\mathbf u|^2)=5^3\cdot3=375$이다.`}
    ]}
  ],
  answer:R`$\det A=375$, $\alpha=5$, $\beta=-\frac29$`,
  half:[R`**(가)(나)(다)로 고윳값 $3,5,5,5$** (대각화가능 + 중복도).`, R`**$A\mathbf u=(\alpha+9\beta)\mathbf u$, $\mathbf u^\perp$에서 $\alpha$** → $\alpha=5,\beta=-\frac29$.`],
  traps:[R`(다)를 "$\frac13A$의 고윳값이 1" → $A$의 고윳값 1로 착각하는 실수. $\frac13A-I$의 영공간은 $A$의 고윳값 **3**.`, R`$|\mathbf u|^2=9$를 $|\mathbf u|=3$과 헷갈려 $\alpha+3\beta=3$으로 쓰지 않기.`]
},

// ═══════════════════════════════════════
'2024a8': {
  kind:'서술형',
  title:R`$A-3I$ 비가역, 허근 $|\alpha|=\sqrt2$, $B=A^2-A+5I$의 최소다항식 차수 < 3`,
  problem:R`모든 성분이 실수인 $3\times3$ 행렬 $A$와 행렬 $B=A^2-A+5I$가 다음 조건을 만족시킨다.
(가) 행렬 $A-3I$는 역행렬을 갖지 않는다.
(나) 행렬 $A$의 특성방정식(고유방정식, characteristic equation)은 허근 $\alpha$를 가지고 $|\alpha|=\sqrt2$이다.
(다) 행렬 $B$의 최소다항식(minimal polynomial)의 차수는 $B$의 특성다항식(고유다항식, characteristic polynomial)의 차수보다 낮다.
행렬 $A$의 모든 고윳값(eigenvalue)과 대각합(trace) 및 행렬식(determinant)을 각각 풀이 과정과 함께 쓰시오. (단, $I$는 $3\times3$ 단위행렬이다.) [4점]`,
  idea: R`고윳값 $3,\alpha,\bar\alpha$ (서로 다름 → $A$ 대각화가능 → $B=p(A)$도 대각화가능). $B$의 최소다항식 차수 < 3 ⟺ $B$의 고윳값 $p(3)=11,\ p(\alpha),\ p(\bar\alpha)$ 중 같은 게 있음. $p(\alpha)=p(\bar\alpha)$ ⟹ $\alpha+\bar\alpha=1$ ⟹ $\alpha=\frac12\pm\frac{\sqrt7}2i$. tr $=4$, det $=6$.`,
  flow:[
    {k:'thm',  t:'(가) 3은 고윳값, (나) 실행렬 → α, ᾱ 둘 다', d:'고윳값 3, α, ᾱ (서로 다름)'},
    {k:'thm',  t:'B = p(A), p(x) = x² − x + 5 → 고윳값 p(3), p(α), p(ᾱ)', d:'A 대각화가능 → B도'},
    {k:'thm',  t:'(다) B의 서로 다른 고윳값 < 3개', d:'같은 쌍이 있어야'},
    {k:'calc', t:'p(α) = p(ᾱ) ⇔ (α − ᾱ)(α + ᾱ − 1) = 0 → Re α = ½', d:'p(α) = 11은 α 실수 → 불가'},
    {k:'calc', t:'|α|² = 2 → (Im α)² = 7/4', d:''},
    {k:'goal', t:'3, ½ ± (√7/2)i, tr = 4, det = 6', d:''}
  ],
  concepts:[C.eig, C.realcp, C.polyev, C.minpoly, C.trdet],
  methods:[
    {name:'B의 고윳값 겹치기', steps:[
      {t:R`$A$의 고윳값`, b:R`(가)에서 $\det(A-3I)=0$이므로 3은 $A$의 고윳값이다. (나)에서 $A$는 실행렬이므로 허근 $\alpha$의 켤레 $\bar\alpha$도 특성방정식의 근이다. 따라서 $A$의 고윳값은 $3,\alpha,\bar\alpha$이고 모두 서로 다르므로, $A$는 복소수 위에서 대각화가능하다.`},
      {t:R`$B$의 고윳값`, b:R`$p(x)=x^2-x+5$라 하면 $B=p(A)$이다. $A=PDP^{-1}$이면 $B=Pp(D)P^{-1}$이므로 $B$도 대각화가능하고, 고윳값은 $p(3)=11$, $p(\alpha)$, $p(\bar\alpha)$이다.`},
      {t:'(다) 해석', b:R`대각화가능한 행렬의 최소다항식은 서로 다른 고윳값 $\mu$에 대한 $\prod(x-\mu)$이다. (다)에서 그 차수가 3보다 작으므로 $B$의 고윳값 중 두 개가 같다. $p(\alpha)=11$이면 $\alpha^2-\alpha-6=0$에서 $\alpha=3$ 또는 $-2$로 실수가 되어 허근이라는 조건에 모순이다. 따라서 $p(\alpha)=p(\bar\alpha)$이고
$$\alpha^2-\bar\alpha^2-(\alpha-\bar\alpha)=(\alpha-\bar\alpha)(\alpha+\bar\alpha-1)=0$$이다. $\alpha\neq\bar\alpha$이므로 $\alpha+\bar\alpha=1$이다.`,
       why:R`대각화가능한 행렬의 최소다항식은 '서로 다른 고윳값마다 한 번씩' 곱한 것이라, 차수 = 서로 다른 고윳값 개수예요. 차수 < 3이면 고윳값이 겹쳐야 해요.`},
      {t:'고윳값', b:R`따라서 $\mathrm{Re}\,\alpha=\frac12$이고, $|\alpha|^2=\frac14+(\mathrm{Im}\,\alpha)^2=2$에서 $\mathrm{Im}\,\alpha=\pm\frac{\sqrt7}2$이다. 그러므로 $A$의 고윳값은 $3,\ \frac12+\frac{\sqrt7}2i,\ \frac12-\frac{\sqrt7}2i$이다.`},
      {t:'대각합·행렬식', b:R`따라서 $\mathrm{tr}A=3+(\alpha+\bar\alpha)=4$이고 $\det A=3\cdot\alpha\bar\alpha=3\cdot2=6$이다.`}
    ]}
  ],
  answer:R`고윳값 $3,\ \frac12\pm\frac{\sqrt7}2i$, $\mathrm{tr}A=4$, $\det A=6$`,
  half:[R`**$B$의 고윳값 $p(3),p(\alpha),p(\bar\alpha)$ 중 둘이 같다** (최소다항식 ↔ 서로 다른 고윳값 개수).`, R`**$\alpha+\bar\alpha=1$, $|\alpha|^2=2$** → tr $=4$, det $=6$.`],
  traps:[R`$p(\alpha)=11$인 경우를 따져서 **버리는 과정**도 써야 감점이 없어요.`, R`(다)에서 "$B$가 대각화가능"이라는 근거($A$가 서로 다른 고윳값 → 대각화가능)를 빼먹지 않기.`]
},

// ═══════════════════════════════════════
'2022a11': {
  kind:'서술형',
  title:R`$A\mathbf v_i=\lambda_i\mathbf v_i$ 세 개로 고윳값, $a_{11}+a_{12}+a_{13}$`,
  problem:R`3차 정사각행렬 $A=(a_{ij})$가
$$A\begin{bmatrix}1\\1\\2\end{bmatrix}=\begin{bmatrix}4\\4\\8\end{bmatrix},\quad A\begin{bmatrix}-1\\0\\1\end{bmatrix}=\begin{bmatrix}2\\0\\-2\end{bmatrix},\quad A\begin{bmatrix}1\\1\\0\end{bmatrix}=\begin{bmatrix}-2\\-2\\0\end{bmatrix}$$을 만족할 때, $A$의 고윳값(eigenvalue)을 모두 쓰시오. 또한, $a_{11}+a_{12}+a_{13}$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`우변이 각각 $4\mathbf v_1$, $-2\mathbf v_2$, $-2\mathbf v_3$ → 고윳값 $4,-2,-2$ (세 벡터가 일차독립이라 이게 전부). $a_{11}+a_{12}+a_{13}$은 $A(1,1,1)^T$의 첫 성분 → $(1,1,1)=\frac12\mathbf v_1+\frac12\mathbf v_3$ → $A(1,1,1)^T=(2,2,4)+(-1,-1,0)=(1,1,4)$ → $1$.`,
  flow:[
    {k:'calc', t:'(4,4,8) = 4v₁, (2,0,−2) = −2v₂, (−2,−2,0) = −2v₃', d:''},
    {k:'calc', t:'det[v₁ v₂ v₃] = −2 ≠ 0', d:'일차독립 → 고윳값 4, −2, −2'},
    {k:'thm',  t:'a₁₁ + a₁₂ + a₁₃ = (A(1,1,1)ᵀ)의 1성분', d:''},
    {k:'calc', t:'(1,1,1) = ½v₁ + 0·v₂ + ½v₃', d:''},
    {k:'goal', t:'A(1,1,1)ᵀ = (1,1,4) → 1', d:''}
  ],
  concepts:[C.eig, C.indepev],
  methods:[
    {name:'고유벡터로 분해', steps:[
      {t:'고윳값', b:R`$\mathbf v_1=(1,1,2)$, $\mathbf v_2=(-1,0,1)$, $\mathbf v_3=(1,1,0)$이라 하면 주어진 조건은 $A\mathbf v_1=4\mathbf v_1$, $A\mathbf v_2=-2\mathbf v_2$, $A\mathbf v_3=-2\mathbf v_3$이다. $\det\begin{pmatrix}1&-1&1\\1&0&1\\2&1&0\end{pmatrix}=-2\neq0$이므로 세 고유벡터는 기저를 이루고, 따라서 $A$의 고윳값은 중복을 포함하여 $4,-2,-2$이다.`},
      {t:'분해', b:R`$(1,1,1)=a\mathbf v_1+b\mathbf v_2+c\mathbf v_3$이라 하면 $a-b+c=1$, $a+c=1$, $2a+b=1$이므로 $b=0$, $a=c=\frac12$이다.`},
      {t:'답', b:R`따라서 $A(1,1,1)^T=\frac12(4,4,8)+\frac12(-2,-2,0)=(1,1,4)$이다. $A(1,1,1)^T$의 첫째 성분이 $a_{11}+a_{12}+a_{13}$이므로 그 값은 1이다.`,
       why:R`행렬에 $(1,1,1)^T$을 곱하면 각 행의 성분 합이 나와요. 그래서 "1행의 합"은 $A(1,1,1)^T$의 첫 성분.`}
    ]},
    {name:R`$A=PDP^{-1}$로 직접 구하기`, steps:[
      {t:'계산', b:R`$P=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]$, $D=\mathrm{diag}(4,-2,-2)$라 하면 $A=PDP^{-1}$이고, 이를 계산하면 1행은 $(1,-3,3)$이므로 합은 1이다. (계산량이 많으므로 시험에서는 앞의 분해 방법이 효율적이다.)`}
    ]}
  ],
  answer:R`고윳값 $4,-2,-2$, $a_{11}+a_{12}+a_{13}=1$`,
  half:[R`**세 식에서 고윳값 4, −2, −2** + 일차독립 언급.`, R`**$(1,1,1)=\frac12\mathbf v_1+\frac12\mathbf v_3$** → 1.`],
  traps:[R`고윳값을 "$4,-2$"로 중복 없이 쓰면 "모두"를 놓칠 수 있어요. 중복도 표기.`]
},

// ═══════════════════════════════════════
'2018b3': {
  kind:'서술형',
  title:R`$\mathbf v_1+\mathbf v_2,\mathbf v_1+\mathbf v_3,\mathbf v_2+\mathbf v_3$ 일차독립, $(A-kI)$로 $\det A$`,
  problem:R`실수체 $\mathbb{R}$ 위의 벡터공간 $\mathbb{R}^3$의 기저(basis) $\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$에 대하여 세 벡터 $\mathbf v_1+\mathbf v_2,\ \mathbf v_1+\mathbf v_3,\ \mathbf v_2+\mathbf v_3$이 일차독립임을 보이시오. 또 모든 성분이 실수인 $3\times3$ 행렬 $A$가
$$(A-I)(\mathbf v_1+\mathbf v_2)=\mathbf 0,\quad(A-2I)(\mathbf v_1+\mathbf v_3)=\mathbf 0,\quad(A-3I)(\mathbf v_2+\mathbf v_3)=\mathbf 0$$을 만족시킬 때, $A$의 행렬식(determinant) $\det(A)$의 값을 풀이 과정과 함께 쓰시오. (단, $I$는 $3\times3$ 단위행렬이다.) [4점]`,
  idea: R`일차결합을 0으로 두고 $\mathbf v_i$ 계수끼리 묶으면 연립방정식 → 자명해뿐. 그러면 세 벡터는 고윳값 $1,2,3$의 고유벡터이고 (일차독립이라) 이게 고윳값 전부 → $\det A=6$.`,
  flow:[
    {k:'calc', t:'a(v₁+v₂) + b(v₁+v₃) + c(v₂+v₃) = 0', d:'(a+b)v₁ + (a+c)v₂ + (b+c)v₃ = 0'},
    {k:'calc', t:'a+b = a+c = b+c = 0 → a = b = c = 0', d:'일차독립'},
    {k:'thm',  t:'(A − kI)w = 0, w ≠ 0 → k는 고윳값', d:'1, 2, 3'},
    {k:'goal', t:'det A = 1·2·3 = 6', d:''}
  ],
  concepts:[C.eig, C.indepev, C.trdet],
  methods:[
    {name:'계수 비교 + 고윳값', steps:[
      {t:'일차독립', b:R`$a(\mathbf v_1+\mathbf v_2)+b(\mathbf v_1+\mathbf v_3)+c(\mathbf v_2+\mathbf v_3)=\mathbf 0$이라 하면 $(a+b)\mathbf v_1+(a+c)\mathbf v_2+(b+c)\mathbf v_3=\mathbf 0$이다. $\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$은 기저이므로 일차독립이고, $a+b=a+c=b+c=0$이다. 세 식을 더하면 $a+b+c=0$이므로 $c=-(a+b)=0$이고, 같은 방법으로 $a=b=0$이다. 따라서 세 벡터는 일차독립이다. ∎`},
      {t:'고윳값', b:R`$\mathbf w_1=\mathbf v_1+\mathbf v_2$, $\mathbf w_2=\mathbf v_1+\mathbf v_3$, $\mathbf w_3=\mathbf v_2+\mathbf v_3$은 일차독립이므로 모두 $\mathbf 0$이 아니고, 주어진 조건에서 $A\mathbf w_1=\mathbf w_1$, $A\mathbf w_2=2\mathbf w_2$, $A\mathbf w_3=3\mathbf w_3$이다. 따라서 $A$의 고윳값은 $1,2,3$이다.`,
       why:R`$(A-kI)\mathbf w=\mathbf 0$은 '$A\mathbf w=k\mathbf w$'와 같은 말이에요. $\mathbf w\neq\mathbf 0$이 보장되어야 고유벡터라서 일차독립을 먼저 보였어요.`},
      {t:'행렬식', b:R`$3\times3$ 행렬 $A$의 고윳값이 $1,2,3$이므로 $\det A=1\cdot2\cdot3=6$이다. (또는 $P=[\mathbf w_1\ \mathbf w_2\ \mathbf w_3]$이 가역이고 $AP=P\,\mathrm{diag}(1,2,3)$이므로 $\det A=6$이다.)`}
    ]},
    {name:'행렬식으로 일차독립', steps:[
      {t:'계수행렬', b:R`$[\mathbf w_1\ \mathbf w_2\ \mathbf w_3]=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]\begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix}$이고 오른쪽 행렬의 행렬식은 $-2\neq0$이므로 가역이다. 따라서 $\mathbf w_1,\mathbf w_2,\mathbf w_3$은 일차독립이다.`}
    ]}
  ],
  answer:R`일차독립 (계수 비교), $\det A=6$`,
  half:[R`**$(a+b)\mathbf v_1+(a+c)\mathbf v_2+(b+c)\mathbf v_3=\mathbf 0$ → $a=b=c=0$**.`, R`**고윳값 $1,2,3$ → $\det A=6$**.`],
  traps:[R`일차독립을 먼저 보여야 "$\mathbf w_i\neq\mathbf 0$ → 고유벡터"가 정당해져요. 순서가 문제의 의도.`]
},

// ═══════════════════════════════════════
'2015a4': {
  kind:'기입형',
  title:R`$(1,2,3)$ 축 둘레 $180^\circ$ 회전행렬의 특성다항식`,
  problem:R`좌표공간 $\mathbb{R}^3$에서 원점과 점 $(1,2,3)$을 지나는 직선을 회전축으로 하여 $180^\circ$ 회전이동하는 변환을 $T$라 하자. 벡터 $(x,y,z)$에 대하여 $T(x,y,z)=A\begin{bmatrix}x\\y\\z\end{bmatrix}$가 되는 행렬 $A$의 특성다항식(고유다항식, characteristic polynomial)을 구하시오. [2점]`,
  idea: R`축 방향 벡터는 그대로(고윳값 1), 축에 수직인 평면의 벡터는 $180^\circ$ 돌아 반대 방향(고윳값 $-1$, 2개). 특성다항식 $(\lambda-1)(\lambda+1)^2=\lambda^3+\lambda^2-\lambda-1$. 축이 $(1,2,3)$인 건 답에 영향 없어요.`,
  flow:[
    {k:'thm',  t:'축 방향 (1,2,3): T(v) = v', d:'고윳값 1'},
    {k:'thm',  t:'축에 수직인 평면(2차원): T(w) = −w', d:'고윳값 −1 (중복 2)'},
    {k:'goal', t:'(λ − 1)(λ + 1)² = λ³ + λ² − λ − 1', d:''}
  ],
  concepts:[C.rot, C.eig],
  methods:[
    {name:'기하적 고윳값', steps:[
      {t:'고윳값', b:R`$\mathbf v=(1,2,3)$이라 하면 회전축 위의 점은 움직이지 않으므로 $A\mathbf v=\mathbf v$이다. 축에 수직인 벡터 $\mathbf w$는 $180^\circ$ 회전하면 $-\mathbf w$가 되므로 $A\mathbf w=-\mathbf w$이고, 축에 수직인 평면은 2차원이므로 고윳값 $-1$의 중복도는 2이다.`,
       why:R`회전을 행렬로 직접 구하면 계산이 길어요. 고윳값은 '변환 후에도 방향이 그대로인 벡터'라서 그림으로 바로 알 수 있어요: 축은 그대로(1), 수직 방향은 뒤집힘($-1$).`},
      {t:'특성다항식', b:R`따라서 특성다항식은 $\det(\lambda I-A)=(\lambda-1)(\lambda+1)^2=\lambda^3+\lambda^2-\lambda-1$이다.`}
    ]},
    {name:'행렬 공식', steps:[
      {t:R`$A=2\mathbf n\mathbf n^T-I$`, b:R`(검산) 단위벡터 $\mathbf n=\frac{(1,2,3)}{\sqrt{14}}$에 대하여 $A=2\mathbf n\mathbf n^T-I$이다. $\mathrm{tr}A=2|\mathbf n|^2-3=-1$, $\det A=1$이므로 고윳값의 합은 $-1$, 곱은 $1$로 $1,-1,-1$과 일치한다.`}
    ]}
  ],
  answer:R`$\lambda^3+\lambda^2-\lambda-1$`,
  check:[R`정의를 $\det(A-\lambda I)$로 쓰면 $-\lambda^3-\lambda^2+\lambda+1$ — 부호만 다름. 시험지 정답은 최고차 계수 1인 형태.`],
  traps:[R`$(1,2,3)$을 써서 행렬 $A$를 직접 계산하려다 시간 낭비. 고윳값만 있으면 충분해요.`]
},

// ═══════════════════════════════════════
'2023a9': {
  kind:'서술형',
  title:R`$L(x_1,x_2,x_3)$의 기저 $\alpha=\{(1,1,1),(0,1,1),(1,0,1)\}$ 행렬표현과 대각화 판별`,
  problem:R`실수체 $\mathbb{R}$ 위의 벡터공간 $\mathbb{R}^3$에 대하여 선형변환 $L:\mathbb{R}^3\to\mathbb{R}^3$을
$$L(x_1,x_2,x_3)=(x_1-2x_2+x_3,\ x_2-x_3,\ -x_2+x_3)$$으로 정의하고, $\mathbb{R}^3$의 순서 기저(ordered basis) $\alpha$를
$$\alpha=\{(1,1,1),(0,1,1),(1,0,1)\}$$이라 하자. 순서 기저 $\alpha$에 대한 $L$의 행렬 $[L]_\alpha$를 풀이 과정과 함께 쓰시오. 또한 $[L]_\alpha$가 대각화가능인지 판별하고 그 이유를 쓰시오. [4점]`,
  idea: R`기저 벡터를 넣어 $L(\mathbf v_1)=\mathbf 0$, $L(\mathbf v_2)=(-1,0,0)=-\mathbf v_1+\mathbf v_2$, $L(\mathbf v_3)=(2,-1,1)=-\mathbf v_2+2\mathbf v_3$ → 열로 세우면 상삼각행렬, 대각성분 $0,1,2$가 모두 달라 대각화가능.`,
  flow:[
    {k:'calc', t:'L(v₁) = L(1,1,1) = (0,0,0)', d:'1열 (0,0,0)'},
    {k:'calc', t:'L(v₂) = (−1,0,0) = −v₁ + v₂', d:'2열 (−1,1,0)'},
    {k:'calc', t:'L(v₃) = (2,−1,1) = −v₂ + 2v₃', d:'3열 (0,−1,2)'},
    {k:'thm',  t:'상삼각 → 고윳값 = 대각성분 0, 1, 2', d:'서로 다름'},
    {k:'goal', t:'대각화가능', d:''}
  ],
  concepts:[C.matrep, C.diagcrit, C.indepev],
  methods:[
    {name:'기저 벡터 대입', steps:[
      {t:'1열', b:R`$[L]_\alpha$의 각 열은 기저 벡터의 상을 $\alpha$에 대한 좌표로 나타낸 것이다. $L(1,1,1)=(1-2+1,\ 1-1,\ -1+1)=(0,0,0)$이므로 1열은 $(0,0,0)$이다.`},
      {t:'2열', b:R`$L(0,1,1)=(-1,0,0)$이다. $a(1,1,1)+b(0,1,1)+c(1,0,1)=(-1,0,0)$에서 $a+c=-1$, $a+b=0$, $a+b+c=0$이므로 $c=0$, $a=-1$, $b=1$이고, 2열은 $(-1,1,0)$이다.`,
       why:R`행렬표현의 각 열은 '기저 벡터의 상을 같은 기저로 나타낸 좌표'예요. 표준좌표를 그대로 쓰면 다른 기저에 대한 행렬이 되어 버려요.`},
      {t:'3열', b:R`$L(1,0,1)=(2,-1,1)$이다. $a+c=2$, $a+b=-1$, $a+b+c=1$에서 $c=2$, $a=0$, $b=-1$이므로 3열은 $(0,-1,2)$이다.`},
      {t:'행렬', b:R`따라서
$$[L]_\alpha=\begin{pmatrix}0&-1&0\\0&1&-1\\0&0&2\end{pmatrix}$$이다.`},
      {t:'대각화', b:R`$[L]_\alpha$는 상삼각행렬이므로 고윳값은 대각성분 $0,1,2$이다. $3\times3$ 행렬이 서로 다른 고윳값 3개를 가지면 그 고유벡터 3개는 일차독립이므로, $L$은 **대각화가능**하다.`}
    ]},
    {name:R`$P^{-1}AP$로 (검산)`, steps:[
      {t:'표준행렬', b:R`(검산) 표준행렬 $A=\begin{pmatrix}1&-2&1\\0&1&-1\\0&-1&1\end{pmatrix}$와 $P=\begin{pmatrix}1&0&1\\1&1&0\\1&1&1\end{pmatrix}$에 대하여 $P^{-1}AP$를 계산하면 위와 같다. 닮은 행렬은 고윳값이 같으므로 $A$의 고윳값도 $0,1,2$이다.`}
    ]}
  ],
  answer:R`$[L]_\alpha=\begin{pmatrix}0&-1&0\\0&1&-1\\0&0&2\end{pmatrix}$, 서로 다른 고윳값 $0,1,2$ → 대각화가능`,
  half:[R`**$[L]_\alpha$ 세 열** (각 $L(\mathbf v_j)$의 $\alpha$-좌표).`, R`**상삼각 → 고윳값 0, 1, 2 서로 다름 → 대각화가능**.`],
  traps:[R`$L(\mathbf v_j)$를 표준좌표 그대로 열에 쓰는 실수 — 반드시 $\alpha$로 다시 나타내야 해요.`, R`고윳값 0이 있다고 대각화 불가라고 착각하지 않기(가역성과 대각화는 별개).`]
},

// ═══════════════════════════════════════
'2021b6': {
  kind:'서술형',
  title:R`$A=\begin{pmatrix}3&2&2\\0&3&1\\0&-2&0\end{pmatrix}$의 $PDP^{-1}$과 $(A^n)_{23}$`,
  problem:R`행렬 $A=\begin{pmatrix}3&2&2\\0&3&1\\0&-2&0\end{pmatrix}$에 대하여 $A=PDP^{-1}$을 만족하는 행렬 $D=\begin{pmatrix}d_1&0&0\\0&d_2&0\\0&0&d_3\end{pmatrix}$와 가역행렬 $P$를 풀이 과정과 함께 쓰시오. 또한 행렬 $A^n$의 2행 3열의 성분을 구하시오. (단, $d_1\le d_2\le d_3$이고 $n$은 자연수이다.) [4점]`,
  idea: R`1열 전개로 $\det(A-\lambda I)=(3-\lambda)(\lambda^2-3\lambda+2)$ → 고윳값 $1,2,3$. 고유벡터 $(1,1,-2),(0,-1,1),(1,0,0)$. $(A^n)_{23}$은 $A^n\mathbf e_3$의 2성분: $\mathbf e_3=-\mathbf v_1-\mathbf v_2+\mathbf v_3$ → 2성분 $-1+2^n$.`,
  flow:[
    {k:'calc', t:'det(A − λI) = (3 − λ)(λ − 1)(λ − 2)', d:'1열 전개'},
    {k:'calc', t:'λ = 1: (1,1,−2), λ = 2: (0,−1,1), λ = 3: (1,0,0)', d:''},
    {k:'calc', t:'D = diag(1,2,3), P = [v₁ v₂ v₃]', d:''},
    {k:'calc', t:'e₃ = −v₁ − v₂ + v₃', d:''},
    {k:'goal', t:'Aⁿe₃의 2성분 = −1 + 2ⁿ', d:''}
  ],
  concepts:[C.eig, C.diagcrit, C.power],
  methods:[
    {name:'고유벡터 분해', steps:[
      {t:'고윳값', b:R`1열을 따라 전개하면
$$\det(A-\lambda I)=(3-\lambda)\begin{vmatrix}3-\lambda&1\\-2&-\lambda\end{vmatrix}=(3-\lambda)(\lambda^2-3\lambda+2)=(3-\lambda)(\lambda-1)(\lambda-2)$$이므로 고윳값은 $1,2,3$이다.`},
      {t:'고유벡터', b:R`$\lambda=1$일 때 $(A-I)\mathbf x=\mathbf 0$은 $2x+2y+2z=0$, $2y+z=0$이므로 고유벡터는 $(1,1,-2)$이다. $\lambda=2$일 때 $x+2y+2z=0$, $y+z=0$에서 $x=0$이므로 $(0,-1,1)$이다. $\lambda=3$일 때 $2y+2z=0$, $z=0$이므로 $(1,0,0)$이다.`},
      {t:R`$P,D$`, b:R`고윳값이 서로 다르므로 고유벡터들은 일차독립이고, 따라서
$$D=\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix},\quad P=\begin{pmatrix}1&0&1\\1&-1&0\\-2&1&0\end{pmatrix}$$로 놓으면 $A=PDP^{-1}$이다(각 열의 상수배는 자유이다).`},
      {t:R`$(A^n)_{23}$`, b:R`$(A^n)_{23}$은 $A^n\mathbf e_3$의 둘째 성분이다. $\mathbf e_3=a\mathbf v_1+b\mathbf v_2+c\mathbf v_3$이라 하면 둘째 성분에서 $a-b=0$, 셋째 성분에서 $-2a+b=1$이므로 $a=b=-1$이고, 첫째 성분에서 $a+c=0$이므로 $c=1$이다. 따라서
$$A^n\mathbf e_3=-1^n\mathbf v_1-2^n\mathbf v_2+3^n\mathbf v_3$$이고, 그 둘째 성분은 $-1-2^n\cdot(-1)+0=2^n-1$이다.`,
       why:R`$A^n$ 전체를 구하려면 $P^{-1}$까지 계산해야 해요. 성분 하나만 필요할 땐 해당 열 $\mathbf e_3$을 분해하는 게 훨씬 빨라요.`}
    ]},
    {name:'귀납 확인', steps:[
      {t:'n = 1, 2', b:R`(검산) $n=1$이면 $2^1-1=1=a_{23}$이다. $A^2$의 $(2,3)$ 성분은 $(0,3,1)\cdot(2,1,0)=3$이고 $2^2-1=3$이다.`}
    ]}
  ],
  answer:R`$D=\mathrm{diag}(1,2,3)$, $P=\begin{pmatrix}1&0&1\\1&-1&0\\-2&1&0\end{pmatrix}$, $(A^n)_{23}=2^n-1$`,
  half:[R`**고윳값 1, 2, 3과 고유벡터 → $P,D$**.`, R`**$(A^n)_{23}=2^n-1$** (분해 또는 $PD^nP^{-1}$).`],
  traps:[R`다른 해설과 $P$의 열 부호가 달라도(예: $(0,1,-1)$ vs $(0,-1,1)$) **상수배면 같은 답**이에요. 답안에 \"각 열은 0이 아닌 상수배 가능\" 한 줄 추가 권장.`, R`$d_1\le d_2\le d_3$ 순서에 맞춰 $P$의 열 순서도 맞추기.`, R`$P$는 유일하지 않아요(각 열 상수배). 채점은 $AP=PD$와 가역성이면 OK.`]
},

// ═══════════════════════════════════════
'2020b6': {
  kind:'서술형',
  title:R`상삼각 $A=\begin{pmatrix}5&3&-3\\0&1&-2\\0&0&-1\end{pmatrix}$의 고윳값과 $[T]_B$가 대각인 기저 $B$`,
  problem:R`행렬 $A=\begin{pmatrix}5&3&-3\\0&1&-2\\0&0&-1\end{pmatrix}$의 고윳값을 모두 구하시오. 또한 선형변환 $T:\mathbb{R}^3\to\mathbb{R}^3$을 $T(\mathbf x)=A\mathbf x$라 할 때, $\mathbb{R}^3$의 기저 $B$에 대한 $T$의 행렬표현 $[T]_B$이 대각행렬이 되도록 하는 기저 $B$를 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`상삼각 → 고윳값 $5,1,-1$ (서로 다름). $[T]_B$가 대각 ⟺ $B$가 고유벡터로 이루어진 기저. 고유벡터 $(1,0,0)$, $(-3,4,0)$, $(0,1,1)$.`,
  flow:[
    {k:'thm',  t:'상삼각 → 고윳값 = 대각성분 5, 1, −1', d:''},
    {k:'calc', t:'λ = 5: (1,0,0)', d:''},
    {k:'calc', t:'λ = 1: 4x + 3y = 0, z = 0 → (−3,4,0)', d:''},
    {k:'calc', t:'λ = −1: y − z = 0, 6x + 3y − 3z = 0 → (0,1,1)', d:''},
    {k:'goal', t:'B = {(1,0,0), (−3,4,0), (0,1,1)}', d:'[T]_B = diag(5,1,−1)'}
  ],
  concepts:[C.eig, C.matrep, C.diagcrit],
  methods:[
    {name:'고유벡터 기저', steps:[
      {t:'고윳값', b:R`$A$는 상삼각행렬이므로 $\det(A-\lambda I)=(5-\lambda)(1-\lambda)(-1-\lambda)$이고, 고윳값은 $5,1,-1$이다.`},
      {t:'고유벡터', b:R`$\lambda=5$일 때 $\begin{pmatrix}0&3&-3\\0&-4&-2\\0&0&-6\end{pmatrix}\mathbf x=\mathbf 0$에서 $y=z=0$이므로 고유벡터는 $(1,0,0)$이다. $\lambda=1$일 때 $4x+3y-3z=0$, $-2z=0$이므로 $z=0$, $4x=-3y$이고 $(-3,4,0)$이다. $\lambda=-1$일 때 $6x+3y-3z=0$, $2y-2z=0$이므로 $y=z$, $x=0$이고 $(0,1,1)$이다.`},
      {t:'기저', b:R`서로 다른 고윳값에 대한 고유벡터는 일차독립이므로 $B=\{(1,0,0),(-3,4,0),(0,1,1)\}$은 $\mathbb R^3$의 기저이다. 각 기저 벡터에 대하여 $T(\mathbf b_j)=\lambda_j\mathbf b_j$이므로 $[T]_B=\mathrm{diag}(5,1,-1)$로 대각행렬이다.`,
       why:R`$[T]_B$의 $j$열 = $T(\mathbf b_j)$의 $B$-좌표. $\mathbf b_j$가 고유벡터면 좌표가 $(0,..,\lambda_j,..,0)$이라 대각행렬이 돼요.`}
    ]}
  ],
  answer:R`고윳값 $5,1,-1$; $B=\{(1,0,0),(-3,4,0),(0,1,1)\}$ (각 벡터 상수배 가능)`,
  half:[R`**고윳값 5, 1, −1** (상삼각).`, R`**고유벡터 세 개 = 기저 $B$** + 이유(고유벡터 기저 ⟺ 대각).`],
  traps:[R`다른 해설과 벡터 부호가 달라도(예: $(3,-4,0)$ vs $(-3,4,0)$) **상수배면 같은 기저 조건**을 만족해요.`, R`$\lambda=-1$에서 $x$를 빼먹기 쉬워요: $6x+3y-3z=0$에 $y=z$ 넣으면 $x=0$.`]
},

// ═══════════════════════════════════════
'2026a9': {
  kind:'서술형',
  title:R`$A$의 고윳값(두 고유벡터 + $\det=800$), $AB=2\det(B)I$인 대칭 $B$의 고윳값과 정규직교 고유기저`,
  problem:R`모든 성분이 실수인 $3\times3$ 행렬 $A$가
$$A\begin{pmatrix}1\\2\\2\end{pmatrix}=\begin{pmatrix}4\\8\\8\end{pmatrix},\quad A\begin{pmatrix}2\\-2\\1\end{pmatrix}=\begin{pmatrix}20\\-20\\10\end{pmatrix},\quad\det(A)=800$$을 만족시킬 때, $A$의 모든 고윳값(eigenvalue)을 구하시오.
또한 가역 대칭행렬(symmetric matrix) $B$가
$$AB=2\det(B)I,\qquad\mathrm{tr}(B)<0$$을 만족시킬 때, $B$의 모든 고윳값과, $B$의 고유벡터(eigenvector)로 구성된 $\mathbb{R}^3$의 정규 직교 기저(orthonormal basis)를 풀이 과정과 함께 쓰시오. (단, $\det(M)$은 행렬 $M$의 행렬식(determinant), $\mathrm{tr}(M)$은 $M$의 대각합(trace)이고, $I$는 $3\times3$ 단위행렬이다.) [4점]`,
  idea: R`$A$: 고윳값 4, 10, 그리고 $\det$로 $\frac{800}{40}=20$. $d=\det B$라 두면 $B=2dA^{-1}$ → $B$의 고윳값 $\frac{2d}4,\frac{2d}{10},\frac{2d}{20}$ = $\frac d2,\frac d5,\frac d{10}$. 곱 $=d$ → $d^2=100$, $\mathrm{tr}<0$ → $d=-10$ → $-5,-2,-1$. $B$ 대칭 → 고유벡터 직교 → 셋째는 외적 $(2,1,-2)$.`,
  flow:[
    {k:'calc', t:'A(1,2,2) = 4(1,2,2), A(2,−2,1) = 10(2,−2,1)', d:'고윳값 4, 10'},
    {k:'calc', t:'det A = 4·10·λ₃ = 800 → λ₃ = 20', d:''},
    {k:'thm',  t:'B = 2d·A⁻¹ (d = det B)', d:'고윳값 2d/λ, 고유벡터 공유'},
    {k:'calc', t:'(d/2)(d/5)(d/10) = d → d² = 100', d:'tr < 0 → d = −10'},
    {k:'calc', t:'B의 고윳값 −5, −2, −1', d:''},
    {k:'thm',  t:'B 대칭, 서로 다른 고윳값 → 고유벡터 직교', d:'셋째 = (1,2,2) × (2,−2,1) ∥ (2,1,−2)'},
    {k:'goal', t:'{(1,2,2)/3, (2,−2,1)/3, (2,1,−2)/3}', d:''}
  ],
  concepts:[C.eig, C.trdet, C.invev, C.spectral, C.cross],
  methods:[
    {name:R`$B=2dA^{-1}$`, steps:[
      {t:R`$A$의 고윳값`, b:R`$(4,8,8)=4(1,2,2)$, $(20,-20,10)=10(2,-2,1)$이므로 4와 10은 $A$의 고윳값이다. 나머지 고윳값을 $\lambda_3$이라 하면 $\det A=4\cdot10\cdot\lambda_3=800$이므로 $\lambda_3=20$이다. 따라서 $A$의 고윳값은 $4,10,20$이다.`},
      {t:R`$B$와 $A$의 관계`, b:R`$d=\det B$라 하면 $B$가 가역이므로 $d\neq0$이고, $AB=2dI$에서 $B=2dA^{-1}$이다. $A\mathbf v=\lambda\mathbf v$이면 $B\mathbf v=\frac{2d}\lambda\mathbf v$이므로 $B$의 고윳값은 $\frac d2,\frac d5,\frac d{10}$이고, 고유벡터는 $A$와 같다.`},
      {t:R`$d$ 정하기`, b:R`$\det B=\frac d2\cdot\frac d5\cdot\frac d{10}=\frac{d^3}{100}=d$이므로 $d^2=100$, 즉 $d=\pm10$이다. 주어진 조건에서 $\mathrm{tr}B=\frac{4d}5<0$이므로 $d=-10$이고, $B$의 고윳값은 $-5,-2,-1$이다.`},
      {t:'정규직교 기저', b:R`$B$는 대칭행렬이고 고윳값이 모두 다르므로 고유벡터들은 서로 직교한다. 실제로 $(1,2,2)\cdot(2,-2,1)=0$이다. 셋째 고유벡터(고윳값 $-1$, $A$의 고윳값 20에 대응)는 두 벡터에 모두 수직이므로 $(1,2,2)\times(2,-2,1)=(6,3,-6)\parallel(2,1,-2)$이다. 세 벡터의 길이가 모두 3이므로 정규직교 기저는
$$\left\{\tfrac13(1,2,2),\ \tfrac13(2,-2,1),\ \tfrac13(2,1,-2)\right\}$$이다.`,
       why:R`$A$가 대칭이라는 조건은 없지만, $B$가 대칭이므로 $B$의 고유벡터(= $A$의 고유벡터)가 서로 수직이에요. 그래서 셋째 방향은 외적 하나로 정해져요.`}
    ]}
  ],
  answer:R`$A$: $4,10,20$. $B$: $-5,-2,-1$, 정규직교 기저 $\left\{\frac13(1,2,2),\frac13(2,-2,1),\frac13(2,1,-2)\right\}$`,
  half:[R`**$A$의 고윳값 4, 10, 20** (det으로 셋째).`, R`**$B=2dA^{-1}$ → $d^3/100=d$, tr<0 → $-5,-2,-1$** + 외적으로 셋째 고유벡터.`],
  traps:[R`$d=+10$도 $d^2=100$을 만족해요. **tr<0 조건으로 버리는 과정**을 꼭 쓰기.`, R`정규직교: 길이 1로 나누는 것(÷3) 빠뜨리지 않기.`]
},

// ═══════════════════════════════════════
'2025a8': {
  kind:'서술형',
  title:R`대칭 $A$: $\det A=32$, $\mathrm{Null}(A^{-1}-\frac12I)=\langle(1,-2,1),(1,2,-3)\rangle$ → $D=P^TAP$`,
  problem:R`모든 성분이 실수인 $3\times3$ 대칭행렬(symmetric matrix) $A$가 다음 <조건>을 만족시킨다.
<조건>
(가) 행렬 $A$의 행렬식(determinant)은 32이다.
(나) 행렬 $A^{-1}-\frac12I$의 영공간(null space)은 두 벡터 $(1,-2,1)$, $(1,2,-3)$으로 생성된다.
대각행렬(diagonal matrix) $D=(d_{ij})$와 직교행렬(orthogonal matrix) $P$가 $D=P^TAP$를 만족시킬 때, $D$와 $P$를 각각 풀이 과정과 함께 쓰시오. (단, $A^{-1}$은 $A$의 역행렬, $I$는 $3\times3$ 단위행렬, $P^T$는 $P$의 전치행렬(transpose matrix)이고 $d_{11}\le d_{22}\le d_{33}$이다.) [4점]`,
  idea: R`(나) → $A^{-1}$의 고윳값 $\frac12$의 고유공간이 2차원 → $A$의 고윳값 2 (중복 2). (가) → 셋째 $=\frac{32}{4}=8$. 8의 고유벡터는 2의 고유공간에 수직 → 외적 $(1,1,1)$. 2의 고유공간은 그람–슈미트로 $(1,-2,1),(1,0,-1)$. $D=\mathrm{diag}(2,2,8)$.`,
  flow:[
    {k:'thm',  t:'Null(A⁻¹ − ½I) = A의 고윳값 2의 고유공간 (2차원)', d:''},
    {k:'calc', t:'det A = 2·2·λ₃ = 32 → λ₃ = 8', d:'2의 공간이 정확히 2차원이라 λ₃ ≠ 2'},
    {k:'calc', t:'(1,−2,1) × (1,2,−3) = (4,4,4) ∥ (1,1,1)', d:'8의 고유벡터'},
    {k:'calc', t:'그람–슈미트: (1,2,−3) + (1,−2,1) = (2,0,−2) ∥ (1,0,−1)', d:''},
    {k:'goal', t:'D = diag(2,2,8), P = [(1,−2,1)/√6, (1,0,−1)/√2, (1,1,1)/√3]', d:''}
  ],
  concepts:[C.invev, C.spectral, C.gs, C.cross, C.trdet],
  methods:[
    {name:'고유공간 → 정규직교', steps:[
      {t:'고윳값', b:R`$A^{-1}-\frac12I$의 양변에 $A$를 곱하면 $\frac12(2I-A)$이므로 $\mathrm{Null}(A^{-1}-\frac12I)=\mathrm{Null}(A-2I)$이다. 두 생성 벡터는 일차독립이므로 2는 고윳값이고 그 고유공간은 2차원이다. $\det A=2\cdot2\cdot\lambda_3=32$이므로 나머지 고윳값은 $\lambda_3=8$이다. 따라서 $D=\mathrm{diag}(2,2,8)$이다.`},
      {t:'8의 고유벡터', b:R`$A$는 대칭행렬이므로 고윳값 8의 고유벡터는 고윳값 2의 고유공간에 수직이다. $(1,-2,1)\times(1,2,-3)=(4,4,4)$이므로 단위 고유벡터는 $\frac1{\sqrt3}(1,1,1)$이다.`},
      {t:'2의 고유공간 정규직교화', b:R`고윳값 2의 고유공간을 그람–슈미트 과정으로 정규직교화한다. $\mathbf v_1=(1,-2,1)$, $\mathbf v_2=(1,2,-3)$이라 하면 $\mathbf v_2\cdot\mathbf v_1=-6$, $|\mathbf v_1|^2=6$이므로 $\mathbf w_2=\mathbf v_2-\frac{-6}6\mathbf v_1=(2,0,-2)$이다. 따라서 정규직교 기저는 $\frac1{\sqrt6}(1,-2,1)$, $\frac1{\sqrt2}(1,0,-1)$이다.`,
       why:R`직교행렬 $P$의 열은 서로 수직이고 길이가 1이어야 해요. 같은 고유공간 안의 두 벡터는 자동으로 수직이 아니라서 그람–슈미트로 수직으로 만들어요.`},
      {t:R`$P$`, b:R`따라서
$$P=\begin{pmatrix}\frac1{\sqrt6}&\frac1{\sqrt2}&\frac1{\sqrt3}\\-\frac2{\sqrt6}&0&\frac1{\sqrt3}\\\frac1{\sqrt6}&-\frac1{\sqrt2}&\frac1{\sqrt3}\end{pmatrix}$$이다. (앞의 두 열은 고윳값 2의 고유공간의 어떤 정규직교 기저여도 되고, 각 열의 부호도 자유이다.)`}
    ]},
    {name:'검산', steps:[
      {t:R`$A$ 복원`, b:R`(검산) $PDP^T=\begin{pmatrix}4&2&2\\2&4&2\\2&2&4\end{pmatrix}$는 대칭이고 $\det=32$이며 $A(1,1,1)^T=8(1,1,1)^T$이다.`}
    ]}
  ],
  answer:R`$D=\mathrm{diag}(2,2,8)$, $P=\left[\frac1{\sqrt6}(1,-2,1)^T\ \ \frac1{\sqrt2}(1,0,-1)^T\ \ \frac1{\sqrt3}(1,1,1)^T\right]$`,
  half:[R`**(나) → 고윳값 2 (2차원), (가) → 8** → $D=\mathrm{diag}(2,2,8)$.`, R`**외적 $(1,1,1)$ + 그람–슈미트 $(1,0,-1)$** → $P$.`],
  traps:[R`$(1,-2,1)$과 $(1,2,-3)$은 **수직이 아니에요** ($-6$). 그대로 정규화만 하면 $P$가 직교행렬이 안 돼요.`, R`(나)의 $\frac12$을 $A$의 고윳값으로 착각 → 역수 2가 맞아요.`]
},

// ═══════════════════════════════════════
'2019a13': {
  kind:'서술형',
  title:R`$T_k=\mathrm{proj}_{W_{12}}+\mathrm{proj}_{W_{13}}+kI$: 비가역인 $k$, 랭크 2인 $k$`,
  problem:R`3차원 유클리드 내적 공간 $\mathbb{R}^3$의 세 벡터 $\mathbf v_1=(1,0,0)$, $\mathbf v_2=(1,1,1)$, $\mathbf v_3=(0,-1,1)$에 대하여, 두 벡터 $\mathbf v_1,\mathbf v_2$로 생성된 부분공간을 $W_{12}$라 하고 두 벡터 $\mathbf v_1,\mathbf v_3$으로 생성된 부분공간을 $W_{13}$이라 하자. $\mathbb{R}^3$의 벡터 $\mathbf u$에 대하여 부분공간 $W$ 위로의 $\mathbf u$의 정사영(orthogonal projection)을 $\mathrm{proj}_W\mathbf u$라 하고, 실수 $k$에 대하여 선형변환 $T_k:\mathbb{R}^3\to\mathbb{R}^3$을
$$T_k(\mathbf u)=\mathrm{proj}_{W_{12}}\mathbf u+\mathrm{proj}_{W_{13}}\mathbf u+k\mathbf u$$로 정의하자. $T_k$의 역변환(inverse transformation)이 존재하지 않도록 하는 모든 $k$의 값을 풀이 과정과 함께 쓰시오. 또한 $T_k$의 랭크(계수, 계급수, 유효차수, rank)가 2인 $k$의 값을 구하시오. (단, 두 벡터 $\mathbf u_1=(a_1,a_2,a_3)$, $\mathbf u_2=(b_1,b_2,b_3)$의 유클리드 내적은 $\mathbf u_1\cdot\mathbf u_2=\sum a_ib_i$이다.) [4점]`,
  idea: R`$\mathbf v_2$에서 $\mathbf v_1$ 성분을 빼면 $(0,1,1)$ → $W_{12}=\langle\mathbf e_1,(0,1,1)\rangle$ (직교기저). $W_{13}=\langle\mathbf e_1,(0,-1,1)\rangle$ (이미 직교). $(0,1,1)\perp(0,-1,1)$이라 두 정사영의 합 $=2P_{\mathbf e_1}+P_{yz\text{평면}}=\mathrm{diag}(2,1,1)$. $T_k=\mathrm{diag}(2+k,1+k,1+k)$ → 비가역 $k=-2,-1$, 랭크 2는 $k=-2$.`,
  flow:[
    {k:'calc', t:'W₁₂ = ⟨e₁, (0,1,1)⟩, W₁₃ = ⟨e₁, (0,−1,1)⟩', d:'직교기저로 바꾸기'},
    {k:'calc', t:'proj_W₁₂ + proj_W₁₃ = 2P_e₁ + P_(0,1,1) + P_(0,−1,1)', d:''},
    {k:'thm',  t:'(0,1,1) ⊥ (0,−1,1) → 두 정사영 합 = yz평면 정사영', d:''},
    {k:'calc', t:'T_k = diag(2 + k, 1 + k, 1 + k)', d:''},
    {k:'goal', t:'비가역: k = −2, −1 / 랭크 2: k = −2', d:'k = −1이면 랭크 1'}
  ],
  concepts:[C.proj, C.gs, C.rank],
  methods:[
    {name:'직교기저로 정사영 분해', steps:[
      {t:'직교기저', b:R`$\mathbf e_1=\mathbf v_1$이고 $\mathbf v_2-(\mathbf v_2\cdot\mathbf e_1)\mathbf e_1=(0,1,1)$이므로 $W_{12}$는 직교기저 $\{\mathbf e_1,\mathbf a\}$, $\mathbf a=(0,1,1)$을 가진다. 또 $\mathbf v_1\cdot\mathbf v_3=0$이므로 $W_{13}$은 직교기저 $\{\mathbf e_1,\mathbf b\}$, $\mathbf b=(0,-1,1)$을 가진다.`},
      {t:'정사영 합', b:R`직교기저를 이용하면 $\mathrm{proj}_{W_{12}}+\mathrm{proj}_{W_{13}}=2P_{\mathbf e_1}+P_{\mathbf a}+P_{\mathbf b}$이다. $\mathbf a\perp\mathbf b$이고 두 벡터가 $yz$평면을 생성하므로 $P_{\mathbf a}+P_{\mathbf b}=P_{yz}$이다. 따라서 표준행렬은 $2\,\mathrm{diag}(1,0,0)+\mathrm{diag}(0,1,1)=\mathrm{diag}(2,1,1)$이다.`},
      {t:R`$T_k$`, b:R`따라서 $[T_k]=\mathrm{diag}(2+k,\ 1+k,\ 1+k)$이고 $\det=(k+2)(k+1)^2$이다. 역변환이 없는 것은 $\det=0$, 즉 $k=-2$ 또는 $k=-1$인 경우이다. $k=-2$이면 $\mathrm{diag}(0,-1,-1)$로 랭크가 2이고, $k=-1$이면 $\mathrm{diag}(1,0,0)$으로 랭크가 1이다. 따라서 구하는 값은 $k=-2$이다.`,
       why:R`정사영 공식 $\frac{\mathbf u\cdot\mathbf w}{\mathbf w\cdot\mathbf w}\mathbf w$의 합은 **직교기저**에서만 성립해요. $\mathbf v_1,\mathbf v_2$는 수직이 아니라서 그대로 쓰면 틀려요.`}
    ]},
    {name:'고윳값으로', steps:[
      {t:'고유벡터', b:R`$\mathbf e_1\in W_{12}\cap W_{13}$이므로 두 정사영 모두 $\mathbf e_1$을 그대로 두고, 고윳값은 2이다. $\mathbf a$는 $W_{12}$로의 정사영에서 그대로이고 $W_{13}$으로의 정사영에서 0이므로 고윳값은 1이며, $\mathbf b$도 마찬가지이다. 따라서 $T_k$의 고윳값은 $2+k,1+k,1+k$이다.`}
    ]}
  ],
  answer:R`역변환이 없는 $k=-2,\ -1$; 랭크 2인 $k=-2$`,
  half:[R`**직교기저로 바꿔 $[T_k]=\mathrm{diag}(2+k,1+k,1+k)$**.`, R`**$\det=0$ → $k=-2,-1$, 랭크 비교 → $k=-2$**.`],
  traps:[R`$k=-1$도 비가역이지만 랭크는 **1**이라 둘째 답에서 제외.`, R`$\mathbf v_1,\mathbf v_2$에 정사영 공식을 바로 쓰는 실수(직교 아님).`]
},

// ═══════════════════════════════════════
'2016b3': {
  kind:'서술형',
  title:R`반사변환 $T(\mathbf x)=\mathbf x-2(\mathbf x\cdot\mathbf u)\mathbf u$: 길이 보존, 기저 $\{(1,0),(1,1)\}$에 대한 $[T]_B$`,
  problem:R`2차원 유클리드 공간 $\mathbb{R}^2$의 단위벡터(unit vector) $\mathbf u$에 대하여 선형사상 $T:\mathbb{R}^2\to\mathbb{R}^2$을
$$T(\mathbf x)=\mathbf x-2(\mathbf x\cdot\mathbf u)\mathbf u$$로 정의하자. 모든 벡터 $\mathbf x$에 대하여 $\|T(\mathbf x)\|=\|\mathbf x\|$임을 보이시오. 또한 $\mathbf u=\left(\frac1{\sqrt2},\frac1{\sqrt2}\right)$일 때, $\mathbb{R}^2$의 기저(basis) $B=\{(1,0),(1,1)\}$에 대한 $T$의 행렬 $[T]_B$를 풀이 과정과 함께 쓰시오. (단, 두 벡터 $\mathbf x,\mathbf y$에 대하여 $\mathbf x\cdot\mathbf y$는 $\mathbf x$와 $\mathbf y$의 점곱(유클리드 내적, dot product, Euclidean inner product)이고, $\|\mathbf x\|$은 $\mathbf x$의 유클리드 노름(Euclidean norm)이다.) [4점]`,
  idea: R`$\|T\mathbf x\|^2=\|\mathbf x\|^2-4(\mathbf x\cdot\mathbf u)^2+4(\mathbf x\cdot\mathbf u)^2\|\mathbf u\|^2=\|\mathbf x\|^2$. $T(1,0)=(0,-1)=1\cdot(1,0)-1\cdot(1,1)$, $T(1,1)=(-1,-1)=-(1,1)$ → $[T]_B=\begin{pmatrix}1&0\\-1&-1\end{pmatrix}$.`,
  flow:[
    {k:'calc', t:'‖Tx‖² = (x − 2tu)·(x − 2tu), t = x·u', d:''},
    {k:'calc', t:'= ‖x‖² − 4t² + 4t²‖u‖² = ‖x‖²', d:'‖u‖ = 1'},
    {k:'calc', t:'T(1,0) = (0,−1) = (1,0) − (1,1)', d:'1열 (1, −1)'},
    {k:'calc', t:'T(1,1) = (−1,−1) = −(1,1)', d:'2열 (0, −1)'},
    {k:'goal', t:'[T]_B = (1 0 / −1 −1)', d:''}
  ],
  concepts:[C.reflect, C.matrep],
  methods:[
    {name:'내적 전개 + 기저 대입', steps:[
      {t:'길이 보존', b:R`$t=\mathbf x\cdot\mathbf u$라 하면 $\|\mathbf u\|=1$이므로
$$\|T\mathbf x\|^2=(\mathbf x-2t\mathbf u)\cdot(\mathbf x-2t\mathbf u)=\|\mathbf x\|^2-4t(\mathbf x\cdot\mathbf u)+4t^2\|\mathbf u\|^2=\|\mathbf x\|^2-4t^2+4t^2=\|\mathbf x\|^2$$이다. 노름은 음이 아니므로 $\|T\mathbf x\|=\|\mathbf x\|$이다. ∎`,
       why:R`길이를 비교할 때는 제곱한 $\|T\mathbf x\|^2=T\mathbf x\cdot T\mathbf x$를 전개하는 게 편해요. $\|\mathbf u\|=1$ 조건이 정확히 여기서 쓰여요.`},
      {t:'1열', b:R`$(1,0)\cdot\mathbf u=\frac1{\sqrt2}$이므로 $T(1,0)=(1,0)-2\cdot\frac1{\sqrt2}\left(\frac1{\sqrt2},\frac1{\sqrt2}\right)=(0,-1)$이다. $a(1,0)+b(1,1)=(0,-1)$에서 $b=-1$, $a=1$이므로 1열은 $(1,-1)$이다.`},
      {t:'2열', b:R`$(1,1)\cdot\mathbf u=\sqrt2$이므로 $T(1,1)=(1,1)-2\sqrt2\left(\frac1{\sqrt2},\frac1{\sqrt2}\right)=(-1,-1)=0\cdot(1,0)-1\cdot(1,1)$이고, 2열은 $(0,-1)$이다.`},
      {t:'행렬', b:R`따라서
$$[T]_B=\begin{pmatrix}1&0\\-1&-1\end{pmatrix}$$이다.`}
    ]},
    {name:'검산: 표준행렬로', steps:[
      {t:R`$P^{-1}AP$`, b:R`(검산) 표준행렬은 $A=I-2\mathbf u\mathbf u^T=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$이고 $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$에 대하여 $P^{-1}AP=\begin{pmatrix}1&0\\-1&-1\end{pmatrix}$이다. 대각합 0, 행렬식 $-1$로 반사의 특징과 일치한다.`}
    ]}
  ],
  answer:R`$\|T\mathbf x\|^2=\|\mathbf x\|^2$ (전개); $[T]_B=\begin{pmatrix}1&0\\-1&-1\end{pmatrix}$`,
  half:[R`**$\|T\mathbf x\|^2$ 전개에서 $\|\mathbf u\|=1$ 사용**.`, R`**$T(1,0)$, $T(1,1)$을 $B$-좌표로 → 열**.`],
  traps:[R`$T(1,0)=(0,-1)$을 그대로 1열에 쓰는 실수 — $B$-좌표 $(1,-1)$로 바꿔야 해요.`]
},

// ═══════════════════════════════════════
'2017b3': {
  kind:'서술형',
  title:R`$V=\langle(1,2,2),(1,-1,2)\rangle$의 임의의 정규직교기저 좌표: $|a_{11}a_{22}-a_{12}a_{21}|$`,
  problem:R`3차원 유클리드 내적 공간 $\mathbb{R}^3$에서 두 벡터 $\mathbf v_1=(1,2,2)$, $\mathbf v_2=(1,-1,2)$로 생성된 부분공간을 $V$라 하자. $V$의 임의의 정규직교기저(orthonormal basis) $B=\{\mathbf u_1,\mathbf u_2\}$에 대하여 $B$에 의해 결정되는 네 실수 $a_{11},a_{12},a_{21},a_{22}$가 존재하여
$$\mathbf v_1=a_{11}\mathbf u_1+a_{12}\mathbf u_2,\qquad\mathbf v_2=a_{21}\mathbf u_1+a_{22}\mathbf u_2$$일 때, $|a_{11}a_{22}-a_{12}a_{21}|$의 값을 풀이 과정과 함께 쓰시오. (단, 두 벡터 $\mathbf u=(x_1,y_1,z_1)$, $\mathbf v=(x_2,y_2,z_2)$의 유클리드 내적은 $\mathbf u\cdot\mathbf v=x_1x_2+y_1y_2+z_1z_2$이다.) [4점]`,
  idea: R`정규직교기저라 내적 = 좌표의 내적. $M=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}$이면 $MM^T=\begin{pmatrix}\mathbf v_1\cdot\mathbf v_1&\mathbf v_1\cdot\mathbf v_2\\\mathbf v_2\cdot\mathbf v_1&\mathbf v_2\cdot\mathbf v_2\end{pmatrix}=\begin{pmatrix}9&3\\3&6\end{pmatrix}$ → $(\det M)^2=45$ → $3\sqrt5$. (= $\|\mathbf v_1\times\mathbf v_2\|$, 평행사변형 넓이)`,
  flow:[
    {k:'thm',  t:'정규직교 좌표: vᵢ·vₖ = (좌표)·(좌표)', d:'G = MMᵀ'},
    {k:'calc', t:'v₁·v₁ = 9, v₁·v₂ = 3, v₂·v₂ = 6', d:''},
    {k:'calc', t:'det G = 54 − 9 = 45 = (det M)²', d:''},
    {k:'goal', t:'|a₁₁a₂₂ − a₁₂a₂₁| = √45 = 3√5', d:'기저와 무관'}
  ],
  concepts:[C.gram, C.cross],
  methods:[
    {name:'그람 행렬', steps:[
      {t:'좌표와 내적', b:R`$\mathbf u_1,\mathbf u_2$는 정규직교이므로 $\mathbf v_i\cdot\mathbf v_k=a_{i1}a_{k1}+a_{i2}a_{k2}$이다. $M=(a_{ij})$, $G=(\mathbf v_i\cdot\mathbf v_k)$라 하면 이는 $MM^T=G$와 같다.`},
      {t:'계산', b:R`$\mathbf v_1\cdot\mathbf v_1=1+4+4=9$, $\mathbf v_1\cdot\mathbf v_2=1-2+4=3$, $\mathbf v_2\cdot\mathbf v_2=1+1+4=6$이므로 $\det G=9\cdot6-3^2=45$이다.`},
      {t:'답', b:R`$(\det M)^2=\det(MM^T)=\det G=45$이므로 $|a_{11}a_{22}-a_{12}a_{21}|=\sqrt{45}=3\sqrt5$이다. 이 값은 정규직교기저 $B$의 선택에 무관하다.`,
       why:R`"임의의 정규직교기저"인데 값이 하나로 정해진다는 건, 기저에 따라 변하지 않는 양(넓이)이라는 신호예요.`}
    ]},
    {name:'넓이(외적)', steps:[
      {t:'기하적 의미', b:R`(해석) $|\det M|$은 $V$ 안에서 $\mathbf v_1,\mathbf v_2$가 만드는 평행사변형의 넓이이다. $\mathbf v_1\times\mathbf v_2=(6,0,-3)$의 크기는 $\sqrt{45}=3\sqrt5$이다.`}
    ]},
    {name:'구체적 기저로', steps:[
      {t:'그람–슈미트', b:R`(검산) 그람–슈미트 과정으로 $\mathbf u_1=\frac13(1,2,2)$이고, $\mathbf v_2-\frac{3}{9}\mathbf v_1=\frac13(2,-5,4)$의 길이가 $\sqrt5$이므로 $\mathbf u_2=\frac1{3\sqrt5}(2,-5,4)$이다. 이때 $a_{11}=3$, $a_{12}=0$, $a_{21}=1$, $a_{22}=\sqrt5$이므로 $|3\sqrt5-0|=3\sqrt5$이다.`}
    ]}
  ],
  answer:R`$3\sqrt5$`,
  half:[R`**$MM^T=G$ (정규직교라 내적 = 좌표 내적)**.`, R`**$\det G=45$ → $3\sqrt5$** (또는 $\|\mathbf v_1\times\mathbf v_2\|$).`],
  traps:[R`$\det G=45$를 답으로 쓰는 실수 — 제곱근을 취해야 해요.`]
},

// ═══════════════════════════════════════
'2014a13': {
  kind:'기입형',
  title:R`[기입형 13번] $14ax^2+2a^2xy+14ay^2+x+y-1=0$을 45° 회전 → 초점이 $x$축인 쌍곡선이 되는 최소 자연수 $a$`,
  problem:R`(2014학년도 전공A 기입형 13번) 좌표평면 $\mathbb{R}^2$ 위에 곡선
$$C=\{(x,y)\in\mathbb{R}^2\mid$$ $$14ax^2+2a^2xy+14ay^2+x+y-1=0\}$$이 주어져 있다. 곡선 $C$를 원점을 중심으로 시계방향으로 $45^\circ$만큼 회전이동 했을 때, 초점이 $x$축에 있는 쌍곡선이 되는 자연수 $a$ 중에서 가장 작은 수를 구하시오. [2점]`,
  idea: R`행렬 $\begin{pmatrix}14a&a^2\\a^2&14a\end{pmatrix}$의 고윳값 $14a+a^2$ (방향 $(1,1)$), $14a-a^2$ (방향 $(1,-1)$). 시계방향 45° 회전이면 $(1,1)$ 방향이 $x$축. 새 식 $(14a+a^2)X^2+(14a-a^2)Y^2+\sqrt2X-1=0$. 쌍곡선 ⟺ $14a-a^2<0$ ⟺ $a>14$, 그리고 $X^2$ 계수가 양수라 주축이 $x$축. 최소 $a=15$.`,
  flow:[
    {k:'calc', t:'고윳값 14a ± a², 고유벡터 (1,1), (1,−1)', d:''},
    {k:'thm',  t:'시계방향 45°: (1,1) → x축 방향', d:'x + y = √2 X'},
    {k:'calc', t:'(14a + a²)X² + (14a − a²)Y² + √2X − 1 = 0', d:''},
    {k:'calc', t:'쌍곡선 ⇔ 14a − a² < 0 ⇔ a > 14', d:'X² 계수 > 0 → 초점 x축'},
    {k:'goal', t:'a = 15', d:''}
  ],
  concepts:[C.conic, C.eig],
  methods:[
    {name:'주축 변환', steps:[
      {t:'고윳값', b:R`이차형식의 행렬은 $A=\begin{pmatrix}14a&a^2\\a^2&14a\end{pmatrix}$이고 $A(1,1)^T=(14a+a^2)(1,1)^T$, $A(1,-1)^T=(14a-a^2)(1,-1)^T$이다. 따라서 고윳값은 $14a\pm a^2$이다.`},
      {t:'회전', b:R`시계방향으로 $45^\circ$ 회전하면 $\frac1{\sqrt2}(1,1)$ 방향이 $(1,0)$으로 가므로 새 좌표는 $X=\frac{x+y}{\sqrt2}$, $Y=\frac{-x+y}{\sqrt2}$이고, 곡선은
$$(14a+a^2)X^2+(14a-a^2)Y^2+\sqrt2X-1=0$$이 된다.`},
      {t:'판정', b:R`$14a+a^2>0$이므로 쌍곡선이 되려면 $14a-a^2=a(14-a)<0$, 즉 $a>14$이어야 한다. 이때 $X$에 대하여 완전제곱식으로 정리하면 우변이 양수이고 $(X+c)^2$항의 계수가 양수이므로 초점이 $x$축 위에 있다. 따라서 가장 작은 자연수는 $a=15$이다.`,
       why:R`$a=14$이면 $Y^2$ 항이 사라져 포물선(퇴화)이라 제외.`}
    ]}
  ],
  answer:'$15$',
  check:[R`$a=15$: 계수 $435X^2-15Y^2$ → 부호 반대 ✓`],
  traps:[R`반시계로 돌리면 $(1,1)$이 $y$축으로 가서 초점이 $y$축 — 회전 방향 확인.`]
},

// ═══════════════════ 2012·2013 (1차 객관식) ═══════════════════
'2013a13': {
  isNew:true, year:2013, type:'1차', cat:'space', pts:1.5, kind:'객관식',
  title:R`[1차 13번] $\mathbb{R}^5$의 $v_1,v_2,v_3$: 일차독립 보존, 생성공간, $Ax=2v_1+v_2$의 해`,
  problem:R`(2013학년도 1차 13번) 실수체 $\mathbb{R}$ 위의 벡터공간 $\mathbb{R}^5$에 속하는 벡터 $v_1,v_2,v_3$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은? [1.5점]
<보기>
ㄱ. $v_1,v_2,v_3$이 일차독립이면 $v_1+v_2+v_3,\ v_2+v_3,\ v_3$도 일차독립이다.
ㄴ. 집합 $\{av_1+bv_2+cv_3\mid a,b,c\in\mathbb{R}\}$는 $\mathbb{R}^5$의 부분공간이다.
ㄷ. 5차 정사각행렬 $A$에 대하여 두 방정식 $Ax=v_1$, $Ax=v_2$가 모두 해를 가지면 방정식 $Ax=2v_1+v_2$도 해를 가진다.
① ㄱ　② ㄴ　③ ㄱ, ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ 계수행렬이 삼각(대각 1) → 가역 → 일차독립. ㄴ 생성공간은 항상 부분공간. ㄷ $Ax_1=v_1$, $Ax_2=v_2$면 $A(2x_1+x_2)=2v_1+v_2$. 셋 다 참 → ⑤.`,
  flow:[
    {k:'calc', t:'ㄱ: a(v₁+v₂+v₃) + b(v₂+v₃) + cv₃ = 0', d:'a = 0, a+b = 0, a+b+c = 0 → 참'},
    {k:'thm',  t:'ㄴ: 일차결합 전체 = 생성공간', d:'덧셈·스칼라배에 닫힘 → 참'},
    {k:'calc', t:'ㄷ: A(2x₁ + x₂) = 2v₁ + v₂', d:'참'},
    {k:'goal', t:'⑤', d:''}
  ],
  concepts:[C.dimthm],
  methods:[
    {name:'보기 하나씩', steps:[
      {t:'ㄱ', b:R`ㄱ: $a(v_1+v_2+v_3)+b(v_2+v_3)+cv_3=av_1+(a+b)v_2+(a+b+c)v_3=0$이면 $v_1,v_2,v_3$이 일차독립이므로 $a=0$, $a+b=0$, $a+b+c=0$이고 $a=b=c=0$이다. 따라서 ㄱ은 **참**이다.`,
       why:R`새 벡터들을 원래 벡터로 풀어 쓰면 계수끼리의 연립방정식이 돼요. 원래 벡터가 일차독립이니 계수가 모두 0이어야 한다는 점을 이용해요.`},
      {t:'ㄴ', b:R`ㄴ: 두 일차결합의 합과 스칼라배는 다시 일차결합이고 $0$도 포함되므로 부분공간이다. 따라서 ㄴ은 **참**이다.`},
      {t:'ㄷ', b:R`ㄷ: $Ax_1=v_1$, $Ax_2=v_2$이면 $A(2x_1+x_2)=2v_1+v_2$이므로 해가 존재한다. 따라서 ㄷ은 **참**이다.`}
    ]}
  ],
  answer:'⑤ ㄱ, ㄴ, ㄷ',
  check:[R`ㄱ은 계수행렬 $\begin{pmatrix}1&0&0\\1&1&0\\1&1&1\end{pmatrix}$의 행렬식 1 ≠ 0으로도 확인.`],
  traps:[R`ㄷ에서 "$A$가 가역이어야 한다"고 착각하지 않기 — 해의 존재만 필요.`]
},

'2013a14': {
  isNew:true, year:2013, type:'1차', cat:'space', pts:2.5, kind:'객관식',
  title:R`[1차 14번] $T(x,y,z)=(x+y-2z,y,x-2z)$: $\dim\mathrm{im}$, $\ker$ 위로의 정사영, 정사영 행렬 고윳값의 합`,
  problem:R`(2013학년도 1차 14번) 실수체 $\mathbb{R}$ 위의 벡터공간 $\mathbb{R}^3$에 대하여 선형사상 $T:\mathbb{R}^3\to\mathbb{R}^3$을
$$T(x,y,z)=(x+y-2z,\ y,\ x-2z)$$로 정의하자. $T$의 상(image) $\mathrm{im}(T)$와 $T$의 핵(kernel) $\ker(T)$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은? [2.5점]
<보기>
ㄱ. $\mathrm{im}(T)$의 차원은 1이다.
ㄴ. 벡터 $(1,0,0)$의 $\ker(T)$ 위로의 직교정사영(orthogonal projection)은 $\frac25(2,0,1)$이다.
ㄷ. 벡터 $(x,y,z)$의 $\ker(T)$ 위로의 직교정사영을 $A\begin{pmatrix}x\\y\\z\end{pmatrix}$로 나타낼 때, 행렬 $A$의 고유치(eigenvalue)를 모두 더한 값은 1이다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`행렬의 3행 = 1행 − 2행 → 랭크 2 → $\dim\mathrm{im}=2$ (ㄱ 거짓), 핵 1차원 $=\langle(2,0,1)\rangle$. ㄴ $\frac{(1,0,0)\cdot(2,0,1)}{5}(2,0,1)=\frac25(2,0,1)$ 참. ㄷ 1차원 위 정사영의 고윳값 $1,0,0$ → 합 1 참. 답 ④.`,
  flow:[
    {k:'calc', t:'행렬 행: (1,1,−2), (0,1,0), (1,0,−2) → 3행 = 1행 − 2행', d:'rank 2 → ㄱ 거짓'},
    {k:'calc', t:'ker: y = 0, x = 2z → ⟨(2,0,1)⟩', d:''},
    {k:'calc', t:'ㄴ: (1·2)/5 · (2,0,1)', d:'참'},
    {k:'thm',  t:'ㄷ: 1차원 정사영 고윳값 1, 0, 0 (tr = 1)', d:'참'},
    {k:'goal', t:'④ ㄴ, ㄷ', d:''}
  ],
  concepts:[C.dimthm, C.proj, C.trdet],
  methods:[
    {name:'랭크 → 핵 → 정사영', steps:[
      {t:'ㄱ', b:R`ㄱ: 표준행렬은 $\begin{pmatrix}1&1&-2\\0&1&0\\1&0&-2\end{pmatrix}$이고 3행 $=$ 1행 $-$ 2행이므로 랭크는 2이다. 따라서 $\dim\mathrm{im}T=2$이고 ㄱ은 **거짓**이다.`,
       why:R`랭크는 '독립인 행(열)의 개수'예요. 3행이 1행 − 2행이라 새로운 정보를 주지 않으므로 랭크가 2로 줄어요.`},
      {t:'핵', b:R`$T(x,y,z)=0$이면 $y=0$, $x-2z=0$이므로 $\ker T=\langle(2,0,1)\rangle$이다(차원정리 $3-2=1$과 일치한다).`},
      {t:'ㄴ', b:R`ㄴ: $(1,0,0)$의 $\ker T$ 위로의 정사영은 $\frac{(1,0,0)\cdot(2,0,1)}{(2,0,1)\cdot(2,0,1)}(2,0,1)=\frac25(2,0,1)$이므로 ㄴ은 **참**이다.`},
      {t:'ㄷ', b:R`ㄷ: $\mathbf w=(2,0,1)$이라 하면 정사영의 행렬은 $A=\frac15\mathbf w\mathbf w^T$이고, 고윳값은 핵 방향 1과 수직 평면의 0, 0이다. 따라서 고윳값의 합은 1($=\mathrm{tr}A=\frac{4+0+1}5$)이고 ㄷ은 **참**이다.`}
    ]}
  ],
  answer:'④ ㄴ, ㄷ',
  check:[R`정사영 행렬의 대각합 = 투영되는 공간의 차원.`],
  traps:[R`ㄱ에서 핵 차원(1)과 상 차원(2)을 바꿔 생각하는 실수.`]
},

'2012a14': {
  isNew:true, year:2012, type:'1차', cat:'space', pts:2, kind:'객관식',
  title:R`[1차 14번] $\mathbb{R}^4$의 서로 다른 벡터 5개로 생성된 $V$: $\mathbb{R}^n$과 동형, 기저 가능?, $\dim V=2$ 가능?`,
  problem:R`(2012학년도 1차 14번) 실수체 $\mathbb{R}$ 위의 벡터공간 $\mathbb{R}^4$의 서로 다른 벡터 $v_1,v_2,v_3,v_4,v_5$로 생성되는 벡터공간 $V=\langle v_1,v_2,v_3,v_4,v_5\rangle$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 벡터공간 $V$와 $\mathbb{R}^n$이 동형(isomorphic)이 되는 자연수 $n$이 존재한다.
ㄴ. 집합 $\{v_1,v_2,v_3,v_4,v_5\}$가 $V$의 기저(basis)인 벡터 $v_1,\dots,v_5$가 존재한다.
ㄷ. $\dim V=2$인 벡터 $v_1,\dots,v_5$가 존재한다.
① ㄱ　② ㄷ　③ ㄱ, ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ 서로 다른 5개 중 0 아닌 게 있으니 $1\le\dim V=n\le4$ → $V\cong\mathbb{R}^n$ 참. ㄴ $\mathbb{R}^4$에서 5개는 항상 일차종속 거짓. ㄷ 한 평면 위의 서로 다른 5개 벡터 → 참. 답 ③.`,
  flow:[
    {k:'thm',  t:'ㄱ: 유한차원 실벡터공간 ≅ ℝ^(dim)', d:'dim ≥ 1 (서로 다름 → 0 아닌 벡터 존재)'},
    {k:'thm',  t:'ㄴ: ℝ⁴에서 5개는 일차종속', d:'거짓'},
    {k:'calc', t:'ㄷ: e₁, e₂, e₁+e₂, 2e₁, 2e₂', d:'dim 2 → 참'},
    {k:'goal', t:'③ ㄱ, ㄷ', d:''}
  ],
  concepts:[C.dimthm],
  methods:[
    {name:'보기 하나씩', steps:[
      {t:'ㄱ', b:R`ㄱ: $V\subseteq\mathbb{R}^4$이므로 $\dim V=n\le4$이고, 서로 다른 5개의 벡터 중에는 0이 아닌 벡터가 있으므로 $n\ge1$이다. $V$의 기저를 표준기저로 보내는 선형사상은 동형사상이므로 $V\cong\mathbb{R}^n$이다. 따라서 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`ㄴ: $\dim V\le4$이므로 원소가 5개인 기저를 가질 수 없다. 따라서 ㄴ은 **거짓**이다.`,
       why:R`$\mathbb{R}^4$에서는 일차독립인 벡터가 많아야 4개예요. 5개는 반드시 하나가 나머지로 표현돼서 기저가 될 수 없어요.`},
      {t:'ㄷ', b:R`ㄷ: 예를 들어 $e_1,e_2,e_1+e_2,2e_1,2e_2$이면 $V=\langle e_1,e_2\rangle$이고 차원은 2이다. 따라서 ㄷ은 **참**이다.`}
    ]}
  ],
  answer:'③ ㄱ, ㄷ',
  check:[R`"서로 다른" 조건이 ㄱ에서 $n\ge1$(자연수)을 보장해요.`],
  traps:[R`ㄴ을 "5개로 생성했으니 기저가 될 수 있다"로 착각.`]
},

'2012a15': {
  isNew:true, year:2012, type:'1차', cat:'space', pts:2, kind:'객관식',
  title:R`[1차 15번] $L(B)=AB-BA$, $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$의 $\dim\mathrm{im}(L)$`,
  problem:R`(2012학년도 1차 15번) 실수체 $\mathbb{R}$ 위에서 정의된 벡터공간 $V=\left\{\begin{pmatrix}a&b\\c&d\end{pmatrix}\middle|\ a,b,c,d\in\mathbb{R}\right\}$와 행렬 $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$에 대하여 선형사상 $L:V\to V$를 $L(B)=AB-BA$로 정의하자. $V$의 부분공간 $\mathrm{im}(L)=\{L(B)\mid B\in V\}$의 차원은?
① 0　② 1　③ 2　④ 3　⑤ 4`,
  idea: R`핵 = $A$와 교환되는 행렬. $A$는 서로 다른 고윳값(1, 3) → 교환 행렬은 $aI+bA$뿐 → 핵 2차원 → 상 $4-2=2$. 답 ③.`,
  flow:[
    {k:'thm',  t:'ker L = {B : AB = BA}', d:''},
    {k:'calc', t:'AB = BA 풀기 → B = aI + bA 꼴 (2차원)', d:'c = 0, 2c = 2d − 2a 등'},
    {k:'thm',  t:'차원 정리: dim im = 4 − 2', d:''},
    {k:'goal', t:'③ 2', d:''}
  ],
  concepts:[C.dimthm],
  methods:[
    {name:'핵부터', steps:[
      {t:'교환 조건', b:R`먼저 $\ker L$을 구한다. $B=\begin{pmatrix}a&b\\c&d\end{pmatrix}$라 하면 $AB=\begin{pmatrix}a+2c&b+2d\\3c&3d\end{pmatrix}$, $BA=\begin{pmatrix}a&2a+3b\\c&2c+3d\end{pmatrix}$이다. 두 행렬이 같으려면 $2c=0$, $b+2d=2a+3b$, $3c=c$, $3d=2c+3d$이어야 하므로 $c=0$, $b=d-a$이다. 자유변수가 $a,d$의 두 개이므로 $\dim\ker L=2$이다.`,
       why:R`상의 차원을 직접 구하기보다, 차원 정리(상 + 핵 = 4)로 핵의 차원을 구하는 게 쉬워요. 핵은 '$A$와 교환되는 행렬'이라 식이 간단해요.`},
      {t:'상', b:R`차원정리에 의하여 $\dim\mathrm{im}L=4-2=2$이다. 따라서 답은 ③이다.`}
    ]},
    {name:'직접 상 계산', steps:[
      {t:'기저 대입', b:R`표준기저를 대입하면 $L(E_{11})=L(E_{12})=\begin{pmatrix}0&-2\\0&0\end{pmatrix}$, $L(E_{21})=\begin{pmatrix}2&0\\2&-2\end{pmatrix}$, $L(E_{22})=\begin{pmatrix}0&2\\0&0\end{pmatrix}$이다. 이 중 일차독립인 것은 $L(E_{11})$과 $L(E_{21})$의 2개이므로 상은 2차원이다.`}
    ]}
  ],
  answer:'③ 2',
  check:[R`$L(B)$의 대각합은 항상 0 → 상은 많아야 3차원.`],
  traps:[R`$AB-BA$를 "항상 0"이라 생각하거나 상을 4차원으로 보는 실수.`]
}


};
})();
