// 새 해설(v2) — 현대대수학
// 기존 data-현대대수학.js의 같은 id 문항에 덮어써서 보여 준다(원본 데이터는 그대로 둠).
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
// ── 개념 카드 사전: 여러 문항에서 같은 카드를 그대로 다시 씀 ──
const C = {
  field:{name:'체 (field)',
    easy:R`덧셈·뺄셈·곱셈·나눗셈(0으로 나누기 빼고)을 마음껏 해도 바깥으로 나가지 않는 수의 모임이에요. $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$가 대표적이에요.`,
    formal:R`$\mathbb{Q}(\alpha)$: $\mathbb{Q}$와 $\alpha$를 포함하는 가장 작은 체. 유리수와 $\alpha$로 사칙연산을 해서 만들 수 있는 수 전부.`,
    ex:R`$\mathbb{Q}(\sqrt2)=\{a+b\sqrt2\mid a,b\in\mathbb{Q}\}$.`},
  degree:{name:'확대차수 $[K:F]$ = 벡터공간의 차원',
    easy:R`큰 체 $K$의 모든 수를 작은 체 $F$의 수를 계수로 써서 만들 때 필요한 "재료"의 개수예요. 그래서 "$F$ 위에서 벡터공간 $K$의 차원"과 똑같은 말이에요.`,
    formal:R`$[K:F]=\dim_F K$. 탑 법칙: $F\subseteq E\subseteq K$이면 $[K:F]=[K:E]\,[E:F]$.`,
    ex:R`$\mathbb{Q}(\sqrt2)$: 재료 $\{1,\sqrt2\}$ → 차수 2.`},
  minpoly:{name:'기약다항식과 최소다항식',
    easy:R`$\alpha$가 최고차 계수 1인 기약다항식 $f$의 근이면 $f$가 $\alpha$의 최소다항식이고, $\mathbb{Q}(\alpha)$의 재료는 $1,\alpha,\dots,\alpha^{n-1}$ ($n=\deg f$)이에요. 또, $\alpha$가 $E$ 계수의 **어떤** $m$차 다항식의 근이면 $[E(\alpha):E]\le m$이에요.`,
    formal:R`$[F(\alpha):F]=\deg\mathrm{irr}(\alpha,F)$, $\ \alpha$가 $g\in F[x]$의 근이면 $\mathrm{irr}(\alpha,F)\mid g$.`,
    ex:R`$x^2-2$ 기약 → $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$.`},
  eisen:{name:'아이젠슈타인 판정법',
    easy:R`소수 $p$가 **최고차 계수만 빼고** 모든 계수를 나누고, **상수항은 $p^2$으로 안 나누어지면** 그 다항식은 기약이에요.`,
    formal:R`$p\nmid a_n$, $p\mid a_i\ (i<n)$, $p^2\nmid a_0$ ⟹ $f$는 $\mathbb{Q}$ 위 기약.`,
    ex:R`$x^3-5$: $p=5$ → $5\nmid1$, $5\mid0,0,-5$, $25\nmid5$ → 기약.`},
  splitting:{name:'분해체 (splitting field)',
    easy:R`다항식의 근을 **전부** 유리수에 붙여서 만든 가장 작은 체예요.`,
    formal:R`근이 $\alpha_1,\dots,\alpha_n$이면 분해체 $K=\mathbb{Q}(\alpha_1,\dots,\alpha_n)$.`,
    ex:R`$x^3-2$의 분해체는 $\mathbb{Q}(\sqrt[3]2,\omega)$, 차수 6.`},
  galois:{name:'갈루아군 — 근을 "섞는" 방법들',
    easy:R`갈루아군 $G(K/\mathbb{Q})$는 $K$의 수들을 섞는 함수(덧셈·곱셈 구조를 지키고 유리수는 그대로 두는 함수)들의 모임이에요. 이런 함수는 **근을 근으로** 보내고, 근 몇 개의 행선지만 정하면 전체가 결정돼요. 갈루아 확대이면 섞는 방법의 개수 = 확대차수.`,
    formal:R`$\sigma\in G(K/\mathbb{Q})$이면 $f(\alpha)=0\Rightarrow f(\sigma(\alpha))=0$. $K=\mathbb{Q}(\alpha_1,\dots)$이면 $\sigma$는 $\sigma(\alpha_i)$로 결정. 갈루아 확대이면 $|G(K/\mathbb{Q})|=[K:\mathbb{Q}]$.`,
    ex:R`$\mathbb{Q}(\sqrt2)$: "그대로"와 "$\sqrt2\mapsto-\sqrt2$" 두 개 → $|G|=2$.`},
  ftgt:{name:'갈루아 기본정리 (대응 정리)',
    easy:R`중간 체와 갈루아군의 부분군이 1:1로 짝을 지어요. 체 $E$의 짝은 "$E$의 수를 하나도 안 움직이는 섞기"들 $G(K/E)$. 체가 클수록 짝 부분군은 작아져요(포함 관계가 뒤집힘). 부분군 $H$의 짝은 $H$가 안 움직이는 수들의 모임(고정체) $K^H$예요.`,
    formal:R`$E\leftrightarrow G(K/E)$, $H\leftrightarrow K^H$ 전단사, $|G(K/E)|=[K:E]$, $[K:K^H]=|H|$, $[K^H:\mathbb{Q}]=\frac{|G|}{|H|}$.`,
    ex:R`$E=\mathbb{Q}\leftrightarrow G$, $E=K\leftrightarrow\{e\}$.`},
  fixed:{name:'고정체 (fixed field)',
    easy:R`부분군 $H$의 모든 섞기가 **하나도 못 움직이는** 수들의 모임이에요. 이 모임도 체가 돼요.`,
    formal:R`$K^H=\{x\in K\mid \tau(x)=x\ \ \forall\tau\in H\}$, $[K:K^H]=|H|$.`,
    ex:R`$\mathbb{Q}(\sqrt2)$에서 $H=\{\text{id},\ \sqrt2\mapsto-\sqrt2\}$이면 $K^H=\mathbb{Q}$.`},
  tower:{name:'탑 법칙',
    easy:R`체를 계단처럼 쌓으면 차수는 곱해져요.`,
    formal:R`$[K:\mathbb{Q}]=[K:E]\,[E:\mathbb{Q}]$`,
    ex:R`$[\mathbb{Q}(\sqrt[3]5,\omega):\mathbb{Q}]=2\times3=6$.`},
  roots1:{name:R`1의 거듭제곱근 $\omega$`,
    easy:R`$x^3=1$의 근은 $1,\omega,\omega^2$이고 $\omega=\frac{-1+\sqrt3 i}{2}$예요. $\omega^3=1$, $\omega^2+\omega+1=0$. 복소평면에서 $120^\circ$씩 돌린 점이에요.`,
    formal:R`$x^3-1=(x-1)(x^2+x+1)$, $\omega$의 최소다항식은 $x^2+x+1$ → $[\mathbb{Q}(\omega):\mathbb{Q}]=2$, $\mathbb{Q}(\omega)=\mathbb{Q}(\sqrt{-3})$.`,
    ex:R`$x^3=5$의 근: $\sqrt[3]5,\ \sqrt[3]5\,\omega,\ \sqrt[3]5\,\omega^2$.`},
  charpoly:{name:'선형변환의 고유다항식',
    easy:R`선형변환 $T$를 기저로 행렬 $A$로 쓰면 고유다항식은 $\det(xI-A)$예요. 근이 고윳값이고, 고윳값 $\lambda$의 개수(중복 포함)가 차수를 채워요.`,
    formal:R`$\chi_T(x)=\det(xI-A)$, 기저를 바꿔도 같음. $T^m=I$이면 고윳값은 모두 $\lambda^m=1$을 만족하고, $x^m-1$이 중근이 없으므로 $T$는 ($\mathbb{C}$ 위에서) 대각화 가능.`,
    ex:R`$\begin{pmatrix}0&-1\\1&-1\end{pmatrix}$의 고유다항식은 $x^2+x+1$.`},
  ring:{name:'환과 아이디얼',
    easy:R`환은 덧셈·뺄셈·곱셈이 되는 모임이에요(나눗셈은 안 될 수도 있음). 아이디얼은 환의 "0처럼 취급할 것들의 모임"이에요. 아무 원소를 곱해도 밖으로 안 나가요.`,
    formal:R`$I\subseteq R$가 덧셈부분군이고 $rI\subseteq I$. 주 아이디얼 $\langle f\rangle=\{fg\mid g\in R\}$.`,
    ex:R`$\mathbb{Z}$에서 $\langle 6\rangle$ = 6의 배수 전체.`},
  quotient:{name:R`잉여환 $F[x]/\langle f\rangle$`,
    easy:R`$f(x)=0$이라고 "약속"하고 계산하는 세계예요. 예를 들어 $\mathbb{Q}[x]/\langle x^3-1\rangle$에서는 $x^3$을 만나면 $1$로 바꿔요. 원소는 $f$로 나눈 나머지(차수 $<\deg f$)로 대표돼요.`,
    formal:R`$F[x]/\langle f\rangle=\{\overline{r(x)}\mid \deg r<\deg f\}$. $f$가 기약 ⟺ 체.`,
    ex:R`$\mathbb{R}[x]/\langle x^2+1\rangle\cong\mathbb{C}$ ($\bar x$가 $i$ 역할).`},
  maximal:{name:'극대 아이디얼',
    easy:R`자기 자신(전체)을 빼면 더 이상 키울 수 없는 아이디얼이에요. $R/M$이 체가 되는 것과 같아요.`,
    formal:R`$M$ 극대 ⟺ $R/M$ 체. 대응정리: $R/I$의 아이디얼 ↔ $I$를 포함하는 $R$의 아이디얼. $F[x]$에서 극대 아이디얼 = $\langle$기약다항식$\rangle$.`,
    ex:R`$\mathbb{Q}[x]$에서 $\langle x-1\rangle$, $\langle x^2+x+1\rangle$은 극대.`},
  crt:{name:'중국인의 나머지 정리 (환 버전)',
    easy:R`서로 "겹치지 않는" 두 조건($I+J=$ 전체)으로 나누면, 큰 잉여환을 두 작은 잉여환의 **짝(순서쌍)**으로 쪼갤 수 있어요.`,
    formal:R`$I+J=S$ ⟹ $S/(I\cap J)\cong S/I\times S/J$. $F[x]$에서 $\gcd(f,g)=1$ ⟹ $F[x]/\langle fg\rangle\cong F[x]/\langle f\rangle\times F[x]/\langle g\rangle$.`,
    ex:R`$\mathbb{Z}_6\cong\mathbb{Z}_2\times\mathbb{Z}_3$.`},
  product:{name:'직적(직접곱)에서의 계산',
    easy:R`순서쌍 $(a,b)$끼리 성분별로 계산해요. $(a,b)^{12}=(a^{12},b^{12})$이고, 단위원은 $(1,1)$이에요. 그래서 "$r^{12}=1$"은 두 성분에서 **각각** 따로 풀면 돼요.`,
    formal:R`$R_1\times R_2$의 극대 아이디얼은 $M_1\times R_2$ 또는 $R_1\times M_2$ 꼴.`,
    ex:R`체$\times$체의 극대 아이디얼은 $\{0\}\times F_2$, $F_1\times\{0\}$ 두 개.`},
  rootsInField:{name:'체 안의 1의 거듭제곱근',
    easy:R`"$r^{12}=1$인 $r$"은 1의 12제곱근이에요. 그중 어떤 것이 체 안에 들어 있는지는 그 근의 차수로 판정해요. $\mathbb{Q}$에는 $\pm1$뿐이고, $\mathbb{Q}(\omega)=\mathbb{Q}(\sqrt{-3})$에는 $\pm1,\pm\omega,\pm\omega^2$의 6개가 있어요.`,
    formal:R`원시 $n$제곱근 $\zeta_n$의 차수는 $\varphi(n)$. $\zeta_n\in\mathbb{Q}(\sqrt{-3})$ (차수 2) ⟹ $\varphi(n)\le2$ ⟹ $n\in\{1,2,3,4,6\}$, 그런데 $i\notin\mathbb{Q}(\sqrt{-3})$.`,
    ex:R`$\varphi(12)=4>2$ → 원시 12제곱근은 $\mathbb{Q}(\omega)$에 없음.`},
  cyclo:{name:R`원분다항식 $\Phi_n(x)$과 오일러 함수 $\varphi(n)$`,
    easy:R`$x^n=1$의 근 중에서 "정확히 $n$번 돌아야 처음으로 1이 되는" 근(원시 $n$제곱근)만 모은 다항식이 원분다항식이에요. 그 개수는 $1\sim n$ 중 $n$과 서로소인 수의 개수 $\varphi(n)$이고, $\Phi_n$은 **항상 기약**이에요.`,
    formal:R`$\Phi_n(x)=\prod_{\gcd(k,n)=1}(x-\zeta_n^k)$, $\deg\Phi_n=\varphi(n)$, $\mathrm{irr}(\zeta_n,\mathbb{Q})=\Phi_n$, $x^n-1=\prod_{d\mid n}\Phi_d(x)$. $n$이 짝수이면 $\Phi_{2n}(x)=\Phi_n(x^2)$.`,
    ex:R`$\Phi_4=x^2+1$, $\Phi_6=x^2-x+1$, $\Phi_{12}=x^4-x^2+1$, $\varphi(24)=8$.`},
  galcyc:{name:R`원분체의 갈루아군 $\cong\mathbb{Z}_n^{*}$`,
    easy:R`$\mathbb{Q}(\zeta_n)$의 섞기는 $\zeta_n$을 다른 원시 $n$제곱근 $\zeta_n^k$로 보내는 것뿐이에요. 그래서 섞기 하나하나가 "$n$과 서로소인 $k$" 하나와 짝지어지고, 두 섞기를 이어 하면 $k$끼리 곱해져요.`,
    formal:R`$\sigma_k(\zeta_n)=\zeta_n^k$ $(\gcd(k,n)=1)$, $\sigma_a\sigma_b=\sigma_{ab}$, $G(\mathbb{Q}(\zeta_n)/\mathbb{Q})\cong\mathbb{Z}_n^{*}$, 위수 $\varphi(n)$. $p$가 소수이면 $\mathbb{Z}_p^{*}$는 위수 $p-1$인 순환군.`,
    ex:R`$G(\mathbb{Q}(\zeta_{13})/\mathbb{Q})\cong\mathbb{Z}_{13}^{*}\cong\mathbb{Z}_{12}$.`},
  primroot:{name:'원시근 (생성원)',
    easy:R`법 $p$에서 거듭제곱하면 $1,\dots,p-1$을 **전부** 한 번씩 만드는 수예요. 즉 $\mathbb{Z}_p^{*}$의 생성원이에요. 위수가 $p-1$인 수를 찾으면 돼요.`,
    formal:R`$g$가 원시근 ⟺ $\mathrm{ord}_p(g)=p-1$. 위수 $m$인 순환군의 생성원은 $\varphi(m)$개이고, $g$가 하나의 생성원이면 나머지는 $g^k$ ($\gcd(k,m)=1$).`,
    ex:R`법 13: $2^1,\dots,2^{12}\equiv2,4,8,3,6,12,11,9,5,10,7,1$ → 2는 원시근. 생성원은 $2^1,2^5,2^7,2^{11}\equiv2,6,11,7$.`},
  qr:{name:'이차잉여 (제곱수 나머지)',
    easy:R`법 $p$에서 어떤 수의 제곱으로 나오는 나머지예요. $1\sim p-1$의 딱 절반이 이차잉여예요.`,
    formal:R`$p$ 홀수 소수: 이차잉여는 $\frac{p-1}{2}$개이고, 원시근 $g$에 대해 $g^{\text{짝수}}$ 꼴. 이들은 $\mathbb{Z}_p^{*}$의 지수 2 부분군.`,
    ex:R`법 13: $1^2,2^2,\dots,6^2\equiv1,4,9,3,12,10$ → $\{1,3,4,9,10,12\}$.`},
  zbasis:{name:R`$\zeta,\zeta^2,\dots,\zeta^{p-1}$은 기저`,
    easy:R`$\zeta=\zeta_p$ ($p$ 소수)이면 $1+\zeta+\dots+\zeta^{p-1}=0$이라서 $1$을 나머지로 바꿔 쓸 수 있어요. 그래서 $\zeta,\zeta^2,\dots,\zeta^{p-1}$이 재료(기저)가 되고, 계수를 비교할 수 있어요.`,
    formal:R`$\{\zeta^k\}_{k=1}^{p-1}$은 $\mathbb{Q}(\zeta_p)$의 $\mathbb{Q}$-기저, $\sum_{k=1}^{p-1}\zeta^k=-1$.`,
    ex:R`$\zeta+\zeta^4$와 $\zeta^2+\zeta^3$은 계수가 달라 서로 다른 수.`},
  sylow:{name:'실로우 정리',
    easy:R`군의 위수에 들어 있는 소수 $p$의 최대 거듭제곱 크기의 부분군(실로우 $p$-부분군)이 반드시 있고, 그 개수에 강한 제약이 있어요. 개수가 1이면 그 부분군은 유일해요.`,
    formal:R`$|G|=p^am$ ($p\nmid m$)일 때 실로우 $p$-부분군의 개수 $n_p$는 $n_p\equiv1\pmod p$, $n_p\mid m$.`,
    ex:R`$|G|=506=23\cdot22$: $n_{23}\mid22$, $n_{23}\equiv1\pmod{23}$ → $n_{23}=1$.`},
  trigc:{name:'복소수의 극형식 계산',
    easy:R`$e^{i\theta}=\cos\theta+i\sin\theta$예요. 각도를 $\pi$만큼 더하면 부호가 바뀌어요: $e^{i(\theta+\pi)}=-e^{i\theta}$. 켤레는 각도의 부호만 바꿔요: $\overline{e^{i\theta}}=e^{-i\theta}$.`,
    formal:R`$e^{i\theta}e^{i\phi}=e^{i(\theta+\phi)}$, $e^{i\pi}=-1$, $\cos\frac{2\pi}5=\frac{\sqrt5-1}4$, $\cos\frac{4\pi}5=\frac{-1-\sqrt5}4$.`,
    ex:R`$e^{3\pi i/5}=e^{-2\pi i/5}\cdot e^{\pi i}=-\zeta^{-1}=-\zeta^4$ ($\zeta=e^{2\pi i/5}$).`},
  sqrt5:{name:R`$\sqrt5\in\mathbb{Q}(\zeta_5)$`,
    easy:R`정오각형과 황금비에서 $\sqrt5$가 나오는 것과 같은 이유예요. $\zeta=e^{2\pi i/5}$로 만든 $\zeta+\zeta^4=2\cos72^\circ$와 $\zeta^2+\zeta^3=2\cos144^\circ$의 차가 $\sqrt5$예요.`,
    formal:R`$(\zeta+\zeta^4)-(\zeta^2+\zeta^3)=\sqrt5$, $(\zeta+\zeta^4)+(\zeta^2+\zeta^3)=-1$.`,
    ex:R`$2\cos72^\circ=\frac{\sqrt5-1}2\approx0.618$, $2\cos144^\circ=\frac{-1-\sqrt5}2$.`},
  s3:{name:'대칭군 $S_3$',
    easy:R`물건 3개를 섞는 방법 $3!=6$가지의 모임이에요. "둘만 맞바꾸기"(호환) 3개, "셋을 한 바퀴 돌리기" 2개, "그대로" 1개. 곱하는 순서에 따라 결과가 달라서 아벨군이 아니에요.`,
    formal:R`$|S_3|=6$, 위수 2인 원소 3개(호환), 위수 3인 원소 2개. 정규부분군은 $\{e\}$, $A_3$, $S_3$뿐.`,
    ex:R`$x^3-2$의 갈루아군은 세 근을 섞으므로 $S_3$.`},
  dirprod:{name:R`직적 $A\times B$와 원소의 위수`,
    easy:R`두 군의 원소를 순서쌍으로 묶고 성분끼리 계산해요. 순서쌍 $(a,b)$를 몇 번 해야 처음으로 $(e,e)$가 되는지가 위수이고, 그건 두 성분 위수의 **최소공배수**예요.`,
    formal:R`$\mathrm{ord}(a,b)=\mathrm{lcm}(\mathrm{ord}\,a,\mathrm{ord}\,b)$, $|A\times B|=|A||B|$. $A\times\{e\}$와 $\{e\}\times B$는 정규부분군.`,
    ex:R`$\mathbb{Z}_2\times S_3$에서 $(1,\text{호환})$의 위수는 $\mathrm{lcm}(2,2)=2$.`},
  normal:{name:'정규부분군과 잉여군',
    easy:R`부분군 $N$을 "같은 것으로 취급"해서 묶어도 계산이 깨지지 않으면 정규부분군이에요. 그때 묶은 덩어리들의 군 $G/N$(잉여군)이 생기고 크기는 $|G|/|N|$이에요. 아벨군에서는 모든 부분군이 정규예요.`,
    formal:R`$N\trianglelefteq G$ ⟺ $gNg^{-1}=N$ ($\forall g$). $|G/N|=|G|/|N|$. 직적 $A\times B$에서 $(A\times B)/(A\times\{e\})\cong B$.`,
    ex:R`$(\mathbb{Z}_2\times S_3)/(\mathbb{Z}_2\times\{e\})\cong S_3$.`},
  galnormal:{name:'정규부분군 ↔ 갈루아인 중간체',
    easy:R`중간 체 $E$가 그 자체로 "근을 전부 가진 체"(갈루아 확대)인 것은, 짝 부분군 $G(K/E)$가 정규부분군인 것과 같아요. 그때 $E$의 갈루아군은 잉여군 $G/G(K/E)$예요.`,
    formal:R`$E/\mathbb{Q}$ 갈루아 ⟺ $G(K/E)\trianglelefteq G$, 이때 $G(E/\mathbb{Q})\cong G/G(K/E)$.`,
    ex:R`$\mathbb{Q}(\omega)\subseteq\mathbb{Q}(\sqrt[3]2,\omega)$는 갈루아, $\mathbb{Q}(\sqrt[3]2)$는 갈루아 아님.`},
  hk:{name:'곱집합 $HK$의 크기',
    easy:R`두 부분군에서 하나씩 뽑아 곱한 것들의 모임 $HK$의 크기는 "곱 − 겹치는 만큼"이에요. 겹치는 게 항등원뿐이면 $|H||K|$개가 전부 달라요.`,
    formal:R`$|HK|=\dfrac{|H||K|}{|H\cap K|}$. 둘 중 하나가 정규이면 $HK$는 부분군.`,
    ex:R`$|H_1|=20$, $|H_2|=6$, $H_1\cap H_2=\{e\}$ → $|H_1H_2|=120$.`},
  sqfree:{name:'위수가 서로 다른 소수의 곱인 아벨군은 순환군',
    easy:R`아벨군의 위수가 $2\times1009$처럼 같은 소수가 두 번 들어가지 않으면, 쪼갤 방법이 하나뿐이라 순환군이 돼요. 그러면 부분군은 약수마다 딱 하나예요.`,
    formal:R`유한 아벨군 기본정리: $|G|=n$ 제곱인수 없음 ⟹ $G\cong\mathbb{Z}_n$. 순환군 $\mathbb{Z}_n$의 부분군 개수 $=d(n)$.`,
    ex:R`$|G|=2018=2\cdot1009$ → $G\cong\mathbb{Z}_{2018}$, 부분군 4개.`},
  finite:{name:R`유한체 $\mathbb{F}_{p^n}$`,
    easy:R`원소가 유한개인 체예요. $\mathbb{Z}_7$처럼 소수 $p$로 나눈 나머지 세계가 가장 기본이고, 여기에 $n$차 기약다항식의 근을 붙이면 원소가 $p^n$개인 체가 돼요.`,
    formal:R`$[\mathbb{F}_{p^n}:\mathbb{F}_p]=n$, $|\mathbb{F}_{p^n}|=p^n$. 부분체는 $n$의 약수 $d$마다 $\mathbb{F}_{p^d}$ 하나씩.`,
    ex:R`$\mathbb{Z}_7(\alpha)$, $\alpha$가 4차 기약식의 근 → 원소 $7^4=2401$개.`},
  frob:{name:'프로베니우스 사상과 유한체의 갈루아군',
    easy:R`유한체에서는 "$p$제곱하기" $\varphi(x)=x^p$가 덧셈과 곱셈을 지키는 섞기예요. 유한체 확대의 갈루아군은 이 섞기 하나를 반복한 것뿐이라 **순환군**이에요.`,
    formal:R`$G(\mathbb{F}_{p^n}/\mathbb{F}_p)=\langle\varphi\rangle\cong\mathbb{Z}_n$. 위수 $k$인 부분군의 고정체는 $\mathbb{F}_{p^{n/k}}$.`,
    ex:R`$n=4$: 위수 2인 부분군 $\langle\varphi^2\rangle$의 고정체는 $\mathbb{F}_{7^2}$ (원소 49개).`},
  irrfin:{name:'4차식의 기약 판정 (유한체)',
    easy:R`4차식이 쪼개지는 방법은 (1차)×(3차) 또는 (2차)×(2차)뿐이에요. 1차 인수는 "근이 있는가"로, 2차×2차는 계수를 미지수로 놓고 맞춰 보면 돼요.`,
    formal:R`$\deg f=4$, 근이 없고 2차 인수 쌍이 없으면 기약. $\mathbb{Z}_7$의 제곱수(이차잉여): $\{1,2,4\}$.`,
    ex:R`$t^2\equiv6\pmod7$은 해가 없음(6은 제곱수가 아님).`},
  conj:{name:'복소켤레도 섞기가 된다',
    easy:R`복소켤레 $z\mapsto\bar z$는 덧셈·곱셈을 지키고 유리수를 그대로 둬요. 그래서 체 $K$를 $K$로 보내기만 하면 $K$의 갈루아군 원소가 돼요. 실수는 안 움직이고 허수만 움직여요.`,
    formal:R`$\overline{K}=K$이면 $\tau=\overline{\,\cdot\,}|_K\in G(K/\mathbb{Q})$, $\tau^2=\mathrm{id}$. $K^{\langle\tau\rangle}=K\cap\mathbb{R}$.`,
    ex:R`$\mathbb{Q}(i)$에서 $\tau(i)=-i$.`},
  primel:{name:'원시원소 정리',
    easy:R`$\mathbb{Q}$ 위의 유한 확대체는 항상 원소 **하나만** 붙여서 만들 수 있어요. $\mathbb{Q}(\sqrt2,\sqrt3)=\mathbb{Q}(\sqrt2+\sqrt3)$처럼요.`,
    formal:R`표수 0인 체의 유한 확대 $E/\mathbb{Q}$는 $E=\mathbb{Q}(\beta)$ 꼴.`,
    ex:''},
  ablag:{name:'아벨군: 약수마다 부분군이 있다',
    easy:R`일반 군에서는 위수의 약수라고 해서 그 크기의 부분군이 꼭 있지는 않지만, **아벨군은 항상 있어요**.`,
    formal:R`유한 아벨군 $G$와 $d\mid|G|$에 대해 위수 $d$인 부분군이 존재(라그랑주 정리의 역이 성립).`,
    ex:R`$\mathbb{Z}_2\times\mathbb{Z}_4$에는 위수 1,2,4,8 부분군이 모두 있음.`},
  normalroots:{name:'정규(갈루아) 확대는 켤레를 모두 가진다',
    easy:R`갈루아 확대 $E$에 $\beta$가 있으면 $\beta$의 최소다항식의 다른 근(켤레)도 전부 $E$ 안에 있어요. 그 근들은 섞기들이 $\beta$를 보낸 곳 $\sigma(\beta)$이에요.`,
    formal:R`$E/\mathbb{Q}$ 갈루아, $\beta\in E$ ⟹ $\mathrm{irr}(\beta,\mathbb{Q})=\prod(x-\beta_j)$, 모든 $\beta_j\in E$.`,
    ex:''}
,
  cycgen:{name:'순환군의 생성원과 원소의 위수',
    easy:R`위수 $n$인 순환군 $\langle g\rangle$에서 $g^k$의 위수는 $\dfrac{n}{\gcd(n,k)}$예요. 그래서 생성원(위수가 $n$인 원소)은 $\gcd(n,k)=1$인 $k$의 개수, 즉 $\varphi(n)$개이고, 위수가 $d$인 원소는 $\varphi(d)$개예요.`,
    formal:R`$\mathrm{ord}(g^k)=\frac{n}{\gcd(n,k)}$. $d\mid n$이면 위수 $d$인 원소는 정확히 $\varphi(d)$개, 위수 $d$인 부분군은 정확히 1개.`,
    ex:R`$\mathbb{Z}_{12}$: 생성원 $1,5,7,11$ ($\varphi(12)=4$개), 위수 6인 원소 $2,10$ ($\varphi(6)=2$개).`},
  zmzn:{name:R`$\mathbb{Z}_m\times\mathbb{Z}_n$이 순환군일 조건`,
    easy:R`두 시계를 동시에 돌린다고 생각해요. 둘이 처음으로 동시에 0으로 돌아오는 때가 $\mathrm{lcm}(m,n)$인데, 이게 전체 개수 $mn$과 같아야 한 바퀴에 모든 상태를 다 지나요. 그 조건이 $\gcd(m,n)=1$이에요.`,
    formal:R`$\mathbb{Z}_m\times\mathbb{Z}_n\cong\mathbb{Z}_{mn}\iff\gcd(m,n)=1$. 원소의 위수 최댓값은 $\mathrm{lcm}(m,n)$.`,
    ex:R`$\mathbb{Z}_2\times\mathbb{Z}_3\cong\mathbb{Z}_6$, $\mathbb{Z}_2\times\mathbb{Z}_2$는 순환군 아님.`},
  unitgrp:{name:R`단원군 $\mathbb{Z}_n^{*}$`,
    easy:R`$\mathbb{Z}_n$에서 곱셈의 역원이 있는 원소들(=$n$과 서로소인 수)의 모임이에요. 곱셈에 대해 군이 되고 크기는 $\varphi(n)$이에요. $n$이 소수 $p$면 $\{1,\dots,p-1\}$ 전부이고 순환군이에요.`,
    formal:R`$\mathbb{Z}_n^{*}=\{a\mid\gcd(a,n)=1\}$, $|\mathbb{Z}_n^{*}|=\varphi(n)$. $\mathbb{Z}_p^{*}\cong\mathbb{Z}_{p-1}$ (생성원 = 원시근).`,
    ex:R`$\mathbb{Z}_{11}^{*}$은 위수 10인 순환군.`},
  quotcyc:{name:'지수와 잉여군, 대응정리',
    easy:R`$[G:H]$는 $H$로 $G$를 몇 덩어리로 나누는지예요. 잉여군 $G/H$의 크기가 곧 지수예요. $H$를 포함하는 부분군 $L$과 $G/H$의 부분군 $L/H$는 1:1로 짝지어져요.`,
    formal:R`$|G/H|=[G:H]$. 대응정리: $\{L\mid H\le L\le G\}\leftrightarrow\{G/H\text{의 부분군}\}$, $L\mapsto L/H$. 순환군의 잉여군은 순환군.`,
    ex:R`$\mathbb{Z}/6\mathbb{Z}\cong\mathbb{Z}_6$.`},
  cyclcm:{name:'순환군에서 두 부분군의 곱 = 최소공배수',
    easy:R`위수 $n$ 순환군에서 위수 $a$인 부분군과 위수 $b$인 부분군을 곱하면 위수 $\mathrm{lcm}(a,b)$인 부분군이 돼요. (둘 다 포함하는 가장 작은 부분군)`,
    formal:R`$|AB|=\frac{|A||B|}{|A\cap B|}=\frac{ab}{\gcd(a,b)}=\mathrm{lcm}(a,b)$.`,
    ex:R`$\mathbb{Z}_{12}$에서 위수 4 부분군 × 위수 6 부분군 = 위수 12 = 전체.`},
  finmult:{name:'유한체의 곱셈군은 순환군',
    easy:R`원소가 $q$개인 유한체 $F$에서 0을 뺀 $q-1$개는 곱셈에 대해 **순환군**이에요. 그리고 원소 개수가 같은 유한체는 모두 같은 모양(동형)이에요. 원소 개수는 항상 $p^k$ ($p$는 표수).`,
    formal:R`$|F|=q=p^k$ ⟹ $F^{*}\cong\mathbb{Z}_{q-1}$, 같은 $q$인 유한체는 동형. 무한체의 곱셈군은 순환군이 될 수 없음.`,
    ex:R`$\mathbb{F}_8^{*}\cong\mathbb{Z}_7$.`},
  charac:{name:'표수 (characteristic)',
    easy:R`$1$을 몇 번 더해야 처음으로 $0$이 되는지예요. 끝까지 0이 안 되면 표수 0. 체의 표수는 0이거나 소수예요.`,
    formal:R`$\mathrm{char}F=\min\{n\ge1\mid n\cdot1=0\}$ (없으면 0). 유한체의 표수 $p$이면 $|F|=p^k$.`,
    ex:R`$\mathbb{Z}_7$의 표수 7, $\mathbb{F}_{16}$의 표수 2.`}
,
  cycdec:{name:'치환의 순환 분해와 위수',
    easy:R`치환을 "누가 누구 자리로 가는지" 화살표로 따라가면 몇 개의 고리(순환)로 쪼개져요. 고리 길이들의 **최소공배수**가 위수예요(모든 고리가 동시에 제자리로 오는 때).`,
    formal:R`$\sigma=c_1c_2\cdots c_r$ (서로소 순환), $\mathrm{ord}\,\sigma=\mathrm{lcm}(|c_1|,\dots,|c_r|)$.`,
    ex:R`$(1\,2\,4)(3\,5)$의 위수는 $\mathrm{lcm}(3,2)=6$.`},
  quotord:{name:'잉여군 원소의 위수',
    easy:R`$G/H$에서 $g+H$의 위수는 "$g$를 몇 번 더해야 처음으로 $H$ 안에 들어가는가"예요. $H$ 안에 들어가면 잉여군에서는 0으로 취급되니까요. $g$가 처음부터 $H$에 있으면 위수 1.`,
    formal:R`$\mathrm{ord}(g+H)=\min\{m\ge1\mid mg\in H\}$, $\mathrm{ord}(g+H)\mid\mathrm{ord}(g)$.`,
    ex:R`$\mathbb{Z}_6/\langle2\rangle$에서 $1+H$의 위수 2.`},
  rootsC:{name:R`$\mathbb{C}^{*}$ 안의 유한 위수 원소 = 1의 거듭제곱근`,
    easy:R`$\mathbb{C}^{*}$에서 위수가 유한한 원소는 1의 거듭제곱근뿐이에요. 위수가 정확히 $n$인 것은 원시 $n$제곱근으로 $\varphi(n)$개, $b^n=1$인 것은 $n$개예요.`,
    formal:R`$\{b\in\mathbb{C}^{*}\mid b^n=1\}=\mu_n\cong\mathbb{Z}_n$. 위수 $n$인 원소 $\varphi(n)$개. 유한 부분군은 모두 순환군.`,
    ex:R`위수 18인 원소 $\varphi(18)=6$개, 위수 9인 원소 $\varphi(9)=6$개.`}
,
  hom:{name:'준동형사상, 핵, 상',
    easy:R`준동형사상은 연산 구조를 지키는 함수예요: $f(a+b)=f(a)+f(b)$. **핵**은 0으로 가는 것들, **상**은 실제로 도착한 값들이에요.`,
    formal:R`$\ker f=\{g\mid f(g)=e\}$ (정규부분군), $\mathrm{Im}\,f$는 부분군. 순환군 $\mathbb{Z}_m\to\mathbb{Z}_n$ 준동형은 $1$의 상 $a$로 결정되고 $ma\equiv0\pmod n$이어야 함.`,
    ex:R`$f(x)=9x:\mathbb{Z}_{12}\to\mathbb{Z}_{12}$의 상은 $\langle9\rangle=\langle3\rangle$.`},
  iso1:{name:'제1 동형정리',
    easy:R`핵으로 묶어 버린 잉여군은 상과 똑같은 모양이에요. 그래서 **크기: $|G/\ker f|=|\mathrm{Im}\,f|$**, 즉 $|G|=|\ker f|\cdot|\mathrm{Im}\,f|$.`,
    formal:R`$G/\ker f\cong\mathrm{Im}\,f$.`,
    ex:R`$|\ker f|=\frac{|G|}{|\mathrm{Im}\,f|}$.`},
  lagrange:{name:'라그랑주 정리',
    easy:R`부분군의 크기는 항상 전체 크기의 약수예요. 원소의 위수도 마찬가지예요.`,
    formal:R`$H\le G$ ⟹ $|H|\mid|G|$. $\mathrm{ord}(g)\mid|G|$.`,
    ex:R`위수 150인 군의 부분군 위수는 150의 약수.`},
  hnsub:{name:R`$HN$이 부분군이 될 조건과 크기`,
    easy:R`둘 중 하나가 정규부분군이면 곱집합 $HN$도 부분군이 돼요. 크기는 $\frac{|H||N|}{|H\cap N|}$.`,
    formal:R`$N\trianglelefteq G$ ⟹ $HN\le G$, 제2 동형정리 $HN/N\cong H/(H\cap N)$.`,
    ex:''},
  uniqnormal:{name:'유일한 부분군은 정규부분군',
    easy:R`$H$를 $g$로 "켤레"한 $gHg^{-1}$도 같은 크기의 부분군이에요. 그 크기의 부분군이 하나뿐이면 결국 $H$ 자신 → 정규.`,
    formal:R`위수 $m$인 부분군이 $H$뿐이면 $gHg^{-1}=H$ ($\forall g$) → $H\trianglelefteq G$.`,
    ex:''},
  pgroup:{name:R`$p$-군과 실로우 정리(존재)`,
    easy:R`$|G|$에 $p^a$가 들어 있으면 위수 $p^a$인 부분군(실로우 부분군)이 있고, 그 안에는 $p,p^2,\dots$ 크기의 부분군이 차례로 다 있어요.`,
    formal:R`실로우 제1정리: 위수 $p^a$ 부분군 존재. $|P|=p^a$인 $p$-군은 $p^k$ ($k\le a$) 위수 부분군을 가짐. (코시: $p\mid|G|$면 위수 $p$ 원소 존재)`,
    ex:R`$|G|=150=6\cdot5^2$ → 위수 25, 위수 5 부분군 존재.`}
,
  ringhom:{name:'환 준동형사상과 동형정리',
    easy:R`덧셈과 곱셈을 모두 지키는 함수예요. 핵(0으로 가는 것들)은 아이디얼이 되고, 핵으로 묶은 잉여환은 상과 같은 모양이에요. **전사**면 상 = 도착 환 전체.`,
    formal:R`$\phi:R\to S$ 전사 ⟹ $R/\ker\phi\cong S$. $\ker\phi$는 아이디얼. 대입 사상 $f(x)\mapsto f(\alpha)$의 핵 $=\langle\mathrm{irr}(\alpha)\rangle$.`,
    ex:R`$\mathbb{Q}[x]\to\mathbb{R},\ f\mapsto f(\sqrt2)$의 핵은 $\langle x^2-2\rangle$.`},
  prodideal:{name:'직적 환의 아이디얼과 단원',
    easy:R`$R_1\times R_2$의 아이디얼은 각 성분 아이디얼의 곱 $I_1\times I_2$뿐이에요. 단원은 **두 성분이 모두 단원**인 순서쌍이라 개수는 곱이에요.`,
    formal:R`아이디얼 $=I_1\times I_2$, $(R_1\times R_2)^{*}=R_1^{*}\times R_2^{*}$. $\mathbb{Z}_n$의 아이디얼은 $\langle d\rangle$ ($d\mid n$), $\langle a\rangle=\langle\gcd(a,n)\rangle$.`,
    ex:R`$\mathbb{Z}_7\times\mathbb{Z}_7$의 단원 $6\times6=36$개. $\mathbb{Z}$의 단원은 $\pm1$.`},
  polyinv:{name:'잉여환에서 역원 구하기 (나눗셈 정리)',
    easy:R`$\bar h$의 역원을 찾으려면 $p(x)$를 $h(x)$로 나눠 "나머지가 상수"가 되게 해요. $p=h\cdot q+c$이면 $p\equiv0$이니까 $h\cdot(-q/c)\equiv1$.`,
    formal:R`$\gcd(h,p)=1$ ⟹ $hu+pv=1$ (유클리드 호제법), $\bar h^{-1}=\bar u$. 1차식 $x-a$면 $p=(x-a)q+p(a)$.`,
    ex:R`$p(2)=2$이면 $(x-2)\cdot\left(-\frac q2\right)\equiv1$.`},
  quotsize:{name:'유한체 위 잉여환의 크기와 구조',
    easy:R`$\mathbb{Z}_p[x]/\langle f\rangle$의 원소는 $f$로 나눈 나머지(차수 $<\deg f$)라서 개수가 $p^{\deg f}$예요. 극대 아이디얼은 $f$의 **서로 다른 기약인수**마다 하나씩.`,
    formal:R`$|\mathbb{Z}_p[x]/\langle f\rangle|=p^{\deg f}$. $\mathbb{Z}_p[x]$의 아이디얼은 모두 주 아이디얼 $\langle f\rangle$ ($f$ monic 또는 0).`,
    ex:R`$\mathbb{Z}_5[x]/\langle(x-1)(x-2)\rangle\cong\mathbb{Z}_5\times\mathbb{Z}_5$: 원소 25개, 극대 아이디얼 2개.`}
,
  gauss:{name:R`가우스 정수환 $\mathbb{Z}[i]$와 노름`,
    easy:R`$a+bi$ ($a,b$ 정수) 꼴의 수들이에요. 노름 $\nu(a+bi)=a^2+b^2$는 "크기의 제곱"이고 **곱하면 노름도 곱해져요**. 나눗셈 정리가 있어서(유클리드 정역) 모든 아이디얼이 원소 하나로 생성돼요.`,
    formal:R`$\nu(\alpha\beta)=\nu(\alpha)\nu(\beta)$. 단원은 $\pm1,\pm i$ (노름 1). $\langle\alpha,\beta\rangle=\langle\gcd(\alpha,\beta)\rangle$. $|\mathbb{Z}[i]/\langle\gamma\rangle|=\nu(\gamma)$.`,
    ex:R`$1+2i=i(2-i)$: 서로 단원배(동반). $\mathbb{Z}[i]/\langle2-i\rangle\cong\mathbb{Z}_5$.`},
  charprod:{name:'직적 환의 표수',
    easy:R`표수는 "1을 몇 번 더하면 0"인지예요. 직적에서는 각 성분이 **동시에** 0이 돼야 하니까 각 표수의 **최소공배수**예요.`,
    formal:R`$\mathrm{char}(R_1\times R_2)=\mathrm{lcm}(\mathrm{char}R_1,\mathrm{char}R_2)$. $\mathrm{char}\,\mathbb{Z}_n=n$, $\mathrm{char}\,\mathbb{Z}_n[x]/I=n$ ($I\ne$ 전체).`,
    ex:R`$\mathbb{Z}_2\times\mathbb{Z}_3\times\mathbb{Z}_5$의 표수 30.`},
  domainfield:{name:'유한 정역은 체',
    easy:R`원소가 유한개인 정역(영인자 없는 환)은 자동으로 체예요. 그래서 "유한 잉여환이 정역" ⟺ "체" ⟺ ($\mathbb{Z}_p[x]/\langle f\rangle$이면) $p$ 소수 + $f$ 기약.`,
    formal:R`유한 정역 ⟹ 체. $\mathbb{Z}_n$이 정역 ⟺ $n$ 소수. 2·3차식은 근이 없으면 기약.`,
    ex:R`$\mathbb{Z}_3[x]/\langle x^2+1\rangle$은 원소 9개인 체.`},
  reduce:{name:R`법을 줄이는 사상 $\mathbb{Z}_n\to\mathbb{Z}_p$`,
    easy:R`$p\mid n$이면 "$p$로 나눈 나머지만 보기"가 환 준동형사상이에요. $\mathbb{Z}_n[x]$에서 성립하는 등식은 $\mathbb{Z}_p[x]$에서도 성립하니까, 큰 법에서 어려운 문제를 **작은 소수 법으로 내려서** 모순을 찾을 수 있어요.`,
    formal:R`$p\mid n$ ⟹ $\mathbb{Z}_n\to\mathbb{Z}_p,\ \bar a\mapsto a\bmod p$ 준동형, 계수별로 $\mathbb{Z}_n[x]\to\mathbb{Z}_p[x]$로 확장.`,
    ex:R`$\mathbb{Z}_{2014}[x]$의 등식을 $\mathbb{Z}_{19}[x]$로 내려 보기.`},
  legendreC:{name:'이차잉여와 르장드르 기호',
    easy:R`$x^2\equiv a\pmod p$가 해를 가지면 $a$는 이차잉여예요. 르장드르 기호 $\left(\frac ap\right)$는 잉여면 1, 아니면 $-1$. 곱셈이 되고, 상호법칙으로 빠르게 계산해요.`,
    formal:R`$\left(\frac{ab}p\right)=\left(\frac ap\right)\left(\frac bp\right)$, $\left(\frac2p\right)=1\iff p\equiv\pm1\pmod8$, 상호법칙 $\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\frac{q-1}2}$.`,
    ex:R`$\left(\frac{14}{19}\right)=\left(\frac2{19}\right)\left(\frac7{19}\right)=(-1)(1)=-1$.`}
,
  zgcenter:{name:R`$G/Z(G)$가 순환군이면 $G$는 아벨군`,
    easy:R`중심 $Z(G)$는 "누구와도 교환되는 원소"들이에요. 잉여군이 한 원소 $a$로 생성되면 모든 원소가 $a^i\times(\text{중심 원소})$ 꼴이라 서로 교환돼요.`,
    formal:R`$G/Z(G)=\langle aZ(G)\rangle$ ⇒ $g=a^iz$ $(z\in Z(G))$ ⇒ $G$ 가환. 대우: 비가환군의 $G/Z(G)$는 순환군이 아니다(위수가 소수일 수 없다).`,
    ex:R`$|G|=p^2$이면 $|G/Z|\in\{1,p\}$가 불가능(p면 순환 → 가환 → $Z=G$) → 위수 $p^2$인 군은 아벨.`},
  abcls:{name:'유한 아벨군의 기본정리 (분류)',
    easy:R`유한 아벨군은 모두 "소수 거듭제곱 위수의 순환군"들의 곱으로 쪼개져요. $p^k$ 부분을 쪼개는 방법 수 = $k$의 분할 수.`,
    formal:R`$|G|=p_1^{k_1}\cdots p_r^{k_r}$이면 비동형 아벨군 개수 $=p(k_1)\cdots p(k_r)$. $\gcd(m,n)=1$ ⇒ $\mathbb{Z}_{mn}\cong\mathbb{Z}_m\times\mathbb{Z}_n$.`,
    ex:R`$p(1..5)=1,2,3,5,7$. $|G|=400=2^4 5^2$ → $5\times2=10$가지.`},
  zerodiv:{name:'영인자와 단원',
    easy:R`영인자는 "0이 아닌데 0이 아닌 무엇과 곱해서 0"이 되는 원소, 단원은 "역원이 있는" 원소예요. 둘은 동시에 될 수 없어요.`,
    formal:R`$a$ 단원, $ab=0$ ⇒ $b=0$. $\mathbb{Z}_n$에서: $\gcd(a,n)=1$ ⇔ 단원, $\gcd(a,n)>1$ ⇔ 영인자($a\neq0$).`,
    ex:R`$\mathbb{Z}_{12}$: $4\cdot3=0$ → 4는 영인자, 단원 아님. $5\cdot5=1$ → 5는 단원.`},
  pidprime:{name:'PID에서 소 아이디얼 = 극대 아이디얼 (0 제외)',
    easy:R`주 아이디얼 정역에서는 0이 아닌 소 아이디얼이 자동으로 극대예요. 그래서 "몫이 정역"이면 바로 "몫이 체"가 돼요.`,
    formal:R`$R$ PID, $\langle p\rangle\neq0$ 소 ⇒ 극대. 체 $F$에 대해 $F[x]$는 PID이고, $\langle f\rangle$ 극대 ⇔ $f$ 기약.`,
    ex:R`$\mathbb{Z}$: 소 아이디얼은 $\{0\}$과 $p\mathbb{Z}$. $p\mathbb{Z}$는 극대, $\{0\}$은 소이지만 극대 아님.`},
  finsub:{name:'유한체의 부분체 = 약수',
    easy:R`$\mathbb{F}_{p^n}$ 안에는 $n$의 약수 $d$마다 위수 $p^d$인 부분체가 **딱 하나** 있어요. 포함 관계는 약수 관계, 교집합은 최대공약수.`,
    formal:R`$\mathbb{F}_{p^a}\subseteq\mathbb{F}_{p^b}$ ⇔ $a\mid b$. $\mathbb{F}_{p^a}\cap\mathbb{F}_{p^b}=\mathbb{F}_{p^{\gcd(a,b)}}$ (같은 큰 체 안에서).`,
    ex:R`$\mathbb{F}_{2^{60}}$ 안: $\mathbb{F}_{2^{10}}\cap\mathbb{F}_{2^6}=\mathbb{F}_{2^2}$.`},
  evalhom:{name:R`대입준동형사상 $f\mapsto f(\alpha)$`,
    easy:R`다항식에 $\alpha$를 "대입"하는 함수예요. 핵은 $\alpha$를 근으로 갖는 다항식들 = 최소다항식의 배수들.`,
    formal:R`$\varphi_\alpha:F[x]\to E$, 핵 $=\langle\mathrm{irr}(\alpha,F)\rangle$, 상 $=F[\alpha]=F(\alpha)\cong F[x]/\langle\mathrm{irr}\rangle$ ($\alpha$ 대수적).`,
    ex:R`$\alpha=\sqrt2$, $F=\mathbb{Q}$: 핵 $\langle x^2-2\rangle$, 상 $\mathbb{Q}(\sqrt2)$.`},
  cyclicsub:{name:'순환군과 그 부분군',
    easy:R`위수 $n$인 순환군에는 **$n$의 약수 $d$마다 위수 $d$인 부분군이 정확히 하나** 있어요.`,
    formal:R`$G=\langle g\rangle$, $|G|=n$ ⟹ 각 $d\mid n$에 유일한 부분군 $\langle g^{n/d}\rangle$.`,
    ex:R`$\mathbb{Z}_{12}$의 부분군은 6개.`}
};
window.V2C = window.V2C || {}; window.V2C['현대대수학'] = C;
window.V2['현대대수학'] = {

// ═══════════════════════════════════════
'2014b2': {
  kind:'서술형',
  idea: R`분해체 $K$는 원래 "근 6개를 전부 붙인 체"라서 커 보이지만, 사실은 **근 하나 $\alpha$만 붙인 $\mathbb{Q}(\alpha)$와 똑같다**는 것을 보이는 문제예요. 그러면 $|G(K/\mathbb{Q})|=[K:\mathbb{Q}]=[\mathbb{Q}(\alpha):\mathbb{Q}]=6$으로 한 줄에 끝나요.`,
  flow:[
    {k:'thm',  t:'아이젠슈타인 판정법 ($p=3$)', d:'x⁶+3 이 ℚ 위에서 기약'},
    {k:'thm',  t:'기약 → 최소다항식', d:'[ℚ(α):ℚ] = 차수 = 6'},
    {k:'calc', t:'α³ = i√3 계산', d:'1의 6제곱근 ω = (1+i√3)/2 가 ℚ(α) 안에 있음'},
    {k:'calc', t:'모든 근 αωᵏ ∈ ℚ(α)', d:'그래서 분해체 K = ℚ(α)'},
    {k:'thm',  t:'갈루아 기본정리', d:'분해체(표수 0)는 갈루아 확대 → |G| = [K:ℚ]'},
    {k:'goal', t:'|G(K/ℚ)| = 6', d:''}
  ],
  concepts:[
    {name:'체 (field)',
     easy:R`덧셈·뺄셈·곱셈·나눗셈(0으로 나누기 빼고)을 마음껏 해도 바깥으로 나가지 않는 수의 모임이에요. 유리수 $\mathbb{Q}$, 실수 $\mathbb{R}$, 복소수 $\mathbb{C}$가 대표적이에요. 정수 $\mathbb{Z}$는 $1\div2$가 정수가 아니니까 체가 아니에요.`,
     formal:R`$\mathbb{Q}(\alpha)$: $\mathbb{Q}$와 $\alpha$를 포함하는 가장 작은 체. 즉 유리수와 $\alpha$로 사칙연산을 해서 만들 수 있는 수 전부.`,
     ex:R`$\mathbb{Q}(\sqrt2)=\{a+b\sqrt2 \mid a,b\in\mathbb{Q}\}$. 예를 들어 $\frac{1}{1+\sqrt2}=\sqrt2-1$도 이 모양이라 안에 들어 있어요.`},
    {name:'확대차수 $[K:F]$',
     easy:R`큰 체 $K$의 모든 수를 만들려면 작은 체 $F$의 수를 계수로 해서 "재료"가 몇 개 필요한지를 센 값이에요. 벡터의 차원과 같은 개념이에요.`,
     formal:R`$[K:F]=\dim_F K$. 탑 법칙: $F\subseteq E\subseteq K$이면 $[K:F]=[K:E]\,[E:F]$.`,
     ex:R`$\mathbb{Q}(\sqrt2)$의 수는 모두 $a\cdot1+b\cdot\sqrt2$ → 재료 $\{1,\sqrt2\}$ 두 개 → $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$.`},
    {name:'기약다항식과 최소다항식',
     easy:R`기약다항식은 유리수 계수로는 더 이상 인수분해가 안 되는 다항식이에요. $\alpha$가 최고차 계수 1인 기약다항식 $f$의 근이면, $f$가 $\alpha$의 최소다항식이고 $\mathbb{Q}(\alpha)$의 재료 개수(확대차수)는 $f$의 차수와 같아요.`,
     formal:R`$f=\mathrm{irr}(\alpha,\mathbb{Q})$이면 $[\mathbb{Q}(\alpha):\mathbb{Q}]=\deg f$이고, 기저는 $\{1,\alpha,\dots,\alpha^{\deg f-1}\}$.`,
     ex:R`$x^2-2$는 기약 → $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$. 반면 $x^2-4=(x-2)(x+2)$는 기약이 아니에요.`},
    {name:'아이젠슈타인 판정법',
     easy:R`다항식이 기약인지 빠르게 판정하는 도구예요. 어떤 소수 $p$가 **최고차 계수만 빼고** 모든 계수를 나누고, **상수항은 $p^2$으로는 안 나누어지면** 기약이에요.`,
     formal:R`$f(x)=a_nx^n+\dots+a_0\in\mathbb{Z}[x]$, 소수 $p$가 $p\nmid a_n$, $p\mid a_i\ (i<n)$, $p^2\nmid a_0$를 만족하면 $f$는 $\mathbb{Q}$ 위에서 기약.`,
     ex:R`$x^6+3$: $p=3$이면 최고차 계수 $1$은 $3$으로 안 나눠지고, 중간 계수 $0$들과 상수항 $3$은 $3$의 배수, $3$은 $9$로 안 나눠짐 → 기약.`},
    {name:'분해체 (splitting field)',
     easy:R`다항식의 근을 **전부** 유리수에 붙여서 만든 가장 작은 체예요. 근이 여러 개면 보통 하나만 붙인 것보다 커져요.`,
     formal:R`$f$의 근이 $\alpha_1,\dots,\alpha_n$이면 분해체는 $K=\mathbb{Q}(\alpha_1,\dots,\alpha_n)$.`,
     ex:R`$x^3-2$: 근 하나 붙인 $\mathbb{Q}(\sqrt[3]2)$는 실수만 있어서 허근이 없음 → 분해체는 $\mathbb{Q}(\sqrt[3]2,\omega)$로 차수 6. **이번 문제는 근 하나만 붙여도 다 들어오는 특별한 경우**예요.`},
    {name:'갈루아군과 기본정리',
     easy:R`갈루아군 $G(K/\mathbb{Q})$는 $K$의 수들을 "섞는" 방법(덧셈·곱셈 구조는 지키고, 유리수는 그대로 두는 함수)들의 모임이에요. $K$가 갈루아 확대이면 섞는 방법의 개수가 확대차수와 정확히 같아요.`,
     formal:R`$K/\mathbb{Q}$가 갈루아 확대(정규+분리가능)이면 $|G(K/\mathbb{Q})|=[K:\mathbb{Q}]$. 표수 0에서 어떤 다항식의 분해체는 항상 갈루아 확대.`,
     ex:R`$\mathbb{Q}(\sqrt2)$: 섞는 방법은 "그대로 두기"와 "$\sqrt2\mapsto-\sqrt2$" 두 개 → $|G|=2=[\mathbb{Q}(\sqrt2):\mathbb{Q}]$.`},
    {name:'1의 거듭제곱근과 극형식',
     easy:R`복소수를 "크기와 각도"로 쓰면 $re^{i\theta}$예요. 곱하면 크기는 곱하고 각도는 더해져요. $x^6=1$의 근은 각도를 $60^\circ$씩 돌린 6개 점이에요.`,
     formal:R`$\omega=e^{i\pi/3}=\cos60^\circ+i\sin60^\circ=\frac{1+i\sqrt3}{2}$, $x^6=1$의 근은 $\omega^k\ (k=0,\dots,5)$.`,
     ex:R`$e^{i\pi}=-1$, $e^{i\pi/2}=i$. 그래서 $-3=3e^{i\pi}$로 쓸 수 있어요.`}
  ],
  methods:[
    {name:'근 하나로 분해체 만들기', steps:[
      {t:'$x^6+3$이 기약임을 보인다',
       b:R`$p=3$에 대하여 아이젠슈타인 판정법을 적용한다. 최고차 계수 $1$은 $3$의 배수가 아니고, 나머지 계수 $0,0,0,0,0,3$은 모두 $3$의 배수이며, 상수항 $3$은 $3^2=9$의 배수가 아니다. 따라서 $x^6+3$은 $\mathbb{Q}$ 위에서 기약이다.`,
       why:R`기약이어야 "근 하나를 붙이면 차수가 정확히 6"이라는 사실을 쓸 수 있어요. 기약이 아니면 차수가 6보다 작아질 수 있어요.`},
      {t:'근을 모두 구한다',
       b:R`$x^6=-3=3e^{i\pi}$이므로 한 근은
$$\alpha=3^{1/6}e^{i\pi/6}$$이다. $\omega=e^{i\pi/3}$라 하면 $\omega^6=1$이므로 $(\alpha\omega^k)^6=\alpha^6(\omega^6)^k=-3$이 되어, $x^6+3$의 근은
$$\alpha,\ \alpha\omega,\ \alpha\omega^2,\ \dots,\ \alpha\omega^5$$의 6개이다.`,
       why:R`$x^6=-3$에는 **실근이 없어요**(실수의 6제곱은 음수가 될 수 없으니까). 그래서 $\sqrt[6]{3}$ 같은 실수로 시작할 수 없고, 복소수 극형식으로 근을 잡아야 해요.`},
      {t:R`$[\mathbb{Q}(\alpha):\mathbb{Q}]=6$`,
       b:R`$\alpha$는 최고차 계수가 1인 기약다항식 $x^6+3$의 근이므로 $x^6+3$이 $\alpha$의 최소다항식이다. 따라서
$$[\mathbb{Q}(\alpha):\mathbb{Q}]=\deg(x^6+3)=6$$이다.`},
      {t:R`핵심: $\omega$가 $\mathbb{Q}(\alpha)$ 안에 있다`,
       b:R`$\alpha^3=(3^{1/6})^3e^{i\pi/2}=\sqrt3\, i$이므로
$$\omega=\frac{1+i\sqrt3}{2}=\frac{1+\alpha^3}{2}\in\mathbb{Q}(\alpha)$$이다.`,
       why:R`체는 사칙연산에 닫혀 있어요. $\alpha$가 들어 있으면 $\alpha^3$, $1+\alpha^3$, $\frac{1+\alpha^3}{2}$도 전부 들어 있어요. 이 한 줄이 이 문제의 핵심이에요.`},
      {t:R`$K=\mathbb{Q}(\alpha)$`,
       b:R`$\alpha,\omega\in\mathbb{Q}(\alpha)$이므로 모든 근 $\alpha\omega^k$가 $\mathbb{Q}(\alpha)$에 속하고, 따라서 $K\subseteq\mathbb{Q}(\alpha)$이다. 한편 $\alpha$는 $x^6+3$의 근이므로 $\alpha\in K$이고 $\mathbb{Q}(\alpha)\subseteq K$이다. 그러므로 $K=\mathbb{Q}(\alpha)$이고 $[K:\mathbb{Q}]=6$이다.`,
       why:R`두 집합이 같다는 걸 보일 때는 "$\subseteq$ 양쪽"을 다 써야 증명이 완성돼요.`},
      {t:'갈루아군의 위수',
       b:R`$K$는 $x^6+3$의 $\mathbb{Q}$ 위 분해체이고 표수가 0이므로 $x^6+3$은 분리가능하다. 따라서 $K/\mathbb{Q}$는 갈루아 확대이고, 갈루아 기본정리에 의하여
$$|G(K/\mathbb{Q})|=[K:\mathbb{Q}]=6\qquad\blacksquare$$`}
    ]}
  ],
  answer:R`$|G(K/\mathbb{Q})|=6$ (증명)`,
  half:[
    R`**아이젠슈타인($p=3$)으로 기약 → $[\mathbb{Q}(\alpha):\mathbb{Q}]=6$**: 여기까지만 정확히 써도 부분점수의 핵심이에요.`,
    R`**$\alpha^3=i\sqrt3$ → $\omega\in\mathbb{Q}(\alpha)$ → $K=\mathbb{Q}(\alpha)$**: 이 문제를 가르는 부분이에요.`,
    R`**마지막 문장**: "분해체이고 표수 0이므로 갈루아 확대, 따라서 $|G|=[K:\mathbb{Q}]$". 근거를 꼭 써야 감점이 없어요.`
  ],
  traps:[
    R`$x^6+3$의 근을 "실수 근 $\alpha$"라고 쓰면 틀려요. 실근은 없어요. (예전 앱 해설에 이 실수가 있었어요.)`,
    R`"분해체니까 위수=차수"라고만 쓰지 말고 **갈루아 확대인 이유**(표수 0, 분해체)를 함께 써요.`,
    R`일반적으로 분해체 차수는 근 하나의 차수보다 커요($x^3-2$는 3이 아니라 6). "근 하나로 충분하다"는 건 반드시 계산으로 보여야 해요.`
  ]
},

// ═══════════════════════════════════════
'2016b6': {
  kind:'서술형',
  idea: R`갈루아군이 **순환군**이면 부분군이 "약수마다 딱 하나"씩 있어요. 갈루아 기본정리로 부분체와 부분군이 1:1로 대응하니까, 부분체 세기가 **약수 세기**로 바뀌어요.`,
  flow:[
    {k:'thm',  t:'갈루아 기본정리', d:'부분체 E ↔ 부분군 G(K/E), 포함 관계는 뒤집힘'},
    {k:'calc', t:'탑 법칙', d:'[K:ℚ(√2)] = 270 ÷ 2 = 135'},
    {k:'thm',  t:'√2 ∈ E ⇔ ℚ(√2) ⊆ E', d:'⇔ G(K/E) ⊆ H = G(K/ℚ(√2)), |H| = 135'},
    {k:'thm',  t:'순환군의 부분군 정리', d:'위수 n 순환군의 부분군 = n의 약수마다 하나'},
    {k:'goal', t:'135 = 3³·5 의 약수 개수 = 8', d:''}
  ],
  concepts:[
    {name:'갈루아 기본정리 (대응 정리)',
     easy:R`갈루아 확대 $K$ 안의 "중간 체"와 갈루아군 $G$의 "부분군"이 짝을 지어 1:1로 대응해요. 체 $E$에는 "$E$의 수를 하나도 안 움직이는 섞기"들의 모임 $G(K/E)$가 짝이에요. **체가 클수록 안 움직여야 할 수가 많아서 짝 부분군은 작아져요(포함 관계가 뒤집힘).**`,
     formal:R`$E\mapsto G(K/E)$는 중간체와 부분군 사이의 전단사이고, $E_1\subseteq E_2\iff G(K/E_1)\supseteq G(K/E_2)$, $|G(K/E)|=[K:E]$.`,
     ex:R`$E=\mathbb{Q}$ ↔ $G$ 전체, $E=K$ ↔ $\{e\}$(항등만).`},
    {name:'탑 법칙',
     easy:R`체를 계단처럼 쌓으면 차수는 곱해져요. $\mathbb{Q}\subseteq E\subseteq K$이면 $[K:\mathbb{Q}]=[K:E]\times[E:\mathbb{Q}]$.`,
     formal:R`$[K:F]=[K:E][E:F]$`,
     ex:R`$[K:\mathbb{Q}]=270$, $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$ → $[K:\mathbb{Q}(\sqrt2)]=135$.`},
    {name:'순환군과 그 부분군',
     easy:R`원소 하나 $g$를 계속 거듭해서 $g, g^2, g^3,\dots$로 전부 만들 수 있는 군이 순환군이에요. 시계의 "1시간씩 돌리기"를 생각하면 돼요. 위수 $n$인 순환군에는 **$n$의 약수 $d$마다 위수 $d$인 부분군이 정확히 하나** 있어요.`,
     formal:R`$G=\langle g\rangle$, $|G|=n$이면 각 $d\mid n$에 대해 유일한 부분군 $\langle g^{n/d}\rangle$이 존재. 순환군의 부분군도 순환군.`,
     ex:R`$\mathbb{Z}_{12}$의 부분군은 약수 $1,2,3,4,6,12$에 하나씩 → 6개.`},
    {name:'약수 개수 공식',
     easy:R`$n=p^a q^b$이면 약수는 $p$를 $0\sim a$번, $q$를 $0\sim b$번 고르는 경우의 수라서 $(a+1)(b+1)$개예요.`,
     formal:R`$n=\prod p_i^{a_i}$ → $d(n)=\prod(a_i+1)$`,
     ex:R`$135=3^3\cdot5$ → $(3+1)(1+1)=8$. $270=2\cdot3^3\cdot5$ → $2\cdot4\cdot2=16$.`},
    {name:R`$\mathbb{Q}(\sqrt2)$의 차수`,
     easy:R`$\sqrt2$는 $x^2-2$의 근이고, $x^2-2$는 유리수 범위에서 인수분해가 안 돼요($\sqrt2$가 무리수). 그래서 차수는 2예요.`,
     formal:R`$\mathrm{irr}(\sqrt2,\mathbb{Q})=x^2-2$ → $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$`,
     ex:''}
  ],
  methods:[
    {name:'부분군으로 세기', steps:[
      {t:'상황 정리',
       b:R`$G=G(K/\mathbb{Q})$는 위수가 $[K:\mathbb{Q}]=270=2\times3^3\times5$인 순환군이다.`},
      {t:R`$\sqrt2$를 담은 체의 "바닥" 찾기`,
       b:R`중간체 $E$에 대하여 $\sqrt2\in E$인 것과 $\mathbb{Q}(\sqrt2)\subseteq E$인 것은 동치이다. 탑 법칙에 의하여
$$[K:\mathbb{Q}(\sqrt2)]=\frac{[K:\mathbb{Q}]}{[\mathbb{Q}(\sqrt2):\mathbb{Q}]}=\frac{270}{2}=135$$이므로 $H=G(K/\mathbb{Q}(\sqrt2))$라 하면 $|H|=135$이다.`,
       why:R`"$\sqrt2$를 포함하는 체"는 곧 "$\mathbb{Q}(\sqrt2)$ 위에 쌓인 체"예요. $\mathbb{Q}(\sqrt2)$는 $\sqrt2$를 포함하는 가장 작은 체이기 때문이에요.`},
      {t:'갈루아 대응으로 바꾸기',
       b:R`갈루아 대응은 포함 관계를 뒤집으므로
$$\mathbb{Q}(\sqrt2)\subseteq E\subseteq K \iff \{e\}\subseteq G(K/E)\subseteq H$$이다. 따라서 구하는 부분체의 개수는 $H$의 부분군의 개수와 같다.`,
       why:R`체가 커질수록 "안 움직여야 할 수"가 많아져서 부분군은 작아져요. 그래서 $E\supseteq\mathbb{Q}(\sqrt2)$이면 $G(K/E)\subseteq H$가 돼요.`},
      {t:'$H$의 부분군 세기',
       b:R`순환군의 부분군은 순환군이므로 $H$는 위수 135인 순환군이고, 순환군은 위수의 약수마다 부분군을 정확히 하나씩 가진다. 따라서 구하는 개수는
$$d(135)=d(3^3\cdot5)=(3+1)(1+1)=8$$이다.`}
    ]},
    {name:'차수로 세기', steps:[
      {t:'순환군 → 차수마다 부분체가 하나',
       b:R`$G$가 순환군이므로 각 약수 $d\mid270$에 대하여 위수 $\frac{270}{d}$인 부분군은 하나뿐이다. 따라서 갈루아 대응에 의하여 $[E:\mathbb{Q}]=d$인 중간체 $E$도 정확히 하나씩 존재한다.`},
      {t:R`차수 2인 부분체는 $\mathbb{Q}(\sqrt2)$뿐`,
       b:R`$[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$이고 차수가 2인 중간체는 하나뿐이므로, 차수가 2인 중간체는 $\mathbb{Q}(\sqrt2)$이다.`},
      {t:R`$\sqrt2\in E \iff [E:\mathbb{Q}]$가 짝수`,
       b:R`$\mathbb{Q}(\sqrt2)\subseteq E$이면 탑 법칙에 의하여 $2\mid[E:\mathbb{Q}]$이다. 역으로 $[E:\mathbb{Q}]$가 짝수이면 $|G(K/E)|=\frac{270}{[E:\mathbb{Q}]}$는 $135$의 약수이다. 순환군에서 위수가 135의 약수인 부분군은 모두 유일한 위수 135인 부분군 $H$에 포함되므로 $G(K/E)\subseteq H$이고, 따라서 $E\supseteq\mathbb{Q}(\sqrt2)$이다. 즉 $\sqrt2\in E$와 $[E:\mathbb{Q}]$가 짝수인 것은 동치이다.`,
       why:R`순환군 $\langle g\rangle$(위수 270)에서 위수 135인 부분군은 $\langle g^2\rangle$이고, 위수가 135의 약수인 부분군 $\langle g^{270/d}\rangle$은 지수 $270/d$가 짝수라서 전부 $\langle g^2\rangle$ 안에 들어가요.`},
      {t:'짝수 약수 세기',
       b:R`$270=2\times135$의 짝수 약수는 $2\times(135\text{의 약수})$ 꼴이므로 그 개수는 $d(135)=8$이다. 따라서 구하는 부분체는 8개이다.`}
    ]}
  ],
  answer:'8',
  half:[
    R`**갈루아 대응 + 포함 관계 반전**을 식으로 써 두기: $\mathbb{Q}(\sqrt2)\subseteq E \iff G(K/E)\subseteq G(K/\mathbb{Q}(\sqrt2))$.`,
    R`**$[K:\mathbb{Q}(\sqrt2)]=135$**를 탑 법칙으로 구하기.`,
    R`**순환군의 부분군 개수 = 위수의 약수 개수**를 정리 이름과 함께 쓰기.`
  ],
  traps:[
    R`270의 약수 개수 16을 답으로 쓰면 "모든 부분체"를 센 거예요. $\sqrt2$를 포함하는 것만 세야 해요.`,
    R`$E=\mathbb{Q}(\sqrt2)$ 자신과 $E=K$도 개수에 포함돼요(각각 $H$와 $\{e\}$에 대응).`,
    R`포함 관계를 뒤집지 않고 "$G(K/E)\supseteq H$"로 쓰면 전부 틀려요.`
  ]
},

// ═══════════════════════════════════════
'2017b6': {
  kind:'서술형',
  idea: R`$\sigma$가 $\alpha$와 $\alpha^{-1}$을 **맞바꾸는** 섞기라서, 둘을 더한 $\alpha+\alpha^{-1}$은 $\sigma$가 못 움직여요. 그래서 $F$는 $\sigma$가 만드는 위수 2 부분군의 **고정체**와 같고, 기본정리로 $[F:\mathbb{Q}]=100\div2=50$이에요. 핵심은 "$[K:F]$가 정확히 2"임을 양쪽 부등식으로 보이는 것이에요.`,
  flow:[
    {k:'calc', t:'σ² = id, σ ≠ id', d:'σ의 위수 = 2, H = ⟨σ⟩'},
    {k:'thm',  t:'고정체', d:'σ(α+α⁻¹) = α+α⁻¹ → F ⊆ K^H, [K:K^H] = 2'},
    {k:'thm',  t:'최소다항식 차수 부등식', d:'α는 t² − (α+α⁻¹)t + 1 ∈ F[t]의 근 → [K:F] ≤ 2'},
    {k:'calc', t:'두 부등식 합치기', d:'2 = [K:K^H] ≤ [K:F] ≤ 2 → F = K^H'},
    {k:'goal', t:'[F:ℚ] = 100 ÷ 2 = 50', d:''}
  ],
  concepts:[C.field, C.degree, C.galois, C.fixed, C.ftgt, C.minpoly, C.tower],
  methods:[
    {name:'고정체와 차수 부등식', steps:[
      {t:R`$\sigma$의 위수는 2`,
       b:R`$\sigma$는 곱셈을 보존하므로 $\sigma(\alpha^{-1})=\sigma(\alpha)^{-1}$이고,
$$\sigma^2(\alpha)=\sigma(\alpha^{-1})=\sigma(\alpha)^{-1}=(\alpha^{-1})^{-1}=\alpha$$이다. $K=\mathbb{Q}(\alpha)$이므로 $K$의 자기동형사상은 $\alpha$의 상에 의해 결정되고, 따라서 $\sigma^2=\mathrm{id}$이다. 만약 $\sigma=\mathrm{id}$이면 $\alpha=\alpha^{-1}$, 즉 $\alpha=\pm1\in\mathbb{Q}$가 되어 $[K:\mathbb{Q}]=1$이므로 $[K:\mathbb{Q}]=100$에 모순이다. 그러므로 $\sigma\ne\mathrm{id}$이고 $H=\langle\sigma\rangle=\{\mathrm{id},\sigma\}$는 위수 2인 부분군이다.`,
       why:R`"$\sigma\ne\mathrm{id}$"를 빠뜨리면 위수가 1일 수도 있어서 논리가 비어요. 예전 앱 해설도 "$[K:F]=2$이면"이라고 가정만 하고 넘어갔던 부분이에요.`},
      {t:R`$F\subseteq K^H$ 그리고 $[K:K^H]=2$`,
       b:R`$$\sigma(\alpha+\alpha^{-1})=\alpha^{-1}+\alpha$$이므로 $\alpha+\alpha^{-1}$은 $H$의 고정체 $K^H$에 속한다. $K^H$는 체이므로 $F=\mathbb{Q}(\alpha+\alpha^{-1})\subseteq K^H$이고, 갈루아 기본정리에 의하여 $[K:K^H]=|H|=2$이다.`},
      {t:R`$[K:F]\le2$`,
       b:R`$\beta=\alpha+\alpha^{-1}$라 하면
$$\alpha^2-\beta\alpha+1=\alpha^2-(\alpha+\alpha^{-1})\alpha+1=0$$이므로 $\alpha$는 $F$ 계수 이차식 $t^2-\beta t+1$의 근이다. $K=F(\alpha)$이므로 $[K:F]\le2$이다.`,
       why:R`"$\alpha$가 $F$ 위 $m$차식의 근이면 $[F(\alpha):F]\le m$"은 최소다항식이 그 식을 나누기 때문이에요. $K=\mathbb{Q}(\alpha)\subseteq F(\alpha)\subseteq K$라서 $K=F(\alpha)$예요.`},
      {t:'두 부등식을 합쳐 $F=K^H$',
       b:R`$F\subseteq K^H\subseteq K$이므로 탑 법칙에 의하여
$$[K:F]=[K:K^H]\,[K^H:F]=2\,[K^H:F]\ \ge 2$$이다. 앞에서 $[K:F]\le2$이므로 $[K:F]=2$이고 $[K^H:F]=1$, 즉 $F=K^H$이다.`},
      {t:'답',
       b:R`따라서
$$[F:\mathbb{Q}]=\frac{[K:\mathbb{Q}]}{[K:F]}=\frac{100}{2}=50$$이다.`}
    ]},
    {name:'부분군 쪽에서 보기', steps:[
      {t:'$G(K/F)$에 들어 있는 원소',
       b:R`$G(K/F)$는 $F$의 원소를 모두 고정하는 자기동형사상들의 군이다. $\mathrm{id}$와 $\sigma$는 모두 $\beta=\alpha+\alpha^{-1}$을 고정하므로 $\{\mathrm{id},\sigma\}\subseteq G(K/F)$이고, 따라서 $|G(K/F)|\ge2$이다.`},
      {t:R`$|G(K/F)|=[K:F]\le2$`,
       b:R`$K/F$도 갈루아 확대이므로 $|G(K/F)|=[K:F]$이고, $\alpha$가 $t^2-\beta t+1\in F[t]$의 근이므로 $[K:F]\le2$이다. 따라서 $G(K/F)=\{\mathrm{id},\sigma\}$, $[K:F]=2$이고 $[F:\mathbb{Q}]=\frac{100}{2}=50$이다.`,
       why:R`$K$가 $\mathbb{Q}$ 위 갈루아이면 중간체 $F$ 위에서도 갈루아예요(같은 다항식의 분해체). 그래서 $|G(K/F)|=[K:F]$를 쓸 수 있어요.`}
    ]}
  ],
  answer:R`$[F:\mathbb{Q}]=50$`,
  half:[
    R`**$\sigma^2=\mathrm{id}$, $\sigma\ne\mathrm{id}$ → $|H|=2$** 와 **$\sigma(\alpha+\alpha^{-1})=\alpha+\alpha^{-1}$** 두 줄이 기본 점수예요.`,
    R`**$\alpha$가 $t^2-(\alpha+\alpha^{-1})t+1$의 근 → $[K:F]\le2$** 를 쓰면 핵심 논리 완성이에요.`,
    R`마지막에 **탑 법칙으로 $100/2=50$**.`
  ],
  traps:[
    R`$F\subseteq K^H$만 보이고 바로 $F=K^H$라고 쓰면 감점이에요. 반대 방향($[K:F]\le2$)이 꼭 필요해요.`,
    R`$\sigma\ne\mathrm{id}$의 근거($\alpha\ne\pm1$, 차수가 100이니까)를 빠뜨리지 않기.`,
    R`답을 $[K:F]=2$로 쓰는 실수 주의. 묻는 것은 $[F:\mathbb{Q}]$예요.`
  ]
},

// ═══════════════════════════════════════
'2027a12': {
  isNew:true, year:2027, type:'전공A', cat:'galois', pts:4,
  title:R`$x^3-5$의 분해체 $K$의 차원, 위수 3인 $\sigma$의 고유다항식`,
  problem:R`유리수체 $\mathbb{Q}$ 위에서 다항식 $x^3-5$의 분해체(splitting field)를 $K$라 하자. $\mathbb{Q}$ 위에서의 벡터공간 $K$의 차원을 구하시오. 또한 갈루아 군(Galois group) $G(K/\mathbb{Q})$에서 위수(order)가 $3$인 원소 $\sigma$에 대하여 $\sigma: K\to K$를 선형변환(linear transformation)으로 보았을 때, $\sigma$의 고유다항식(characteristic polynomial)을 풀이 과정과 함께 쓰시오. [4점]`,
  kind:'서술형',
  idea: R`(1) 차원 = 확대차수예요. 실수 $\sqrt[3]5$를 붙이면 3, 허수 $\omega$를 더 붙이면 2배 → **6**. (2) $\sigma^3=\mathrm{id}$라서 고윳값은 $1,\omega,\omega^2$뿐이고, 고윳값 1의 개수 = **$\sigma$가 못 움직이는 수들(고정체)의 차원 = 2**. 그러면 남은 4칸을 $\omega,\omega^2$가 2개씩 나눠 가져요. 외울 공식 없이 행렬을 직접 써서 확인할 수도 있어요.`,
  diagram:`<svg viewBox="0 0 320 210" width="320" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans KR, sans-serif" font-size="13">
<g stroke="#a89e94" stroke-width="1.5"><line x1="160" y1="40" x2="70" y2="105"/><line x1="160" y1="40" x2="250" y2="105"/><line x1="70" y1="125" x2="160" y2="180"/><line x1="250" y1="125" x2="160" y2="180"/></g>
<g font-size="11" fill="#b5730c"><text x="98" y="68">2</text><text x="212" y="68">3</text><text x="102" y="160">3</text><text x="210" y="160">2</text></g>
<g text-anchor="middle"><rect x="95" y="20" width="130" height="26" rx="7" fill="#fef8ec" stroke="#b5730c"/><text x="160" y="38" font-weight="700">K = ℚ(∛5, ω)  [6]</text>
<rect x="15" y="103" width="110" height="24" rx="7" fill="#eef3fd" stroke="#1a4a9f"/><text x="70" y="120">ℚ(∛5)  실수만</text>
<rect x="195" y="103" width="110" height="24" rx="7" fill="#edf7f1" stroke="#1a6b40"/><text x="250" y="120">ℚ(ω) = K^⟨σ⟩</text>
<rect x="130" y="172" width="60" height="24" rx="7" fill="#f5f0e8" stroke="#a89e94"/><text x="160" y="189">ℚ</text></g>
<text x="160" y="207" text-anchor="middle" font-size="10.5" fill="#7a6e63">선 옆 숫자 = 그 계단의 차수 · σ가 고정하는 체는 ℚ(ω)</text></svg>`,
  flow:[
    {k:'thm',  t:'아이젠슈타인 ($p=5$)', d:'x³−5 기약 → [ℚ(∛5):ℚ] = 3'},
    {k:'calc', t:'근 = ∛5, ∛5ω, ∛5ω²', d:'K = ℚ(∛5, ω), ω는 실수가 아님 → [K:ℚ(∛5)] = 2'},
    {k:'thm',  t:'탑 법칙', d:'dim K = [K:ℚ] = 6'},
    {k:'thm',  t:'위수 3인 σ', d:'σ(∛5) = ∛5ω, σ(ω) = ω, σ³ = id'},
    {k:'thm',  t:'고윳값 = 1, ω, ω² + 대각화 가능', d:'고윳값 1의 중복도 = dim(고정체) = dim ℚ(ω) = 2'},
    {k:'goal', t:'(x−1)²(x²+x+1)²', d:''}
  ],
  concepts:[C.field, C.degree, C.eisen, C.splitting, C.roots1, C.tower, C.galois, C.fixed, C.ftgt, C.charpoly],
  methods:[
    {name:'고정체로 고윳값 세기', steps:[
      {t:R`$[\mathbb{Q}(\sqrt[3]5):\mathbb{Q}]=3$`,
       b:R`$x^3-5$는 $p=5$에 대한 아이젠슈타인 판정법에 의하여 $\mathbb{Q}$ 위에서 기약이다. 따라서 $x^3-5$는 $a=\sqrt[3]5$의 최소다항식이고 $[\mathbb{Q}(a):\mathbb{Q}]=3$이다.`},
      {t:'분해체와 차원',
       b:R`$\omega=\frac{-1+\sqrt3i}2$라 하면 $x^3-5$의 근은 $a,\ a\omega,\ a\omega^2$이므로
$$K=\mathbb{Q}(a,a\omega,a\omega^2)=\mathbb{Q}(a,\omega)$$이다. $\mathbb{Q}(a)\subseteq\mathbb{R}$이고 $\omega\notin\mathbb{R}$이며 $\omega$는 $x^2+x+1$의 근이므로 $[K:\mathbb{Q}(a)]=2$이다. 따라서 탑 법칙에 의하여
$$\dim_{\mathbb{Q}}K=[K:\mathbb{Q}]=[K:\mathbb{Q}(a)][\mathbb{Q}(a):\mathbb{Q}]=2\times3=6$$이다.`,
       why:R`$K=\mathbb{Q}(a,\omega)$인 이유: $a$와 $a\omega$가 들어 있으면 $\omega=\frac{a\omega}{a}$도 들어 있어요. 반대로 $a,\omega$가 있으면 세 근이 모두 만들어져요.`},
      {t:R`위수 3인 $\sigma$는 어떤 섞기인가`,
       b:R`$|G(K/\mathbb{Q})|=6$이고 각 원소는 $x^3-5$의 세 근을 치환한다. 위수 3인 원소는 세 근을 순환시키므로, 필요하면 $\sigma$ 대신 $\sigma^2$를 택하여 $\sigma(a)=a\omega$, $\sigma(a\omega)=a\omega^2$라 할 수 있다. 그러면
$$\sigma(\omega)=\frac{\sigma(a\omega)}{\sigma(a)}=\frac{a\omega^2}{a\omega}=\omega$$이므로 $\sigma$는 $\omega$를 고정한다. ($\sigma$와 $\sigma^2$는 같은 고유다항식을 가지므로 이렇게 정해도 일반성을 잃지 않는다.)`,
       why:R`갈루아군은 세 근의 순열로 볼 수 있고 $|G|=6$이므로 $G\cong S_3$이에요. $S_3$에서 위수 3인 원소는 세 개를 한 바퀴 돌리는 순환뿐이에요.`},
      {t:'고윳값 후보',
       b:R`$\sigma^3=\mathrm{id}$이므로 $\sigma$의 고윳값 $\lambda$는 $\lambda^3=1$을 만족하고, 따라서 $1,\omega,\omega^2$ 중 하나이다. $x^3-1$은 중근을 갖지 않으므로 $\sigma$는 $\mathbb{C}$ 위에서 대각화 가능하고, 각 고윳값의 중복도는 그 고유공간의 차원과 같다. 또 $\sigma$의 고유다항식은 유리수 계수이므로 $\omega$와 $\omega^2$는 같은 중복도를 가진다.`,
       why:R`실수(유리수) 계수 다항식의 허근은 켤레끼리 짝지어 나오기 때문이에요. $\omega$의 켤레가 $\omega^2$예요.`},
      {t:'고윳값 1의 개수 = 고정체의 차원',
       b:R`고윳값 1에 대한 고유공간은 $\{x\in K\mid\sigma(x)=x\}=K^{\langle\sigma\rangle}$이다. 갈루아 기본정리에 의하여
$$[K^{\langle\sigma\rangle}:\mathbb{Q}]=\frac{|G|}{|\langle\sigma\rangle|}=\frac63=2$$이므로 고윳값 1의 중복도는 2이다. 실제로 $\sigma(\omega)=\omega$이므로 $K^{\langle\sigma\rangle}=\mathbb{Q}(\omega)$이다.`},
      {t:'고유다항식',
       b:R`고윳값 1의 중복도가 2이므로 나머지 $6-2=4$를 $\omega,\omega^2$가 2씩 나누어 가진다. 따라서
$$\chi_\sigma(x)=(x-1)^2(x-\omega)^2(x-\omega^2)^2=(x-1)^2(x^2+x+1)^2$$이다.`}
    ]},
    {name:'기저로 행렬 직접 쓰기', steps:[
      {t:'기저 정하기',
       b:R`$a=\sqrt[3]5$라 하자. $\{1,a,a^2\}$는 $\mathbb{Q}(a)$의 $\mathbb{Q}$-기저이고 $\{1,\omega\}$는 $K$의 $\mathbb{Q}(a)$-기저이므로, 이들의 곱
$$\{1,\ a,\ a^2,\ \omega,\ a\omega,\ a^2\omega\}$$은 $K$의 $\mathbb{Q}$-기저이다.`},
      {t:'각 기저의 행선지',
       b:R`$\sigma(a)=a\omega$, $\sigma(\omega)=\omega$와 $\omega^2=-1-\omega$, $\omega^3=1$을 이용하면 각 기저의 상은 다음과 같다.
$$\sigma(1)=1,\quad \sigma(a)=a\omega,\quad \sigma(a^2)=a^2\omega^2=-a^2-a^2\omega$$
$$\sigma(\omega)=\omega,\quad \sigma(a\omega)=a\omega^2=-a-a\omega,\quad \sigma(a^2\omega)=a^2\omega^3=a^2$$`},
      {t:'두 덩어리로 나누기',
       b:R`위 결과에서 $\sigma$는 세 부분공간 $\langle1,\omega\rangle$, $\langle a,a\omega\rangle$, $\langle a^2,a^2\omega\rangle$을 각각 자기 자신으로 보낸다. $\langle1,\omega\rangle$ 위에서 $\sigma$는 항등사상이므로 고유다항식은 $(x-1)^2$이다. $\langle a,a\omega\rangle$ 위의 행렬은 $\begin{pmatrix}0&-1\\1&-1\end{pmatrix}$이고, $\langle a^2,a^2\omega\rangle$ 위의 행렬은 $\begin{pmatrix}-1&1\\-1&0\end{pmatrix}$이며, 두 행렬의 고유다항식은 모두 $x^2+x+1$이다.`,
       why:R`기저를 잘 묶으면 6×6 행렬이 2×2 블록 세 개로 쪼개져서, 블록마다 고유다항식을 구해 곱하면 돼요.`},
      {t:'곱하기',
       b:R`$\sigma$의 행렬은 위 세 블록으로 이루어진 블록 대각행렬이므로 고유다항식은 각 블록의 고유다항식의 곱이다. 따라서
$$\chi_\sigma(x)=(x-1)^2(x^2+x+1)^2$$이다. 이 다항식의 차수는 $6=\dim K$이고 근이 모두 1의 세제곱근이므로 $\sigma^3=\mathrm{id}$와도 일치한다.`}
    ]}
  ],
  answer:R`$\dim_{\mathbb{Q}}K=6$, $\ \chi_\sigma(x)=(x-1)^2(x^2+x+1)^2$`,
  half:[
    R`**차원 6**: 아이젠슈타인 → 3, $\omega\notin\mathbb{R}$ → 2, 탑 법칙 → 6. 이것만으로 소문항 하나 확보.`,
    R`**$\sigma(a)=a\omega,\ \sigma(\omega)=\omega$** 를 명시하기.`,
    R`고유다항식은 **기저 6개의 행선지 표**(풀이 2)를 쓰면 실수 없이 확실하게 나와요.`
  ],
  traps:[
    R`"위수 3이니까 $x^3-1$"이라고 쓰면 틀려요. 그건 최소다항식 후보이고, 고유다항식은 차수가 6이어야 해요.`,
    R`$(x^2+x+1)^3$이나 $(x-1)^4(x^2+x+1)$처럼 중복도를 잘못 나누지 않기. 고윳값 1의 개수는 고정체의 차원(2)이에요.`,
    R`$\sigma(\omega)=\omega^2$로 착각하면 위수 2인 원소(켤레)가 돼요.`
  ]
},

// ═══════════════════════════════════════
'2027b6': {
  isNew:true, year:2027, type:'전공B', cat:'ring', pts:4,
  title:R`$\mathbb{Q}[x]/\langle x^3-1\rangle$의 극대 아이디얼 개수, $r^{12}=\bar1$인 원소 개수`,
  problem:R`다항식환(polynomial ring) $\mathbb{Q}[x]$의 주 아이디얼(principal ideal) $I=\langle x^3-1\rangle$에 대하여 잉여환(상환, factor ring, quotient ring) $\mathbb{Q}[x]/I$를 $R$이라 하자. $R$의 극대 아이디얼(maximal ideal)의 개수와 집합 $\{r\in R\mid r^{12}=\bar{1}\}$의 원소의 개수를 각각 풀이 과정과 함께 구하시오. (단, $\mathbb{Q}$는 유리수체이고, $\bar1$은 $R$의 단위원(곱셈항등원, unity)이다.) [4점]

※ 다음 정리는 필요하면 증명 없이 사용할 수 있다.
단위원을 가지는 가환환(commutative ring) $S$의 두 아이디얼 $I$와 $J$가 $I+J=S$를 만족시킬 때, 잉여환 $S/(I\cap J)$는 $S/I$와 $S/J$의 직적(직접곱, direct product) $S/I\times S/J$와 동형(isomorphic)이다.`,
  kind:'서술형',
  idea: R`$x^3-1=(x-1)(x^2+x+1)$로 쪼개지고 두 인수는 공통인수가 없어요. 주어진 정리(중국인의 나머지 정리)로 $R\cong\mathbb{Q}\times\mathbb{Q}(\omega)$, 즉 **체 두 개의 순서쌍**이 돼요. 그러면 극대 아이디얼은 2개, $r^{12}=1$은 성분별로 풀어서 $2\times6=12$개예요.`,
  flow:[
    {k:'calc', t:'인수분해', d:'x³−1 = (x−1)(x²+x+1), 서로소'},
    {k:'thm',  t:'주어진 정리 (CRT)', d:'R ≅ ℚ[x]/⟨x−1⟩ × ℚ[x]/⟨x²+x+1⟩ ≅ ℚ × ℚ(ω)'},
    {k:'thm',  t:'체 × 체의 극대 아이디얼', d:'{0}×ℚ(ω), ℚ×{0} → 2개'},
    {k:'calc', t:'r¹² = 1을 성분별로', d:'ℚ에서 ±1 (2개), ℚ(ω)에서 ±1, ±ω, ±ω² (6개)'},
    {k:'goal', t:'극대 아이디얼 2개, 원소 12개', d:''}
  ],
  concepts:[C.ring, C.quotient, C.maximal, C.crt, C.product, C.roots1, C.rootsInField],
  methods:[
    {name:'중국인의 나머지 정리로 쪼개기', steps:[
      {t:'인수분해와 서로소',
       b:R`$$x^3-1=(x-1)(x^2+x+1)$$이다. $x^2+x+1$은 판별식이 $-3<0$이어서 유리근이 없으므로 $\mathbb{Q}$ 위에서 기약이고, $x=1$을 대입하면 $3\ne0$이므로 $x-1$로 나누어떨어지지 않는다. 따라서 두 인수는 서로소이다.`},
      {t:'정리의 조건 $I+J=S$ 확인',
       b:R`$S=\mathbb{Q}[x]$, $J_1=\langle x-1\rangle$, $J_2=\langle x^2+x+1\rangle$라 하자.
$$x^2+x+1=(x-1)(x+2)+3$$이므로 $3=(x^2+x+1)-(x-1)(x+2)\in J_1+J_2$이고, 양변에 $\frac13$을 곱하면 $1\in J_1+J_2$이다. 따라서 $J_1+J_2=S$이다. 또 두 생성원이 서로소이므로 $J_1\cap J_2=\langle (x-1)(x^2+x+1)\rangle=I$이다.`,
       why:R`정리를 "증명 없이 사용"하려면 조건 $I+J=S$를 **직접 확인**해야 해요. $1$을 두 다항식의 조합으로 만들어 보이는 것이 가장 깔끔해요.`},
      {t:'$R$의 정체',
       b:R`주어진 정리(중국인의 나머지 정리)에 의하여
$$R=\mathbb{Q}[x]/I\cong\mathbb{Q}[x]/\langle x-1\rangle\times\mathbb{Q}[x]/\langle x^2+x+1\rangle\cong\mathbb{Q}\times\mathbb{Q}(\omega)$$이다. 여기서 $\mathbb{Q}[x]/\langle x-1\rangle\cong\mathbb{Q}$는 대입 $x\mapsto1$에 의한 것이고, $\mathbb{Q}[x]/\langle x^2+x+1\rangle\cong\mathbb{Q}(\omega)$는 대입 $x\mapsto\omega$에 의한 것이다.`},
      {t:'극대 아이디얼의 개수',
       b:R`두 체 $F_1,F_2$의 직적 $F_1\times F_2$의 아이디얼은 $\{0\}\times\{0\}$, $F_1\times\{0\}$, $\{0\}\times F_2$, $F_1\times F_2$의 네 개뿐이고, 이 중 극대 아이디얼은 $F_1\times\{0\}$과 $\{0\}\times F_2$이다. 따라서 $R$의 극대 아이디얼은 **2개**이다.`,
       why:R`체의 아이디얼은 $\{0\}$과 전체뿐이에요. 직적의 아이디얼은 성분별 아이디얼의 곱이라서 $2\times2=4$개 후보가 생겨요.`},
      {t:R`$r^{12}=\bar1$ 풀기`,
       b:R`$r\in R$이 $(a,b)\in\mathbb{Q}\times\mathbb{Q}(\omega)$에 대응한다고 하면 $r^{12}=\bar1$은 $a^{12}=1$이고 $b^{12}=1$인 것과 동치이다. $a^{12}=1$인 유리수는 $\pm1$의 2개이다. 1의 12제곱근 중 $\mathbb{Q}(\omega)$에 속하는 것은 $\pm1,\pm\omega,\pm\omega^2$의 6개이다. 따라서 구하는 원소의 개수는 $2\times6=$ **12**이다.`,
       why:R`1의 12제곱근은 12개($\zeta_{12}^k$)인데, $\pm i$는 $\mathbb{Q}(\sqrt{-3})$에 없고, 원시 12제곱근은 차수가 $\varphi(12)=4$라 차수 2인 체에 못 들어가요. 남는 것이 위수 1, 2, 3, 6짜리 6개예요.`}
    ]},
    {name:'대응정리로 극대 아이디얼 세기', steps:[
      {t:'대응정리',
       b:R`대응정리에 의하여 $R=\mathbb{Q}[x]/I$의 극대 아이디얼은 $I$를 포함하는 $\mathbb{Q}[x]$의 극대 아이디얼 $M$에 대한 $M/I$ 꼴이다.`},
      {t:R`$I\subseteq\langle p\rangle$ ⟺ $p\mid x^3-1$`,
       b:R`$\mathbb{Q}[x]$의 극대 아이디얼은 기약다항식 $p$에 대한 $\langle p\rangle$ 꼴이고, $\langle x^3-1\rangle\subseteq\langle p\rangle$인 것은 $p\mid x^3-1$인 것과 동치이다. $x^3-1$의 기약인수는 $x-1$, $x^2+x+1$의 두 개뿐이므로 $R$의 극대 아이디얼은
$$\langle x-1\rangle/I,\qquad\langle x^2+x+1\rangle/I$$의 **2개**이다.`,
       why:R`이 방법은 정리 없이 바로 세는 길이라, 극대 아이디얼 부분만큼은 더 빠르고 안전해요.`}
    ]}
  ],
  answer:R`극대 아이디얼 $2$개, $\{r\in R\mid r^{12}=\bar1\}$의 원소 $12$개`,
  half:[
    R`**극대 아이디얼 2개**: 대응정리 + $x^3-1$의 기약인수 2개. 짧고 확실하게 먼저 확보해요.`,
    R`**$R\cong\mathbb{Q}\times\mathbb{Q}(\omega)$** 와 정리의 조건($1\in J_1+J_2$) 확인.`,
    R`**성분별로 $2\times6$**: 각 성분의 개수 근거 한 줄씩.`
  ],
  traps:[
    R`$x^{12}-1$의 근 개수 12를 "$R$ 안에도 12개"라고 바로 쓰면 근거가 틀린 거예요(우연히 답이 같아도 감점). 성분별 개수 $2\times6$이 근거예요.`,
    R`$R$은 체가 아니에요(영인자 $(1,0)(0,1)=0$이 있음). "체니까 근은 최대 12개"라는 논리는 쓸 수 없어요.`,
    R`$\mathbb{Q}(\omega)$에 $\pm i$가 있다고 착각하지 않기. $\mathbb{Q}(\omega)=\mathbb{Q}(\sqrt{-3})$예요.`
  ]
},

// ═══════════════════════════════════════
'2024a12': {
  kind:'서술형',
  title:R`$x^{23}-88$의 분해체 $[K:\mathbb{Q}]$, $[K:E]-[E:\mathbb{Q}]$가 1010의 약수인 체 $E$의 개수`,
  problem:R`체(field) $K$를 유리수체 $\mathbb{Q}$ 위에서 $x^{23}-88$의 분해체(splitting field)라 하자. $K$의 $\mathbb{Q}$ 위에서의 차수(degree) $[K:\mathbb{Q}]$의 값을 풀이 과정과 함께 쓰시오. 또한, $[K:E]-[E:\mathbb{Q}]$가 $1010$의 양의 약수이고 $\mathbb{Q}\le E\le K$를 만족시키는 체 $E$의 개수를 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`분해체는 "실수 근 $\rho=\sqrt[23]{88}$"과 "1의 23제곱근 $\zeta$"를 붙인 체예요. 차수는 $23$과 $22$가 서로소라 곱해져서 $506$. 그다음은 $[E:\mathbb{Q}]=d$로 두고 $\frac{506}{d}-d$가 1010의 약수인 $d$를 **표로 전부 확인**하면 $d=1, 22$만 남아요. 차수 22인 체가 몇 개인지는 실로우 정리로 1개 → 답 2개.`,
  diagram:`<svg viewBox="0 0 320 210" width="320" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans KR, sans-serif" font-size="13">
<g stroke="#a89e94" stroke-width="1.5"><line x1="160" y1="40" x2="70" y2="105"/><line x1="160" y1="40" x2="250" y2="105"/><line x1="70" y1="125" x2="160" y2="180"/><line x1="250" y1="125" x2="160" y2="180"/></g>
<g font-size="11" fill="#b5730c"><text x="96" y="68">22</text><text x="212" y="68">23</text><text x="100" y="160">23</text><text x="210" y="160">22</text></g>
<g text-anchor="middle"><rect x="85" y="20" width="150" height="26" rx="7" fill="#fef8ec" stroke="#b5730c"/><text x="160" y="38" font-weight="700">K = ℚ(ρ, ζ)  [506]</text>
<rect x="15" y="103" width="110" height="24" rx="7" fill="#eef3fd" stroke="#1a4a9f"/><text x="70" y="120">ℚ(ρ)  ρ=²³√88</text>
<rect x="190" y="103" width="120" height="24" rx="7" fill="#edf7f1" stroke="#1a6b40"/><text x="250" y="120">ℚ(ζ)  ζ=e^(2πi/23)</text>
<rect x="130" y="172" width="60" height="24" rx="7" fill="#f5f0e8" stroke="#a89e94"/><text x="160" y="189">ℚ</text></g>
<text x="160" y="207" text-anchor="middle" font-size="10.5" fill="#7a6e63">답이 되는 E: ℚ (차이 505) 와 ℚ(ζ) (차이 1)</text></svg>`,
  flow:[
    {k:'thm',  t:'아이젠슈타인 ($p=11$)', d:'x²³−88 기약 → [ℚ(ρ):ℚ] = 23'},
    {k:'thm',  t:'원분다항식', d:'[ℚ(ζ₂₃):ℚ] = φ(23) = 22'},
    {k:'calc', t:'23, 22가 [K:ℚ]를 나누고 서로소', d:'[K:ℚ] ≤ 23·22 → [K:ℚ] = 506'},
    {k:'calc', t:'d = [E:ℚ] 로 두고 506/d − d 표', d:'1010의 약수가 되는 것: d = 1 (505), d = 22 (1)'},
    {k:'thm',  t:'갈루아 대응 + 실로우', d:'차수 22인 E ↔ 위수 23 부분군, n₂₃ = 1'},
    {k:'goal', t:'[K:ℚ] = 506, E는 2개 (ℚ, ℚ(ζ))', d:''}
  ],
  concepts:[C.field, C.degree, C.eisen, C.splitting, C.cyclo, C.tower, C.galois, C.ftgt, C.sylow],
  methods:[
    {name:'차수 표 + 실로우', steps:[
      {t:'근과 분해체',
       b:R`$\rho=\sqrt[23]{88}$ (양의 실수), $\zeta=e^{2\pi i/23}$라 하면 $x^{23}-88$의 근은 $\rho\zeta^k$ $(k=0,\dots,22)$이다. 따라서
$$K=\mathbb{Q}(\rho,\zeta)$$이다.`,
       why:R`$\rho$와 $\rho\zeta$가 있으면 $\zeta=\frac{\rho\zeta}{\rho}$도 있어요. 거꾸로 $\rho,\zeta$가 있으면 모든 근이 만들어져요.`},
      {t:'두 기둥의 차수',
       b:R`$88=2^3\cdot11$이므로 $p=11$에 대하여 $11\mid88$, $121\nmid88$이고, 아이젠슈타인 판정법에 의하여 $x^{23}-88$은 기약이다. 따라서 $[\mathbb{Q}(\rho):\mathbb{Q}]=23$이다. 또 $\mathrm{irr}(\zeta,\mathbb{Q})=\Phi_{23}(x)=x^{22}+\dots+x+1$이므로 $[\mathbb{Q}(\zeta):\mathbb{Q}]=22$이다.`},
      {t:R`$[K:\mathbb{Q}]=506$`,
       b:R`탑 법칙에 의하여 $23\mid[K:\mathbb{Q}]$, $22\mid[K:\mathbb{Q}]$이고 $\gcd(23,22)=1$이므로 $506\mid[K:\mathbb{Q}]$이다. 한편 $\zeta$는 $\Phi_{23}$의 근이므로 $[K:\mathbb{Q}(\rho)]\le22$이고 $[K:\mathbb{Q}]\le23\cdot22=506$이다. 따라서
$$[K:\mathbb{Q}]=506$$이다.`,
       why:R`"나누어떨어진다(아래로 막기)"와 "최대 몇(위로 막기)"을 함께 쓰는 것이 차수를 확정하는 표준 방법이에요.`},
      {t:R`$d=[E:\mathbb{Q}]$로 표 만들기`,
       b:R`$d=[E:\mathbb{Q}]$라 하면 $d\mid506=2\cdot11\cdot23$이고 $[K:E]=\frac{506}{d}$이다. 각 $d$에 대한 $[K:E]-[E:\mathbb{Q}]$의 값은 다음과 같다.
$$\begin{array}{c|cccccccc} d&1&2&11&22&23&46&253&506\\ \hline \frac{506}{d}-d&505&251&35&1&-1&-35&-251&-505\end{array}$$
$1010=2\cdot5\cdot101$의 양의 약수는 $1,2,5,10,101,202,505,1010$이므로 조건을 만족하는 것은 $d=1$ (차이 $505$)과 $d=22$ (차이 $1$)뿐이다.`},
      {t:'$d=1$인 체',
       b:R`$[E:\mathbb{Q}]=1$이면 $E=\mathbb{Q}$이므로 이러한 체는 1개이다.`},
      {t:'$d=22$인 체의 개수',
       b:R`갈루아 대응에 의하여 $[E:\mathbb{Q}]=22$인 것은 $|G(K/E)|=[K:E]=23$인 것과 동치이다. $|G|=506=23\cdot22$이므로 실로우 정리에 의하여 위수 23인 부분군의 개수 $n_{23}$은
$$n_{23}\mid22,\qquad n_{23}\equiv1\pmod{23}$$을 만족하고, 따라서 $n_{23}=1$이다. 그러므로 차수가 22인 중간체는 하나뿐이며, $[\mathbb{Q}(\zeta):\mathbb{Q}]=22$이므로 그것은 $\mathbb{Q}(\zeta)$이다. 따라서 조건을 만족하는 체 $E$는 $\mathbb{Q}$와 $\mathbb{Q}(\zeta)$의 **2개**이다.`,
       why:R`$\mathbb{Q}(\zeta)$가 차수 22인 체라는 건 이미 알고 있으니, "그 외에는 없다"를 보이는 것이 핵심이에요. 실로우 정리가 그걸 한 줄로 해 줘요.`}
    ]},
    {name:'갈루아군을 직접 보기', steps:[
      {t:'섞기의 모양',
       b:R`$\sigma\in G(K/\mathbb{Q})$는 $\rho$와 $\zeta$의 상으로 결정되고, $\sigma(\rho)=\rho\zeta^b$, $\sigma(\zeta)=\zeta^a$ ($a\in\mathbb{Z}_{23}^{*}$, $b\in\mathbb{Z}_{23}$) 꼴이다. $|G|=506=22\times23$이므로 이 $506$개의 대응이 모두 실제로 자기동형사상이다.`},
      {t:'위수 23인 부분군',
       b:R`$\sigma(\zeta)=\zeta^a$에서 $a\ne1$이면 $\sigma$의 위수는 $\mathbb{Z}_{23}^{*}$에서 $a$의 위수(22의 약수, 1이 아님)의 배수이므로 23이 될 수 없다. 따라서 위수 23인 원소는 $\zeta$를 고정하고 $\rho\mapsto\rho\zeta^b$ $(b\ne0)$로 보내는 $\tau_b$뿐이다. 그러므로 위수 23인 부분군은 $N=\{\tau_b\}$ 하나이고, 그 고정체는 $\mathbb{Q}(\zeta)$이다. 즉 차수가 22인 $E$는 1개이다.`}
    ]}
  ],
  answer:R`$[K:\mathbb{Q}]=506$, 체 $E$의 개수 $2$ ($E=\mathbb{Q}$, $E=\mathbb{Q}(e^{2\pi i/23})$)`,
  half:[
    R`**$[K:\mathbb{Q}]=506$**: 아이젠슈타인($p=11$) → 23, 원분 → 22, 서로소 → 506. 소문항 하나 확보.`,
    R`**$d$와 $\frac{506}{d}-d$ 표**를 그대로 써서 $d=1,22$만 남기기.`,
    R`**실로우로 $n_{23}=1$** 한 줄.`
  ],
  traps:[
    R`$E=\mathbb{Q}$를 빠뜨리기 쉬워요. $d=1$도 조건($505\mid1010$)을 만족해요.`,
    R`아이젠슈타인을 $p=2$로 쓰면 안 돼요($4\mid88$). $p=11$이에요.`,
    R`$d=23$은 차이가 $-1$로 음수라 "양의 약수"가 아니에요.`
  ]
},

// ═══════════════════════════════════════
'2023a12': {
  kind:'서술형',
  title:R`$x^{13}-1$ 분해체, 고정체가 $\mathbb{Q}$인 $\sigma$의 개수와 상, $\mathrm{irr}(\beta,\mathbb{Q})$`,
  problem:R`$K$는 유리수체 $\mathbb{Q}$ 위에서 다항식 $x^{13}-1$의 분해체(splitting field)이다. 갈루아군(Galois group) $G(K/\mathbb{Q})$에 대하여 집합 $X$를
$$X=\{\sigma\in G(K/\mathbb{Q})\mid K_{\langle\sigma\rangle}=\mathbb{Q}\}$$라 하자. $X$의 원소 개수를 구하고 $X$의 원소 각각에 대하여 $\zeta=e^{\frac{2\pi i}{13}}$의 상(image)을 $\zeta$의 거듭제곱으로 나타내시오. 또한 $K$의 원소
$$\beta=\zeta+\zeta^3+\zeta^4+\zeta^9+\zeta^{10}+\zeta^{12}$$의 $\mathbb{Q}$ 위에서의 기약다항식(최소다항식, irreducible polynomial) $\mathrm{irr}(\beta,\mathbb{Q})$를 풀이 과정과 함께 쓰시오. (단, $K_{\langle\sigma\rangle}$는 $\sigma$로 생성되는 순환군(cyclic group) $\langle\sigma\rangle$의 고정체(fixed field)이고, $i=\sqrt{-1}$이다.) [4점]`,
  idea: R`"고정체가 $\mathbb{Q}$" ⟺ "$\langle\sigma\rangle$가 $G$ 전체" ⟺ **$\sigma$가 생성원**. 갈루아군은 $\mathbb{Z}_{13}^{*}$(위수 12 순환군)이라 생성원은 원시근 $2,6,7,11$에 대응하는 4개예요. $\beta$의 지수 $\{1,3,4,9,10,12\}$는 **이차잉여(제곱수 나머지)**라서, 제곱으로 섞는 섞기가 $\beta$를 못 움직여요 → $\beta$는 차수 2.`,
  diagram:`<svg viewBox="0 0 320 200" width="320" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans KR, sans-serif" font-size="12">
<text x="80" y="16" text-anchor="middle" font-weight="700" fill="#1a4a9f">부분군 (위수)</text><text x="240" y="16" text-anchor="middle" font-weight="700" fill="#1a6b40">고정체 (차수)</text>
<g text-anchor="middle">
<rect x="20" y="28" width="120" height="24" rx="6" fill="#eef3fd" stroke="#1a4a9f"/><text x="80" y="45">G = ⟨σ₂⟩ (12)</text>
<rect x="20" y="88" width="120" height="24" rx="6" fill="#eef3fd" stroke="#1a4a9f"/><text x="80" y="105">⟨σ₄⟩ 제곱들 (6)</text>
<rect x="20" y="148" width="120" height="24" rx="6" fill="#eef3fd" stroke="#1a4a9f"/><text x="80" y="165">{id} (1)</text>
<rect x="180" y="28" width="120" height="24" rx="6" fill="#edf7f1" stroke="#1a6b40"/><text x="240" y="45">ℚ (1)</text>
<rect x="180" y="88" width="120" height="24" rx="6" fill="#fef8ec" stroke="#b5730c"/><text x="240" y="105">ℚ(β) = ℚ(√13) (2)</text>
<rect x="180" y="148" width="120" height="24" rx="6" fill="#edf7f1" stroke="#1a6b40"/><text x="240" y="165">K = ℚ(ζ) (12)</text></g>
<g stroke="#a89e94" stroke-dasharray="3 3"><line x1="140" y1="40" x2="180" y2="40"/><line x1="140" y1="100" x2="180" y2="100"/><line x1="140" y1="160" x2="180" y2="160"/></g>
<g stroke="#a89e94"><line x1="80" y1="52" x2="80" y2="88"/><line x1="80" y1="112" x2="80" y2="148"/><line x1="240" y1="52" x2="240" y2="88"/><line x1="240" y1="112" x2="240" y2="148"/></g>
<text x="160" y="192" text-anchor="middle" font-size="10.5" fill="#7a6e63">점선으로 짝 · 왼쪽은 아래로 갈수록 작아지고 오른쪽은 커져요 (포함 반전)</text></svg>`,
  flow:[
    {k:'thm',  t:'원분체의 갈루아군', d:'G ≅ ℤ₁₃* (위수 12 순환군), σₖ(ζ) = ζᵏ'},
    {k:'thm',  t:'고정체 = ℚ ⟺ ⟨σ⟩ = G', d:'X = G의 생성원 = 원시근'},
    {k:'calc', t:'법 13의 원시근', d:'2, 6, 7, 11 → |X| = 4'},
    {k:'thm',  t:'β = 이차잉여 지수의 합', d:'σ₄(제곱 섞기)가 β 고정 → β는 차수 2 체에 속함'},
    {k:'calc', t:'β + β′ = −1, ββ′ = −3', d:'β′ = 나머지 지수의 합'},
    {k:'goal', t:'|X| = 4, irr(β) = x² + x − 3', d:''}
  ],
  concepts:[C.field, C.galois, C.galcyc, C.cyclo, C.ftgt, C.fixed, C.primroot, C.qr, C.zbasis, C.minpoly],
  methods:[
    {name:'생성원 + 짝의 합과 곱', steps:[
      {t:'갈루아군',
       b:R`$K=\mathbb{Q}(\zeta)$이고 $[K:\mathbb{Q}]=\varphi(13)=12$이다. 각 원소는 $\sigma_k(\zeta)=\zeta^k$ $(k=1,\dots,12)$로 정해지고 $\sigma_a\sigma_b=\sigma_{ab}$이므로
$$G\cong\mathbb{Z}_{13}^{*}$$이며, 이는 위수 12인 순환군이다.`},
      {t:'$X$ = 생성원',
       b:R`갈루아 기본정리에 의하여 $[K:K_{\langle\sigma\rangle}]=|\langle\sigma\rangle|$이므로
$$K_{\langle\sigma\rangle}=\mathbb{Q}\iff|\langle\sigma\rangle|=12\iff\sigma\text{가 }G\text{의 생성원}$$이다. 즉 $X$는 $G$의 생성원 전체의 집합이다.`,
       why:R`고정체가 $\mathbb{Q}$(가장 작은 체)이려면 짝 부분군이 가장 커야(=$G$ 전체) 해요. 포함 관계가 뒤집히니까요.`},
      {t:'원시근 찾기',
       b:R`법 13에서 2의 거듭제곱은 $2,4,8,3,6,12,11,9,5,10,7,1$이므로 2의 위수는 12이고, 2는 원시근이다. 따라서 생성원은 $\gcd(k,12)=1$인 $k=1,5,7,11$에 대한 $2^k$, 즉 $2,\ 2^5\equiv6,\ 2^7\equiv11,\ 2^{11}\equiv7$이다. 그러므로
$$|X|=\varphi(12)=4,\qquad \sigma(\zeta)=\zeta^2,\ \zeta^6,\ \zeta^7,\ \zeta^{11}$$이다.`},
      {t:R`$\beta$를 고정하는 섞기`,
       b:R`지수 집합 $Q=\{1,3,4,9,10,12\}$는 $1^2,4^2,2^2,3^2,5^2,6^2$의 법 13 나머지로, 법 13에 대한 이차잉여 전체이다. $4$는 이차잉여이므로 $4Q=\{4,12,3,10,1,9\}=Q$이고, 따라서 $\sigma_4(\beta)=\beta$이다. $4^6\equiv1\pmod{13}$이므로 $\sigma_4$의 위수는 6이고, $\beta\in K_{\langle\sigma_4\rangle}$이며 $[K_{\langle\sigma_4\rangle}:\mathbb{Q}]=12/6=2$이다. 따라서 $\beta$의 $\mathbb{Q}$ 위 차수는 1 또는 2이다.`},
      {t:R`$\beta\notin\mathbb{Q}$`,
       b:R`나머지 지수의 합을 $\beta'$라 하면
$$\sigma_2(\beta)=\zeta^2+\zeta^6+\zeta^8+\zeta^{5}+\zeta^{7}+\zeta^{11}=\beta'$$이다. $\zeta,\dots,\zeta^{12}$는 $K$의 $\mathbb{Q}$-기저이므로 $\beta\ne\beta'$이다. 따라서 $\beta$는 $\sigma_2$에 의해 고정되지 않으므로 $\beta\notin\mathbb{Q}$이고, $\beta$의 차수는 정확히 2이다.`},
      {t:'합과 곱으로 이차식',
       b:R`$\beta+\beta'=\zeta+\zeta^2+\dots+\zeta^{12}=-1$이다. 또 $\beta\beta'$은 $q\in Q$, $n\notin Q$에 대한 $36$개의 항 $\zeta^{q+n}$의 합이다. $-1\equiv12\in Q$이므로 $-q\in Q$이고, 따라서 $q+n\equiv0$인 항은 없다. 대칭성에 의하여 36개의 항은 $\zeta^1,\dots,\zeta^{12}$에 각각 3번씩 나타나므로 $\beta\beta'=3(-1)=-3$이다. 그러므로
$$\mathrm{irr}(\beta,\mathbb{Q})=x^2-(\beta+\beta')x+\beta\beta'=x^2+x-3$$이다.`,
       why:R`곱의 각 지수가 몇 번씩 나오는지 직접 세어도 돼요(예: $\zeta^1$은 $(q,n)=(3,11),(4,10)\dots$에서). 36개가 12개 지수에 고르게 나뉘는 건 $\sigma_4$가 $Q$와 $Q^c$를 각각 보존하기 때문이에요.`}
    ]},
    {name:R`가우스 합 $\sqrt{13}$`, steps:[
      {t:R`$(\beta-\beta')^2$ 계산`,
       b:R`$\beta-\beta'=\sum_{k=1}^{12}\left(\tfrac{k}{13}\right)\zeta^k$는 르장드르 기호에 대한 가우스 합이고, $13\equiv1\pmod4$이므로
$$(\beta-\beta')^2=13,\quad \beta-\beta'=\sqrt{13}$$이다.`},
      {t:R`$\beta$ 구하기`,
       b:R`$\beta+\beta'=-1$과 연립하면
$$\beta=\frac{-1+\sqrt{13}}2$$이다. 이 수는 $x^2+x-3=0$의 근이고 무리수이므로 $\mathrm{irr}(\beta,\mathbb{Q})=x^2+x-3$이다.`,
       why:R`가우스 합 공식을 외우고 있다면 가장 빠른 풀이예요. 모르면 풀이 1의 합·곱 방법이 안전해요. (검산: $\beta\approx1.3028$는 수치 계산과 일치)`}
    ]}
  ],
  answer:R`$|X|=4$, $\sigma(\zeta)=\zeta^2,\zeta^6,\zeta^7,\zeta^{11}$, $\ \mathrm{irr}(\beta,\mathbb{Q})=x^2+x-3$`,
  half:[
    R`**$|X|=4$와 상 $\zeta^2,\zeta^6,\zeta^7,\zeta^{11}$**: "고정체 $\mathbb{Q}$ ⟺ 생성원" 한 줄 + 원시근 계산.`,
    R`**$\beta$가 차수 2 체에 속함**: 지수가 이차잉여, $\sigma_4$가 고정.`,
    R`**합 $-1$, 곱 $-3$** → $x^2+x-3$.`
  ],
  traps:[
    R`$X$를 "고정체가 $K$"로 착각하면 $\{\mathrm{id}\}$가 돼요. 고정체가 가장 작은 $\mathbb{Q}$ ⟺ 부분군이 가장 큼.`,
    R`생성원을 $\mathbb{Z}_{12}$의 생성원 $1,5,7,11$로 쓰면 틀려요. $\zeta$의 지수는 원시근 $2,6,7,11$이에요.`,
    R`곱 계산에서 $\zeta^{13}=1$이 되는 항이 있다고 착각하지 않기($-1$이 이차잉여라 없음).`
  ]
},

// ═══════════════════════════════════════
'2021b11': {
  kind:'서술형',
  title:R`$x^5+5$ 분해체, $\mathbb{Q}(\sqrt[10]5)\subseteq K$ 증명, $\mathrm{irr}(\alpha,\mathbb{Q})$`,
  problem:R`유리수체 $\mathbb{Q}$ 위에서 다항식 $x^5+5$의 분해체(splitting field)를 $K$라 하자. 체 $\mathbb{Q}(\sqrt[10]{5})$가 $K$의 부분체임을 증명하고, $K$의 원소
$$\alpha=e^{\frac{2\pi}{5}i}+e^{\frac{3\pi}{5}i}$$의 $\mathbb{Q}$ 위에서의 기약다항식(irreducible polynomial) $\mathrm{irr}(\alpha,\mathbb{Q})$를 풀이 과정과 함께 쓰시오. (단, $i=\sqrt{-1}$) [4점]`,
  idea: R`(1) $\sqrt[10]5$를 **이미 $K$에 있는 재료**로 만들면 돼요: $5^{\frac1{10}}=\dfrac{5^{3/5}}{5^{1/2}}=\dfrac{(\sqrt[5]5)^3}{\sqrt5}$. $\sqrt[5]5$는 근에서, $\sqrt5$는 정오각형($\zeta_5$)에서 나와요. (2) $e^{3\pi i/5}=-\zeta^{4}$이라서 $\alpha=\zeta-\zeta^4$이에요. 제곱하면 $\sqrt5$가 나오고, 한 번 더 정리하면 $x^4+5x^2+5$.`,
  flow:[
    {k:'calc', t:'근 = −⁵√5 · ζᵏ', d:'K = ℚ(⁵√5, ζ), ζ = e^(2πi/5)'},
    {k:'thm',  t:'√5 ∈ ℚ(ζ)', d:'(ζ+ζ⁴) − (ζ²+ζ³) = √5'},
    {k:'calc', t:'¹⁰√5 = (⁵√5)³ / √5 ∈ K', d:'→ ℚ(¹⁰√5) ⊆ K'},
    {k:'calc', t:'α = ζ − ζ⁴, α² = (−5−√5)/2', d:'(2α²+5)² = 5'},
    {k:'thm',  t:'아이젠슈타인 ($p=5$)', d:'x⁴+5x²+5 기약'},
    {k:'goal', t:'irr(α, ℚ) = x⁴ + 5x² + 5', d:''}
  ],
  concepts:[C.field, C.splitting, C.trigc, C.sqrt5, C.cyclo, C.minpoly, C.eisen],
  methods:[
    {name:'재료로 만들기 + 제곱해서 정리', steps:[
      {t:'분해체 $K$',
       b:R`$\zeta=e^{2\pi i/5}$라 하면 $(-\sqrt[5]5)^5=-5$이므로 $x^5+5$의 근은 $-\sqrt[5]5\,\zeta^k$ $(k=0,\dots,4)$이다. $-\sqrt[5]5$와 $-\sqrt[5]5\zeta$가 $K$에 속하므로 그 비 $\zeta$도 $K$에 속하고, 따라서
$$K=\mathbb{Q}(\sqrt[5]5,\ \zeta)$$이다.`},
      {t:R`$\sqrt5\in K$`,
       b:R`$\zeta+\zeta^4=2\cos72^\circ=\frac{\sqrt5-1}2$, $\zeta^2+\zeta^3=2\cos144^\circ=\frac{-1-\sqrt5}2$이므로
$$\sqrt5=(\zeta+\zeta^4)-(\zeta^2+\zeta^3)\in\mathbb{Q}(\zeta)\subseteq K$$이다.`,
       why:R`$\zeta^4=\bar\zeta$이므로 $\zeta+\zeta^4=2\cos\frac{2\pi}5$예요. $\cos72^\circ=\frac{\sqrt5-1}4$는 정오각형(황금비)에서 나오는 값이에요.`},
      {t:R`$\sqrt[10]5\in K$`,
       b:R`$\frac35-\frac12=\frac1{10}$이므로
$$\sqrt[10]5=\frac{5^{3/5}}{5^{1/2}}=\frac{(\sqrt[5]5)^3}{\sqrt5}$$이다. $\sqrt[5]5,\sqrt5\in K$이고 $K$는 체이므로 $\sqrt[10]5\in K$이다. 따라서 $\mathbb{Q}(\sqrt[10]5)\subseteq K$이다. $\blacksquare$`,
       why:R`"$K$에 있는 수들의 사칙연산으로 만들 수 있다"를 보이면 부분체 증명이 끝나요. 지수 계산 $\frac1{10}=\frac35-\frac12$를 떠올리는 것이 포인트예요.`},
      {t:R`$\alpha$를 $\zeta$로 쓰기`,
       b:R`$e^{3\pi i/5}=e^{\pi i}\cdot e^{-2\pi i/5}=-\zeta^{-1}=-\zeta^4$이므로
$$\alpha=\zeta-\zeta^4$$이다.`},
      {t:'제곱하기',
       b:R`$\zeta^5=1$이므로
$$\alpha^2=\zeta^2-2\zeta^5+\zeta^8=\zeta^2+\zeta^3-2=\frac{-1-\sqrt5}2-2=\frac{-5-\sqrt5}2$$이다. 이를 정리하면 $2\alpha^2+5=-\sqrt5$이고, 양변을 제곱하면
$$4\alpha^4+20\alpha^2+25=5\ \Rightarrow\ \alpha^4+5\alpha^2+5=0$$이다.`},
      {t:'기약 판정',
       b:R`$x^4+5x^2+5$는 $p=5$에 대하여 $5\mid5$, $5\mid5$, $25\nmid5$이므로 아이젠슈타인 판정법에 의하여 기약이다. 따라서
$$\mathrm{irr}(\alpha,\mathbb{Q})=x^4+5x^2+5$$이다.`}
    ]},
    {name:'켤레들의 곱으로', steps:[
      {t:R`$\alpha$의 켤레`,
       b:R`$\alpha=\zeta-\zeta^{-1}$이다. $\mathbb{Q}(\zeta)$의 자기동형사상 $\zeta\mapsto\zeta^k$ $(k=1,2,3,4)$에 의한 $\alpha$의 상은
$$\zeta-\zeta^4,\quad \zeta^2-\zeta^3,\quad \zeta^3-\zeta^2,\quad \zeta^4-\zeta$$즉 $\pm(\zeta-\zeta^4)$, $\pm(\zeta^2-\zeta^3)$이고, 이들이 $\alpha$의 켤레 전체이다.`},
      {t:'곱하기',
       b:R`$(\zeta-\zeta^4)^2=\frac{-5-\sqrt5}2$, $(\zeta^2-\zeta^3)^2=\zeta^4+\zeta-2=\frac{-5+\sqrt5}2$이므로 켤레들로 만든 다항식은
$$(x^2-\tfrac{-5-\sqrt5}2)(x^2-\tfrac{-5+\sqrt5}2)=x^4+5x^2+\tfrac{25-5}{4}=x^4+5x^2+5$$이다. 따라서 $\mathrm{irr}(\alpha,\mathbb{Q})=x^4+5x^2+5$이다.`,
       why:R`켤레 네 개가 모두 서로 다르면 그 곱이 곧 최소다항식이에요. 기약 판정을 따로 안 해도 돼요.`}
    ]}
  ],
  answer:R`$\mathbb{Q}(\sqrt[10]5)\subseteq K$ (증명: $\sqrt[10]5=(\sqrt[5]5)^3/\sqrt5$), $\ \mathrm{irr}(\alpha,\mathbb{Q})=x^4+5x^2+5$`,
  half:[
    R`**$\sqrt[10]5=(\sqrt[5]5)^3/\sqrt5$** 한 줄과 $\sqrt5\in\mathbb{Q}(\zeta)$ 근거.`,
    R`**$\alpha=\zeta-\zeta^4$** 로 바꾸기 → $\alpha^2=\frac{-5-\sqrt5}2$.`,
    R`**$x^4+5x^2+5$ + 아이젠슈타인 $p=5$**.`
  ],
  traps:[
    R`문제는 $\sqrt[10]5$예요($\sqrt[5]5$가 아님). 예전 앱에 $\sqrt[5]5$로 잘못 입력돼 있었어요.`,
    R`$e^{3\pi i/5}$를 $\zeta^{3/2}$나 $\zeta^3$으로 착각하지 않기. $e^{3\pi i/5}=-\zeta^4$.`,
    R`$\alpha^2$만 구하고 멈추면 안 돼요. $\sqrt5$가 남아 있으니 한 번 더 제곱해야 유리수 계수가 돼요.`
  ]
},

// ═══════════════════════════════════════
'2020b11': {
  kind:'서술형',
  title:R`$x^{24}-1$의 분해체, $|G(K/\mathbb{Q})|$와 $\mathrm{irr}(e^{\pi i/12},\mathbb{Q})$`,
  problem:R`유리수체 $\mathbb{Q}$ 위에서 다항식 $x^{24}-1$의 분해체(splitting field)를 $K$라 하자. 갈루아군(Galois group) $G(K/\mathbb{Q})$의 위수(order)와 복소수 $\zeta=e^{\frac{\pi}{12}i}$의 $\mathbb{Q}$ 위에서의 기약다항식(irreducible polynomial) $\mathrm{irr}(\zeta,\mathbb{Q})$를 각각 풀이 과정과 함께 쓰시오. (단, $i=\sqrt{-1}$) [4점]`,
  idea: R`$\zeta=e^{\pi i/12}=e^{2\pi i/24}$는 **원시 24제곱근**이라 혼자서 모든 근을 만들어요($K=\mathbb{Q}(\zeta)$). 위수 $=\varphi(24)=8$. 기약다항식은 원분다항식 $\Phi_{24}$인데, $\zeta^4=e^{\pi i/3}$이 $y^2-y+1=0$의 근이라는 데서 바로 $x^8-x^4+1$이 나와요.`,
  flow:[
    {k:'calc', t:'ζ = e^(2πi/24) 원시 24제곱근', d:'모든 근 = ζᵏ → K = ℚ(ζ)'},
    {k:'thm',  t:'원분다항식', d:'[K:ℚ] = φ(24) = 8 = |G|'},
    {k:'calc', t:'ζ⁴ = e^(πi/3) 은 y² − y + 1 = 0 의 근', d:'→ ζ⁸ − ζ⁴ + 1 = 0'},
    {k:'thm',  t:'차수 8 = 다항식 차수 8', d:'→ 기약 = 최소다항식'},
    {k:'goal', t:'|G| = 8, irr = x⁸ − x⁴ + 1', d:''}
  ],
  concepts:[C.field, C.splitting, C.cyclo, C.galcyc, C.trigc, C.minpoly, C.galois],
  methods:[
    {name:R`$\zeta^4$의 방정식에서 출발`, steps:[
      {t:R`$K=\mathbb{Q}(\zeta)$`,
       b:R`$x^{24}-1$의 근은 $\zeta^k$ $(k=0,\dots,23)$이고 $\zeta=e^{2\pi i/24}$는 원시 24제곱근이다. 모든 근이 $\zeta$의 거듭제곱이므로 $K=\mathbb{Q}(\zeta)$이다.`},
      {t:'$|G|=8$',
       b:R`$[\mathbb{Q}(\zeta):\mathbb{Q}]=\varphi(24)=24\cdot\left(1-\tfrac12\right)\left(1-\tfrac13\right)=8$이고, $K$는 분해체이므로 $K/\mathbb{Q}$는 갈루아 확대이다. 따라서
$$|G(K/\mathbb{Q})|=[K:\mathbb{Q}]=8$$이다. (각 원소는 24와 서로소인 $k=1,5,7,11,13,17,19,23$에 대한 $\zeta\mapsto\zeta^k$이다.)`},
      {t:R`$\zeta$가 만족하는 8차식`,
       b:R`$\zeta^4=e^{\pi i/3}=\frac12+\frac{\sqrt3}2i$는 $y^2-y+1=0$의 근이므로
$$(\zeta^4)^2-\zeta^4+1=0,\quad\text{즉}\quad \zeta^8-\zeta^4+1=0$$이다.`,
       why:R`$e^{\pi i/3}+e^{-\pi i/3}=2\cos60^\circ=1$, $e^{\pi i/3}\cdot e^{-\pi i/3}=1$이므로 합 1, 곱 1인 이차식 $y^2-y+1$의 근이에요.`},
      {t:'기약인 이유',
       b:R`$\zeta$가 $x^8-x^4+1$의 근이므로 $\mathrm{irr}(\zeta,\mathbb{Q})$는 $x^8-x^4+1$을 나누고, 그 차수는 $[\mathbb{Q}(\zeta):\mathbb{Q}]=8$이다. 두 다항식은 차수가 같고 최고차 계수가 모두 1이므로
$$\mathrm{irr}(\zeta,\mathbb{Q})=x^8-x^4+1$$이다.`}
    ]},
    {name:'원분다항식 공식', steps:[
      {t:R`$\Phi_{24}(x)=\Phi_{12}(x^2)$`,
       b:R`$n$이 짝수이면 $\Phi_{2n}(x)=\Phi_n(x^2)$이고 $\Phi_{12}(x)=x^4-x^2+1$이므로
$$\Phi_{24}(x)=(x^2)^4-(x^2)^2+1=x^8-x^4+1$$이다. $\zeta$는 원시 24제곱근이므로 $\mathrm{irr}(\zeta,\mathbb{Q})=\Phi_{24}(x)=x^8-x^4+1$이다.`},
      {t:R`$\Phi_{12}$는 어떻게?`,
       b:R`$\Phi_{12}$도 같은 공식으로 구한다. $\Phi_6(x)=x^2-x+1$이므로 $\Phi_{12}(x)=\Phi_6(x^2)=(x^2)^2-x^2+1$이다.`,
       why:R`$\Phi_n$ 몇 개($\Phi_3,\Phi_4,\Phi_6,\Phi_8,\Phi_{12}$)는 외워 두면 기입형에서 시간을 크게 줄여요.`}
    ]},
    {name:'중간체로 차수 확인', steps:[
      {t:R`$\zeta$를 근호로`,
       b:R`$\zeta=\cos15^\circ+i\sin15^\circ=\frac{\sqrt6+\sqrt2}4+\frac{\sqrt6-\sqrt2}4i$이다.`},
      {t:R`$K=\mathbb{Q}(\sqrt2,\sqrt3,i)$`,
       b:R`$\zeta^3=e^{\pi i/4}=\frac{1+i}{\sqrt2}$, $\zeta^6=i$, $\zeta^2=e^{\pi i/6}=\frac{\sqrt3+i}2$이므로 $i,\sqrt2,\sqrt3\in K$이다. 역으로 위의 표현에 의하여 $\zeta\in\mathbb{Q}(\sqrt2,\sqrt3,i)$이므로 $K=\mathbb{Q}(\sqrt2,\sqrt3,i)$이다. $\mathbb{Q}\subset\mathbb{Q}(\sqrt2)\subset\mathbb{Q}(\sqrt2,\sqrt3)\subset\mathbb{Q}(\sqrt2,\sqrt3,i)$의 각 단계의 차수가 2이므로 $[K:\mathbb{Q}]=8$이다.`,
       why:R`원분다항식 정리를 안 쓰고 "$\sqrt2,\sqrt3,i$를 하나씩 붙이는 탑"으로 차수 8을 확인하는 방법이에요. 이해용으로 좋아요.`}
    ]}
  ],
  answer:R`$|G(K/\mathbb{Q})|=8$, $\ \mathrm{irr}(\zeta,\mathbb{Q})=x^8-x^4+1$`,
  half:[
    R`**$K=\mathbb{Q}(\zeta)$, $|G|=\varphi(24)=8$**: 소문항 하나.`,
    R`**$\zeta^4$가 $y^2-y+1$의 근 → $x^8-x^4+1$**, 그리고 "차수 8이 같으므로 기약" 한 줄.`
  ],
  traps:[
    R`$|G|=24$로 쓰는 실수. 근의 개수가 아니라 $\varphi(24)=8$이에요.`,
    R`$x^{24}-1$이나 $x^{12}+1$을 기약다항식으로 쓰면 틀려요(인수분해됨).`,
    R`$\zeta=e^{\pi i/12}$를 원시 12제곱근으로 착각하지 않기. $e^{\pi i/12}=e^{2\pi i/24}$.`
  ]
},

// ═══════════════════════════════════════
'2025b8': {
  kind:'서술형',
  title:R`$G(K/\mathbb{Q})\cong\mathbb{Z}_2\times S_3$: $[E:\mathbb{Q}]=6$인 부분체 개수, $G(F/\mathbb{Q})\cong S_3$인 $F$의 존재`,
  problem:R`$K$는 유리수체 $\mathbb{Q}$ 위의 갈루아 확대체(정규 확대체, Galois extension field, normal extension field)이고, 갈루아군(Galois group) $G(K/\mathbb{Q})$는 덧셈 순환군(additive cyclic group) $\mathbb{Z}_2$와 대칭군(symmetric group) $S_3$의 직접곱(직적, direct product) $\mathbb{Z}_2\times S_3$과 동형이다. $\mathbb{Q}$ 위의 차수(degree) $[E:\mathbb{Q}]=6$인 $K$의 부분체 $E$의 개수를 풀이 과정과 함께 쓰시오.
또한 $K$의 부분체 $F$에 대하여, $F$가 $\mathbb{Q}$ 위의 갈루아 확대체이고 갈루아군 $G(F/\mathbb{Q})$가 $S_3$과 동형이 되도록 하는 체 $F$가 존재함을 보이시오. [4점]`,
  idea: R`체 문제를 **군 문제로 번역**하면 끝나요. (1) 차수 6인 체 ↔ 위수 $12/6=2$인 부분군 ↔ 위수 2인 원소 → 개수 세기(7개). (2) "갈루아이고 갈루아군이 $S_3$" ↔ "정규부분군 $N$이고 $G/N\cong S_3$" → $N=\mathbb{Z}_2\times\{e\}$를 쓰면 돼요.`,
  flow:[
    {k:'thm',  t:'갈루아 기본정리', d:'[E:ℚ] = 6 ⟺ |G(K/E)| = 12/6 = 2'},
    {k:'calc', t:'위수 2인 원소 세기', d:'ord(a,b) = lcm → (1,e) 1개 + (0,호환) 3개 + (1,호환) 3개 = 7'},
    {k:'thm',  t:'위수 2 부분군 = 위수 2 원소 하나씩', d:'→ E는 7개'},
    {k:'thm',  t:'정규부분군 ↔ 갈루아 중간체', d:'N = ℤ₂×{e} 정규, G/N ≅ S₃'},
    {k:'goal', t:'7개, F = K^N 존재', d:''}
  ],
  concepts:[C.galois, C.ftgt, C.fixed, C.s3, C.dirprod, C.normal, C.galnormal],
  methods:[
    {name:'군으로 번역해서 세기', steps:[
      {t:R`$[E:\mathbb{Q}]=6$ ⟺ 위수 2인 부분군`,
       b:R`$|G|=|\mathbb{Z}_2|\cdot|S_3|=12$이다. 갈루아 기본정리에 의하여 $[E:\mathbb{Q}]=6$이면 $|G(K/E)|=[K:E]=\dfrac{12}{6}=2$이다. 따라서 구하는 체의 개수는 $G$의 위수 2인 부분군의 개수와 같다.`},
      {t:'위수 2인 원소 세기',
       b:R`$(a,b)\in\mathbb{Z}_2\times S_3$의 위수는 $\mathrm{lcm}(\mathrm{ord}\,a,\mathrm{ord}\,b)$이다. $b$의 위수가 3이면 $(a,b)$의 위수는 3 또는 6이므로, 위수가 2인 경우는 다음과 같다.
$a=1$, $b=e$인 경우 1개, $a=0$이고 $b$가 호환인 경우 3개, $a=1$이고 $b$가 호환인 경우 3개.
따라서 위수 2인 원소는 모두 **7개**이다.`,
       why:R`$S_3$의 원소: 항등 1개(위수 1), 호환 $(12),(13),(23)$ 3개(위수 2), 순환 $(123),(132)$ 2개(위수 3).`},
      {t:'부분군 개수 = 원소 개수',
       b:R`위수 2인 부분군은 위수 2인 원소 $g$에 대한 $\{e,g\}$ 꼴이고, 서로 다른 $g$는 서로 다른 부분군을 만든다. 따라서 위수 2인 부분군은 7개이고, 구하는 부분체 $E$는 **7개**이다.`},
      {t:R`$G(F/\mathbb{Q})\cong S_3$인 $F$ 만들기`,
       b:R`$N=\mathbb{Z}_2\times\{e\}$는 직적의 한 성분이므로 정규부분군이고
$$G/N=(\mathbb{Z}_2\times S_3)/(\mathbb{Z}_2\times\{e\})\cong S_3$$이다. $F=K^N$이라 하면 $N$이 정규부분군이므로 $F/\mathbb{Q}$는 갈루아 확대이고, 갈루아 기본정리에 의하여
$$G(F/\mathbb{Q})\cong G/G(K/F)=G/N\cong S_3\qquad\blacksquare$$`,
       why:R`$N$이 정규인 이유: $(x,y)(a,e)(x,y)^{-1}=(x+a-x,\ yey^{-1})=(a,e)\in N$. $\mathbb{Z}_2$가 아벨이라 첫 성분도 그대로예요. 참고로 $[F:\mathbb{Q}]=12/2=6$이므로 이 $F$도 7개 중 하나예요.`}
    ]}
  ],
  answer:R`$[E:\mathbb{Q}]=6$인 $E$는 $7$개. $N=\mathbb{Z}_2\times\{e\}$의 고정체 $F=K^N$이 $G(F/\mathbb{Q})\cong S_3$인 갈루아 확대체.`,
  half:[
    R`**차수 6 ⟺ 위수 2 부분군**(기본정리) + **위수 2 원소 7개** 표.`,
    R`**$N=\mathbb{Z}_2\times\{e\}$ 정규, $G/N\cong S_3$, $F=K^N$** 세 줄.`
  ],
  traps:[
    R`호환 3개만 세서 3개라고 하면 틀려요. $(1,e)$와 $(1,\text{호환})$도 위수 2예요.`,
    R`$F$의 존재에서 "정규부분군이라서 $F$가 갈루아"라는 근거를 빠뜨리지 않기.`,
    R`$\{0\}\times S_3$을 $N$으로 쓰면 $G/N\cong\mathbb{Z}_2$가 돼요. 반대예요.`
  ]
},

// ═══════════════════════════════════════
'2022a12': {
  kind:'서술형',
  title:R`$K=\mathbb{Q}(\sqrt[3]2,e^{2\pi i/75})$의 갈루아군 위수, $H_1H_2=G$인 정규부분군의 존재`,
  problem:R`$K=\mathbb{Q}\left(\sqrt[3]{2},e^{\frac{2\pi}{75}i}\right)$는 유리수체 $\mathbb{Q}$ 위에서 다항식 $(x^3-2)(x^{25}-1)$의 분해체(splitting field)이다. 갈루아군(Galois group) $G(K/\mathbb{Q})$의 위수(order)를 쓰시오. 또한, 다음 <조건>을 모두 만족하는 $G(K/\mathbb{Q})$의 부분군(subgroup) $H_1$과 $H_2$가 존재함을 보이시오. (단, $i=\sqrt{-1}$이다.) [4점]
<조건>
(가) $H_1$과 $H_2$는 $G(K/\mathbb{Q})$의 정규 부분군(normal subgroup)이다.
(나) $H_1$의 위수는 $20$이고 $H_2$의 위수는 $6$이다.
(다) $G(K/\mathbb{Q})=H_1H_2$이다.`,
  idea: R`$K$를 **두 갈루아 체의 합**으로 보면 돼요: $F=\mathbb{Q}(\sqrt[3]2,\omega)$ (차수 6, $x^3-2$의 분해체)와 $L=\mathbb{Q}(\zeta_{25})$ (차수 20). 갈루아인 체의 짝 부분군은 정규이므로 $H_1=G(K/F)$ (위수 20), $H_2=G(K/L)$ (위수 6). 둘이 겹치는 건 항등원뿐이라 곱집합 크기가 $20\times6=120=|G|$.`,
  diagram:`<svg viewBox="0 0 320 210" width="320" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans KR, sans-serif" font-size="12">
<g stroke="#a89e94" stroke-width="1.5"><line x1="160" y1="40" x2="70" y2="105"/><line x1="160" y1="40" x2="250" y2="105"/><line x1="70" y1="125" x2="160" y2="180"/><line x1="250" y1="125" x2="160" y2="180"/></g>
<g font-size="11" fill="#b5730c"><text x="92" y="68">20</text><text x="212" y="68">6</text><text x="102" y="160">6</text><text x="208" y="160">20</text></g>
<g text-anchor="middle"><rect x="70" y="20" width="180" height="26" rx="7" fill="#fef8ec" stroke="#b5730c"/><text x="160" y="38" font-weight="700">K = ℚ(∛2, ζ₇₅)  [120]</text>
<rect x="8" y="103" width="130" height="24" rx="7" fill="#eef3fd" stroke="#1a4a9f"/><text x="73" y="120">F = ℚ(∛2, ω)  ↔ H₁</text>
<rect x="185" y="103" width="130" height="24" rx="7" fill="#edf7f1" stroke="#1a6b40"/><text x="250" y="120">L = ℚ(ζ₂₅)  ↔ H₂</text>
<rect x="130" y="172" width="60" height="24" rx="7" fill="#f5f0e8" stroke="#a89e94"/><text x="160" y="189">ℚ</text></g>
<text x="160" y="207" text-anchor="middle" font-size="10.5" fill="#7a6e63">F, L 모두 갈루아 → H₁ = G(K/F), H₂ = G(K/L) 정규</text></svg>`,
  flow:[
    {k:'calc', t:'K = ℚ(∛2, ζ₇₅) = ℚ(∛2, ω, ζ₂₅)', d:'ζ₇₅ ↔ (ζ₃, ζ₂₅), 3과 25는 서로소'},
    {k:'thm',  t:'원분체 + 비아벨 확대', d:'[ℚ(ζ₇₅):ℚ] = φ(75) = 40, ∛2를 붙이면 ×3 → |G| = 120'},
    {k:'thm',  t:'갈루아 중간체 ↔ 정규부분군', d:'F = ℚ(∛2,ω) (6), L = ℚ(ζ₂₅) (20) 모두 갈루아'},
    {k:'calc', t:'H₁ = G(K/F) (위수 20), H₂ = G(K/L) (위수 6)', d:''},
    {k:'thm',  t:'H₁ ∩ H₂ = G(K/FL) = {e}', d:'|H₁H₂| = 20·6/1 = 120 → H₁H₂ = G'},
    {k:'goal', t:'|G| = 120, H₁·H₂ 존재', d:''}
  ],
  concepts:[C.field, C.degree, C.splitting, C.cyclo, C.roots1, C.tower, C.galois, C.ftgt, C.galnormal, C.hk],
  methods:[
    {name:'두 갈루아 체로 나누기', steps:[
      {t:'$K$의 다른 모습',
       b:R`$\zeta_{75}=e^{2\pi i/75}$라 하면 $\zeta_{75}^{25}=\omega$ ($=\zeta_3$)이고 $\zeta_{75}^{3}=\zeta_{25}$이다. 역으로 $25\cdot1+3\cdot(-8)=1$이므로
$$\zeta_{75}=\zeta_{75}^{25-24}=\omega\cdot\zeta_{25}^{-8}$$이다. 따라서
$$K=\mathbb{Q}(\sqrt[3]2,\zeta_{75})=\mathbb{Q}(\sqrt[3]2,\omega,\zeta_{25})$$이다.`,
       why:R`$\mathbb{Q}(\zeta_{75})=\mathbb{Q}(\zeta_3,\zeta_{25})$는 "서로소인 두 원분체의 합"이라는 표준 사실이에요. 문제에서도 분해체가 $(x^3-2)(x^{25}-1)$이라고 알려 줘요.`},
      {t:'$|G|=120$',
       b:R`$[\mathbb{Q}(\zeta_{75}):\mathbb{Q}]=\varphi(75)=75\cdot\frac23\cdot\frac45=40$이다. 다음으로 $x^3-2$가 $\mathbb{Q}(\zeta_{75})$ 위에서도 기약임을 보인다. $[\mathbb{Q}(\zeta_{75})(\sqrt[3]2):\mathbb{Q}(\zeta_{75})]$는 3의 약수이므로 1 또는 3이다. 1이라면 $\mathbb{Q}(\sqrt[3]2)\subseteq\mathbb{Q}(\zeta_{75})$인데, 원분체의 갈루아군은 아벨군이므로 그 중간체는 모두 $\mathbb{Q}$ 위 갈루아 확대이다. 그러나 $\mathbb{Q}(\sqrt[3]2)/\mathbb{Q}$는 갈루아 확대가 아니므로 모순이다. 따라서 그 차수는 3이고
$$|G|=[K:\mathbb{Q}]=3\cdot40=120$$이다.`},
      {t:'정규부분군 $H_1,H_2$ 정하기',
       b:R`$F=\mathbb{Q}(\sqrt[3]2,\omega)$는 $x^3-2$의 분해체이므로 $\mathbb{Q}$ 위 갈루아 확대이고 $[F:\mathbb{Q}]=6$이다. $L=\mathbb{Q}(\zeta_{25})$는 $x^{25}-1$의 분해체이므로 갈루아 확대이고 $[L:\mathbb{Q}]=\varphi(25)=20$이다. 이제
$$H_1=G(K/F):\ |H_1|=\frac{120}6=20,\qquad H_2=G(K/L):\ |H_2|=\frac{120}{20}=6$$이라 하자. $F$, $L$이 갈루아 확대이므로 갈루아 기본정리에 의하여 $H_1$, $H_2$는 정규부분군이고, 따라서 (가)와 (나)를 만족한다.`},
      {t:'$H_1H_2=G$',
       b:R`$H_1\cap H_2$의 원소는 $F$와 $L$을 모두 고정하므로 합성체 $FL=\mathbb{Q}(\sqrt[3]2,\omega,\zeta_{25})=K$를 고정한다. 따라서 $H_1\cap H_2=\{e\}$이고
$$|H_1H_2|=\frac{|H_1||H_2|}{|H_1\cap H_2|}=\frac{20\cdot6}{1}=120=|G|$$이다. $H_1H_2\subseteq G$이고 원소의 개수가 같으므로 $G=H_1H_2$이다. $\blacksquare$`}
    ]}
  ],
  answer:R`$|G(K/\mathbb{Q})|=120$, $H_1=G(K/\mathbb{Q}(\sqrt[3]2,\omega))$, $H_2=G(K/\mathbb{Q}(\zeta_{25}))$`,
  half:[
    R`**$|G|=120$**: $\varphi(75)=40$, $\sqrt[3]2$로 ×3.`,
    R`**$H_1,H_2$를 갈루아 중간체 $F$, $L$의 짝으로 정의** → 정규, 위수 20·6.`,
    R`**$H_1\cap H_2=\{e\}$ → $|H_1H_2|=120$**.`
  ],
  traps:[
    R`$|G|=\varphi(75)=40$으로 끝내면 틀려요. $\sqrt[3]2$ 때문에 3배.`,
    R`$H_2$의 짝 체를 $\mathbb{Q}(\sqrt[3]2)$로 잡으면 정규가 아니에요(갈루아가 아님).`,
    R`(다)는 $|H_1||H_2|=120$만으로는 부족하고 $H_1\cap H_2=\{e\}$를 꼭 보여야 해요.`
  ]
},

// ═══════════════════════════════════════
'2018b6': {
  kind:'서술형',
  title:R`갈루아군이 아벨군이면 $|G|=\deg f$, $\deg f=2018$일 때 부분체 개수`,
  problem:R`유리수체 $\mathbb{Q}$ 위의 기약다항식(irreducible polynomial) $f(x)$의 $\mathbb{Q}$ 위의 분해체(splitting field) $K$에 대하여 갈루아 군(Galois group) $G(K/\mathbb{Q})$가 아벨군(abelian group)이다.
이때 $G(K/\mathbb{Q})$의 위수(order)가 $f(x)$의 차수 $\deg(f(x))$와 같음을 보이시오. 또 $\deg(f(x))=2018$일 때 $K$의 모든 부분체(subfield)의 개수를 풀이 과정과 함께 쓰시오. (참고: $2018=2\times1009$이고 $1009$는 소수이다.) [5점]`,
  idea: R`아벨군은 **모든 부분군이 정규** → 모든 중간체가 갈루아 → 근 하나 $\alpha$로 만든 $\mathbb{Q}(\alpha)$도 갈루아라서 **나머지 근이 전부 들어와** $K=\mathbb{Q}(\alpha)$. 그래서 $|G|=[\mathbb{Q}(\alpha):\mathbb{Q}]=\deg f$. 위수 $2018=2\cdot1009$인 아벨군은 순환군이라 부분군(=부분체)은 약수 개수 $4$개.`,
  flow:[
    {k:'thm',  t:'아벨군 → 모든 부분군이 정규', d:'H = G(K/ℚ(α))도 정규'},
    {k:'thm',  t:'정규 ↔ 갈루아 중간체', d:'ℚ(α)/ℚ 갈루아 → f의 모든 근 ∈ ℚ(α)'},
    {k:'calc', t:'K = ℚ(α)', d:'|G| = [ℚ(α):ℚ] = deg f'},
    {k:'thm',  t:'제곱인수 없는 위수의 아벨군 = 순환군', d:'G ≅ ℤ₂₀₁₈'},
    {k:'goal', t:'부분체 = d(2018) = 4개', d:''}
  ],
  concepts:[C.galois, C.ftgt, C.normal, C.galnormal, C.minpoly, C.splitting, C.sqfree, C.cyclicsub],
  methods:[
    {name:R`정규성으로 $K=\mathbb{Q}(\alpha)$`, steps:[
      {t:'근 하나로 만든 체',
       b:R`$f$의 한 근 $\alpha$를 택하면 $\mathbb{Q}\subseteq\mathbb{Q}(\alpha)\subseteq K$이다. $f$가 기약이므로 $f$의 최고차 계수로 나눈 다항식이 $\alpha$의 최소다항식이고, 따라서 $[\mathbb{Q}(\alpha):\mathbb{Q}]=\deg f$이다.`},
      {t:R`$\mathbb{Q}(\alpha)$는 갈루아`,
       b:R`$G=G(K/\mathbb{Q})$가 아벨군이므로 모든 부분군은 정규부분군이다. 특히 $H=G(K/\mathbb{Q}(\alpha))$는 정규부분군이므로, 갈루아 기본정리에 의하여 $\mathbb{Q}(\alpha)/\mathbb{Q}$는 갈루아(정규) 확대이다.`,
       why:R`아벨군에서는 $gHg^{-1}=\{ghg^{-1}\}=\{h\}=H$라서 모든 부분군이 자동으로 정규예요.`},
      {t:R`$K=\mathbb{Q}(\alpha)$`,
       b:R`정규 확대는 기약다항식의 근을 하나 포함하면 그 다항식의 모든 근을 포함한다. $\alpha\in\mathbb{Q}(\alpha)$이므로 $f$의 모든 근이 $\mathbb{Q}(\alpha)$에 속하고, 따라서 $K\subseteq\mathbb{Q}(\alpha)$이다. 그러므로 $K=\mathbb{Q}(\alpha)$이고
$$|G(K/\mathbb{Q})|=[K:\mathbb{Q}]=[\mathbb{Q}(\alpha):\mathbb{Q}]=\deg f\qquad\blacksquare$$`},
      {t:R`$\deg f=2018$일 때 $G$의 구조`,
       b:R`$\deg f=2018$이면 $|G|=2018=2\cdot1009$이고 $G$는 아벨군이다. 유한 아벨군의 기본정리에 의하여 $G\cong\mathbb{Z}_2\times\mathbb{Z}_{1009}$이고, $\gcd(2,1009)=1$이므로 $G\cong\mathbb{Z}_{2018}$은 순환군이다.`},
      {t:'부분체 개수',
       b:R`갈루아 기본정리에 의하여 $K$의 부분체는 $G$의 부분군과 일대일로 대응한다. 순환군 $\mathbb{Z}_{2018}$은 위수의 약수마다 부분군을 하나씩 가지므로 부분군의 개수는
$$d(2018)=(1+1)(1+1)=4$$이다(위수 $1,2,1009,2018$). 따라서 $K$의 부분체는 $\mathbb{Q}$와 $K$를 포함하여 **4개**이다.`}
    ]},
    {name:'세기로 보기 (부분체 개수만)', steps:[
      {t:'코시 정리로',
       b:R`$|G|=2018=2\cdot1009$이므로 코시 정리에 의하여 $G$에는 위수 2인 원소 $a$와 위수 1009인 원소 $b$가 있다. $G$가 아벨군이므로 $ab$의 위수는 $\mathrm{lcm}(2,1009)=2018$이고, 따라서 $G$는 순환군이다. 이후의 부분군 세기는 앞의 풀이와 같다.`,
       why:R`"제곱인수 없는 위수의 아벨군은 순환군"을 증명 없이 쓰기 불안하면 이 두 줄로 보이면 돼요.`}
    ]}
  ],
  answer:R`$|G(K/\mathbb{Q})|=\deg f$ (증명), $\deg f=2018$이면 부분체 $4$개`,
  half:[
    R`**아벨 → 정규 → $\mathbb{Q}(\alpha)$ 갈루아 → $K=\mathbb{Q}(\alpha)$** 흐름을 문장으로.`,
    R`**$G\cong\mathbb{Z}_{2018}$, 부분군 $d(2018)=4$** → 부분체 4개.`
  ],
  traps:[
    R`부분체 개수에서 $\mathbb{Q}$와 $K$를 빼고 2개라고 쓰지 않기. "모든 부분체"예요.`,
    R`"분해체니까 $|G|=[K:\mathbb{Q}]$"까지만 쓰고 $[K:\mathbb{Q}]=\deg f$의 이유(정규성)를 빼면 핵심이 빠져요.`,
    R`$G$가 순환군인 근거(2018이 제곱인수 없음)를 한 줄 꼭 쓰기.`
  ]
},

// ═══════════════════════════════════════
'2026b9': {
  kind:'서술형',
  title:R`$\mathbb{Z}_7[x]$에서 $x^4+3x^2-1$ 기약 증명, $\langle\sigma^2\rangle$의 고정체 $E$의 위수`,
  problem:R`다항식환 $\mathbb{Z}_7[x]$에서 다항식 $f(x)=x^4+3x^2-1$이 기약(irreducible)임을 보이시오. 또한 $\alpha$를 $f(x)$의 해라 하고, 갈루아 군(Galois group) $G(\mathbb{Z}_7(\alpha)/\mathbb{Z}_7)$의 원소 $\sigma$의 위수(order)가 $4$라 하자. $G(\mathbb{Z}_7(\alpha)/\mathbb{Z}_7)$의 부분군 $\langle\sigma^2\rangle$의 고정체(fixed field) $E$의 위수(order)를 풀이 과정과 함께 쓰시오. (단, $\mathbb{Z}_7(\alpha)$는 유한체 $\mathbb{Z}_7$ 위의 단순 확대체(simple extension field)이다.) [4점]`,
  idea: R`(1) 4차식은 (1차×3차) 또는 (2차×2차)로만 쪼개져요. **근이 없음**(0~6 대입)과 **2차×2차가 안 됨**(계수 맞추기)을 보이면 기약. (2) $\mathbb{Z}_7(\alpha)$는 원소 $7^4$개, 갈루아군은 위수 4 순환군. $\langle\sigma^2\rangle$은 위수 2 → 고정체는 차수 $4/2=2$ → 원소 $7^2=49$개.`,
  flow:[
    {k:'calc', t:'0~6 대입 → 근 없음', d:'1차 인수 없음'},
    {k:'calc', t:'(x²+ax+b)(x²−ax+d) 비교', d:'a=0이면 t²−3t−1 판별식 6, b=d이면 b²=6 → 6은 mod 7 제곱수 아님'},
    {k:'thm',  t:'→ 기약, [ℤ₇(α):ℤ₇] = 4', d:'|G| = 4, σ가 생성원'},
    {k:'thm',  t:'갈루아 대응', d:'|⟨σ²⟩| = 2 → [ℤ₇(α):E] = 2 → [E:ℤ₇] = 2'},
    {k:'goal', t:'|E| = 7² = 49', d:''}
  ],
  concepts:[C.field, C.finite, C.irrfin, C.frob, C.galois, C.ftgt, C.fixed, C.cyclicsub, C.tower],
  methods:[
    {name:'근 없음 + 2차 인수 없음', steps:[
      {t:'1차 인수가 없다',
       b:R`$\mathbb{Z}_7$의 각 원소를 대입하여 법 7로 계산하면
$$\begin{array}{c|ccccccc}x&0&1&2&3&4&5&6\\ \hline f(x)&6&3&6&2&2&6&3\end{array}$$이다. $f$는 $\mathbb{Z}_7$에서 근을 갖지 않으므로 일차 인수를 갖지 않는다.`,
       why:R`$f$는 짝함수($x^2$만 있음)라서 $f(-x)=f(x)$: $f(1)=f(6)$, $f(2)=f(5)$, $f(3)=f(4)$. 계산을 절반으로 줄일 수 있어요.`},
      {t:'2차×2차로도 안 쪼개진다',
       b:R`$f=(x^2+ax+b)(x^2+cx+d)$라 가정하고 계수를 비교하면 $x^3$의 계수에서 $a+c=0$, 즉 $c=-a$이고, $x$의 계수에서 $ad+bc=a(d-b)=0$, $x^2$의 계수에서 $b+d-a^2=3$, 상수항에서 $bd=-1$이다.
$a=0$이면 $b+d=3$, $bd=-1$이므로 $b,d$는 $t^2-3t-1=0$의 해이다. 그런데 판별식 $9+4=13\equiv6$이고 법 7의 제곱수는 $\{0,1,2,4\}$이므로 해가 없다.
$a\ne0$이면 $d=b$이므로 $b^2=-1\equiv6$이 되어야 하는데, 6은 법 7의 제곱수가 아니므로 역시 불가능하다.
따라서 $f$는 이차식의 곱으로도 인수분해되지 않으므로 $\mathbb{Z}_7$ 위에서 기약이다.`,
       why:R`$x$의 계수 조건 $a(d-b)=0$에서 "$a=0$ 또는 $b=d$"로 경우가 딱 둘로 나뉘는 게 핵심이에요. $\mathbb{Z}_7$의 제곱: $1^2,2^2,3^2\equiv1,4,2$.`},
      {t:'갈루아군',
       b:R`$f$가 기약이므로 $[\mathbb{Z}_7(\alpha):\mathbb{Z}_7]=4$이고 $|\mathbb{Z}_7(\alpha)|=7^4$이다. 유한체의 확대는 갈루아 확대이고 그 갈루아군은 프로베니우스 사상으로 생성되는 순환군 $\mathbb{Z}_4$이다. 따라서 위수 4인 $\sigma$는 $G$의 생성원이다.`},
      {t:'고정체 $E$',
       b:R`$|\langle\sigma^2\rangle|=2$이므로 갈루아 기본정리에 의하여 $[\mathbb{Z}_7(\alpha):E]=2$이다. 따라서
$$[E:\mathbb{Z}_7]=\frac42=2,\qquad |E|=7^2=49$$이다.`,
       why:R`체의 "위수"는 원소의 개수예요. $\mathbb{Z}_7$ 위 차수 2이면 원소는 $a+b\beta$ ($a,b\in\mathbb{Z}_7$) 꼴이라 $7\times7=49$개.`}
    ]},
    {name:'$y=x^2$로 바꿔 보기 (보조 확인)', steps:[
      {t:'$g(y)=y^2+3y-1$',
       b:R`$g(y)=y^2+3y-1$이라 하면 $f(x)=g(x^2)$이다. $g$의 판별식 $13\equiv6$은 법 7의 제곱수가 아니므로 $g$는 $\mathbb{Z}_7$ 위에서 기약이고, $\alpha^2$은 $\mathbb{Z}_7$ 위 차수 2인 원소이다. 이것만으로 $f$가 기약이라고 할 수는 없지만($g$가 기약이어도 $g(x^2)$는 인수분해될 수 있다), 차수 2인 고정체가 $E=\mathbb{Z}_7(\alpha^2)$임을 알 수 있다.`,
       why:R`$\sigma^2=\varphi^2$는 $\alpha\mapsto\alpha^{49}$이고, 차수 2인 원소 $\alpha^2\in\mathbb{F}_{49}$는 그대로 둬요. 그래서 $E=\mathbb{Z}_7(\alpha^2)$.`}
    ]}
  ],
  answer:R`$f$는 기약 (근 없음 + 2차 인수 없음), $|E|=49$`,
  half:[
    R`**근 없음 표**(7개 값)와 **2차×2차 두 경우가 모두 불가능**: 기약 증명의 핵심.`,
    R`**$|\langle\sigma^2\rangle|=2$ → $[E:\mathbb{Z}_7]=2$ → $|E|=49$**.`
  ],
  traps:[
    R`근이 없다는 것만으로 기약이라고 쓰면 감점이에요. 4차식은 2차×2차로 쪼개질 수 있어요.`,
    R`$|E|$를 차수 2로 답하지 않기. 체의 위수 = 원소 개수 = 49.`,
    R`$[E:\mathbb{Z}_7]$를 $|\langle\sigma^2\rangle|=2$와 혼동하지 않기(여기선 우연히 같지만 원리는 $4/2$).`
  ]
},

// ═══════════════════════════════════════
'2019b6': {
  kind:'서술형',
  title:R`$K=\mathbb{Q}(a+bi)$ 아벨 확대: $|G|$가 짝수, 약수 차수의 실근 기약다항식 존재`,
  problem:R`유리수체 $\mathbb{Q}$ 위에서 대수적인 두 실수 $a$, $b$에 대하여 단순 확대체(simple extension) $K=\mathbb{Q}(a+bi)$가 $\mathbb{Q}$ 위의 갈루아 확대체(정규 확대체, Galois extension field, normal extension field)이고 갈루아군(Galois group) $G(K/\mathbb{Q})$가 아벨군(abelian group)이라 하자.
$a^2+b^2\in\mathbb{Q}$이고 $b\ne0$일 때, $G(K/\mathbb{Q})$의 위수(order)는 짝수임을 보이시오. 또한 $G(K/\mathbb{Q})$의 위수를 $2m$이라 할 때, 자연수 $m$의 각각의 양의 약수 $d$에 대하여 $\mathbb{Q}[x]$에 속하고 모든 근이 실수이며 차수가 $d$인, $\mathbb{Q}$ 위의 기약다항식(irreducible polynomial)이 존재함을 보이시오. (단, $i=\sqrt{-1}$이고 $\mathbb{Q}[x]$는 $\mathbb{Q}$ 위의 다항식환(polynomial ring)이다.) [5점]`,
  idea: R`$a^2+b^2\in\mathbb{Q}$는 **켤레가 $K$ 안에 있다**는 힌트예요: $\overline{a+bi}=a-bi=\dfrac{a^2+b^2}{a+bi}\in K$. 그래서 복소켤레 $\tau$가 $K$의 섞기가 되고, $b\ne0$이라 항등이 아닌 위수 2 원소 → $|G|$ 짝수. 그다음은 $\tau$를 포함하는 부분군 $H$를 골라 고정체를 **실수 체**로 만들면, 아벨이라 갈루아이기도 해서 켤레(근)가 전부 실수예요.`,
  flow:[
    {k:'calc', t:'a − bi = (a²+b²)/(a+bi) ∈ K', d:'켤레 τ가 K를 K로 보냄'},
    {k:'thm',  t:'τ ∈ G, τ ≠ id, τ² = id', d:'라그랑주 → 2 | |G|'},
    {k:'thm',  t:'아벨군: 약수마다 부분군', d:'G/⟨τ⟩ (위수 m)에 위수 m/d 부분군 → H ⊇ ⟨τ⟩, |H| = 2m/d'},
    {k:'thm',  t:'E = K^H', d:'[E:ℚ] = d, E ⊆ K^⟨τ⟩ ⊆ ℝ, H 정규 → E 갈루아'},
    {k:'thm',  t:'원시원소 E = ℚ(β)', d:'irr(β,ℚ): 차수 d, 근 = σ(β) ∈ E ⊆ ℝ'},
    {k:'goal', t:'|G| 짝수, 실근 기약다항식 존재', d:''}
  ],
  concepts:[C.galois, C.conj, C.ftgt, C.fixed, C.normal, C.galnormal, C.ablag, C.primel, C.normalroots, C.minpoly],
  methods:[
    {name:R`켤레 $\tau$와 고정체`, steps:[
      {t:'켤레가 $K$ 안에 있다',
       b:R`$b\ne0$이므로 $a+bi\ne0$이고, $(a+bi)(a-bi)=a^2+b^2\in\mathbb{Q}$이므로
$$a-bi=\frac{a^2+b^2}{a+bi}\in K$$이다. 따라서 복소켤레 $\tau(z)=\bar z$는 $K$의 생성원 $a+bi$를 $K$의 원소 $a-bi$로 보내고, $\tau(K)=\mathbb{Q}(a-bi)\subseteq K$이다.`,
       why:R`이 한 줄이 $a^2+b^2\in\mathbb{Q}$라는 조건을 쓰는 곳이에요. ($K$가 갈루아라는 사실만으로도 $\tau(K)=K$를 보일 수 있지만, 문제가 준 조건으로 보이는 게 가장 깔끔해요.)`},
      {t:'$|G|$는 짝수',
       b:R`$\tau|_K$는 덧셈과 곱셈을 보존하고 $\mathbb{Q}$의 원소를 고정하므로 $\tau|_K\in G(K/\mathbb{Q})$이다. $b\ne0$이므로 $\tau(a+bi)=a-bi\ne a+bi$이고 $\tau\ne\mathrm{id}$이며, $\tau^2=\mathrm{id}$이므로 $\tau$의 위수는 2이다. 라그랑주 정리에 의하여 $2\mid|G|$이다. $\blacksquare$`},
      {t:R`$\tau$를 포함하는 부분군 $H$`,
       b:R`$|G|=2m$이고 $d\mid m$이라 하자. $G$가 아벨군이므로 $G/\langle\tau\rangle$도 위수 $m$인 아벨군이고, 유한 아벨군은 위수의 약수마다 부분군을 가지므로 위수 $\frac md$인 부분군 $\bar H$가 존재한다. 대응정리에 의하여 $\bar H=H/\langle\tau\rangle$인 부분군 $H$가 있고
$$\langle\tau\rangle\subseteq H,\qquad |H|=2\cdot\frac md=\frac{2m}d$$이다.`,
       why:R`$\tau$를 꼭 포함시켜야 고정체가 실수 체가 돼요. 잉여군으로 넘어갔다 돌아오는 건 "$\tau$를 포함하면서 크기가 정해진 부분군"을 만드는 표준 방법이에요.`},
      {t:'$E=K^H$는 실수로 된 갈루아 체',
       b:R`$E=K^H$라 하자. 갈루아 기본정리에 의하여 $[E:\mathbb{Q}]=\dfrac{|G|}{|H|}=\dfrac{2m}{2m/d}=d$이다. $\tau\in H$이므로 $E$의 원소 $x$는 $\bar x=x$를 만족하고, 따라서 $E\subseteq\mathbb{R}$이다. 또 $G$가 아벨군이므로 $H$는 정규부분군이고, $E/\mathbb{Q}$는 갈루아 확대이다.`},
      {t:'원하는 기약다항식',
       b:R`원시원소 정리에 의하여 $E=\mathbb{Q}(\beta)$인 $\beta$가 있다. $p(x)=\mathrm{irr}(\beta,\mathbb{Q})$라 하면 $p$는 기약이고 $\deg p=[E:\mathbb{Q}]=d$이다. $E/\mathbb{Q}$가 갈루아 확대이므로 $p$의 모든 근이 $E$에 속하고, $E\subseteq\mathbb{R}$이므로 $p$의 근은 모두 실수이다. $\blacksquare$`}
    ]}
  ],
  answer:R`$\tau=\overline{\,\cdot\,}|_K$가 위수 2인 원소 → $|G|$ 짝수. $\tau\in H$, $|H|=\frac{2m}d$인 $H$의 고정체 $E=\mathbb{Q}(\beta)$에 대해 $\mathrm{irr}(\beta,\mathbb{Q})$가 차수 $d$, 모든 근 실수.`,
  half:[
    R`**$a-bi=\frac{a^2+b^2}{a+bi}\in K$ → $\tau\in G$, 위수 2 → 짝수**: 첫 소문항 완성.`,
    R`**$\tau\in H$, $|H|=2m/d$** 부분군을 잡는 아이디어와 **$E=K^H\subseteq\mathbb{R}$, 차수 $d$**.`,
    R`**$H$ 정규 → $E$ 갈루아 → 켤레 모두 $E$ 안(실수)**.`
  ],
  traps:[
    R`$\tau\ne\mathrm{id}$의 근거($b\ne0$)를 빠뜨리지 않기.`,
    R`$H$가 $\tau$를 포함하지 않으면 고정체가 실수 체라는 보장이 없어요.`,
    R`"차수 $d$인 실수 원소"만 보이고 **모든 근이 실수**(갈루아성)를 빼면 절반만 맞아요.`
  ]
},

// ═══════════════════════════════════════
'2016a14': {
  kind:'서술형',
  title:R`$F=\mathbb{Q}(a_1,\dots,a_r)$ 증명, $\alpha=\sqrt2+i$의 $\mathrm{irr}(\alpha,\mathbb{Q}(\sqrt2))$`,
  problem:R`유리수 체 $\mathbb{Q}$ 위에서 대수적인 원소 $\alpha$와 단순확대체(simple extension field) $K=\mathbb{Q}(\alpha)$가 있다. $F$가 $K$의 부분체이고
$$\mathrm{irr}(\alpha,F)=x^r+a_1x^{r-1}+a_2x^{r-2}+\cdots+a_r\quad(a_1,a_2,\dots,a_r\in F)$$일 때, $F=\mathbb{Q}(a_1,a_2,\dots,a_r)$임을 보이시오.
또한 $\alpha=\sqrt2+i$이고 $F=\mathbb{Q}(\sqrt2)$일 때, $\mathrm{irr}(\alpha,F)$를 구하시오. (단, $i=\sqrt{-1}$이고, $\mathrm{irr}(\alpha,F)$는 $F$ 위에서 $\alpha$의 기약다항식(최소다항식, irreducible polynomial, minimal polynomial)이다.) [4점]`,
  idea: R`계수만 붙인 작은 체 $F_0=\mathbb{Q}(a_1,\dots,a_r)$는 $F$ 안에 있어요. 그런데 같은 다항식이 $F_0$ 위에서도 기약이라 $[K:F_0]=r=[K:F]$. 차수가 같으니 $F_0=F$. 두 번째는 $\alpha-\sqrt2=i$를 제곱해서 $x^2-2\sqrt2x+3$.`,
  flow:[
    {k:'calc', t:'F₀ = ℚ(a₁,…,aᵣ) ⊆ F', d:'계수가 F의 원소'},
    {k:'thm',  t:'F 위 기약 → F₀ 위에서도 기약', d:'작은 체에서 쪼개지면 큰 체에서도 쪼개짐'},
    {k:'thm',  t:'[K:F₀] = r = [K:F]', d:'K = F₀(α) = F(α)'},
    {k:'calc', t:'탑 법칙 → [F:F₀] = 1', d:'F = F₀'},
    {k:'calc', t:'(α − √2)² = −1', d:'x² − 2√2x + 3, α ∉ ℝ ⊇ F → 기약'},
    {k:'goal', t:'F = ℚ(a₁,…,aᵣ), irr = x² − 2√2x + 3', d:''}
  ],
  concepts:[C.field, C.degree, C.minpoly, C.tower],
  methods:[
    {name:'차수 비교', steps:[
      {t:R`$F_0\subseteq F$`,
       b:R`$F_0=\mathbb{Q}(a_1,\dots,a_r)$라 하자. 각 $a_j\in F$이므로 $F_0\subseteq F\subseteq K$이다.`},
      {t:R`$p(x)=\mathrm{irr}(\alpha,F)$는 $F_0$ 위에서도 기약`,
       b:R`$p(x)=\mathrm{irr}(\alpha,F)$라 하면 $p\in F_0[x]$이다. 만약 $F_0[x]$에서 $p=gh$ ($\deg g,\deg h\ge1$)로 인수분해되면 $g,h\in F[x]$이므로 $p$가 $F$ 위에서도 인수분해되어 모순이다. 따라서 $p$는 $F_0$ 위에서 기약이고, $p=\mathrm{irr}(\alpha,F_0)$이다.`,
       why:R`"작은 체에서 쪼개지면 큰 체에서도 쪼개진다"의 대우예요. 반대(큰 체 기약 ⟸ 작은 체 기약)는 성립하지 않아요.`},
      {t:'$[K:F_0]=[K:F]=r$',
       b:R`$K=\mathbb{Q}(\alpha)\subseteq F_0(\alpha)\subseteq K$이므로 $K=F_0(\alpha)$이고, 같은 이유로 $K=F(\alpha)$이다. 따라서
$$[K:F_0]=\deg p=r=[K:F]$$이다.`},
      {t:'$F=F_0$',
       b:R`탑 법칙 $[K:F_0]=[K:F]\,[F:F_0]$에서 $r=r\cdot[F:F_0]$이므로 $[F:F_0]=1$이다. 따라서 $F=F_0=\mathbb{Q}(a_1,\dots,a_r)$이다. $\blacksquare$`},
      {t:R`$\alpha=\sqrt2+i$, $F=\mathbb{Q}(\sqrt2)$`,
       b:R`$\alpha=\sqrt2+i$에서 $\alpha-\sqrt2=i$의 양변을 제곱하면 $\alpha^2-2\sqrt2\alpha+2=-1$, 즉
$$\alpha^2-2\sqrt2\,\alpha+3=0$$이다. $x^2-2\sqrt2x+3\in F[x]$이고, $\alpha\notin\mathbb{R}$이므로 $\alpha\notin F$이어서 이 이차식은 $F$ 위에서 일차 인수를 갖지 않는다. 따라서 기약이고
$$\mathrm{irr}(\alpha,F)=x^2-2\sqrt2\,x+3$$이다. (계수로 만든 체 $\mathbb{Q}(-2\sqrt2,3)=\mathbb{Q}(\sqrt2)=F$로 앞의 결과와 일치한다.)`}
    ]},
    {name:'근과 계수의 관계로', steps:[
      {t:'켤레 근',
       b:R`$F=\mathbb{Q}(\sqrt2)$ 위에서 $\alpha=\sqrt2+i$의 켤레는 $i$를 $-i$로 보낸 $\sqrt2-i$이다. 두 근의 합은 $2\sqrt2$, 곱은 $(\sqrt2)^2-i^2=3$이므로 $\mathrm{irr}(\alpha,F)=x^2-2\sqrt2x+3$이다.`,
       why:R`고등학교에서 배운 "두 근의 합과 곱으로 이차방정식 만들기" 그대로예요.`}
    ]}
  ],
  answer:R`$F=\mathbb{Q}(a_1,\dots,a_r)$ (증명), $\ \mathrm{irr}(\alpha,F)=x^2-2\sqrt2\,x+3$`,
  half:[
    R`**$F_0\subseteq F$와 "$p$가 $F_0$ 위에서도 기약"** 두 줄.`,
    R`**$[K:F_0]=[K:F]=r$ → $F=F_0$**.`,
    R`**$x^2-2\sqrt2x+3$ + 기약 이유($\alpha$ 실수 아님)**.`
  ],
  traps:[
    R`$\mathrm{irr}(\alpha,\mathbb{Q})=x^4-2x^2+9$를 답으로 쓰면 틀려요. $F=\mathbb{Q}(\sqrt2)$ 위의 기약다항식이에요.`,
    R`$F_0\subseteq F$만 쓰고 등호를 차수로 보이지 않으면 증명이 안 돼요.`
  ]
},

// ═══════════════════════════════════════
'2025a3': {
  kind:'기입형',
  title:R`$\mathbb{Z}_4\times F^{*}$가 위수 160 이하 순환군인 체 $F$: 표수 $a$와 개수 $b$`,
  problem:R`표수(characteristic)가 $a$인 체 $F$에 대하여 군 $G$는 직접곱(직적, direct product) $\mathbb{Z}_4\times F^{*}$이다. 군 $G$가 $160$ 이하의 위수(order)를 갖는 순환군(cyclic group)이 되도록 하는 체 $F$ 중에서 서로 동형(isomorphic)이 아닌 것의 개수를 $b$라고 하자. 이때 $a$와 $b$의 값을 순서대로 구하시오. (단, $\mathbb{Z}_4$는 덧셈 순환군이고, $F^{*}$는 체 $F$의 영(zero)이 아닌 모든 원소로 구성된 곱셈군이다.) [2점]`,
  idea: R`위수가 유한하니 $F$는 유한체($|F|=q$), $F^{*}\cong\mathbb{Z}_{q-1}$. $\mathbb{Z}_4\times\mathbb{Z}_{q-1}$이 순환군 ⟺ $\gcd(4,q-1)=1$ ⟺ $q-1$ 홀수 ⟺ $q$ 짝수 ⟺ **표수 2**. 위수 $4(q-1)\le160$ → $q\le41$, $q=2,4,8,16,32$ → **5개**.`,
  flow:[
    {k:'thm',  t:'위수 유한 → F 유한체', d:'|F| = q = p^k, F* ≅ ℤ_(q−1)'},
    {k:'thm',  t:'ℤ₄ × ℤ_(q−1) 순환 ⟺ gcd(4, q−1) = 1', d:'q−1 홀수 → q 짝수 → 표수 2'},
    {k:'calc', t:'4(q−1) ≤ 160', d:'q = 2, 4, 8, 16, 32'},
    {k:'thm',  t:'같은 위수 유한체는 동형', d:'q마다 1개'},
    {k:'goal', t:'a = 2, b = 5', d:''}
  ],
  concepts:[C.charac, C.finite, C.finmult, C.zmzn],
  methods:[
    {name:'순환 조건을 gcd로', steps:[
      {t:'$F$는 유한체',
       b:R`$|G|=4\cdot|F^{*}|\le160$이므로 $F^{*}$는 유한군이고, 따라서 $F$는 유한체이다. $F$의 표수를 $p$라 하면 $|F|=q=p^k$이고, 유한체의 곱셈군은 순환군이므로 $F^{*}\cong\mathbb{Z}_{q-1}$이다.`},
      {t:'순환 조건',
       b:R`$\mathbb{Z}_4\times\mathbb{Z}_{q-1}$이 순환군일 필요충분조건은 $\gcd(4,q-1)=1$, 즉 $q-1$이 홀수인 것이다. 이는 $q$가 짝수, 즉 $p=2$인 것과 동치이다. 따라서 $a=2$이다.`},
      {t:'개수',
       b:R`$4(q-1)\le160$이므로 $q\le41$이고, $q=2^k$이므로 $q=2,4,8,16,32$이다. 각 $q$에 대하여 원소가 $q$개인 유한체는 동형인 것 하나뿐이므로 $b=5$이다.`,
       why:R`$q=2$이면 $F^{*}=\{1\}$이라 $G\cong\mathbb{Z}_4$도 순환군이에요. 빠뜨리지 않기.`}
    ]}
  ],
  answer:R`$a=2,\ b=5$`,
  check:[R`$q=2$ (위수 4)도 포함했는지.`, R`$q=64$이면 $4\cdot63=252>160$이라 제외.`],
  traps:[R`$\gcd(4,q-1)=1$을 "$q-1$이 4의 배수가 아님"으로 착각하면 $q-1=2,6,\dots$도 들어가 틀려요. 짝수면 안 돼요.`]
},

// ═══════════════════════════════════════
'2024a3': {
  kind:'기입형',
  title:R`$[G:H]=520$인 순환군: $G/H$의 생성원 개수, $G/H=(K/H)(L/H)$인 $L$의 개수`,
  problem:R`순환군(cyclic group) $G$의 한 부분군(subgroup) $H$에 대하여 $G$에서의 $H$의 지수(index) $|G:H|$는 $520$이다. 잉여군(상군, factor group, quotient group) $G/H$의 생성원(generator)의 개수를 구하시오. 또한, $G/H$의 한 생성원 $aH$와 $G$의 한 부분군 $K$에 대하여 $K/H=\langle(aH)^{35}\rangle$일 때, $G/H=(K/H)(L/H)$를 만족시키는 $G$의 부분군 $L$의 개수를 구하시오. [2점]`,
  idea: R`$G/H$는 위수 520인 **순환군** → 생성원 $\varphi(520)=192$개. $K/H$의 위수는 $\frac{520}{\gcd(35,520)}=104$. 순환군에서 두 부분군의 곱은 위수가 **최소공배수**이므로 $\mathrm{lcm}(104,d)=520$인 약수 $d$를 세면 돼요 → $5\mid d$ → 8개.`,
  flow:[
    {k:'thm',  t:'G/H ≅ ℤ₅₂₀', d:'순환군의 잉여군은 순환군'},
    {k:'calc', t:'생성원 φ(520) = φ(8)φ(5)φ(13) = 4·4·12 = 192', d:''},
    {k:'calc', t:'|K/H| = 520 / gcd(35,520) = 104', d:''},
    {k:'thm',  t:'곱의 위수 = lcm', d:'lcm(104, d) = 520 ⟺ 5 | d'},
    {k:'goal', t:'192, 8', d:''}
  ],
  concepts:[C.quotcyc, C.cycgen, C.cyclicsub, C.cyclcm],
  methods:[
    {name:'약수로 세기', steps:[
      {t:'생성원 개수',
       b:R`$|G/H|=[G:H]=520$이고 순환군의 잉여군은 순환군이므로 $G/H\cong\mathbb{Z}_{520}$이다. $520=2^3\cdot5\cdot13$이므로 생성원의 개수는
$$\varphi(520)=520\cdot\frac12\cdot\frac45\cdot\frac{12}{13}=192$$이다.`},
      {t:R`$K/H$의 위수`,
       b:R`$aH$의 위수가 520이므로 $(aH)^{35}$의 위수는 $\dfrac{520}{\gcd(35,520)}=\dfrac{520}5=104$이고, 따라서 $|K/H|=104$이다.`},
      {t:R`$L$의 조건`,
       b:R`대응정리에 의하여 $H\le L\le G$인 부분군 $L$은 $G/H$의 부분군 $L/H$와 일대일로 대응하고, 순환군 $G/H$는 각 약수 $d\mid520$마다 위수 $d$인 부분군을 하나씩 가진다. $|L/H|=d$라 하면 순환군에서
$$|(K/H)(L/H)|=\mathrm{lcm}(104,d)$$이므로 조건은 $\mathrm{lcm}(104,d)=520$이다. $104=2^3\cdot13$이므로 이는 $5\mid d$와 동치이다. $d=5m$ ($m\mid104$)이므로 이러한 $d$는 $d(104)=(3+1)(1+1)=8$개이고, 구하는 $L$은 **8개**이다.`,
       why:R`$L$은 "$H$를 포함하는 부분군"이어야 $L/H$가 의미가 있어요. 그래서 $G/H$의 부분군 개수로 세면 돼요.`}
    ]}
  ],
  answer:R`$192,\ 8$`,
  check:[R`$\varphi(520)$: $\varphi(8)=4,\varphi(5)=4,\varphi(13)=12$의 곱.`],
  traps:[R`$|K/H|$를 35로 착각하지 않기. 위수는 $520/\gcd$.`, R`"$5\mid d$"인 약수는 $520$의 약수 16개 중 절반인 8개.`]
},

// ═══════════════════════════════════════
'2022a3': {
  kind:'기입형',
  title:R`$\mathbb{Z}_{11}^{*}$의 생성원 모두 쓰기`,
  problem:R`환(ring) $\mathbb{Z}_{11}$에서 모든 단원(unit, unit element)들의 집합 $\mathbb{Z}_{11}^{*}$는 순환군(cyclic group)이다. $\mathbb{Z}_{11}^{*}$의 생성원(generator)을 모두 쓰시오. [2점]`,
  idea: R`위수 10인 순환군이라 생성원은 $\varphi(10)=4$개. 하나(2)를 찾으면 나머지는 $2^k$ ($k=1,3,7,9$, 10과 서로소)로 바로 나와요: $2,8,7,6$.`,
  flow:[
    {k:'thm',  t:'ℤ₁₁* 위수 10 순환군', d:'생성원 φ(10) = 4개'},
    {k:'calc', t:'2의 거듭제곱 표', d:'2,4,8,5,10,9,7,3,6,1 → 2는 원시근'},
    {k:'thm',  t:'나머지 생성원 = 2^k, gcd(k,10)=1', d:'k = 1,3,7,9'},
    {k:'goal', t:'2, 6, 7, 8', d:''}
  ],
  concepts:[C.unitgrp, C.cycgen, C.primroot],
  methods:[
    {name:'하나 찾고 거듭제곱', steps:[
      {t:'2의 거듭제곱 (mod 11)',
       b:R`법 11에서 2의 거듭제곱을 계산하면
$$\begin{array}{c|cccccccccc}k&1&2&3&4&5&6&7&8&9&10\\ \hline 2^k&2&4&8&5&10&9&7&3&6&1\end{array}$$이다. 처음으로 1이 되는 것이 $k=10$이므로 2의 위수는 10이고, 2는 $\mathbb{Z}_{11}^{*}$의 생성원이다.`},
      {t:'나머지 생성원',
       b:R`위수 10인 순환군의 생성원은 $\gcd(k,10)=1$인 $k=1,3,7,9$에 대한 $2^k$이다. $2^1=2$, $2^3=8$, $2^7\equiv7$, $2^9\equiv6$이므로 생성원은 **$2,6,7,8$**이다.`,
       why:R`위수 $n$ 순환군에서 $g^k$가 생성원 ⟺ $\gcd(k,n)=1$. 표에서 바로 읽으면 돼요.`}
    ]},
    {name:'위수 판정법', steps:[
      {t:R`$a^2\ne1$, $a^5\ne1$이면 생성원`,
       b:R`$\mathbb{Z}_{11}^{*}$의 원소의 위수는 10의 약수 $1,2,5,10$ 중 하나이다. $a^5\equiv1$인 것은 $a$가 이차잉여($1,3,4,5,9$)인 것과 동치이고, 위수가 2인 원소는 $10\equiv-1$뿐이다. 따라서 이차비잉여 $\{2,6,7,8,10\}$에서 $10$을 제외한 $2,6,7,8$이 위수 10인 원소, 즉 생성원이다.`,
       why:R`이차잉여(제곱수)는 $1^2,2^2,\dots,5^2\equiv1,4,9,5,3$. 이 방법은 표를 안 그려도 돼요.`}
    ]}
  ],
  answer:R`$2,\ 6,\ 7,\ 8$`,
  check:[R`개수가 $\varphi(10)=4$개인지 확인.`],
  traps:[R`덧셈군 $\mathbb{Z}_{10}$의 생성원 $1,3,7,9$를 쓰면 틀려요. 곱셈군의 원소를 써야 해요.`, R`$10$($=-1$)은 위수 2라 생성원 아님.`]
},

// ═══════════════════════════════════════
'2018a2': {
  kind:'기입형',
  title:R`$\mathbb{Z}_{10}\times\mathbb{Z}_n$이 순환군인 $10\le n\le100$의 개수`,
  problem:R`위수(order)가 각각 $10$과 $n$인 두 순환군(cyclic group) $\mathbb{Z}_{10}$과 $\mathbb{Z}_n$의 직접곱(직적, direct product) $\mathbb{Z}_{10}\times\mathbb{Z}_n$이 순환군이 되도록 하는 $10$ 이상이고 $100$ 이하인 자연수 $n$의 개수를 구하시오. [2점]`,
  idea: R`순환군 ⟺ $\gcd(10,n)=1$ ⟺ $n$이 2의 배수도 5의 배수도 아님. 1~100에서 40개, 1~9에서 4개(1,3,7,9) → $40-4=36$.`,
  flow:[
    {k:'thm',  t:'ℤ₁₀ × ℤₙ 순환 ⟺ gcd(10, n) = 1', d:''},
    {k:'calc', t:'1~100에서 10과 서로소: 100·(1/2)(4/5) = 40', d:''},
    {k:'calc', t:'1~9 제외: 1, 3, 7, 9', d:''},
    {k:'goal', t:'36', d:''}
  ],
  concepts:[C.zmzn, C.cycgen],
  methods:[
    {name:'포함배제', steps:[
      {t:'조건',
       b:R`$\mathbb{Z}_{10}\times\mathbb{Z}_n$이 순환군일 필요충분조건은 $\gcd(10,n)=1$이다.`,
       why:R`조건을 먼저 식으로 바꿔 두면, 나머지는 '몇 개인지 세기'만 남아요. 세기 전에 무엇을 세는지 정확히 하는 단계예요.`},
      {t:'세기',
       b:R`$1$부터 $100$까지에서 2의 배수는 50개, 5의 배수는 20개, 10의 배수는 10개이므로, 포함배제 원리에 의하여 10과 서로소인 수는 $100-50-20+10=40$개이다. 이 중 $1$부터 $9$까지에서 10과 서로소인 수 $1,3,7,9$의 4개를 빼면 구하는 개수는 $40-4=36$이다.`}
    ]}
  ],
  answer:'$36$',
  check:[R`10 자신은 $\gcd=10$이라 제외되므로 범위 시작점을 따로 걱정할 필요 없어요.`],
  traps:[R`1~9를 빼는 걸 잊고 40이라고 쓰는 실수.`]
},

// ═══════════════════════════════════════
'2014a6': {
  kind:'기입형',
  title:R`[기입형 6번] 위수 $2014$인 순환군: 부분군 개수 $m$ + 위수 38인 원소 개수 $n$`,
  problem:R`(2014학년도 전공A 기입형 6번) 위수(order)가 $2014=2\times19\times53$인 순환군(cyclic group) $G$에 대하여 $G$의 부분군의 개수를 $m$, $G$에서 위수가 $38$인 원소의 개수를 $n$이라 하자. $m+n$의 값을 구하시오. [2점]`,
  idea: R`순환군은 **약수마다 부분군 1개** → $m=d(2014)=2^3=8$. **위수 $d$인 원소는 $\varphi(d)$개** → $n=\varphi(38)=18$. 합 26.`,
  flow:[
    {k:'thm',  t:'부분군 개수 = 약수 개수', d:'d(2·19·53) = 2·2·2 = 8'},
    {k:'thm',  t:'위수 d인 원소 = φ(d)개', d:'φ(38) = φ(2)φ(19) = 18'},
    {k:'goal', t:'m + n = 26', d:''}
  ],
  concepts:[C.cyclicsub, C.cycgen],
  methods:[
    {name:'공식 두 개', steps:[
      {t:'$m$', b:R`순환군은 위수의 약수마다 부분군을 하나씩 가진다. $2014=2\cdot19\cdot53$의 약수는 $2\times2\times2=8$개이므로 $m=8$이다.`},
      {t:'$n$', b:R`$38\mid2014$이므로 순환군 $G$에서 위수가 38인 원소는 $\varphi(38)=1\cdot18=18$개이다. 따라서 $n=18$이다.`,
       why:R`위수 38인 부분군은 딱 하나(위수 38 순환군)이고, 그 안의 생성원들이 바로 위수 38인 원소예요. 그래서 $\varphi(38)$.`},
      {t:'답', b:R`따라서 $m+n=8+18=26$이다.`}
    ]}
  ],
  answer:'$26$',
  check:[R`2014 기입형 6번(정수론 아님, 이산수학 서술형 6번과도 다름)인지 확인.`],
  traps:[R`위수 38인 원소를 "부분군 1개"로 세어 $n=1$로 쓰는 실수.`, R`$\varphi(38)$을 $37$로 쓰지 않기(38은 소수가 아님).`]
},

// ═══════════════════════════════════════
'2021a10': {
  kind:'서술형',
  title:R`$G=\mathbb{Z}_{13}^{*}\times\mathbb{C}^{*}$: 위수 18인 원소 개수, $\mathbb{Z}_{18}$과 동형인 부분군 개수`,
  problem:R`군 $G$는 직접곱(직적, direct product) $\mathbb{Z}_{13}^{*}\times\mathbb{C}^{*}$이다. 위수(order)가 $18$인 $G$의 원소의 개수를 풀이 과정과 함께 쓰고, 덧셈군 $\mathbb{Z}_{18}$과 군동형(group isomorphic)이 되는 $G$의 부분군의 개수를 구하시오. (단, $\mathbb{Z}_{13}^{*}$과 $\mathbb{C}^{*}$은 각각 유한체 $\mathbb{Z}_{13}$과 복소수체 $\mathbb{C}$의 영이 아닌 원소들의 곱셈군이다.) [4점]`,
  idea: R`$(a,b)$의 위수 $=\mathrm{lcm}(\mathrm{ord}\,a,\mathrm{ord}\,b)=18$. $a$는 위수 12 순환군에 있으니 $\mathrm{ord}\,a\mid12$, 그리고 18도 나눠야 해서 $\{1,2,3,6\}$. 그러면 9의 인수 $3^2$은 **$b$가 혼자 책임**져야 해요: $\mathrm{ord}\,b\in\{9,18\}$. 경우를 나눠 세면 **54개**. 위수 18 순환 부분군 하나에 생성원이 $\varphi(18)=6$개씩 들어 있으니 부분군은 $54\div6=$ **9개**.`,
  flow:[
    {k:'thm',  t:'ord(a,b) = lcm(ord a, ord b)', d:'직적의 원소 위수'},
    {k:'thm',  t:'ℤ₁₃* ≅ ℤ₁₂ → ord a ∈ {1,2,3,6}', d:'12와 18의 공약수'},
    {k:'thm',  t:'3²은 b가 책임 → ord b ∈ {9, 18}', d:'ℂ*의 위수 n 원소 = φ(n)개'},
    {k:'calc', t:'ord b = 18: a 6개 × 6 = 36', d:'ord b = 9: a는 위수 2·6 (3개) × 6 = 18'},
    {k:'calc', t:'합 54, 부분군 = 54 / φ(18) = 9', d:''},
    {k:'goal', t:'54개, 9개', d:''}
  ],
  concepts:[C.dirprod, C.unitgrp, C.rootsC, C.cycgen, C.cyclicsub],
  methods:[
    {name:'위수 조합으로 세기', steps:[
      {t:'두 성분의 정체',
       b:R`$\mathbb{Z}_{13}^{*}$은 위수 12인 순환군이므로 각 $d\mid12$에 대하여 위수 $d$인 원소는 $\varphi(d)$개이다. $\mathbb{C}^{*}$에서 위수가 유한한 원소는 1의 거듭제곱근이고, 위수가 $n$인 원소는 원시 $n$제곱근으로 $\varphi(n)$개이다.`},
      {t:'가능한 위수 조합',
       b:R`$(a,b)$의 위수는 $\mathrm{lcm}(\mathrm{ord}\,a,\mathrm{ord}\,b)$이므로 이것이 18이려면 두 위수가 모두 18의 약수이어야 한다. $\mathrm{ord}\,a$는 12와 18의 공약수이므로 $\mathrm{ord}\,a\mid6$, 즉 $\mathrm{ord}\,a\in\{1,2,3,6\}$이고, 이러한 $a$는 $1+1+2+2=6$개이다. 이때 $18=2\cdot3^2$의 인수 $3^2$은 $\mathrm{ord}\,b$가 가져야 하므로 $\mathrm{ord}\,b\in\{9,18\}$이다.`},
      {t:'경우별 개수',
       b:R`$\mathrm{ord}\,b=18$인 $b$는 $\varphi(18)=6$개이고, 이때 $a$는 위의 6개 중 어느 것이어도 되므로 $6\times6=36$개이다. $\mathrm{ord}\,b=9$인 $b$는 $\varphi(9)=6$개이고, 이때 인수 2를 $a$가 가져야 하므로 $\mathrm{ord}\,a\in\{2,6\}$이며 이러한 $a$는 $1+2=3$개이다. 따라서 $3\times6=18$개이다. 그러므로 위수가 18인 원소는 모두 **54개**이다.`,
       why:R`$\mathrm{ord}\,b=9$이고 $\mathrm{ord}\,a=1$ 또는 3이면 lcm이 9라서 제외돼요. "부족한 소인수를 누가 채우나"로 생각하면 경우가 깔끔하게 나뉘어요.`},
      {t:R`$\mathbb{Z}_{18}$과 동형인 부분군`,
       b:R`$\mathbb{Z}_{18}$과 동형인 부분군은 위수 18인 순환부분군이다. 이러한 부분군 하나에는 생성원, 즉 위수 18인 원소가 $\varphi(18)=6$개 있고, 위수 18인 원소는 각각 이러한 부분군을 정확히 하나 생성한다. 따라서 구하는 부분군의 개수는
$$\frac{54}{6}=9$$이다.`}
    ]},
    {name:'포함배제(뫼비우스)로 검산', steps:[
      {t:R`$N(d)=\#\{x\in G\mid x^d=1\}$`,
       b:R`$N(d)=\#\{x\in G\mid x^d=1\}$이라 하면 $\mathbb{Z}_{13}^{*}$에서 $x^d=1$의 해는 $\gcd(12,d)$개, $\mathbb{C}^{*}$에서는 $d$개이므로 $N(d)=\gcd(12,d)\cdot d$이다. 포함배제 원리에 의하여 위수가 정확히 18인 원소의 개수는
$$N(18)-N(9)-N(6)+N(3)=108-27-36+9=54$$이고, 앞의 결과와 일치한다.`,
       why:R`"$x^{18}=1$인 것"에서 위수가 9의 약수인 것과 6의 약수인 것을 빼고, 두 번 빠진 3의 약수를 더해요.`}
    ]}
  ],
  answer:R`위수 18인 원소 $54$개, $\mathbb{Z}_{18}$과 동형인 부분군 $9$개`,
  half:[
    R`**$\mathrm{ord}\,a\in\{1,2,3,6\}$, $\mathrm{ord}\,b\in\{9,18\}$** 로 경우를 나누는 근거.`,
    R`**$36+18=54$** 계산과 **$54/\varphi(18)=9$**.`
  ],
  traps:[
    R`예전 앱 해설은 72개·12개로 **틀려** 있었어요. 컴퓨터로 모든 원소를 세어 54개·9개임을 확인했어요.`,
    R`$\mathrm{ord}\,b=9$일 때 $a$를 아무거나 세면 안 돼요. 2를 채우는 $a$(위수 2, 6)만 가능.`,
    R`부분군 개수를 원소 개수(54)로 답하지 않기. 생성원 수 $\varphi(18)$로 나눠야 해요.`
  ]
},

// ═══════════════════════════════════════
'2020a4': {
  kind:'기입형',
  title:R`$S_5$의 원소 $\sigma$의 위수와 $S_5\times\mathbb{Z}_{12}$의 원소 $(\sigma,9)$의 위수`,
  problem:R`대칭군(symmetric group) $S_5$와 덧셈 순환군(additive cyclic group) $\mathbb{Z}_{12}$의 직접곱(직적, direct product) $S_5\times\mathbb{Z}_{12}$에 대하여, $S_5$의 원소 $\sigma=\begin{pmatrix}1&2&3&4&5\\2&4&5&1&3\end{pmatrix}$의 위수(order)와 $S_5\times\mathbb{Z}_{12}$의 원소 $(\sigma,9)$의 위수를 각각 구하시오. [2점]`,
  idea: R`화살표를 따라가면 $1\to2\to4\to1$, $3\to5\to3$ → $(1\,2\,4)(3\,5)$, 위수 $\mathrm{lcm}(3,2)=6$. $\mathbb{Z}_{12}$에서 9의 위수는 $\frac{12}{\gcd(9,12)}=4$. 직적에서는 lcm → $\mathrm{lcm}(6,4)=12$.`,
  flow:[
    {k:'calc', t:'순환 분해 (1 2 4)(3 5)', d:'위수 lcm(3,2) = 6'},
    {k:'calc', t:'ℤ₁₂에서 9의 위수 = 12/gcd(9,12) = 4', d:''},
    {k:'thm',  t:'직적의 위수 = lcm', d:'lcm(6,4) = 12'},
    {k:'goal', t:'6, 12', d:''}
  ],
  concepts:[C.cycdec, C.cycgen, C.dirprod],
  methods:[
    {name:'순환 분해', steps:[
      {t:'화살표 따라가기',
       b:R`$\sigma$에서 $1\mapsto2\mapsto4\mapsto1$, $3\mapsto5\mapsto3$이므로 $\sigma=(1\,2\,4)(3\,5)$이다. 서로소인 순환치환의 곱의 위수는 길이들의 최소공배수이므로 $\sigma$의 위수는 $\mathrm{lcm}(3,2)=6$이다.`,
       why:R`치환은 '어디로 가는지' 화살표를 따라가면 사이클이 보여요. 사이클 길이들이 위수를 결정하니 먼저 사이클로 나눠요.`},
      {t:R`$(\sigma,9)$`,
       b:R`$\mathbb{Z}_{12}$에서 $9$의 위수는 $\frac{12}{\gcd(9,12)}=\frac{12}3=4$이다. 직적의 원소의 위수는 각 성분 위수의 최소공배수이므로
$$\mathrm{ord}(\sigma,9)=\mathrm{lcm}(6,4)=12$$이다.`}
    ]}
  ],
  answer:R`$6,\ 12$`,
  check:[R`$\sigma$의 아래 줄을 "1이 2로"처럼 위→아래로 읽었는지 확인.`],
  traps:[R`$\mathbb{Z}_{12}$의 9를 위수 9로 착각하지 않기.`, R`직적 위수를 곱($6\times4=24$)으로 쓰지 않기. lcm이에요.`]
},

// ═══════════════════════════════════════
'2015a8': {
  kind:'기입형',
  title:R`$\mathbb{Z}_{12}\times\mathbb{Z}_6/\langle(5,5)\rangle$에서 $(3,3)+H$의 위수`,
  problem:R`덧셈군 $G=\mathbb{Z}_{12}\times\mathbb{Z}_6$에서 $(5,5)\in G$로 생성된 부분군을 $H$라 하자. 잉여군(quotient group, factor group) $G/H$에서 원소 $(3,3)+H$의 위수(order)를 구하시오. [2점]`,
  idea: R`"$(3,3)$을 몇 번 더해야 $H$에 들어가나"를 보면 돼요. $(5,5)$를 3번 더하면 $(15,15)=(3,3)$ — **이미 $H$ 안**에 있어요. 그래서 잉여군에서는 0과 같고 위수는 **1**.`,
  flow:[
    {k:'thm',  t:'잉여군 원소의 위수 = 처음 H에 들어가는 배수', d:''},
    {k:'calc', t:'3·(5,5) = (15,15) = (3,3) ∈ H', d:''},
    {k:'goal', t:'위수 1', d:''}
  ],
  concepts:[C.quotord, C.dirprod, C.cycgen],
  methods:[
    {name:'$H$의 원소 나열', steps:[
      {t:R`$H=\langle(5,5)\rangle$`,
       b:R`$H=\langle(5,5)\rangle$의 원소는 $k(5,5)=(5k \bmod 12,\ 5k \bmod 6)$ $(k=0,\dots,11)$이다. $k=3$일 때 $3(5,5)=(15,15)=(3,3)$이므로 $(3,3)\in H$이다.`},
      {t:'결론',
       b:R`$(3,3)\in H$이므로 $(3,3)+H=H$는 $G/H$의 항등원이다. 따라서 $(3,3)+H$의 위수는 **1**이다.`,
       why:R`잉여군의 항등원은 $0+H=H$ 자신이에요. 원소가 $H$ 안에 있으면 그 잉여류는 항등원이라 위수가 1이에요.`}
    ]},
    {name:'합동식으로', steps:[
      {t:R`$m(3,3)=k(5,5)$ 풀기`,
       b:R`$m(3,3)\in H$, 즉 $m(3,3)=k(5,5)$인 최소의 $m\ge1$을 구한다. 첫째 성분에서 $3m\equiv5k\pmod{12}$이고 $5^{-1}\equiv5\pmod{12}$이므로 $k\equiv15m\equiv3m$이다. 이때 둘째 성분 $5k\equiv15m\equiv3m\pmod6$도 성립하므로 $m=1$에서 조건이 만족된다. 따라서 위수는 1이다.`}
    ]}
  ],
  answer:'$1$',
  check:[R`$(3,3)$이 $H$에 있는지부터 확인하는 습관.`],
  traps:[R`$(3,3)$의 $G$에서의 위수 $\mathrm{lcm}(4,2)=4$를 답으로 쓰는 실수.`]
},

// ═══════════════════════════════════════
'2026a11': {
  kind:'서술형',
  title:R`$\phi:\mathbb{Z}_{20}\times\mathbb{Z}_{26}\to\mathbb{Z}_{200}$, $\mathrm{Im}(\phi)$의 부분군이 6개일 때 $|\mathrm{Im}\phi|$, $|\ker\phi|$`,
  problem:R`덧셈군 $\mathbb{Z}_{20}$, $\mathbb{Z}_{26}$, $\mathbb{Z}_{200}$에 대하여 군 준동형사상(group homomorphism) $\phi:\mathbb{Z}_{20}\times\mathbb{Z}_{26}\to\mathbb{Z}_{200}$의 상(치역, image) $\mathrm{Im}(\phi)$가 $6$개의 부분군을 가질 때, $\mathrm{Im}(\phi)$의 위수(order)를 풀이 과정과 함께 쓰시오. 또한 $\phi$의 핵(kernel) $\mathrm{Ker}(\phi)$의 위수를 구하시오. (단, $\mathbb{Z}_{20}\times\mathbb{Z}_{26}$은 $\mathbb{Z}_{20}$과 $\mathbb{Z}_{26}$의 직접곱(직적, direct product)이다.) [4점]`,
  idea: R`상은 $\mathbb{Z}_{200}$의 부분군이라 **순환군**, 위수 $d$면 부분군 개수는 $d$의 약수 개수. 그리고 $d$는 **두 군 모두의 크기 조건**을 받아요: $d\mid200$ (도착), $d\mid\mathrm{lcm}(20,26)=260$ (출발의 원소 위수 한계) → $d\mid20$. 20의 약수 중 약수가 6개인 건 **20뿐**. 핵은 $520\div20=26$.`,
  flow:[
    {k:'thm',  t:'Im φ ≤ ℤ₂₀₀ → 순환군', d:'위수 d면 부분군 개수 = d의 약수 개수'},
    {k:'thm',  t:'원소 위수 한계', d:'출발 원소 위수 | lcm(20,26)=260, 상의 위수도 그 이하 → d | gcd(200,260) = 20'},
    {k:'calc', t:'20의 약수 중 약수 6개: 20', d:'1,2,4,5,10,20 → 20만 (2²·5 → 3·2=6)'},
    {k:'thm',  t:'제1 동형정리', d:'|Ker| = 520 / 20 = 26'},
    {k:'goal', t:'|Im φ| = 20, |Ker φ| = 26', d:''}
  ],
  concepts:[C.hom, C.iso1, C.cyclicsub, C.dirprod, C.lagrange],
  methods:[
    {name:'위수 제한 + 약수 개수', steps:[
      {t:'상은 순환군',
       b:R`$\mathrm{Im}(\phi)$는 순환군 $\mathbb{Z}_{200}$의 부분군이므로 순환군이고, $\mathrm{Im}(\phi)\cong\mathbb{Z}_d$ ($d\mid200$)이다. 순환군 $\mathbb{Z}_d$의 부분군의 개수는 $d$의 약수의 개수이므로 $d$의 약수는 6개이다.`},
      {t:R`$d$의 범위 좁히기`,
       b:R`$\mathrm{Im}(\phi)$는 $\phi(1,0)$과 $\phi(0,1)$로 생성되고, 이들의 위수는 각각 20, 26의 약수이다. 따라서 $\mathrm{Im}(\phi)$의 모든 원소의 위수는 $\mathrm{lcm}(20,26)=260$의 약수이다. 순환군 $\mathbb{Z}_d$의 생성원의 위수는 $d$이므로 $d\mid260$이고, $d\mid200$이므로
$$d\mid\gcd(200,260)=20$$이다.`,
       why:R`출발군 $\mathbb{Z}_{20}\times\mathbb{Z}_{26}$의 어떤 원소도 260번 더하면 0이 돼요. 준동형사상은 이 성질을 그대로 옮기니까 상의 원소도 260번이면 0이에요.`},
      {t:'약수 6개인 $d$',
       b:R`$20$의 약수 $1,2,4,5,10,20$의 약수의 개수는 각각 $1,2,3,2,4,6$이므로 약수가 6개인 것은 $d=20$뿐이다.`},
      {t:'실제로 가능',
       b:R`실제로 $\phi(x,y)=10x$로 정의하면 $20\cdot10=200\equiv0$이므로 $\phi$는 잘 정의된 준동형사상이고, 그 상은 $\langle10\rangle$으로 위수가 20이다. 따라서 $|\mathrm{Im}(\phi)|=20$이다.`,
       why:R`"그런 $\phi$가 존재한다"를 한 줄 보여 주면 답이 더 단단해져요.`},
      {t:'핵',
       b:R`제1 동형정리에 의하여
$$|\mathrm{Ker}(\phi)|=\dfrac{|\mathbb{Z}_{20}\times\mathbb{Z}_{26}|}{|\mathrm{Im}(\phi)|}=\dfrac{520}{20}=26$$이다.`}
    ]}
  ],
  answer:R`$|\mathrm{Im}(\phi)|=20$, $|\mathrm{Ker}(\phi)|=26$`,
  half:[R`**상은 순환군, 부분군 수 = 약수 개수** + **$d\mid\gcd(200,260)=20$**.`, R`**$d=20$** 결정과 **$520/20=26$**.`],
  traps:[R`200의 약수 중 약수가 6개인 것은 $20$과 $50$ 두 개라서, 도착군만 보면 $d=50$도 후보처럼 보여요. 출발군 조건 $d\mid260$으로 50을 걸러야 해요.`, R`$|\ker|$를 $200/20$으로 계산하지 않기. 출발군 크기 520으로 나눠요.`]
},

// ═══════════════════════════════════════
'2016a2': {
  kind:'기입형',
  title:R`$f(x,y)=9x:\mathbb{Z}_{12}\times\mathbb{Z}_6\to\mathbb{Z}_{12}$, $(\mathbb{Z}_{12}\times\mathbb{Z}_6)/K$의 위수`,
  problem:R`군 준동형사상(group homomorphism) $f:\mathbb{Z}_{12}\times\mathbb{Z}_6\to\mathbb{Z}_{12}$를 $f(x,y)=9x$로 정의하자. $f$의 핵(kernel)을 $K$라 할 때, 잉여군(상군, factor group, quotient group) $(\mathbb{Z}_{12}\times\mathbb{Z}_6)/K$의 위수(order)를 구하시오. (단, 양의 정수 $n$에 대하여 $\mathbb{Z}_n$은 위수가 $n$인 덧셈 순환군(additive cyclic group)이다.) [2점]`,
  idea: R`제1 동형정리로 잉여군 = 상. 상은 $\{9x\}=\langle9\rangle=\langle\gcd(9,12)\rangle=\langle3\rangle=\{0,3,6,9\}$ → **4**.`,
  flow:[
    {k:'thm',  t:'제1 동형정리', d:'(ℤ₁₂×ℤ₆)/K ≅ Im f'},
    {k:'calc', t:'Im f = ⟨9⟩ = ⟨3⟩ = {0,3,6,9}', d:''},
    {k:'goal', t:'4', d:''}
  ],
  concepts:[C.hom, C.iso1, C.cycgen],
  methods:[
    {name:'상의 크기', steps:[
      {t:'상', b:R`$f$의 상은 $9x$ $(x=0,\dots,11)$의 법 12 나머지 전체, 즉 $\{0,3,6,9\}$이고, 그 위수는 $\frac{12}{\gcd(9,12)}=4$이다.`,
       why:R`제1 동형정리 덕분에 '잉여군의 위수 = 상의 크기'예요. 핵을 직접 구하는 것보다 상을 구하는 게 쉬울 때가 많아요.`},
      {t:'답', b:R`제1 동형정리에 의하여 $(\mathbb{Z}_{12}\times\mathbb{Z}_6)/K\cong\mathrm{Im}f$이므로
$$|(\mathbb{Z}_{12}\times\mathbb{Z}_6)/K|=|\mathrm{Im}f|=4$$이다.`}
    ]},
    {name:'핵을 직접 세기', steps:[
      {t:'핵', b:R`$9x\equiv0\pmod{12}$은 $x\equiv0\pmod4$와 동치이므로 $x\in\{0,4,8\}$이고, $y$는 $\mathbb{Z}_6$의 임의의 원소이다. 따라서 $|K|=3\times6=18$이고, $|(\mathbb{Z}_{12}\times\mathbb{Z}_6)/K|=\frac{72}{18}=4$이다.`}
    ]}
  ],
  answer:'$4$',
  check:[R`$|K|\cdot|\mathrm{Im}|=18\times4=72=|G|$ ✓`],
  traps:[R`$y$를 무시하는 함수라서 핵에 $y$가 전부 들어가요. 핵 크기를 3으로 세지 않기.`]
},

// ═══════════════════════════════════════
'2019a14': {
  kind:'서술형',
  title:R`위수 150인 군, 위수 6 부분군이 유일할 때 위수 30 부분군의 존재`,
  problem:R`$G$는 위수(order)가 $150$인 군(group)이다. 위수가 $6$인 $G$의 부분군(subgroup)이 유일하게 존재할 때, 위수가 $30$인 $G$의 부분군이 존재함을 보이시오. [4점]`,
  idea: R`$30=6\times5$. 위수 6인 $H$는 **유일하니까 정규**. 위수 5인 부분군 $Q$는 실로우(또는 코시)로 존재. $H$가 정규라 $HQ$는 부분군이고, 겹치는 건 항등원뿐이라 크기 $6\times5=30$.`,
  flow:[
    {k:'thm',  t:'유일한 부분군 → 정규', d:'H ⊴ G, |H| = 6'},
    {k:'thm',  t:'코시/실로우', d:'5 | 150 → 위수 5 부분군 Q 존재'},
    {k:'thm',  t:'H 정규 → HQ 부분군', d:'|H∩Q| | gcd(6,5) = 1'},
    {k:'calc', t:'|HQ| = 6·5/1 = 30', d:''},
    {k:'goal', t:'위수 30 부분군 HQ 존재', d:''}
  ],
  concepts:[C.uniqnormal, C.pgroup, C.hnsub, C.lagrange],
  methods:[
    {name:'$HQ$ 만들기', steps:[
      {t:R`$H$는 정규`,
       b:R`위수 6인 부분군을 $H$라 하자. 임의의 $g\in G$에 대하여 $gHg^{-1}$도 위수 6인 부분군이고, 위수 6인 부분군은 $H$뿐이므로 $gHg^{-1}=H$이다. 따라서 $H\trianglelefteq G$이다.`},
      {t:'위수 5인 부분군',
       b:R`$5\mid150$이므로 코시 정리에 의하여 위수 5인 원소 $a$가 존재하고, $Q=\langle a\rangle$는 위수 5인 부분군이다.`,
       why:R`실로우 정리로 위수 25인 부분군 $P$를 먼저 잡고 그 안의 위수 5 부분군을 써도 돼요. 코시 정리가 더 짧아요.`},
      {t:R`$HQ$는 위수 30인 부분군`,
       b:R`$H$가 정규부분군이므로 $HQ$는 $G$의 부분군이다. $H\cap Q$는 $H$와 $Q$의 부분군이므로 그 위수는 6과 5의 공약수이고, 따라서 $H\cap Q=\{e\}$이다. 그러므로
$$|HQ|=\frac{|H||Q|}{|H\cap Q|}=\frac{6\cdot5}1=30$$이고, $HQ$는 위수 30인 부분군이다. $\blacksquare$`}
    ]}
  ],
  answer:R`$H$(위수 6, 유일 → 정규)와 위수 5 부분군 $Q$로 만든 $HQ$가 위수 30인 부분군`,
  half:[R`**유일 → 정규** 한 줄.`, R`**위수 5 부분군 존재**(코시/실로우) + **$HQ$ 부분군, 크기 30**.`],
  traps:[R`$HQ$가 부분군이 되려면 둘 중 하나가 **정규**여야 해요. 그 근거가 "유일성"이에요.`, R`"150의 약수니까 위수 30 부분군이 있다"는 틀린 논리(라그랑주의 역은 일반적으로 성립하지 않음).`]
},

// ═══════════════════════════════════════
'2017b2': {
  kind:'서술형',
  title:R`위수 200인 군, $|H|=8$, $|N|=40$ (정규) → $H\le N$ 증명`,
  problem:R`위수(order)가 $200$인 군 $G$가 부분군 $H$와 정규 부분군(normal subgroup) $N$을 가진다. $H$와 $N$의 위수가 각각 $8$과 $40$일 때, $H$가 $N$의 부분군임을 보이시오. [4점]`,
  idea: R`잉여군 $G/N$의 크기는 $200/40=5$. $H$를 $G/N$으로 보내면 그 상의 크기는 $|H|=8$의 약수이면서 $5$의 약수 → **1**. 즉 $H$의 모든 원소가 $N$ 안에 있어요.`,
  flow:[
    {k:'calc', t:'|G/N| = 200/40 = 5', d:''},
    {k:'thm',  t:'제2 동형정리', d:'HN/N ≅ H/(H∩N)'},
    {k:'thm',  t:'라그랑주', d:'|HN/N|은 8의 약수이자 5의 약수 → 1'},
    {k:'goal', t:'HN = N → H ⊆ N', d:''}
  ],
  concepts:[C.normal, C.hnsub, C.lagrange, C.hk],
  methods:[
    {name:'잉여군으로 보내기', steps:[
      {t:R`$HN/N$의 크기`,
       b:R`$N$이 정규부분군이므로 $HN$은 $G$의 부분군이고, 제2 동형정리에 의하여 $HN/N\cong H/(H\cap N)$이다. 따라서 $|HN/N|$은 $|H|=8$의 약수이다. 한편 $HN/N$은 $G/N$의 부분군이고 $|G/N|=\frac{200}{40}=5$이므로 $|HN/N|$은 5의 약수이다. 8과 5의 공약수는 1뿐이므로 $|HN/N|=1$이다.`},
      {t:'결론',
       b:R`따라서 $HN=N$이고, $H\subseteq HN=N$이므로 $H$는 $N$의 부분군이다. $\blacksquare$`}
    ]},
    {name:R`$|HN|$ 크기로`, steps:[
      {t:R`$|HN|$ 후보`,
       b:R`$|HN|=\frac{|H||N|}{|H\cap N|}=\frac{8\cdot40}{|H\cap N|}$이고 $|H\cap N|$은 8의 약수이므로 $|HN|$은 $320,160,80,40$ 중 하나이다. $N$이 정규부분군이므로 $HN\le G$이고, 라그랑주 정리에 의하여 $|HN|\mid200$이므로 $|HN|=40$이다. 따라서 $|H\cap N|=8=|H|$이고 $H\cap N=H$, 즉 $H\subseteq N$이다.`,
       why:R`$320>200$, $160\nmid200$, $80\nmid200$이라 다 탈락해요. 계산형으로 깔끔한 방법이에요.`}
    ]}
  ],
  answer:R`$|HN/N|$이 8과 5의 공약수 → 1 → $H\subseteq N$`,
  half:[R`**$N$ 정규 → $HN$ 부분군** 명시.`, R`**8과 5의 공약수 1** 또는 **$|HN|$ 후보 중 40만 가능**.`],
  traps:[R`$N$이 정규라는 조건을 안 쓰면 $HN$이 부분군이라는 근거가 없어요.`]
},

// ═══════════════════════════════════════
'2025b11': {
  kind:'서술형',
  title:R`$\mathbb{Z}_{10}\times\mathbb{Z}_{12}$에서 $(3,8)$을 포함하는 최소 아이디얼, $(3,8)\mapsto0$ 전사인 환 $S$`,
  problem:R`환 $R$을 두 가환환(commutative ring) $\mathbb{Z}_{10}$과 $\mathbb{Z}_{12}$의 직접곱(직적, direct product) $\mathbb{Z}_{10}\times\mathbb{Z}_{12}$라고 하자. 환 $R$의 아이디얼(이데알, ideal) 중에서 원소 $(3,8)$을 포함하는 가장 작은 것을 $\mathbb{Z}_{10}$의 아이디얼 $I$와 $\mathbb{Z}_{12}$의 아이디얼 $J$의 직접곱 $I\times J$의 형태로 풀이 과정과 함께 쓰시오.
또한 다음 <조건>을 만족시키는 환 $S$ 중에서 서로 동형(isomorphic)이 아닌 것을 풀이 과정과 함께 모두 쓰시오. [4점]
<조건> 환 $R$의 원소 $(3,8)$을 영(zero)으로 대응시키는 전사(onto, surjective)인 환 준동형사상(ring homomorphism) $\phi:R\to S$가 존재한다.
※ 다음 정리는 필요하면 증명 없이 사용할 수 있다.
단위원(곱셈항등원, identity, unity)을 가지는 두 가환환 $R_1$과 $R_2$에 대하여 직접곱 $R_1\times R_2$의 아이디얼은 $I_1\times I_2$의 형태로 나타낼 수 있다. (단, $I_1$은 $R_1$의 아이디얼이고 $I_2$는 $R_2$의 아이디얼이다.)`,
  idea: R`성분별로: $\mathbb{Z}_{10}$에서 3은 단원이라 $\langle3\rangle=\mathbb{Z}_{10}$, $\mathbb{Z}_{12}$에서 $\langle8\rangle=\langle\gcd(8,12)\rangle=\langle4\rangle$ → 최소 아이디얼 $\mathbb{Z}_{10}\times\langle4\rangle$. $S\cong R/\ker\phi$이고 $\ker\phi$는 이 아이디얼을 **포함**하는 아이디얼 → $\mathbb{Z}_{10}\times\langle4\rangle,\ \mathbb{Z}_{10}\times\langle2\rangle,\ R$ → $S\cong\mathbb{Z}_4,\ \mathbb{Z}_2,\ \{0\}$.`,
  flow:[
    {k:'thm',  t:'직적의 아이디얼 = I × J', d:'(3,8) ∈ I×J ⟺ 3∈I, 8∈J'},
    {k:'calc', t:'최소: I = ⟨3⟩ = ℤ₁₀ (3은 단원), J = ⟨8⟩ = ⟨4⟩', d:'→ ℤ₁₀ × ⟨4⟩'},
    {k:'thm',  t:'전사 준동형 → S ≅ R / ker φ', d:'ker φ ⊇ ℤ₁₀ × ⟨4⟩'},
    {k:'calc', t:'⟨4⟩를 포함하는 ℤ₁₂ 아이디얼: ⟨4⟩, ⟨2⟩, ℤ₁₂', d:'잉여: ℤ₄, ℤ₂, {0}'},
    {k:'goal', t:'ℤ₁₀×⟨4⟩;  S ≅ ℤ₄, ℤ₂, {0}', d:''}
  ],
  concepts:[C.ring, C.prodideal, C.ringhom, C.quotient],
  methods:[
    {name:'성분별 + 동형정리', steps:[
      {t:'가장 작은 아이디얼',
       b:R`주어진 정리에 의하여 $R$의 아이디얼은 $I\times J$ 꼴이고, $(3,8)\in I\times J$인 것은 $3\in I$, $8\in J$인 것과 동치이다. 따라서 가장 작은 것은 $I=\langle3\rangle$, $J=\langle8\rangle$일 때이다. $\gcd(3,10)=1$이므로 3은 $\mathbb{Z}_{10}$의 단원이고 $\langle3\rangle=\mathbb{Z}_{10}$이다. 또 $\langle8\rangle=\langle\gcd(8,12)\rangle=\langle4\rangle=\{0,4,8\}$이다. 그러므로 구하는 아이디얼은
$$\mathbb{Z}_{10}\times\langle4\rangle$$이다.`,
       why:R`단원을 포함한 아이디얼은 전체가 돼요($1=3\cdot7$이 들어가니까). $\mathbb{Z}_n$에서 $\langle a\rangle$는 $\gcd(a,n)$의 배수 전체예요.`},
      {t:R`$S$의 후보`,
       b:R`$\phi$가 전사이므로 제1 동형정리에 의하여 $S\cong R/\ker\phi$이다. $(3,8)\in\ker\phi$이고 핵은 아이디얼이므로 $\ker\phi\supseteq\mathbb{Z}_{10}\times\langle4\rangle$이다. 따라서 $\ker\phi=\mathbb{Z}_{10}\times J'$ ($J'\supseteq\langle4\rangle$)이고, $J'$은 $\langle4\rangle$, $\langle2\rangle$, $\mathbb{Z}_{12}$ 중 하나이다.`},
      {t:'잉여환 계산',
       b:R`$R/(\mathbb{Z}_{10}\times J')\cong\mathbb{Z}_{12}/J'$이므로 $J'=\langle4\rangle$이면 $S\cong\mathbb{Z}_4$, $J'=\langle2\rangle$이면 $S\cong\mathbb{Z}_2$, $J'=\mathbb{Z}_{12}$이면 $S\cong\{0\}$(영환)이다. 이들은 원소의 개수가 4, 2, 1로 서로 다르므로 서로 동형이 아니며, 각각은 사영사상으로 실제로 얻어진다.`}
    ]}
  ],
  answer:R`최소 아이디얼 $\mathbb{Z}_{10}\times\langle4\rangle$; $\ S\cong\mathbb{Z}_4,\ \mathbb{Z}_2,\ \{0\}$`,
  half:[R`**$\langle3\rangle=\mathbb{Z}_{10}$, $\langle8\rangle=\langle4\rangle$** 근거(단원, gcd).`, R`**$S\cong R/\ker\phi$, $\ker\supseteq\mathbb{Z}_{10}\times\langle4\rangle$** → 세 가지.`],
  traps:[R`$\langle3\rangle$을 $\{0,3,6,9\}$처럼 쓰는 실수. $\mathbb{Z}_{10}$에서는 3이 단원이라 전체예요.`, R`영환 $\{0\}$을 빠뜨리기 쉬워요(핵이 $R$ 전체인 경우).`]
},

// ═══════════════════════════════════════
'2022b9': {
  kind:'서술형',
  title:R`$\psi(a,b)=(a,a,b_{2^n},b_5)$의 상 $\mathrm{Im}(\psi)$의 단원이 $2^7$개인 $n$`,
  problem:R`정수 $b$를 자연수 $m$으로 나눈 나머지를 $b_m$이라고 할 때, 자연수 $n$에 대하여 환 준동형사상(ring homomorphism)
$$\psi:\mathbb{Z}\times\mathbb{Z}\to\mathbb{Z}\times\mathbb{Z}\times\mathbb{Z}_{2^n}\times\mathbb{Z}_5$$를 $\psi(a,b)=(a,a,b_{2^n},b_5)$로 정의하자. $\psi$의 상(치역, image) $\mathrm{Im}(\psi)$의 단원(unit, unit element)의 개수가 $2^7$인 자연수 $n$을 풀이 과정과 함께 쓰시오. (단, $\mathbb{Z}$는 정수환이고 $\mathbb{Z}\times\mathbb{Z}$와 $\mathbb{Z}\times\mathbb{Z}\times\mathbb{Z}_{2^n}\times\mathbb{Z}_5$는 환의 직접곱(직적, 직합, direct product, external direct sum)이다.) [4점]`,
  idea: R`상은 $\{(a,a,c,d)\}$: 앞 두 칸은 같은 정수(대각선 $\mathbb{Z}$), 뒤 두 칸은 중국인의 나머지 정리로 **모든 쌍**이 나와요. 그래서 $\mathrm{Im}\cong\mathbb{Z}\times\mathbb{Z}_{2^n}\times\mathbb{Z}_5$. 단원 개수 $=2\times2^{n-1}\times4=2^{n+2}=2^7$ → $n=5$.`,
  flow:[
    {k:'thm',  t:'b ↦ (b mod 2ⁿ, b mod 5) 전사', d:'중국인의 나머지 정리 (2ⁿ과 5 서로소)'},
    {k:'calc', t:'Im ψ = {(a,a,c,d)} ≅ ℤ × ℤ_(2ⁿ) × ℤ₅', d:''},
    {k:'thm',  t:'직적의 단원 = 성분별 단원', d:'ℤ*: ±1 (2개), ℤ_(2ⁿ)*: 2ⁿ⁻¹개, ℤ₅*: 4개'},
    {k:'calc', t:'2 · 2ⁿ⁻¹ · 4 = 2ⁿ⁺² = 2⁷', d:''},
    {k:'goal', t:'n = 5', d:''}
  ],
  concepts:[C.ringhom, C.crt, C.prodideal, C.unitgrp],
  methods:[
    {name:'상의 구조 → 단원 세기', steps:[
      {t:'상의 모양',
       b:R`$\psi(a,b)=(a,a,b_{2^n},b_5)$에서 처음 두 성분은 항상 같고, $a$는 모든 정수를 지난다. $\gcd(2^n,5)=1$이므로 중국인의 나머지 정리에 의하여 $b\mapsto(b_{2^n},b_5)$는 $\mathbb{Z}_{2^n}\times\mathbb{Z}_5$ 위로의 전사이다. 따라서
$$\mathrm{Im}(\psi)=\{(a,a,c,d)\mid a\in\mathbb{Z},\ c\in\mathbb{Z}_{2^n},\ d\in\mathbb{Z}_5\}\cong\mathbb{Z}\times\mathbb{Z}_{2^n}\times\mathbb{Z}_5$$이다.`,
       why:R`직적의 단원은 성분마다 단원이면 돼요. 그래서 상이 어떤 환들의 직적인지 먼저 알아야 단원 개수를 셀 수 있어요.`},
      {t:'단원',
       b:R`$\mathrm{Im}(\psi)$의 곱셈 항등원은 $(1,1,1,1)$이므로 $(a,a,c,d)$가 단원인 것은 $a$, $c$, $d$가 각각 단원인 것과 동치이다. $a\in\mathbb{Z}$의 단원은 $\pm1$의 2개, $c\in\mathbb{Z}_{2^n}$의 단원은 홀수로 $\varphi(2^n)=2^{n-1}$개, $d\in\mathbb{Z}_5$의 단원은 4개이다. 따라서 단원의 개수는
$$2\cdot2^{n-1}\cdot4=2^{n+2}$$이다.`},
      {t:'답',
       b:R`$2^{n+2}=2^7$이므로 $n=5$이다.`}
    ]}
  ],
  answer:R`$n=5$`,
  half:[R`**$\mathrm{Im}\cong\mathbb{Z}\times\mathbb{Z}_{2^n}\times\mathbb{Z}_5$** (CRT로 전사 근거).`, R`**$2\cdot2^{n-1}\cdot4=2^{n+2}$** → $n=5$.`],
  traps:[
    R`예전 앱 해설은 $n=3$으로 **틀려** 있었어요. $n=5$일 때 $2\cdot16\cdot4=128=2^7$ ✓, $n=3$이면 $2\cdot4\cdot4=32=2^5$.`,
    R`앞의 두 $\mathbb{Z}$를 따로 세서 $2\times2$로 하면 틀려요. 두 칸이 같은 $a$라 한 번만 세요.`,
    R`$\varphi(2^n)$을 $2^n$이나 $2^n-1$로 쓰지 않기.`
  ]
},

// ═══════════════════════════════════════
'2020a10': {
  kind:'서술형',
  title:R`$\alpha=\sqrt{2-\sqrt2}$ 대입 사상의 핵 $\langle p\rangle$, $\mathbb{Q}[x]/K$에서 $(x-2)+K$의 역원`,
  problem:R`실수체 $\mathbb{R}$의 원소 $\alpha=\sqrt{2-\sqrt2}$에 대하여 환준동형사상(ring homomorphism) $\varphi_\alpha:\mathbb{Q}[x]\to\mathbb{R}$를 $\varphi_\alpha(f(x))=f(\alpha)$로 정의하자. 사상 $\varphi_\alpha$의 핵(kernel)을 $K$라 할 때, $K=\langle p(x)\rangle$를 만족하는 최고차항의 계수가 1인 기약다항식(irreducible polynomial) $p(x)$를 풀이 과정과 함께 쓰시오.
또한 잉여환(상환, factor ring, quotient ring) $\mathbb{Q}[x]/K$의 원소 $(x-2)+K$의 곱셈에 대한 역원을 $g(x)+K$라 할 때, $\deg g(x)<\deg p(x)$인 다항식 $g(x)$를 풀이 과정과 함께 쓰시오. (단, $\mathbb{Q}[x]$는 유리수체 $\mathbb{Q}$ 위의 다항식환이고, $\deg h(x)$는 다항식 $h(x)$의 차수이다.) [4점]`,
  idea: R`핵 = $\alpha$의 최소다항식. $\alpha^2=2-\sqrt2$ → $(\alpha^2-2)^2=2$ → $p=x^4-4x^2+2$ (아이젠슈타인 $p=2$). 역원은 **나눗셈**: $p(x)=(x-2)(x^3+2x^2)+2$ → $(x-2)\cdot\left(-\frac{x^3+2x^2}2\right)\equiv1$.`,
  flow:[
    {k:'calc', t:'(α² − 2)² = 2', d:'α⁴ − 4α² + 2 = 0'},
    {k:'thm',  t:'아이젠슈타인 (p=2) → 기약', d:'K = ⟨x⁴ − 4x² + 2⟩'},
    {k:'calc', t:'p(x) = (x−2)(x³+2x²) + 2', d:'p(2) = 2'},
    {k:'thm',  t:'p ≡ 0 이므로', d:'(x−2)(x³+2x²) ≡ −2'},
    {k:'goal', t:'g = −½x³ − x²', d:''}
  ],
  concepts:[C.ringhom, C.minpoly, C.eisen, C.quotient, C.polyinv],
  methods:[
    {name:'최소다항식 + 나눗셈', steps:[
      {t:R`$p(x)$`,
       b:R`$\alpha^2=2-\sqrt2$이므로 $\alpha^2-2=-\sqrt2$이고, 양변을 제곱하면 $(\alpha^2-2)^2=2$, 즉 $\alpha^4-4\alpha^2+2=0$이다. $x^4-4x^2+2$는 $p=2$에 대하여 최고차 계수 1은 짝수가 아니고, 나머지 계수 $-4,2$는 짝수이며, $4\nmid2$이므로 아이젠슈타인 판정법에 의하여 기약이다. 핵 $K$는 $\alpha$를 근으로 갖는 유리계수 다항식 전체이므로 $K=\langle\mathrm{irr}(\alpha,\mathbb{Q})\rangle$이고
$$p(x)=x^4-4x^2+2$$이다.`},
      {t:R`$p$를 $x-2$로 나누기`,
       b:R`$p(2)=16-16+2=2$이므로 $p(x)=(x-2)q(x)+2$로 쓸 수 있고, 이때
$$q(x)=\frac{x^4-4x^2}{x-2}=\frac{x^2(x-2)(x+2)}{x-2}=x^3+2x^2$$이다.`},
      {t:'역원',
       b:R`잉여환 $\mathbb{Q}[x]/K$에서 $\bar p=\bar0$이므로 $(x-2)(x^3+2x^2)\equiv-2$이다. 양변을 $-2$로 나누면
$$(x-2)\cdot\left(-\tfrac12x^3-x^2\right)\equiv1$$이므로 $\overline{x-2}$의 역원은 $\overline{g(x)}$, $g(x)=-\tfrac12x^3-x^2$이다. (검산: $(x-2)g=-\frac12x^4+2x^2$에 $x^4\equiv4x^2-2$를 대입하면 $-2x^2+1+2x^2=1$이다.)`,
       why:R`1차식의 역원은 "나머지 정리"로 한 번에 나와요. 일반적인 경우는 유클리드 호제법을 써요.`}
    ]}
  ],
  answer:R`$p(x)=x^4-4x^2+2$, $\ g(x)=-\dfrac12x^3-x^2$`,
  half:[R`**$p=x^4-4x^2+2$ + 기약 근거(아이젠슈타인)**.`, R`**$p=(x-2)(x^3+2x^2)+2$** → 역원 + **검산 한 줄**.`],
  traps:[
    R`예전 앱 해설은 $g=-\frac12x^3-x^2+4$로 **틀려** 있었어요. 그 식은 $(x-2)g\equiv4x-7$이 되어 1이 아니에요.`,
    R`$p=x^2-2+\sqrt2$처럼 $\mathbb{Q}$ 밖의 계수를 쓰면 안 돼요.`
  ]
},

// ═══════════════════════════════════════
'2019a2': {
  kind:'기입형',
  title:R`$\mathbb{Z}_7[x]/\langle x^2-x\rangle$의 단원 개수`,
  problem:R`$\mathbb{Z}_7[x]$는 유한체(finite field) $\mathbb{Z}_7$ 위의 다항식환(polynomial ring)이다. $\mathbb{Z}_7[x]$의 주 아이디얼(단항이데알, principal ideal) $I=\langle x^2-x\rangle$에 대하여 잉여환(상환, factor ring, quotient ring) $\mathbb{Z}_7[x]/I$의 단원(unit, unit element)의 개수를 구하시오. [2점]`,
  idea: R`$x^2-x=x(x-1)$, 서로소 → 중국인의 나머지 정리로 $\mathbb{Z}_7\times\mathbb{Z}_7$. 단원은 두 성분 모두 0이 아닌 것 → $6\times6=36$.`,
  flow:[
    {k:'calc', t:'x² − x = x(x−1)', d:'서로소'},
    {k:'thm',  t:'CRT', d:'ℤ₇[x]/I ≅ ℤ₇ × ℤ₇ (f ↦ (f(0), f(1)))'},
    {k:'thm',  t:'단원 = 성분별 단원', d:'6 × 6'},
    {k:'goal', t:'36', d:''}
  ],
  concepts:[C.quotient, C.crt, C.prodideal, C.quotsize],
  methods:[
    {name:'CRT', steps:[
      {t:'분해', b:R`$x^2-x=x(x-1)$이고 $x$와 $x-1$은 서로소이므로, 중국인의 나머지 정리에 의하여 $\overline{a+bx}\mapsto(f(0),f(1))=(a,a+b)$는 동형사상 $\mathbb{Z}_7[x]/I\cong\mathbb{Z}_7\times\mathbb{Z}_7$이다.`},
      {t:'단원', b:R`$(u,v)\in\mathbb{Z}_7\times\mathbb{Z}_7$이 단원인 것은 $u\ne0$이고 $v\ne0$인 것과 동치이다. 따라서 단원의 개수는 $6\times6=36$이다.`}
    ]},
    {name:'직접 세기', steps:[
      {t:R`$a+bx$가 단원일 조건`,
       b:R`$\overline{a+bx}$가 단원인 것은 $a+bx$가 $x(x-1)$과 서로소인 것, 즉 $x=0$과 $x=1$에서의 값이 0이 아닌 것과 동치이다. 따라서 조건은 $a\ne0$, $a+b\ne0$이다. $a$는 6가지이고, 각 $a$에 대하여 $a+b\ne0$인 $b$가 6가지이므로 단원은 $36$개이다.`,
       why:R`49개 원소 중 영인자를 빼는 셈이에요. $\gcd(h,f)=1$ ⟺ 단원.`}
    ]}
  ],
  answer:'$36$',
  check:[R`전체 원소 49개 중 단원 36개, 나머지 13개는 0 또는 영인자.`],
  traps:[R`$\mathbb{Z}_7[x]/I$를 체로 착각해 48개라고 하면 틀려요($x^2-x$는 기약이 아님).`]
},

// ═══════════════════════════════════════
'2018a14': {
  kind:'서술형',
  title:R`$\mathbb{Z}_5[x]$에서 $|\mathbb{Z}_5[x]/I|=25$, 극대 아이디얼 2개인 아이디얼 $I$의 개수`,
  problem:R`다음 두 조건을 만족시키는 유한체(finite field) $\mathbb{Z}_5$ 위의 다항식환(polynomial ring) $\mathbb{Z}_5[x]$의 아이디얼(ideal) $I$의 개수를 풀이 과정과 함께 쓰시오. [4점]
(가) 잉여환(factor ring, quotient ring) $\mathbb{Z}_5[x]/I$의 위수(order)는 $25$이다.
(나) $\mathbb{Z}_5[x]/I$의 극대 아이디얼(maximal ideal)의 개수는 $2$이다.`,
  idea: R`$\mathbb{Z}_5[x]$의 아이디얼은 $\langle f\rangle$ ($f$ monic). 위수 $5^{\deg f}=25$ → 2차. 극대 아이디얼 = $f$의 **서로 다른 기약인수** 개수 = 2 → $f=(x-a)(x-b)$, $a\ne b$ → $\binom52=10$.`,
  flow:[
    {k:'thm',  t:'ℤ₅[x]는 PID', d:'I = ⟨f⟩, f monic'},
    {k:'calc', t:'|ℤ₅[x]/⟨f⟩| = 5^deg f = 25', d:'deg f = 2'},
    {k:'thm',  t:'극대 아이디얼 ↔ 서로 다른 기약인수', d:'대응정리'},
    {k:'calc', t:'2차 monic, 서로 다른 1차 인수 2개', d:'(x−a)(x−b), a≠b → C(5,2)'},
    {k:'goal', t:'10', d:''}
  ],
  concepts:[C.quotient, C.quotsize, C.maximal, C.crt],
  methods:[
    {name:'인수분해 유형 분류', steps:[
      {t:'2차 monic의 유형',
       b:R`$\mathbb{Z}_5[x]$는 PID이므로 $I=\langle f\rangle$ ($f$는 최고차 계수 1)로 쓸 수 있고, $|\mathbb{Z}_5[x]/I|=5^{\deg f}=25$이므로 $\deg f=2$이다. 이러한 $f$는 25개이며 다음 세 유형으로 나뉜다. $\mathbb{Z}_5[x]/\langle f\rangle$의 극대 아이디얼은 $f$의 서로 다른 기약인수 $p$에 대한 $\langle p\rangle/\langle f\rangle$이다.
$f=(x-a)^2$인 경우(5개): 기약인수가 1개이므로 극대 아이디얼은 1개이다.
$f=(x-a)(x-b)$, $a\ne b$인 경우($\binom52=10$개): 기약인수가 2개이므로 극대 아이디얼은 2개이다.
$f$가 기약인 경우(10개): 잉여환이 체이므로 극대 아이디얼은 $\{0\}$ 1개이다.`,
       why:R`대응정리로 $R/\langle f\rangle$의 극대 아이디얼 ↔ $\langle f\rangle$를 포함하는 극대 아이디얼 $\langle q\rangle$ ↔ $q\mid f$인 기약 $q$.`},
      {t:'답',
       b:R`조건 (나)를 만족하는 것은 $f$가 서로 다른 두 일차식의 곱인 경우이므로 구하는 아이디얼 $I$는 **10개**이다. (검산: $5+10+10=25$로 최고차 계수 1인 이차식 전체의 개수와 일치한다.)`}
    ]}
  ],
  answer:'$10$',
  half:[R`**$I=\langle f\rangle$, $\deg f=2$** (위수 조건).`, R`**극대 아이디얼 개수 = 서로 다른 기약인수 개수** → $\binom52=10$.`],
  traps:[R`$(x-a)^2$도 인수가 "2개"처럼 보이지만 **서로 다른** 기약인수는 1개예요.`, R`monic이 아닌 $f$를 따로 세면 중복이에요($\langle cf\rangle=\langle f\rangle$).`]
},

// ═══════════════════════════════════════
'2024b6': {
  kind:'서술형',
  title:R`$\mathbb{Z}_n[x]/\langle x^2+ax+1-a\rangle$이 홀수 표수·위수 40 이하 정역인 $(n,a)$`,
  problem:R`다항식환(polynomial ring) $\mathbb{Z}_n[x]$의 주 아이디얼(principal ideal) $I=\langle x^2+ax+1-a\rangle$에 대하여 잉여환(상환, factor ring, quotient ring) $\mathbb{Z}_n[x]/I$가 홀수인 표수(특성, characteristic)를 갖고 위수(order)가 $40$ 이하인 정역(integral domain)이 되도록 하는 정수의 순서쌍 $(n,a)$를 풀이 과정과 함께 모두 쓰시오. (단, $0\le a<n$이다.) [4점]`,
  idea: R`위수 $=n^2\le40$ → $n\le6$, 표수 $=n$ 홀수 → $n\in\{3,5\}$ (1은 정역이 아님). 유한 정역 = 체 → $f$가 $\mathbb{Z}_n$ 위 기약 = **근이 없음**. $f(1)=2\ne0$은 항상 성립하니 나머지 값만 확인 → $(3,0),(3,2),(5,2),(5,3),(5,4)$.`,
  flow:[
    {k:'thm',  t:'표수 = n, 위수 = n²', d:'n 홀수, n² ≤ 40 → n ∈ {3, 5}'},
    {k:'thm',  t:'유한 정역 = 체', d:'n 소수 ✓, f가 기약 ⟺ 근 없음 (2차)'},
    {k:'calc', t:'n = 3: a = 0, 2 기약 (a = 1이면 x² + x)', d:''},
    {k:'calc', t:'n = 5: 판별식 a² + 4a − 4가 비잉여(2,3)인 a = 2, 3, 4', d:''},
    {k:'goal', t:'(3,0), (3,2), (5,2), (5,3), (5,4)', d:''}
  ],
  concepts:[C.quotient, C.quotsize, C.charprod, C.domainfield],
  methods:[
    {name:'범위 좁히기 + 근 확인', steps:[
      {t:R`$n$의 후보`,
       b:R`$\mathbb{Z}_n[x]/I$의 원소는 $\overline{c+dx}$ ($c,d\in\mathbb{Z}_n$) 꼴이므로 위수는 $n^2$이고 표수는 $n$이다. $n$이 홀수이고 $n^2\le40$이므로 $n\in\{1,3,5\}$이다. $n=1$이면 영환이므로 정역이 아니고, 따라서 $n\in\{3,5\}$이다.`},
      {t:'정역 조건',
       b:R`유한 정역은 체이므로 $\mathbb{Z}_n[x]/I$가 정역인 것은 $f(x)=x^2+ax+1-a$가 $\mathbb{Z}_n$ 위에서 기약인 것과 동치이고, $f$는 이차식이므로 이는 $f$가 $\mathbb{Z}_n$에서 근을 갖지 않는 것과 동치이다. (참고로 $f(1)=2\ne0$은 항상 성립한다.)`,
       why:R`2·3차 다항식은 쪼개지면 반드시 1차 인수가 생기니까 "근이 없으면 기약"이 성립해요(4차부터는 안 됨).`},
      {t:R`$n=3$`,
       b:R`$n=3$일 때를 조사한다. $a=0$이면 $f=x^2+1$이고 $f(0)=1$, $f(2)=5\equiv2$이므로 근이 없다. $a=1$이면 $f=x^2+x=x(x+1)$이므로 기약이 아니다. $a=2$이면 $f=x^2+2x+2$이고 $f(0)=2$, $f(2)=10\equiv1$이므로 근이 없다. 따라서 $(n,a)=(3,0),(3,2)$이다.`},
      {t:R`$n=5$`,
       b:R`$n=5$일 때 판별식은 $D=a^2-4(1-a)=a^2+4a-4$이고, 법 5의 제곱수는 $\{0,1,4\}$이다. $a=0$이면 $D=-4\equiv1$로 제곱수이므로 근이 있다. $a=1$이면 $f=x^2+x$로 기약이 아니다. $a=2,3,4$이면 $D=8\equiv3$, $17\equiv2$, $28\equiv3$으로 제곱수가 아니므로 근이 없다. 따라서 $(n,a)=(5,2),(5,3),(5,4)$이고, 구하는 순서쌍은 $(3,0),(3,2),(5,2),(5,3),(5,4)$이다.`,
       why:R`mod 5(홀수 소수)에서는 근의 공식이 그대로 써져서, 판별식이 제곱수인지로 근의 존재를 판단해요.`}
    ]}
  ],
  answer:R`$(3,0),\ (3,2),\ (5,2),\ (5,3),\ (5,4)$`,
  half:[R`**위수 $n^2$, 표수 $n$ → $n\in\{3,5\}$** 근거.`, R`**정역 = 체 = 기약 = 근 없음** + 경우별 확인.`],
  traps:[R`$n=1$(영환)을 포함하지 않기.`, R`$a=0,n=5$: $x^2+1$은 $2^2+1=5\equiv0$이라 근이 있어요.`]
},

// ═══════════════════════════════════════
'2023b6': {
  kind:'서술형',
  title:R`$\mathbb{Z}[i]$에서 $1-3i$, $3-4i$를 포함하는 최소 아이디얼 $I$: $\min\nu(\eta)$와 $\mathbb{Z}[i]/I$의 표수`,
  problem:R`가우스 정수환(ring of Gaussian integers) $\mathbb{Z}[i]=\{a+bi\mid a,b\in\mathbb{Z}\}$는 유클리드 노름(Euclidean norm)이 $\nu(a+bi)=a^2+b^2$인 유클리드 정역(Euclidean domain)이다. $\alpha=1-3i$와 $\beta=3-4i$를 포함하는 $\mathbb{Z}[i]$의 가장 작은 아이디얼(이데알, ideal)을 $I$라 하자. $\eta\ne0$인 $\eta\in I$에 대하여 $\nu(\eta)$의 최솟값과 잉여환(상환, factor ring, quotient ring) $\mathbb{Z}[i]/I$의 표수(characteristic)를 각각 풀이 과정과 함께 쓰시오. (단, $i=\sqrt{-1}$이다.) [4점]`,
  idea: R`유클리드 정역이라 $I=\langle\alpha,\beta\rangle=\langle\gcd(\alpha,\beta)\rangle$. 노름 $10=2\cdot5$, $25=5^2$ → 공통 인수의 노름은 5. 실제로 $\alpha=(1+i)\cdot(-(1+2i))$, $\beta=(2-i)^2$, 그리고 $1+2i=i(2-i)$ → $\gcd=2-i$. 최소 노름 **5**, $\mathbb{Z}[i]/\langle2-i\rangle\cong\mathbb{Z}_5$ → 표수 **5**.`,
  flow:[
    {k:'thm',  t:'유클리드 정역 → I = ⟨gcd(α,β)⟩', d:''},
    {k:'calc', t:'ν(α) = 10, ν(β) = 25', d:'gcd의 노름 | gcd(10,25) = 5'},
    {k:'calc', t:'α = (1+i)(−1−2i), β = (2−i)², 1+2i = i(2−i)', d:'gcd = 2−i'},
    {k:'thm',  t:'I = ⟨2−i⟩의 최소 노름 원소 = 생성원', d:'min ν = 5'},
    {k:'calc', t:'ℤ[i]/⟨2−i⟩: i ≡ 2 → 5 ≡ 0', d:'≅ ℤ₅, 표수 5'},
    {k:'goal', t:'5, 5', d:''}
  ],
  concepts:[C.gauss, C.ring, C.quotient, C.charprod],
  methods:[
    {name:'gcd 찾기', steps:[
      {t:R`$I=\langle\gcd(\alpha,\beta)\rangle$`,
       b:R`유클리드 정역은 주 아이디얼 정역이므로 $I=\langle\alpha,\beta\rangle=\langle\delta\rangle$, $\delta=\gcd(\alpha,\beta)$이다. $\nu(\alpha)=1+9=10$, $\nu(\beta)=9+16=25$이고 $\delta\mid\alpha$, $\delta\mid\beta$이므로 $\nu(\delta)\mid\gcd(10,25)=5$, 즉 $\nu(\delta)\in\{1,5\}$이다.`},
      {t:'인수분해',
       b:R`$\alpha=1-3i=(1+i)(-1-2i)$이고 $\beta=3-4i=(2-i)^2$이다. 또 $-1-2i=-i(2-i)$이므로 $2-i$는 $\alpha$와 $\beta$의 공약수이다. $\nu(2-i)=5$이므로 $\nu(\delta)=5$이고 $\delta=2-i$ (단원배 차이 제외)이다.`,
       why:R`노름 5인 가우스 소수는 $\pm(2\pm i)$, $\pm(1\pm2i)$ 등 8개뿐이고 서로 단원배이거나 켤레예요. 어느 것이 공통인지 직접 나눠 보면 돼요.`},
      {t:R`최소 노름`,
       b:R`$\eta\in I$, $\eta\ne0$이면 $\eta=\delta\gamma$ ($\gamma\ne0$)이므로 $\nu(\eta)=5\nu(\gamma)\ge5$이고, 등호는 $\eta=\delta$일 때 성립한다. 따라서 $\nu(\eta)$의 최솟값은 **5**이다.`},
      {t:'표수',
       b:R`$\mathbb{Z}[i]/\langle2-i\rangle$에서 $i\equiv2$이므로 $-1=i^2\equiv4$, 즉 $5\equiv0$이다. 또 이 잉여환의 원소 개수는 $\nu(2-i)=5$이므로 $\mathbb{Z}[i]/I\cong\mathbb{Z}_5$이고, 표수는 **5**이다.`}
    ]}
  ],
  answer:R`$\min\nu(\eta)=5$, 표수 $5$`,
  half:[R`**$I=\langle\gcd\rangle$, 노름 $\gcd(10,25)$로 후보 1 또는 5**.`, R`**$2-i$가 공통 인수임을 인수분해로** + **$\mathbb{Z}_5$ → 표수 5**.`],
  traps:[R`노름이 1일 수도 있는지(서로소) 확인을 빼먹지 않기. 직접 인수분해로 5를 확정해야 해요.`, R`표수를 노름의 최솟값과 우연히 같다고만 쓰지 말고 $5\equiv0$ 근거를 쓰세요.`]
},

// ═══════════════════════════════════════
'2017a3': {
  kind:'기입형',
  title:R`$\mathbb{Z}_{60}$의 잉여환인 모든 체의 직접곱 $R$의 표수`,
  problem:R`환 $\mathbb{Z}_{60}$의 잉여환(factor ring, quotient ring)으로 나타내어지는 모든 체(field)의 직접곱(직적, direct product)을 $R$이라 하자. 환 $R$의 표수(characteristic)를 구하시오. [2점]`,
  idea: R`$\mathbb{Z}_{60}/\langle d\rangle\cong\mathbb{Z}_d$가 체 ⟺ $d$가 소수 → $d=2,3,5$. $R=\mathbb{Z}_2\times\mathbb{Z}_3\times\mathbb{Z}_5$, 표수 $=\mathrm{lcm}(2,3,5)=30$.`,
  flow:[
    {k:'thm',  t:'ℤ₆₀의 잉여환 = ℤ_d (d | 60)', d:''},
    {k:'thm',  t:'ℤ_d 체 ⟺ d 소수', d:'d = 2, 3, 5'},
    {k:'thm',  t:'직적 표수 = lcm', d:'lcm(2,3,5) = 30'},
    {k:'goal', t:'30', d:''}
  ],
  concepts:[C.quotient, C.maximal, C.charprod, C.domainfield],
  methods:[
    {name:'극대 아이디얼', steps:[
      {t:'체가 되는 잉여환', b:R`$\mathbb{Z}_{60}$의 아이디얼은 $d\mid60$에 대한 $\langle d\rangle$이고 그 잉여환은 $\mathbb{Z}_d$이다. $\mathbb{Z}_d$가 체인 것은 $d$가 소수인 것과 동치이므로, $60=2^2\cdot3\cdot5$에서 $d=2,3,5$이다.`,
       why:R`유한환은 정역이면 곧 체예요. 그래서 '체가 될 조건'을 '기약다항식 + 소수 법'으로 바꿔서 판단해요.`},
      {t:'표수', b:R`따라서 $R=\mathbb{Z}_2\times\mathbb{Z}_3\times\mathbb{Z}_5$이고, 직적의 표수는 각 성분 표수의 최소공배수이므로 $R$의 표수는 $\mathrm{lcm}(2,3,5)=30$이다.`}
    ]}
  ],
  answer:'$30$',
  check:[R`$\mathbb{Z}_4$는 체가 아니라 빠지는지 확인(2는 한 번만).`],
  traps:[R`표수를 곱 $2\cdot3\cdot5$로 계산해도 30이지만 원리는 lcm이에요. (예: $\mathbb{Z}_2\times\mathbb{Z}_4$면 4)`, R`$\mathbb{Z}_{60}$ 자체를 포함하지 않기(체가 아님).`]
},

// ═══════════════════════════════════════
'2014a3': {
  kind:'서술형',
  title:R`[서술형 3번] $\mathbb{Z}_{2014}[x]$에서 $x^2-14$가 두 일차식의 곱이 아님을 증명`,
  problem:R`(2014학년도 전공A 서술형 3번) 다항식환 $\mathbb{Z}_{2014}[x]$에서 $f(x)=x^2-14$를 두 일차식의 곱
$$f(x)=(ax+b)(cx+d)$$로 나타낼 수 없음을 증명하시오. [4점]`,
  idea: R`$2014=2\cdot19\cdot53$이라 $\mathbb{Z}_{2014}$는 정역이 아니어서 직접 다루기 어려워요. **법 19로 내리면** 체 $\mathbb{Z}_{19}$ 위의 문제가 되고, 거기서 $x^2-14$가 쪼개진다면 14가 제곱수여야 하는데, 14는 mod 19 이차잉여가 **아니라** 모순.`,
  flow:[
    {k:'calc', t:'2014 = 2·19·53', d:'법 19로 내리는 준동형 ℤ₂₀₁₄[x] → ℤ₁₉[x]'},
    {k:'calc', t:'최고차 비교: ac = 1 → ā, c̄ ≠ 0', d:'ℤ₁₉에서 x² − 14가 근 −b̄/ā를 가짐'},
    {k:'thm',  t:'르장드르 기호', d:'(14/19) = (2/19)(7/19) = (−1)(1) = −1'},
    {k:'goal', t:'모순 → 분해 불가능', d:''}
  ],
  concepts:[C.reduce, C.legendreC, C.domainfield],
  methods:[
    {name:'법 19로 내리기', steps:[
      {t:'귀류법 가정',
       b:R`$x^2-14=(ax+b)(cx+d)$로 나타낼 수 있다고 가정하자. 최고차항의 계수를 비교하면 $ac\equiv1\pmod{2014}$이다.`},
      {t:'법 19로 내림',
       b:R`$19\mid2014$이므로 각 계수를 법 19로 보내는 사상 $\mathbb{Z}_{2014}[x]\to\mathbb{Z}_{19}[x]$는 환 준동형사상이다. 이를 적용하면 $\mathbb{Z}_{19}[x]$에서
$$x^2-14=(\bar ax+\bar b)(\bar cx+\bar d),\quad \bar a\bar c=1$$이다. $\bar a\ne0$이므로 $x_0=-\bar b\bar a^{-1}$은 $x_0^2\equiv14\pmod{19}$의 해이다.`,
       why:R`$\mathbb{Z}_{2014}$에는 영인자가 있어 "곱이 0이면 하나가 0"을 못 써요. 소수 법으로 내리면 체가 되어 그 논리를 쓸 수 있어요.`},
      {t:'14는 mod 19 비잉여',
       b:R`한편 $\left(\frac{14}{19}\right)=\left(\frac2{19}\right)\left(\frac7{19}\right)$이다. $19\equiv3\pmod8$이므로 $\left(\frac2{19}\right)=-1$이다. 19와 7은 모두 $3\pmod4$이므로 이차 상호법칙에 의하여
$$\left(\frac7{19}\right)=-\left(\frac{19}7\right)=-\left(\frac57\right)=-\left(\frac75\right)=-\left(\frac25\right)=-(-1)=1$$이다. 따라서 $\left(\frac{14}{19}\right)=-1$이고, 14는 법 19에 대한 이차잉여가 아니므로 모순이다. $\blacksquare$`},
      {t:'(검산) 제곱수 표',
       b:R`(검산) 법 19의 제곱수는 $1^2,\dots,9^2$의 나머지 $\{1,4,5,6,7,9,11,16,17\}$이고, 여기에 14는 없다.`}
    ]}
  ],
  answer:R`mod 19로 내리면 $x^2\equiv14\pmod{19}$의 해가 생기지만 14는 이차비잉여 → 모순 (증명)`,
  half:[R`**법 19로 내리는 준동형 + $\bar a\bar c=1$ → 근의 존재**.`, R`**$\left(\frac{14}{19}\right)=-1$** 계산(또는 제곱수 표).`],
  traps:[R`이 문제는 2014 전공A **서술형 3번**이에요(기입형 3번과 다름).`, R`$\mathbb{Z}_{2014}$에서 바로 "근이 있어야 한다"고 쓰면 안 돼요(정역이 아님). 소수 법으로 내리는 단계가 핵심.`, R`mod 2로 내리면 $x^2-14\equiv x^2=x\cdot x$로 쪼개져서 모순이 안 나와요. 19(또는 53)를 골라야 해요.`]
},

// ═══════════════════ 2012·2013 (1차 객관식·2차 서술형) ═══════════════════
'2013a17': {
  isNew:true, year:2013, type:'1차', cat:'group', pts:2, kind:'객관식',
  title:R`[1차 17번] $\ker(k\mapsto([k]_2,[k]_3))$, $G/Z(G)$ 순환 ⇒ 아벨, 위수 400 아벨군 개수`,
  problem:R`(2013학년도 1차 17번) 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 함수 $f:\mathbb{Z}\to\mathbb{Z}_2\times\mathbb{Z}_3$을 $f(k)=([k]_2,[k]_3)$으로 정의할 때, $\ker(f)=6\mathbb{Z}$이다. (단, $[k]_n$은 $\mathbb{Z}$에서 법 $n$에 대한 $k$의 합동류(congruence class)이고, $\ker(f)$는 $f$의 핵(kernel)이다.)
ㄴ. 군 $G$의 잉여군(quotient group, factor group) $G/Z(G)$가 순환군(cyclic group)이면 $G$는 아벨군(가환군)이다. (단, $Z(G)$는 $G$의 중심(center)이다.)
ㄷ. 위수(order)가 $400$인 아벨군 중에서 서로 동형이 아닌 것의 종류는 $8$가지이다.
① ㄱ　② ㄴ　③ ㄱ, ㄴ　④ ㄱ, ㄷ　⑤ ㄴ, ㄷ`,
  idea: R`ㄱ: 2의 배수이면서 3의 배수 = 6의 배수 → 참. ㄴ: 유명한 정리 → 참. ㄷ: $400=2^4\cdot5^2$ → 지수의 분할 수 $p(4)\cdot p(2)=5\cdot2=10$가지 → 거짓. 답 ③.`,
  flow:[
    {k:'calc', t:'ㄱ: [k]₂ = 0 이고 [k]₃ = 0', d:'2 | k, 3 | k ⇔ 6 | k → 참'},
    {k:'thm',  t:'ㄴ: G/Z(G) 순환 ⇒ G 아벨', d:'g = aⁱz 꼴로 써서 비교 → 참'},
    {k:'thm',  t:'ㄷ: 유한 아벨군 기본정리', d:'2⁴ → 5가지, 5² → 2가지 → 10 → 거짓'},
    {k:'goal', t:'③ ㄱ, ㄴ', d:''}
  ],
  concepts:[C.hom, C.zgcenter, C.abcls],
  methods:[
    {name:'보기 하나씩', steps:[
      {t:'ㄱ', b:R`$f(k)=([0]_2,[0]_3)$인 것은 $2\mid k$이고 $3\mid k$인 것, 즉 $6\mid k$인 것과 동치이다. 따라서 $\ker f=6\mathbb{Z}$이고 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`$G/Z(G)=\langle aZ(G)\rangle$라 하면 $G$의 모든 원소는 $a^iz$ ($z\in Z(G)$) 꼴이다. $g=a^iz$, $h=a^jw$라 하면 $z,w$는 모든 원소와 교환되므로
$$gh=a^iza^jw=a^{i+j}zw,\quad hg=a^jwa^iz=a^{i+j}wz$$이고 $gh=hg$이다. 따라서 $G$는 아벨군이고 ㄴ은 **참**이다.`,
       why:R`$a$의 거듭제곱끼리는 당연히 교환되고, 중심 원소는 누구와도 교환되니까 전부 교환돼요.`},
      {t:'ㄷ', b:R`$400=2^4\cdot5^2$이다. 유한 아벨군의 기본정리에 의하여 위수 $2^4$인 아벨군은 4의 분할 $4,\ 3{+}1,\ 2{+}2,\ 2{+}1{+}1,\ 1{+}1{+}1{+}1$에 대응하는 5가지, 위수 $5^2$인 아벨군은 $2,\ 1{+}1$에 대응하는 2가지이다. 따라서 위수 400인 아벨군은 $5\times2=10$가지이고 ㄷ은 **거짓**이다.`}
    ]}
  ],
  answer:'③ ㄱ, ㄴ',
  check:[R`분할 수: $p(1)=1,p(2)=2,p(3)=3,p(4)=5,p(5)=7$.`],
  traps:[R`ㄷ에서 지수를 더해 "약수 개수"로 세거나 $4\times2=8$로 계산하는 실수.`]
},

'2013a18': {
  isNew:true, year:2013, type:'1차', cat:'ring', pts:2, kind:'객관식',
  title:R`[1차 18번] $\mathbb{Z}_n$의 영인자, 정역의 표수, 아이젠슈타인 판정`,
  problem:R`(2013학년도 1차 18번) 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. 환 $\mathbb{Z}_n$의 $0$이 아닌 원소 $a$가 영인자(zero divisor)이면 $a$는 단원(unit)이 아니다.
ㄴ. 정역(integral domain) $R$의 표수(characteristic) $n$이 양수이면 $n$은 소수이다.
ㄷ. 다항식 $x^7+9x^4+3x^2-15x+12$는 $\mathbb{Q}[x]$에서 기약(irreducible)이다.
① ㄴ　② ㄱ, ㄴ　③ ㄱ, ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`세 개 다 참. ㄱ 영인자는 단원이 될 수 없어요(곱해서 0이 되는 짝이 있으면 역원을 곱해 모순). ㄴ $n=ab$이면 $(a\cdot1)(b\cdot1)=0$. ㄷ $p=3$ 아이젠슈타인. 답 ⑤.`,
  flow:[
    {k:'thm',  t:'ㄱ: ab = 0 (b ≠ 0)이고 a 단원이면', d:'b = a⁻¹ab = 0 모순 → 참'},
    {k:'thm',  t:'ㄴ: n = ab 이면 (a·1)(b·1) = 0', d:'정역이라 한쪽이 0 → n 최소성 모순 → 참'},
    {k:'thm',  t:'ㄷ: 아이젠슈타인 p = 3', d:'9, 3, −15, 12 ⋮ 3, 12 ⋮̸ 9 → 참'},
    {k:'goal', t:'⑤ ㄱ, ㄴ, ㄷ', d:''}
  ],
  concepts:[C.zerodiv, C.charac, C.eisen],
  methods:[
    {name:'보기 하나씩', steps:[
      {t:'ㄱ', b:R`$a\neq0$이 영인자이면 $ab=0$인 $b\neq0$이 존재한다. $a$가 단원이라면 $b=a^{-1}(ab)=a^{-1}\cdot0=0$이 되어 모순이다. 따라서 $a$는 단원이 아니고 ㄱ은 **참**이다. (이 논증은 임의의 환에서 성립한다.)`},
      {t:'ㄴ', b:R`표수 $n>0$이 합성수 $n=ab$ ($1<a,b<n$)라 가정하면 $0=n\cdot1=(a\cdot1)(b\cdot1)$이다. $R$이 정역이므로 $a\cdot1=0$ 또는 $b\cdot1=0$이고, 이는 표수가 $n$보다 작다는 뜻이므로 모순이다. 따라서 $n$은 소수이고 ㄴ은 **참**이다.`},
      {t:'ㄷ', b:R`$p=3$에 대하여 최고차 계수 $1$은 3의 배수가 아니고, 나머지 계수 $0,0,9,0,3,-15,12$는 모두 3의 배수이며, 상수항 $12$는 $9$의 배수가 아니다. 아이젠슈타인 판정법에 의하여 주어진 다항식은 $\mathbb{Q}[x]$에서 기약이고 ㄷ은 **참**이다.`,
       why:R`아이젠슈타인은 한 소수 $p$로 '최고차 빼고 모두 $p$의 배수, 상수항은 $p^2$의 배수 아님'만 확인하면 돼요. 근을 찾는 것보다 훨씬 빨라요.`}
    ]}
  ],
  answer:'⑤ ㄱ, ㄴ, ㄷ',
  check:[R`아이젠슈타인은 **상수항이 $p^2$로 안 나눠져야** 해요: $12/9$ ✗ → 조건 만족.`],
  traps:[R`ㄷ에서 계수가 0인 항($x^6,x^5,x^3$)도 "$p$의 배수"로 인정됨을 잊지 않기.`]
},

'2013a19': {
  isNew:true, year:2013, type:'1차', cat:'ring', pts:2, kind:'객관식',
  title:R`[1차 19번] $\varphi:\mathbb{Z}[\alpha]\to M_2(\mathbb{Z}_3)$, $\alpha=\frac{1+\sqrt5}2$의 핵과 상`,
  problem:R`(2013학년도 1차 19번) 실수 $\alpha=\dfrac{1+\sqrt5}{2}$일 때 환 $\mathbb{Z}[\alpha]=\{a+b\alpha\mid a,b\in\mathbb{Z}\}$와 행렬환 $M_2(\mathbb{Z}_3)$에 대하여 환준동형사상(ring homomorphism) $\varphi:\mathbb{Z}[\alpha]\to M_2(\mathbb{Z}_3)$을 다음과 같이 정의하자.
$$\varphi(a+b\alpha)=\begin{pmatrix}[a+b]_3&[b]_3\\ [b]_3&[a]_3\end{pmatrix}$$
(단, $[k]_3$은 $\mathbb{Z}$에서 법 3에 대한 $k$의 합동류이다.)
$\varphi$의 핵(kernel) $\ker(\varphi)$와 $\varphi$의 상(image) $\mathrm{im}(\varphi)$에 대하여 옳은 것은? (단, $\langle a\rangle$는 $a$로 생성되는 주아이디얼(principal ideal)이고, $F_n$은 위수가 $n$인 유한체이다.)
① $\ker(\varphi)=\langle3\rangle$이고, $\mathrm{im}(\varphi)$는 $F_9$와 환동형이다.
② $\ker(\varphi)=\langle3\rangle$이고, $\mathrm{im}(\varphi)$는 $\mathbb{Z}_3\times\mathbb{Z}_3$과 환동형이다.
③ $\ker(\varphi)=\langle9\rangle$이고, $\mathrm{im}(\varphi)$는 $F_{27}$과 환동형이다.
④ $\ker(\varphi)=\langle9\rangle$이고, $\mathrm{im}(\varphi)$는 $\mathbb{Z}_9\times\mathbb{Z}_3$과 환동형이다.
⑤ $\ker(\varphi)=\langle9\rangle$이고, $\mathrm{im}(\varphi)$는 $\mathbb{Z}_{27}$과 환동형이다.`,
  idea: R`영행렬 ⟺ $a,b$ 모두 3의 배수 → $\ker=3\mathbb{Z}[\alpha]=\langle3\rangle$. 상은 $\mathbb{Z}[\alpha]/\langle3\rangle\cong\mathbb{Z}_3[x]/\langle x^2-x-1\rangle$이고, $x^2-x-1$은 $\mathbb{Z}_3$에서 근이 없어 기약 → 원소 9개짜리 체 $F_9$. 답 ①.`,
  flow:[
    {k:'calc', t:'φ = O ⇔ b ≡ 0, a ≡ 0 (mod 3)', d:'ker = {3a′ + 3b′α} = ⟨3⟩'},
    {k:'thm',  t:'α² = α + 1 → ℤ[α] ≅ ℤ[x]/⟨x² − x − 1⟩', d:''},
    {k:'calc', t:'x² − x − 1 (mod 3): x = 0,1,2 → −1, −1, 1', d:'근 없음 → 기약'},
    {k:'thm',  t:'제1 동형정리: im ≅ ℤ[α]/⟨3⟩ ≅ ℤ₃[x]/⟨x² − x − 1⟩', d:'= F₉'},
    {k:'goal', t:'①', d:''}
  ],
  concepts:[C.ringhom, C.iso1, C.quotient, C.finite],
  methods:[
    {name:'동형정리', steps:[
      {t:'핵', b:R`$\varphi(a+b\alpha)=O$인 것은 $[b]_3=0$, $[a]_3=0$, 즉 $3\mid a$, $3\mid b$인 것과 동치이고, 이는 $a+b\alpha=3(a'+b'\alpha)$ 꼴인 것과 같다. 따라서 $\ker\varphi=\langle3\rangle$이다.`},
      {t:'상의 크기', b:R`$\varphi(a+b\alpha)$는 $([a]_3,[b]_3)$에 의해 결정되므로 상의 원소는 $3\times3=9$개이다.`},
      {t:'체인가?', b:R`$\alpha^2=\alpha+1$이므로 $\mathbb{Z}[\alpha]/\langle3\rangle\cong\mathbb{Z}_3[x]/\langle x^2-x-1\rangle$이다. $x^2-x-1$에 $x=0,1,2$를 대입하면 $2,2,1$로 근이 없으므로 이 이차식은 $\mathbb{Z}_3$ 위에서 기약이고, $\langle x^2-x-1\rangle$은 극대 아이디얼이다. 따라서 상은 원소가 9개인 **체**이다.`,
       why:R`2·3차식은 근이 없으면 기약이에요. 기약다항식으로 나눈 잉여환은 체예요.`}
    ]},
    {name:'행렬로 확인', steps:[
      {t:'영인자 없음 확인', b:R`$\varphi(\alpha)=\begin{pmatrix}1&1\\1&0\end{pmatrix}$의 행렬식은 $-1\neq0$이다. 상의 0이 아닌 원소 $\begin{pmatrix}a+b&b\\b&a\end{pmatrix}$의 행렬식 $a^2+ab-b^2$이 $(a,b)\neq(0,0)$인 8가지 경우에 모두 0이 아님을 확인하면, 상의 0이 아닌 원소는 모두 가역이므로 상은 체이다. 반면 $\mathbb{Z}_3\times\mathbb{Z}_3$은 $(1,0)(0,1)=0$인 영인자를 가지므로 상과 동형이 아니다.`}
    ]}
  ],
  answer:R`① $\ker\varphi=\langle3\rangle$, $\mathrm{im}\,\varphi\cong F_9$`,
  check:[R`원소 개수 9 → ③④⑤(27개) 제외. 남은 건 $F_9$ vs $\mathbb{Z}_3\times\mathbb{Z}_3$: 영인자 여부로 판별.`],
  traps:[R`원소가 9개라서 $\mathbb{Z}_3\times\mathbb{Z}_3$이라고 성급히 고르는 실수 — 덧셈군은 같아도 곱셈 구조가 달라요.`]
},

'2013a20': {
  isNew:true, year:2013, type:'1차', cat:'galois', pts:2, kind:'객관식',
  title:R`[1차 20번] $[F:\mathbb{Z}_2]=60$인 유한체의 부분체 포함관계와 교집합`,
  problem:R`(2013학년도 1차 20번) $F$는 체 $\mathbb{Z}_2$의 유한확대체(finite extension field)이다. $[F:\mathbb{Z}_2]=60$일 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $K$가 $F$의 부분체(subfield)이면 $\mathbb{Z}_2\subseteq K$이다.
ㄴ. $F$의 두 부분체 $K_1$과 $K_2$가 $[F:K_1]=5$, $[F:K_2]=10$을 만족하면 $K_2\subseteq K_1$이다.
ㄷ. $F$의 두 부분체 $K_1$과 $K_2$가 $[F:K_1]=6$, $[F:K_2]=10$을 만족하면 $K_1\cap K_2=\mathbb{Z}_2$이다.
① ㄱ　② ㄱ, ㄴ　③ ㄱ, ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`$F=\mathbb{F}_{2^{60}}$의 부분체는 $60$의 약수 $d$마다 하나씩 $\mathbb{F}_{2^d}$. 포함 ⟺ 약수 관계, 교집합 ⟺ 최대공약수. ㄴ: $K_1=\mathbb{F}_{2^{12}}$, $K_2=\mathbb{F}_{2^6}$, $6\mid12$ → 참. ㄷ: $\mathbb{F}_{2^{10}}\cap\mathbb{F}_{2^6}=\mathbb{F}_{2^2}$ → 거짓. 답 ②.`,
  flow:[
    {k:'thm',  t:'ㄱ: 모든 부분체는 0, 1을 포함 → 소체 ℤ₂ 포함', d:'참'},
    {k:'calc', t:'탑 법칙: [K₁:ℤ₂] = 60/5 = 12, [K₂:ℤ₂] = 6', d:''},
    {k:'thm',  t:'𝔽_(2^a) ⊆ 𝔽_(2^b) ⇔ a | b', d:'6 | 12 → ㄴ 참'},
    {k:'calc', t:'ㄷ: 10, 6 → gcd = 2', d:'K₁ ∩ K₂ = 𝔽₄ ≠ ℤ₂ → 거짓'},
    {k:'goal', t:'② ㄱ, ㄴ', d:''}
  ],
  concepts:[C.finite, C.tower, C.finsub],
  methods:[
    {name:'약수 격자', steps:[
      {t:'ㄱ', b:R`부분체 $K$는 $0$과 $1$을 포함하므로 $\mathbb{Z}_2=\{0,1\}\subseteq K$이다. 따라서 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`$[K_1:\mathbb{Z}_2]=\frac{60}{5}=12$, $[K_2:\mathbb{Z}_2]=\frac{60}{10}=6$이다. 유한체 $F$에서 각 차수의 부분체는 유일하고 $\mathbb{F}_{2^a}\subseteq\mathbb{F}_{2^b}\iff a\mid b$이다. $6\mid12$이므로 $K_2=\mathbb{F}_{2^6}\subseteq\mathbb{F}_{2^{12}}=K_1$이고 ㄴ은 **참**이다.`,
       why:R`한 유한체 안에서 위수 $2^d$인 부분체는 **딱 하나**예요($x^{2^d}-x$의 근 전체). 그래서 포함 관계가 차수의 약수 관계로 결정돼요.`},
      {t:'ㄷ', b:R`$[K_1:\mathbb{Z}_2]=10$, $[K_2:\mathbb{Z}_2]=6$이다. $K_1\cap K_2$도 부분체이고, 그 차수는 10과 6을 모두 나누는 수 중 가장 큰 $\gcd(10,6)=2$이다. 따라서 $K_1\cap K_2=\mathbb{F}_4\neq\mathbb{Z}_2$이고 ㄷ은 **거짓**이다.`}
    ]}
  ],
  answer:'② ㄱ, ㄴ',
  check:[R`$[F:K]$는 "위에서 내려온 차수" → $[K:\mathbb{Z}_2]=60/[F:K]$로 바꾼 뒤 비교.`],
  traps:[R`$[F:K_1]=5,[F:K_2]=10$을 그대로 비교해 $K_1\subseteq K_2$로 거꾸로 판단하는 실수.`]
},

'2013b2': {
  isNew:true, old:true, year:2013, type:'2차', cat:'ring', pts:20, kind:'서술형',
  title:R`[2차 2번] $\Phi:\mathbb{R}[x]\to S$ 정역으로의 준동형: PID 여부, $S/\Phi(I)$의 아이디얼 개수, $S=\mathbb{Z}$인 경우`,
  problem:R`(2013학년도 2차 2교시 2번) 사상 $\Phi:\mathbb{R}[x]\to S$는 실수체 $\mathbb{R}$ 위의 다항식환 $\mathbb{R}[x]$에서 단위원(identity, unity) $1(\neq0)$을 포함하는 정역(integral domain) $S$로의 환준동형사상(ring homomorphism)이다. $\Phi$에 대한 다음 명제의 참, 거짓을 판정한 후 참인 명제는 증명하고 거짓인 명제는 거짓인 이유를 설명하시오. [20점]
<명제>
(Ⅰ) $\Phi(\mathbb{R}[x])=S$이면 $S$는 주 아이디얼 정역(principal ideal domain)이다.
(Ⅱ) $\Phi(\mathbb{R}[x])=S$이고 $I=\langle x^2+2x+2\rangle$이면 잉여환(factor ring, quotient ring) $S/\Phi(I)$의 아이디얼(ideal)은 3개 존재한다. (단, $I$는 다항식 $x^2+2x+2$로 생성되는 주 아이디얼(principal ideal)이다.)
(Ⅲ) $S=\mathbb{Z}$이면 잉여환 $\mathbb{R}[x]/\ker\Phi$의 아이디얼은 모두 1개 존재한다. (단, $\mathbb{Z}$는 정수환이고 $\ker\Phi$는 $\Phi$의 핵(kernel)이다.)
※ 아래 제시된 성질은 필요하면 증명 없이 사용할 수 있다.
(가) $\mathbb{R}[x]$는 주 아이디얼 정역이다.
(나) $S$의 아이디얼 $J$에 대하여 $\Phi^{-1}(J)$는 $\mathbb{R}[x]$의 아이디얼이다.
(다) $p(x)\in\mathbb{R}[x]$가 기약다항식(irreducible polynomial)이면 $\langle p(x)\rangle$는 $\mathbb{R}[x]$의 극대 아이디얼(maximal ideal)이다.
(라) $f(x),g(x)\in\mathbb{R}[x]$일 때, $\Phi(f(x))\Phi(g(x))=0$이면 $\Phi(f(x))=0$ 또는 $\Phi(g(x))=0$이다.`,
  idea: R`(Ⅰ) 참: $S$의 아이디얼 $J$를 거꾸로 당기면 $\Phi^{-1}(J)=\langle f\rangle$ → 전사라서 $J=\langle\Phi(f)\rangle$. (Ⅱ) 거짓: $S/\Phi(I)\cong\mathbb{R}[x]/(I+\ker\Phi)$이고, $I$가 극대라 $I+\ker\Phi$는 $I$ 또는 전체 → 몫은 체 $\mathbb{C}$(아이디얼 2개)이거나 영환(1개). (Ⅲ) 참: $\Phi(1)$은 0 또는 1인데, 1이면 $2\Phi(\tfrac12)=1$인 정수가 필요해 불가능 → $\Phi\equiv0$ → 몫은 영환, 아이디얼 1개.`,
  flow:[
    {k:'thm',  t:'(Ⅰ) J ↦ Φ⁻¹(J) = ⟨f⟩ (성질 가, 나)', d:'전사 → J = Φ(Φ⁻¹(J)) = ⟨Φ(f)⟩ → 참'},
    {k:'calc', t:'(Ⅱ) x² + 2x + 2 판별식 −4 < 0 → 기약 → I 극대 (다)', d:''},
    {k:'thm',  t:'S/Φ(I) ≅ ℝ[x]/(I + ker Φ)', d:'I + ker Φ = I 또는 ℝ[x]'},
    {k:'calc', t:'몫 = ℂ (아이디얼 2개) 또는 {0} (1개)', d:'3개는 불가능 → 거짓'},
    {k:'thm',  t:'(Ⅲ) Φ(1)² = Φ(1) → Φ(1) ∈ {0, 1}', d:'Φ(1) = 1이면 2Φ(½) = 1 모순'},
    {k:'goal', t:'Φ ≡ 0 → ℝ[x]/ℝ[x] = {0} → 아이디얼 1개 → 참', d:''}
  ],
  concepts:[C.ringhom, C.iso1, C.maximal, C.pidprime],
  methods:[
    {name:'아이디얼 당기기·대응정리', steps:[
      {t:'(Ⅰ) 참', b:R`(Ⅰ)은 참이다. $S$는 조건에 의하여 정역이다. $J$를 $S$의 아이디얼이라 하면 (나)에 의하여 $\Phi^{-1}(J)$는 $\mathbb{R}[x]$의 아이디얼이고, (가)에 의하여 $\Phi^{-1}(J)=\langle f\rangle$이다. $\Phi$가 전사이므로
$$J=\Phi(\Phi^{-1}(J))=\Phi(\langle f\rangle)=\{\Phi(g)\Phi(f)\mid g\in\mathbb{R}[x]\}=\langle\Phi(f)\rangle$$이다. 따라서 $S$의 모든 아이디얼은 주 아이디얼이고, $S$는 주 아이디얼 정역이다.`,
       why:R`$\Phi(\langle f\rangle)\subseteq\langle\Phi(f)\rangle$는 당연하고, 반대로 $s\Phi(f)$는 $s=\Phi(g)$로 쓸 수 있어(전사) $=\Phi(gf)$. 그래서 같아요.`},
      {t:'(Ⅱ) 준비', b:R`(Ⅱ)를 위해 먼저 $x^2+2x+2=(x+1)^2+1>0$이므로 이 다항식은 실근을 갖지 않는다. 이차식이므로 $\mathbb{R}$ 위에서 기약이고, (다)에 의하여 $I=\langle x^2+2x+2\rangle$는 극대 아이디얼이다.`},
      {t:'(Ⅱ) 거짓', b:R`(Ⅱ)는 거짓이다. 사영 $\pi:S\to S/\Phi(I)$와 $\Phi$의 합성 $\pi\circ\Phi:\mathbb{R}[x]\to S/\Phi(I)$는 전사이고 그 핵은 $I+\ker\Phi$이므로 $S/\Phi(I)\cong\mathbb{R}[x]/(I+\ker\Phi)$이다. $I\subseteq I+\ker\Phi$이고 $I$가 극대 아이디얼이므로 $I+\ker\Phi$는 $I$ 또는 $\mathbb{R}[x]$이다. $I+\ker\Phi=I$이면 $S/\Phi(I)\cong\mathbb{R}[x]/I\cong\mathbb{C}$는 체이므로 아이디얼이 $\{0\}$과 전체의 **2개**이다. $I+\ker\Phi=\mathbb{R}[x]$이면 $S/\Phi(I)$는 영환이므로 아이디얼이 **1개**이다. 어느 경우에도 아이디얼이 3개가 아니므로 (Ⅱ)는 거짓이다.`},
      {t:'(Ⅲ) 참', b:R`(Ⅲ)은 참이다. $\Phi(1)^2=\Phi(1)$이고 $\mathbb{Z}$에서 $e^2=e$의 해는 $0,1$이다. $\Phi(1)=1$이라면 $2\cdot\Phi(\tfrac12)=\Phi(2\cdot\tfrac12)=\Phi(1)=1$을 만족하는 정수 $\Phi(\tfrac12)$가 존재해야 하는데 이는 불가능하다. 따라서 $\Phi(1)=0$이고, 모든 $f$에 대하여 $\Phi(f)=\Phi(f\cdot1)=\Phi(f)\Phi(1)=0$이므로 $\ker\Phi=\mathbb{R}[x]$이다. 그러므로 $\mathbb{R}[x]/\ker\Phi=\{0\}$이고 그 아이디얼은 $\{0\}$ 하나뿐이다.`}
    ]},
    {name:'(Ⅰ) 다른 풀이: 소 아이디얼', steps:[
      {t:'핵의 모양', b:R`$S\cong\mathbb{R}[x]/\ker\Phi$가 정역이므로 $\ker\Phi$는 소 아이디얼이다. PID $\mathbb{R}[x]$에서 소 아이디얼은 $\{0\}$이거나 기약다항식 $p$에 대한 극대 아이디얼 $\langle p\rangle$이다. $\ker\Phi=\{0\}$이면 $S\cong\mathbb{R}[x]$이므로 PID이고, $\ker\Phi=\langle p\rangle$이면 $S$는 체이므로 아이디얼이 $\{0\}$과 $S$뿐이어서 PID이다.`}
    ]}
  ],
  answer:'(Ⅰ) 참, (Ⅱ) 거짓, (Ⅲ) 참',
  half:[R`**(Ⅰ) 참 + "$\Phi^{-1}(J)=\langle f\rangle$, 전사라서 $J=\langle\Phi(f)\rangle$"**.`, R`**(Ⅱ) 거짓 + $x^2+2x+2$ 기약 → $I$ 극대 → 몫이 체 또는 영환**.`, R`**(Ⅲ) 참 + $\mathbb{R}$에서 $\mathbb{Z}$로 가는 단위원 보존 준동형은 없다($\frac12$ 문제)**.`],
  traps:[R`(Ⅲ)에서 $\Phi(1)=1$이라고 가정하고 "그런 $\Phi$는 없다"에서 멈추면 감점: 문제는 $\Phi$가 주어졌다고 했으니 $\Phi\equiv0$이 되는 걸 보여야 해요.`, R`(Ⅱ)에서 $\ker\Phi=\{0\}$인 경우만 따져 "2개"라고 하면 반쪽 답.`]
},

'2012a18': {
  isNew:true, year:2012, type:'1차', cat:'group', pts:1.5, kind:'객관식',
  title:R`[1차 18번] 무한순환군 ≅ ℤ, $\mathbb{Z}_4\times\mathbb{Z}_{18}\times\mathbb{Z}_{15}\cong\mathbb{Z}_3\times\mathbb{Z}_{10}\times\mathbb{Z}_{36}$, 위수 360 생성원 개수`,
  problem:R`(2012학년도 1차 18번) 옳은 것만을 <보기>에서 있는 대로 고른 것은? [1.5점]
<보기>
ㄱ. 무한순환군(infinite cyclic group) $G$는 덧셈군 $\mathbb{Z}$와 서로 동형(isomorphic)이다.
ㄴ. 두 덧셈군 $\mathbb{Z}_4\times\mathbb{Z}_{18}\times\mathbb{Z}_{15}$와 $\mathbb{Z}_3\times\mathbb{Z}_{10}\times\mathbb{Z}_{36}$은 서로 동형이다.
ㄷ. 위수(order)가 $360$인 순환군의 생성원(generator)은 모두 $96$개이다.
① ㄱ　② ㄴ　③ ㄱ, ㄴ　④ ㄱ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ $n\mapsto g^n$이 동형 → 참. ㄴ 소인수 성분으로 쪼개면 둘 다 $\mathbb{Z}_4\times\mathbb{Z}_2\times\mathbb{Z}_9\times\mathbb{Z}_3\times\mathbb{Z}_5$ → 참. ㄷ $\varphi(360)=96$ → 참. 답 ⑤.`,
  flow:[
    {k:'thm',  t:'ㄱ: n ↦ gⁿ 전단사 준동형', d:'참'},
    {k:'calc', t:'ㄴ: ℤ₁₈ = ℤ₂×ℤ₉, ℤ₁₅ = ℤ₃×ℤ₅, ℤ₁₀ = ℤ₂×ℤ₅, ℤ₃₆ = ℤ₄×ℤ₉', d:'성분 일치 → 참'},
    {k:'calc', t:'ㄷ: φ(360) = 360·½·⅔·⅘ = 96', d:'참'},
    {k:'goal', t:'⑤', d:''}
  ],
  concepts:[C.cycgen, C.zmzn, C.abcls],
  methods:[
    {name:'보기 하나씩', steps:[
      {t:'ㄱ', b:R`$G=\langle g\rangle$가 무한순환군이면 $m\neq n$일 때 $g^m\neq g^n$이다. $\phi:\mathbb{Z}\to G$, $\phi(n)=g^n$은 준동형사상이고 전사이며, $g^n=e$이면 $n=0$이므로 단사이다. 따라서 $G\cong\mathbb{Z}$이고 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`$\gcd(m,n)=1$이면 $\mathbb{Z}_{mn}\cong\mathbb{Z}_m\times\mathbb{Z}_n$이므로
$$\mathbb{Z}_4\times\mathbb{Z}_{18}\times\mathbb{Z}_{15}\cong\mathbb{Z}_4\times(\mathbb{Z}_2\times\mathbb{Z}_9)\times(\mathbb{Z}_3\times\mathbb{Z}_5)$$
$$\mathbb{Z}_3\times\mathbb{Z}_{10}\times\mathbb{Z}_{36}\cong\mathbb{Z}_3\times(\mathbb{Z}_2\times\mathbb{Z}_5)\times(\mathbb{Z}_4\times\mathbb{Z}_9)$$이다. 두 군은 같은 성분 $\mathbb{Z}_4,\mathbb{Z}_2,\mathbb{Z}_9,\mathbb{Z}_3,\mathbb{Z}_5$로 분해되므로 동형이고 ㄴ은 **참**이다.`,
       why:R`순환군은 서로소 조각으로 쪼갤 수 있어요($\mathbb{Z}_{mn}\cong\mathbb{Z}_m\times\mathbb{Z}_n$). 소수 거듭제곱 조각까지 쪼개면 두 군을 같은 기준으로 비교할 수 있어요.`},
      {t:'ㄷ', b:R`위수 $n$인 순환군의 생성원은 $\varphi(n)$개이다. $360=2^3\cdot3^2\cdot5$이므로 $\varphi(360)=360\cdot\frac12\cdot\frac23\cdot\frac45=96$이고 ㄷ은 **참**이다.`}
    ]}
  ],
  answer:'⑤ ㄱ, ㄴ, ㄷ',
  check:[R`ㄴ은 "소수 거듭제곱 조각"으로 분해해서 **조각의 모음**이 같은지 확인.`],
  traps:[R`$\mathbb{Z}_{36}$을 $\mathbb{Z}_6\times\mathbb{Z}_6$으로 쪼개는 실수(6과 6은 서로소가 아님).`]
},

'2012a19': {
  isNew:true, year:2012, type:'1차', cat:'group', pts:2.5, kind:'객관식',
  title:R`[1차 19번] $\mathbb{Z}_3$ 위 상삼각행렬군에서 $\phi(A)=ac$의 핵과 동형인 군`,
  problem:R`(2012학년도 1차 19번) 체 $\mathbb{Z}_3$ 위의 행렬에 대하여 연산이 행렬의 곱셈인 군
$$G=\left\{\begin{pmatrix}a&b\\0&c\end{pmatrix}\ \middle|\ a,b,c\in\mathbb{Z}_3,\ ac\neq0\right\}$$이 있다. 군 $G$에서 곱셈군 $\mathbb{Z}_3^{*}=\mathbb{Z}_3-\{0\}$으로의 군준동형사상(group homomorphism)
$$\phi:G\to\mathbb{Z}_3^{*},\quad \phi\left(\begin{pmatrix}a&b\\0&c\end{pmatrix}\right)=ac$$의 핵(kernel) $\ker(\phi)$와 동형인 군은? (단, $S_3$은 3차의 대칭군(symmetric group)이고, $A_4$는 4차의 교대군(alternating group)이다.) [2.5점]
① $\mathbb{Z}_3$　② $S_3$　③ $\mathbb{Z}_6$　④ $\mathbb{Z}_9$　⑤ $A_4$`,
  idea: R`$|G|=2\cdot3\cdot2=12$, 상이 $\{1,2\}$라 $|\ker|=6$ → 후보 $\mathbb{Z}_6$ 또는 $S_3$. $\ker$는 $ac=1$, 즉 $a=c$: $\begin{pmatrix}a&b\\0&a\end{pmatrix}=aI\cdot\begin{pmatrix}1&a^{-1}b\\0&1\end{pmatrix}$이고 $aI$는 중심 → 아벨 → $\mathbb{Z}_6$. 답 ③.`,
  flow:[
    {k:'calc', t:'|G| = 2·3·2 = 12, φ 전사 → |ker| = 6', d:'제1 동형정리'},
    {k:'calc', t:'ker: ac = 1 ⇔ a = c', d:'{aI·U_b}: a ∈ {1,2}, b ∈ ℤ₃'},
    {k:'thm',  t:'aI는 모든 행렬과 교환 → ker는 아벨군', d:'위수 6 아벨군 = ℤ₆'},
    {k:'goal', t:'③ ℤ₆', d:'위수 6 원소 예: [[2,1],[0,2]]'}
  ],
  concepts:[C.hom, C.iso1, C.cycgen],
  methods:[
    {name:'크기 + 아벨 판정', steps:[
      {t:'크기', b:R`$a,c\in\{1,2\}$, $b\in\{0,1,2\}$이므로 $|G|=2\cdot3\cdot2=12$이다. $\phi(\mathrm{diag}(2,1))=2$이므로 $\phi$는 $\mathbb{Z}_3^{*}$ 위로의 전사이고, 제1 동형정리에 의하여 $|\ker\phi|=12/2=6$이다.`},
      {t:'핵의 원소', b:R`$ac=1$인 것은 $(a,c)=(1,1)$ 또는 $(2,2)$인 것과 동치이므로 $\ker\phi=\left\{\begin{pmatrix}a&b\\0&a\end{pmatrix}\right\}$이다.`},
      {t:'아벨', b:R`$$\begin{pmatrix}a&b\\0&a\end{pmatrix}\begin{pmatrix}a'&b'\\0&a'\end{pmatrix}=\begin{pmatrix}aa'&ab'+ba'\\0&aa'\end{pmatrix}$$이고 곱하는 순서를 바꾸어도 결과가 같으므로 $\ker\phi$는 아벨군이다. 위수 6인 아벨군은 $\mathbb{Z}_6$뿐이므로 $\ker\phi\cong\mathbb{Z}_6$이다.`,
       why:R`$2I$는 모든 행렬과 교환되는 '중심' 원소라서, 핵의 원소들은 결국 단위상삼각행렬끼리의 곱만 비교하면 돼요. 그래서 가환이에요.`}
    ]},
    {name:'위수 6 원소 찾기', steps:[
      {t:'직접', b:R`$M=\begin{pmatrix}2&1\\0&2\end{pmatrix}$라 하면 $M^2=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $M^3=\begin{pmatrix}2&0\\0&2\end{pmatrix}$이다. $M^2$의 위수는 3, $M^3=2I$의 위수는 2이므로 $M$의 위수는 6이다. 따라서 $\ker\phi=\langle M\rangle\cong\mathbb{Z}_6$이다.`}
    ]}
  ],
  answer:R`③ $\mathbb{Z}_6$`,
  check:[R`$G$ 자체는 비가환(위수 12)이어도 **핵은 가환**일 수 있어요.`],
  traps:[R`$G$가 비가환이니 핵도 $S_3$이라고 짐작하는 실수.`]
},

'2012a20': {
  isNew:true, year:2012, type:'1차', cat:'ring', pts:2, kind:'객관식',
  title:R`[1차 20번] 가우스 정수환: PID, 단원 개수, $\langle2\rangle$ 극대?`,
  problem:R`(2012학년도 1차 20번) 복소수체의 부분환 $\mathbb{Z}[i]=\{a+bi\mid a,b\in\mathbb{Z}\}$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $\mathbb{Z}[i]$는 주아이디얼 정역(principal ideal domain)이다.
ㄴ. $\mathbb{Z}[i]$의 단원(unit)은 모두 6개이다.
ㄷ. $\mathbb{Z}[i]$의 주아이디얼(principal ideal) $\langle2\rangle$는 극대아이디얼(maximal ideal)이다.
① ㄱ　② ㄴ　③ ㄷ　④ ㄱ, ㄴ　⑤ ㄱ, ㄷ`,
  idea: R`ㄱ 유클리드 정역(노름으로 나눗셈) → PID, 참. ㄴ 노름 1인 원소 $\pm1,\pm i$ 4개 → 거짓. ㄷ $2=-i(1+i)^2$라 $(1+i)^2\in\langle2\rangle$인데 $1+i\notin\langle2\rangle$ → 소 아이디얼도 아님 → 거짓. 답 ①.`,
  flow:[
    {k:'thm',  t:'ㄱ: N(a+bi) = a² + b²로 나눗셈 → 유클리드 → PID', d:'참'},
    {k:'calc', t:'ㄴ: N(u) = 1 ⇔ u = ±1, ±i', d:'4개 → 거짓'},
    {k:'calc', t:'ㄷ: (1+i)² = 2i ∈ ⟨2⟩, 1+i ∉ ⟨2⟩', d:'몫에 영인자 → 극대 아님 → 거짓'},
    {k:'goal', t:'① ㄱ', d:''}
  ],
  concepts:[C.gauss, C.maximal, C.pidprime],
  methods:[
    {name:'노름', steps:[
      {t:'ㄱ', b:R`$\alpha,\beta\neq0$에 대하여 $\alpha/\beta$에 가장 가까운 가우스 정수 $q$를 택하면 $|\alpha/\beta-q|\le\frac{\sqrt2}2<1$이므로, $r=\alpha-q\beta$라 할 때 $N(r)<N(\beta)$이다. 따라서 $\mathbb{Z}[i]$는 유클리드 정역이고, 유클리드 정역은 PID이므로 ㄱ은 **참**이다.`},
      {t:'ㄴ', b:R`$uv=1$이면 $N(u)N(v)=1$이므로 $N(u)=a^2+b^2=1$이고, $u=\pm1,\pm i$이다. 따라서 단원은 **4개**이고 ㄴ은 거짓이다.`},
      {t:'ㄷ', b:R`$(1+i)(1+i)=2i\in\langle2\rangle$이다. 그런데 $1+i=2(x+yi)$이면 $x=y=\frac12$이므로 $1+i\notin\langle2\rangle$이다. 즉 $\mathbb{Z}[i]/\langle2\rangle$에서 $\overline{1+i}$는 0이 아닌 영인자이므로 이 잉여환은 체가 아니고, $\langle2\rangle$는 극대 아이디얼이 아니다. 따라서 ㄷ은 **거짓**이다.`,
       why:R`$\mathbb{Z}[i]/\langle2\rangle$은 원소 $N(2)=4$개 $\{0,1,i,1+i\}$인데 $(1+i)^2=0$이에요.`}
    ]}
  ],
  answer:'① ㄱ',
  check:[R`소수 $p$에 대해 $\langle p\rangle$이 $\mathbb{Z}[i]$에서 극대 ⟺ $p\equiv3\pmod4$. $2$, $5$ 등은 쪼개져서 극대 아님.`],
  traps:[R`단원을 아이젠슈타인 정수환($\mathbb{Z}[\omega]$, 단원 6개)과 헷갈리는 실수.`]
},

'2012a21': {
  isNew:true, year:2012, type:'1차', cat:'galois', pts:2, kind:'객관식',
  title:R`[1차 21번] $[F:\mathbb{Z}_2]=6$, 대입준동형 $\varphi_\alpha$ — 옳지 않은 것`,
  problem:R`(2012학년도 1차 21번) 체 $\mathbb{Z}_2$의 유한확대체(finite extension field) $F$가 $[F:\mathbb{Z}_2]=6$을 만족시키고, $\alpha\in F$에 대하여 함수
$$\varphi_\alpha:\mathbb{Z}_2[x]\to F,\quad \varphi_\alpha(f(x))=f(\alpha)$$는 대입준동형사상(evaluation homomorphism)이다. 옳지 않은 것은?
① 체 $F$는 위수(order)가 $64$인 유한체이다.
② $\varphi_\alpha$의 핵 $\ker(\varphi_\alpha)$는 $\mathbb{Z}_2[x]$의 주아이디얼(principal ideal)이다.
③ $\alpha$의 기약다항식 $\mathrm{irr}(\alpha,\mathbb{Z}_2)$는 $\mathbb{Z}_2[x]$에서 다항식 $x^{64}-x$를 나눈다.
④ 기약다항식 $\mathrm{irr}(\alpha,\mathbb{Z}_2)$의 차수(degree)가 $4$인 $\alpha\in F$가 존재한다.
⑤ $\varphi_\alpha$의 상 $\mathrm{im}(\varphi_\alpha)$는 $F$의 부분체(subfield)이다.`,
  idea: R`$\deg\mathrm{irr}(\alpha)=[\mathbb{Z}_2(\alpha):\mathbb{Z}_2]$는 탑 법칙으로 $6$의 약수(1, 2, 3, 6)여야 해요. 4는 불가능 → ④가 거짓.`,
  flow:[
    {k:'calc', t:'① |F| = 2⁶ = 64', d:'참'},
    {k:'thm',  t:'② ℤ₂[x]는 PID', d:'모든 아이디얼이 주아이디얼 → 참'},
    {k:'thm',  t:'③ α⁶⁴ = α → irr | x⁶⁴ − x', d:'참'},
    {k:'thm',  t:'④ deg irr = [ℤ₂(α):ℤ₂] | 6', d:'4 ∤ 6 → 거짓'},
    {k:'thm',  t:'⑤ im = ℤ₂[α] ≅ ℤ₂[x]/⟨irr⟩ = 체', d:'참'},
    {k:'goal', t:'④', d:''}
  ],
  concepts:[C.finite, C.tower, C.evalhom, C.minpoly],
  methods:[
    {name:'선택지 확인', steps:[
      {t:'①', b:R`$F$는 $\mathbb{Z}_2$ 위 6차원 벡터공간이므로 원소의 개수는 $2^6=64$이다. 따라서 ①은 참이다.`},
      {t:'②', b:R`체 위의 다항식환 $\mathbb{Z}_2[x]$는 PID이므로 핵을 포함한 모든 아이디얼이 주 아이디얼이다. 따라서 ②는 참이다.`},
      {t:'③', b:R`$F^{*}$의 위수가 63이므로 $\alpha\neq0$이면 $\alpha^{63}=1$이고, 따라서 모든 $\alpha\in F$에 대하여 $\alpha^{64}=\alpha$이다. $\mathrm{irr}(\alpha,\mathbb{Z}_2)$는 $\alpha$를 근으로 갖는 모든 다항식을 나누므로 $x^{64}-x$를 나눈다. 따라서 ③은 참이다.`},
      {t:'④', b:R`탑 법칙 $6=[F:\mathbb{Z}_2]=[F:\mathbb{Z}_2(\alpha)][\mathbb{Z}_2(\alpha):\mathbb{Z}_2]$에 의하여 $\deg\mathrm{irr}(\alpha,\mathbb{Z}_2)$는 6의 약수이다. 4는 6의 약수가 아니므로 ④는 **거짓**이다.`,
       why:R`$\mathbb{Z}_2\subseteq\mathbb{Z}_2(\alpha)\subseteq F$의 탑 법칙에서 $[\mathbb{Z}_2(\alpha):\mathbb{Z}_2]$는 6을 나눠야 해요. 기약다항식의 차수 = 이 확대차수라서 4는 불가능해요.`},
      {t:'⑤', b:R`제1 동형정리에 의하여 $\mathrm{im}\,\varphi_\alpha\cong\mathbb{Z}_2[x]/\ker\varphi_\alpha=\mathbb{Z}_2[x]/\langle\mathrm{irr}(\alpha)\rangle$이고, $\mathrm{irr}(\alpha)$가 기약이므로 이는 체이다. 따라서 ⑤는 참이다.`}
    ]}
  ],
  answer:'④',
  check:[R`"옳지 **않은** 것" 문제 — 거짓인 하나를 고르는 것.`],
  traps:[R`⑤에서 $\alpha=0$일 때도 $\mathrm{irr}=x$, 상 $=\mathbb{Z}_2$로 여전히 부분체예요.`]
},

'2012b3': {
  isNew:true, old:true, year:2012, type:'2차', cat:'ring', pts:20, kind:'서술형',
  title:R`[2차 3-2] 다항식환 $R[x]$가 PID이면 $R$은 체임을 증명`,
  problem:R`(2012학년도 2차 2교시 3번 중 3-2) 대수학 강의에서 학생 B가 다음 <명제>를 만들었다. (3-1은 수학교육론 문항이라 생략)
<명제> 다항식 환 $R[x]$가 주 아이디얼 정역이면 $R$는 체이다.
3-2. 학생 B가 만든 <명제>가 참임을 증명하시오. [20점]`,
  idea: R`$R$은 $R[x]$의 부분환이라 정역. 대입사상 $x\mapsto0$으로 $R[x]/\langle x\rangle\cong R$(정역) → $\langle x\rangle$은 0이 아닌 소 아이디얼 → **PID에서는 극대** → $R$은 체.`,
  flow:[
    {k:'thm',  t:'R ⊂ R[x] → R은 단위원 가진 정역', d:''},
    {k:'thm',  t:'ε: R[x] → R, f ↦ f(0) 전사, ker = ⟨x⟩', d:'R[x]/⟨x⟩ ≅ R'},
    {k:'thm',  t:'R 정역 → ⟨x⟩ 소 아이디얼(≠ 0)', d:''},
    {k:'thm',  t:'PID: 0 아닌 소 아이디얼 = 극대', d:''},
    {k:'goal', t:'R ≅ R[x]/⟨x⟩ 체', d:''}
  ],
  concepts:[C.ringhom, C.iso1, C.pidprime, C.maximal],
  methods:[
    {name:'⟨x⟩가 극대', steps:[
      {t:'1단계: 정역', b:R`$R[x]$가 정역이고 $R$은 상수다항식들로 이루어진 $R[x]$의 부분환이므로, $R$도 영인자가 없는 단위원을 가진 가환환, 즉 정역이다.`},
      {t:'2단계: 동형', b:R`$\varepsilon:R[x]\to R$, $\varepsilon(f)=f(0)$은 환 준동형사상이고, 상수 $r$에 대하여 $\varepsilon(r)=r$이므로 전사이다. $\ker\varepsilon=\{f\mid f(0)=0\}=\langle x\rangle$이므로 제1 동형정리에 의하여 $R[x]/\langle x\rangle\cong R$이다.`},
      {t:'3단계: 극대', b:R`$R$이 정역이므로 $\langle x\rangle$은 소 아이디얼이고, $x\neq0$이므로 $\langle x\rangle\neq\{0\}$이다. PID에서 0이 아닌 소 아이디얼 $\langle p\rangle$는 극대 아이디얼이다. 실제로 $\langle p\rangle\subseteq\langle q\rangle$이면 $p=qr$이고, $\langle p\rangle$가 소 아이디얼이므로 $q\in\langle p\rangle$ 또는 $r\in\langle p\rangle$이다. 앞의 경우 $\langle q\rangle=\langle p\rangle$이고, 뒤의 경우 $r=ps$로 쓰면 $p=qps$에서 $qs=1$이므로 $\langle q\rangle$는 전체이다. 따라서 $\langle x\rangle$은 극대 아이디얼이다.`},
      {t:'4단계: 결론', b:R`$\langle x\rangle$이 극대 아이디얼이므로 $R[x]/\langle x\rangle$은 체이고, 이와 동형인 $R$은 체이다. ∎`}
    ]},
    {name:'직접: 0 아닌 $a$가 단원', steps:[
      {t:'아이디얼 ⟨a, x⟩', b:R`$a\in R$, $a\neq0$이라 하자. $R[x]$가 PID이므로 $\langle a,x\rangle=\langle d\rangle$인 $d\in R[x]$가 존재한다.`},
      {t:'d는 상수 단원', b:R`$d\mid a$이므로 $\deg d=0$이고 $d=c\in R$이다. 또 $c\mid x$이므로 $x=c\,g(x)$인 $g$가 있고, $g$의 일차항 계수를 $u$라 하면 $cu=1$이다. 따라서 $c$는 단원이고 $\langle a,x\rangle=R[x]$이다.`},
      {t:'결론', b:R`따라서 $1=a\,f(x)+x\,h(x)$인 $f,h\in R[x]$가 있다. 양변의 상수항을 비교하면 $1=a\,f(0)$이므로 $a$는 단원이다. $R$의 0이 아닌 모든 원소가 단원이므로 $R$은 체이다. ∎`,
       why:R`정역에서는 $\deg(fg)=\deg f+\deg g$라서 $d\mid a$(상수)이면 $d$도 상수예요.`}
    ]}
  ],
  answer:R`증명: $R[x]/\langle x\rangle\cong R$이 정역 → $\langle x\rangle$ 소 → PID라 극대 → $R$ 체`,
  half:[R`**$R[x]/\langle x\rangle\cong R$** (대입사상 + 제1 동형정리).`, R`**PID에서 0 아닌 소 아이디얼은 극대** → 체.`],
  traps:[R`"$R$이 정역"을 빼먹으면 $\langle x\rangle$이 소라는 근거가 사라져요.`, R`PID에서 소⇒극대를 쓸 때 **$\neq\{0\}$** 조건($\{0\}$은 소이지만 극대 아님)을 꼭 적기.`]
}


};
})();
