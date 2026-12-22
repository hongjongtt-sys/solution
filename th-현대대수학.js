// 이론서 보강 — 현대대수학: 카드 합치기(merge), 여러 방법 묶기(more), 미출제 중요 개념(add, nk:true)
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['현대대수학'] = {
home:{
  ftgt:'galois/corr', fixed:'galois/auto', tower:'galois/ext', cyclicsub:'group/cyclic', sylow:'group/exist',
  charac:'ring/char', abcls:'group/struct', normal:'group/hom', primroot:'group/cyclic', finmult:'galois/finite'
},
merge:{
  legendreC:'qr', rootsC:'roots1',
  'n:확대차수':'degree', 'n:의차수':'degree', 'n:갈루아군과기본정리':'ftgt',
  'n:1의거듭제곱근과극형식':'roots1', 'n:약수개수공식':'cyclicsub'
},
more:{
  degree:{ways:[
    {n:'최소다항식의 차수', f:R`$[F(\alpha):F]=\deg m_\alpha(x)$`, w:R`$\alpha$가 만족하는 기약 다항식을 찾을 수 있을 때 (아이젠슈타인·유리근 정리로 기약 확인).`},
    {n:'탑 법칙', f:R`$[K:F]=[K:E][E:F]$`, w:R`중간체를 거칠 때. 약수 관계로 차수의 후보를 좁힐 때.`},
    {n:'서로소 차수의 합성', f:R`$[F(\alpha):F]=m$, $[F(\beta):F]=n$, $\gcd(m,n)=1$ ⇒ $[F(\alpha,\beta):F]=mn$`, w:R`두 원소를 덧붙일 때 ($\mathbb Q(\sqrt2,\sqrt[3]{5})$의 차수 $6$).`},
    {n:'갈루아군의 위수', f:R`$K/F$ 갈루아 ⇒ $[K:F]=|\mathrm{Gal}(K/F)|$`, w:R`군을 먼저 알 때 (원분체 $|\mathbb Z_n^*|=\varphi(n)$).`},
    {n:'분해체 차수의 상한', f:R`$n$차식의 분해체: $[K:F]\le n!$, $\mathrm{Gal}\le S_n$`, w:R`후보를 줄이는 첫 단계.`}
  ]},
  ftgt:{ways:[
    {n:'중간체 개수', f:R`중간체 개수 $=$ $\mathrm{Gal}(K/F)$의 부분군 개수`, w:R`"부분체를 모두 구하라/개수를 구하라".`},
    {n:'차수 ↔ 지수', f:R`$[E:F]=d$인 중간체 ↔ 지수 $d$ (위수 $|G|/d$)인 부분군`, w:R`"차수가 $d$인 중간체" 개수.`},
    {n:'갈루아 중간체', f:R`$E/F$ 갈루아 ⇔ $\mathrm{Gal}(K/E)\trianglelefteq G$, 이때 $\mathrm{Gal}(E/F)\cong G/\mathrm{Gal}(K/E)$`, w:R`"$F$ 위에서 정규(갈루아)인 중간체" 개수 = 정규부분군 개수.`}
  ]},
  cycgen:{ways:[
    {n:'원소의 위수', f:R`$|a|=n$이면 $|a^k|=\dfrac{n}{\gcd(n,k)}$`, w:R`$\mathbb Z_n$에서는 $|k|=\frac n{\gcd(n,k)}$.`},
    {n:'생성원 개수', f:R`$\varphi(n)$개 ($\gcd(k,n)=1$인 $a^k$)`, w:''},
    {n:'위수 $d$인 원소 개수', f:R`$d\mid n$이면 정확히 $\varphi(d)$개`, w:R`$\sum_{d\mid n}\varphi(d)=n$으로 검산.`},
    {n:'부분군', f:R`$d\mid n$마다 위수 $d$인 부분군이 **유일**: $\langle a^{n/d}\rangle$. 개수 $=d(n)$ (약수 개수)`, w:''}
  ]},
  dirprod:{ways:[
    {n:'곱의 위수', f:R`$|(a,b)|=\mathrm{lcm}(|a|,|b|)$`, w:''},
    {n:'순환 판정', f:R`$\mathbb Z_m\times\mathbb Z_n$ 순환 ⇔ $\gcd(m,n)=1$`, w:''},
    {n:'위수 $d$인 원소 세기', f:R`$\#\{(a,b):\mathrm{lcm}(|a|,|b|)=d\}$ = 각 성분 위수 쌍별로 $\varphi(d_1)\varphi(d_2)$ 합`, w:R`또는 "위수가 $d$를 나누는 원소 수 $\gcd(m,d)\gcd(n,d)$"에서 빼기.`}
  ]},
  cycdec:{ways:[
    {n:'위수', f:R`서로소 순환의 길이들의 최소공배수`, w:''},
    {n:'부호', f:R`$\mathrm{sgn}\,\sigma=(-1)^{n-(\text{순환 개수, 고정점 포함})}$; 짝치환 ⇔ 짝수 길이 순환이 짝수 개`, w:''},
    {n:'켤레', f:R`$S_n$에서 켤레 ⇔ 같은 순환형`, w:''},
    {n:'순환형별 개수', f:R`길이 $k$ 순환이 $m_k$개: $\dfrac{n!}{\prod_k k^{m_k}m_k!}$`, w:R`$S_5$에서 위수 $6$ 원소: $(3)(2)$형 $\frac{120}{3\cdot2}=20$개.`}
  ]},
  iso1:{ways:[
    {n:'제1 동형정리', f:R`$G/\ker\varphi\cong\mathrm{im}\,\varphi$, $|G|=|\ker\varphi|\cdot|\mathrm{im}\,\varphi|$`, w:R`잉여군의 정체를 밝힐 때: 핵이 그 부분군인 전사 준동형을 만든다.`},
    {n:'제2 동형정리', f:R`$N\trianglelefteq G$, $H\le G$ ⇒ $HN/N\cong H/(H\cap N)$`, w:R`$|HN|=\frac{|H||N|}{|H\cap N|}$.`},
    {n:'제3 동형정리', f:R`$K\le H$, 둘 다 정규 ⇒ $(G/K)/(H/K)\cong G/H$`, w:''},
    {n:'대응정리', f:R`$G/N$의 부분군 ↔ $N$을 포함하는 $G$의 부분군`, w:R`$\mathbb Z/n\mathbb Z$의 부분군 ↔ $n$의 약수.`}
  ]},
  quotient:{ways:[
    {n:'체 판정', f:R`$F[x]/\langle f\rangle$ 체 ⇔ $f$ 기약`, w:''},
    {n:'원소 개수', f:R`$|F|=q$이면 $q^{\deg f}$개`, w:''},
    {n:'역원', f:R`확장 유클리드: $a(x)f(x)+b(x)g(x)=1$ → $\overline{g}^{-1}=\overline{b}$`, w:''},
    {n:'구조', f:R`$f=f_1^{e_1}\cdots f_r^{e_r}$ ⇒ $F[x]/\langle f\rangle\cong\prod F[x]/\langle f_i^{e_i}\rangle$ (중국인의 나머지)`, w:R`극대 아이디얼 개수 $=$ 서로 다른 기약 인수 개수.`}
  ]},
  gauss:{ways:[
    {n:'노름과 단원', f:R`$N(a+bi)=a^2+b^2$, 단원 $\pm1,\pm i$`, w:''},
    {n:'잉여환 크기', f:R`$|\mathbb Z[i]/\langle a+bi\rangle|=a^2+b^2$`, w:''},
    {n:'소수의 분해', f:R`$2=-i(1+i)^2$; $p\equiv1\pmod4$ ⇒ $p=(a+bi)(a-bi)$; $p\equiv3\pmod4$ ⇒ $p$는 $\mathbb Z[i]$에서도 소원`, w:R`$\mathbb Z[i]/\langle p\rangle$ 체 ⇔ $p\equiv3\pmod4$.`}
  ]}
},
add:{
'galois/ext':[
  {k:'kronecker', nk:true, name:'크로네커 정리 (근을 갖는 확대체의 존재)',
   easy:R`체 위의 어떤 다항식이든, 그 근을 하나 품은 더 큰 체를 항상 만들 수 있어요. 기약다항식 $p(x)$로 나눈 잉여환 $F[x]/\langle p\rangle$이 바로 그 체예요.`,
   formal:R`체 $F$와 상수가 아닌 $f(x)\in F[x]$에 대해, $f(\alpha)=0$인 $\alpha$를 포함하는 $F$의 확대체 $E$가 존재한다. 증명: $f$의 기약인수 $p(x)$를 잡으면 $\langle p\rangle$는 극대 아이디얼이므로 $E=F[x]/\langle p\rangle$는 체이고, $\alpha=x+\langle p\rangle$가 $p(\alpha)=0$을 만족한다. 이때 $[E:F]=\deg p$, 기저 $1,\alpha,\dots,\alpha^{\deg p-1}$.`,
   ex:R`$\mathbb R[x]/\langle x^2+1\rangle\cong\mathbb C$. $\mathbb Z_2[x]/\langle x^2+x+1\rangle$은 원소 4개인 체 $\mathbb F_4$.`,
   tip:R`반복 적용 → 분해체의 존재. $F(\alpha)\cong F[x]/\langle \mathrm{irr}(\alpha,F)\rangle$ 꼴로 '어떤 체와 동형인 잉여환인가'를 찾는 것이 확대체 문제의 기본 아이디어.`},
  {k:'galtypes', name:'갈루아군 한눈에: 대표 확대 유형',
   easy:R`자주 나오는 확대는 갈루아군이 정해져 있어요. 유형을 알아보면 차수·중간체가 바로 나와요.`,
   ways:[
    {n:R`이차체 합성 $\mathbb Q(\sqrt a,\sqrt b)$`, f:R`차수 $4$이면 $\mathbb Z_2\times\mathbb Z_2$, 중간체 $\mathbb Q(\sqrt a),\mathbb Q(\sqrt b),\mathbb Q(\sqrt{ab})$`, w:R`$a,b,ab$가 모두 제곱수가 아닐 때.`},
    {n:R`원분체 $\mathbb Q(\zeta_n)$`, f:R`$\mathrm{Gal}\cong\mathbb Z_n^*$, 차수 $\varphi(n)$`, w:R`$\zeta_n\mapsto\zeta_n^k$ $(\gcd(k,n)=1)$.`},
    {n:R`$x^p-a$ ($p$ 소수, $a$는 $p$제곱 아님)`, f:R`분해체 $\mathbb Q(\zeta_p,\sqrt[p]a)$, 차수 $p(p-1)$, $\mathrm{Gal}\cong\mathbb Z_p\rtimes\mathbb Z_p^*$`, w:R`$p=3$: $x^3-2$ → $S_3$ (차수 $6$).`},
    {n:'기약 3차식', f:R`판별식 $D$가 제곱수 ⇒ $A_3\cong\mathbb Z_3$, 아니면 $S_3$`, w:R`실근 1개(허근 2개)면 항상 $S_3$.`},
    {n:R`유한체 $\mathbb F_{p^n}/\mathbb F_p$`, f:R`$\mathbb Z_n$, 프로베니우스 $x\mapsto x^p$가 생성`, w:''}
   ]},
  {k:'disc3', nk:true, name:'3차 다항식의 판별식과 갈루아군',
   easy:R`기약 3차식의 갈루아군은 $A_3$ 아니면 $S_3$. 판별식이 유리수의 제곱이면 $A_3$이에요.`,
   formal:R`$f=x^3+px+q$의 판별식 $D=-4p^3-27q^2=\prod_{i<j}(\alpha_i-\alpha_j)^2$. $f$ 기약일 때 $\sqrt D\in\mathbb Q$ ⇔ $\mathrm{Gal}=A_3$.`,
   ex:R`$x^3-3x+1$: $D=108-27=81=9^2$ → $A_3$ (분해체 차수 $3$). $x^3-2$: $D=-108$ → $S_3$.`,
   tip:R`$D<0$이면 실근 1개 → 복소켤레가 홀치환 → 바로 $S_3$.`},
  {k:'construct', nk:true, name:'작도 가능성 (자와 컴퍼스)',
   easy:R`자와 컴퍼스로 만든 수는 이차 확대를 반복해서 얻어요. 그래서 차수가 $2$의 거듭제곱이 아니면 작도 불가능.`,
   formal:R`$\alpha$ 작도 가능 ⇒ $[\mathbb Q(\alpha):\mathbb Q]=2^k$. 정$n$각형 작도 가능 ⇔ $\varphi(n)$이 $2$의 거듭제곱 ($n=2^k p_1\cdots p_r$, $p_i$ 서로 다른 페르마 소수).`,
   ex:R`각의 삼등분($60^\circ$): $\cos20^\circ$는 $8x^3-6x-1$의 근(차수 $3$) → 불가. 배적: $\sqrt[3]2$ 차수 $3$ → 불가. 정$17$각형 가능, 정$7$·$9$각형 불가($\varphi=6$).`},
  {k:'separable', nk:true, name:'분리가능성·완전체·중근 판정',
   easy:R`중근이 없는 기약식이면 분해체가 갈루아 확대예요. 표수 $0$인 체와 유한체 위에서는 기약식이 항상 중근이 없어요.`,
   formal:R`$f$가 중근을 가짐 ⇔ $\gcd(f,f')\ne1$. 표수 $0$·유한체는 완전체(모든 기약식 분리가능). 반례: $\mathbb F_p(t)$ 위 $x^p-t$.`,
   ex:R`$\mathbb F_p$ 위 $x^{p^n}-x$: 도함수 $-1$ → 중근 없음 → $p^n$개의 서로 다른 근.`},
  {k:'solvable', nk:true, name:'가해군과 근호 해법 (5차 방정식)',
   easy:R`방정식이 근호로 풀림 ⇔ 갈루아군이 가해군. $S_5$는 가해군이 아니라 일반 5차 방정식은 근의 공식이 없어요.`,
   formal:R`기약 5차식 $f\in\mathbb Q[x]$의 실근이 정확히 3개면 $\mathrm{Gal}=S_5$ (5-순환 + 호환이 $S_5$를 생성).`,
   ex:R`$x^5-4x+2$: 아이젠슈타인($p=2$)으로 기약, 실근 3개 → $S_5$, 근호로 못 풂.`}
],
'galois/corr':[
  {k:'subcount', name:'주요 군의 부분군 개수 표',
   easy:R`중간체 개수 = 부분군 개수. 자주 나오는 군의 부분군 수를 외워 두면 검산이 빨라요.`,
   ways:[
    {n:R`$\mathbb Z_n$`, f:R`$d(n)$개 (약수마다 하나)`, w:''},
    {n:R`$\mathbb Z_2\times\mathbb Z_2$`, f:R`$5$개 (자명, 위수 2짜리 3개, 전체)`, w:R`$\mathbb Q(\sqrt a,\sqrt b)$.`},
    {n:R`$S_3$`, f:R`$6$개 (위수 1, 2×3, 3, 6), 정규: $\{e\},A_3,S_3$`, w:R`$x^3-2$의 분해체.`},
    {n:R`$D_4$ (위수 8)`, f:R`$10$개 (위수 2: 5개, 위수 4: 3개)`, w:R`$x^4-2$의 분해체.`},
    {n:R`$Q_8$`, f:R`$6$개, 모두 정규`, w:''},
    {n:R`$A_4$`, f:R`$10$개, 위수 6 부분군 없음`, w:R`라그랑주 정리의 역이 거짓인 대표 예.`}
   ]}
],
'galois/auto':[
  {k:'autocount', nk:true, name:'자기동형사상 개수와 "켤레로만 보낸다"',
   easy:R`$\sigma\in\mathrm{Aut}(K/F)$는 $\alpha$를 $\alpha$의 최소다항식의 근으로만 보낼 수 있어요. 그 근이 $K$ 안에 없으면 갈 곳이 없어요.`,
   formal:R`$|\mathrm{Aut}(K/F)|\le[K:F]$, 등호 ⇔ $K/F$ 갈루아.`,
   ex:R`$\mathbb Q(\sqrt[3]2)$: 다른 근 $\sqrt[3]2\omega$가 실수체 밖 → $\mathrm{Aut}$ 자명, $[K:\mathbb Q]=3$이라 갈루아 아님.`}
],
'galois/finite':[
  {k:'irrcount', nk:true, name:'유한체 위 기약다항식 세기',
   easy:R`$x^{p^n}-x$는 $\mathbb F_p$ 위에서 차수가 $n$의 약수인 모든 모닉 기약다항식의 곱이에요. 차수를 비교하면 개수가 나와요.`,
   formal:R`$N_d$ = 차수 $d$ 모닉 기약다항식 개수: $\sum_{d\mid n}dN_d=p^n$.`,
   ex:R`$p=2$: $N_1=2$, $2N_2+2=4$ → $N_2=1$ ($x^2+x+1$), $3N_3+2=8$ → $N_3=2$, $4N_4+2+2=16$ → $N_4=3$.`}
],
'group/cyclic':[
  {k:'autzn', nk:true, name:R`$\mathrm{Aut}(\mathbb Z_n)\cong\mathbb Z_n^*$`,
   easy:R`자기동형사상은 $1$을 어느 생성원으로 보내는지로 정해져요. 그래서 개수는 $\varphi(n)$.`,
   formal:R`$\varphi_k(x)=kx$ $(\gcd(k,n)=1)$, $\mathrm{Aut}(\mathbb Z_n)\cong\mathbb Z_n^*$. $\mathbb Z_n^*$ 순환 ⇔ $n=1,2,4,p^k,2p^k$ ($p$ 홀수 소수).`,
   ex:R`$\mathrm{Aut}(\mathbb Z_8)\cong\mathbb Z_8^*=\{1,3,5,7\}\cong\mathbb Z_2\times\mathbb Z_2$ (순환 아님).`}
],
'group/hom':[
  {k:'homcount', nk:true, name:R`준동형사상 개수 세기 $\mathbb Z_m\to\mathbb Z_n$`,
   easy:R`$\varphi(1)$만 정하면 끝. $\varphi(1)$의 위수가 $m$을 나눠야 하니 가능한 값의 수를 세요.`,
   formal:R`$\mathrm{Hom}(\mathbb Z_m,\mathbb Z_n)$의 개수 $=\gcd(m,n)$. 전사가 되려면 $\varphi(1)$이 $\mathbb Z_n$의 생성원 & $n\mid m$.`,
   ex:R`$\mathbb Z_{12}\to\mathbb Z_{18}$: $\gcd=6$개 ($\varphi(1)\in\{0,3,6,9,12,15\}$).`},
  {k:'cayley', nk:true, name:'케일리 정리',
   easy:R`모든 군은 어떤 치환군의 부분군과 같아요 (왼쪽 곱셈이 치환).`,
   formal:R`$|G|=n$ ⇒ $G\hookrightarrow S_n$, $g\mapsto(x\mapsto gx)$.`,
   ex:R`위수 $6$ 군은 $S_6$의 부분군과 동형.`}
],
'group/struct':[
  {k:'dihedral', nk:true, name:'정이면체군 $D_n$',
   easy:R`정$n$각형을 제자리에 겹쳐 놓는 모든 움직임(회전 $n$개 + 뒤집기 $n$개)을 모은 군이에요. 위수는 $2n$이고 $n\ge3$이면 비가환이에요.`,
   formal:R`$D_n=\langle r,s\mid r^n=s^2=e,\ srs^{-1}=r^{-1}\rangle$, $|D_n|=2n$. 원소: 회전 $e,r,\dots,r^{n-1}$, 대칭 $s,sr,\dots,sr^{n-1}$ (모든 대칭은 위수 2). 회전 부분군 $\langle r\rangle\cong\mathbb Z_n$은 지표 2인 **정규부분군**이다.`,
   ways:[
    {n:'중심', f:R`$n$ 홀수: $Z(D_n)=\{e\}$ / $n$ 짝수: $Z(D_n)=\{e,r^{n/2}\}$`, w:''},
    {n:'위수 2 원소 수', f:R`$n$ 홀수: $n$개 / $n$ 짝수: $n+1$개($r^{n/2}$ 포함)`, w:''},
    {n:'대칭축', f:R`$n$ 홀수: 꼭짓점–대변 중점 / $n$ 짝수: 대각선 $\frac n2$개 + 대변 중점 연결 $\frac n2$개`, w:''},
    {n:'켤레류', f:R`$r^k\sim r^{-k}$. $n$ 홀수면 대칭 $n$개가 한 켤레류, 짝수면 두 켤레류로 나뉨`, w:''},
    {n:'부분군', f:R`회전 부분군 $\langle r^d\rangle$ ($d\mid n$)과 $\langle r^d,\,sr^i\rangle$ ($0\le i<d$) 꼴 — 개수 $\tau(n)+\sigma(n)$`, w:''}
   ],
   ex:R`$D_3\cong S_3$. $D_4$(위수 8): 중심 $\{e,r^2\}$, $D_4/Z\cong\mathbb Z_2\times\mathbb Z_2$, 부분군 10개.`,
   tip:R`비가환군의 기본 예 — 위수 $2p$ ($p$ 홀수 소수)인 비가환군은 $D_p$뿐. 치환 표현으로 $D_n\le S_n$.`},
  {k:'classeq', nk:true, name:'류 방정식과 $p$-군의 중심',
   easy:R`군을 켤레류로 쪼개 세는 식. $p$-군에서는 켤레류 크기가 $p$의 배수라 중심이 자명할 수 없어요.`,
   formal:R`$|G|=|Z(G)|+\sum_i[G:C_G(x_i)]$. $|G|=p^n$ ⇒ $Z(G)\ne\{e\}$. $|G|=p^2$ ⇒ 아벨군 ($\mathbb Z_{p^2}$ 또는 $\mathbb Z_p\times\mathbb Z_p$).`,
   ex:R`$|G|=p^2$: $G/Z$ 위수 $1$ 또는 $p$ → 순환 → $G$ 아벨.`},
  {k:'action', nk:true, name:'군의 작용: 궤도-안정자 정리와 번사이드 보조정리',
   easy:R`궤도 크기 × 안정자 크기 = 군의 크기. "본질적으로 다른 배치의 개수"는 고정점 개수의 평균.`,
   formal:R`$|G\cdot x|=[G:G_x]$. 궤도 개수 $=\dfrac1{|G|}\sum_{g\in G}|\mathrm{Fix}(g)|$.`,
   ex:R`3색 구슬 4개 목걸이(회전만, $\mathbb Z_4$): $\frac{81+3+9+3}4=24$가지.`},
  {k:'smallgroups', nk:true, name:'작은 위수 군의 분류',
   easy:R`위수만 보고 군의 후보를 바로 떠올릴 수 있게 정리해요.`,
   ways:[
    {n:R`위수 $p$`, f:R`$\mathbb Z_p$`, w:''},
    {n:R`위수 $p^2$`, f:R`$\mathbb Z_{p^2}$, $\mathbb Z_p\times\mathbb Z_p$ (모두 아벨)`, w:''},
    {n:R`위수 $2p$ ($p$ 홀수 소수)`, f:R`$\mathbb Z_{2p}$, $D_p$`, w:R`위수 $6$: $\mathbb Z_6$, $S_3$.`},
    {n:R`위수 $pq$ ($p<q$, $p\nmid q-1$)`, f:R`$\mathbb Z_{pq}$뿐`, w:R`위수 $15$, $35$, $33$인 군은 순환군.`},
    {n:R`위수 $8$`, f:R`$\mathbb Z_8$, $\mathbb Z_4\times\mathbb Z_2$, $\mathbb Z_2^3$, $D_4$, $Q_8$`, w:''},
    {n:'유한 아벨군 개수', f:R`$|G|=p_1^{a_1}\cdots p_r^{a_r}$이면 $\prod P(a_i)$개 ($P$: 분할수)`, w:R`$72=2^3\cdot3^2$: $P(3)P(2)=3\cdot2=6$개.`}
   ]}
],
'group/exist':[
  {k:'sylowuse', nk:true, name:'실로우 정리로 정규부분군·단순군 아님 보이기',
   easy:R`$n_p$ (실로우 $p$-부분군 개수)는 $1 \pmod p$이고 $|G|/p^a$를 나눠요. $n_p=1$이면 그 부분군은 정규.`,
   formal:R`$|G|=p^am$, $p\nmid m$: $n_p\equiv1\pmod p$, $n_p\mid m$. $n_p=1$ ⇔ 실로우 $p$-부분군 정규.`,
   ex:R`위수 $30$: $n_3\in\{1,10\}$, $n_5\in\{1,6\}$. 둘 다 크면 원소가 $20+24>30$ → 모순 → 단순군 아님. 위수 $15$: $n_3=n_5=1$ → $\mathbb Z_{15}$.`,
   tip:R`원소 세기 논법: 위수 $p$ 부분군끼리는 항등원만 공유 → $n_p(p-1)$개의 위수 $p$ 원소.`},
  {k:'cauchy', nk:true, name:'코시 정리와 라그랑주 역의 반례',
   easy:R`소수 $p$가 $|G|$를 나누면 위수 $p$인 원소가 반드시 있어요. 하지만 일반 약수 $d$에 대해 위수 $d$ 부분군은 없을 수도 있어요.`,
   formal:R`$p\mid|G|$ ⇒ $\exists g$, $|g|=p$. 반례: $A_4$ (위수 $12$)에는 위수 $6$ 부분군이 없다.`,
   ex:R`위수 $10$인 군에는 위수 $2$, $5$ 원소가 모두 있다.`}
],
'ring/quot':[
  {k:'irrtest', name:'다항식 기약 판정 방법 모음',
   easy:R`기약이면 $F[x]/\langle f\rangle$이 체, 최소다항식 확정 등 거의 모든 문제의 출발점. 상황에 맞는 판정법을 골라요.`,
   ways:[
    {n:'2·3차: 근 판정', f:R`$\deg f\le3$이면 기약 ⇔ $F$에 근 없음`, w:R`유한체 $\mathbb Z_p$는 대입해 보기.`},
    {n:'유리근 정리', f:R`$\frac pq$가 근 ⇒ $p\mid a_0$, $q\mid a_n$`, w:R`$\mathbb Q$ 위 1차 인수 후보 찾기.`},
    {n:'아이젠슈타인', f:R`$p\nmid a_n$, $p\mid a_i$ $(i<n)$, $p^2\nmid a_0$ ⇒ $\mathbb Q$ 위 기약`, w:R`안 맞으면 $x\to x+1$ 치환. 원분다항식 $\Phi_p(x+1)$.`},
    {n:R`법 $p$ 환원`, f:R`$p\nmid a_n$이고 $\bar f\in\mathbb Z_p[x]$가 기약 (차수 유지) ⇒ $f$는 $\mathbb Q$ 위 기약`, w:R`역은 성립 안 함 ($x^4+1$은 모든 $p$에서 가약).`},
    {n:'4차: 2차×2차 비교', f:R`1차 인수 없음 확인 후 $(x^2+ax+b)(x^2+cx+d)$로 계수 비교`, w:R`유한체에서는 기약 2차식 목록과 나눠 보기.`}
   ]}
],
'ring/ideal':[
  {k:'primemax', nk:true, name:'소 아이디얼·극대 아이디얼 판정 모음',
   easy:R`잉여환을 보면 바로 판정돼요: 정역이면 소, 체면 극대.`,
   ways:[
    {n:'잉여환으로', f:R`$R/P$ 정역 ⇔ $P$ 소, $R/M$ 체 ⇔ $M$ 극대`, w:'가장 기본. 잉여환의 정체를 동형정리로 밝힌다.'},
    {n:'포함관계', f:R`가환·단위원: 극대 ⇒ 소. PID: $0$ 아닌 소 ⇔ 극대`, w:R`$\mathbb Z$, $F[x]$에서는 $\langle p\rangle$, $\langle$기약$\rangle$.`},
    {n:'반례', f:R`$\mathbb Z[x]$: $\langle x\rangle$은 소지만 극대 아님 ($\mathbb Z[x]/\langle x\rangle\cong\mathbb Z$), $\langle2,x\rangle$ 극대`, w:''},
    {n:R`$\mathbb Z_n$의 아이디얼`, f:R`$d\mid n$마다 $\langle d\rangle$; 극대 = $\langle p\rangle$ ($p\mid n$ 소수)`, w:''}
   ]},
  {k:'idealops', nk:true, name:'아이디얼의 합·교·곱',
   easy:R`정수환에서는 최대공약수·최소공배수로 바뀌어요.`,
   formal:R`$\mathbb Z$에서 $\langle a\rangle+\langle b\rangle=\langle\gcd(a,b)\rangle$, $\langle a\rangle\cap\langle b\rangle=\langle\mathrm{lcm}(a,b)\rangle$, $\langle a\rangle\langle b\rangle=\langle ab\rangle$. 단원을 포함하는 아이디얼은 전체.`,
   ex:R`$\langle4\rangle+\langle6\rangle=\langle2\rangle$, $\langle4\rangle\cap\langle6\rangle=\langle12\rangle$.`}
],
'ring/domain':[
  {k:'edpidufd', nk:true, name:'유클리드 정역 ⊂ PID ⊂ UFD ⊂ 정역',
   easy:R`포함관계와 경계에 있는 대표 반례를 함께 기억해요.`,
   ways:[
    {n:'ED', f:R`$\mathbb Z$, $F[x]$, $\mathbb Z[i]$ (노름으로 나눗셈)`, w:''},
    {n:'PID인데 ED 아님', f:R`$\mathbb Z\left[\frac{1+\sqrt{-19}}2\right]$`, w:'이름만 알아 두기.'},
    {n:'UFD인데 PID 아님', f:R`$\mathbb Z[x]$ ($\langle2,x\rangle$ 비주), $F[x,y]$`, w:''},
    {n:'정역인데 UFD 아님', f:R`$\mathbb Z[\sqrt{-5}]$: $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$`, w:''}
   ]},
  {k:'irrprime', nk:true, name:'기약원과 소원',
   easy:R`소원이면 기약원이지만 역은 UFD에서만 성립. 노름으로 기약을 확인해요.`,
   formal:R`정역에서 소원 ⇒ 기약원. UFD(특히 PID)에서 동치. $\mathbb Z[\sqrt{-5}]$: $N(a+b\sqrt{-5})=a^2+5b^2$.`,
   ex:R`$2$는 기약 ($N=4$, 노름 $2$인 원소 없음)이지만 $2\mid(1+\sqrt{-5})(1-\sqrt{-5})$인데 각 인수를 나누지 않음 → 소원 아님.`},
  {k:'fracfield', nk:true, name:'분수체',
   easy:R`정역이면 분수를 만들어 가장 작은 체로 넓힐 수 있어요.`,
   formal:R`정역 $D$의 분수체 $Q(D)=\{a/b\mid b\ne0\}$. $D\subseteq F$ (체)면 $Q(D)\hookrightarrow F$.`,
   ex:R`$Q(\mathbb Z)=\mathbb Q$, $Q(F[x])=F(x)$, $Q(\mathbb Z[i])=\mathbb Q(i)$.`}
],
'ring/char':[
  {k:'frobchar', nk:true, name:R`표수 $p$에서 $(a+b)^p=a^p+b^p$`,
   easy:R`표수 $p$인 가환환에서는 이항계수 $\binom pk$ $(0<k<p)$가 모두 $0$이 돼요.`,
   formal:R`$\mathrm{char}R=p$ ⇒ $x\mapsto x^p$는 환 준동형 (프로베니우스). 정역의 표수는 $0$ 또는 소수.`,
   ex:R`$\mathbb Z_3[x]$: $(x+1)^3=x^3+1$.`}
]
}
};
})();
