// 이론서 보강 — 이산수학
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['이산수학'] = {
home:{ adjpow:'graph/matrix' },
merge:{},
more:{
  charpoly:{ways:[
    {n:'서로 다른 근', f:R`$a_n=c_1r_1^n+c_2r_2^n$`, w:''},
    {n:'중근', f:R`$a_n=(c_1+c_2n)r^n$`, w:''},
    {n:'복소근', f:R`$r^n(c_1\cos n\theta+c_2\sin n\theta)$, $re^{\pm i\theta}$`, w:''},
    {n:'비제차 특수해', f:R`$f(n)=$다항식 → 같은 차수 다항식, $f(n)=s^n$ → $Cs^n$ ($s$가 특성근이면 $n$ 곱하기)`, w:''}
  ]},
  chrom:{ways:[
    {n:'대표값', f:R`$\chi(K_n)=n$, 이분그래프 $2$, 홀수 사이클 $3$, 평면그래프 $\le4$`, w:''},
    {n:'하한', f:R`$\chi\ge\omega$ (최대 클리크), $\chi\ge\frac{V}{\alpha}$ ($\alpha$: 최대 독립집합)`, w:''},
    {n:'상한', f:R`$\chi\le\Delta+1$ (탐욕 채색); 브룩스: 완전그래프·홀수 사이클이 아니면 $\chi\le\Delta$`, w:''},
    {n:'채색다항식', f:R`$P(K_n,k)=k(k-1)\cdots(k-n+1)$, 트리 $k(k-1)^{n-1}$, 사이클 $(k-1)^n+(-1)^n(k-1)$`, w:''}
  ]},
  planar:{ways:[
    {n:'오일러 공식', f:R`연결 평면그래프: $V-E+F=2$`, w:''},
    {n:'변의 상한', f:R`$E\le3V-6$; 삼각형 없으면 $E\le2V-4$`, w:R`$K_5$: $10>9$, $K_{3,3}$: $9>8$ → 비평면.`},
    {n:'쿠라토프스키', f:R`평면 ⇔ $K_5$, $K_{3,3}$의 세분을 부분그래프로 갖지 않음`, w:''},
    {n:'차수 조건', f:R`평면그래프는 차수 $\le5$인 꼭짓점이 있다`, w:''}
  ]}
},
add:{
'gen/gf':[
  {k:'gftable', nk:true, name:'자주 쓰는 생성함수 표',
   easy:R`세기 문제를 다항식 곱셈으로 바꾸는 사전이에요.`,
   ways:[
    {n:R`$\frac1{1-x}$`, f:R`$\sum x^n$`, w:''},
    {n:R`$\frac1{(1-x)^k}$`, f:R`$\sum\binom{n+k-1}{n}x^n$ (중복조합)`, w:''},
    {n:R`$\frac{1-x^{m+1}}{1-x}$`, f:R`$1+x+\cdots+x^m$ (최대 $m$개)`, w:''},
    {n:R`$\frac1{1-x^2}$`, f:R`짝수 개만`, w:''},
    {n:R`$\prod_{k\ge1}\frac1{1-x^k}$`, f:R`분할수 $p(n)$`, w:R`서로 다른 부분으로 분할 $\prod(1+x^k)$ = 홀수 부분 분할.`},
    {n:R`$e^x$ (지수생성함수)`, f:R`순서 있는 배치. $\left(\frac{e^x+e^{-x}}2\right)$: 짝수 개`, w:''}
   ]}
],
'gen/rec':[
  {k:'recmodel', nk:true, name:'점화식 세우기 대표 유형',
   easy:R`마지막 단계(또는 첫 단계)로 경우를 나누면 점화식이 나와요.`,
   ways:[
    {n:'타일링', f:R`$2\times n$ 판을 $1\times2$로: $a_n=a_{n-1}+a_{n-2}$`, w:''},
    {n:'연속 금지 이진열', f:R`"11" 없는 길이 $n$: $a_n=a_{n-1}+a_{n-2}$`, w:''},
    {n:'하노이 탑', f:R`$a_n=2a_{n-1}+1$ → $2^n-1$`, w:''},
    {n:'평면 분할', f:R`직선 $n$개: $a_n=a_{n-1}+n$ → $\frac{n^2+n+2}2$`, w:''},
    {n:'카탈랑', f:R`$C_{n+1}=\sum C_kC_{n-k}$, $C_n=\frac1{n+1}\binom{2n}n$`, w:R`괄호 쌍, 대각선 아래 경로, 삼각분할.`}
   ]}
],
'graph/struct':[
  {k:'delcon', nk:true, name:'제거-축약 정리 (채색다항식)',
   easy:R`변 하나를 지운 그래프와 그 변을 줄여 두 점을 합친 그래프로 쪼개서, 채색다항식을 더 간단한 그래프들로 계산해요.`,
   formal:R`변 $e=\{u,v\}$에 대해 $P(G,k)=P(G-e,k)-P(G/e,k)$. ($G-e$: $e$ 제거, $G/e$: $u,v$를 한 점으로 축약) 꼭짓점 $n$개·변 $m$개인 단순그래프의 $P(G,k)=k^n-mk^{n-1}+\cdots$는 $n$차 다항식이며 계수의 부호가 번갈아 나타난다.`,
   ex:R`나무(꼭짓점 $n$): $k(k-1)^{n-1}$. 완전그래프 $K_n$: $k(k-1)\cdots(k-n+1)$. 순환그래프 $C_n$: $(k-1)^n+(-1)^n(k-1)$. 채색수 $\chi(G)$ = $P(G,k)>0$인 최소 $k$.`,
   tip:R`생성수형도 개수도 같은 꼴의 점화식 $\tau(G)=\tau(G-e)+\tau(G/e)$ (부호가 +). 행렬-수형도 정리(라플라시안 여인수)와 함께.`},
  {k:'euler', nk:true, name:'오일러 회로·해밀턴 회로',
   easy:R`모든 변을 한 번씩(오일러)은 차수로 바로 판정. 모든 꼭짓점을 한 번씩(해밀턴)은 충분조건만 있어요.`,
   formal:R`연결그래프: 오일러 회로 ⇔ 모든 차수 짝수; 오일러 경로 ⇔ 홀수 차수 꼭짓점 $0$개 또는 $2$개. 디랙: $V\ge3$, 모든 $\deg\ge\frac V2$ ⇒ 해밀턴. 오레: 비인접 $u,v$에서 $\deg u+\deg v\ge V$ ⇒ 해밀턴.`,
   ex:R`$K_n$: $n$ 홀수일 때 오일러 회로. $K_{m,n}$: 해밀턴 ⇔ $m=n\ge2$.`},
  {k:'tree', nk:true, name:'트리의 성질과 개수',
   easy:R`사이클 없는 연결그래프. 변은 꼭짓점보다 하나 적어요.`,
   formal:R`$V$개 꼭짓점 트리: $E=V-1$, 두 꼭짓점 사이 경로 유일, 잎 $\ge2$. 케일리: 이름 붙은 $n$개 꼭짓점 트리 $n^{n-2}$개.`,
   ex:R`$K_4$의 신장트리 $16$개.`},
  {k:'bipartite', nk:true, name:'이분그래프 판정과 홀의 정리',
   easy:R`두 색으로 칠할 수 있으면 이분그래프. 홀수 사이클이 하나라도 있으면 아니에요.`,
   formal:R`이분 ⇔ 홀수 사이클 없음. 홀: $X$를 덮는 매칭 존재 ⇔ 모든 $S\subseteq X$에 대해 $|N(S)|\ge|S|$.`,
   ex:R`$C_6$ 이분, $C_5$ 아님.`},
  {k:'iso', nk:true, name:'그래프 동형 판정: 불변량',
   easy:R`꼭짓점·변 수, 차수열, 사이클 길이, 연결성분 수 중 하나라도 다르면 동형이 아니에요.`,
   formal:R`동형이면 차수열·고윳값(스펙트럼)·채색수·둘레(girth)가 같다. 역은 성립하지 않음.`,
   ex:R`같은 차수열인데 비동형: $C_6$과 $C_3\cup C_3$.`}
],
'graph/matrix':[
  {k:'matrixtree', nk:true, name:'행렬-트리 정리 (키르히호프)',
   easy:R`라플라시안 행렬에서 한 행·한 열을 지운 행렬식 = 신장트리 개수.`,
   formal:R`$\tau(G)=\det L_{ii}=\frac1n\lambda_2\lambda_3\cdots\lambda_n$ ($L$의 $0$ 아닌 고윳값).`,
   ex:R`$K_n$: 고윳값 $0,n,\dots,n$ → $\frac1nn^{n-1}=n^{n-2}$.`},
  {k:'spectrum', nk:true, name:'인접행렬의 고윳값',
   easy:R`고윳값 정보로 그래프 성질이 나와요.`,
   formal:R`$K_n$: $n-1$ (1개), $-1$ ($n-1$개). $k$-정규 ⇒ 최대 고윳값 $k$. 이분 ⇔ 스펙트럼이 $0$에 대해 대칭. $\mathrm{tr}A^2=2E$, $\mathrm{tr}A^3=6\times$(삼각형 수).`,
   ex:R`$C_4$: $2,0,0,-2$.`}
],
'comb/count':[
  {k:'catalan', nk:true, name:'카탈란 수',
   easy:R`격자에서 오른쪽·위로만 가되 대각선 아래로 내려가지 않는 경로의 수 같은, '한쪽이 다른 쪽을 앞지르지 않는' 경우의 수예요.`,
   formal:R`$C_n=\dfrac1{n+1}\binom{2n}n=\binom{2n}n-\binom{2n}{n+1}$. 점화식 $C_{n+1}=\sum_{i=0}^nC_iC_{n-i}$, $C_0=1$: $1,1,2,5,14,42,\dots$ 생성함수 $C(x)=\dfrac{1-\sqrt{1-4x}}{2x}$.`,
   ex:R`괄호 $n$쌍의 올바른 배열, 볼록 $(n+2)$각형의 삼각분할, 꼭짓점 $n+1$개 이진트리 꼴… 모두 $C_n$.`,
   tip:R`$\binom{2n}{n+1}$은 반사원리(처음 대각선을 넘는 지점 이후를 뒤집기)로 센 '나쁜 경로' 수.`},
  {k:'inclexcl', nk:true, name:'포함배제 원리와 교란순열',
   easy:R`"하나도 ~ 아닌" 경우는 전체에서 조건별로 빼고 겹친 것을 다시 더해요.`,
   formal:R`$|A_1\cup\cdots\cup A_n|=\sum|A_i|-\sum|A_i\cap A_j|+\cdots$. 교란순열 $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$, $D_n=(n-1)(D_{n-1}+D_{n-2})$.`,
   ex:R`$D_3=2$, $D_4=9$, $D_5=44$. $\frac{D_n}{n!}\to\frac1e$.`},
  {k:'surj', nk:true, name:'전사함수 개수와 스털링 수',
   easy:R`$n$개를 $k$개 상자에 빈 상자 없이: 상자 구별 여부에 따라 공식이 달라요.`,
   ways:[
    {n:'전사함수 (상자 구별)', f:R`$\sum_{i=0}^k(-1)^i\binom ki(k-i)^n=k!\,S(n,k)$`, w:''},
    {n:'제2종 스털링 수 (상자 구별 X)', f:R`$S(n,k)=S(n-1,k-1)+kS(n-1,k)$`, w:R`$S(4,2)=7$.`},
    {n:'공 구별 X, 상자 구별', f:R`$\binom{n-1}{k-1}$ (빈 상자 없이)`, w:''},
    {n:'둘 다 구별 X', f:R`분할수 $p(n,k)$`, w:''}
   ]},
  {k:'pigeon', nk:true, name:'비둘기집 원리',
   easy:R`$n+1$개를 $n$칸에 넣으면 어딘가 두 개 이상. 일반형은 $\lceil\frac Nk\rceil$.`,
   formal:R`$N$개를 $k$칸 ⇒ 어떤 칸에 $\left\lceil\frac Nk\right\rceil$개 이상.`,
   ex:R`$1\sim2n$에서 $n+1$개를 고르면 한 수가 다른 수를 나누는 쌍이 있다 (홀수 부분으로 칸 나누기).`}
]
}
};
})();
