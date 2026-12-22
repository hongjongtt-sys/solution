// 이론서 보강 — 선형대수학
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['선형대수학'] = {
home:{ gs:'space/ortho', cross:'space/ortho', invev:'eigen/eigval' },
merge:{},
more:{
  diagcrit:{ways:[
    {n:'서로 다른 고윳값', f:R`$n\times n$ 행렬이 서로 다른 고윳값 $n$개 ⇒ 대각화 가능`, w:'충분조건(역은 거짓).'},
    {n:'중복도 비교', f:R`모든 고윳값에서 대수적 중복도 $=$ 기하적 중복도 $(=\dim\ker(A-\lambda I))$`, w:R`중근이 있을 때 $n-\mathrm{rank}(A-\lambda I)$를 계산.`},
    {n:'최소다항식', f:R`최소다항식이 중근 없는 일차식들의 곱 ⇔ 대각화 가능`, w:R`$A^2=A$ (멱등), $A^2=I$ 같은 조건식이 주어질 때.`},
    {n:'실대칭', f:R`$A^T=A$ ⇒ 직교대각화 가능 (항상)`, w:''},
    {n:'반례', f:R`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$: 고윳값 $1$ (중복 2), 고유공간 1차원 → 불가`, w:''}
  ]},
  trdet:{ways:[
    {n:'고윳값으로', f:R`$\mathrm{tr}A=\sum\lambda_i$, $\det A=\prod\lambda_i$ (중복 포함)`, w:''},
    {n:'2×2 특성다항식', f:R`$\lambda^2-(\mathrm{tr}A)\lambda+\det A$`, w:''},
    {n:'3×3 특성다항식', f:R`$\lambda^3-(\mathrm{tr}A)\lambda^2+(\text{주소행렬식 합})\lambda-\det A$`, w:''},
    {n:'닮음 불변', f:R`$P^{-1}AP$와 $A$는 tr, det, 고윳값, 랭크, 특성·최소다항식이 같다`, w:''}
  ]},
  matrep:{ways:[
    {n:'열 = 기저 상의 좌표', f:R`$[L]_\alpha$의 $j$열 $=[L(\mathbf v_j)]_\alpha$`, w:''},
    {n:'기저 변환', f:R`$[L]_\beta=P^{-1}[L]_\alpha P$ ($P$: $\beta$ 벡터들의 $\alpha$ 좌표를 열로)`, w:''},
    {n:'표준행렬 경유', f:R`$[L]_\alpha=Q^{-1}AQ$, $Q$의 열 $=\alpha$의 벡터`, w:R`표준기저 행렬 $A$를 먼저 구하는 편이 쉬울 때.`}
  ]},
  proj:{ways:[
    {n:'직선 위로', f:R`$\mathrm{proj}_{\mathbf u}\mathbf x=\dfrac{\mathbf x\cdot\mathbf u}{\mathbf u\cdot\mathbf u}\mathbf u$`, w:''},
    {n:'정규직교기저가 있을 때', f:R`$\mathrm{proj}_W\mathbf x=\sum(\mathbf x\cdot\mathbf u_i)\mathbf u_i$`, w:R`기저가 직교가 아니면 먼저 그람–슈미트.`},
    {n:'행렬 공식', f:R`$P=A(A^TA)^{-1}A^T$ ($A$의 열 = $W$의 기저)`, w:R`$P^2=P$, $P^T=P$, 고윳값 $0,1$.`},
    {n:'여공간 이용', f:R`$\mathrm{proj}_W\mathbf x=\mathbf x-\mathrm{proj}_{W^\perp}\mathbf x$`, w:R`평면 위로의 사영 = $\mathbf x$ − 법선 성분.`}
  ]},
  dimthm:{ways:[
    {n:'차원 정리', f:R`$\dim V=\mathrm{rank}\,L+\mathrm{nullity}\,L$`, w:''},
    {n:'합공간', f:R`$\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$`, w:''},
    {n:'단사·전사', f:R`$\dim V=\dim W$이면 단사 ⇔ 전사 ⇔ 가역`, w:''}
  ]},
  conic:{ways:[
    {n:'고윳값 부호', f:R`$\lambda_1\lambda_2>0$ 타원, $<0$ 쌍곡선, $=0$ 포물선형`, w:''},
    {n:'판별식', f:R`$Ax^2+Bxy+Cy^2$: $B^2-4AC<0$ 타원, $>0$ 쌍곡선, $=0$ 포물선`, w:''},
    {n:'회전각', f:R`$\tan2\theta=\dfrac B{A-C}$`, w:'$xy$항 제거.'},
    {n:'주축 변환', f:R`$\mathbf x^TA\mathbf x=\lambda_1x'^2+\lambda_2y'^2$, 주축 = 고유벡터 방향`, w:''}
  ]}
},
add:{
'eigen/eigval':[
  {k:'cayham', nk:true, name:'케일리–해밀턴 정리',
   easy:R`행렬은 자기 특성다항식에 대입하면 $O$가 돼요. 거듭제곱과 역행렬을 낮은 차수로 줄일 수 있어요.`,
   formal:R`$p_A(\lambda)=\det(\lambda I-A)$ ⇒ $p_A(A)=O$. 최소다항식은 $p_A$를 나눈다.`,
   ex:R`$A^2-5A+6I=O$ ⇒ $A^{-1}=\frac16(5I-A)$, $A^3=5A^2-6A=19A-30I$.`}
],
'eigen/diag':[
  {k:'jordan', nk:true, name:'조르당 표준형 (2×2, 3×3)',
   easy:R`대각화가 안 되면 대각선 바로 위에 $1$이 붙은 "조르당 블록"까지는 만들 수 있어요. 블록 크기는 고유공간 차원과 최소다항식으로 정해져요.`,
   formal:R`고윳값 $\lambda$의 블록 개수 $=\dim\ker(A-\lambda I)$, 가장 큰 블록 크기 $=$ 최소다항식에서 $(x-\lambda)$의 지수.`,
   ex:R`$J=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$ ⇒ $J^n=\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$.`},
  {k:'recurrence', nk:true, name:'대각화 응용: 점화식과 마르코프 행렬',
   easy:R`점화식을 행렬로 쓰고 $A^n=PD^nP^{-1}$로 일반항을 구해요. 극한은 가장 큰 고윳값이 결정해요.`,
   formal:R`$\mathbf x_{n+1}=A\mathbf x_n$ ⇒ $\mathbf x_n=\sum c_i\lambda_i^n\mathbf v_i$. 확률(마르코프) 행렬은 고윳값 $1$을 가지고, 정상상태 = 고윳값 $1$의 고유벡터.`,
   ex:R`피보나치: $\begin{pmatrix}1&1\\1&0\end{pmatrix}$, 고윳값 $\frac{1\pm\sqrt5}2$ → 비네 공식.`}
],
'eigen/sym':[
  {k:'posdef', nk:true, name:'양의 정부호 판정 모음',
   easy:R`$\mathbf x^TA\mathbf x>0$ ($\mathbf x\ne0$)이면 양의 정부호. 판정법이 여러 개라 편한 걸 골라요.`,
   ways:[
    {n:'고윳값', f:R`대칭 $A$: 모든 고윳값 $>0$`, w:''},
    {n:'실베스터 판정', f:R`선행 주소행렬식 $\Delta_1,\Delta_2,\dots,\Delta_n$ 모두 $>0$`, w:R`음의 정부호: 부호가 $-,+,-,\dots$.`},
    {n:'완전제곱', f:R`이차형식을 제곱의 합으로 정리`, w:''},
    {n:'분해', f:R`$A=B^TB$ ($B$ 가역)`, w:''}
   ]},
  {k:'orthmat', nk:true, name:'직교행렬의 성질',
   easy:R`길이·각을 보존하는 변환. 회전 아니면 반사예요.`,
   formal:R`$Q^TQ=I$ ⇔ 열(행)이 정규직교 ⇔ $\|Q\mathbf x\|=\|\mathbf x\|$. $\det Q=\pm1$, 고윳값의 절댓값 $1$. $3\times3$, $\det=1$이면 고윳값 $1$이 있고 그 고유벡터가 회전축.`,
   ex:R`회전각: $\mathrm{tr}Q=1+2\cos\theta$.`}
],
'space/lin':[
  {k:'rowop', nk:true, name:'기본행연산·기본행렬·가우스-조르당 소거법',
   easy:R`행 바꾸기, 한 행에 0 아닌 수 곱하기, 한 행의 몇 배를 다른 행에 더하기 — 이 세 가지로 연립방정식을 풀고, 역행렬·랭크·영공간을 다 구해요.`,
   formal:R`**기본행연산**: ① $R_i\leftrightarrow R_j$ ② $kR_i\to R_i$ ($k\ne0$) ③ $R_i+kR_j\to R_i$. 각 연산은 단위행렬에 같은 연산을 한 **기본행렬** $E$를 왼쪽에 곱하는 것과 같고 $E$는 가역이다($\det E=-1,\ k,\ 1$). 기본행연산으로 서로 바뀌는 두 행렬은 **행상등**이며 해집합·영공간·행공간·랭크가 같다. **가우스-조르당 소거법**은 RREF(기약 행사다리꼴)까지 만드는 방법이다.`,
   ex:R`$[A\mid I]\to[I\mid A^{-1}]$로 역행렬. RREF에서 선행 1이 있는 열 = 열공간의 기저(원래 $A$의 해당 열), 자유변수 개수 $=\dim N(A)=n-\mathrm{rank}A$.`,
   tip:R`행연산은 열공간 자체는 바꾸지만 열들 사이의 일차관계는 보존 → 기저 열 위치는 RREF에서 읽고 벡터는 원래 행렬에서 가져오기. 행렬식: ①은 부호 반전, ②는 $k$배, ③은 불변.`},
  {k:'detways', nk:true, name:'행렬식 계산 방법 모음',
   easy:R`행렬 모양에 맞는 방법을 고르면 계산이 훨씬 짧아져요.`,
   ways:[
    {n:'행 연산', f:R`행 교환 $\times(-1)$, 행 상수배 $\times c$, 행 더하기는 불변 → 삼각행렬로`, w:''},
    {n:'여인수 전개', f:R`$0$이 많은 행·열 기준으로 전개`, w:''},
    {n:'블록 삼각', f:R`$\det\begin{pmatrix}A&B\\O&D\end{pmatrix}=\det A\det D$`, w:''},
    {n:'고윳값 곱', f:R`$\det A=\prod\lambda_i$`, w:R`$J$(모든 원소 1) 포함: $\det(aI+bJ)=a^{n-1}(a+nb)$.`},
    {n:'방데르몽드', f:R`$\det[x_i^{j-1}]=\prod_{i<j}(x_j-x_i)$`, w:''},
    {n:'성질', f:R`$\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det(cA)=c^n\det A$`, w:''}
   ]},
  {k:'invways', nk:true, name:'역행렬 구하는 방법 모음',
   easy:R`크기와 조건에 따라 가장 빠른 방법이 달라요.`,
   ways:[
    {n:'2×2', f:R`$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`, w:''},
    {n:'가우스–조르당', f:R`$[A\mid I]\to[I\mid A^{-1}]$`, w:''},
    {n:'수반행렬', f:R`$A^{-1}=\dfrac1{\det A}\mathrm{adj}A$`, w:'특정 성분 하나만 필요할 때.'},
    {n:'케일리–해밀턴', f:R`특성다항식에서 $A^{-1}$을 다항식으로`, w:''},
    {n:'직교행렬', f:R`$Q^{-1}=Q^T$`, w:''}
   ]},
  {k:'linsys', nk:true, name:'연립일차방정식의 해의 구조',
   easy:R`해는 "특수해 + 동차해 전체". 랭크로 해의 개수를 판정해요.`,
   formal:R`$A\mathbf x=\mathbf b$ 해 존재 ⇔ $\mathrm{rank}A=\mathrm{rank}[A\mid\mathbf b]$. 해가 있으면 해집합 $=\mathbf x_p+\ker A$, 자유변수 $n-\mathrm{rank}A$개.`,
   ex:R`$\mathrm{rank}A=\mathrm{rank}[A|\mathbf b]=n$ ⇒ 유일해.`}
],
'space/ortho':[
  {k:'lsq', nk:true, name:'최소제곱해',
   easy:R`해가 없는 $A\mathbf x=\mathbf b$에서 오차 $\|A\mathbf x-\mathbf b\|$를 가장 작게 하는 $\mathbf x$. $\mathbf b$를 열공간 위로 사영한 것과 같아요.`,
   formal:R`정규방정식 $A^TA\hat{\mathbf x}=A^T\mathbf b$. $A$의 열이 독립이면 $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$.`,
   ex:R`점 $(0,1),(1,2),(2,2)$의 회귀직선 $y=a+bx$: $\begin{pmatrix}3&3\\3&5\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}5\\6\end{pmatrix}$ → $b=\frac12$, $a=\frac76$.`},
  {k:'cs', nk:true, name:'코시–슈바르츠·삼각부등식과 직교여공간',
   easy:R`내적은 길이의 곱을 넘지 못해요. 행공간과 영공간은 서로 수직이에요.`,
   formal:R`$|\langle\mathbf u,\mathbf v\rangle|\le\|\mathbf u\|\|\mathbf v\|$ (등호 ⇔ 평행). $(\mathrm{Row}A)^\perp=\ker A$, $(\mathrm{Col}A)^\perp=\ker A^T$, $\dim W+\dim W^\perp=n$.`,
   ex:R`$(a+b+c)^2\le3(a^2+b^2+c^2)$.`}
],
'quad/quad':[
  {k:'rayleigh', nk:true, name:'단위구면 위 이차형식의 최대·최소 (레일리 몫)',
   easy:R`$\|\mathbf x\|=1$일 때 $\mathbf x^TA\mathbf x$의 최댓값은 가장 큰 고윳값, 최솟값은 가장 작은 고윳값.`,
   formal:R`$A$ 대칭: $\lambda_{\min}\le\dfrac{\mathbf x^TA\mathbf x}{\mathbf x^T\mathbf x}\le\lambda_{\max}$, 등호는 해당 고유벡터에서.`,
   ex:R`$x^2+4xy+y^2$ ($x^2+y^2=1$): 고윳값 $3,-1$ → 최대 $3$, 최소 $-1$.`},
  {k:'quadric', nk:true, name:'이차곡면 분류',
   easy:R`주축 변환 후 $\lambda_1x^2+\lambda_2y^2+\lambda_3z^2=c$의 부호 패턴으로 분류해요.`,
   ways:[
    {n:'+ + + ($c>0$)', f:'타원면', w:''},
    {n:'+ + − ($c>0$)', f:'일엽쌍곡면', w:''},
    {n:'+ − − ($c>0$)', f:'이엽쌍곡면', w:''},
    {n:R`$c=0$, + + −`, f:'원뿔(타원뿔)', w:''},
    {n:'고윳값 $0$ 포함', f:R`포물면 또는 기둥면 (일차항 확인)`, w:''}
   ]}
]
}
};
})();
