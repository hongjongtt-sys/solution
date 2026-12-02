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
};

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
      {t:'대각화가능', b:R`$p(x)=(x-1)(x-3)(x-5)$은 $p(A)=O$이고 중근이 없으므로 최소다항식도 중근 없는 일차식의 곱 → $A$는 대각화가능, 고윳값은 $1,3,5$ 중에서만.`},
      {t:'중복도', b:R`(나) $A-I$가 가역 → 1은 고윳값이 아님.
(다) $\frac13A-I=\frac13(A-3I)$이므로 영공간이 같음 → 3의 고유공간 $=\langle\mathbf u\rangle$, 1차원.
대각화가능이라 고유공간 차원의 합이 4 → 5의 고유공간은 3차원.`},
      {t:'행렬식', b:R`$\det A=3\cdot5\cdot5\cdot5=375$.`},
      {t:R`$\alpha,\beta$`, b:R`$|\mathbf u|^2=4+4+1+0=9$.
$A\mathbf u=\alpha\mathbf u+\beta\mathbf u(\mathbf u^T\mathbf u)=(\alpha+9\beta)\mathbf u$, 그리고 $\mathbf w\perp\mathbf u$이면 $A\mathbf w=\alpha\mathbf w$.
$\mathbf u$는 고윳값 3의 고유벡터 → $\alpha+9\beta=3$. $\mathbf u^\perp$(3차원)는 고윳값 $\alpha$ → $\alpha=5$. 따라서 $\beta=-\frac29$.`,
       why:R`$\mathbf u^\perp$에 있는 벡터는 3의 고유벡터일 수 없으니(3의 고유공간은 $\mathbf u$뿐) 그쪽 고윳값 $\alpha$는 5여야 해요.`}
    ]},
    {name:'행렬식 직접 계산 (검산)', steps:[
      {t:'행렬식 보조정리', b:R`$\det(\alpha I+\beta\mathbf u\mathbf u^T)=\alpha^{3}(\alpha+\beta|\mathbf u|^2)=5^3\cdot3=375$ ✓`}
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
      {t:R`$A$의 고윳값`, b:R`(가) $\det(A-3I)=0$ → 3이 고윳값. (나) 실계수라 $\bar\alpha$도 근 → 고윳값 $3,\alpha,\bar\alpha$, 모두 서로 다름 → $A$는 (복소수 위에서) 대각화가능.`},
      {t:R`$B$의 고윳값`, b:R`$p(x)=x^2-x+5$, $B=p(A)$. $A=PDP^{-1}$이면 $B=Pp(D)P^{-1}$ → $B$도 대각화가능, 고윳값 $p(3)=11,\ p(\alpha),\ p(\bar\alpha)$.`},
      {t:'(다) 해석', b:R`대각화가능한 $B$의 최소다항식 = $\prod_{\text{서로 다른 }\mu}(x-\mu)$. 차수 < 3 → $B$의 고윳값 중 두 개가 같다.
• $p(\alpha)=11$: $\alpha^2-\alpha-6=0$ → $\alpha=3,-2$ (실수) → 허근 조건에 모순.
• $p(\alpha)=p(\bar\alpha)$: $\alpha^2-\bar\alpha^2-(\alpha-\bar\alpha)=(\alpha-\bar\alpha)(\alpha+\bar\alpha-1)=0$, $\alpha\neq\bar\alpha$ → $\alpha+\bar\alpha=1$.`},
      {t:'고윳값', b:R`$\mathrm{Re}\,\alpha=\frac12$, $|\alpha|^2=\frac14+(\mathrm{Im}\,\alpha)^2=2$ → $\mathrm{Im}\,\alpha=\pm\frac{\sqrt7}2$. 고윳값: $3,\ \frac12+\frac{\sqrt7}2i,\ \frac12-\frac{\sqrt7}2i$.`},
      {t:'대각합·행렬식', b:R`$\mathrm{tr}A=3+(\alpha+\bar\alpha)=3+1=4$, $\det A=3\cdot\alpha\bar\alpha=3\cdot2=6$.`}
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
$$A\begin{bmatrix}1\\1\\2\end{bmatrix}=\begin{bmatrix}4\\4\\8\end{bmatrix},\quad A\begin{bmatrix}-1\\0\\1\end{bmatrix}=\begin{bmatrix}2\\0\\-2\end{bmatrix},\quad A\begin{bmatrix}1\\1\\0\end{bmatrix}=\begin{bmatrix}-2\\-2\\0\end{bmatrix}$$
을 만족할 때, $A$의 고윳값(eigenvalue)을 모두 쓰시오. 또한, $a_{11}+a_{12}+a_{13}$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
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
      {t:'고윳값', b:R`$A\mathbf v_1=4\mathbf v_1$, $A\mathbf v_2=-2\mathbf v_2$, $A\mathbf v_3=-2\mathbf v_3$.
$\det\begin{pmatrix}1&-1&1\\1&0&1\\2&1&0\end{pmatrix}=-2\neq0$ → 고유벡터 세 개가 기저 → 고윳값은 $4,-2,-2$ (중복 포함 전부).`},
      {t:'분해', b:R`$(1,1,1)=a\mathbf v_1+b\mathbf v_2+c\mathbf v_3$: $a-b+c=1,\ a+c=1,\ 2a+b=1$ → $b=0$, $a=c=\frac12$.`},
      {t:'답', b:R`$A(1,1,1)^T=\frac12(4,4,8)+\frac12(-2,-2,0)=(1,1,4)$. 첫 성분 $a_{11}+a_{12}+a_{13}=1$.`,
       why:R`행렬에 $(1,1,1)^T$을 곱하면 각 행의 성분 합이 나와요. 그래서 "1행의 합"은 $A(1,1,1)^T$의 첫 성분.`}
    ]},
    {name:R`$A=PDP^{-1}$로 직접 구하기`, steps:[
      {t:'계산', b:R`$P=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]$, $D=\mathrm{diag}(4,-2,-2)$로 $A=PDP^{-1}$을 계산하면 1행이 $(1,-3,3)$ → 합 1. (계산량이 많아 시험에서는 분해 방법 추천)`}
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
$$(A-I)(\mathbf v_1+\mathbf v_2)=\mathbf 0,\quad(A-2I)(\mathbf v_1+\mathbf v_3)=\mathbf 0,\quad(A-3I)(\mathbf v_2+\mathbf v_3)=\mathbf 0$$
을 만족시킬 때, $A$의 행렬식(determinant) $\det(A)$의 값을 풀이 과정과 함께 쓰시오. (단, $I$는 $3\times3$ 단위행렬이다.) [4점]`,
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
      {t:'일차독립', b:R`$a(\mathbf v_1+\mathbf v_2)+b(\mathbf v_1+\mathbf v_3)+c(\mathbf v_2+\mathbf v_3)=\mathbf 0$ → $(a+b)\mathbf v_1+(a+c)\mathbf v_2+(b+c)\mathbf v_3=\mathbf 0$.
$\{\mathbf v_i\}$가 기저(일차독립)라 $a+b=a+c=b+c=0$ → 세 식을 더하면 $a+b+c=0$ → $c=-(a+b)=0$, 같은 방법으로 $a=b=0$. ∎`},
      {t:'고윳값', b:R`$\mathbf w_1=\mathbf v_1+\mathbf v_2$ 등은 $\mathbf 0$이 아니고(일차독립이니까) $A\mathbf w_1=\mathbf w_1$, $A\mathbf w_2=2\mathbf w_2$, $A\mathbf w_3=3\mathbf w_3$ → 고윳값 $1,2,3$.`},
      {t:'행렬식', b:R`3차 행렬의 고윳값이 $1,2,3$ 세 개 모두 → $\det A=1\cdot2\cdot3=6$.
(또는 $P=[\mathbf w_1\ \mathbf w_2\ \mathbf w_3]$ 가역, $AP=P\,\mathrm{diag}(1,2,3)$ → $\det A=6$.)`}
    ]},
    {name:'행렬식으로 일차독립', steps:[
      {t:'계수행렬', b:R`$[\mathbf w_1\ \mathbf w_2\ \mathbf w_3]=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]\begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix}$, 오른쪽 행렬식 $=-2\neq0$ → 가역 → 일차독립.`}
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
      {t:'고윳값', b:R`$\mathbf v=(1,2,3)$: 축 위의 점은 움직이지 않음 → $A\mathbf v=\mathbf v$. 축에 수직인 $\mathbf w$: $180^\circ$ 돌면 $-\mathbf w$ → $A\mathbf w=-\mathbf w$, 수직 평면이 2차원이라 $-1$이 2번.`},
      {t:'특성다항식', b:R`$\det(\lambda I-A)=(\lambda-1)(\lambda+1)^2=\lambda^3+\lambda^2-\lambda-1$.`}
    ]},
    {name:'행렬 공식', steps:[
      {t:R`$A=2\mathbf n\mathbf n^T-I$`, b:R`$\mathbf n=\frac{(1,2,3)}{\sqrt{14}}$. $\mathrm{tr}A=2|\mathbf n|^2-3=-1$, $\det A=1$, 고윳값 합 $-1$, 곱 $1$ → $1,-1,-1$과 일치.`}
    ]}
  ],
  answer:R`$\lambda^3+\lambda^2-\lambda-1$`,
  check:[R`정의를 $\det(A-\lambda I)$로 쓰면 $-\lambda^3-\lambda^2+\lambda+1$ — 부호만 다름. 시험지 정답은 최고차 계수 1인 형태.`],
  traps:[R`$(1,2,3)$을 써서 행렬 $A$를 직접 계산하려다 시간 낭비. 고윳값만 있으면 충분해요.`]
}

};
})();
