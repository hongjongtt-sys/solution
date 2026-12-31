// 주제노트 — 과목 상관없이 주제별로 처음부터 끝까지 따라가는 학습 노트. 이 앱에서 새로 작성한 내용(예제는 새로 만든 문제).
(function(){
const R = String.raw;
window.TOPICS = [
{id:'galois', title:'군·환 기초부터 갈루아·실로우까지', tags:["현대대수학"], desc:'기호 사전 → 군·환 기초(기출 기입형 단골) → 실로우 정리 S1~S10 → 갈루아 이론 단계 1~8, 유형 G1~G10 → 작도·가해성', body:R`<div class="toc"><b>차례</b>
<ol>
<li><a href="javascript:void 0" onclick="tnJump('galois','map')">전체 지도와 공부 순서</a></li>
<li><a href="javascript:void 0" onclick="tnJump('galois','sym')">기호 사전</a></li>
<li><a href="javascript:void 0" onclick="tnJump('galois','P0')">Part 0. 군·환 기초</a> — 기출 기입형 단골 0-1~0-10</li>
<li><a href="javascript:void 0" onclick="tnJump('galois','A')">Part A. 실로우 정리</a> — 필요한 군론 → 정리 → 유형 S1~S10</li>
<li><a href="javascript:void 0" onclick="tnJump('galois','B')">Part B. 갈루아 이론</a> — 단계 1~8 → 유형 G1~G10</li>
<li><a href="javascript:void 0" onclick="tnJump('galois','C')">Part C. 심화: 작도·가해성</a></li>
<li><a href="javascript:void 0" onclick="tnJump('galois','D')">유형 체크리스트</a></li>
</ol></div>

<h2 id="tn-galois-map">0. 전체 지도와 공부 순서</h2>
<p>갈루아가 어려운 이유는 대부분 <b>정리를 먼저 외우려 하기 때문</b>이다. 아래 사다리를 한 칸씩 오르고, 대표 예제 세 개($\mathbb{Q}(\sqrt2,\sqrt3)$, $\mathbb{Q}(\sqrt[3]2,\omega)$, $\mathbb{Q}(\sqrt[4]2,i)$)를 손으로 끝까지 계산하면 기본정리는 저절로 이해된다. 실로우는 갈루아군의 구조를 알아내는 도구이기도 하므로 먼저 한다. 군·환이 아직 낯설면 <b>Part 0부터</b> 시작한다.</p>
<div class="ladder">
<div><b>기호 사전</b> — 처음 보는 기호는 먼저 여기서</div><span>▼</span>
<div><b>Part 0. 군·환 기초</b> — 군, 위수, 순환군, 치환, 부분군, 준동형, 몫군, 아벨군 분류, 환·아이디얼·다항식환</div><span>▼</span>
<div><b>A0. 군작용과 유류방정식</b> — 실로우를 위한 마지막 준비</div><span>▼</span>
<div><b>A. 실로우 정리</b> — 존재, 켤레, 개수 $n_p$ → 단순군 판정·군 결정</div><span>▼</span>
<div><b>B1. 체의 확대와 차수</b> — 탑법칙 $[L:K]=[L:M][M:K]$</div><span>▼</span>
<div><b>B2. 최소다항식</b> — 기약성 판정(아이젠슈타인·유리근·치환·mod $p$)</div><span>▼</span>
<div><b>B3. 분해체 · 갈루아 확대</b> — 정규 + 분리, $|\mathrm{Gal}|=[L:K]$</div><span>▼</span>
<div><b>B4. 갈루아군 계산</b> — 근을 어디로 보내는가</div><span>▼</span>
<div><b>B5. 기본정리</b> — 부분군 ↔ 중간체, 정규부분군 ↔ 정규 중간체</div><span>▼</span>
<div><b>B6~B8. 유한체 · 원분체 · 다항식별 갈루아군</b> — 시험에 나오는 정형화된 계산</div>
</div>
<div class="alg"><b>공부 방법</b><ol>
<li>각 단계의 정리 카드를 읽고, <b>예제를 풀이를 가린 채</b> 먼저 풀어 본다.</li>
<li>풀이를 펼쳐 내 답안과 문장 단위로 비교한다(서술형 채점은 "근거 문장"이 있는지로 갈린다).</li>
<li>"절반 확보" 문장은 외워서 쓸 수 있을 때까지 반복한다. 서술형에서 이것만 써도 부분점수가 나온다.</li>
<li>틀린 예제는 학습 관리 탭에 △·×로 표시하고 다음 주말에 다시 푼다.</li>
</ol></div>


<h2 id="tn-galois-sym">기호 사전 — 처음 보는 기호는 여기서 찾기</h2>
<table>
<tr><th style="width:28%">기호</th><th style="width:22%">읽는 법</th><th>뜻과 예</th></tr>
<tr><td>$\mathbb{N},\ \mathbb{Z},\ \mathbb{Q},\ \mathbb{R},\ \mathbb{C}$</td><td>엔, 제트, 큐, 알, 씨</td><td>자연수, 정수, 유리수, 실수, 복소수 전체의 집합</td></tr>
<tr><td>$a\mid b$</td><td>$a$가 $b$를 나눈다</td><td>$3\mid12$. 반대는 $a\nmid b$</td></tr>
<tr><td>$a\equiv b\pmod n$</td><td>모듈로 $n$으로 합동</td><td>$a-b$가 $n$의 배수. $17\equiv2\pmod5$</td></tr>
<tr><td>$\gcd(a,b)$, $\mathrm{lcm}(a,b)$</td><td>최대공약수, 최소공배수</td><td>$\gcd(8,12)=4$, $\mathrm{lcm}(4,6)=12$</td></tr>
<tr><td>$\varphi(n)$</td><td>오일러 파이</td><td>$1\sim n$ 중 $n$과 서로소인 수의 개수. $\varphi(12)=4$ ($1,5,7,11$)</td></tr>
<tr><td>$\mathbb{Z}_n$ ($=\mathbb{Z}/n\mathbb{Z}$)</td><td>제트 엔</td><td>$\{0,1,\dots,n-1\}$에서 덧셈을 $n$으로 나눈 나머지로 계산하는 군 ("시계 덧셈"). $\mathbb{Z}_{12}$에서 $8+7=3$</td></tr>
<tr><td>$\mathbb{Z}_n^\times$ ($=U(n)$)</td><td>제트 엔 곱셈군</td><td>$n$과 서로소인 수들을 곱셈 mod $n$으로 계산하는 군. 원소 수는 $\varphi(n)$</td></tr>
<tr><td>$\mathbb{F}_p$</td><td>에프 피</td><td>원소가 $p$개($p$는 소수)인 체. $\mathbb{Z}_p$와 같고 덧셈·곱셈을 모두 mod $p$로 한다. $\mathbb{F}_{p^n}$은 원소가 $p^n$개인 체</td></tr>
<tr><td>$S_n$, $A_n$</td><td>대칭군, 교대군</td><td>$\{1,\dots,n\}$의 치환 전체($n!$개), 그중 짝치환 전체($n!/2$개)</td></tr>
<tr><td>$D_n$</td><td>정이면체군</td><td>정 $n$각형을 겹치게 하는 회전·뒤집기 전체, 위수 $2n$ (책에 따라 $D_{2n}$으로 쓰기도 함)</td></tr>
<tr><td>$\mathrm{GL}_n(F)$</td><td>일반선형군</td><td>성분이 체 $F$에 있는 가역 $n\times n$ 행렬 전체</td></tr>
<tr><td>$|G|$, $|a|$ ($\mathrm{ord}(a)$)</td><td>위수</td><td>군의 원소 개수 / $a^k=e$가 되는 가장 작은 양의 정수 $k$</td></tr>
<tr><td>$\langle a\rangle$</td><td>$a$로 생성된 부분군</td><td>$a$의 거듭제곱 전체. $\mathbb{Z}_{12}$에서 $\langle4\rangle=\{0,4,8\}$</td></tr>
<tr><td>$H\le G$, $H\trianglelefteq G$</td><td>부분군, 정규부분군</td><td>0-4, 0-6 참고</td></tr>
<tr><td>$aH$, $[G:H]$, $G/H$</td><td>잉여류, 지수, 몫군</td><td>$[G:H]$는 잉여류의 개수 $=|G|/|H|$</td></tr>
<tr><td>$\cong$</td><td>동형</td><td>구조가 같은 군(환, 체). $\mathbb{Z}_6\cong\mathbb{Z}_2\times\mathbb{Z}_3$</td></tr>
<tr><td>$\ker\varphi$, $\mathrm{Im}\,\varphi$</td><td>핵, 상</td><td>항등원으로 가는 원소 전체 / 함숫값 전체</td></tr>
<tr><td>$G\times H$, $\rtimes$</td><td>직적, 반직적</td><td>순서쌍으로 만든 군 / 한쪽이 다른 쪽에 작용하는 곱(심화)</td></tr>
<tr><td>$Z(G)$, $C_G(x)$, $N_G(H)$</td><td>중심, 중심화군, 정규화군</td><td>모든 원소와 교환되는 원소들 / $x$와 교환되는 원소들 / $gHg^{-1}=H$인 $g$들</td></tr>
<tr><td>$R[x]$, $(a)$, $R/I$</td><td>다항식환, 아이디얼, 몫환</td><td>0-8~0-10 참고</td></tr>
<tr><td>$K(\alpha)$, $[L:K]$</td><td>$K$에 $\alpha$를 붙인 체, 확대 차수</td><td>$\mathbb{Q}(\sqrt2)=\{a+b\sqrt2\}$, $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$</td></tr>
<tr><td>$\mathrm{Gal}(L/K)$, $L^H$</td><td>갈루아군, 고정체</td><td>$K$를 고정하는 $L$의 자기동형사상 전체 / $H$가 모두 고정하는 원소 전체</td></tr>
<tr><td>$\zeta_n$, $\omega$, $\Phi_n(x)$</td><td>제타 엔, 오메가, 원분다항식</td><td>$\zeta_n=e^{2\pi i/n}$, $\omega=\zeta_3$, $\Phi_n$은 $\zeta_n$의 최소다항식</td></tr>
<tr><td>$\sigma:a\mapsto b$, $\sigma\tau$</td><td>$a$를 $b$로 보낸다, 합성</td><td>이 노트에서 $\sigma\tau$는 $\tau$를 먼저, 그다음 $\sigma$</td></tr>
</table>


<h2 id="tn-galois-P0">Part 0. 군·환 기초 — 기출 기입형 단골 내용</h2>
<p class="mut">실로우와 갈루아는 이 위에 세워진다. 각 절의 예제를 해설 없이 풀 수 있으면 군·환 기입형의 기본 유형은 해결된다.</p>

<h3>0-1. 군의 정의와 대표 예</h3>
<div class="thm"><b>군</b> 집합 $G$와 연산 $\ast$가 다음을 만족하면 군이다. ① 닫혀 있음 ② 결합법칙 ③ 항등원 $e$가 있음 ④ 모든 원소에 역원이 있음. 여기에 교환법칙까지 성립하면 <b>아벨군</b>(가환군)이다.</div>
<table>
<tr><th>예</th><th>군인가?</th><th>이유</th></tr>
<tr><td>$(\mathbb{Z},+)$</td><td>○ (아벨)</td><td>항등원 0, $a$의 역원 $-a$</td></tr>
<tr><td>$(\mathbb{Z},\times)$</td><td>✘</td><td>2의 곱셈 역원 $\frac12$가 $\mathbb{Z}$에 없음</td></tr>
<tr><td>$(\mathbb{Z}_n,+)$</td><td>○ (아벨, 순환군)</td><td>항등원 0, $a$의 역원 $n-a$</td></tr>
<tr><td>$(\mathbb{Z}_n^\times,\times)$</td><td>○ (아벨)</td><td>$n$과 서로소인 수끼리의 곱은 다시 서로소</td></tr>
<tr><td>$S_3$, $D_4$</td><td>○ (비아벨)</td><td>합성 순서를 바꾸면 결과가 달라짐</td></tr>
</table>
<div class="ex"><div class="q"><span class="k">기입형</span>$U(10)=\mathbb{Z}_{10}^\times$의 원소를 모두 쓰고, 3의 위수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">10과 서로소인 수는 $1,3,7,9$이므로 $U(10)=\{1,3,7,9\}$이다. 3을 거듭제곱하면 $3^1=3$, $3^2=9$, $3^3=27\equiv7$, $3^4=81\equiv1\pmod{10}$이므로, 처음으로 1이 되는 지수는 4이다. 따라서 3의 위수는 4이고, $U(10)$은 3으로 생성되는 순환군이다.<br><b>답</b> $\{1,3,7,9\}$, 위수 4</div></details></div>

<h3>0-2. 원소의 위수와 순환군</h3><div class="tn-link" data-subs="group/cyclic"></div>
<div class="thm"><b>위수 공식</b>
<ol style="margin:4px 0;padding-left:20px">
<li>$\mathbb{Z}_n$에서 $a$의 위수는 $\dfrac{n}{\gcd(a,n)}$이다.</li>
<li>위수가 $n$인 순환군의 생성원은 $\varphi(n)$개이고, $n$의 양의 약수 $d$마다 위수가 $d$인 부분군이 정확히 하나 있다.</li>
<li>직적에서 $|(a,b)|=\mathrm{lcm}(|a|,|b|)$. 따라서 $\mathbb{Z}_m\times\mathbb{Z}_n$이 순환군 $\iff\gcd(m,n)=1$.</li>
</ol></div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) $\mathbb{Z}_{12}$에서 8의 위수 (2) $\mathbb{Z}_{20}$의 생성원의 개수와 부분군의 개수 (3) $\mathbb{Z}_4\times\mathbb{Z}_6$의 원소의 위수의 최댓값</div>
<details><summary>풀이</summary><div class="sol">
(1) $\gcd(8,12)=4$이므로 8의 위수는 $12/4=3$이다. 실제로 $8+8+8=24\equiv0$이다.<br>
(2) 생성원의 개수는 $\varphi(20)=20\left(1-\frac12\right)\left(1-\frac15\right)=8$이다. 부분군은 20의 양의 약수 $1,2,4,5,10,20$마다 하나씩이므로 6개이다.<br>
(3) $(a,b)$의 위수는 $\mathrm{lcm}(|a|,|b|)$이고, $|a|$는 4의 약수, $|b|$는 6의 약수이므로 최댓값은 $\mathrm{lcm}(4,6)=12$이다. 이는 군의 위수 24보다 작으므로 $\mathbb{Z}_4\times\mathbb{Z}_6$은 순환군이 아니다.<br>
<b>답</b> (1) 3 (2) 8개, 6개 (3) 12
</div></details>
<div class="trap"><b>함정</b> (3)에서 위수의 최댓값을 $4\times6=24$로 쓰면 틀린다. 곱이 아니라 최소공배수이다.</div></div>

<h3>0-3. 치환군 $S_n$</h3><div class="tn-link" data-subs="group/order"></div>
<div class="thm"><b>치환의 계산</b>
<ol style="margin:4px 0;padding-left:20px">
<li>모든 치환은 서로소인 순환의 곱으로 나타낸다. 예: $(1\,2\,3)(4\,5)$는 $1\to2\to3\to1$, $4\leftrightarrow5$.</li>
<li>위수는 순환 길이들의 최소공배수이다.</li>
<li>길이 $k$인 순환은 호환 $k-1$개의 곱이다. 호환의 개수가 짝수이면 짝치환, 홀수이면 홀치환이다.</li>
<li>$S_n$에서 두 치환이 켤레 $\iff$ 순환 구조(길이들의 모양)가 같다.</li>
</ol></div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) $\sigma=(1\,2\,3)(4\,5)\in S_5$의 위수와 짝·홀 (2) $S_5$에서 위수가 6인 원소의 개수 (3) $S_4$에서 위수가 2인 원소의 개수</div>
<details><summary>풀이</summary><div class="sol">
(1) 순환의 길이가 3과 2이므로 위수는 $\mathrm{lcm}(3,2)=6$이다. $(1\,2\,3)$은 호환 2개, $(4\,5)$는 호환 1개의 곱이므로 모두 3개이고, 따라서 홀치환이다.<br>
(2) $S_5$에서 위수가 6이려면 순환 구조가 (3-순환)(2-순환)이어야 한다. 3-순환에 쓸 숫자 3개를 고르는 방법은 $\binom53=10$가지, 고른 3개로 만드는 3-순환은 2가지이며, 남은 2개는 호환 하나로 정해진다. 따라서 $10\times2=20$개이다.<br>
(3) 위수가 2인 원소는 호환 $\binom42=6$개와 서로소인 호환 두 개의 곱 $(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)$의 3개이므로 모두 9개이다.<br>
<b>답</b> (1) 6, 홀치환 (2) 20 (3) 9
</div></details></div>

<h3>0-4. 부분군 · 잉여류 · 라그랑주 정리</h3>
<div class="thm"><b>부분군 판정</b> 공집합이 아닌 $H\subseteq G$에 대하여 "$a,b\in H\Rightarrow ab^{-1}\in H$"이면 $H\le G$이다. 유한집합이면 "연산에 닫혀 있음"만 확인해도 된다.<br>
<b>잉여류와 라그랑주</b> $aH=\{ah:h\in H\}$를 왼쪽 잉여류라 한다. 잉여류들은 $G$를 크기 $|H|$인 조각으로 겹치지 않게 나누므로 $|G|=[G:H]\,|H|$이다.<br>
<b>주의</b> 라그랑주 정리의 역은 성립하지 않는다. 예: $A_4$(위수 12)에는 위수 6인 부분군이 없다.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>$S_3$의 부분군 $H=\{e,(1\,2)\}$에 대하여 왼쪽 잉여류를 모두 구하고 $[S_3:H]$를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">$H$가 아닌 잉여류를 구하면
$$\begin{aligned}(1\,3)H&=\{(1\,3),\ (1\,3)(1\,2)\}\\&=\{(1\,3),\ (1\,2\,3)\}\\(2\,3)H&=\{(2\,3),\ (2\,3)(1\,2)\}\\&=\{(2\,3),\ (1\,3\,2)\}\end{aligned}$$
이다. 따라서 왼쪽 잉여류는 $H$, $(1\,3)H$, $(2\,3)H$의 3개이고, $[S_3:H]=6/2=3$이다. (합성은 오른쪽 치환을 먼저 적용: $(1\,3)(1\,2)$는 $1\to2\to2$, $2\to1\to3$, $3\to3\to1$이므로 $(1\,2\,3)$)<br><b>답</b> 잉여류 3개, 지수 3</div></details></div>

<h3>0-5. 준동형사상 · 핵 · 제1동형정리</h3><div class="tn-link" data-subs="group/hom"></div>
<div class="thm"><b>준동형사상</b> $\varphi(ab)=\varphi(a)\varphi(b)$를 만족하는 사상. 핵 $\ker\varphi=\{g:\varphi(g)=e\}$는 정규부분군이고, $\varphi$가 단사 $\iff\ker\varphi=\{e\}$.<br>
<b>제1동형정리</b> $G/\ker\varphi\cong\mathrm{Im}\,\varphi$. 따라서 $|G|=|\ker\varphi|\cdot|\mathrm{Im}\,\varphi|$.<br>
<b>개수 공식</b> 군 준동형사상 $\mathbb{Z}_m\to\mathbb{Z}_n$은 $1$의 상으로 결정되고, 그 개수는 $\gcd(m,n)$이다.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) 군 준동형사상 $\mathbb{Z}_{12}\to\mathbb{Z}_{18}$의 개수 (2) 그중 상(像)의 위수가 6인 것의 개수</div>
<details><summary>풀이</summary><div class="sol">
(1) $\varphi$는 $\varphi(1)=k$로 결정되고, $12\cdot1=0$이므로 $12k\equiv0\pmod{18}$이어야 한다. 이는 $18\mid12k$, 즉 $3\mid2k$, $3\mid k$와 같으므로 $k\in\{0,3,6,9,12,15\}$이고, 개수는 $\gcd(12,18)=6$이다.<br>
(2) 상은 $\langle k\rangle$이고 그 위수는 $18/\gcd(k,18)$이다. 이것이 6이려면 $\gcd(k,18)=3$이어야 하므로 $k=3,15$이다. 따라서 2개이다.<br>
<b>답</b> (1) 6 (2) 2
</div></details></div>

<h3>0-6. 정규부분군과 몫군</h3><div class="tn-link" data-subs="group/order"></div>
<div class="thm"><b>정규부분군</b> 모든 $g\in G$에 대하여 $gHg^{-1}=H$ (같은 말로 $gH=Hg$). 아벨군의 부분군, 지수가 2인 부분군, 준동형사상의 핵은 항상 정규이다.<br>
<b>몫군</b> $H\trianglelefteq G$이면 잉여류들의 집합 $G/H$에 $(aH)(bH)=abH$로 연산을 주어 군이 된다. $|G/H|=[G:H]$이고, $aH$의 위수는 $a^k\in H$가 되는 가장 작은 $k$이다.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) $\mathbb{Z}_{12}/\langle4\rangle$는 어떤 군과 동형인가? (2) $(\mathbb{Z}_4\times\mathbb{Z}_2)/\langle(2,0)\rangle$는 어떤 군과 동형인가?</div>
<details><summary>풀이</summary><div class="sol">
(1) $\langle4\rangle=\{0,4,8\}$의 위수가 3이므로 몫군의 위수는 $12/3=4$이다. $1+\langle4\rangle$의 위수는 $k\cdot1\in\langle4\rangle$이 되는 가장 작은 $k$인 4이므로, 몫군은 위수 4인 원소를 가져 순환군이다. 따라서 $\mathbb{Z}_{12}/\langle4\rangle\cong\mathbb{Z}_4$이다.<br>
(2) $H=\langle(2,0)\rangle=\{(0,0),(2,0)\}$이므로 몫군의 위수는 $8/2=4$이다. $(1,0)$, $(0,1)$, $(1,1)$을 각각 두 번 더하면 $(2,0)$, $(0,0)$, $(2,0)$이 되어 모두 $H$에 속하므로, 몫군의 항등원이 아닌 원소는 모두 위수 2이다. 따라서 몫군은 $\mathbb{Z}_2\times\mathbb{Z}_2$와 동형이다.<br>
<b>답</b> (1) $\mathbb{Z}_4$ (2) $\mathbb{Z}_2\times\mathbb{Z}_2$
</div></details>
<div class="trap"><b>함정</b> (2)를 "$\mathbb{Z}_4/\mathbb{Z}_2\times\mathbb{Z}_2$이니 $\mathbb{Z}_2\times\mathbb{Z}_2$"처럼 약분하듯 구하면 우연히 맞을 때도 있지만 근거가 될 수 없다. 원소의 위수로 판정한다.</div></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>지수가 2인 부분군은 정규부분군임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">$[G:H]=2$라 하자. $g\in H$이면 $gH=H=Hg$이다. $g\notin H$이면 왼쪽 잉여류는 $H$와 $gH$ 두 개뿐이고 이들은 서로소이므로 $gH=G\setminus H$이다. 마찬가지로 오른쪽 잉여류도 $H$와 $Hg$ 두 개뿐이므로 $Hg=G\setminus H$이다. 따라서 모든 $g$에 대하여 $gH=Hg$이고, $H\trianglelefteq G$이다.</div></details></div>

<h3>0-7. 유한 아벨군의 기본정리</h3><div class="tn-link" data-subs="group/struct"></div>
<div class="thm"><b>기본정리</b> 유한 아벨군은 $\mathbb{Z}_{p^k}$ 꼴(소수 거듭제곱 위수의 순환군)들의 직적으로 유일하게 나타난다. 위수가 $p^a$인 아벨군의 동형류 개수는 $a$의 분할 수 $p(a)$이다. ($p(1)=1,\ p(2)=2,\ p(3)=3,\ p(4)=5$)</div>
<div class="ex"><div class="q"><span class="k">기입형</span>위수가 72인 아벨군의 동형류의 개수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">$72=2^3\cdot3^2$이므로 위수가 $2^3$인 부분과 $3^2$인 부분으로 나누어 생각한다. 3의 분할은 $3,\ 2+1,\ 1+1+1$의 3가지이므로 2-부분은 $\mathbb{Z}_8$, $\mathbb{Z}_4\times\mathbb{Z}_2$, $\mathbb{Z}_2\times\mathbb{Z}_2\times\mathbb{Z}_2$의 3가지이고, 2의 분할은 $2,\ 1+1$의 2가지이므로 3-부분은 $\mathbb{Z}_9$, $\mathbb{Z}_3\times\mathbb{Z}_3$의 2가지이다. 따라서 동형류의 개수는 $3\times2=6$이다.<br><b>답</b> 6</div></details></div>

<h3>0-8. 환 · 정역 · 체</h3><div class="tn-link" data-subs="ring/domain"></div>
<div class="thm"><b>정의</b> 환은 덧셈에 대해 아벨군이고, 곱셈이 결합적이며 분배법칙이 성립하는 구조이다. <b>단원</b>은 곱셈 역원이 있는 원소, <b>영인자</b>는 $ab=0$인 $b\ne0$이 있는 $a\ne0$이다. 영인자가 없는 가환환(단위원 $1\ne0$)이 <b>정역</b>, 0이 아닌 모든 원소가 단원인 가환환이 <b>체</b>이다.<br>
<b>$\mathbb{Z}_n$의 경우</b> $a$가 단원 $\iff\gcd(a,n)=1$, 0이 아닌 원소는 단원이 아니면 영인자. 따라서 $\mathbb{Z}_n$이 체 $\iff$ 정역 $\iff n$이 소수.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>$\mathbb{Z}_{12}$의 단원의 개수와 영인자의 개수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">단원은 12와 서로소인 $1,5,7,11$이므로 $\varphi(12)=4$개이다. $\mathbb{Z}_{12}$에서 0이 아닌 원소는 단원이거나 영인자이므로 영인자는 $11-4=7$개($2,3,4,6,8,9,10$)이다. 예를 들어 $3\cdot4=12\equiv0$이다.<br><b>답</b> 단원 4개, 영인자 7개</div></details></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>$n\ge2$일 때 $\mathbb{Z}_n$이 체이면 $n$은 소수임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">$n$이 소수가 아니라고 가정하면 $n=ab$ ($1\lt a,b\lt n$)로 쓸 수 있다. 그러면 $\mathbb{Z}_n$에서 $a\ne0$, $b\ne0$이지만 $ab=n\equiv0$이므로 $a$는 영인자이다. 체에는 영인자가 없으므로(단원 $a$에 대해 $ab=0$이면 $b=a^{-1}ab=0$) 이는 모순이다. 따라서 $n$은 소수이다.</div></details></div>

<h3>0-9. 아이디얼 · 몫환 · 소·극대 아이디얼</h3><div class="tn-link" data-subs="ring/ideal ring/quot"></div>
<div class="thm"><b>아이디얼</b> 덧셈 부분군 $I\subseteq R$가 "$r\in R$, $a\in I\Rightarrow ra\in I$"를 만족하면 아이디얼이다. $(a)$는 $a$의 배수 전체.<br>
<b>몫환</b> $R/I$는 잉여류 $a+I$에 덧셈·곱셈을 주어 만든 환이다. 예: $\mathbb{Z}/(n)=\mathbb{Z}_n$.<br>
<b>핵심 동치</b> 가환환 $R$에서 $R/I$가 정역 $\iff I$가 소아이디얼, $R/I$가 체 $\iff I$가 극대아이디얼.<br>
<b>자주 쓰는 결과</b> ① $\mathbb{Z}$에서 $(n)$ ($n\ge2$)이 극대 $\iff$ 소 $\iff n$이 소수. ② 체 $F$에 대하여 $F[x]$에서 $(f)$가 극대 $\iff f$가 기약. 이때 $F[x]/(f)$는 원소가 $|F|^{\deg f}$개인 체(유한체일 때). ③ $\mathbb{Z}_n$의 아이디얼은 $n$의 양의 약수마다 하나씩이다.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) $\mathbb{Z}_3[x]/(x^2+1)$은 체인가? 원소는 몇 개인가? (2) $\mathbb{Z}_{12}$의 아이디얼의 개수와 극대아이디얼의 개수</div>
<details><summary>풀이</summary><div class="sol">
(1) $f(x)=x^2+1$에 $x=0,1,2$를 대입하면 $1,2,5\equiv2$로 모두 0이 아니므로 $f$는 $\mathbb{Z}_3$에서 근이 없다. 2차식이 근이 없으면 기약이므로 $(f)$는 극대아이디얼이고, $\mathbb{Z}_3[x]/(x^2+1)$은 체이다. 그 원소는 $a+bx$ ($a,b\in\mathbb{Z}_3$) 꼴이므로 $3^2=9$개이다.<br>
(2) 12의 양의 약수 $1,2,3,4,6,12$마다 아이디얼 $(d)$가 하나씩이므로 6개이다. $\mathbb{Z}_{12}/(d)\cong\mathbb{Z}_d$가 체가 되는 것은 $d$가 소수일 때이므로 극대아이디얼은 $(2),(3)$의 2개이다.<br>
<b>답</b> (1) 체, 9개 (2) 6개, 2개
</div></details>
<div class="trap"><b>함정</b> $\mathbb{Z}$의 영아이디얼 $(0)$은 소아이디얼이지만 극대아이디얼은 아니다($\mathbb{Z}/(0)\cong\mathbb{Z}$는 정역이지만 체가 아님).</div></div>

<h3>0-10. 다항식환 $F[x]$</h3><div class="tn-link" data-subs="ring/quot"></div>
<div class="thm"><b>성질</b> 체 $F$ 위의 다항식환에서는 나눗셈 정리가 성립하고, 모든 아이디얼은 다항식 하나로 생성된다(주아이디얼 정역). $f(a)=0\iff(x-a)\mid f(x)$ (인수정리). 2차·3차 다항식은 $F$ 안에 근이 없으면 기약이다. 4차 이상의 기약성은 단계 2의 도구를 쓴다.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>$\mathbb{Z}_5$ 위에서 $x^2+2$는 기약인가?</div>
<details><summary>풀이</summary><div class="sol">$\mathbb{Z}_5$의 원소를 제곱하면 $0,1,4,9\equiv4,16\equiv1$이므로 제곱수는 $0,1,4$뿐이다. $x^2+2=0$은 $x^2=-2\equiv3$과 같은데 3은 제곱수가 아니므로 근이 없다. 2차식이므로 $x^2+2$는 $\mathbb{Z}_5$ 위에서 기약이다.<br><b>답</b> 기약</div></details></div>

<h2 id="tn-galois-A">Part A. 실로우 정리</h2>

<h3>A0. 먼저 필요한 군론 (개념 카드)</h3>
<div class="thm"><b>라그랑주 정리</b> 유한군 $G$의 부분군 $H$에 대하여 $|G|=[G:H]\,|H|$. 따라서 부분군의 위수와 원소의 위수는 모두 $|G|$의 약수이다.</div>
<div class="thm"><b>코시 정리</b> 소수 $p$가 $|G|$를 나누면 $G$에는 위수가 $p$인 원소가 있다.</div>
<div class="thm"><b>정규부분군과 몫군</b> $H\trianglelefteq G \iff$ 모든 $g\in G$에 대하여 $gHg^{-1}=H$. 이때 $G/H$는 군이 된다. 지수가 2인 부분군은 항상 정규이다. 준동형사상의 핵은 정규부분군이고 $G/\ker\varphi\cong \varphi(G)$ (제1동형정리).</div>
<div class="thm"><b>군작용과 궤도-안정자 정리</b> $G$가 집합 $X$에 작용할 때 $|\mathrm{Orb}(x)|=[G:\mathrm{Stab}(x)]$. 특히 $G$가 부분군 $H$에 켤레로 작용하면 $H$의 켤레의 개수 $=[G:N_G(H)]$ ($N_G(H)$는 정규화군).<br>또 $G$가 $k$개짜리 집합에 작용하면 준동형사상 $G\to S_k$가 생긴다. 이것이 "단순군이 아님"을 보이는 무기다.</div>
<div class="thm"><b>유류방정식</b> $|G|=|Z(G)|+\displaystyle\sum_{i} [G:C_G(x_i)]$ (합은 원소가 2개 이상인 켤레류의 대표원소에 대하여). 따름: $p$-군($|G|=p^n$, $n\ge1$)의 중심은 자명하지 않다. 또 $G/Z(G)$가 순환군이면 $G$는 아벨군이므로, 위수가 $p^2$인 군은 아벨군이다.</div>

<h3>A1. 실로우 정리 (세 개를 한 묶음으로 외운다)</h3><div class="tn-link" data-subs="group/exist"></div>
<div class="thm"><b>실로우 정리</b> $|G|=p^a m$, $p$는 소수, $p\nmid m$이라 하자. 위수가 $p^a$인 부분군을 <b>실로우 $p$-부분군</b>, 그 개수를 $n_p$라 한다.
<ol style="margin:4px 0;padding-left:20px">
<li>(존재) 실로우 $p$-부분군이 존재한다.</li>
<li>(켤레) 모든 $p$-부분군은 어떤 실로우 $p$-부분군에 포함되고, 실로우 $p$-부분군들은 서로 켤레이다.</li>
<li>(개수) $n_p\equiv 1 \pmod p$ 이고 $n_p \mid m$. 또 $n_p=[G:N_G(P)]$.</li>
</ol>
<b>핵심 따름정리</b> $n_p=1 \iff P\trianglelefteq G$. (켤레가 자기 자신뿐이므로)</div>
<div class="alg"><b>서술형에서 쓰는 표준 문장</b><ol>
<li>"$|G|=p^a m$ ($p\nmid m$)이므로 실로우의 정리에 의하여 $n_p\equiv1\pmod p$, $n_p\mid m$이다."</li>
<li>"$n_p=1$이므로 유일한 실로우 $p$-부분군 $P$는 모든 $g\in G$에 대하여 $gPg^{-1}=P$를 만족한다. 즉 $P\trianglelefteq G$이고, $1\ne P\ne G$이므로 $G$는 단순군이 아니다."</li>
<li>"위수가 소수 $p$인 서로 다른 부분군은 항등원만 공유하므로, 위수가 $p$인 원소의 개수는 $n_p(p-1)$이다."</li>
</ol></div>

<h3>유형 S1. $n_p$의 가능한 값 구하기 <span class="mut">(기입형 단골)</span></h3>
<div class="alg"><b>알고리즘</b><ol><li>$|G|$를 소인수분해 → $p^a m$ 꼴.</li><li>$m$의 약수 중 $p$로 나눈 나머지가 1인 것만 고른다.</li></ol></div>
<div class="ex"><div class="q"><span class="k">기입형</span>위수가 $40$인 군 $G$에서 $n_2$, $n_5$의 가능한 값을 모두 구하시오.</div>
<details><summary>풀이</summary><div class="sol">
$40=2^3\cdot5$이다. $n_2\mid 5$이고 $n_2\equiv1\pmod2$이므로 $n_2\in\{1,5\}$이다. $n_5\mid 8$이고 $n_5\equiv1\pmod5$인데, 8의 약수 $1,2,4,8$ 중 5로 나눈 나머지가 1인 것은 1뿐이므로 $n_5=1$이다.<br><b>답</b> $n_2\in\{1,5\}$, $n_5=1$ (따라서 위수 40인 군은 단순군이 아니다)
</div></details>
<div class="trap"><b>함정</b> $n_p\mid |G|$로 쓰면 틀린다. $n_p$는 <b>$m$(= $p$ 부분을 뺀 나머지)</b>을 나눈다.</div></div>

<h3>유형 S2. 위수 $pq$인 군 — 순환군 판정</h3>
<div class="thm"><b>정리</b> $p\lt q$인 소수에 대하여 $|G|=pq$이면 $n_q=1$. 만약 $q\not\equiv1\pmod p$이면 $n_p=1$도 성립하여 $G\cong\mathbb{Z}_{pq}$이다.</div>
<div class="ex"><div class="q"><span class="k s">서술형</span>위수가 $33$인 군은 순환군임을 보이시오. 또 위수가 $21$인 군은 왜 같은 논리가 통하지 않는지 설명하시오.</div>
<details><summary>풀이</summary><div class="sol">
$33=3\cdot11$이다. 실로우의 정리에 의하여 $n_{11}\mid3$, $n_{11}\equiv1\pmod{11}$이므로 $n_{11}=1$이고, $n_3\mid 11$, $n_3\equiv1\pmod3$인데 $11\equiv2\pmod 3$이므로 $n_3=1$이다. 따라서 실로우 3-부분군 $P$와 실로우 11-부분군 $Q$는 모두 정규부분군이다.<br>
$|P|$와 $|Q|$는 서로소이므로 라그랑주 정리에 의해 $P\cap Q=\{e\}$이다. 두 정규부분군의 교집합이 자명하면 $x\in P$, $y\in Q$에 대하여 $xyx^{-1}y^{-1}\in P\cap Q$이므로 $xy=yx$이다. 또 $|PQ|=\dfrac{|P||Q|}{|P\cap Q|}=33$이므로 $PQ=G$이다. 따라서 $G\cong P\times Q\cong\mathbb{Z}_3\times\mathbb{Z}_{11}\cong\mathbb{Z}_{33}$이다.<br>
위수 $21=3\cdot7$에서는 $n_7=1$이지만 $n_3\mid7$, $n_3\equiv1\pmod 3$에서 $7\equiv1\pmod3$이므로 $n_3\in\{1,7\}$이 되어 $n_3=1$을 보장할 수 없다. 실제로 $n_3=7$인 비가환군($\mathbb{Z}_7\rtimes\mathbb{Z}_3$)이 존재한다.
</div></details>
<div class="half"><b>절반 확보</b> $n_{11}=1$, $n_3=1$을 실로우 정리로 구하고 "두 부분군이 정규"라고 쓰는 것까지.</div>
<div class="trap"><b>함정</b> "$P,Q$가 정규이고 교집합이 자명"에서 바로 직적이라고 쓰면 감점될 수 있다. <b>원소가 교환된다는 이유</b>($xyx^{-1}y^{-1}\in P\cap Q$)와 $PQ=G$를 함께 쓴다.</div></div>

<h3>유형 S3. 단순군이 아님 — 원소 개수 세기</h3>
<div class="alg"><b>알고리즘</b><ol><li>모든 $n_p$의 후보를 구한다.</li><li>모두 1이 아니라고 가정하고, 위수가 소수인 원소의 개수 $n_p(p-1)$을 더한다.</li><li>합이 $|G|$를 넘거나, 남는 원소가 정확히 한 부분군만 이룰 수 있으면 모순 → 어떤 $n_p=1$.</li></ol></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>위수가 $56$인 군은 단순군이 아님을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
$56=2^3\cdot7$이므로 실로우의 정리에 의하여 $n_7\mid8$, $n_7\equiv1\pmod7$에서 $n_7\in\{1,8\}$이다. $n_7=1$이면 실로우 7-부분군이 정규이므로 $G$는 단순군이 아니다.<br>
$n_7=8$이라 하자. 위수 7인 부분군들은 서로 항등원만 공유하므로 위수가 7인 원소는 $8\cdot6=48$개이다. 남은 원소는 $56-48=8$개이다. 실로우 2-부분군은 위수가 8이고 그 원소의 위수는 1, 2, 4, 8 중 하나이므로 위수 7인 원소를 포함하지 않는다. 따라서 모든 실로우 2-부분군은 남은 8개의 원소로 이루어진 집합과 같고, $n_2=1$이다. 그러므로 실로우 2-부분군이 정규부분군이 되어 $G$는 단순군이 아니다.
</div></details>
<div class="half"><b>절반 확보</b> $n_7\in\{1,8\}$과 "위수 7인 원소가 48개"까지.</div></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>위수가 $30$인 군은 단순군이 아님을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
$30=2\cdot3\cdot5$이므로 $n_3\in\{1,10\}$, $n_5\in\{1,6\}$이다. $n_3=10$, $n_5=6$이라고 가정하면 위수 3인 원소가 $10\cdot2=20$개, 위수 5인 원소가 $6\cdot4=24$개가 되어 합이 $44\gt30$이므로 모순이다. 따라서 $n_3=1$ 또는 $n_5=1$이고, 해당 실로우 부분군이 자명하지 않은 진정규부분군이므로 $G$는 단순군이 아니다.
</div></details></div>
<div class="ex"><div class="q"><span class="k">기입형</span>위수가 $12$인 군에서 $n_3=4$이면 $n_2$는?</div>
<details><summary>풀이</summary><div class="sol">$12=2^2\cdot3$이다. 위수 3인 부분군 4개는 서로 항등원만 공유하므로 위수가 3인 원소는 $4\cdot2=8$개이다. 남은 원소는 $12-8=4$개이고, 위수 4인 실로우 2-부분군은 위수 3인 원소를 포함할 수 없으므로 이 4개의 원소로만 이루어져야 한다. 따라서 실로우 2-부분군은 하나뿐이고 $n_2=1$이다. 예를 들어 $A_4$는 $n_3=4$이고, 유일한 실로우 2-부분군은 항등원과 세 이중호환 $(1\,2)(3\,4)$, $(1\,3)(2\,4)$, $(1\,4)(2\,3)$으로 이루어진 $V_4$이다.<br><b>답</b> $1$</div></details></div>

<h3>유형 S4. 단순군이 아님 — 실로우 부분군 위로의 작용</h3>
<div class="thm"><b>무기</b> $n_p=k\gt1$이면 $G$가 $k$개의 실로우 $p$-부분군에 켤레로 작용하여 준동형사상 $\varphi:G\to S_k$를 얻는다. 켤레는 추이적이므로 $\varphi$는 자명하지 않고($\ker\varphi\ne G$), $|G|\nmid k!$이면 $\varphi$는 단사가 아니다($\ker\varphi\ne1$). 따라서 $\ker\varphi$가 자명하지 않은 진정규부분군이다.</div>
<div class="ex"><div class="q"><span class="k s">서술형</span>위수가 $36$인 군은 단순군이 아님을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
$36=2^2\cdot3^2$이므로 $n_3\mid4$, $n_3\equiv1\pmod3$에서 $n_3\in\{1,4\}$이다. $n_3=1$이면 실로우 3-부분군이 정규이므로 단순군이 아니다.<br>
$n_3=4$이면 $G$는 4개의 실로우 3-부분군의 집합에 켤레로 작용하고, 이로부터 준동형사상 $\varphi:G\to S_4$가 생긴다. 실로우 3-부분군들은 서로 켤레이므로 이 작용은 자명하지 않고, 따라서 $\ker\varphi\ne G$이다. 한편 $|G|=36\gt24=|S_4|$이므로 $\varphi$는 단사일 수 없고 $\ker\varphi\ne\{e\}$이다. 핵은 정규부분군이므로 $\ker\varphi$는 자명하지 않은 진정규부분군이고, $G$는 단순군이 아니다.
</div></details>
<div class="trap"><b>함정</b> 원소 세기로는 안 된다(위수 9인 부분군끼리 교집합이 자명하지 않을 수 있어서). 위수가 $p^2$ 이상인 실로우 부분군이면 <b>작용 논법</b>을 쓴다.</div></div>
<div class="ex"><div class="q"><span class="k">기입형</span>위수 $48$인 군에서 $n_2$의 후보와, $n_2\ne1$일 때 생기는 준동형사상의 공역은?</div>
<details><summary>풀이</summary><div class="sol">$48=2^4\cdot3$이므로 실로우의 정리에 의하여 $n_2\mid3$이고 $n_2\equiv1\pmod2$이다. 따라서 $n_2\in\{1,3\}$이다. $n_2=3$이면 $G$가 3개의 실로우 2-부분군에 켤레로 작용하여 준동형사상 $\varphi:G\to S_3$이 생긴다. $|S_3|=6\lt48$이므로 $\varphi$는 단사가 아니고, 작용이 추이적이므로 자명하지도 않다. 따라서 $\ker\varphi$는 자명하지 않은 진정규부분군이고, 위수 48인 군도 단순군이 아니다.<br><b>답</b> $\{1,3\}$, $S_3$</div></details></div>

<h3>유형 S5. 구체적인 군의 실로우 부분군 개수</h3>
<div class="alg"><b>알고리즘</b> 위수가 $p$(또는 $p^a$)인 원소를 직접 세고, 한 부분군에 들어가는 개수로 나눈다. 그리고 $n_p\equiv1\pmod p$로 검산한다.</div>
<table>
<tr><th>군</th><th>위수</th><th>$n_2$</th><th>$n_3$</th><th>$n_5$</th><th>세는 방법</th></tr>
<tr><td>$S_3$</td><td>6</td><td>3</td><td>1</td><td>–</td><td>호환 3개가 각각 위수 2인 부분군</td></tr>
<tr><td>$A_4$</td><td>12</td><td>1</td><td>4</td><td>–</td><td>3-순환 8개 ÷ 2 = 4, 실로우 2-부분군은 $V_4$ 하나</td></tr>
<tr><td>$S_4$</td><td>24</td><td>3</td><td>4</td><td>–</td><td>위수 8인 부분군은 $D_4$ 꼴 3개 / 3-순환 8개 ÷ 2</td></tr>
<tr><td>$A_5$</td><td>60</td><td>5</td><td>10</td><td>6</td><td>5-순환 24개 ÷ 4 = 6, 3-순환 20개 ÷ 2 = 10, 이중호환 15개 ÷ 3 = 5</td></tr>
<tr><td>$D_n$ ($n$ 홀수)</td><td>$2n$</td><td>$n$</td><td colspan="2">–</td><td>반사 $n$개가 각각 위수 2인 부분군</td></tr>
<tr><td>$\mathrm{GL}_2(\mathbb{F}_p)$</td><td>$p(p-1)^2(p+1)$</td><td colspan="3">$n_p=p+1$</td><td>실로우 $p$-부분군 ↔ $\mathbb{F}_p^2$의 1차원 부분공간(직선) $p+1$개</td></tr>
</table>
<div class="ex"><div class="q"><span class="k">기입형</span>$A_5$에서 실로우 5-부분군 $P$의 정규화군 $N_{A_5}(P)$의 위수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">$A_5$의 위수가 5인 원소는 5-순환이고, 그 개수는 $\dfrac{5!}{5}=24$이다. 위수 5인 부분군 하나에는 항등원이 아닌 원소가 4개 들어 있고 서로 다른 부분군은 항등원만 공유하므로 $n_5=24/4=6$이다. 실로우의 정리에서 $n_5=[A_5:N_{A_5}(P)]$이므로 $|N_{A_5}(P)|=60/6=10$이다. (실제로 $N_{A_5}(P)\cong D_5$)<br><b>답</b> $10$</div></details></div>

<h3>유형 S6. 위수별 원소의 개수</h3>
<div class="ex"><div class="q"><span class="k">기입형</span>위수가 $15$인 군에서 위수가 $1,3,5,15$인 원소의 개수를 각각 구하시오.</div>
<details><summary>풀이</summary><div class="sol">$15=3\cdot5$이고 $5\not\equiv1\pmod3$이므로 유형 S2에 의하여 $G\cong\mathbb{Z}_{15}$이다. 순환군 $\mathbb{Z}_n$에서 위수가 $d$ ($d\mid n$)인 원소는 $\varphi(d)$개이므로, 위수가 1, 3, 5, 15인 원소는 각각 $1$, $\varphi(3)=2$, $\varphi(5)=4$, $\varphi(15)=8$개이다. 이들의 합이 $1+2+4+8=15$로 군의 위수와 같으므로 빠진 원소가 없다.<br><b>답</b> $1,2,4,8$</div></details></div>

<h3>유형 S7. 실로우 부분군이 모두 정규 → 직적·아벨군 결정</h3><div class="tn-link" data-subs="group/struct"></div>
<div class="thm"><b>정리</b> 모든 $n_p=1$이면 $G$는 실로우 부분군들의 직적이다. 각 실로우 부분군이 아벨이면 $G$도 아벨이고, 아벨군의 기본정리로 동형류를 셀 수 있다.</div>
<div class="ex"><div class="q"><span class="k s">서술형</span>위수가 $45$인 군은 아벨군임을 보이고, 서로 동형이 아닌 것의 개수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">
$45=3^2\cdot5$이다. $n_3\mid5$, $n_3\equiv1\pmod3$이므로 $n_3=1$이고, $n_5\mid9$, $n_5\equiv1\pmod5$이므로 $n_5=1$이다. 따라서 실로우 3-부분군 $P$(위수 9)와 실로우 5-부분군 $Q$(위수 5)는 모두 정규이고, 위수가 서로소이므로 $P\cap Q=\{e\}$, $PQ=G$이다. 그러므로 $G\cong P\times Q$이다.<br>
위수가 $3^2$인 군 $P$는 아벨군이고(유류방정식의 따름정리), $Q\cong\mathbb{Z}_5$도 아벨군이므로 $G$는 아벨군이다. 아벨군의 기본정리에 의하여 $P\cong\mathbb{Z}_9$ 또는 $\mathbb{Z}_3\times\mathbb{Z}_3$이므로 $G\cong\mathbb{Z}_{45}$ 또는 $\mathbb{Z}_3\times\mathbb{Z}_{15}$이다. <b>답</b> 2개
</div></details>
<div class="half"><b>절반 확보</b> $n_3=n_5=1$ → 둘 다 정규 → $G\cong P\times Q$까지.</div></div>

<h3>유형 S8. $p$-군과 중심 (서술형 증명)</h3>
<div class="ex"><div class="q"><span class="k s">서술형</span>위수가 $p^n$($n\ge1$)인 군 $G$의 중심 $Z(G)$는 자명하지 않음을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
유류방정식에 의하여 $|G|=|Z(G)|+\displaystyle\sum_{i}[G:C_G(x_i)]$이다. 여기서 각 $x_i$는 중심에 속하지 않는 켤레류의 대표원소이므로 $[G:C_G(x_i)]\gt1$이고, 이 값은 $|G|=p^n$의 약수이므로 $p$의 배수이다. 좌변 $p^n$도 $p$의 배수이므로 $|Z(G)|=p^n-\displaystyle\sum_{i}[G:C_G(x_i)]$는 $p$의 배수이다. $e\in Z(G)$이므로 $|Z(G)|\ge1$이고, 따라서 $|Z(G)|\ge p$이다. 즉 $Z(G)$는 자명하지 않다.
</div></details></div>

<h3>유형 S9. $n_p$와 정규화군·켤레 개수</h3>
<div class="ex"><div class="q"><span class="k">기입형</span>$S_4$에서 실로우 3-부분군 $P=\langle(1\,2\,3)\rangle$의 정규화군의 위수와, $P$와 켤레인 부분군의 개수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">$S_4$에서 위수가 3인 원소는 3-순환이고, 숫자 3개를 고르는 $\binom43=4$가지마다 2개씩이므로 8개이다. 위수 3인 부분군 하나에는 3-순환이 2개 들어 있으므로 $n_3=8/2=4$이다. 실로우 3-부분군들은 서로 켤레이므로 $P$와 켤레인 부분군은 $n_3=4$개이고, $n_3=[S_4:N(P)]$이므로 $|N(P)|=24/4=6$이다. 실제로 $N(P)$는 $\{1,2,3\}$의 치환 전체로 $S_3$과 동형이다.<br><b>답</b> 정규화군의 위수 6, 켤레 4개</div></details></div>

<h3>유형 S10. 행렬군에서의 실로우</h3>
<div class="ex"><div class="q"><span class="k">기입형</span>$G=\mathrm{GL}_2(\mathbb{F}_3)$에서 실로우 3-부분군의 개수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">가역행렬의 첫째 열은 영벡터가 아닌 $3^2-1=8$가지, 둘째 열은 첫째 열의 배수가 아닌 $3^2-3=6$가지이므로 $|G|=8\cdot6=48=2^4\cdot3$이다. 따라서 실로우 3-부분군의 위수는 3이고, 예를 들어 $U=\left\{\begin{pmatrix}1&b\\0&1\end{pmatrix}: b\in\mathbb{F}_3\right\}$이 그중 하나이다.<br>
$U$의 원소는 벡터 $\binom10$을 고정하므로 직선 $\{(t,0)\}$을 고정한다. 위수 3인 원소 $A$는 $(A-I)^3=A^3-I=0$ (표수 3)을 만족하므로 $A-I$가 0이 아닌 멱영행렬이 되고, 그 핵인 직선 하나를 고정한다. 반대로 직선 하나마다 그 직선을 고정하는 위수 3인 부분군이 하나씩 정해지므로, 실로우 3-부분군의 개수는 $\mathbb{F}_3^2$의 1차원 부분공간의 개수와 같다. 이는 영벡터가 아닌 벡터 8개를 한 직선당 2개씩 묶은 $8/2=4$개이다. 따라서 $n_3=4$이고, 실로우 정리의 조건 $4\mid16$, $4\equiv1\pmod3$과도 맞는다.<br><b>답</b> $4$</div></details></div>


<h2 id="tn-galois-B">Part B. 갈루아 이론</h2>
<p class="mut">임용에서는 특별한 말이 없으면 기초체가 $\mathbb{Q}$이다. 표수 0인 체(또는 유한체) 위에서는 모든 확대가 분리확대이므로, 이 노트에서는 "갈루아 확대 = 정규확대"로 생각해도 된다.</p>

<h3>단계 1. 체의 확대와 차수 · 탑법칙</h3><div class="tn-link" data-subs="galois/ext"></div>
<div class="thm"><b>정의</b> $K\subseteq L$일 때 $L$을 $K$-벡터공간으로 본 차원을 <b>차수</b> $[L:K]$라 한다.<br>
<b>탑법칙</b> $K\subseteq M\subseteq L$이면 $[L:K]=[L:M]\,[M:K]$.<br>
<b>따름</b> ① $[M:K]$는 $[L:K]$의 약수이다. ② $[K(\alpha):K]=m$, $[K(\beta):K]=n$이고 $\gcd(m,n)=1$이면 $[K(\alpha,\beta):K]=mn$.</div>
<div class="alg"><b>차수 구하는 알고리즘</b><ol>
<li>생성원을 하나씩 붙인다: $K\subset K(\alpha)\subset K(\alpha,\beta)$.</li>
<li>각 단계에서 "새 원소의 최소다항식 차수"를 구한다(단계 2).</li>
<li>곱한다. 차수가 서로소이면 바로 곱, 아니면 "새 원소가 이미 들어 있지 않은가"를 확인한다.</li>
</ol></div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) $[\mathbb{Q}(\sqrt3,\sqrt[3]2):\mathbb{Q}]$ (2) $[\mathbb{Q}(\sqrt2,\sqrt8):\mathbb{Q}]$ (3) $[\mathbb{Q}(\sqrt[4]5,i):\mathbb{Q}(\sqrt5)]$</div>
<details><summary>풀이</summary><div class="sol">
(1) $x^2-3$과 $x^3-2$는 각각 $p=3$, $p=2$에서 아이젠슈타인이므로 기약이고, $[\mathbb{Q}(\sqrt3):\mathbb{Q}]=2$, $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$이다. 두 차수는 모두 $[\mathbb{Q}(\sqrt3,\sqrt[3]2):\mathbb{Q}]$의 약수이므로 이 차수는 6의 배수이다. 한편 $[\mathbb{Q}(\sqrt3,\sqrt[3]2):\mathbb{Q}(\sqrt3)]\le3$이므로 전체 차수는 $2\cdot3=6$ 이하이다. 따라서 차수는 6이다.<br>
(2) $\sqrt8=2\sqrt2\in\mathbb{Q}(\sqrt2)$이므로 $\mathbb{Q}(\sqrt2,\sqrt8)=\mathbb{Q}(\sqrt2)$이고, 차수는 2이다.<br>
(3) $x^4-5$는 $p=5$에서 아이젠슈타인이므로 기약이고 $[\mathbb{Q}(\sqrt[4]5):\mathbb{Q}]=4$이다. $\mathbb{Q}(\sqrt[4]5)\subset\mathbb{R}$인데 $i\notin\mathbb{R}$이므로 $[\mathbb{Q}(\sqrt[4]5,i):\mathbb{Q}(\sqrt[4]5)]=2$이고, 탑법칙에 의하여 $[\mathbb{Q}(\sqrt[4]5,i):\mathbb{Q}]=8$이다. $\sqrt5=(\sqrt[4]5)^2$이므로 $\mathbb{Q}(\sqrt5)$는 중간체이고 $[\mathbb{Q}(\sqrt5):\mathbb{Q}]=2$이다. 다시 탑법칙에 의하여 $[\mathbb{Q}(\sqrt[4]5,i):\mathbb{Q}(\sqrt5)]=8/2=4$이다.<br><b>답</b> 6, 2, 4
</div></details>
<div class="trap"><b>함정</b> 생성원의 차수를 그냥 곱하지 않는다. (2)처럼 이미 들어 있는 원소, 또는 $\mathbb{Q}(\sqrt2,\sqrt3,\sqrt6)$처럼 $\sqrt6=\sqrt2\sqrt3$인 경우를 확인한다(답은 8이 아니라 4).</div></div>

<div class="ex"><div class="q"><span class="k s">서술형</span>$\sqrt3\notin\mathbb{Q}(\sqrt2)$임을 보이고, $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=4$임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
$\sqrt3\in\mathbb{Q}(\sqrt2)$라 가정하면 $\{1,\sqrt2\}$가 $\mathbb{Q}(\sqrt2)$의 $\mathbb{Q}$-기저이므로 $\sqrt3=a+b\sqrt2$ ($a,b\in\mathbb{Q}$)로 쓸 수 있다. 양변을 제곱하면 $3=a^2+2b^2+2ab\sqrt2$이고, $\sqrt2$는 무리수이므로 $ab=0$이다. $b=0$이면 $\sqrt3=a\in\mathbb{Q}$가 되어 모순이고, $a=0$이면 $3=2b^2$에서 $b^2=\frac32$인데 $\sqrt{3/2}$는 유리수가 아니므로 모순이다. 따라서 $\sqrt3\notin\mathbb{Q}(\sqrt2)$이다.<br>
그러므로 $x^2-3$은 $\mathbb{Q}(\sqrt2)$ 위에서 근을 갖지 않는 2차식이므로 기약이고, $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}(\sqrt2)]=2$이다. $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$이므로 탑법칙에 의하여 $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=2\cdot2=4$이다.
</div></details>
<div class="half"><b>절반 확보</b> "$\sqrt3=a+b\sqrt2$로 놓고 제곱하여 모순"까지 쓰면 핵심 논리를 보인 것이다.</div></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>$\sqrt[3]2\notin\mathbb{Q}(\sqrt2)$임을 차수로 보이시오.</div>
<details><summary>풀이</summary><div class="sol">$\sqrt[3]2\in\mathbb{Q}(\sqrt2)$라면 $\mathbb{Q}\subseteq\mathbb{Q}(\sqrt[3]2)\subseteq\mathbb{Q}(\sqrt2)$이므로 탑법칙에 의해 $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$이 $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$를 나누어야 하는데, 이는 모순이다. 따라서 $\sqrt[3]2\notin\mathbb{Q}(\sqrt2)$이다.</div></details>
<div class="trap"><b>함정</b> 이 "차수가 안 나뉜다" 논법은 차수가 서로 다른 소수일 때만 바로 쓸 수 있다. $\sqrt3$과 $\mathbb{Q}(\sqrt2)$처럼 둘 다 차수 2이면 위의 제곱 논법이 필요하다.</div></div>

<h3>단계 2. 최소다항식과 기약성 판정</h3><div class="tn-link" data-subs="galois/auto"></div>
<div class="thm"><b>최소다항식</b> $\alpha$가 $K$ 위에서 대수적일 때, $\alpha$를 근으로 갖는 최고차항 계수 1인 다항식 중 차수가 가장 작은 것 $m_\alpha(x)$. 이는 $K$ 위에서 기약이고 유일하며, $[K(\alpha):K]=\deg m_\alpha$. 또 $f(\alpha)=0$이면 $m_\alpha\mid f$.</div>
<div class="alg"><b>기약성 판정 도구</b><ol>
<li><b>2·3차</b>: $K$ 안에 근이 없으면 기약. ($\mathbb{Q}$에서는 유리근 정리: 근의 후보는 $\pm\frac{\text{상수항의 약수}}{\text{최고차항의 약수}}$)</li>
<li><b>아이젠슈타인</b>: 소수 $p$가 최고차항을 제외한 모든 계수를 나누고, $p^2$이 상수항을 나누지 않으며, $p$가 최고차항을 나누지 않으면 $\mathbb{Q}$ 위에서 기약.</li>
<li><b>치환</b>: $f(x)$가 기약 $\iff f(x+c)$가 기약. 예: $\Phi_p(x+1)$에 아이젠슈타인.</li>
<li><b>mod $p$ 환원</b>: 최고차항을 나누지 않는 $p$에 대하여 $\bar f$가 $\mathbb{F}_p$ 위에서 기약이면 $f$는 $\mathbb{Q}$ 위에서 기약. (역은 성립하지 않음)</li>
<li><b>4차</b>: 근이 없다는 것만으로는 부족하다. 2차식 두 개의 곱 $(x^2+ax+b)(x^2+cx+d)$로 놓고 계수를 비교해 불가능함을 보인다.</li>
</ol></div>
<div class="alg"><b>최소다항식 구하는 알고리즘</b><ol>
<li>$x=\alpha$로 놓고 근호를 한쪽으로 모아 거듭제곱하여 근호를 없앤다 → 다항식 $f$.</li>
<li>$f$가 기약임을 보인다(위 도구). 또는 $\deg f=[K(\alpha):K]$임을 보인다.</li>
</ol></div>
<div class="ex"><div class="q"><span class="k">기입형</span>다음의 $\mathbb{Q}$ 위의 최소다항식을 구하시오. (1) $\sqrt2+\sqrt3$ (2) $1+\sqrt[3]2$ (3) $\sqrt[3]2+\sqrt[3]4$ (4) $\sqrt{2+\sqrt2}$</div>
<details><summary>풀이</summary><div class="sol">
(1) $x=\sqrt2+\sqrt3$이라 하면 $x^2=5+2\sqrt6$이므로 $x^2-5=2\sqrt6$이고, 양변을 제곱하면 $(x^2-5)^2=24$, 즉 $x^4-10x^2+1=0$이다. 한편 $(\sqrt2+\sqrt3)(\sqrt3-\sqrt2)=1$이므로 $\sqrt3-\sqrt2$는 $\sqrt2+\sqrt3$의 역원이고, 따라서 $\mathbb{Q}(\sqrt2+\sqrt3)$에 속한다. 이제 두 식을 더하고 빼면 $\sqrt3$과 $\sqrt2$가 $\mathbb{Q}(\sqrt2+\sqrt3)$에 속한다. 따라서 $\mathbb{Q}(\sqrt2+\sqrt3)=\mathbb{Q}(\sqrt2,\sqrt3)$이고 그 차수는 4이므로, 최소다항식의 차수도 4이다. 그러므로 위의 4차식이 최소다항식이다.<br><b>답</b> $x^4-10x^2+1$<br>
(2) $x=1+\sqrt[3]2$라 하면 $x-1=\sqrt[3]2$이므로 $(x-1)^3=2$이고, 전개하면 $x^3-3x^2+3x-3=0$이다. 이 다항식은 $p=3$이 $-3,3,-3$을 모두 나누고 $9\nmid3$이므로 아이젠슈타인 판정법에 의하여 기약이다. 따라서 이것이 최소다항식이다.<br><b>답</b> $x^3-3x^2+3x-3$<br>
(3) $\beta=\sqrt[3]2+\sqrt[3]4$라 하자. $\sqrt[3]2\cdot\sqrt[3]4=2$이므로
$$\begin{aligned}\beta^3&=(\sqrt[3]2)^3+(\sqrt[3]4)^3+3\sqrt[3]2\sqrt[3]4\,(\sqrt[3]2+\sqrt[3]4)\\&=2+4+3\cdot2\cdot\beta\\&=6+6\beta\end{aligned}$$
이다. 따라서 $\beta$는 $x^3-6x-6$의 근이고, 이 다항식은 $p=3$에서 아이젠슈타인이므로 기약이다. 그러므로 이것이 최소다항식이다.<br><b>답</b> $x^3-6x-6$<br>
(4) $x=\sqrt{2+\sqrt2}$라 하면 $x^2=2+\sqrt2$이므로 $x^2-2=\sqrt2$이고, 제곱하면 $(x^2-2)^2=2$, 즉 $x^4-4x^2+2=0$이다. 이 다항식은 $p=2$에서 아이젠슈타인이므로 기약이고, 따라서 최소다항식이다.<br><b>답</b> $x^4-4x^2+2$
</div></details>
<div class="trap"><b>함정</b> (1)에서 "근호를 없앤 식"이 최소다항식이라는 근거(기약성 또는 차수 4)를 꼭 쓴다. 근호를 없애다 보면 차수가 더 큰 식이 나올 수도 있다.</div></div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) $\sqrt2$의 $\mathbb{Q}(\sqrt3)$ 위의 최소다항식 (2) $\omega=e^{2\pi i/3}$의 $\mathbb{Q}(\sqrt[3]2)$ 위의 최소다항식</div>
<details><summary>풀이</summary><div class="sol">(1) $\sqrt2$는 $x^2-2$의 근이다. 앞의 제곱 논법과 같은 방법으로 $\sqrt2\notin\mathbb{Q}(\sqrt3)$이므로 $x^2-2$는 $\mathbb{Q}(\sqrt3)$ 위에서 1차식으로 인수분해되지 않는다. 2차식이 근을 갖지 않으면 기약이므로 $x^2-2$가 최소다항식이다.<br>
(2) $\omega$는 $x^2+x+1$의 근이다. $\mathbb{Q}(\sqrt[3]2)\subset\mathbb{R}$이고 $\omega\notin\mathbb{R}$이므로 $\omega\notin\mathbb{Q}(\sqrt[3]2)$이다. 따라서 $x^2+x+1$은 $\mathbb{Q}(\sqrt[3]2)$ 위에서 근을 갖지 않아 기약이고, 이것이 최소다항식이다.<br><b>답</b> (1) $x^2-2$ (2) $x^2+x+1$</div></details>
<div class="trap"><b>함정</b> 최소다항식은 <b>기초체에 따라 달라진다</b>. $\sqrt2+\sqrt3$의 $\mathbb{Q}(\sqrt2)$ 위 최소다항식은 $(x-\sqrt2)^2-3=x^2-2\sqrt2x-1$ (2차)이다.</div></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>$x^4+1$은 $\mathbb{Q}$ 위에서 기약임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">$f(x)=x^4+1$이 기약인 것과 $f(x+1)$이 기약인 것은 동치이다. $f(x+1)=x^4+4x^3+6x^2+4x+2$이고, $p=2$는 $4,6,4,2$를 모두 나누며 $4\nmid 2$, $2\nmid1$이므로 아이젠슈타인 판정법에 의하여 $f(x+1)$은 기약이다. 따라서 $x^4+1$은 $\mathbb{Q}$ 위에서 기약이다.</div></details>
<div class="trap"><b>함정</b> $x^4+1$은 모든 소수 $p$에 대하여 $\mathbb{F}_p$ 위에서 가약이다. mod $p$ 환원이 가약이라는 것은 $\mathbb{Q}$ 위에서 가약이라는 근거가 <b>아니다</b>.</div></div>

<h3>단계 3. 분해체 · 정규확대 · 갈루아 확대</h3><div class="tn-link" data-subs="galois/ext"></div>
<div class="thm"><b>정의와 동치조건</b> 유한확대 $L/K$에 대하여 다음은 동치이다(표수 0 또는 유한체).
<ol style="margin:4px 0;padding-left:20px"><li>$L/K$는 갈루아 확대이다.</li><li>$L$은 $K$ 위의 어떤 다항식의 분해체이다.</li><li>$L/K$는 정규확대이다: $K$ 위의 기약다항식이 $L$에 근을 하나라도 가지면 모든 근을 $L$에 가진다.</li><li>$|\mathrm{Aut}(L/K)|=[L:K]$.</li></ol>
<b>자주 쓰는 사실</b> ① 차수 2인 확대는 항상 정규. ② $L/K$가 갈루아이고 $K\subseteq M\subseteq L$이면 $L/M$도 갈루아(같은 다항식의 $M$ 위 분해체). ③ $M/K$는 갈루아가 아닐 수 있다. ④ 정규확대의 정규확대는 정규가 아닐 수 있다.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>다음 중 $\mathbb{Q}$ 위의 갈루아 확대를 모두 고르시오. ㄱ. $\mathbb{Q}(\sqrt[3]2)$ ㄴ. $\mathbb{Q}(\sqrt2,\sqrt3)$ ㄷ. $\mathbb{Q}(\sqrt[4]2)$ ㄹ. $\mathbb{Q}(\sqrt[4]2,i)$ ㅁ. $\mathbb{Q}(\zeta_7)$</div>
<details><summary>풀이</summary><div class="sol">
ㄱ. $x^3-2$는 $\mathbb{Q}$ 위에서 기약이고 근 $\sqrt[3]2$를 $\mathbb{Q}(\sqrt[3]2)$에 가지지만, 다른 근 $\sqrt[3]2\,\omega$는 실수가 아니므로 $\mathbb{Q}(\sqrt[3]2)\subset\mathbb{R}$에 속하지 않는다. 따라서 정규확대가 아니다.<br>
ㄴ. $\mathbb{Q}(\sqrt2,\sqrt3)$은 $(x^2-2)(x^2-3)$의 분해체이므로 갈루아 확대이다.<br>
ㄷ. $x^4-2$는 기약이고 근 $\sqrt[4]2$를 $\mathbb{Q}(\sqrt[4]2)$에 가지지만, 근 $i\sqrt[4]2$는 실수가 아니어서 속하지 않으므로 정규확대가 아니다. (이때 $\mathbb{Q}(\sqrt[4]2)/\mathbb{Q}(\sqrt2)$와 $\mathbb{Q}(\sqrt2)/\mathbb{Q}$는 각각 차수 2라 정규이므로, 정규확대의 정규확대가 정규가 아닌 예가 된다.)<br>
ㄹ. $\mathbb{Q}(\sqrt[4]2,i)$는 $x^4-2$의 분해체이므로 갈루아 확대이다.<br>
ㅁ. $\mathbb{Q}(\zeta_7)$은 $x^7-1$의 분해체이므로 갈루아 확대이다.<br><b>답</b> ㄴ, ㄹ, ㅁ
</div></details></div>

<h3>단계 4. 갈루아군 계산 — "근을 어디로 보내는가"</h3><div class="tn-link" data-subs="galois/auto"></div>
<div class="thm"><b>핵심 원리</b> $\sigma\in\mathrm{Gal}(L/K)$는 $K$의 원소를 고정하므로, $f\in K[x]$의 근 $\alpha$를 <b>$f$의 근</b>으로 보낸다($f(\sigma\alpha)=\sigma(f(\alpha))=0$). 따라서 $\sigma$는 생성원들의 상(像)으로 완전히 결정되고, 생성원 $\alpha$의 상은 $\alpha$의 최소다항식의 근 중 하나이다.<br>
<b>결과</b> $f$의 근이 $n$개이면 $\mathrm{Gal}(L/K)$는 $S_n$의 부분군과 동형이고, $|\mathrm{Gal}(L/K)|=[L:K]$는 $n!$의 약수이다. $f$가 기약이면 갈루아군은 근 위에 추이적으로 작용하므로 $n\mid|\mathrm{Gal}|$.</div>
<div class="alg"><b>갈루아군 구하는 알고리즘</b><ol>
<li>분해체 $L$과 생성원을 정하고 $[L:K]$를 구한다(단계 1·2). 이것이 $|\mathrm{Gal}|$.</li>
<li>각 생성원이 갈 수 있는 곳(최소다항식의 근)을 나열한다. 가능한 조합 수가 $[L:K]$와 같으면 <b>모든 조합이 실제 자기동형사상</b>이다.</li>
<li>생성원 역할을 하는 자기동형사상 $\sigma,\tau$를 정하고, 위수와 관계식($\tau\sigma\tau^{-1}=\sigma^{-1}$ 등)을 계산하여 어떤 군인지 판정한다.</li>
</ol></div>

<h4>대표 예제 ① $L=\mathbb{Q}(\sqrt2,\sqrt3)$</h4>
<div class="ex"><div class="q"><span class="k s">서술형</span>$L=\mathbb{Q}(\sqrt2,\sqrt3)$에 대하여 $\mathrm{Gal}(L/\mathbb{Q})$를 구하고 어떤 군과 동형인지 밝히시오.</div>
<details><summary>풀이</summary><div class="sol">
$L$은 $(x^2-2)(x^2-3)$의 분해체이므로 $\mathbb{Q}$ 위의 갈루아 확대이고, 앞에서 $[L:\mathbb{Q}]=4$이므로 $|\mathrm{Gal}(L/\mathbb{Q})|=4$이다. 자기동형사상 $\sigma$는 $\sqrt2\mapsto\pm\sqrt2$, $\sqrt3\mapsto\pm\sqrt3$으로 결정되고 가능한 조합이 4개이므로 모두 실제로 존재한다.<br>
$\sigma:\sqrt2\mapsto-\sqrt2,\ \sqrt3\mapsto\sqrt3$, $\tau:\sqrt2\mapsto\sqrt2,\ \sqrt3\mapsto-\sqrt3$이라 하면 $\mathrm{Gal}(L/\mathbb{Q})=\{\mathrm{id},\sigma,\tau,\sigma\tau\}$이고 단위원이 아닌 원소의 위수가 모두 2이므로 $\mathrm{Gal}(L/\mathbb{Q})\cong\mathbb{Z}_2\times\mathbb{Z}_2$(클라인 4원군)이다.
</div></details></div>

<h4>대표 예제 ② $x^3-2$의 분해체 $L=\mathbb{Q}(\sqrt[3]2,\omega)$</h4>
<div class="ex"><div class="q"><span class="k s">서술형</span>$x^3-2$의 $\mathbb{Q}$ 위 분해체 $L$에 대하여 $[L:\mathbb{Q}]$와 $\mathrm{Gal}(L/\mathbb{Q})$를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">
$x^3-2$의 근은 $\sqrt[3]2,\ \sqrt[3]2\omega,\ \sqrt[3]2\omega^2$ ($\omega=e^{2\pi i/3}$)이므로 $L=\mathbb{Q}(\sqrt[3]2,\omega)$이다. $x^3-2$는 $p=2$에서 아이젠슈타인이므로 $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$이다. $\omega$는 $x^2+x+1$의 근이고 $\mathbb{Q}(\sqrt[3]2)\subset\mathbb{R}$인데 $\omega\notin\mathbb{R}$이므로 $[L:\mathbb{Q}(\sqrt[3]2)]=2$이다. 따라서 $[L:\mathbb{Q}]=6$이다.<br>
$L/\mathbb{Q}$는 분해체이므로 갈루아 확대이고 $|\mathrm{Gal}(L/\mathbb{Q})|=6$이다. 갈루아군의 원소는 세 근의 치환을 일으키므로 $\mathrm{Gal}(L/\mathbb{Q})$는 $S_3$의 부분군과 동형이고, 위수가 6이므로 $\mathrm{Gal}(L/\mathbb{Q})\cong S_3$이다.<br>
구체적으로 $\sigma:\sqrt[3]2\mapsto\sqrt[3]2\omega,\ \omega\mapsto\omega$ (위수 3), $\tau:\sqrt[3]2\mapsto\sqrt[3]2,\ \omega\mapsto\omega^2$ (복소켤레, 위수 2)이고 $\tau\sigma\tau^{-1}=\sigma^{2}$이다.
</div></details>
<div class="half"><b>절반 확보</b> $[L:\mathbb{Q}]=3\cdot2=6$을 근거와 함께 쓰는 것까지.</div>
<div class="trap"><b>함정</b> 위수 6인 군은 $\mathbb{Z}_6$일 수도 있다. "$S_3$의 부분군과 동형인데 위수가 6"이라는 근거, 또는 $\sigma\tau\ne\tau\sigma$를 보여 비가환임을 써야 $S_3$이라 단정할 수 있다.</div></div>

<h4>대표 예제 ③ $x^4-2$의 분해체 $L=\mathbb{Q}(\alpha,i)$, $\alpha=\sqrt[4]2$</h4>
<div class="ex"><div class="q"><span class="k s">서술형</span>$x^4-2$의 $\mathbb{Q}$ 위 분해체 $L$에 대하여 $\mathrm{Gal}(L/\mathbb{Q})\cong D_4$임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
근은 $\pm\alpha,\pm i\alpha$이므로 $L=\mathbb{Q}(\alpha,i)$이다. $x^4-2$는 $p=2$에서 아이젠슈타인이므로 $[\mathbb{Q}(\alpha):\mathbb{Q}]=4$이고, $\mathbb{Q}(\alpha)\subset\mathbb{R}$, $i\notin\mathbb{R}$이므로 $[L:\mathbb{Q}(\alpha)]=2$이다. 따라서 $[L:\mathbb{Q}]=8=|\mathrm{Gal}(L/\mathbb{Q})|$이다.<br>
자기동형사상은 $\alpha\mapsto\{\pm\alpha,\pm i\alpha\}$ (4가지), $i\mapsto\pm i$ (2가지)로 결정되고 조합이 8개이므로 모두 존재한다. $\sigma:\alpha\mapsto i\alpha,\ i\mapsto i$, $\tau:\alpha\mapsto\alpha,\ i\mapsto -i$라 하자.<br>
$$\begin{aligned}\sigma^2(\alpha)&=\sigma(i\alpha)=\sigma(i)\,\sigma(\alpha)\\&=i\cdot i\alpha=-\alpha\end{aligned}$$
이므로 $\sigma^2\ne\mathrm{id}$이고, $\sigma^4(\alpha)=\alpha$이므로 $\sigma$의 위수는 4이다. $\tau$의 위수는 2이다. 또 $\tau^{-1}=\tau$이고
$$\begin{aligned}\tau\sigma\tau^{-1}(\alpha)&=\tau\sigma(\alpha)\\&=\tau(i\alpha)\\&=-i\alpha\\&=\sigma^{3}(\alpha)\end{aligned}$$
이며, $i$에 대해서도 $\tau\sigma\tau^{-1}(i)=i=\sigma^3(i)$이므로 $\tau\sigma\tau^{-1}=\sigma^{3}=\sigma^{-1}$이다. 따라서 갈루아군은 위수 4인 원소 $\sigma$와 위수 2인 원소 $\tau$로 생성되고 $\tau\sigma\tau^{-1}=\sigma^{-1}$을 만족하는 위수 8인 군이므로 정이면체군 $D_4$와 동형이다.
</div></details>
<div class="half"><b>절반 확보</b> $[L:\mathbb{Q}]=8$과 $\sigma,\tau$의 정의 및 위수까지.</div></div>

<h3>단계 5. 갈루아 기본정리</h3><div class="tn-link" data-subs="galois/corr"></div>
<div class="thm"><b>갈루아 기본정리</b> $L/K$가 유한 갈루아 확대이고 $G=\mathrm{Gal}(L/K)$라 하자.
<ol style="margin:4px 0;padding-left:20px">
<li>부분군 $H\le G$ ↦ 고정체 $L^H=\{x\in L: \forall h\in H,\ h(x)=x\}$, 중간체 $M$ ↦ $\mathrm{Gal}(L/M)$은 서로 역인 일대일대응이다.</li>
<li>포함관계가 뒤집힌다: $H_1\le H_2 \iff L^{H_1}\supseteq L^{H_2}$.</li>
<li>차수와 위수: $[L:L^H]=|H|$, $[L^H:K]=[G:H]$.</li>
<li>$M/K$가 갈루아(정규) $\iff \mathrm{Gal}(L/M)\trianglelefteq G$. 이때 $\mathrm{Gal}(M/K)\cong G/\mathrm{Gal}(L/M)$.</li>
</ol>
<b>따름</b> 중간체의 개수 = $G$의 부분군의 개수. $G$가 아벨군이면 모든 중간체가 $K$ 위에서 정규이다.</div>
<div class="alg"><b>고정체 구하는 알고리즘</b><ol>
<li>$|H|$로 목표 차수 $[L^H:K]=[G:H]$를 먼저 계산한다.</li>
<li>$H$의 원소가 모두 고정하는 원소를 찾는다: 생성원의 곱이나 합, 또는 $\sum_{h\in H}h(\beta)$(대칭합)와 $\prod_{h\in H}h(\beta)$.</li>
<li>찾은 원소 $\gamma$의 차수가 목표 차수와 같으면 $L^H=K(\gamma)$.</li>
</ol></div>

<div class="fig"><svg viewBox="0 0 406 236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<g stroke="#8a7f70" stroke-width="1.3">
<line x1="190" y1="30" x2="46" y2="104"/><line x1="190" y1="30" x2="150" y2="104"/><line x1="190" y1="30" x2="258" y2="104"/><line x1="248" y1="32" x2="360" y2="152"/>
<line x1="46" y1="126" x2="190" y2="204"/><line x1="150" y1="126" x2="190" y2="204"/><line x1="258" y1="126" x2="190" y2="204"/><line x1="360" y1="174" x2="210" y2="206"/>
</g>
<g font-size="12.5" text-anchor="middle" fill="#2b2622">
<rect x="128" y="10" width="124" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="190" y="26">ℚ(∛2, ω)  {e}</text>
<rect x="3" y="104" width="86" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="46" y="120">ℚ(∛2)  ⟨τ⟩</text>
<rect x="96" y="104" width="108" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="150" y="120">ℚ(ω∛2)  ⟨σ²τ⟩</text>
<rect x="206" y="104" width="104" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="258" y="120">ℚ(ω²∛2)  ⟨στ⟩</text>
<rect x="318" y="152" width="84" height="22" rx="6" fill="#eaf2fb" stroke="#2f5d8a"/><text x="360" y="168">ℚ(ω)  ⟨σ⟩</text>
<rect x="150" y="204" width="80" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="190" y="220">ℚ   S₃</text>
</g></svg><div class="cap">그림 1. $x^3-2$의 분해체의 중간체와 대응하는 부분군. 아래로 갈수록 체는 작아지고 부분군은 커진다. 파란 상자는 $\mathbb{Q}$ 위에서 정규(정규부분군 $\langle\sigma\rangle=A_3$).</div></div>

<div class="ex"><div class="q"><span class="k s">서술형</span>$L=\mathbb{Q}(\sqrt[3]2,\omega)$의 모든 중간체를 구하고, 그중 $\mathbb{Q}$ 위에서 정규인 것을 밝히시오. (σ, τ는 대표 예제 ②의 것)</div>
<details><summary>풀이</summary><div class="sol">
갈루아 기본정리에 의하여 중간체는 $G\cong S_3$의 부분군과 일대일대응한다. $S_3$의 부분군은 $\{e\}$, 위수 2인 $\langle\tau\rangle,\langle\sigma\tau\rangle,\langle\sigma^2\tau\rangle$, 위수 3인 $\langle\sigma\rangle$, $G$로 모두 6개이다.<br>
$\langle\sigma\rangle$: $\sigma(\omega)=\omega$이고 $[L^{\langle\sigma\rangle}:\mathbb{Q}]=[G:\langle\sigma\rangle]=2=[\mathbb{Q}(\omega):\mathbb{Q}]$이므로 고정체는 $\mathbb{Q}(\omega)$.<br>
$\langle\tau\rangle$: $\tau(\sqrt[3]2)=\sqrt[3]2$이고 목표 차수가 3이므로 고정체는 $\mathbb{Q}(\sqrt[3]2)$.<br>
$\langle\sigma\tau\rangle$: $$\begin{aligned}\sigma\tau(\omega^2\sqrt[3]2)&=\sigma(\omega\sqrt[3]2)\\&=\omega\cdot\omega\sqrt[3]2=\omega^2\sqrt[3]2\end{aligned}$$
이므로 고정체는 $\mathbb{Q}(\omega^2\sqrt[3]2)$이다(차수 3).<br>
$\langle\sigma^2\tau\rangle$: $$\begin{aligned}\sigma^2\tau(\omega\sqrt[3]2)&=\sigma^2(\omega^2\sqrt[3]2)\\&=\omega^2\cdot\omega^2\sqrt[3]2=\omega\sqrt[3]2\end{aligned}$$
이므로 고정체는 $\mathbb{Q}(\omega\sqrt[3]2)$이다.<br>
따라서 중간체는 $\mathbb{Q}$, $\mathbb{Q}(\omega)$, $\mathbb{Q}(\sqrt[3]2)$, $\mathbb{Q}(\omega\sqrt[3]2)$, $\mathbb{Q}(\omega^2\sqrt[3]2)$, $L$의 6개이다. $S_3$의 정규부분군은 $\{e\},\langle\sigma\rangle,S_3$뿐이므로, 자명하지 않은 중간체 중 $\mathbb{Q}$ 위에서 정규인 것은 $\mathbb{Q}(\omega)$뿐이다.
</div></details>
<div class="trap"><b>함정</b> 합성 순서: 이 노트에서 $\sigma\tau$는 "$\tau$를 먼저, 그다음 $\sigma$"이다. 순서를 바꾸면 $\langle\sigma\tau\rangle$와 $\langle\sigma^2\tau\rangle$의 고정체가 서로 바뀌므로, 답안에 합성 규칙을 한 줄 밝혀 둔다.</div></div>

<div class="fig"><svg viewBox="0 0 540 270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<g stroke="#8a7f70" stroke-width="1.2">
<line x1="270" y1="30" x2="55" y2="98"/><line x1="270" y1="30" x2="160" y2="98"/><line x1="270" y1="30" x2="270" y2="98"/><line x1="270" y1="30" x2="380" y2="98"/><line x1="270" y1="30" x2="485" y2="98"/>
<line x1="105" y1="168" x2="55" y2="116"/><line x1="105" y1="168" x2="160" y2="116"/><line x1="105" y1="168" x2="270" y2="116"/>
<line x1="270" y1="168" x2="270" y2="116"/>
<line x1="435" y1="168" x2="270" y2="116"/><line x1="435" y1="168" x2="380" y2="116"/><line x1="435" y1="168" x2="485" y2="116"/>
<line x1="105" y1="186" x2="270" y2="238"/><line x1="270" y1="186" x2="270" y2="238"/><line x1="435" y1="186" x2="270" y2="238"/>
</g>
<g font-size="11.5" text-anchor="middle" fill="#2b2622">
<rect x="205" y="10" width="130" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="270" y="26">L=ℚ(α, i)  {e}</text>
<rect x="8" y="96" width="94" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="55" y="111">ℚ(α) ⟨τ⟩</text>
<rect x="110" y="96" width="100" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="160" y="111">ℚ(iα) ⟨σ²τ⟩</text>
<rect x="216" y="96" width="108" height="22" rx="6" fill="#eaf2fb" stroke="#2f5d8a"/><text x="270" y="111">ℚ(√2, i) ⟨σ²⟩</text>
<rect x="328" y="96" width="104" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="380" y="111">ℚ((1+i)α) ⟨στ⟩</text>
<rect x="436" y="96" width="100" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="486" y="111">ℚ((1−i)α) ⟨σ³τ⟩</text>
<rect x="45" y="166" width="120" height="22" rx="6" fill="#eaf2fb" stroke="#2f5d8a"/><text x="105" y="181">ℚ(√2) ⟨σ², τ⟩</text>
<rect x="215" y="166" width="110" height="22" rx="6" fill="#eaf2fb" stroke="#2f5d8a"/><text x="270" y="181">ℚ(i) ⟨σ⟩</text>
<rect x="372" y="166" width="126" height="22" rx="6" fill="#eaf2fb" stroke="#2f5d8a"/><text x="435" y="181">ℚ(√−2) ⟨σ², στ⟩</text>
<rect x="235" y="236" width="70" height="22" rx="6" fill="#fffdf8" stroke="#2f6b4f"/><text x="270" y="251">ℚ   D₄</text>
</g></svg><div class="cap">그림 2. $x^4-2$의 분해체, $\alpha=2^{1/4}$, $\sigma:\alpha\mapsto i\alpha,\ i\mapsto i$, $\tau:\alpha\mapsto\alpha,\ i\mapsto-i$ · 파란 상자 = $\mathbb{Q}$ 위에서 정규</div></div>

<div class="ex"><div class="q"><span class="k">기입형</span>$x^4-2$의 $\mathbb{Q}$ 위 분해체 $L$에 대하여 (1) $\mathbb{Q}$와 $L$을 제외한 중간체의 개수 (2) $\mathbb{Q}$ 위의 차수가 2인 중간체 (3) $\mathbb{Q}$ 위에서 정규인 차수 4의 중간체를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">
갈루아 기본정리에 의하여 중간체는 $G=\mathrm{Gal}(L/\mathbb{Q})\cong D_4$의 부분군과 일대일대응한다. $D_4$의 부분군은 위수 1인 것 하나, 위수 2인 것 다섯 개($\langle\sigma^2\rangle$, $\langle\tau\rangle$, $\langle\sigma\tau\rangle$, $\langle\sigma^2\tau\rangle$, $\langle\sigma^3\tau\rangle$), 위수 4인 것 세 개($\langle\sigma\rangle$, $\langle\sigma^2,\tau\rangle$, $\langle\sigma^2,\sigma\tau\rangle$), 위수 8인 것 하나로 모두 10개이다.<br>
(1) $\mathbb{Q}$와 $L$은 각각 $G$와 $\{e\}$에 대응하므로, 나머지 중간체는 $10-2=8$개이다.<br>
(2) $[L^H:\mathbb{Q}]=[G:H]=2$이려면 $|H|=4$이어야 하므로 위수 4인 부분군 세 개에 대응하는 체를 구한다. $\sigma(i)=i$이므로 $\langle\sigma\rangle$의 고정체는 $\mathbb{Q}(i)$이다. $\alpha^2=\sqrt2$는 $\sigma^2(\alpha^2)=(-\alpha)^2=\sqrt2$, $\tau(\alpha^2)=\sqrt2$이므로 $\langle\sigma^2,\tau\rangle$의 고정체는 $\mathbb{Q}(\sqrt2)$이다. 또 $\sigma\tau(i)=-i$, $\sigma\tau(\sqrt2)=(i\alpha)^2=-\sqrt2$이므로 $\sigma\tau(i\sqrt2)=(-i)(-\sqrt2)=i\sqrt2$이고, $\sigma^2$도 $i\sqrt2$를 고정하므로 $\langle\sigma^2,\sigma\tau\rangle$의 고정체는 $\mathbb{Q}(\sqrt{-2})$이다.<br>
(3) 차수 4인 중간체는 위수 2인 부분군에 대응하고, $\mathbb{Q}$ 위에서 정규이려면 그 부분군이 정규부분군이어야 한다. 위수 2인 부분군 중 정규인 것은 중심 $\langle\sigma^2\rangle$뿐이고, $\sigma^2$는 $\sqrt2$와 $i$를 고정하므로 대응하는 체는 $\mathbb{Q}(\sqrt2,i)$이다.<br>
<b>답</b> (1) 8 (2) $\mathbb{Q}(i)$, $\mathbb{Q}(\sqrt2)$, $\mathbb{Q}(\sqrt{-2})$ (3) $\mathbb{Q}(\sqrt2,i)$
</div></details>
<div class="trap"><b>함정</b> $\mathbb{Q}(\sqrt[4]2)$와 $\mathbb{Q}(i\sqrt[4]2)$는 서로 다른 중간체이지만 $\mathbb{Q}$-동형이다(켤레 부분군). "동형인 체"와 "같은 체"를 구분한다.</div></div>

<div class="ex"><div class="q"><span class="k s">서술형</span>$L/K$가 유한 갈루아 확대이고 $\mathrm{Gal}(L/K)$가 아벨군이면, 모든 중간체 $M$에 대하여 $M/K$는 갈루아 확대임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">갈루아 기본정리에 의하여 $H=\mathrm{Gal}(L/M)$은 $G=\mathrm{Gal}(L/K)$의 부분군이다. $G$가 아벨군이므로 모든 $g\in G$에 대하여 $gHg^{-1}=H$, 즉 $H\trianglelefteq G$이다. 기본정리에 의하여 정규부분군에 대응하는 중간체 $M=L^H$는 $K$ 위의 갈루아 확대이고, $\mathrm{Gal}(M/K)\cong G/H$이다.</div></details></div>

<div class="ex"><div class="q"><span class="k">기입형</span>$x^3-2$의 분해체 $L$에 대하여 $\mathrm{Gal}(L/\mathbb{Q}(\omega))$와 $\mathrm{Gal}(L/\mathbb{Q}(\sqrt[3]2))$는 각각 어떤 군과 동형인가?</div>
<details><summary>풀이</summary><div class="sol">갈루아 기본정리에 의하여 $\mathrm{Gal}(L/\mathbb{Q}(\omega))$는 $\mathbb{Q}(\omega)$를 고정하는 원소들의 부분군 $\langle\sigma\rangle$이고, 그 위수는 $[L:\mathbb{Q}(\omega)]=6/2=3$이므로 $\mathbb{Z}_3$과 동형이다. 마찬가지로 $\mathrm{Gal}(L/\mathbb{Q}(\sqrt[3]2))=\langle\tau\rangle$이고 위수가 $[L:\mathbb{Q}(\sqrt[3]2)]=6/3=2$이므로 $\mathbb{Z}_2$와 동형이다.<br><b>답</b> $\mathbb{Z}_3$, $\mathbb{Z}_2$</div></details>
<div class="trap"><b>함정</b> 기초체가 바뀌면 갈루아군도 바뀐다. "$x^3-2$의 갈루아군은 $S_3$"은 기초체가 $\mathbb{Q}$일 때만이다.</div></div>

<h3>단계 6. 유한체</h3><div class="tn-link" data-subs="galois/finite"></div>
<div class="thm"><b>유한체의 구조</b>
<ol style="margin:4px 0;padding-left:20px">
<li>위수가 $p^n$인 유한체는 동형을 제외하고 유일하다($\mathbb{F}_{p^n}$). 이는 $x^{p^n}-x$의 $\mathbb{F}_p$ 위 분해체이고, 원소 전체가 이 다항식의 근이다.</li>
<li>곱셈군 $\mathbb{F}_{p^n}^\times$는 위수 $p^n-1$인 순환군이다.</li>
<li>$\mathbb{F}_{p^m}\subseteq\mathbb{F}_{p^n}\iff m\mid n$. 따라서 부분체의 개수 $=n$의 양의 약수의 개수.</li>
<li>$\mathrm{Gal}(\mathbb{F}_{p^n}/\mathbb{F}_p)\cong\mathbb{Z}_n$이고, 생성원은 프로베니우스 사상 $\phi(x)=x^p$. $\mathrm{Gal}(\mathbb{F}_{p^n}/\mathbb{F}_{p^m})=\langle\phi^m\rangle\cong\mathbb{Z}_{n/m}$.</li>
<li>$x^{p^n}-x$는 $\mathbb{F}_p$ 위의 차수가 $n$의 약수인 모든 모닉 기약다항식의 곱이다. 차수 $n$인 모닉 기약다항식의 개수는 $\dfrac1n\sum_{d\mid n}\mu(d)\,p^{n/d}$.</li>
</ol></div>
<div class="ex"><div class="q"><span class="k">기입형</span>(1) $\mathbb{F}_{3^6}$의 부분체의 개수 (2) $|\mathrm{Gal}(\mathbb{F}_{3^6}/\mathbb{F}_9)|$ (3) $\mathbb{F}_3$ 위의 차수 6인 모닉 기약다항식의 개수 (4) $\mathbb{F}_{3^6}$의 원소 $\beta$ 중 $\mathbb{F}_3(\beta)=\mathbb{F}_{3^6}$인 것의 개수</div>
<details><summary>풀이</summary><div class="sol">
(1) $\mathbb{F}_{3^m}\subseteq\mathbb{F}_{3^6}$인 것은 $m\mid6$일 때이므로, 부분체는 6의 양의 약수 $1,2,3,6$에 대응하는 4개이다.<br>
(2) $\mathbb{F}_9=\mathbb{F}_{3^2}$이므로 $|\mathrm{Gal}(\mathbb{F}_{3^6}/\mathbb{F}_9)|=[\mathbb{F}_{3^6}:\mathbb{F}_{3^2}]=6/2=3$이다.<br>
(4) $\mathbb{F}_3(\beta)$는 $\beta$를 포함하는 가장 작은 부분체이므로, $\mathbb{F}_3(\beta)=\mathbb{F}_{3^6}$인 것은 $\beta$가 어떤 진부분체에도 속하지 않을 때이다. 진부분체 중 극대인 것은 $\mathbb{F}_{3^3}$과 $\mathbb{F}_{3^2}$이고 두 체의 교집합은 $\mathbb{F}_3$이므로, 포함배제에 의하여 $|\mathbb{F}_{27}\cup\mathbb{F}_9|=27+9-3=33$이다. 따라서 구하는 개수는 $729-33=696$이다.<br>
(3) (4)의 각 $\beta$의 최소다항식은 $\mathbb{F}_3$ 위의 차수 6인 모닉 기약다항식이고, 반대로 그런 다항식 하나는 $\mathbb{F}_{3^6}$ 안에 서로 다른 근 6개를 가진다. 따라서 차수 6인 모닉 기약다항식의 개수는 $696/6=116$이다. 공식으로도 $\frac16(3^6-3^3-3^2+3)=116$이다.<br>
<b>답</b> (1) 4 (2) 3 (3) 116 (4) 696
</div></details>
<div class="trap"><b>함정</b> (4)에서 $\mathbb{F}_{3^4}$은 부분체가 아니다($4\nmid6$). 포함배제를 할 때 <b>약수인 차수의 부분체만</b> 뺀다.</div></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>$\mathrm{Gal}(\mathbb{F}_{p^n}/\mathbb{F}_p)$는 프로베니우스 사상 $\phi$로 생성되는 위수 $n$인 순환군임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
$\phi(x)=x^p$는 표수 $p$에서 $(a+b)^p=a^p+b^p$, $(ab)^p=a^pb^p$이므로 환 준동형사상이고, 체에서의 준동형사상이므로 단사이며, 유한집합 사이의 단사이므로 전단사이다. 또 페르마의 소정리에 의해 $\mathbb{F}_p$의 원소를 고정하므로 $\phi\in\mathrm{Gal}(\mathbb{F}_{p^n}/\mathbb{F}_p)$이다.<br>
$\phi^k=\mathrm{id}$이면 모든 $x\in\mathbb{F}_{p^n}$이 $x^{p^k}-x=0$의 근이다. 이 다항식의 근은 많아야 $p^k$개이므로 $p^n\le p^k$, 즉 $k\ge n$이다. 한편 $\phi^n(x)=x^{p^n}=x$이므로 $\phi$의 위수는 정확히 $n$이다.<br>
$\mathbb{F}_{p^n}/\mathbb{F}_p$는 $x^{p^n}-x$의 분해체이므로 갈루아 확대이고 $|\mathrm{Gal}|=[\mathbb{F}_{p^n}:\mathbb{F}_p]=n$이다. 따라서 $\mathrm{Gal}(\mathbb{F}_{p^n}/\mathbb{F}_p)=\langle\phi\rangle\cong\mathbb{Z}_n$이다.
</div></details>
<div class="half"><b>절반 확보</b> $\phi$가 $\mathbb{F}_p$를 고정하는 자기동형사상임과 $|\mathrm{Gal}|=n$까지.</div></div>

<h3>단계 7. 원분체</h3><div class="tn-link" data-subs="galois/corr"></div>
<div class="thm"><b>원분체</b> $\zeta_n=e^{2\pi i/n}$일 때
<ol style="margin:4px 0;padding-left:20px">
<li>원분다항식 $\Phi_n(x)$는 $\mathbb{Q}$ 위에서 기약이고 $\deg\Phi_n=\varphi(n)$. 따라서 $[\mathbb{Q}(\zeta_n):\mathbb{Q}]=\varphi(n)$.</li>
<li>$\mathrm{Gal}(\mathbb{Q}(\zeta_n)/\mathbb{Q})\cong(\mathbb{Z}/n\mathbb{Z})^\times$, $\sigma_a(\zeta_n)=\zeta_n^a$ ($\gcd(a,n)=1$). 아벨군이므로 모든 중간체가 정규.</li>
<li>실수 부분체 $\mathbb{Q}(\zeta_n)\cap\mathbb{R}$은 $\mathbb{Q}(\zeta_n+\zeta_n^{-1})=\mathbb{Q}(\cos\frac{2\pi}{n})$이고, 차수는 $\varphi(n)/2$이다($n\ge3$). 이 체는 복소켤레 $\sigma_{-1}$의 고정체이다.</li>
<li>홀수 소수 $p$에 대하여 $\mathbb{Q}(\zeta_p)$의 유일한 2차 부분체는 $\mathbb{Q}(\sqrt{p^*})$, $p^*=(-1)^{(p-1)/2}p$. (예: $\sqrt5$, $\sqrt{-3}$, $\sqrt{-7}$, $\sqrt{13}$)</li>
</ol></div>
<table>
<tr><th>$n$</th><th>$\varphi(n)$</th><th>갈루아군</th><th>진중간체</th></tr>
<tr><td>5</td><td>4</td><td>$\mathbb{Z}_4$</td><td>$\mathbb{Q}(\sqrt5)$ 하나</td></tr>
<tr><td>7</td><td>6</td><td>$\mathbb{Z}_6$</td><td>$\mathbb{Q}(\sqrt{-7})$ (2차), $\mathbb{Q}(\cos\frac{2\pi}7)$ (3차)</td></tr>
<tr><td>8</td><td>4</td><td>$\mathbb{Z}_2\times\mathbb{Z}_2$</td><td>$\mathbb{Q}(i),\mathbb{Q}(\sqrt2),\mathbb{Q}(\sqrt{-2})$ ($\mathbb{Q}(\zeta_8)=\mathbb{Q}(i,\sqrt2)$)</td></tr>
<tr><td>12</td><td>4</td><td>$\mathbb{Z}_2\times\mathbb{Z}_2$</td><td>$\mathbb{Q}(i),\mathbb{Q}(\sqrt3),\mathbb{Q}(\sqrt{-3})$ ($\mathbb{Q}(\zeta_{12})=\mathbb{Q}(i,\sqrt3)$)</td></tr>
<tr><td>15</td><td>8</td><td>$\mathbb{Z}_2\times\mathbb{Z}_4$</td><td>6개 (2차는 $\mathbb{Q}(\sqrt5),\mathbb{Q}(\sqrt{-3}),\mathbb{Q}(\sqrt{-15})$)</td></tr>
</table>
<div class="ex"><div class="q"><span class="k s">서술형</span>$\mathbb{Q}(\zeta_5)$의 $\mathbb{Q}$ 위 2차 부분체를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">
$\Phi_5(x)=x^4+x^3+x^2+x+1$은 기약이므로 $[\mathbb{Q}(\zeta_5):\mathbb{Q}]=4$이고, $G=\mathrm{Gal}(\mathbb{Q}(\zeta_5)/\mathbb{Q})\cong(\mathbb{Z}/5\mathbb{Z})^\times$이다. $2$의 위수가 4이므로($2,4,3,1$) $G=\langle\sigma_2\rangle\cong\mathbb{Z}_4$이고, 지수 2인 부분군은 $H=\langle\sigma_4\rangle=\{\sigma_1,\sigma_4\}$ 하나뿐이다. 따라서 2차 부분체는 $L^H$ 하나이다.<br>
$\sigma_4(\zeta)=\zeta^4=\zeta^{-1}$이므로 $\eta_1=\zeta+\zeta^4$는 $H$에 의해 고정되고, $\eta_2=\zeta^2+\zeta^3$도 고정된다. $1+\zeta+\zeta^2+\zeta^3+\zeta^4=0$이므로 $\eta_1+\eta_2=-1$이고, $\zeta^5=1$을 이용하면
$$\begin{aligned}\eta_1\eta_2&=\zeta^3+\zeta^4+\zeta^6+\zeta^7\\&=\zeta^3+\zeta^4+\zeta+\zeta^2\\&=-1\end{aligned}$$
이므로 $\eta_1,\eta_2$는 $x^2+x-1=0$의 두 근 $\frac{-1\pm\sqrt5}2$이다. $\eta_1=2\cos72^\circ\gt0$이므로 $\eta_1=\frac{-1+\sqrt5}{2}\notin\mathbb{Q}$이다. 따라서 $L^H=\mathbb{Q}(\eta_1)=\mathbb{Q}(\sqrt5)$이다.
</div></details>
<div class="half"><b>절반 확보</b> $G\cong\mathbb{Z}_4$이고 지수 2인 부분군이 $\{\sigma_1,\sigma_4\}$ 하나뿐임을 쓰는 것까지.</div></div>

<h3>단계 8. 다항식별 갈루아군 판정</h3><div class="tn-link" data-subs="galois/ext"></div>
<table>
<tr><th>다항식 (기초체 $\mathbb{Q}$)</th><th>분해체</th><th>차수</th><th>갈루아군</th></tr>
<tr><td>$x^2-a$ ($a$ 비제곱)</td><td>$\mathbb{Q}(\sqrt a)$</td><td>2</td><td>$\mathbb{Z}_2$</td></tr>
<tr><td>$(x^2-a)(x^2-b)$ ($a,b,ab$ 비제곱)</td><td>$\mathbb{Q}(\sqrt a,\sqrt b)$</td><td>4</td><td>$\mathbb{Z}_2\times\mathbb{Z}_2$</td></tr>
<tr><td>기약 3차, 판별식 $D$가 제곱수</td><td>근 하나로 생성</td><td>3</td><td>$\mathbb{Z}_3$ ($=A_3$)</td></tr>
<tr><td>기약 3차, $D$가 비제곱</td><td></td><td>6</td><td>$S_3$</td></tr>
<tr><td>$x^4-2$</td><td>$\mathbb{Q}(\sqrt[4]2,i)$</td><td>8</td><td>$D_4$</td></tr>
<tr><td>$x^4+1$</td><td>$\mathbb{Q}(\zeta_8)=\mathbb{Q}(i,\sqrt2)$</td><td>4</td><td>$\mathbb{Z}_2\times\mathbb{Z}_2$</td></tr>
<tr><td>$x^4-4x^2+2$</td><td>$\mathbb{Q}(\sqrt{2+\sqrt2})$</td><td>4</td><td>$\mathbb{Z}_4$</td></tr>
<tr><td>$x^4+x^2+1=(x^2+x+1)(x^2-x+1)$</td><td>$\mathbb{Q}(\sqrt{-3})$</td><td>2</td><td>$\mathbb{Z}_2$</td></tr>
<tr><td>$x^n-1$</td><td>$\mathbb{Q}(\zeta_n)$</td><td>$\varphi(n)$</td><td>$(\mathbb{Z}/n\mathbb{Z})^\times$</td></tr>
<tr><td>$x^p-2$ ($p$ 홀수 소수)</td><td>$\mathbb{Q}(\sqrt[p]2,\zeta_p)$</td><td>$p(p-1)$</td><td>$\mathbb{Z}_p\rtimes\mathbb{Z}_{p-1}$ ($p=5$: 위수 20)</td></tr>
<tr><td>기약 $p$차, 실근 정확히 $p-2$개</td><td></td><td>$p!$</td><td>$S_p$</td></tr>
</table>
<div class="thm"><b>3차 판별식</b> $f(x)=x^3+px+q$의 판별식 $D=-4p^3-27q^2$. 일반 3차 $x^3+ax^2+bx+c$는 $D=a^2b^2-4b^3-4a^3c-27c^2+18abc$.<br>
$f$가 $\mathbb{Q}$ 위에서 기약일 때 $\sqrt D\in\mathbb{Q}$이면 $\mathrm{Gal}\cong\mathbb{Z}_3$, 아니면 $S_3$. 또 $D\lt0$이면 실근이 1개이고 복소켤레가 호환이 되므로 바로 $S_3$이다.</div>
<div class="ex"><div class="q"><span class="k">기입형</span>다음 다항식의 $\mathbb{Q}$ 위 갈루아군의 위수를 구하시오. (1) $x^3-3x+1$ (2) $x^3-x-1$ (3) $x^4-4x^2+2$ (4) $x^4+x^2+1$</div>
<details><summary>풀이</summary><div class="sol">
(1) 유리근의 후보는 $\pm1$뿐인데 $f(1)=-1$, $f(-1)=3$이므로 유리근이 없고, 3차식이므로 기약이다. $p=-3$, $q=1$이므로 판별식은
$$D=-4(-3)^3-27\cdot1^2=108-27=81=9^2$$
이고, 제곱수이므로 갈루아군은 $\mathbb{Z}_3$이다. 따라서 위수는 3이다.<br>
(2) $f(1)=-1$, $f(-1)=-1$이므로 유리근이 없어 기약이다. $D=-4(-1)^3-27\cdot1^2$, 즉 $D=4-27=-23$은 음수이므로 제곱수가 아니고, 갈루아군은 $S_3$이다. 따라서 위수는 6이다.<br>
(3) $\alpha=\sqrt{2+\sqrt2}$라 하면 다른 근 $\sqrt{2-\sqrt2}=\dfrac{\sqrt2}{\alpha}=\dfrac{\alpha^2-2}{\alpha}\in\mathbb{Q}(\alpha)$이므로 분해체는 $\mathbb{Q}(\alpha)$이고 차수 4(아이젠슈타인 $p=2$). $\alpha$를 $\sqrt{2-\sqrt2}$로 보내는 자기동형사상 $\sigma$를 생각하면 $\sqrt2=\alpha^2-2$이므로 $\sigma(\sqrt2)=(2-\sqrt2)-2=-\sqrt2$이고,
$$\begin{aligned}\sigma^2(\alpha)&=\sigma\!\left(\frac{\sqrt2}{\alpha}\right)\\&=\frac{-\sqrt2}{\sqrt{2-\sqrt2}}\\&=-\alpha\end{aligned}$$
이다. 따라서 $\sigma^2\ne\mathrm{id}$이고 $\sigma$의 위수는 4이므로, 위수 4인 갈루아군은 $\mathbb{Z}_4$이다. 따라서 위수는 4이다.<br>
(4) $x^4+x^2+1$은 $(x^2+x+1)(x^2-x+1)$로 인수분해되고, 네 근은 $\dfrac{\pm1\pm\sqrt{-3}}{2}$이다. 따라서 분해체는 $\mathbb{Q}(\sqrt{-3})$이고, 차수가 2이므로 갈루아군의 위수는 2이다.<br>
<b>답</b> (1) 3 (2) 6 (3) 4 (4) 2
</div></details>
<div class="trap"><b>함정</b> (3)은 "4차 + 근호 두 겹"이라 $\mathbb{Z}_2\times\mathbb{Z}_2$나 $D_4$로 착각하기 쉽다. 다른 근이 이미 $\mathbb{Q}(\alpha)$에 있는지 먼저 본다. (4)는 기약이 아니다.</div></div>
<div class="ex"><div class="q"><span class="k s">서술형</span>$f(x)=x^5-4x+2$의 $\mathbb{Q}$ 위 갈루아군이 $S_5$임을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
$p=2$에서 아이젠슈타인이므로 $f$는 기약이다. $f(-2)=-22$, $f(-1)=5$, $f(1)=-1$, $f(2)=26$이고 $f(0)=2$이므로 중간값 정리에 의해 구간 $(-2,-1),(0,1),(1,2)$에 실근이 하나씩 있다. $f'(x)=5x^4-4$의 실근은 2개뿐이므로 롤의 정리에 의해 $f$의 실근은 많아야 3개이다. 따라서 실근은 정확히 3개, 허근은 2개이다.<br>
갈루아군 $G$를 5개 근의 치환군 $S_5$의 부분군으로 보자. $f$가 기약이므로 $5\mid[\mathbb{Q}(\alpha):\mathbb{Q}]$이고 이는 $|G|$를 나누므로, 코시 정리에 의해 $G$는 위수 5인 원소, 즉 5-순환을 포함한다. 또 복소켤레는 분해체를 보존하며 실근 3개를 고정하고 두 허근을 바꾸므로 $G$는 호환을 포함한다. 소수 $p$에 대하여 $S_p$는 $p$-순환 하나와 호환 하나로 생성되므로 $G=S_5$이다.
</div></details>
<div class="half"><b>절반 확보</b> 기약성 + 실근이 정확히 3개임을 보이는 것까지.</div></div>

<h3>유형 G1~G10 — 시험에 나오는 모든 형태</h3>
<table>
<tr><th style="width:9%">유형</th><th style="width:30%">묻는 것</th><th>푸는 법 (해당 단계)</th></tr>
<tr><td>G1</td><td>확대 차수 $[L:K]$</td><td>생성원을 하나씩 붙이고 탑법칙. 이미 들어 있는 원소 확인 (단계 1)</td></tr>
<tr><td>G2</td><td>최소다항식 · 기약성</td><td>근호 제거 → 아이젠슈타인/유리근/치환 (단계 2)</td></tr>
<tr><td>G3</td><td>갈루아군의 위수와 구조</td><td>$|\mathrm{Gal}|=[L:K]$ → 생성원의 상 → 관계식 (단계 4, 8)</td></tr>
<tr><td>G4</td><td>중간체 개수 · 특정 차수 중간체 개수</td><td>부분군 개수 세기, 차수 $d$ ↔ 지수 $d$ (단계 5)</td></tr>
<tr><td>G5</td><td>고정체 구하기</td><td>목표 차수 계산 → 고정되는 원소 찾기 (단계 5)</td></tr>
<tr><td>G6</td><td>정규(갈루아) 판정</td><td>모든 켤레근 포함? / 대응 부분군이 정규? (단계 3, 5)</td></tr>
<tr><td>G7</td><td>유한체: 부분체·갈루아군·기약다항식 개수</td><td>약수 대응, 프로베니우스, 포함배제 (단계 6)</td></tr>
<tr><td>G8</td><td>원분체: 차수·부분체·2차 부분체</td><td>$(\mathbb{Z}/n)^\times$의 부분군 (단계 7)</td></tr>
<tr><td>G9</td><td>3차·5차 다항식의 갈루아군</td><td>판별식, $S_p$ 판정 (단계 8)</td></tr>
<tr><td>G10</td><td>서술형 증명</td><td>아래 표준 증명 6개</td></tr>
</table>

<h4>G4·G5 추가 예제</h4>
<div class="ex"><div class="q"><span class="k">기입형</span>$L=\mathbb{Q}(\sqrt2,\sqrt3)$에서 $\sigma\tau$($\sqrt2\mapsto-\sqrt2$, $\sqrt3\mapsto-\sqrt3$)로 생성된 부분군의 고정체를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">$H=\langle\sigma\tau\rangle$의 위수는 2이므로 기본정리에 의하여 고정체의 차수는 $[L^H:\mathbb{Q}]=[G:H]=4/2=2$이다. $$\begin{aligned}\sigma\tau(\sqrt6)&=\sigma\tau(\sqrt2)\cdot\sigma\tau(\sqrt3)\\&=(-\sqrt2)(-\sqrt3)=\sqrt6\end{aligned}$$
이므로 $\sqrt6\in L^H$이고, $[\mathbb{Q}(\sqrt6):\mathbb{Q}]=2$이므로 $L^H=\mathbb{Q}(\sqrt6)$이다.<br><b>답</b> $\mathbb{Q}(\sqrt6)$</div></details></div>
<div class="ex"><div class="q"><span class="k">기입형</span>$\mathbb{Q}(\zeta_{15})$에서 $\mathbb{Q}$와 자기 자신을 제외한 중간체의 개수와, $\mathbb{Q}$ 위 차수가 2인 중간체의 개수를 구하시오.</div>
<details><summary>풀이</summary><div class="sol">
갈루아군은 $G\cong(\mathbb{Z}/15\mathbb{Z})^\times$이고, 중국인의 나머지 정리에 의하여
$$\begin{aligned}(\mathbb{Z}/15\mathbb{Z})^\times&\cong(\mathbb{Z}/3\mathbb{Z})^\times\times(\mathbb{Z}/5\mathbb{Z})^\times\\&\cong\mathbb{Z}_2\times\mathbb{Z}_4\end{aligned}$$
이다(위수 8). 이 군의 부분군은 위수 1인 것 하나, 위수 2인 것 세 개($\langle(1,0)\rangle$, $\langle(0,2)\rangle$, $\langle(1,2)\rangle$), 위수 4인 것 세 개(순환군 $\langle(0,1)\rangle$, $\langle(1,1)\rangle$과 클라인 4원군 $\langle(1,0),(0,2)\rangle$), 위수 8인 것 하나로 모두 8개이다.<br>
기본정리에 의하여 중간체도 8개이고, $\mathbb{Q}$와 $\mathbb{Q}(\zeta_{15})$를 제외하면 6개이다. $\mathbb{Q}$ 위 차수가 2인 중간체는 지수가 2, 즉 위수가 4인 부분군에 대응하므로 3개이고, 그것은 $\mathbb{Q}(\zeta_3)=\mathbb{Q}(\sqrt{-3})$, $\mathbb{Q}(\zeta_5)$의 2차 부분체 $\mathbb{Q}(\sqrt5)$, 그리고 두 원소의 곱으로 생기는 $\mathbb{Q}(\sqrt{-15})$이다.<br><b>답</b> 6개, 3개
</div></details>
<div class="trap"><b>함정</b> $\mathbb{Z}_2\times\mathbb{Z}_4$의 위수 4인 부분군을 순환 2개만 세고 $\mathbb{Z}_2\times\mathbb{Z}_2$ 꼴 하나를 빠뜨리기 쉽다.</div></div>

<h4>G6 추가 예제</h4>
<div class="ex"><div class="q"><span class="k s">서술형</span>$\mathbb{Q}(\sqrt[4]2)/\mathbb{Q}(\sqrt2)$와 $\mathbb{Q}(\sqrt2)/\mathbb{Q}$는 모두 정규확대이지만 $\mathbb{Q}(\sqrt[4]2)/\mathbb{Q}$는 정규확대가 아님을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">
$\sqrt[4]2$는 $x^2-\sqrt2\in\mathbb{Q}(\sqrt2)[x]$의 근이고 $\sqrt[4]2\notin\mathbb{Q}(\sqrt2)$이므로 $[\mathbb{Q}(\sqrt[4]2):\mathbb{Q}(\sqrt2)]=2$이다. 차수 2인 확대는 다른 근 $-\sqrt[4]2$도 포함하므로 정규이다. 마찬가지로 $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$이므로 정규이다.<br>
그러나 $x^4-2$는 $\mathbb{Q}$ 위에서 기약이고 근 $\sqrt[4]2$를 $\mathbb{Q}(\sqrt[4]2)$에 가지지만, 다른 근 $i\sqrt[4]2$는 실수가 아니므로 $\mathbb{Q}(\sqrt[4]2)\subset\mathbb{R}$에 속하지 않는다. 따라서 $\mathbb{Q}(\sqrt[4]2)/\mathbb{Q}$는 정규확대가 아니다.
</div></details></div>

<h4>G10. 서술형 표준 증명 6개 (문장째 외우기)</h4>
<div class="ex"><div class="q"><span class="k s">증명1</span>$[L:K]=2$이면 $L/K$는 정규확대이다.</div>
<details><summary>풀이</summary><div class="sol">$\alpha\in L\setminus K$를 잡으면 $K\subsetneq K(\alpha)\subseteq L$이고 탑법칙에 의해 $[K(\alpha):K]=2$, 즉 $L=K(\alpha)$이다. $\alpha$의 최소다항식 $m(x)=x^2+bx+c$의 다른 근 $\beta$는 근과 계수의 관계에서 $\beta=-b-\alpha\in L$이다. 따라서 $L$은 $m(x)$의 분해체이므로 $L/K$는 정규확대이다.</div></details></div>
<div class="ex"><div class="q"><span class="k s">증명2</span>$L/K$가 갈루아 확대이고 $K\subseteq M\subseteq L$이면 $L/M$도 갈루아 확대이다.</div>
<details><summary>풀이</summary><div class="sol">$L$은 어떤 분리다항식 $f\in K[x]$의 $K$ 위 분해체이다. $K\subseteq M$이므로 $f\in M[x]$이고, $L$은 $f$의 모든 근을 포함하며 $L=K(\text{근들})\subseteq M(\text{근들})\subseteq L$이므로 $L=M(\text{근들})$, 즉 $L$은 $f$의 $M$ 위 분해체이다. $f$는 분리다항식이므로 $L/M$은 갈루아 확대이다.</div></details></div>
<div class="ex"><div class="q"><span class="k s">증명3</span>$\sigma\in\mathrm{Gal}(L/K)$와 $f\in K[x]$의 근 $\alpha\in L$에 대하여 $\sigma(\alpha)$도 $f$의 근이다.</div>
<details><summary>풀이</summary><div class="sol">$f(x)=\sum a_kx^k$ ($a_k\in K$)라 하면 $\sigma$는 환 준동형사상이고 $\sigma(a_k)=a_k$이므로
$$\begin{aligned}f(\sigma(\alpha))&=\textstyle\sum a_k\,\sigma(\alpha)^k\\&=\sigma\!\left(\textstyle\sum a_k\alpha^k\right)\\&=\sigma(f(\alpha))=\sigma(0)=0\end{aligned}$$
이다. 따라서 $\sigma(\alpha)$도 $f$의 근이다.</div></details></div>
<div class="ex"><div class="q"><span class="k s">증명4</span>$f\in K[x]$가 서로 다른 근 $n$개를 가질 때, $f$의 분해체 $L$에 대하여 $\mathrm{Gal}(L/K)$는 $S_n$의 부분군과 동형이다.</div>
<details><summary>풀이</summary><div class="sol">근의 집합을 $R=\{\alpha_1,\dots,\alpha_n\}$이라 하자. 증명3에 의해 각 $\sigma\in\mathrm{Gal}(L/K)$는 $R$을 $R$로 보내고, $\sigma$는 단사이므로 $\sigma|_R$은 $R$의 치환이다. 사상 $\Psi:\sigma\mapsto\sigma|_R$은 군 준동형사상이다. $\sigma|_R=\mathrm{id}$이면 $\sigma$는 $K$와 모든 근을 고정하고 $L=K(\alpha_1,\dots,\alpha_n)$이므로 $\sigma=\mathrm{id}$이다. 따라서 $\Psi$는 단사이고 $\mathrm{Gal}(L/K)\cong\Psi(\mathrm{Gal}(L/K))\le S_n$이다.</div></details></div>
<div class="ex"><div class="q"><span class="k s">증명5</span>$p$가 소수이고 $f\in\mathbb{Q}[x]$가 차수 $p$인 기약다항식이면 $f$의 갈루아군은 위수 $p$인 원소를 갖는다.</div>
<details><summary>풀이</summary><div class="sol">$f$의 근 $\alpha$에 대하여 $f$가 기약이므로 $[\mathbb{Q}(\alpha):\mathbb{Q}]=p$이다. 분해체 $L$에 대하여 탑법칙으로 $p\mid[L:\mathbb{Q}]=|\mathrm{Gal}(L/\mathbb{Q})|$이므로 코시 정리에 의해 위수가 $p$인 원소가 존재한다. 증명4에 의해 이는 $S_p$ 안의 위수 $p$인 원소, 즉 $p$-순환이다.</div></details></div>
<div class="ex"><div class="q"><span class="k s">증명6</span>$\mathbb{Q}(\sqrt2+\sqrt3)=\mathbb{Q}(\sqrt2,\sqrt3)$ (원시원소)</div>
<details><summary>풀이</summary><div class="sol">$\gamma=\sqrt2+\sqrt3$이라 하면 $\gamma\in\mathbb{Q}(\sqrt2,\sqrt3)$이므로 $\mathbb{Q}(\gamma)\subseteq\mathbb{Q}(\sqrt2,\sqrt3)$이다. $\gamma(\sqrt3-\sqrt2)=1$이므로 $\sqrt3-\sqrt2=\gamma^{-1}\in\mathbb{Q}(\gamma)$이고, $\sqrt3=\frac12(\gamma+\gamma^{-1})$, $\sqrt2=\frac12(\gamma-\gamma^{-1})\in\mathbb{Q}(\gamma)$이다. 따라서 $\mathbb{Q}(\sqrt2,\sqrt3)\subseteq\mathbb{Q}(\gamma)$이고 두 체는 같다.<br><span class="mut">다른 방법: 갈루아군의 네 원소가 $\gamma$를 $\pm\sqrt2\pm\sqrt3$ (서로 다른 네 값)으로 보내므로 $\gamma$를 고정하는 원소는 항등원뿐이고, 기본정리에 의해 $\mathbb{Q}(\gamma)=L^{\{e\}}=L$.</span></div></details></div>


<h2 id="tn-galois-C">Part C. 심화: 작도 가능성 · 근호로 풀림</h2>
<div class="thm"><b>작도 가능성</b> 자와 컴퍼스로 작도 가능한 실수 $\alpha$는 $[\mathbb{Q}(\alpha):\mathbb{Q}]$가 2의 거듭제곱이다. (역은 일반적으로 성립하지 않지만, 판정용으로는 "차수가 2의 거듭제곱이 아니면 작도 불가능"을 쓴다.) 정 $n$각형이 작도 가능 $\iff\varphi(n)$이 2의 거듭제곱.</div>
<div class="ex"><div class="q"><span class="k s">서술형</span>$60^\circ$는 자와 컴퍼스로 3등분할 수 없음을 보이시오.</div>
<details><summary>풀이</summary><div class="sol">$20^\circ$를 작도할 수 있다면 $\cos20^\circ$도 작도 가능하다. $\cos3\theta=4\cos^3\theta-3\cos\theta$에 $\theta=20^\circ$를 넣으면 $\frac12=4c^3-3c$ ($c=\cos20^\circ$)이고, $y=2c$로 놓으면 $y^3-3y-1=0$이다. 유리근 후보 $\pm1$에서 $1-3-1=-3$, $-1+3-1=1$이므로 근이 없어 이 3차식은 기약이다. 따라서 $[\mathbb{Q}(c):\mathbb{Q}]=3$은 2의 거듭제곱이 아니므로 $\cos20^\circ$는 작도 불가능하고, $60^\circ$는 3등분할 수 없다.</div></details></div>
<div class="thm"><b>근호로 풀림(가해성)</b> $f\in\mathbb{Q}[x]$가 근호로 풀린다 $\iff$ 갈루아군이 가해군이다. $S_n$($n\ge5$)은 $A_n$이 단순 비가환군이므로 가해군이 아니다. 따라서 $x^5-4x+2$는 근호로 풀리지 않는다(단계 8 예제).</div>


<h2 id="tn-galois-D">유형 체크리스트 (해설 없이 풀 수 있으면 ✔)</h2>
<table>
<tr><th>유형</th><th>대표 예제</th><th style="width:10%">1회</th><th style="width:10%">2회</th><th style="width:10%">3회</th></tr>
<tr><td>S1 $n_p$ 후보</td><td>위수 40</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S2 위수 $pq$ 순환</td><td>위수 33, 21</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S3 원소 세기</td><td>위수 56, 30, 12</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S4 작용 논법</td><td>위수 36, 48</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S5 구체적인 군의 $n_p$</td><td>$S_4$, $A_5$ 표</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S6 위수별 원소 개수</td><td>위수 15</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S7 직적·아벨 결정</td><td>위수 45</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S8 $p$-군의 중심</td><td>유류방정식</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S9 정규화군 위수</td><td>$S_4$의 $N(P_3)$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>S10 행렬군</td><td>$\mathrm{GL}_2(\mathbb{F}_3)$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G1 차수</td><td>단계 1</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G2 최소다항식</td><td>$\sqrt2+\sqrt3$, $\sqrt[3]2+\sqrt[3]4$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G3 갈루아군 구조</td><td>대표 예제 ①②③</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G4 중간체 개수</td><td>$x^4-2$, $\mathbb{Q}(\zeta_{15})$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G5 고정체</td><td>그림 1·2</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G6 정규 판정</td><td>$\mathbb{Q}(\sqrt[4]2)$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G7 유한체</td><td>$\mathbb{F}_{3^6}$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G8 원분체</td><td>$\mathbb{Q}(\zeta_5)$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G9 판별식·$S_p$</td><td>$x^3-3x+1$, $x^5-4x+2$</td><td>□</td><td>□</td><td>□</td></tr>
<tr><td>G10 표준 증명</td><td>증명 1~6</td><td>□</td><td>□</td><td>□</td></tr>
</table>
<p class="mut" style="font-size:12.5px">이 노트를 확인한 뒤 기출풀이 앱의 이론서·예상 탭으로 옮기고, 실제 기출 문항(현대대수 갈루아·실로우)마다 해당 유형 번호를 연결할 예정.</p>`},
];
})();
