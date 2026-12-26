// 이론서 보강 2 — 최종 점검에서 찾은 핵심 개념 누락분 (과목별 '미출제·보강' 카드)
(function(){
const R = String.raw;
window.THX = window.THX || {};
function add(subj, sub, cards){
  const X = window.THX[subj] = window.THX[subj] || {};
  X.add = X.add || {};
  (X.add[sub] = X.add[sub] || []).push(...cards.map(c => Object.assign({nk:true}, c)));
}

// ───────── 현대대수학 ─────────
add('현대대수학','group/order',[
  {k:'perm2', name:'순환치환·호환·우치환과 교대군 $A_n$',
   easy:R`치환은 서로소인 순환치환의 곱으로 (순서만 빼고) 한 가지로 쓸 수 있어요. 호환(길이 2)의 개수가 짝수면 우치환, 홀수면 기치환이에요.`,
   formal:R`길이 $k$인 순환치환 $=$ 호환 $k-1$개의 곱. $\mathrm{sgn}:S_n\to\{\pm1\}$은 전사 준동형이고 그 핵이 **교대군** $A_n$: $A_n\trianglelefteq S_n$, $[S_n:A_n]=2$, $|A_n|=\dfrac{n!}2$ ($n\ge2$). 서로소 순환치환 곱의 위수 $=$ 길이들의 최소공배수.`,
   ex:R`$(1\,2\,3)(4\,5)\in S_5$: 위수 $\mathrm{lcm}(3,2)=6$, 호환 $2+1=3$개 → 기치환. $A_4$는 위수 12인데 위수 6인 부분군이 없다(라그랑주 정리의 역은 거짓).`,
   tip:R`$S_n$에서 두 원소가 켤레 ⇔ 순환 구조(길이들의 모임)가 같다. $n\ge5$이면 $A_n$은 단순군 → $S_n$은 가해군이 아님(5차 방정식의 근의 공식 부재).`}
]);
add('현대대수학','group/struct',[
  {k:'commsub', name:'교환자 부분군과 가해군',
   easy:R`$G$를 아벨군으로 만들기 위해 "나눠야 하는 최소한"이 교환자 부분군 $G'$이에요.`,
   formal:R`교환자 $[a,b]=aba^{-1}b^{-1}$, $G'=\langle [a,b]\rangle$. $G'\trianglelefteq G$이고 $G/G'$은 아벨군. $N\trianglelefteq G$에 대해 $G/N$ 아벨 ⇔ $G'\subseteq N$. **가해군**: $\{e\}=G_0\trianglelefteq G_1\trianglelefteq\cdots\trianglelefteq G_k=G$, 각 $G_{i+1}/G_i$ 아벨인 열이 존재.`,
   ex:R`$S_3'=A_3$, $S_4'=A_4$, $n\ge5$이면 $S_n'=A_n$. 아벨군은 $G'=\{e\}$. 위수 $p^n$인 군, 위수 $pq$인 군은 가해군.`,
   tip:R`갈루아 이론과 연결: 다항식이 거듭제곱근으로 풀림 ⇔ 갈루아 군이 가해군.`}
]);
add('현대대수학','galois/ext',[
  {k:'normalext', name:'정규확대·분리확대·갈루아 확대',
   easy:R`갈루아 확대 = "근이 하나 들어오면 짝꿍 근도 다 들어오고(정규), 중근이 없는(분리)" 유한확대예요.`,
   formal:R`유한확대 $K/F$에 대해 다음은 동치: ① $K$는 $F$ 위 어떤 분리다항식의 분해체 ② $K/F$가 정규이고 분리 ③ $|G(K/F)|=[K:F]$ ④ $G(K/F)$의 고정체가 $F$. 표수 0인 체와 유한체 위 확대는 항상 분리.`,
   ex:R`$\mathbb Q(\sqrt[3]2)/\mathbb Q$는 정규가 아님($x^3-2$의 허근이 없음) → $|G|=1\ne3$. 분해체 $\mathbb Q(\sqrt[3]2,\omega)$는 갈루아, 군 $\cong S_3$.`,
   tip:R`갈루아 대응에서 중간체 $E$가 $F$ 위 정규 ⇔ 대응 부분군 $G(K/E)$가 정규부분군, 이때 $G(E/F)\cong G(K/F)/G(K/E)$.`}
]);

// ───────── 해석학 ─────────
add('해석학','diff/ivt',[
  {k:'archi', name:'아르키메데스 성질과 조밀성',
   easy:R`아무리 작은 양수도 충분히 여러 번 더하면 어떤 수든 넘어요. 이 성질로 유리수가 실수 사이사이에 빽빽함을 보여요.`,
   formal:R`완비성(상한 공리)에서 나오는 **아르키메데스 성질**: $x>0$, $y\in\mathbb R$이면 $nx>y$인 $n\in\mathbb N$ 존재. 따라서 $\frac1n\to0$이고, 임의의 $a<b$ 사이에 유리수와 무리수가 있다(조밀성): $n(b-a)>1$인 $n$을 잡으면 $na<m<nb$인 정수 $m$이 있어 $a<\frac mn<b$.`,
   ex:R`$A=\{1-\frac1n\}$: $\sup A=1$ — 임의의 $\varepsilon>0$에 대해 $\frac1n<\varepsilon$인 $n$을 아르키메데스 성질로 잡으면 $1-\frac1n>1-\varepsilon$. 최댓값은 없음.`,
   tip:R`완비성 ⇒ 단조수렴 정리 ⇒ 볼차노–바이어슈트라스 ⇒ 코시수열 수렴, 그리고 중간값·최대최소 정리까지 모두 이 공리에서 출발.`}
]);
add('해석학','diff/mvt',[
  {k:'rolle', name:'롤 정리',
   easy:R`양 끝 높이가 같으면 중간 어딘가에서 접선이 수평이에요.`,
   formal:R`$f$가 $[a,b]$에서 연속, $(a,b)$에서 미분가능하고 $f(a)=f(b)$ ⇒ $f'(c)=0$인 $c\in(a,b)$ 존재(**롤**). 롤 정리를 기울여 놓은 것이 평균값 정리, 두 함수로 넓힌 것이 코시 평균값 정리.`,
   ex:R`$f$의 서로 다른 실근이 $n$개면 $f'$의 실근은 적어도 $n-1$개(롤을 이웃한 근 사이에 적용). 로피탈 정리의 증명이 코시 평균값 정리.`,
   tip:R`증명 문항: 보조함수 $h(x)=f(x)-\dfrac{f(b)-f(a)}{b-a}(x-a)$를 만들어 롤 정리 적용. $f'>0$ ⇒ 증가, $f'=0$ ⇒ 상수, $|f'|\le M$ ⇒ 립시츠도 모두 평균값 정리로.`}
]);

// ───────── 복소해석학 ─────────
add('복소해석학','entire/anal',[
  {k:'branch', name:'복소로그·거듭제곱 함수와 주치(분지)',
   easy:R`$e^w=z$를 만족하는 $w$가 무한히 많아서, 각을 한 범위로 정해야 함수가 돼요. 그 범위가 "주치"예요.`,
   formal:R`$\log z=\ln|z|+i\arg z$ (다가), 주치 $\mathrm{Log}\,z=\ln|z|+i\,\mathrm{Arg}\,z$, $-\pi<\mathrm{Arg}\,z\le\pi$. $\mathrm{Log}$는 $\mathbb C\setminus(-\infty,0]$에서 해석적이고 $(\mathrm{Log}\,z)'=\frac1z$. 거듭제곱 $z^c=e^{c\log z}$, 주치 $e^{c\,\mathrm{Log}\,z}$.`,
   ex:R`$i^i=e^{i\log i}=e^{i(i\pi/2+2k\pi i)}=e^{-\pi/2-2k\pi}$ (모두 실수), 주치 $e^{-\pi/2}$. $\mathrm{Log}(z_1z_2)\ne\mathrm{Log}z_1+\mathrm{Log}z_2$일 수 있음: $z_1=z_2=-1$.`,
   tip:R`분지절단(branch cut)을 지나는 경로의 적분은 불연속을 조심. $\sqrt z$의 주치는 음의 실축에서 끊긴다.`}
]);
add('복소해석학','entire/liou',[
  {k:'openmap', name:'열린사상 정리',
   easy:R`상수가 아닌 해석함수는 열린집합을 열린집합으로 보내요. 그래서 $|f|$가 영역 안에서 최대가 될 수 없어요.`,
   formal:R`영역 $D$에서 상수가 아닌 해석함수 $f$는 열린집합을 열린집합으로 보낸다. 그 결과: 최대 절댓값 원리, $\mathrm{Re}f$·$\mathrm{Im}f$·$|f|$ 중 하나가 상수이면 $f$는 상수, $f(D)$는 다시 영역. (일치정리는 '항등정리' 카드 참고.)`,
   ex:R`$f$가 정함수이고 $f(\mathbb C)\subseteq\mathbb R$이면 $f(\mathbb C)$가 열린집합이 아니므로 $f$는 상수.`,
   tip:R`$|f|$ 또는 $\mathrm{Re}f$가 상수라는 조건 → 코시–리만 또는 열린사상으로 $f$ 상수.`}
]);
add('복소해석학','residue/arg',[
  {k:'winding', name:'회전수(감김수)와 일반형 코시 적분 공식',
   easy:R`닫힌곡선이 점 $a$를 시계반대방향으로 몇 바퀴 도는지가 회전수예요. 유수정리의 "$2\pi i\times$유수 합"에 사실은 회전수가 곱해져 있어요.`,
   formal:R`$n(\gamma,a)=\dfrac1{2\pi i}\displaystyle\oint_\gamma\frac{dz}{z-a}\in\mathbb Z$. 일반형: $\displaystyle\oint_\gamma f(z)\,dz=2\pi i\sum_k n(\gamma,z_k)\,\mathrm{Res}(f,z_k)$, $\displaystyle n(\gamma,a)f^{(m)}(a)=\frac{m!}{2\pi i}\oint_\gamma\frac{f(z)}{(z-a)^{m+1}}dz$.`,
   ex:R`$\gamma(t)=e^{2it}$ ($0\le t\le2\pi$)는 원점을 두 번 돈다: $\oint_\gamma\frac{dz}z=4\pi i$.`,
   tip:R`편각원리: $\dfrac1{2\pi i}\oint\dfrac{f'}{f}dz=n(f\circ\gamma,0)=$ (영점 수 − 극 수). 곡선 방향이 시계방향이면 회전수가 음수.`}
]);

// ───────── 미분기하학 ─────────
add('미분기하학','curve/frenet',[
  {k:'oscplane', name:'접촉평면·법평면·전직평면',
   easy:R`프레네 틀 $T,N,B$ 중 두 개씩 묶으면 곡선을 따라 움직이는 세 평면이 생겨요.`,
   formal:R`점 $\alpha(s)$에서 **접촉평면**: $T,N$으로 생성(법선 $B$), **법평면**: $N,B$(법선 $T$), **전직평면**: $T,B$(법선 $N$). 접촉평면의 방정식 $(\mathbf x-\alpha)\cdot B=0$, 정칙 매개에서 $B\parallel\alpha'\times\alpha''$.`,
   ex:R`평면곡선은 접촉평면이 그 평면으로 고정, $B$ 상수, $\tau=0$. 역으로 $\kappa>0$, $\tau\equiv0$이면 평면곡선.`,
   tip:R`$\tau=\dfrac{(\alpha'\times\alpha'')\cdot\alpha'''}{|\alpha'\times\alpha''|^2}$, $\kappa=\dfrac{|\alpha'\times\alpha''|}{|\alpha'|^3}$ (임의 정칙 매개).`}
]);
add('미분기하학','fund/fform',[
  {k:'shapeop', name:'형태작용소(모양 연산자)',
   easy:R`곡면의 법벡터가 방향마다 얼마나 빨리 기우는지를 담은 선형사상이 형태작용소예요. 그 고윳값이 주곡률, 행렬식이 가우스 곡률이에요.`,
   formal:R`$S_p(\mathbf v)=-dN_p(\mathbf v)$, $S_p$는 접평면 위 대칭 선형사상. 고윳값 $\kappa_1,\kappa_2$(주곡률), $K=\det S=\kappa_1\kappa_2=\dfrac{LN-M^2}{EG-F^2}$, $H=\frac12\mathrm{tr}S=\dfrac{EN-2FM+GL}{2(EG-F^2)}$. 주방향 = $S_p$의 고유벡터(서로 수직). 법곡률과의 관계는 '오일러 공식' 카드.`,
   ex:R`반지름 $r$ 구면: $S=\frac1rI$ (법선을 안쪽으로 잡을 때; 바깥쪽이면 $-\frac1rI$), $K=\frac1{r^2}$, 모든 점이 배꼽점. 원기둥: $\kappa_1=\frac1r,\kappa_2=0$, $K=0$.`,
   tip:R`점의 분류: $K>0$ 타원점, $K<0$ 쌍곡점, $K=0$이고 $S\ne0$ 포물점, $S=0$ 평면점. 점근방향은 $\kappa_n=0$인 방향.`},
  {k:'ruled', name:'선직면(룰드 곡면)과 가전면',
   easy:R`직선을 움직여 만든 곡면이에요. 원기둥, 원뿔, 쌍곡포물면, 일엽쌍곡면이 대표적이에요.`,
   formal:R`$\mathbf x(u,v)=\beta(u)+v\,\delta(u)$. 가우스 곡률 $K\le0$이고, $K=-\dfrac{(\beta'\cdot(\delta\times\delta'))^2}{(EG-F^2)^2}$. $K\equiv0$인 선직면(가전면): 원기둥면, 원뿔면, 접선곡면 — 평면에 펼칠 수 있다(국소등장).`,
   ex:R`쌍곡포물면 $z=xy$: $\mathbf x=(u,0,0)+v(0,1,u)$, $K<0$. 원뿔 옆면은 펼친 전개도에서 측지선 = 선분.`,
   tip:R`가우스의 빼어난 정리: $K$는 제1기본형식만으로 결정 → 국소등장인 곡면은 $K$가 같다(평면과 원기둥, $K=0$).`},
  {k:'christoffel', name:'크리스토펠 기호와 측지선 방정식',
   easy:R`곡면 위에서 "곧게 가는" 곡선의 조건을 좌표로 쓸 때 필요한 계수예요. 제1기본형식 $E,F,G$의 미분만으로 정해져요.`,
   formal:R`$\mathbf x_{ij}=\Gamma_{ij}^1\mathbf x_1+\Gamma_{ij}^2\mathbf x_2+L_{ij}N$. 직교좌표($F=0$)이면 $\Gamma_{11}^1=\frac{E_u}{2E}$, $\Gamma_{11}^2=-\frac{E_v}{2G}$, $\Gamma_{12}^1=\frac{E_v}{2E}$, $\Gamma_{12}^2=\frac{G_u}{2G}$, $\Gamma_{22}^1=-\frac{G_u}{2E}$, $\Gamma_{22}^2=\frac{G_v}{2G}$. 측지선: $\ddot u^k+\sum\Gamma_{ij}^k\dot u^i\dot u^j=0$.`,
   ex:R`회전면에서 자오선은 항상 측지선, 위선은 $f'(u)=0$인(반지름이 극값인) 곳에서만 측지선. 클레로 관계: $r\cos\theta=$ 상수.`,
   tip:R`$F=0$일 때 $K=-\dfrac1{2\sqrt{EG}}\Bigl[\Bigl(\dfrac{E_v}{\sqrt{EG}}\Bigr)_v+\Bigl(\dfrac{G_u}{\sqrt{EG}}\Bigr)_u\Bigr]$.`}
]);

// ───────── 선형대수학 ─────────
add('선형대수학','space/lin',[
  {k:'vspace', name:'벡터공간·부분공간·기저와 차원',
   easy:R`더하기와 스칼라배가 자연스럽게 되는 집합이 벡터공간이에요. 그 안에서 닫혀 있는 부분이 부분공간이에요.`,
   formal:R`**부분공간 판정**: $W\ne\varnothing$, $\mathbf u,\mathbf v\in W$, $c\in F$ ⇒ $\mathbf u+c\mathbf v\in W$. **기저**: 일차독립이고 생성하는 집합, 원소 개수 $=\dim V$. $\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)$. 선형사상 $L:V\to W$의 핵 $\ker L$과 치역(상공간) $\mathrm{Im}L$은 부분공간, $\dim V=\dim\ker L+\dim\mathrm{Im}L$.`,
   ex:R`$M_n(\mathbb R)$ $n^2$차원, 대칭행렬 $\frac{n(n+1)}2$차원, 교대행렬 $\frac{n(n-1)}2$차원, 대각합 0인 행렬 $n^2-1$차원. $\deg\le n$ 다항식 공간 $n+1$차원.`,
   tip:R`$\dim V=n$이면 $n$개 벡터는 "일차독립 ⇔ 생성 ⇔ 기저". 합집합 $W_1\cup W_2$는 보통 부분공간이 아님.`},
  {k:'dualsp', name:'쌍대공간·전치사상',
   easy:R`벡터를 수로 보내는 선형함수들을 모은 공간이 쌍대공간이에요. 행렬에서는 "행벡터"에 해당해요.`,
   formal:R`$V^*=\mathrm{Hom}(V,F)$, $\dim V<\infty$이면 $\dim V^*=\dim V$. 기저 $\{\mathbf v_i\}$의 쌍대기저 $f_i(\mathbf v_j)=\delta_{ij}$. $L:V\to W$의 전치 $L^t:W^*\to V^*$, $L^t(g)=g\circ L$, 행렬은 $[L]^T$. $\mathrm{rank}L^t=\mathrm{rank}L$.`,
   ex:R`$\mathbb R^2$ 기저 $(1,1),(1,-1)$의 쌍대기저: $f_1(x,y)=\frac{x+y}2$, $f_2(x,y)=\frac{x-y}2$.`,
   tip:R`소멸자 $W^0=\{f\in V^*:f|_W=0\}$, $\dim W+\dim W^0=\dim V$.`}
]);
add('선형대수학','eigen/sym',[
  {k:'normalmat', name:'에르미트·유니타리·정규행렬과 슈어 삼각화',
   easy:R`실대칭·직교행렬의 복소 버전이에요. 정규행렬이면 유니타리 행렬로 대각화돼요.`,
   formal:R`$A^*=\bar A^T$. **에르미트** $A^*=A$ (고윳값 실수), **유니타리** $U^*U=I$ (고윳값 절댓값 1), **정규** $AA^*=A^*A$. **슈어 정리**: 모든 복소 정방행렬은 $U^*AU=$ 상삼각(삼각화 가능). **스펙트럼 정리**: $A$가 유니타리 대각화 가능 ⇔ $A$가 정규.`,
   ex:R`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$: 실수에서는 대각화 불가지만 정규행렬이라 $\mathbb C$에서 유니타리 대각화 가능(고윳값 $\pm i$). $\begin{pmatrix}1&1\\0&1\end{pmatrix}$은 정규가 아님.`,
   tip:R`에르미트·교대에르미트·유니타리는 모두 정규. 서로 다른 고윳값의 고유벡터는 직교(정규행렬일 때).`}
]);
add('선형대수학','quad/quad',[
  {k:'svd', name:'특이값 분해(SVD)',
   easy:R`어떤 행렬이든 "회전(직교) → 축 방향 늘이기 → 회전"으로 쪼갤 수 있어요. 늘이는 비율이 특이값이에요.`,
   formal:R`$m\times n$ 실행렬 $A=U\Sigma V^T$ ($U,V$ 직교, $\Sigma$ 대각에 $\sigma_1\ge\cdots\ge\sigma_r>0$). $\sigma_i=\sqrt{\lambda_i(A^TA)}$, $V$의 열 = $A^TA$의 정규직교 고유벡터, $\mathbf u_i=\frac1{\sigma_i}A\mathbf v_i$. $\mathrm{rank}A=r$.`,
   ex:R`$A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$: $A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$, 고윳값 $45,5$ → 특이값 $3\sqrt5,\sqrt5$. $|\det A|=\sigma_1\sigma_2=15$.`,
   tip:R`$\|A\mathbf x\|$의 최댓값($\|\mathbf x\|=1$) $=\sigma_1$. 대칭 양의 정부호이면 특이값 = 고윳값.`}
]);

// ───────── 위상수학 ─────────
add('위상수학','basic/prod',[
  {k:'boxprod', name:'곱위상과 상자위상',
   easy:R`유한 개의 곱에서는 둘이 같아요. 무한 곱에서 곱위상은 "유한 개 좌표만 제한"하는 열린집합으로 만들어요.`,
   formal:R`$\prod X_\alpha$의 **곱위상** 기저: $\prod U_\alpha$ ($U_\alpha$ 열림, 유한 개를 빼고 $U_\alpha=X_\alpha$). **상자위상** 기저: 모든 $\prod U_\alpha$. 곱위상은 사영 $\pi_\alpha$를 연속으로 만드는 가장 거친 위상이고, $f:Z\to\prod X_\alpha$ 연속 ⇔ 모든 $\pi_\alpha\circ f$ 연속.`,
   ex:R`$\mathbb R^\omega$에서 $f(t)=(t,t,t,\dots)$는 곱위상에서 연속, 상자위상에서 불연속($\prod(-\frac1n,\frac1n)$의 역상이 $\{0\}$).`,
   tip:R`튀코노프 정리: 컴팩트 공간들의 곱(곱위상)은 컴팩트. 하우스도르프·연결성도 곱위상에서 보존.`}
]);
add('위상수학','basic/basis',[
  {k:'ordertop', name:'순서위상·하한위상',
   easy:R`순서가 있는 집합은 열린구간들로 위상을 만들 수 있어요. 왼쪽 끝을 포함한 구간으로 만들면 하한위상(조르겐프리 직선)이에요.`,
   formal:R`**순서위상** 기저: $(a,b)$, 최소원 $a_0$가 있으면 $[a_0,b)$, 최대원 $b_0$이 있으면 $(a,b_0]$. $\mathbb R$의 보통위상 = 순서위상. **하한위상** $\mathbb R_\ell$ 기저: $[a,b)$ — 보통위상보다 섬세, $[a,b)$는 열리고 닫힘.`,
   ex:R`$\mathbb R_\ell$: 하우스도르프, 제1가산, 가분($\mathbb Q$ 조밀)이지만 제2가산 아님, 연결 아님, $[0,1]$은 컴팩트 아님. $\mathbb R_\ell\times\mathbb R_\ell$은 정규 아님.`,
   tip:R`사전식 순서 $[0,1]\times[0,1]$: 컴팩트·연결이지만 경로연결 아님, 거리화 불가.`}
]);
add('위상수학','cpt/conn',[
  {k:'locconn', name:'국소연결·연결공간의 사이값 정리',
   easy:R`연결공간의 연속상은 연결이에요. 그래서 실수값 연속함수는 사이값 정리를 만족해요.`,
   formal:R`$f:X\to Y$ 연속, $X$ 연결 ⇒ $f(X)$ 연결. **일반 사이값 정리**: $X$ 연결, $f:X\to\mathbb R$ 연속, $f(a)<r<f(b)$ ⇒ $f(c)=r$인 $c$ 존재. **국소연결**: 각 점의 임의 근방 안에 연결인 근방이 있음. 국소연결 ⇔ 열린집합의 성분이 모두 열림.`,
   ex:R`위상수학자의 사인곡선: 연결이지만 국소연결·경로연결이 아님. $\mathbb Q$: 국소연결 아님(성분이 한 점).`,
   tip:R`연결 + 국소경로연결 ⇒ 경로연결. 연결·경로연결은 국소 성질과 독립.`},
  {k:'limcpt', name:'컴팩트·점렬컴팩트·극한점 컴팩트 비교',
   easy:R`거리공간에서는 셋이 같은데, 일반 위상공간에서는 달라질 수 있어요.`,
   formal:R`컴팩트 ⇒ 극한점 컴팩트(무한집합이 집적점을 가짐). 거리공간: 컴팩트 ⇔ 점렬컴팩트 ⇔ 극한점 컴팩트 ⇔ 완비 + 전유계.`,
   ex:R`$\mathbb N\times\{a,b\}$ ($\{a,b\}$ 비이산): 극한점 컴팩트이지만 컴팩트 아님. 무한 이산공간은 셋 다 아님.`,
   tip:R`컴팩트의 연속상은 컴팩트, 컴팩트 → 하우스도르프 연속 전단사는 위상동형.`}
]);

// ───────── 정수론 ─────────
add('정수론','legendre/leg',[
  {k:'pell', name:'펠 방정식과 연분수',
   easy:R`$x^2-dy^2=1$ 꼴 방정식은 가장 작은 해 하나만 찾으면 나머지 해를 모두 거듭제곱으로 만들어요.`,
   formal:R`$d>0$이 제곱수가 아니면 $x^2-dy^2=1$은 양의 정수해를 무한히 가진다. 최소해 $(x_1,y_1)$에 대해 모든 양의 해는 $x_k+y_k\sqrt d=(x_1+y_1\sqrt d)^k$. 최소해는 $\sqrt d$의 연분수 전개 $[a_0;\overline{a_1,\dots,a_r}]$의 근사분수에서 얻는다: 주기 $r$이 짝수이면 $(p_{r-1},q_{r-1})$, 홀수이면 $(p_{2r-1},q_{2r-1})$.`,
   ex:R`$\sqrt3=[1;\overline{1,2}]$, $r=2$ → $p_1/q_1=2/1$ → $(2,1)$. $\sqrt2=[1;\overline2]$, $r=1$ → $p_1/q_1=3/2$ → $(3,2)$, 다음 해 $(3+2\sqrt2)^2=17+12\sqrt2$.`,
   tip:R`$x^2-dy^2=-1$은 연분수 주기 $r$이 홀수일 때만 해를 가진다.`}
]);
add('정수론','primroot/order',[
  {k:'rsa', name:'RSA 암호의 원리',
   easy:R`큰 수를 소인수분해하기 어렵다는 점을 이용한 암호예요. 오일러 정리가 복호화가 되는 이유예요.`,
   formal:R`$n=pq$, $\varphi(n)=(p-1)(q-1)$, $ed\equiv1\pmod{\varphi(n)}$. 암호화 $c\equiv m^e\pmod n$, 복호화 $m\equiv c^d\pmod n$. 근거: $m^{ed}=m^{1+k\varphi(n)}\equiv m\pmod n$ (오일러 정리, $\gcd(m,n)\ne1$일 때는 중국인 나머지 정리로 확인).`,
   ex:R`$p=5,q=11$: $n=55$, $\varphi=40$, $e=3$ → $d=27$ ($81\equiv1$). $m=2$: $c=8$, $8^{27}\equiv2\pmod{55}$.`,
   tip:R`$d$는 $e$의 $\bmod\varphi(n)$ 역원 → 유클리드 호제법으로 계산.`}
]);

// ───────── 이산수학 ─────────
add('이산수학','comb/count',[
  {k:'binom2', name:'합·곱의 법칙, 이항정리와 파스칼 항등식',
   easy:R`경우를 나누면 더하고(합), 단계를 이어 가면 곱해요(곱). 조합 항등식은 대부분 이항정리나 "두 가지로 세기"로 증명해요.`,
   formal:R`$(x+y)^n=\sum_{k=0}^n\binom nk x^{n-k}y^k$. 파스칼: $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$. 중복조합 $\binom{n+k-1}k$ ($x_1+\cdots+x_n=k$의 음 아닌 정수해 개수). 방데르몽드: $\sum_i\binom mi\binom n{k-i}=\binom{m+n}k$.`,
   ex:R`$\sum\binom nk=2^n$, $\sum(-1)^k\binom nk=0$, $\sum k\binom nk=n2^{n-1}$ (미분 또는 위원회–위원장 세기).`,
   tip:R`조합적 증명: 같은 대상을 두 방법으로 세어 등식. 하키스틱: $\sum_{i=k}^n\binom ik=\binom{n+1}{k+1}$.`}
]);
add('이산수학','graph/struct',[
  {k:'dijkstra', name:'최단경로(다익스트라)와 최소신장트리',
   easy:R`가중치 그래프에서 가장 가까운 꼭짓점부터 하나씩 확정해 가는 것이 다익스트라 알고리즘이에요.`,
   formal:R`**다익스트라**(음 아닌 가중치): 시작점 거리 0, 나머지 $\infty$ → 미확정 중 최소 거리 꼭짓점 $u$ 확정 → 이웃 $v$에 대해 $d(v)\leftarrow\min(d(v),d(u)+w(u,v))$ 반복. **최소신장트리**: 크루스칼(가벼운 변부터, 사이클 안 생기면 추가), 프림(트리에 붙은 가장 가벼운 변 추가). 신장트리는 변 $n-1$개.`,
   ex:R`가중치가 모두 다르면 최소신장트리는 유일.`,
   tip:R`케일리 공식: $K_n$의 신장트리 수 $n^{n-2}$. 일반 그래프는 행렬–트리 정리(라플라시안 여인수).`}
]);

// ───────── 확률과 통계 ─────────
add('확률과 통계','trans/basic',[
  {k:'hypergeo', name:'초기하분포',
   easy:R`비복원추출에서 "성공" 개수의 분포예요. 복원추출이면 이항분포가 돼요.`,
   formal:R`$N$개 중 성공 $K$개, $n$개 비복원 추출: $P(X=k)=\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$. $E(X)=n\frac KN$, $V(X)=n\frac KN\left(1-\frac KN\right)\dfrac{N-n}{N-1}$.`,
   ex:R`흰 공 4, 검은 공 6에서 3개: 흰 공 2개일 확률 $\dfrac{\binom42\binom61}{\binom{10}3}=\dfrac{36}{120}=0.3$.`,
   tip:R`$\frac{N-n}{N-1}$: 유한모집단 수정계수. $N\to\infty$이면 이항분포 $B(n,K/N)$에 가까워진다.`}
]);
add('확률과 통계','normal/ci',[
  {k:'mle', name:'점추정: 불편추정량과 최대우도추정',
   easy:R`모수를 한 값으로 추정하는 방법이에요. 평균적으로 맞으면 불편, 관측값이 나올 가능성을 최대로 하는 값이 최대우도추정량이에요.`,
   formal:R`$E(\hat\theta)=\theta$이면 불편. $\bar X$는 $\mu$의 불편추정량, $S^2=\frac1{n-1}\sum(X_i-\bar X)^2$은 $\sigma^2$의 불편추정량. 우도함수 $L(\theta)=\prod f(x_i;\theta)$, $\frac{d}{d\theta}\ln L=0$으로 최대우도추정량.`,
   ex:R`베르누이($p$): $\hat p=\bar x$. 지수분포($\lambda$): $\hat\lambda=1/\bar x$. 정규분포: $\hat\mu=\bar x$, $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$(불편 아님).`,
   tip:R`신뢰구간 $\bar x\pm z_{\alpha/2}\frac\sigma{\sqrt n}$의 의미: 같은 방법으로 만든 구간 중 약 $(1-\alpha)$가 $\mu$를 포함.`}
]);

// ───────── 미적분학 ─────────
add('미적분학','mvcalc/lim',[
  {k:'implicit', name:'음함수 정리·역함수 정리',
   easy:R`$F(x,y)=0$이 어떤 점 근처에서 $y=g(x)$로 풀리는 조건은 $F_y\ne0$이에요. 미분은 식을 몰라도 구할 수 있어요.`,
   formal:R`$F$가 $C^1$, $F(a,b)=0$, $F_y(a,b)\ne0$ ⇒ $(a,b)$ 근방에서 $y=g(x)$로 유일하게 풀리고 $g'(x)=-\dfrac{F_x}{F_y}$. **역함수 정리**: $f:\mathbb R^n\to\mathbb R^n$이 $C^1$이고 야코비 행렬식 $\det Df(\mathbf a)\ne0$ ⇒ $\mathbf a$ 근방에서 $C^1$ 역함수, $D(f^{-1})=(Df)^{-1}$.`,
   ex:R`$x^2+y^2=1$: $(0,\pm1)$ 근방에서는 $y=\pm\sqrt{1-x^2}$로 풀리고 $(\pm1,0)$에서는 $F_y=0$이라 $y$로 풀리지 않음. 극좌표 변환은 $r\ne0$에서 국소 역함수.`,
   tip:R`세 변수: $F(x,y,z)=0$, $F_z\ne0$ ⇒ $z_x=-F_x/F_z$, $z_y=-F_y/F_z$.`}
]);
})();
