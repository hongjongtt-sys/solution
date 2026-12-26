// 예상문항 — 현대대수학 (소단원마다 2문항, 새 출제)
(function(){
const R = String.raw;
const C = (window.V2C||{})['현대대수학'] || {};
window.YQ = window.YQ || {};
window.YQ['현대대수학'] = [

// ═════════════ 갈루아이론 › 분해체·확대차수·위수 ═════════════
{cat:'galois', sub:'ext', kind:'기입형', pts:2, cards:['disc3'],
 title:R`$x^3-3x+1$의 $\mathbb Q$ 위 분해체의 확대차수`,
 problem:R`다항식 $f(x)=x^3-3x+1\in\mathbb{Q}[x]$의 $\mathbb{Q}$ 위의 분해체(splitting field)를 $K$라 할 때, 확대차수 $[K:\mathbb{Q}]$를 구하시오. [2점]`,
 idea:R`3차 기약다항식의 갈루아군은 $S_3$ 아니면 $A_3$. **판별식이 제곱수면 $A_3$**(위수 3) → 분해체 차수 3.`,
 flow:[{k:'calc',t:'유리근 없음 → 기약',d:'±1 대입: −1, 3'},{k:'calc',t:'판별식 D = −4p³−27q² = 81 = 9²',d:''},{k:'thm',t:'D가 제곱수 → Gal ≅ A₃',d:''},{k:'goal',t:'[K:ℚ] = 3',d:''}],
 concepts:[C.minpoly, C.splitting, C.galois],
 methods:[
  {name:'판별식으로 갈루아군 판정', steps:[
   {t:'기약 확인', b:R`유리근 정리에 의하여 $f$의 유리근 후보는 $\pm1$이다. $f(1)=-1$, $f(-1)=3$이므로 $f$는 유리근을 갖지 않고, 삼차식이므로 $\mathbb Q$ 위에서 기약이다.`, why:R`3차·2차식은 '근이 없다 = 기약'이에요. 4차 이상에서는 이 판정이 통하지 않아요.`},
   {t:'판별식', b:R`$x^3+px+q$의 판별식은 $D=-4p^3-27q^2$이다. $p=-3,\ q=1$을 대입하면 $D=108-27=81=9^2$이다.`},
   {t:'갈루아군', b:R`기약 삼차식의 판별식이 유리수의 제곱이면 갈루아군은 짝치환만으로 이루어진 $A_3\cong\mathbb Z_3$이다. 따라서 $[K:\mathbb Q]=|\mathrm{Gal}(K/\mathbb Q)|=3$이다.`, why:R`$\sqrt D=\prod_{i<j}(\alpha_i-\alpha_j)$는 홀치환이 부호를 바꾸는 수예요. $\sqrt D$가 유리수라 모든 자기동형사상이 고정하니 홀치환은 갈루아군에 없어요.`}
  ]},
  {name:'근을 직접 보기', steps:[
   {t:'근', b:R`$x=2\cos\theta$를 대입하면 $8\cos^3\theta-6\cos\theta+1=2\cos3\theta+1$이므로 $f(x)=0$은 $\cos3\theta=-\tfrac12$와 같다. 따라서 근은 $2\cos\frac{2\pi}9,\ 2\cos\frac{8\pi}9,\ 2\cos\frac{14\pi}9$이다.`},
   {t:'한 근이 나머지를 만든다', b:R`$\alpha=2\cos\frac{2\pi}9$라 하면 배각공식에 의하여 $\alpha^2-2=2\cos\frac{4\pi}9=2\cos\frac{14\pi}9$이므로 다른 근도 $\mathbb Q(\alpha)$에 속하고, 나머지 한 근은 세 근의 합이 0임을 이용하면 역시 $\mathbb Q(\alpha)$에 속한다. 따라서 $K=\mathbb Q(\alpha)$이고 $[K:\mathbb Q]=3$이다.`}
  ]}
 ],
 answer:R`$3$`,
 check:[R`판별식 공식 $-4p^3-27q^2$의 부호(앞의 $-4$, $-27$)를 틀리지 않기.`, R`'3차식이니 6' 이라고 바로 쓰지 않기 → 판별식 확인.`],
 traps:[R`3차 기약다항식의 분해체 차수는 3 또는 6이에요. 판별식이 제곱수인지 꼭 확인해야 해요.`]},

{cat:'galois', sub:'ext', kind:'서술형', pts:4, cards:['construct'],
 title:R`정칠각형 작도 불가능: $2\cos\frac{2\pi}{7}$의 최소다항식`,
 problem:R`$\alpha=2\cos\dfrac{2\pi}{7}$이라 하자. 다음 물음에 답하시오. [4점]

(1) $\zeta=e^{2\pi i/7}$일 때 $\alpha=\zeta+\zeta^{-1}$임을 이용하여 $\alpha$의 $\mathbb{Q}$ 위의 최소다항식을 구하시오.
(2) $[\mathbb{Q}(\alpha):\mathbb{Q}]$를 구하고, 이를 이용하여 자와 컴퍼스로 정칠각형을 작도할 수 없음을 설명하시오.`,
 idea:R`$\zeta^6+\dots+\zeta+1=0$을 $\zeta^3$으로 나누고 $\zeta^k+\zeta^{-k}$를 $\alpha$로 바꾸면 3차식. 작도 가능한 수의 차수는 **2의 거듭제곱**이어야 하는데 3이라 불가능.`,
 flow:[{k:'calc',t:'Φ₇(ζ)=0을 ζ³로 나눔',d:''},{k:'calc',t:'ζ²+ζ⁻² = α²−2, ζ³+ζ⁻³ = α³−3α',d:''},{k:'goal',t:'α³+α²−2α−1 = 0 (기약)',d:''},{k:'thm',t:'작도 가능 ⇒ 차수 = 2ᵏ',d:'3은 2의 거듭제곱 아님'}],
 concepts:[C.cyclo, C.minpoly, C.degree],
 methods:[
  {name:'원분다항식에서 대칭식 만들기', steps:[
   {t:'원분다항식', b:R`$\zeta\ne1$이고 $\zeta^7=1$이므로 $\zeta^6+\zeta^5+\cdots+\zeta+1=0$이다. 양변을 $\zeta^3$으로 나누면
$$(\zeta^3+\zeta^{-3})+(\zeta^2+\zeta^{-2})+(\zeta+\zeta^{-1})+1=0$$이다.`},
   {t:R`$\alpha$로 바꾸기`, b:R`$\alpha=\zeta+\zeta^{-1}$이므로 $\zeta^2+\zeta^{-2}=\alpha^2-2$, $\zeta^3+\zeta^{-3}=\alpha^3-3\alpha$이다. 이를 대입하면 $\alpha^3-3\alpha+\alpha^2-2+\alpha+1=0$, 즉
$$\alpha^3+\alpha^2-2\alpha-1=0$$이다.`, why:R`$(\zeta+\zeta^{-1})^2=\zeta^2+2+\zeta^{-2}$, $(\zeta+\zeta^{-1})^3=\zeta^3+3(\zeta+\zeta^{-1})+\zeta^{-3}$에서 나와요.`},
   {t:'기약', b:R`$g(x)=x^3+x^2-2x-1$의 유리근 후보는 $\pm1$인데 $g(1)=-1$, $g(-1)=1$이므로 유리근이 없다. $g$는 삼차식이므로 $\mathbb Q$ 위에서 기약이고, 따라서 $\alpha$의 최소다항식은 $g(x)$이다.`},
   {t:'(2) 차수와 작도', b:R`(2) $\deg g=3$이므로 $[\mathbb Q(\alpha):\mathbb Q]=3$이다. 작도 가능한 수 $\beta$는 각 단계의 차수가 2인 체의 탑 $\mathbb Q=F_0\subset F_1\subset\cdots\subset F_n\ni\beta$ 위에 있으므로 $[\mathbb Q(\beta):\mathbb Q]$는 $2^k$ 꼴이다. 정칠각형이 작도 가능하면 $\cos\frac{2\pi}7$, 따라서 $\alpha$도 작도 가능해야 한다. 그러나 $3$은 2의 거듭제곱이 아니므로 모순이고, 정칠각형은 작도할 수 없다.`, why:R`탑 법칙으로 $[\mathbb Q(\beta):\mathbb Q]$는 $[F_n:\mathbb Q]=2^n$의 약수 → $2^k$.`}
  ]}
 ],
 answer:R`(1) $x^3+x^2-2x-1$ (2) $3$, 2의 거듭제곱이 아니므로 작도 불가능`,
 half:[R`**$\zeta^3$으로 나누어 $\alpha$에 관한 3차식**을 만들면 절반.`, R`**작도 가능 ⇒ 차수가 $2^k$** 근거를 쓰고 3과 비교.`],
 traps:[R`$\zeta$의 최소다항식(6차)과 $\alpha$의 최소다항식(3차)을 혼동하지 않기. $[\mathbb Q(\zeta):\mathbb Q(\alpha)]=2$.`, R`'차수가 2의 거듭제곱이면 작도 가능'은 역이 일반적으로 성립하지 않아요(갈루아군 위수가 2의 거듭제곱이어야 함).`]},

// ═════════════ 갈루아이론 › 갈루아 대응 ═════════════
{cat:'galois', sub:'corr', kind:'기입형', pts:2, cards:[],
 title:R`$\mathbb Q(\zeta_{15})$의 중간체 개수`,
 problem:R`$\zeta=e^{2\pi i/15}$일 때, $\mathbb{Q}\subseteq E\subseteq\mathbb{Q}(\zeta)$를 만족하는 체 $E$의 개수를 구하시오. [2점]`,
 idea:R`$\mathrm{Gal}(\mathbb Q(\zeta_{15})/\mathbb Q)\cong\mathbb Z_{15}^*\cong\mathbb Z_2\times\mathbb Z_4$ → **부분군 개수 = 중간체 개수** = 8.`,
 flow:[{k:'thm',t:'Gal(ℚ(ζₙ)/ℚ) ≅ ℤₙ*',d:''},{k:'calc',t:'ℤ₁₅* ≅ ℤ₂×ℤ₄',d:'위수 4 원소 있음, 위수 2 원소 3개'},{k:'calc',t:'ℤ₂×ℤ₄의 부분군 8개',d:'1+3+3+1'},{k:'goal',t:'8',d:''}],
 concepts:[C.galcyc, C.unitgrp, C.ftgt],
 methods:[
  {name:'부분군 세기', steps:[
   {t:'갈루아군', b:R`$\mathrm{Gal}(\mathbb Q(\zeta)/\mathbb Q)\cong\mathbb Z_{15}^*=\{1,2,4,7,8,11,13,14\}$이고 위수는 8이다. $2$의 위수는 4이고, 위수 2인 원소는 $4,11,14$의 세 개이다. 순환군 $\mathbb Z_8$이라면 위수 2인 원소가 하나뿐이므로, 이 군은 $\mathbb Z_2\times\mathbb Z_4$와 동형이다.`, why:R`$\mathbb Z_{15}^*\cong\mathbb Z_3^*\times\mathbb Z_5^*\cong\mathbb Z_2\times\mathbb Z_4$ (중국인의 나머지 정리)로 바로 봐도 돼요.`},
   {t:'부분군', b:R`$\mathbb Z_2\times\mathbb Z_4$의 부분군은 위수 1인 것 1개, 위수 2인 것 3개, 위수 4인 것으로 순환군 $\langle(0,1)\rangle,\langle(1,1)\rangle$ 2개와 $\{0,(1,0),(0,2),(1,2)\}$ 1개를 합한 3개, 위수 8인 것 1개이므로 모두 8개이다.`},
   {t:'갈루아 대응', b:R`갈루아 기본정리에 의하여 중간체($\mathbb Q$와 $\mathbb Q(\zeta)$ 포함)는 갈루아군의 부분군과 일대일로 대응하므로 구하는 체 $E$의 개수는 $8$이다.`}
  ]}
 ],
 answer:R`$8$`,
 check:[R`문제에서 양 끝 체($\mathbb Q$, $\mathbb Q(\zeta)$)를 포함하는지 확인.`],
 traps:[R`$|\mathrm{Gal}|=8$이라고 $\mathbb Z_8$로 보면 부분군 4개 → 오답. 군의 구조를 먼저 확인.`]},

{cat:'galois', sub:'corr', kind:'서술형', pts:4, cards:[],
 title:R`$x^4-3$의 분해체: 이차 부분체와 갈루아인 중간체 개수`,
 problem:R`$f(x)=x^4-3\in\mathbb{Q}[x]$의 $\mathbb{Q}$ 위의 분해체를 $K$라 하자. 다음 물음에 답하시오. [4점]

(1) $[K:\mathbb{Q}]$를 구하고, $\mathbb{Q}$ 위의 확대차수가 $2$인 $K$의 부분체를 모두 구하시오.
(2) $\mathbb{Q}\subseteq E\subseteq K$이고 $E$가 $\mathbb{Q}$ 위의 갈루아 확대인 체 $E$의 개수를 구하시오.`,
 idea:R`$K=\mathbb Q(\sqrt[4]3,i)$, 차수 8, 갈루아군 $D_4$. 이차 부분체 ↔ 지수 2 부분군 3개, 갈루아인 중간체 ↔ **정규부분군** 6개.`,
 flow:[{k:'calc',t:'K = ℚ(∜3, i), [K:ℚ] = 4·2 = 8',d:''},{k:'thm',t:'Gal ≅ D₄',d:'r: ∜3→i∜3, s: i→−i'},{k:'calc',t:'지수 2 부분군 3개 ↔ ℚ(√3), ℚ(i), ℚ(√−3)',d:''},{k:'thm',t:'갈루아인 중간체 ↔ 정규부분군',d:'D₄: 1, Z, 위수4 셋, D₄ → 6'},{k:'goal',t:'8 / 세 이차체 / 6',d:''}],
 concepts:[C.splitting, C.ftgt, C.galnormal, C.eisen],
 methods:[
  {name:'갈루아 대응', steps:[
   {t:'분해체와 차수', b:R`$x^4-3$의 근은 $\pm\sqrt[4]3,\ \pm i\sqrt[4]3$이므로 $K=\mathbb Q(\sqrt[4]3,i)$이다. $x^4-3$은 $p=3$에 대한 아이젠슈타인 판정법으로 기약이므로 $[\mathbb Q(\sqrt[4]3):\mathbb Q]=4$이다. $\mathbb Q(\sqrt[4]3)\subset\mathbb R$이므로 $i\notin\mathbb Q(\sqrt[4]3)$이고 $[K:\mathbb Q(\sqrt[4]3)]=2$이다. 따라서 $[K:\mathbb Q]=8$이다.`},
   {t:'갈루아군', b:R`$r:\sqrt[4]3\mapsto i\sqrt[4]3,\ i\mapsto i$ (위수 4)와 $s:\sqrt[4]3\mapsto\sqrt[4]3,\ i\mapsto -i$ (위수 2)는 갈루아군의 원소이고 $srs=r^{-1}$을 만족한다. 갈루아군의 위수가 8이므로 $\mathrm{Gal}(K/\mathbb Q)=\langle r,s\rangle\cong D_4$이다.`},
   {t:'이차 부분체', b:R`$\mathbb Q$ 위 차수 2인 부분체는 지수 2인 부분군에 대응한다. $D_4$의 지수 2인 부분군은 $\langle r\rangle,\ \langle r^2,s\rangle,\ \langle r^2,rs\rangle$의 3개이고, 각각의 고정체는 $\mathbb Q(i)$, $\mathbb Q(\sqrt3)$, $\mathbb Q(\sqrt{-3})$이다. 따라서 차수 2인 부분체는 이 세 개이다.`, why:R`$(\sqrt[4]3)^2=\sqrt3$은 $r^2$, $s$가 고정해요. $i\sqrt3=\sqrt{-3}$은 $r^2$, $rs$가 고정해요. 세 체는 모두 $K$ 안에 있고 서로 달라요.`},
   {t:'(2) 정규부분군', b:R`(2) 갈루아 기본정리에 의하여 $E/\mathbb Q$가 갈루아 확대인 것은 대응 부분군이 정규부분군인 것과 동치이다. $D_4$의 정규부분군은 $\{e\}$, 중심 $\{e,r^2\}$, 지수 2인 부분군 3개, $D_4$로 모두 6개이다. 따라서 구하는 체는 $\mathbb Q$, $K$, 이차체 3개, $\mathbb Q(\sqrt3,i)$의 **6개**이다.`, why:R`지수 2 부분군은 항상 정규라 이차체는 전부 갈루아. 위수 2 부분군 중 정규인 것은 중심 $\{e,r^2\}$뿐이에요.`}
  ]}
 ],
 answer:R`(1) $8$; $\mathbb Q(\sqrt3),\ \mathbb Q(i),\ \mathbb Q(\sqrt{-3})$ (2) $6$`,
 half:[R`**$K=\mathbb Q(\sqrt[4]3,i)$, $[K:\mathbb Q]=8$, $\mathrm{Gal}\cong D_4$**.`, R`**갈루아인 중간체 ↔ 정규부분군** 대응을 쓰고 개수 세기.`],
 traps:[R`$\mathbb Q(\sqrt[4]3)$은 $\mathbb Q$ 위 갈루아가 아니에요(복소근이 없음). 차수 4인 중간체 중 갈루아는 $\mathbb Q(\sqrt3,i)$ 하나.`, R`$\mathbb Q(\sqrt{-3})$을 빠뜨리기 쉬워요.`]},

// ═════════════ 갈루아이론 › 자기동형사상·고정체 ═════════════
{cat:'galois', sub:'auto', kind:'기입형', pts:2, cards:['autocount'],
 title:R`$\mathrm{Aut}(\mathbb Q(\sqrt[3]2,\sqrt3)/\mathbb Q)$의 위수`,
 problem:R`체 $K=\mathbb{Q}(\sqrt[3]{2},\sqrt{3})$에 대하여 $K$의 $\mathbb{Q}$-자기동형사상 전체의 군 $\mathrm{Aut}(K/\mathbb{Q})$의 위수를 구하시오. [2점]`,
 idea:R`자기동형사상은 $\sqrt[3]2$를 **$K$ 안에 있는** $x^3-2$의 근으로만 보낼 수 있어요. $K\subset\mathbb R$이라 실근 $\sqrt[3]2$ 하나뿐 → $\sqrt3\mapsto\pm\sqrt3$만 자유 → 2.`,
 flow:[{k:'thm',t:'σ(α)는 α의 켤레 중 K 안에 있는 것',d:''},{k:'calc',t:'K ⊂ ℝ → ∛2 ↦ ∛2만',d:''},{k:'calc',t:'√3 ↦ ±√3',d:''},{k:'goal',t:'2',d:''}],
 concepts:[C.galois, C.normalroots],
 methods:[
  {name:'생성원의 상 세기', steps:[
   {t:R`$\sqrt[3]2$의 상`, b:R`$\sigma\in\mathrm{Aut}(K/\mathbb Q)$이면 $\sigma(\sqrt[3]2)^3=2$이므로 $\sigma(\sqrt[3]2)\in\{\sqrt[3]2,\ \omega\sqrt[3]2,\ \omega^2\sqrt[3]2\}\cap K$이다. $K\subset\mathbb R$이므로 $\sigma(\sqrt[3]2)=\sqrt[3]2$뿐이다.`},
   {t:R`$\sqrt3$의 상`, b:R`또 $\sigma(\sqrt3)=\pm\sqrt3$이고 두 값 모두 $K$에 속한다. $x^2-3$은 $\mathbb Q(\sqrt[3]2)$ 위에서 기약이므로 두 경우 모두 실제로 자기동형사상이 존재한다.`},
   {t:'답', b:R`따라서 $|\mathrm{Aut}(K/\mathbb Q)|=1\times2=2$이다. (이는 $[K:\mathbb Q]=6$보다 작으므로 $K/\mathbb Q$는 갈루아 확대가 아니다.)`}
  ]}
 ],
 answer:R`$2$`,
 check:[R`$|\mathrm{Aut}|=[K:\mathbb Q]$는 **갈루아 확대일 때만** 성립.`],
 traps:[R`확대차수 6을 그대로 답으로 쓰기 쉬워요. $K$가 실수체라는 점을 놓치지 않기.`]},

{cat:'galois', sub:'auto', kind:'서술형', pts:4, cards:['autocount'],
 title:R`$\mathbb Q(\sqrt2,\sqrt5)$에서 고정체와 상대 최소다항식`,
 problem:R`$K=\mathbb{Q}(\sqrt{2},\sqrt{5})$이고, $\sigma\in\mathrm{Gal}(K/\mathbb{Q})$가 $\sigma(\sqrt2)=-\sqrt2$, $\sigma(\sqrt5)=-\sqrt5$를 만족한다. $H=\langle\sigma\rangle$의 고정체 $K^H$를 구하고, $\alpha=\sqrt2+\sqrt5$의 $K^H$ 위의 최소다항식을 구하시오. [4점]`,
 idea:R`$\sigma(\sqrt{10})=\sqrt{10}$ → 고정체는 차수 2인 $\mathbb Q(\sqrt{10})$. $\alpha$의 $K^H$ 위 켤레는 $\alpha,\ \sigma(\alpha)=-\alpha$ → $(x-\alpha)(x+\alpha)=x^2-\alpha^2$.`,
 flow:[{k:'thm',t:'[K:K^H] = |H| = 2',d:'→ [K^H:ℚ] = 2'},{k:'calc',t:'σ(√10) = √10',d:''},{k:'goal',t:'K^H = ℚ(√10)',d:''},{k:'calc',t:'α² = 7 + 2√10',d:''},{k:'goal',t:'x² − (7 + 2√10)',d:''}],
 concepts:[C.fixed, C.ftgt, C.minpoly],
 methods:[
  {name:'갈루아 기본정리', steps:[
   {t:'고정체의 차수', b:R`$[K:\mathbb Q]=4$이고 $|H|=2$이므로 갈루아 기본정리에 의하여 $[K:K^H]=|H|=2$이고 $[K^H:\mathbb Q]=2$이다.`},
   {t:'고정체 찾기', b:R`$\sigma(\sqrt{10})=\sigma(\sqrt2)\sigma(\sqrt5)=(-\sqrt2)(-\sqrt5)=\sqrt{10}$이므로 $\mathbb Q(\sqrt{10})\subseteq K^H$이다. 두 체의 $\mathbb Q$ 위 차수가 모두 2이므로 $K^H=\mathbb Q(\sqrt{10})$이다.`},
   {t:'최소다항식', b:R`$K/K^H$는 갈루아 확대이므로 $\alpha$의 $K^H$ 위 켤레는 $H$에 의한 상 $\{\alpha,\sigma(\alpha)\}=\{\alpha,-\alpha\}$이다. 따라서 최소다항식은
$$m(x)=(x-\alpha)(x+\alpha)=x^2-\alpha^2=x^2-(7+2\sqrt{10})$$이다.`, why:R`$\alpha\notin K^H$이므로 차수는 1이 아니고, $[K:K^H]=2$이므로 최소다항식은 2차예요. 계수 $7+2\sqrt{10}\in K^H$ ✓.`}
  ]},
  {name:'직접 계산', steps:[
   {t:'제곱', b:R`$\alpha^2=2+5+2\sqrt{10}=7+2\sqrt{10}\in\mathbb Q(\sqrt{10})$이므로 $\alpha$는 $x^2-(7+2\sqrt{10})$의 근이다. 만약 $\alpha\in\mathbb Q(\sqrt{10})$이면 $\sigma(\alpha)=\alpha$인데 $\sigma(\alpha)=-\alpha\ne\alpha$이므로 모순이다. 따라서 이 이차식이 $\alpha$의 $K^H$ 위 최소다항식이다.`}
  ]}
 ],
 answer:R`$K^H=\mathbb Q(\sqrt{10})$, 최소다항식 $x^2-(7+2\sqrt{10})$`,
 half:[R`**$[K^H:\mathbb Q]=2$와 $\sigma(\sqrt{10})=\sqrt{10}$**으로 고정체 결정.`, R`**켤레가 $\pm\alpha$**임을 보이고 2차식 완성.`],
 traps:[R`$\mathbb Q$ 위 최소다항식 $x^4-14x^2+9$를 쓰면 오답. '어느 체 위'인지 확인.`]},

// ═════════════ 갈루아이론 › 유한체 ═════════════
{cat:'galois', sub:'finite', kind:'기입형', pts:2, cards:['irrcount'],
 title:R`$\mathbb F_2$ 위 6차 모닉 기약다항식의 개수`,
 problem:R`유한체 $\mathbb{Z}_2$ 위에서 차수가 $6$인 모닉(monic) 기약다항식의 개수를 구하시오. [2점]`,
 idea:R`$\mathbb F_{64}$의 원소 중 **더 작은 부분체($\mathbb F_8,\mathbb F_4$)에 속하지 않는 것**이 6차 기약다항식의 근. $64-8-4+2=54$, 6개씩 묶어 $9$.`,
 flow:[{k:'thm',t:'𝔽₆₄의 부분체: 𝔽₂, 𝔽₄, 𝔽₈',d:''},{k:'calc',t:'|𝔽₈ ∪ 𝔽₄| = 8+4−2 = 10',d:''},{k:'calc',t:'64 − 10 = 54',d:''},{k:'goal',t:'54 / 6 = 9',d:''}],
 concepts:[C.finite, C.finsub],
 methods:[
  {name:'원소 세기', steps:[
   {t:'차수 6 원소', b:R`$\alpha\in\mathbb F_{64}$의 $\mathbb F_2$ 위 차수 $[\mathbb F_2(\alpha):\mathbb F_2]$는 6의 약수 $1,2,3,6$ 중 하나이다. 차수가 6이 아닌 원소는 $\mathbb F_8\cup\mathbb F_4$에 속하고, $\mathbb F_8\cap\mathbb F_4=\mathbb F_2$이므로 그 개수는 $8+4-2=10$이다. 따라서 차수가 6인 원소는 $64-10=54$개이다.`},
   {t:'묶기', b:R`차수 6인 모닉 기약다항식은 각각 서로 다른 근 6개를 가지며 그 근은 모두 차수 6인 원소이고, 차수 6인 원소는 정확히 하나의 기약다항식의 근이다. 따라서 구하는 개수는 $54/6=9$이다.`}
  ]},
  {name:'뫼비우스 공식', steps:[
   {t:'공식', b:R`유한체 $\mathbb F_q$ 위 차수 $n$인 모닉 기약다항식의 개수는 $N_q(n)=\dfrac1n\sum_{d\mid n}\mu(d)q^{n/d}$이므로
$$N_2(6)=\dfrac16(2^6-2^3-2^2+2^1)=\dfrac{54}6=9$$이다.`}
  ]}
 ],
 answer:R`$9$`,
 check:[R`$\mathbb F_4\cap\mathbb F_8=\mathbb F_2$라서 2개를 다시 더해요.`],
 traps:[R`$(64-2)/6$처럼 $\mathbb F_2$만 빼면 나누어떨어지지도 않아요.`]},

{cat:'galois', sub:'finite', kind:'서술형', pts:4, cards:['irrcount'],
 title:R`$\mathbb F_{3^6}$의 부분체와 $\mathbb F_3(\alpha)=\mathbb F_{3^6}$인 원소의 개수`,
 problem:R`$F$를 원소의 개수가 $3^6$인 유한체라 하자. 다음 물음에 답하시오. [4점]

(1) $F$의 부분체를 모두 구하고 각각의 원소 개수를 쓰시오.
(2) $\mathbb{Z}_3(\alpha)=F$를 만족하는 $\alpha\in F$의 개수를 구하고, 이를 이용하여 $\mathbb{Z}_3$ 위에서 차수가 $6$인 모닉 기약다항식의 개수를 구하시오.`,
 idea:R`부분체 ↔ 6의 약수 $1,2,3,6$. $\mathbb Z_3(\alpha)=F$ ⟺ $\alpha$가 극대 진부분체 $\mathbb F_{27},\mathbb F_9$에 없음 → $729-27-9+3=696$, 기약다항식 $696/6=116$.`,
 flow:[{k:'thm',t:'𝔽_{pⁿ}의 부분체 ↔ n의 약수',d:''},{k:'calc',t:'𝔽₃, 𝔽₉, 𝔽₂₇, 𝔽₇₂₉',d:''},{k:'calc',t:'729 − |𝔽₂₇ ∪ 𝔽₉| = 729 − 33 = 696',d:''},{k:'goal',t:'696, 116',d:''}],
 concepts:[C.finite, C.finsub, C.frob],
 methods:[
  {name:'부분체 격자와 포함·배제', steps:[
   {t:'(1) 부분체', b:R`(1) $\mathbb F_{p^n}$의 부분체는 $n$의 약수 $d$마다 정확히 하나씩 있고 그것은 $\mathbb F_{p^d}$이다. $6$의 약수는 $1,2,3,6$이므로 $F$의 부분체는 $\mathbb F_3$(3개), $\mathbb F_9$(9개), $\mathbb F_{27}$(27개), $F$(729개)이다.`, why:R`$\mathbb F_{p^d}=\{x\mid x^{p^d}=x\}$로 유일하게 정해져요. $d\nmid n$이면 차수 조건(탑 법칙) 때문에 부분체가 될 수 없어요.`},
   {t:'(2) 생성 원소', b:R`(2) $\mathbb Z_3(\alpha)\ne F$인 것은 $\alpha$가 $F$의 진부분체에 속하는 것, 즉 $\alpha\in\mathbb F_{27}\cup\mathbb F_9$인 것과 동치이다($\mathbb F_3$은 두 체에 모두 포함된다). $\mathbb F_{27}\cap\mathbb F_9=\mathbb F_3$이므로 $|\mathbb F_{27}\cup\mathbb F_9|=27+9-3=33$이고, 구하는 $\alpha$의 개수는 $729-33=696$이다.`},
   {t:'기약다항식', b:R`$\mathbb Z_3(\alpha)=F$인 $\alpha$는 차수 6인 모닉 기약다항식의 근이다. 유한체는 완전체이므로 그러한 기약다항식은 서로 다른 근 6개를 가지며, 그 근은 모두 위 696개 중에 있다. 따라서 차수 6인 모닉 기약다항식의 개수는 $696/6=116$이다.`}
  ]}
 ],
 answer:R`(1) $\mathbb F_3,\ \mathbb F_9,\ \mathbb F_{27},\ F$ (원소 3, 9, 27, 729개) (2) $696$개, $116$개`,
 half:[R`**부분체 ↔ 6의 약수** 4개를 원소 수와 함께.`, R`**$729-(27+9-3)=696$**과 **$\div 6$**.`],
 traps:[R`$\mathbb F_9\cap\mathbb F_{27}=\mathbb F_3$ (2와 3의 최대공약수 1). 교집합을 $\mathbb F_9$로 보지 않기.`, R`$\mathbb F_9$가 $\mathbb F_{27}$의 부분체는 아니에요(2∤3).`]},

// ═════════════ 군론 › 순환군 ═════════════
{cat:'group', sub:'cyclic', kind:'기입형', pts:2, cards:['autzn'],
 title:R`$\mathrm{Aut}(\mathbb Z_{20})$에서 위수 4인 원소의 개수`,
 problem:R`덧셈군 $\mathbb{Z}_{20}$의 자기동형사상군 $\mathrm{Aut}(\mathbb{Z}_{20})$에서 위수(order)가 $4$인 원소의 개수를 구하시오. [2점]`,
 idea:R`$\mathrm{Aut}(\mathbb Z_n)\cong\mathbb Z_n^*$ ($\phi_a(x)=ax$). $\mathbb Z_{20}^*\cong\mathbb Z_4^*\times\mathbb Z_5^*\cong\mathbb Z_2\times\mathbb Z_4$ → 위수 4 원소 4개.`,
 flow:[{k:'thm',t:'Aut(ℤₙ) ≅ ℤₙ*',d:'자기동형사상은 1의 상으로 결정'},{k:'calc',t:'ℤ₂₀* = {1,3,7,9,11,13,17,19}',d:''},{k:'calc',t:'위수 4: 3, 7, 13, 17',d:''},{k:'goal',t:'4',d:''}],
 concepts:[C.unitgrp, C.cycgen],
 methods:[
  {name:'직접 계산', steps:[
   {t:'동형', b:R`$\mathbb Z_{20}$의 자기동형사상 $\phi$는 생성원 1의 상 $a=\phi(1)$로 결정되고, $a$는 생성원이어야 하므로 $\phi_a(x)=ax$, $\gcd(a,20)=1$이다. $\phi_a\circ\phi_b=\phi_{ab}$이므로 $\mathrm{Aut}(\mathbb Z_{20})\cong\mathbb Z_{20}^*$이다.`},
   {t:'위수', b:R`$\mathbb Z_{20}^*=\{1,3,7,9,11,13,17,19\}$에서 $3^2=9$, $3^4=81\equiv1$이므로 3의 위수는 4이고, 같은 방법으로 $7,13,17$의 위수도 4이다. $9,11,19$의 위수는 2, $1$의 위수는 1이다. 따라서 위수가 4인 원소는 **4개**이다.`}
  ]},
  {name:'구조 이용', steps:[
   {t:'분해', b:R`중국인의 나머지 정리에 의하여 $\mathbb Z_{20}^*\cong\mathbb Z_4^*\times\mathbb Z_5^*\cong\mathbb Z_2\times\mathbb Z_4$이다. 원소의 위수가 4인 것은 둘째 성분의 위수가 4인 것과 동치이므로 그 개수는 $2\times2=4$이다.`}
  ]}
 ],
 answer:R`$4$`,
 check:[R`$|\mathrm{Aut}(\mathbb Z_{20})|=\varphi(20)=8$인지 먼저 확인.`],
 traps:[R`$\mathrm{Aut}(\mathbb Z_{20})$을 $\mathbb Z_{20}$과 같은 군으로 착각하지 않기.`]},

{cat:'group', sub:'cyclic', kind:'서술형', pts:4, cards:[],
 title:R`$\mathbb Z_{60}$에서 $\langle18\rangle\cap\langle45\rangle$, $\langle18\rangle+\langle45\rangle$`,
 problem:R`덧셈군 $\mathbb{Z}_{60}$의 부분군 $H=\langle 18\rangle$, $K=\langle 45\rangle$에 대하여 다음을 구하시오. [4점]

(1) $|H|$, $|K|$
(2) $H\cap K$와 $H+K$를 각각 하나의 원소로 생성되는 부분군으로 나타내고, 그 위수를 구하시오.`,
 idea:R`$\langle a\rangle=\langle\gcd(a,60)\rangle$. $H=\langle6\rangle$, $K=\langle15\rangle$. 교집합 = $\langle\mathrm{lcm}(6,15)\rangle=\langle30\rangle$, 합 = $\langle\gcd(6,15)\rangle=\langle3\rangle$.`,
 flow:[{k:'thm',t:'⟨a⟩ = ⟨gcd(a,n)⟩',d:''},{k:'calc',t:'H = ⟨6⟩ (위수 10), K = ⟨15⟩ (위수 4)',d:''},{k:'calc',t:'H∩K = ⟨30⟩, H+K = ⟨3⟩',d:''},{k:'goal',t:'위수 2, 20',d:''}],
 concepts:[C.cycgen, C.cyclicsub, C.cyclcm],
 methods:[
  {name:'약수 대응', steps:[
   {t:'(1)', b:R`(1) $\gcd(18,60)=6$이므로 $H=\langle6\rangle$이고 $|H|=60/6=10$이다. $\gcd(45,60)=15$이므로 $K=\langle15\rangle$이고 $|K|=60/15=4$이다.`, why:R`순환군 $\mathbb Z_n$의 부분군은 $n$의 약수 $d$마다 $\langle d\rangle$ 하나뿐이고 위수는 $n/d$예요.`},
   {t:'교집합', b:R`(2) $x\in H\cap K$인 것은 $6\mid x$이고 $15\mid x$인 것, 즉 $30\mid x$인 것과 동치이다. 따라서 $H\cap K=\langle30\rangle=\{0,30\}$이고 위수는 2이다.`},
   {t:'합', b:R`$H+K=\{6s+15t\}$이고 베주 항등식에 의하여 이는 $\langle\gcd(6,15)\rangle=\langle3\rangle$이다. 따라서 $H+K=\langle3\rangle$이고 위수는 $60/3=20$이다.`, why:R`베주 항등식: $6s+15t$꼴의 수는 정확히 $3$의 배수.`},
   {t:'검산', b:R`(검산) $|H+K|=\dfrac{|H||K|}{|H\cap K|}=\dfrac{10\cdot4}{2}=20$으로 일치한다.`}
  ]}
 ],
 answer:R`(1) $|H|=10$, $|K|=4$ (2) $H\cap K=\langle30\rangle$ (위수 2), $H+K=\langle3\rangle$ (위수 20)`,
 half:[R`**$H=\langle6\rangle$, $K=\langle15\rangle$**로 바꾸면 절반.`, R`**lcm → 교집합, gcd → 합**.`],
 traps:[R`위수끼리 lcm/gcd를 하는 게 아니라 생성원끼리. 위수로 보면 교집합 위수 $\gcd(10,4)=2$, 합 위수 $\mathrm{lcm}(10,4)=20$으로 맞는지 검산만.`]},

// ═════════════ 군론 › 원소의 위수 ═════════════
{cat:'group', sub:'order', kind:'기입형', pts:2, cards:[],
 title:R`$S_8$에서 원소의 위수의 최댓값`,
 problem:R`대칭군 $S_8$의 원소의 위수(order) 중 가장 큰 값을 구하시오. [2점]`,
 idea:R`위수 = 순환 분해 길이들의 **최소공배수**. 합이 8 이하인 길이 조합 중 lcm 최대: $3+5$ → 15.`,
 flow:[{k:'thm',t:'위수 = 순환 길이의 lcm',d:''},{k:'calc',t:'8의 분할 비교',d:'8→8, 7+1→7, 6+2→6, 5+3→15, 4+3+1→12'},{k:'goal',t:'15',d:''}],
 concepts:[C.cycdec],
 methods:[
  {name:'분할 비교', steps:[
   {t:'후보', b:R`$S_8$의 원소는 서로소인 순환치환의 곱으로 나타나고, 그 위수는 순환 길이들의 최소공배수이다. 따라서 8의 분할에 대하여 길이들의 최소공배수를 비교하면 $\{8\}:8$, $\{7,1\}:7$, $\{6,2\}:6$, $\{5,3\}:15$, $\{4,3,1\}:12$, $\{5,2,1\}:10$, $\{4,4\}:4$, $\{3,3,2\}:6$, $\{6,1,1\}:6$ 등이고, 그 최댓값은 $15$이다.`, why:R`서로소인 길이를 고를수록 lcm이 커져요. $2+3+... $보다 $3+5$처럼 큰 서로소 두 개가 유리해요.`}
  ]}
 ],
 answer:R`$15$`,
 check:[R`$(1\,2\,3)(4\,5\,6\,7\,8)$로 실제로 위수 15 원소가 있음을 확인.`],
 traps:[R`$2\cdot3\cdot... $로 $\{2,3,3\}$처럼 lcm이 곱보다 작아지는 경우 주의.`]},

{cat:'group', sub:'order', kind:'서술형', pts:4, cards:[],
 title:R`$\mathbb Z_6\times\mathbb Z_{10}$에서 위수 15인 원소·부분군의 개수`,
 problem:R`군 $G=\mathbb{Z}_6\times\mathbb{Z}_{10}$에 대하여 다음 물음에 답하시오. [4점]

(1) 위수(order)가 $15$인 $G$의 원소의 개수를 구하시오.
(2) 위수가 $15$인 $G$의 부분군의 개수를 구하고, $G$가 순환군인지 판정하시오.`,
 idea:R`$|(a,b)|=\mathrm{lcm}(|a|,|b|)=15$ ⟺ $|a|=3$, $|b|=5$ → $2\times4=8$. 위수 15 부분군은 순환군($\mathbb Z_{15}$)이고 생성원 $\varphi(15)=8$개 → 1개. $\gcd(6,10)\ne1$이라 비순환.`,
 flow:[{k:'thm',t:'|(a,b)| = lcm(|a|,|b|)',d:''},{k:'calc',t:'|a| ∈ {1,2,3,6}, |b| ∈ {1,2,5,10}',d:'lcm=15 ⟺ (3,5)'},{k:'calc',t:'φ(3)·φ(5) = 2·4 = 8',d:''},{k:'calc',t:'부분군: 8 / φ(15) = 1',d:''},{k:'goal',t:'8, 1, 순환군 아님',d:''}],
 concepts:[C.dirprod, C.zmzn, C.cycgen],
 methods:[
  {name:'성분별 위수', steps:[
   {t:'(1)', b:R`(1) $\mathbb Z_6$의 원소의 위수는 $1,2,3,6$, $\mathbb Z_{10}$의 원소의 위수는 $1,2,5,10$이다. $(a,b)$의 위수 $\mathrm{lcm}(|a|,|b|)$가 15이려면 짝수 위수가 없고 3과 5를 모두 포함해야 하므로 $|a|=3,\ |b|=5$이다. $\mathbb Z_6$에서 위수 3인 원소는 $\varphi(3)=2$개($2,4$), $\mathbb Z_{10}$에서 위수 5인 원소는 $\varphi(5)=4$개이므로 구하는 개수는 $2\times4=8$이다.`},
   {t:'(2) 부분군', b:R`(2) $15=3\cdot5$이고 $3\nmid5-1$이므로 위수 15인 군은 순환군이다. 따라서 위수 15인 부분군은 위수 15인 원소로 생성되고, 하나의 부분군에는 생성원이 $\varphi(15)=8$개 있다. 위수 15인 원소가 8개뿐이므로 위수 15인 부분군은 **1개**이다.`, why:R`사실 $G$의 위수 15 원소는 모두 $\{0,2,4\}\times\{0,2,4,6,8\}$ 안에 있고, 이 집합이 바로 그 부분군이에요.`},
   {t:'순환 판정', b:R`$\mathbb Z_m\times\mathbb Z_n$이 순환군일 필요충분조건은 $\gcd(m,n)=1$이다. $\gcd(6,10)=2$이므로 $G$는 순환군이 아니다. (실제로 원소의 위수의 최댓값은 $\mathrm{lcm}(6,10)=30<60$이다.)`}
  ]}
 ],
 answer:R`(1) $8$ (2) $1$개, 순환군이 아니다`,
 half:[R`**$|a|=3,\ |b|=5$**를 끌어내면 절반.`, R`**부분군 개수 = 원소 수 ÷ $\varphi(15)$**.`],
 traps:[R`$|a|=3$, $|b|=10$처럼 짝수가 섞이면 lcm이 30이에요.`]},

// ═════════════ 군론 › 준동형사상 ═════════════
{cat:'group', sub:'hom', kind:'기입형', pts:2, cards:['homcount'],
 title:R`준동형사상 $\mathbb Z_{20}\to\mathbb Z_{30}$의 개수`,
 problem:R`군 준동형사상 $\phi:\mathbb{Z}_{20}\to\mathbb{Z}_{30}$의 개수를 구하시오. [2점]`,
 idea:R`$\phi$는 $\phi(1)=a$로 결정, 조건은 $20a\equiv0\pmod{30}$ ⟺ $a$의 위수가 20의 약수 → 개수 $\gcd(20,30)=10$.`,
 flow:[{k:'thm',t:'φ는 φ(1)로 결정',d:''},{k:'calc',t:'20a ≡ 0 (mod 30) ⟺ 3 | 2a ⟺ 3 | a',d:''},{k:'goal',t:'a ∈ {0,3,…,27} → 10',d:''}],
 concepts:[C.hom, C.cycgen],
 methods:[
  {name:'생성원의 상', steps:[
   {t:'조건', b:R`$\phi(1)=a$라 하면 $\phi(k)=ka$이다. $\phi$가 잘 정의되려면 $\phi(20)=\phi(0)$, 즉 $20a\equiv0\pmod{30}$이어야 하고, 이는 $30\mid20a$, 즉 $3\mid2a$, 즉 $3\mid a$와 동치이다. 역으로 $3\mid a$이면 $\phi(k)=ka$는 준동형사상이다.`},
   {t:'개수', b:R`따라서 $a\in\{0,3,6,\dots,27\}$이고 준동형사상의 개수는 $10=\gcd(20,30)$이다.`, why:R`일반적으로 $\mathbb Z_m\to\mathbb Z_n$ 준동형사상은 $\gcd(m,n)$개예요.`}
  ]}
 ],
 answer:R`$10$`,
 check:[R`영사상($a=0$)도 준동형사상이므로 포함.`],
 traps:[R`'전사인 것', '단사인 것'을 묻는지 확인. 여기서는 전체 개수.`]},

{cat:'group', sub:'hom', kind:'서술형', pts:4, cards:['homcount'],
 title:R`준동형사상 $S_3\to\mathbb Z_6$, $\mathbb Z_6\to S_3$의 개수`,
 problem:R`대칭군 $S_3$와 덧셈군 $\mathbb{Z}_6$에 대하여 다음 물음에 답하시오. [4점]

(1) 군 준동형사상 $\phi:S_3\to\mathbb{Z}_6$의 개수를 구하시오.
(2) 군 준동형사상 $\psi:\mathbb{Z}_6\to S_3$의 개수를 구하시오.`,
 idea:R`(1) 상이 아벨군이라 $\ker\phi\supseteq A_3$ → $S_3/A_3\cong\mathbb Z_2\to\mathbb Z_6$로 바뀜 → 2개. (2) $\psi(1)=g$, 조건 $g^6=e$ → $S_3$ 원소 6개 모두 → 6개.`,
 flow:[{k:'thm',t:'상 ≅ S₃/ker φ, 상 ≤ ℤ₆ (아벨)',d:''},{k:'calc',t:'S₃의 정규부분군: {e}, A₃, S₃ → ker ⊇ A₃',d:''},{k:'calc',t:'ℤ₂ → ℤ₆: 위수 1·2 원소 {0,3}',d:'2개'},{k:'calc',t:'ψ(1)=g, g⁶=e: 6개',d:''},{k:'goal',t:'2, 6',d:''}],
 concepts:[C.hom, C.iso1, C.s3, C.normal],
 methods:[
  {name:'핵 후보와 생성원', steps:[
   {t:'(1) 핵', b:R`(1) $\phi(S_3)\le\mathbb Z_6$는 아벨군이고 제1 동형정리에 의하여 $S_3/\ker\phi\cong\phi(S_3)$이다. $S_3$의 정규부분군은 $\{e\},A_3,S_3$이다. $\ker\phi=\{e\}$이면 $S_3$가 아벨군과 동형이 되어 모순이므로 $\ker\phi\in\{A_3,S_3\}$이다.`},
   {t:'(1) 개수', b:R`$\ker\phi=S_3$인 것은 영사상 1개이다. $\ker\phi=A_3$이면 상의 위수가 2이므로 상은 $\{0,3\}$이고, $\phi$는 호환을 모두 $3$으로, $A_3$의 원소를 $0$으로 보내는 사상 1개이다. 따라서 준동형사상은 **2개**이다.`, why:R`호환은 모두 같은 잉여류 $S_3\setminus A_3$에 있어서 같은 값으로 가야 해요.`},
   {t:'(2)', b:R`(2) $\psi$는 $g=\psi(1)$로 결정되고, $\psi$가 잘 정의될 조건은 $g^6=e$, 즉 $|g|\mid6$이다. $S_3$의 원소의 위수는 $1,2,2,2,3,3$으로 모두 6의 약수이므로 준동형사상은 **6개**이다.`}
  ]}
 ],
 answer:R`(1) $2$ (2) $6$`,
 half:[R`**상이 아벨군 → $\ker\supseteq A_3$**를 쓰면 (1) 절반.`, R`**$|g|\mid6$**인 원소 세기.`],
 traps:[R`(1)을 $\gcd(6,6)=6$으로 계산하면 오답. 순환군 사이에서만 gcd 공식이 통해요.`]},

// ═════════════ 군론 › 군의 구조 ═════════════
{cat:'group', sub:'struct', kind:'기입형', pts:2, cards:['smallgroups'],
 title:R`위수 72인 아벨군의 동형류 개수`,
 problem:R`위수(order)가 $72$인 아벨군을 동형인 것끼리 같은 것으로 볼 때, 서로 다른 아벨군의 개수를 구하시오. [2점]`,
 idea:R`$72=2^3\cdot3^2$. 소수 거듭제곱마다 **지수의 분할 수**를 곱함: $p(3)\cdot p(2)=3\cdot2=6$.`,
 flow:[{k:'thm',t:'유한 아벨군 기본정리',d:''},{k:'calc',t:'2³: 3가지, 3²: 2가지',d:''},{k:'goal',t:'6',d:''}],
 concepts:[C.abcls],
 methods:[
  {name:'분할 수', steps:[
   {t:'2-부분', b:R`$72=2^3\cdot3^2$이다. 유한 아벨군의 기본정리에 의하여 위수 $2^3$인 아벨군은 3의 분할에 대응하는 $\mathbb Z_8,\ \mathbb Z_4\times\mathbb Z_2,\ \mathbb Z_2^3$의 3가지이다.`},
   {t:'3-부분', b:R`위수 $3^2$인 아벨군은 2의 분할에 대응하는 $\mathbb Z_9,\ \mathbb Z_3\times\mathbb Z_3$의 2가지이다.`},
   {t:'곱', b:R`위수 72인 아벨군은 두 부분의 직적이므로 서로 다른 아벨군은 $3\times2=6$개이다.`}
  ]}
 ],
 answer:R`$6$`,
 check:[R`분할 수: $p(1)=1,p(2)=2,p(3)=3,p(4)=5$.`],
 traps:[R`$\mathbb Z_8\times\mathbb Z_9$와 $\mathbb Z_{72}$는 같은 군이에요. 두 번 세지 않기.`]},

{cat:'group', sub:'struct', kind:'서술형', pts:4, cards:['action'],
 title:R`번사이드 보조정리: 정사각형 꼭짓점 3색 칠하기`,
 problem:R`정사각형의 네 꼭짓점을 빨강, 파랑, 노랑 세 가지 색으로 칠하려고 한다(같은 색을 여러 번 써도 되고 쓰지 않는 색이 있어도 된다). 정사각형의 중심에 대한 회전으로 겹쳐지는 두 칠하기를 같은 것으로 볼 때, 서로 다른 칠하기의 개수를 군의 작용(group action)과 번사이드 보조정리를 이용하여 구하시오. [4점]`,
 idea:R`회전군 $C_4=\{0°,90°,180°,270°\}$이 $3^4=81$개 칠하기에 작용. 궤도 수 = 고정점 수의 평균 $=\frac{81+3+9+3}{4}=24$.`,
 flow:[{k:'thm',t:'궤도 수 = (1/|G|) Σ |Fix(g)|',d:''},{k:'calc',t:'0°: 81, 90°·270°: 3, 180°: 9',d:''},{k:'goal',t:'96/4 = 24',d:''}],
 concepts:[],
 methods:[
  {name:'번사이드 보조정리', steps:[
   {t:'작용', b:R`$r$을 $90^\circ$ 회전이라 하면 $G=\{r^0,r,r^2,r^3\}$이 칠하기 전체의 집합 $X$ ($|X|=3^4=81$)에 작용한다. 두 칠하기가 같은 것으로 간주되는 것은 같은 궤도에 속하는 것과 동치이므로, 구하는 수는 궤도의 개수이다.`},
   {t:'고정점', b:R`각 원소가 고정하는 칠하기의 수를 구한다. $r^0$은 81개를 모두 고정한다. $r$과 $r^3$은 네 꼭짓점을 하나의 4-순환으로 옮기므로 네 꼭짓점이 모두 같은 색인 3개만 고정한다. $r^2$는 꼭짓점을 $(1\,3)(2\,4)$로 옮기므로 마주 보는 꼭짓점끼리 같은 색인 $3^2=9$개를 고정한다.`, why:R`$g$로 고정되는 칠하기는 '$g$의 순환마다 한 색'이라 $3^{(\text{순환 개수})}$개예요.`},
   {t:'평균', b:R`번사이드 보조정리에 의하여 궤도의 개수는
$$\dfrac{81+3+9+3}{4}=\dfrac{96}{4}=24$$이다.`}
  ]}
 ],
 answer:R`$24$`,
 half:[R`**번사이드 공식**과 **각 회전의 고정점 수** 중 두 개 이상 맞으면 절반.`],
 traps:[R`$81/4$처럼 단순히 나누면 정수가 안 돼요(궤도 크기가 다 같지 않음).`, R`뒤집기까지 같게 보면 $D_4$로 계산 → 21. 문제 조건 확인.`]},

// ═════════════ 군론 › 부분군의 존재 ═════════════
{cat:'group', sub:'exist', kind:'기입형', pts:2, cards:['sylowuse'],
 title:R`위수 63인 군의 실로우 7-부분군 개수`,
 problem:R`위수(order)가 $63$인 군 $G$의 실로우 $7$-부분군(Sylow 7-subgroup)의 개수를 구하시오. [2점]`,
 idea:R`$63=3^2\cdot7$. $n_7\mid9$이고 $n_7\equiv1\pmod7$ → $1$.`,
 flow:[{k:'thm',t:'n_p | m, n_p ≡ 1 (mod p)',d:''},{k:'calc',t:'n₇ ∈ {1,3,9} ∩ {1,8,…}',d:''},{k:'goal',t:'1',d:''}],
 concepts:[C.sylow],
 methods:[
  {name:'실로우 제3정리', steps:[
   {t:'조건', b:R`$63=7\cdot9$이므로 실로우 정리에 의하여 실로우 7-부분군의 개수 $n_7$은 $n_7\mid 9$, $n_7\equiv1\pmod7$을 만족한다. $9$의 약수 $1,3,9$ 중 $7$로 나눈 나머지가 1인 것은 $1$뿐이므로 $n_7=1$이다.`}
  ]}
 ],
 answer:R`$1$`,
 check:[R`$n_p$는 $|G|/p^k$의 약수(여기서 9)이지 63의 약수 전체가 아님.`],
 traps:[R`$9\equiv2\pmod7$이라 9는 안 돼요.`]},

{cat:'group', sub:'exist', kind:'서술형', pts:4, cards:['sylowuse'],
 title:R`위수 56인 군은 단순군이 아니다`,
 problem:R`위수(order)가 $56$인 군 $G$는 $\{e\}$와 $G$가 아닌 정규부분군을 가짐을 보이시오. [4점]`,
 idea:R`$n_7\in\{1,8\}$. $n_7=1$이면 끝. $n_7=8$이면 위수 7 원소가 $8\times6=48$개 → 남은 **8개 원소가 실로우 2-부분군 하나**를 이뤄 $n_2=1$.`,
 flow:[{k:'calc',t:'56 = 2³·7: n₇ ∈ {1,8}',d:''},{k:'calc',t:'n₇ = 8 → 위수 7 원소 48개',d:'서로 다른 위수 7 부분군은 항등원만 공유'},{k:'calc',t:'남은 8개 = 실로우 2-부분군 하나',d:''},{k:'thm',t:'n_p = 1 ⟺ 실로우 p-부분군이 정규',d:''},{k:'goal',t:'정규부분군 존재',d:''}],
 concepts:[C.sylow, C.uniqnormal, C.lagrange],
 methods:[
  {name:'원소 세기', steps:[
   {t:R`$n_7$의 후보`, b:R`$56=2^3\cdot7$이므로 실로우 정리에 의하여 $n_7\mid8$, $n_7\equiv1\pmod7$이고 $n_7\in\{1,8\}$이다. $n_7=1$이면 유일한 실로우 7-부분군이 정규부분군이므로 증명이 끝난다.`},
   {t:R`$n_7=8$인 경우`, b:R`$n_7=8$이라 하자. 위수 7인 부분군은 위수가 소수이므로 서로 다른 두 부분군의 교집합은 $\{e\}$이고, 각 부분군에는 위수 7인 원소가 6개씩 있다. 따라서 위수 7인 원소는 $8\times6=48$개이다.`},
   {t:'실로우 2-부분군', b:R`위수가 7이 아닌 원소는 $56-48=8$개이다. 실로우 2-부분군(위수 8)은 위수 7인 원소를 포함할 수 없으므로 이 8개의 원소 안에 들어가야 하고, 크기가 8이므로 정확히 이 8개로 이루어진다. 따라서 실로우 2-부분군은 하나뿐이고($n_2=1$) 정규부분군이다.`, why:R`실로우 2-부분군의 원소 위수는 1, 2, 4, 8이라 7일 수 없어요.`},
   {t:'결론', b:R`어느 경우에나 위수 7 또는 8인 정규부분군이 존재하므로, $G$는 $\{e\}$와 $G$가 아닌 정규부분군을 가진다. $\blacksquare$`}
  ]}
 ],
 answer:R`$n_7=1$이면 실로우 7-부분군이, $n_7=8$이면 실로우 2-부분군이 정규부분군`,
 half:[R`**$n_7\in\{1,8\}$**과 **$n_7=1$이면 정규**.`, R`**$n_7=8$ → 원소 48개 → $n_2=1$** 세기 논증.`],
 traps:[R`$n_2\in\{1,7\}$만 보고 끝내면 안 돼요. 두 경우를 엮어야 해요.`]},

// ═════════════ 환론 › 잉여환 ═════════════
{cat:'ring', sub:'quot', kind:'기입형', pts:2, cards:[],
 title:R`$\mathbb Z_3[x]/\langle x^2+1\rangle$에서 $1+x$의 역원`,
 problem:R`잉여환 $\mathbb{Z}_3[x]/\langle x^2+1\rangle$에서 $1+x+\langle x^2+1\rangle$의 곱셈에 대한 역원을 $a+bx+\langle x^2+1\rangle$ ($a,b\in\mathbb{Z}_3$) 꼴로 나타내시오. [2점]`,
 idea:R`$x^2=-1$로 계산. $(1+x)(a+bx)=(a-b)+(a+b)x=1$ → $a=2,\ b=1$.`,
 flow:[{k:'calc',t:'x² ≡ −1',d:''},{k:'calc',t:'a − b = 1, a + b = 0 (mod 3)',d:''},{k:'goal',t:'2 + x',d:''}],
 concepts:[C.quotient, C.polyinv],
 methods:[
  {name:'미정계수', steps:[
   {t:'전개', b:R`$\langle x^2+1\rangle$을 법으로 $x^2\equiv-1$이므로
$$(1+x)(a+bx)=a+(a+b)x+bx^2\equiv(a-b)+(a+b)x$$이다.`},
   {t:'연립', b:R`이것이 1이 되려면 $a-b=1,\ a+b=0$이어야 한다. 두 식을 더하면 $2a=1$이고, $\mathbb Z_3$에서 $2\cdot2=4\equiv1$이므로 $a=2$, $b=-2\equiv1$이다. 따라서 역원은 $2+x+\langle x^2+1\rangle$이다.`},
   {t:'검산', b:R`(검산) $(1+x)(2+x)=2+3x+x^2\equiv2+0-1=1$이다.`}
  ]},
  {name:'켤레 이용', steps:[
   {t:'노름', b:R`$x^2\equiv-1$이므로 $(1+x)(1-x)=1-x^2\equiv1+1=2$이다. 따라서 $(1+x)^{-1}=2^{-1}(1-x)=2(1-x)=2-2x=2+x$이다.`}
  ]}
 ],
 answer:R`$2+x+\langle x^2+1\rangle$`,
 check:[R`계수는 모두 $\mathbb Z_3$에서: $-2\equiv1$.`],
 traps:[R`$\mathbb Z_3$에서 $2^{-1}=2$. $\frac12$로 쓰지 않기.`]},

{cat:'ring', sub:'quot', kind:'서술형', pts:4, cards:[],
 title:R`$\mathbb Z_5[x]/\langle x^2+x+1\rangle$: 체 판정과 $x$의 위수`,
 problem:R`$R=\mathbb{Z}_5[x]/\langle x^2+x+1\rangle$이라 하자. 다음 물음에 답하시오. [4점]

(1) $R$가 체임을 보이고 $R$의 원소의 개수를 구하시오.
(2) 곱셈군 $R^{\times}$에서 $\bar x=x+\langle x^2+x+1\rangle$의 위수를 구하고, $R^{\times}$의 생성원의 개수를 구하시오.`,
 idea:R`$x^2+x+1$이 $\mathbb Z_5$에서 근이 없음 → 기약 → 체, $25$개. $x^3-1=(x-1)(x^2+x+1)$이라 $\bar x^3=1$, $\bar x\ne1$ → 위수 3. $R^\times\cong\mathbb Z_{24}$, 생성원 $\varphi(24)=8$.`,
 flow:[{k:'calc',t:'x = 0,…,4 대입: 1,3,2,3,1 → 근 없음',d:''},{k:'thm',t:'2차 기약 ⟹ 극대 아이디얼 ⟹ 체',d:'원소 5² = 25'},{k:'calc',t:'x³ − 1 = (x−1)(x²+x+1) → x̄³ = 1',d:''},{k:'thm',t:'유한체의 곱셈군은 순환군',d:'φ(24) = 8'},{k:'goal',t:'25, 위수 3, 8',d:''}],
 concepts:[C.quotient, C.maximal, C.quotsize, C.finmult],
 methods:[
  {name:'기약 판정과 순환성', steps:[
   {t:'(1) 기약', b:R`(1) $f(x)=x^2+x+1$에 $\mathbb Z_5$의 원소를 대입하면 $f(0)=1$, $f(1)=3$, $f(2)=7\equiv2$, $f(3)=13\equiv3$, $f(4)=21\equiv1$이므로 근이 없다. $f$는 이차식이므로 $\mathbb Z_5$ 위에서 기약이고, $\mathbb Z_5[x]$는 PID이므로 $\langle f\rangle$은 극대 아이디얼이다. 따라서 $R$는 체이다. $R$의 원소는 $a+b\bar x$ ($a,b\in\mathbb Z_5$)로 유일하게 나타나므로 $5^2=25$개이다.`},
   {t:R`(2) $\bar x$의 위수`, b:R`(2) $x^3-1=(x-1)(x^2+x+1)$이므로 $R$에서 $\bar x^3=1$이다. $x-1\notin\langle f\rangle$이므로 $\bar x\ne1$이고, 따라서 $\bar x$의 위수는 3이다.`, why:R`위수는 $24$의 약수 중 $\bar x^k=1$인 최소 $k$예요. $k=1$이 아니고 $k=3$에서 1이 되므로 3.`},
   {t:'생성원', b:R`유한체의 곱셈군은 순환군이므로 $R^\times\cong\mathbb Z_{24}$이고, 생성원의 개수는 $\varphi(24)=8$이다.`}
  ]},
  {name:'판별식으로 기약 판정', steps:[
   {t:'판별식', b:R`$f$의 판별식은 $D=1-4=-3\equiv2\pmod5$이다. $\mathbb Z_5$의 제곱수는 $0,1,4$이므로 $2$는 제곱수가 아니고, 따라서 $f$는 $\mathbb Z_5$에서 근을 갖지 않는다.`}
  ]}
 ],
 answer:R`(1) 체, $25$개 (2) 위수 $3$, 생성원 $8$개`,
 half:[R`**근 없음 → 기약 → 극대 → 체**의 연결.`, R`**$\bar x^3=1$**과 **순환군 $\mathbb Z_{24}$**.`],
 traps:[R`$\bar x$의 위수를 24로 착각하지 않기. 생성원이 아니에요.`, R`$\mathbb Z_7$이라면 $x^2+x+1$이 근(2,4)을 가져 체가 아니에요. 법을 바꿔 출제될 수 있어요.`]},

// ═════════════ 환론 › 아이디얼 ═════════════
{cat:'ring', sub:'ideal', kind:'기입형', pts:2, cards:['primemax'],
 title:R`$\mathbb Z_{360}$의 아이디얼 개수와 극대 아이디얼 개수`,
 problem:R`환 $\mathbb{Z}_{360}$의 아이디얼(ideal)의 개수를 $a$, 극대 아이디얼(maximal ideal)의 개수를 $b$라 할 때, $a+b$의 값을 구하시오. [2점]`,
 idea:R`$\mathbb Z_n$의 아이디얼 ↔ $n$의 약수 → $d(360)=24$. 극대 ↔ $n$의 소인수 → $2,3,5$ 세 개. $24+3=27$.`,
 flow:[{k:'thm',t:'ℤₙ의 아이디얼 = ⟨d⟩, d | n',d:''},{k:'calc',t:'360 = 2³·3²·5 → 약수 4·3·2 = 24',d:''},{k:'thm',t:'⟨d⟩ 극대 ⟺ ℤ_d 체 ⟺ d 소수',d:''},{k:'goal',t:'24 + 3 = 27',d:''}],
 concepts:[C.ring, C.maximal],
 methods:[
  {name:'약수 대응', steps:[
   {t:'아이디얼', b:R`$\mathbb Z_n$의 덧셈 부분군은 $d\mid n$에 대한 $\langle d\rangle$이고 이들은 모두 아이디얼이다. $360=2^3\cdot3^2\cdot5$이므로 $a=d(360)=(3+1)(2+1)(1+1)=24$이다.`},
   {t:'극대', b:R`$\mathbb Z_{360}/\langle d\rangle\cong\mathbb Z_d$가 체인 것은 $d$가 소수인 것과 동치이므로 $d=2,3,5$이고 $b=3$이다. 따라서 $a+b=27$이다.`}
  ]}
 ],
 answer:R`$27$`,
 check:[R`$\langle1\rangle$(전체)과 $\langle360\rangle=\{0\}$도 아이디얼 수에 포함.`],
 traps:[R`극대 아이디얼은 진아이디얼이어야 해서 $d=1$은 제외.`]},

{cat:'ring', sub:'ideal', kind:'서술형', pts:4, cards:['primemax','idealops'],
 title:R`$\mathbb Z[x]$에서 $\langle x\rangle$은 소 아이디얼이지만 극대가 아님, $\langle2,x\rangle$은 극대`,
 problem:R`다항식환 $\mathbb{Z}[x]$의 아이디얼 $I=\langle x\rangle$, $J=\langle 2,x\rangle$에 대하여 다음을 보이시오. [4점]

(1) $I$는 소 아이디얼(prime ideal)이지만 극대 아이디얼(maximal ideal)이 아니다.
(2) $J$는 극대 아이디얼이다.`,
 idea:R`대입준동형사상 $f\mapsto f(0)$으로 $\mathbb Z[x]/\langle x\rangle\cong\mathbb Z$(정역, 체 아님). 여기에 mod 2까지 하면 $\mathbb Z[x]/\langle2,x\rangle\cong\mathbb Z_2$(체).`,
 flow:[{k:'thm',t:'I 소 ⟺ R/I 정역, I 극대 ⟺ R/I 체',d:''},{k:'calc',t:'φ(f) = f(0): ℤ[x] → ℤ, ker = ⟨x⟩',d:''},{k:'calc',t:'ψ(f) = f(0) mod 2: ℤ[x] → ℤ₂, ker = ⟨2,x⟩',d:''},{k:'goal',t:'ℤ 정역·체 아님 / ℤ₂ 체',d:''}],
 concepts:[C.ringhom, C.evalhom, C.maximal, C.pidprime],
 methods:[
  {name:'잉여환으로 판정', steps:[
   {t:'(1) 사상', b:R`(1) $\phi:\mathbb Z[x]\to\mathbb Z$, $\phi(f)=f(0)$은 전사 환 준동형사상이다. 상수항이 0인 것은 $x$로 나누어떨어지는 것과 동치이므로 $\ker\phi=\{f\mid f(0)=0\}=\langle x\rangle$이고, 제1 동형정리에 의하여 $\mathbb Z[x]/I\cong\mathbb Z$이다.`},
   {t:'(1) 판정', b:R`$\mathbb Z$는 정역이므로 $I$는 소 아이디얼이다. 그러나 $\mathbb Z$는 체가 아니므로 $I$는 극대 아이디얼이 아니다. (실제로 $I\subsetneq J\subsetneq\mathbb Z[x]$이다.)`},
   {t:'(2)', b:R`(2) $\psi:\mathbb Z[x]\to\mathbb Z_2$, $\psi(f)=f(0)\bmod 2$는 전사 환 준동형사상이고 $\ker\psi=\{f\mid f(0)\text{은 짝수}\}=\langle2,x\rangle$이다. 따라서 $\mathbb Z[x]/J\cong\mathbb Z_2$이고, 이는 체이므로 $J$는 극대 아이디얼이다.`, why:R`$f(0)$이 짝수면 $f=f(0)+xg(x)=2k+xg(x)\in\langle2,x\rangle$, 반대도 성립.`}
  ]},
  {name:'직접 논증 (2)', steps:[
   {t:'극대성', b:R`$J\subsetneq K$인 아이디얼 $K$가 있다고 하자. $f\in K\setminus J$를 택하면 $f(0)$은 홀수이므로 $f=(2k+1)+xg$로 쓸 수 있다. 그러면 $1=f-2k-xg\in K$이므로 $K=\mathbb Z[x]$이다. 따라서 $J$는 극대 아이디얼이다.`}
  ]}
 ],
 answer:R`$\mathbb Z[x]/\langle x\rangle\cong\mathbb Z$ (정역, 체 아님), $\mathbb Z[x]/\langle2,x\rangle\cong\mathbb Z_2$ (체)`,
 half:[R`**잉여환이 정역 ⟺ 소, 체 ⟺ 극대** 판정 기준을 쓰면 절반.`, R`**대입준동형사상의 핵**을 정확히.`],
 traps:[R`$\mathbb Z[x]$는 PID가 아니라서 '소 = 극대'가 성립하지 않아요. $F[x]$와 구별.`]},

// ═════════════ 환론 › 정역·체 ═════════════
{cat:'ring', sub:'domain', kind:'기입형', pts:2, cards:['irrprime'],
 title:R`$\mathbb Z[\sqrt{-5}]$에서 $2$는 기약원인가 소원인가`,
 problem:R`정역 $\mathbb{Z}[\sqrt{-5}]=\{a+b\sqrt{-5}\mid a,b\in\mathbb{Z}\}$에서 원소 $2$가 기약원(irreducible element)인지, 소원(prime element)인지를 각각 판정하여 쓰시오. [2점]`,
 idea:R`노름 $N(a+b\sqrt{-5})=a^2+5b^2$. $N(2)=4$, 노름 2인 원소가 없어 **기약**. $2\mid6=(1+\sqrt{-5})(1-\sqrt{-5})$이지만 어느 쪽도 못 나눠서 **소원 아님**.`,
 flow:[{k:'calc',t:'N(2) = 4 = 2·2, a²+5b² = 2 해 없음',d:''},{k:'goal',t:'기약원',d:''},{k:'calc',t:'2 | (1+√−5)(1−√−5), 2 ∤ 1±√−5',d:''},{k:'goal',t:'소원 아님',d:''}],
 concepts:[C.zerodiv],
 methods:[
  {name:'노름', steps:[
   {t:'기약', b:R`$N(a+b\sqrt{-5})=a^2+5b^2$이라 하자. $2=\alpha\beta$이고 $\alpha,\beta$가 모두 단원이 아니라면 $N(\alpha)N(\beta)=4$에서 $N(\alpha)=2$이어야 한다. 그런데 $a^2+5b^2=2$는 정수해가 없으므로 모순이다. 따라서 $2$는 기약원이다.`},
   {t:'소원 아님', b:R`$(1+\sqrt{-5})(1-\sqrt{-5})=6=2\cdot3$이므로 $2$는 이 곱을 나눈다. 그러나 $\frac{1\pm\sqrt{-5}}2\notin\mathbb Z[\sqrt{-5}]$이므로 $2$는 어느 인수도 나누지 못한다. 따라서 $2$는 소원이 아니다.`}
  ]}
 ],
 answer:R`기약원이지만 소원은 아니다`,
 check:[R`UFD에서는 기약 = 소. 둘이 다르다는 것은 $\mathbb Z[\sqrt{-5}]$가 UFD가 아니라는 뜻.`],
 traps:[R`정수에서처럼 '2는 소수'라고 쓰면 오답.`]},

{cat:'ring', sub:'domain', kind:'서술형', pts:4, cards:['edpidufd'],
 title:R`$\mathbb Z[x]$는 UFD이지만 PID가 아님`,
 problem:R`다항식환 $\mathbb{Z}[x]$에 대하여 다음 물음에 답하시오. [4점]

(1) 아이디얼 $\langle 2,x\rangle$이 주 아이디얼(principal ideal)이 아님을 보이시오.
(2) $\mathbb{Z}[x]$가 유일 인수분해 정역(UFD)인 이유를 쓰고, 유클리드 정역 ⊂ PID ⊂ UFD의 포함 관계에서 $\mathbb{Z}[x]$의 위치를 설명하시오.`,
 idea:R`$\langle2,x\rangle=\langle f\rangle$이면 $f\mid2$ → $f=\pm1$ 또는 $\pm2$, 둘 다 모순. $\mathbb Z$가 UFD → $\mathbb Z[x]$ UFD (가우스). 그래서 UFD이지만 PID는 아닌 예.`,
 flow:[{k:'calc',t:'⟨2,x⟩ = ⟨f⟩ 가정 → f | 2, f | x',d:''},{k:'calc',t:'f = ±1 → 1 ∈ ⟨2,x⟩ 모순 / f = ±2 → 2 | x 모순',d:''},{k:'thm',t:'R UFD ⟹ R[x] UFD',d:''},{k:'goal',t:'UFD이지만 PID 아님',d:''}],
 concepts:[C.pidprime],
 methods:[
  {name:'약수 논증', steps:[
   {t:'(1) 가정', b:R`(1) $\langle2,x\rangle=\langle f\rangle$이라 가정하자. $2\in\langle f\rangle$이므로 $2=fg$이고, 차수를 비교하면 $f$는 상수이며 $f\in\{\pm1,\pm2\}$이다.`},
   {t:'(1) 모순', b:R`$f=\pm1$이면 $1\in\langle2,x\rangle$이어야 하는데, 이 아이디얼의 원소는 상수항이 짝수이므로 모순이다. $f=\pm2$이면 $x\in\langle2\rangle$이므로 $x=2h(x)$인데, 일차항 계수를 비교하면 $1=2h_1$이 되어 모순이다. 따라서 $\langle2,x\rangle$는 주 아이디얼이 아니다.`},
   {t:'(2)', b:R`(2) 가우스 보조정리에 의하여 $R$이 UFD이면 $R[x]$도 UFD이다. $\mathbb Z$는 UFD이므로 $\mathbb Z[x]$는 UFD이다. 그러나 (1)에 의하여 $\mathbb Z[x]$는 PID가 아니고, 따라서 유클리드 정역도 아니다. 즉 $\mathbb Z[x]$는 'UFD이지만 PID가 아닌' 정역이다.`, why:R`$F[x]$($F$ 체)는 유클리드 정역이지만, 계수환 $\mathbb Z$가 체가 아니라서 $\mathbb Z[x]$는 나눗셈 정리가 통하지 않아요.`}
  ]}
 ],
 answer:R`(1) 생성원 후보 $\pm1,\pm2$가 모두 모순 (2) 가우스 보조정리로 UFD, 그러나 PID·유클리드 정역은 아님`,
 half:[R`**$f\mid2$ → $f\in\{\pm1,\pm2\}$** 후보 좁히기.`, R`**UFD의 다항식환은 UFD** 근거.`],
 traps:[R`'$\mathbb Z$가 PID이니 $\mathbb Z[x]$도 PID'는 틀려요. PID 성질은 다항식환으로 올라가지 않아요.`]},

// ═════════════ 환론 › 표수·가우스 정수환 ═════════════
{cat:'ring', sub:'char', kind:'기입형', pts:2, cards:['frobchar'],
 title:R`$\mathbb Z_7[x]$에서 $(x+2)^{49}$ 전개`,
 problem:R`다항식환 $\mathbb{Z}_7[x]$에서 $(x+2)^{49}$을 전개하여 간단히 나타내시오. [2점]`,
 idea:R`표수 7: $(a+b)^7=a^7+b^7$을 두 번 → $x^{49}+2^{49}$. $2^3=8\equiv1$이고 $49\equiv1\pmod3$ → $2^{49}\equiv2$.`,
 flow:[{k:'thm',t:'표수 p: (a+b)^p = a^p + b^p',d:''},{k:'calc',t:'(x+2)⁴⁹ = x⁴⁹ + 2⁴⁹',d:''},{k:'calc',t:'2⁴⁹ ≡ 2 (페르마: 2⁶ ≡ 1, 또는 2³ ≡ 1)',d:''},{k:'goal',t:'x⁴⁹ + 2',d:''}],
 concepts:[C.charac],
 methods:[
  {name:'프로베니우스 두 번', steps:[
   {t:'전개', b:R`표수 7에서 $(a+b)^7=a^7+b^7$이므로
$$(x+2)^{49}=((x+2)^7)^7=(x^7+2^7)^7=x^{49}+2^{49}$$이다.`, why:R`$\binom7k$ ($1\le k\le6$)는 7의 배수라 표수 7에서 0이에요.`},
   {t:'상수', b:R`$2^3=8\equiv1\pmod7$이고 $49=3\cdot16+1$이므로 $2^{49}\equiv2$이다. 따라서 $(x+2)^{49}=x^{49}+2$이다.`}
  ]}
 ],
 answer:R`$x^{49}+2$`,
 check:[R`페르마로 보면 $2^{49}=2^{48}\cdot2=(2^6)^8\cdot2\equiv2$ ✓`],
 traps:[R`$2^{49}$을 그대로 두거나 $2^7\equiv2$만 쓰고 멈추지 않기.`]},

{cat:'ring', sub:'char', kind:'서술형', pts:4, cards:['frobchar'],
 title:R`가우스 정수환의 잉여환 $\mathbb Z[i]/\langle3\rangle$, $\mathbb Z[i]/\langle2\rangle$`,
 problem:R`가우스 정수환 $\mathbb{Z}[i]$에 대하여 다음 물음에 답하시오. [4점]

(1) $\mathbb{Z}[i]/\langle 3\rangle$이 체임을 보이고, 원소의 개수와 표수(characteristic)를 구하시오.
(2) $\mathbb{Z}[i]/\langle 2\rangle$가 정역이 아님을 영인자를 찾아 보이시오.`,
 idea:R`$\mathbb Z[i]\cong\mathbb Z[x]/\langle x^2+1\rangle$ → $\mathbb Z[i]/\langle n\rangle\cong\mathbb Z_n[x]/\langle x^2+1\rangle$. mod 3에서 $x^2+1$ 기약 → 9개짜리 체. mod 2에서 $x^2+1=(x+1)^2$ → $(1+i)^2=2i\equiv0$.`,
 flow:[{k:'thm',t:'ℤ[i]/⟨n⟩ ≅ ℤₙ[x]/⟨x²+1⟩',d:''},{k:'calc',t:'mod 3: x²+1 근 없음 → 기약',d:'9개, 표수 3'},{k:'calc',t:'mod 2: x²+1 = (x+1)²',d:'(1+i)² = 2i ≡ 0'},{k:'goal',t:'체 / 영인자 1+i',d:''}],
 concepts:[C.gauss, C.charac, C.zerodiv, C.quotient],
 methods:[
  {name:'다항식 잉여환으로 바꾸기', steps:[
   {t:'동형', b:R`$x\mapsto i$로 정의되는 $\mathbb Z[x]\to\mathbb Z[i]$는 전사 환 준동형사상이고 그 핵은 $\langle x^2+1\rangle$이다. 따라서
$$\mathbb Z[i]/\langle n\rangle\cong\mathbb Z[x]/\langle n,x^2+1\rangle\cong\mathbb Z_n[x]/\langle x^2+1\rangle$$이다.`},
   {t:'(1)', b:R`(1) $\mathbb Z_3$에서 $x^2+1$에 $0,1,2$를 대입하면 $1,2,5\equiv2$로 근이 없으므로 $x^2+1$은 기약이고, $\mathbb Z[i]/\langle3\rangle\cong\mathbb Z_3[x]/\langle x^2+1\rangle$은 체이다. 원소는 $a+bi$ ($a,b\in\mathbb Z_3$)로 9개이고, $1+1+1=0$이므로 표수는 3이다.`},
   {t:'(2)', b:R`(2) $(1+i)^2=1+2i-1=2i\in\langle2\rangle$이므로 $\overline{1+i}^2=0$이다. 한편 $1+i\notin\langle2\rangle$이므로 $\overline{1+i}\ne0$이다. 따라서 $\overline{1+i}$는 영인자이고 $\mathbb Z[i]/\langle2\rangle$는 정역이 아니다.`, why:R`$2=-i(1+i)^2$라서 $2$는 $\mathbb Z[i]$에서 소원이 아니에요. 그래서 $\langle2\rangle$이 소 아이디얼이 아니에요.`}
  ]},
  {name:'노름과 가우스 소수 (1)', steps:[
   {t:'가우스 소수', b:R`$3=\alpha\beta$이고 $\alpha,\beta$가 단원이 아니라면 $N(\alpha)N(\beta)=9$에서 $N(\alpha)=3$, 즉 $a^2+b^2=3$이어야 하는데 정수해가 없다. 따라서 $3$은 기약원이고, $\mathbb Z[i]$가 PID이므로 소원이다. 그러므로 $\langle3\rangle$은 극대 아이디얼이고 $\mathbb Z[i]/\langle3\rangle$은 체이다.`}
  ]}
 ],
 answer:R`(1) 체, $9$개, 표수 $3$ (2) $\overline{1+i}\ne0$이지만 $\overline{1+i}^{\,2}=0$`,
 half:[R`**$\mathbb Z_3[x]/\langle x^2+1\rangle$로 바꾸고 기약 판정**.`, R`**$(1+i)^2=2i$**로 영인자 제시.`],
 traps:[R`$\mathbb Z[i]/\langle5\rangle$은 $5=(2+i)(2-i)$라 체가 아니에요. $p\equiv3\pmod4$일 때만 체.`]}
];
})();
