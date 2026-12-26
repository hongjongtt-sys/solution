// 새 해설(v2) — 복소해석학
window.V2 = window.V2 || {};
(function(){
const R = String.raw;
const C = {
  liouville:{name:'리우빌 정리',
    easy:R`복소평면 전체에서 해석적인(정함수) 함수가 유계이면 상수예요. "정함수 + 크기 제한"이 보이면 리우빌을 의심하세요. 보통은 $\frac1{g}$, $\frac{g}{h}$처럼 **비율이나 역수**를 만들어 유계로 만들어요.`,
    formal:R`$f$ 정함수, $|f(z)|\le M$ ($\forall z$) ⇒ $f$ 상수. 확장: $|f(z)|\le A+B|z|^n$ ⇒ $f$는 $n$차 이하 다항식.`,
    ex:R`$|f+z^2|\ge3$ → $\frac1{f+z^2}$이 정함수이고 $\le\frac13$ → 상수 → $f=c-z^2$.`},
  cauchyest:{name:'코시 부등식 (계수 추정)',
    easy:R`정함수의 테일러 계수는 원 위 최댓값으로 눌러요: $|c_n|\le\frac{M(r)}{r^n}$. 최댓값이 $r^n$보다 느리게 크면 $n$차 이상 계수는 0이에요.`,
    formal:R`$M(r)=\max_{|z|=r}|f|$ ⇒ $|c_n|=\left|\frac{f^{(n)}(0)}{n!}\right|\le\frac{M(r)}{r^n}$.`,
    ex:R`$\frac{M(r)}{r^4}\to0$ ⇒ $c_n=0$ ($n\ge4$), $f$는 3차 이하 다항식.`},
  maxmod:{name:'최대 절댓값 원리',
    easy:R`해석함수의 크기 $|f|$는 영역 안쪽에서 최대가 될 수 없어요(상수가 아니면). 최댓값은 항상 경계에서. 그래서 "안쪽 점에서 상한과 같은 값"이 나오면 상수예요.`,
    formal:R`영역 $D$에서 해석, $|f(z_0)|=\max_D|f|$ ($z_0$ 내부) ⇒ $f$ 상수. 유계영역이면 $\max_{\bar D}|f|=\max_{\partial D}|f|$.`,
    ex:R`단위원 안에서 $|f|\le1$, $f(\frac12)=1$ → $f\equiv1$.`},
  removable:{name:'제거가능 특이점 (리만 정리)',
    easy:R`고립특이점 근처에서 함수가 유계이면(또는 $zf(z)\to0$이면) 그 점은 구멍일 뿐이라 값을 채워 넣으면 해석적이 돼요.`,
    formal:R`$0<|z-a|<r$에서 해석 + ($f$ 유계 또는 $\lim(z-a)f(z)=0$) ⇒ $a$는 제거가능 특이점.`,
    ex:R`$|f|\le1+\ln\frac{1+|z|}{2|z|}$: $|z||f|\le|z|+|z|\ln\frac1{|z|}+\dots\to0$.`},
  cr:{name:R`코시–리만 방정식과 $|f'|^2$`,
    easy:R`$f=u+iv$가 해석적이면 $u_x=v_y$, $u_y=-v_x$. 이때 $f'=u_x+iv_x$이고 $u_xv_y-u_yv_x=u_x^2+v_x^2=|f'|^2$ (야코비안).`,
    formal:R`$f'(z)=u_x+iv_x=v_y-iu_y$, $\det\begin{pmatrix}u_x&u_y\\v_x&v_y\end{pmatrix}=|f'(z)|^2$.`,
    ex:R`"$u_xv_y-u_yv_x>\cdots$" 조건은 사실 "$|f'|^2>\cdots$".`},
  conjrefl:{name:R`$\overline{f(\bar z)}$도 정함수 (반사)`,
    easy:R`$f=\sum a_nz^n$이면 $\overline{f(\bar z)}=\sum\overline{a_n}z^n$ — 계수만 켤레로 바꾼 거듭제곱급수라 역시 정함수예요.`,
    formal:R`$g(z)=\overline{f(\bar z)}$, $g'(z)=\overline{f'(\bar z)}$. 계수가 실수 ⟺ $g=f$.`,
    ex:R`실계수 다항식이면 $f(4i)=0$ ⇒ $f(-4i)=0$.`},
  argp:{name:'편각 원리 (영점 세기)',
    easy:R`$\frac1{2\pi i}\oint\frac{f'}{f}dz$ = 곡선 안의 (영점 개수) − (극 개수), 중복도 포함. 정함수면 극이 없으니 영점만 세요.`,
    formal:R`$\oint_C\frac{f'}{f}dz=2\pi i(Z-P)$.`,
    ex:R`다항식의 영점 중 원 $|z-(1-3i)|<2$ 안에 있는 것만 셈.`},
  harmonic:{name:'조화함수와 라플라스 방정식',
    easy:R`$u_{xx}+u_{yy}=0$을 만족하면 조화함수예요. 해석함수 $f=u+iv$의 실부·허부는 반드시 조화함수라서, "정함수가 되려면?"이라는 질문은 먼저 "$u$가 조화인가?"로 바꿀 수 있어요.`,
    formal:R`$f=u+iv$가 해석적 ⇒ $u_x=v_y$, $u_y=-v_x$ ⇒ $\Delta u=u_{xx}+u_{yy}=0$, $\Delta v=0$. (단순연결 영역에서는 역으로 조화함수 $u$는 어떤 해석함수의 실부.)`,
    ex:R`$u=x^2-y^2$: $2-2=0$ ✓ → $u=\mathrm{Re}(z^2)$.`},
  harmconj:{name:'조화켤레 구하기 → $f(z)$ 닫힌 꼴',
    easy:R`$u$를 알면 $v_y=u_x$를 $y$로 적분하고, $v_x=-u_y$로 남은 $g(x)$를 정해요. 그다음 $y=0$을 넣어 $f(x)$를 보고 $x\to z$로 바꾸면 닫힌 꼴이 바로 보여요.`,
    formal:R`$v=\int u_x\,dy+g(x)$, $g'(x)=-u_y-\partial_x\!\int u_x\,dy$. 지름길: $f(x)=u(x,0)+iv(x,0)$ ⇒ $f(z)$ (항등정리).`,
    ex:R`$u=e^{-3y}\cos3x+4x^2-4y^2$ → $f(x)=e^{3ix}+4x^2$ → $f(z)=e^{3iz}+4z^2$.`},
  meanval:{name:'평균값 성질 (원 위 평균 = 중심값)',
    easy:R`조화함수(또는 해석함수)는 원 위에서 평균을 내면 정확히 중심에서의 값이에요. 그래서 원둘레 적분은 "중심값 × $2\pi$"로 끝나요.`,
    formal:R`$u$가 닫힌 원판 $|z-z_0|\le r$을 포함하는 곳에서 조화 ⇒ $\int_0^{2\pi}u(z_0+re^{i\theta})\,d\theta=2\pi\,u(z_0)$.`,
    ex:R`$\int_0^{2\pi}u(1+2\cos\theta,2\sin\theta)d\theta$: 중심 $(1,0)$, 반지름 2 → $2\pi u(1,0)$.`},
  quadmin:{name:'이변수 이차함수의 최솟값 (임계점·헤시안 / 완전제곱)',
    easy:R`이차항이 양의 정부호($u_{xx}>0$, 헤시안 행렬식 $>0$)이면 그릇 모양이라 임계점이 곧 전역 최솟점이에요. 완전제곱식으로 바꿔도 같아요.`,
    formal:R`$u=\mathbf x^TA\mathbf x+\mathbf b^T\mathbf x+c$, $A$ 양의 정부호 ⇒ $\nabla u=0$의 유일한 해에서 전역 최소.`,
    ex:R`$x^2-2xy+2y^2=(x-y)^2+y^2$ → 양의 정부호.`},
  resthm:{name:'유수 정리와 극점의 유수 공식',
    easy:R`닫힌 곡선 적분은 "안에 있는 특이점들의 유수 합 × $2\pi i$"예요. 그래서 할 일은 ① 특이점 찾기 ② 곡선 안/밖 판정 ③ 유수 계산, 이 세 가지뿐이에요.`,
    formal:R`$\oint_Cf\,dz=2\pi i\sum_{z_k\text{ 내부}}\mathrm{Res}_{z_k}f$. 단순극 $f=\frac gh$ ($h(z_0)=0\ne h'(z_0)$): $\mathrm{Res}=\frac{g(z_0)}{h'(z_0)}$. $m$차 극: $\mathrm{Res}=\frac1{(m-1)!}\lim\frac{d^{m-1}}{dz^{m-1}}\left[(z-z_0)^mf\right]$.`,
    ex:R`$\frac{4e^{-iz}}{(z+6i)(z-2i)}$의 $2i$에서 유수 $=\frac{4e^{2}}{8i}$.`},
  ressum:{name:'유수의 총합 (무한대 유수)',
    easy:R`분모 차수가 분자보다 2 이상 크면 모든 유수의 합이 0이에요. 그래서 특이점을 전부 둘러싸는 큰 원 위의 적분은 0이에요.`,
    formal:R`$f=\frac PQ$, $\deg Q\ge\deg P+2$ ⇒ $\sum_{\text{모든 극}}\mathrm{Res}f=0$ ($|z|=R\to\infty$에서 $|\oint f|\le2\pi R\cdot\frac{M}{R^2}\to0$).`,
    ex:R`$\frac1{(z-1)^3(z-1+2i)}$: 유수 $\frac i8$, $-\frac i8$, 합 0.`},
  jordan:{name:'조던 보조정리 (큰 반원 적분 → 0)',
    easy:R`$e^{ibz}$ ($b>0$)는 위쪽 반평면에서 $|e^{ibz}|=e^{-b\,\mathrm{Im}z}\le1$로 줄어들어요. $\sin t\ge\frac{2t}\pi$를 쓰면 $\int_0^\pi e^{-bR\sin t}dt<\frac\pi{bR}$이라 분모가 $R$의 1차만 커도 반원 적분이 0으로 가요.`,
    formal:R`$\int_0^\pi e^{-bR\sin t}\,dt<\frac{\pi}{bR}$. $|g(z)|\le M_R\to0$이면 $\int_{C_R}g(z)e^{ibz}dz\to0$.`,
    ex:R`$\left|\int_{C_R}\frac{ze^{ibz}}{z^2+a^2}dz\right|\le\frac{R}{R^2-a^2}\cdot R\cdot\frac\pi{bR}\to0$.`},
  zbarint:{name:R`$\oint_C\bar z\,dz=2i\times(\text{넓이})$`,
    easy:R`$\bar z$는 해석적이 아니라 코시 정리를 못 써요. 대신 그린 정리로 넓이가 나와요. 원 $|z-z_0|=r$이면 직접 $\bar z=\bar z_0+\frac{r^2}{z-z_0}$로 바꿔도 돼요.`,
    formal:R`$\bar z\,dz=(x\,dx+y\,dy)+i(x\,dy-y\,dx)$ ⇒ $\oint_C\bar z\,dz=i\oint(x\,dy-y\,dx)=2i\,|D|$ (반시계).`,
    ex:R`$|z-i|=2$: $2i\cdot4\pi=8\pi i$.`},
  laurentres:{name:R`로랑 급수로 유수 ($z^{-1}$의 계수)`,
    easy:R`진성 특이점처럼 극점 공식이 안 통할 때는 로랑 급수를 펼쳐 $\frac1z$ 앞의 계수를 읽어요.`,
    formal:R`$f=\sum_{n\in\mathbb Z}c_n(z-z_0)^n$ ⇒ $\mathrm{Res}_{z_0}f=c_{-1}$.`,
    ex:R`$e^{1/z}=1+\frac1z+\frac1{2!z^2}+\cdots$ → 유수 1.`},
  cauchy:{name:'코시 적분 정리 (해석함수의 닫힌 곡선 적분 = 0)',
    easy:R`곡선 위와 안쪽에서 해석적인 함수는 닫힌 곡선을 한 바퀴 돌면 적분이 0이에요. 그래서 피적분함수를 "해석적인 부분 + $\bar z$ 같은 나머지"로 나누면 해석적인 부분은 바로 지워져요.`,
    formal:R`$f$가 단순연결 영역 $D$에서 해석적, $C\subset D$ 닫힌 곡선 ⇒ $\oint_Cf\,dz=0$.`,
    ex:R`$\oint_Cz^2dz=0$.`},
  analpt:{name:'"한 점에서 해석적"의 의미',
    easy:R`"$z_0$에서 해석적"은 그 점 하나가 아니라 $z_0$ 주위의 작은 원판 전체에서 미분가능하다는 뜻이에요. 그래서 조화 조건이나 코시–리만이 그 근방 전체에서 성립해야 해요.`,
    formal:R`$f$가 $z_0$에서 해석적 ⇔ $\exists r>0$, $f$가 $|z-z_0|<r$에서 복소미분가능. 그 근방에서 $u,v$는 조화이고 $f'=u_x+iv_x=u_x-iu_y$.`,
    ex:R`$x^{n-2}y+xy^{n-2}\equiv0$이 $z=1$ 근방에서 성립해야 함.`},
  argprin:{name:R`편각원리 $\oint\frac{f'}{f}=2\pi i(Z-P)$`,
    easy:R`$\frac{f'}{f}$는 $f$의 $m$차 영점에서 유수 $m$, $k$차 극점에서 유수 $-k$를 가져요. 그래서 닫힌 곡선 적분은 "안에 있는 영점 수 − 극점 수"(중복 포함)에 $2\pi i$를 곱한 값이에요. 영점·극점이 없는 인수($e^z$ 등)는 무시해요.`,
    formal:R`$f$가 $C$ 위에 영점·극점이 없고 내부에서 유리형 ⇒ $\oint_C\frac{f'}{f}dz=2\pi i(Z-P)$. 일반화: $\oint g\frac{f'}{f}dz=2\pi i\left(\sum_{\text{영점}}m_kg(z_k)-\sum_{\text{극점}}p_kg(w_k)\right)$ ($g$ 해석).`,
    ex:R`$f=(z-a)^5/z^6$, 둘 다 내부 → $2\pi i(5-6)=-2\pi i$.`},
  rouche:{name:'루셰 정리 (근의 개수 세기)',
    easy:R`곡선 위에서 큰 쪽 $|f|$이 작은 쪽 $|g|$보다 항상 크면, $f+g$의 근 개수는 큰 쪽 $f$의 근 개수와 같아요. 보통 $|z|=r$ 위에서 최고차항이나 가장 큰 항을 $f$로 잡아요.`,
    formal:R`$C$와 내부에서 $f,g$ 해석, $C$ 위에서 $|g|<|f|$ ⇒ $f$와 $f+g$의 $C$ 내부 영점 개수(중복 포함)가 같다.`,
    ex:R`$z^3-z-4$, $|z|=2$: $|{-z-4}|\le|z|+4=6<8=|z^3|$ → $z^3$과 근의 개수가 같으므로 근 3개 모두 $|z|<2$.`},
  seriesmul:{name:'멱급수의 곱·나눗셈으로 계수 구하기',
    easy:R`알려진 급수($e^z$, $\frac1{1-z}$ 등)끼리 곱하거나 나눠서 필요한 차수까지만 계수를 구해요. $\frac{g(z)}{z^k}$의 유수는 $g$의 $z^{k-1}$ 계수예요.`,
    formal:R`$\left(\sum b_nz^n\right)\left(\sum c_nz^n\right)=\sum\left(\sum_{k=0}^nb_kc_{n-k}\right)z^n$. $g$가 $0$에서 해석적이면 $\mathrm{Res}_0\frac{g(z)}{z^k}=\frac{g^{(k-1)}(0)}{(k-1)!}=[z^{k-1}]g$.`,
    ex:R`$\frac{e^z-1}{1-z}$의 $z^3$ 계수 $1+\frac12+\frac16=\frac53$.`},
  parity:{name:'우함수·기함수와 테일러 계수',
    easy:R`$f(-z)=f(z)$이면 테일러 급수에 짝수 차수만 남아요. 계수를 비교하면 홀수 차수 계수가 $a_n=-a_n$이 되어 0이에요.`,
    formal:R`$f(-z)=f(z)$ ⇒ $\sum a_n(-1)^nz^n=\sum a_nz^n$ ⇒ (유일성) $a_n((-1)^n-1)=0$ ⇒ $a_{2n+1}=0$.`,
    ex:R`$\frac{e^z}{e^{2z}+1}=\frac1{e^z+e^{-z}}$는 우함수.`},
  essential:{name:'진성 특이점과 $f(1/z)$의 로랑 급수',
    easy:R`$e^{1/z}$처럼 음의 차수 항이 끝없이 나오면 진성 특이점이에요. 극점 공식은 못 쓰고, 급수를 직접 펼쳐 $z^{-1}$ 계수를 읽어요. 두 급수를 곱할 땐 "지수 합이 $-1$"인 짝을 모두 모아요.`,
    formal:R`$e^{w/z}=\sum_{n\ge0}\frac{w^n}{n!z^n}$ ($z\ne0$). $\mathrm{Res}_0e^{-1/z}=-1$. $\mathrm{Res}_0\left[e^{1/z}(z^{-1}+z^2)\right]=1+\frac1{3!}$.`,
    ex:R`$\oint_{|z|=1}e^{-1/z}dz=-2\pi i$.`},
  mobius:{name:'일차분수변환: 세 점 결정과 원·직선 보존',
    easy:R`$T(z)=\frac{az+b}{cz+d}$ ($ad-bc\ne0$)는 세 점의 상만 알면 하나로 정해져요. 원이나 직선은 원이나 직선으로 가는데, 극($T=\infty$가 되는 점)을 지나는 원은 직선이 돼요.`,
    formal:R`$T(\infty)=\frac ac$, $T\left(-\frac dc\right)=\infty$. 원/직선 $\to$ 원/직선. 복비 $(z,z_1,z_2,z_3)=\frac{(z-z_1)(z_2-z_3)}{(z-z_3)(z_2-z_1)}$는 $T$에 대해 불변 ($z_3=\infty$이면 $\frac{z-z_1}{z_2-z_1}$).`,
    ex:R`$T=\frac{z+1}{z-1}$: 극 $z=1$이 단위원 위 → 단위원의 상은 직선(허수축).`},
  morera:{name:'해석성의 동치 조건 (원판에서)',
    easy:R`열린 원판에서 연속함수 $f$에 대해 "해석적", "멱급수로 전개됨", "닫힌 곡선 적분이 모두 0"(모레라·코시), "원시함수가 있음"은 모두 같은 말이에요.`,
    formal:R`$D$ 원판, $f$ 연속. $f$ 해석 ⇔ $f=\sum a_nz^n$ ($D$에서) ⇔ $\oint_Cf=0$ ($\forall C\subset D$; 코시–구르사 / 모레라) ⇔ $\exists F$ 해석, $F'=f$.`,
    ex:R`$F'=f$이고 $F$ 해석 ⇒ 해석함수의 도함수도 해석 ⇒ $f$ 해석.`},
  singtype:{name:'고립특이점의 분류와 카소라티–바이어슈트라스',
    easy:R`$z\to0$에서 $f$가 유한값으로 가면 제거가능, $\infty$로 가면 극점, 둘 다 아니면 진성 특이점이에요. 진성 특이점 근처에서는 $f$의 값이 복소평면 어디든 마음대로 가까이 가요.`,
    formal:R`제거가능 ⇔ $\lim f$ 존재(유한); 극 ⇔ $\lim|f|=\infty$; 진성 ⇔ 그 외. 카소라티–바이어슈트라스: 진성이면 $f(\{0<|z|<r\})$는 $\mathbb C$에서 조밀 ⇒ 모든 $w$에 대해 $z_n\to0$, $f(z_n)\to w$.`,
    ex:R`$z\sin\frac1z$ 진성, $\frac{\sin z}{e^z-1}\to1$ 제거가능, $\frac1{\sin z}$ 단순극.`}
};

window.V2C = window.V2C || {}; window.V2C['복소해석학'] = C;
window.V2['복소해석학'] = {

// ═══════════════════════════════════════
'2027b11': {
  isNew:true, year:2027, type:'전공B', cat:'entire', pts:4,
  kind:'서술형',
  title:R`$f=1+\sum c_nz^n$, $\frac{M(r)}{r^4}\to0$: $c_4$, 실계수 $f(4i)=0$일 때 $\oint_C\frac{f'}fdz$`,
  problem:R`정함수(전해석함수, entire function) $f(z)=1+\sum_{n=1}^\infty c_nz^n$이
$$\lim_{r\to\infty}\frac1{r^4}\max\{|f(z)|:|z|=r\}=0$$을 만족시킨다. $c_4$의 값을 풀이 과정과 함께 쓰시오. 또한 모든 $n$에 대하여 $c_n$은 실수이고 $f(4i)=0$일 때, $\displaystyle\int_C\frac{f'(z)}{f(z)}dz$의 값을 풀이 과정과 함께 쓰시오. (단, $C$는 복소평면에서 중심이 $1-3i$이고 반지름의 길이가 2인 원을 시계반대방향으로 한 바퀴 도는 곡선이다.) [4점]`,
  idea: R`코시 부등식 $|c_n|\le\frac{M(r)}{r^n}$ → $n\ge4$이면 0 → $c_4=0$, $f$는 3차 이하 다항식. 실계수라 $-4i$도 근. 셋째 근(있다면)은 실수인데, 원 $|z-(1-3i)|<2$에는 실수가 없어요(중심의 허수부 $-3$). 원 안의 근은 $-4i$ 하나 → $2\pi i$.`,
  flow:[
    {k:'thm',  t:'코시 부등식: |cₙ| ≤ M(r)/rⁿ', d:'n ≥ 4 → 0'},
    {k:'calc', t:'c₄ = 0, f = 1 + c₁z + c₂z² + c₃z³', d:''},
    {k:'thm',  t:'실계수 → f(−4i) = 0', d:'켤레근'},
    {k:'calc', t:'|−4i − (1 − 3i)| = √2 < 2 (안), |4i − (1 − 3i)| = √50 (밖)', d:'실근은 허수부 거리 3 > 2 (밖)'},
    {k:'thm',  t:'편각 원리: (1/2πi)∮f′/f = 원 안 영점 수', d:''},
    {k:'goal', t:'c₄ = 0, 적분 = 2πi', d:''}
  ],
  concepts:[C.cauchyest, C.liouville, C.conjrefl, C.argp],
  methods:[
    {name:'코시 부등식 + 편각 원리', steps:[
      {t:R`$c_4$`, b:R`$M(r)=\max\{|f(z)|:|z|=r\}$이라 하면 코시 부등식에 의하여
$$|c_n|\le\frac{M(r)}{r^n}=\frac{M(r)}{r^4}\cdot\frac1{r^{n-4}}$$이다. $n\ge4$이면 $r\to\infty$일 때 우변이 0으로 수렴하므로 $c_n=0$이다. 특히 $c_4=0$이다.`,
       why:R`"최댓값이 $r^4$보다 느리게 자란다"는 건 4차 이상 항이 없다는 뜻이에요. 정함수가 다항식으로 줄어드는 순간이라 리우빌 정리의 확장판이에요.`},
      {t:'근', b:R`따라서 $f$는 차수가 3 이하인 실계수 다항식이고 $f(0)=1\neq0$이다. 실계수이므로 $f(4i)=0$이면 $f(-4i)=0$이고 $(z^2+16)\mid f$이다. 차수가 3 이하이므로 나머지 근은 많아야 하나이고, 그 근은 실수이다.`},
      {t:'원 안의 근', b:R`$C$는 중심이 $1-3i$, 반지름이 2인 원이다. $|-4i-(1-3i)|=|-1-i|=\sqrt2<2$이므로 $-4i$는 $C$의 내부에 있고, $|4i-(1-3i)|=|-1+7i|>2$이므로 $4i$는 외부에 있다. 실수 $x$에 대해서는 $|x-(1-3i)|\ge3>2$이므로 실근은 외부에 있다.`},
      {t:'적분', b:R`$f$는 정함수이므로 극을 갖지 않는다. 편각원리에 의하여 $\int_C\frac{f'}fdz=2\pi i(Z-P)=2\pi i\times1=2\pi i$이다.`}
    ]}
  ],
  answer:R`$c_4=0$, $\displaystyle\int_C\frac{f'}fdz=2\pi i$`,
  half:[R`**코시 부등식으로 $c_n=0$ ($n\ge4$)**.`, R`**실계수 → $\pm4i$ 근, 원 안에는 $-4i$만 → $2\pi i$**.`],
  traps:[R`셋째 실근의 위치를 따지지 않으면 감점 — "실수는 원에 안 들어간다"를 꼭 쓰기.`, R`$4i$와 $-4i$ 중 어느 쪽이 원 안인지 거리 계산으로 확인.`]
},

// ═══════════════════════════════════════
'2024b11': {
  kind:'서술형',
  title:R`정함수 $f$: $\overline{f(\bar z)}$ 정함수, $|f'|^2>|f(\bar z)|^2$, $f'(i)=\pi$, $f(-i)=1$ → $\frac{f'(1-i)}{f(1+i)}$`,
  problem:R`실숫값을 갖는 두 함수 $u(x,y)$, $v(x,y)$와 복소수 $z=x+iy$ ($x,y$는 실수)에 대하여 복소함수 $f(z)=u(x,y)+iv(x,y)$는 정함수(전해석함수, entire function)이다. $\overline{f(\bar z)}$가 정함수임을 보이시오. 또한, $f'(i)=\pi$, $f(-i)=1$이고 모든 실수 $x,y$에 대하여
$$\frac{\partial u}{\partial x}\frac{\partial v}{\partial y}-\frac{\partial u}{\partial y}\frac{\partial v}{\partial x}>(u(x,-y))^2+(v(x,-y))^2$$일 때, $\dfrac{f'(1-i)}{f(1+i)}$의 값을 풀이 과정과 함께 쓰시오. (단, $\bar z$는 $z$의 켤레복소수이다.) [4점]`,
  idea: R`$g(z)=\overline{f(\bar z)}$는 계수가 켤레인 거듭제곱급수 → 정함수. 부등식의 좌변 $=|f'(z)|^2$, 우변 $=|f(\bar z)|^2=|g(z)|^2$ → $|g|<|f'|$. $f'$은 0이 안 되고 $\frac g{f'}$은 유계 정함수 → 상수 $c$. $g(i)=\overline{f(-i)}=1=cf'(i)=c\pi$ → $c=\frac1\pi$. 미분해서 $f=\frac1{\pi^2}f''$ → $f=Ae^{\pi z}+Be^{-\pi z}$, 조건으로 $f=-e^{\pi z}$. 비 $=\pi$.`,
  flow:[
    {k:'thm',  t:'f = Σaₙzⁿ → g = Σāₙzⁿ 정함수', d:''},
    {k:'calc', t:'좌변 = uₓ² + vₓ² = |f′(z)|², 우변 = |f(z̄)|² = |g(z)|²', d:'코시–리만'},
    {k:'thm',  t:'|g/f′| < 1, 정함수 → 상수 c (리우빌)', d:'f′ ≠ 0'},
    {k:'calc', t:'g(i) = conj f(−i) = 1 = cπ → c = 1/π', d:''},
    {k:'calc', t:'g′ = c f″, conj f′(z̄) = g′ → f = |c|² f″ → f″ = π² f', d:''},
    {k:'calc', t:'f = Ae^(πz) + Be^(−πz), 조건 → A = −1, B = 0', d:''},
    {k:'goal', t:'f′(1−i)/f(1+i) = π e^(−2πi) = π', d:''}
  ],
  concepts:[C.conjrefl, C.cr, C.liouville],
  methods:[
    {name:'리우빌 + 미분방정식', steps:[
      {t:R`$g$ 정함수`, b:R`$f(z)=\sum a_nz^n$이 모든 $z$에서 수렴하므로 $g(z)=\overline{f(\bar z)}=\sum\overline{a_n}z^n$도 모든 $z$에서 수렴하는 거듭제곱급수이다. 따라서 $g$는 정함수이다. (또는 $g=U+iV$, $U(x,y)=u(x,-y)$, $V(x,y)=-v(x,-y)$가 코시–리만 방정식을 만족함을 확인해도 된다.)`},
      {t:'부등식 해석', b:R`코시–리만 방정식 $u_x=v_y$, $u_y=-v_x$에 의하여 주어진 부등식의 좌변은 $u_x^2+v_x^2=|f'(z)|^2$이고, 우변은 $|f(\bar z)|^2=|g(z)|^2$이다. 즉 모든 $z$에서 $|g(z)|<|f'(z)|$이다.`},
      {t:'상수', b:R`$|f'(z)|>|g(z)|\ge0$이므로 $f'$은 영점을 갖지 않고, $h=\frac g{f'}$은 정함수이며 $|h|<1$이다. 리우빌 정리에 의하여 $h$는 상수 $c$이다. $g(i)=\overline{f(\bar i)}=\overline{f(-i)}=1$, $f'(i)=\pi$이므로 $c=\frac1\pi$이다.`,
       why:R`"한 정함수가 다른 정함수보다 항상 작다"는 조건은 비율을 만들어 리우빌을 쓰라는 신호예요.`},
      {t:'미분방정식', b:R`$g=cf'$의 양변을 미분하면 $g'(z)=\overline{f'(\bar z)}=cf''(z)$이다. 또
$$f(z)=\overline{g(\bar z)}=\bar c\,\overline{f'(\bar z)}=\bar c\cdot cf''(z)=\frac1{\pi^2}f''(z)$$이므로 $f''=\pi^2f$이고, 따라서 $f=Ae^{\pi z}+Be^{-\pi z}$이다.`},
      {t:'상수 결정', b:R`$f'(i)=\pi(Ae^{i\pi}-Be^{-i\pi})=\pi(-A+B)=\pi$이므로 $B-A=1$이고, $f(-i)=Ae^{-i\pi}+Be^{i\pi}=-(A+B)=1$이므로 $A+B=-1$이다. 따라서 $A=-1$, $B=0$이고 $f(z)=-e^{\pi z}$이다.`},
      {t:'답', b:R`따라서
$$\frac{f'(1-i)}{f(1+i)}=\frac{-\pi e^{\pi-\pi i}}{-e^{\pi+\pi i}}=\pi e^{-2\pi i}=\pi$$이다.`}
    ]}
  ],
  answer:R`$\overline{f(\bar z)}=\sum\overline{a_n}z^n$은 정함수; $f(z)=-e^{\pi z}$, $\dfrac{f'(1-i)}{f(1+i)}=\pi$`,
  half:[R`**좌변 = $|f'|^2$, 우변 = $|g|^2$ → $\frac g{f'}$ 유계 정함수 → 상수 $\frac1\pi$**.`, R`**$f''=\pi^2f$ → $f=-e^{\pi z}$ → $\pi$**.`],
  traps:[R`$e^{-2\pi i}=1$ 계산에서 $-1$로 착각하지 않기.`, R`$f'$이 0이 안 된다는 근거(부등식의 엄격성)를 빼먹으면 $\frac g{f'}$이 정함수라는 근거가 사라져요.`]
},

// ═══════════════════════════════════════
'2021a2': {
  kind:'기입형',
  title:R`$f(z)=\frac12\left(z+\frac1z\right)$의 $|z|=2$ 위 $|f|$의 최댓값·최솟값`,
  problem:R`복소함수 $f(z)=\frac12\left(z+\frac1z\right)$에 대하여, 집합 $\{z\in\mathbb{C}\mid|z|=2\}$에서 $|f(z)|$의 최댓값과 최솟값을 구하시오. [2점]`,
  idea: R`$z=2e^{i\theta}$: $z+\frac1z=\frac52\cos\theta+\frac32i\sin\theta$ → 타원. $|f|=\frac14\sqrt{25\cos^2\theta+9\sin^2\theta}$ → 최대 $\frac54$, 최소 $\frac34$.`,
  flow:[
    {k:'calc', t:'z = 2e^(iθ): z + 1/z = (5/2)cos θ + (3/2)i sin θ', d:'주쿠프스키 사상 → 타원'},
    {k:'calc', t:'|f| = ¼√(9 + 16cos²θ)', d:''},
    {k:'goal', t:'최대 5/4 (θ = 0), 최소 3/4 (θ = π/2)', d:''}
  ],
  concepts:[C.maxmod],
  methods:[
    {name:'극형식', steps:[
      {t:'대입', b:R`$|z|=2$이므로 $z=2(\cos\theta+i\sin\theta)$라 하면 $\frac1z=\frac12(\cos\theta-i\sin\theta)$이고
$$z+\frac1z=\frac52\cos\theta+\frac32i\sin\theta$$이다.`},
      {t:'크기', b:R`따라서
$$|f(z)|=\frac12\sqrt{\frac{25}4\cos^2\theta+\frac94\sin^2\theta}=\frac14\sqrt{9+16\cos^2\theta}$$이므로 $\cos^2\theta=1$일 때 최댓값 $\frac54$, $\cos^2\theta=0$일 때 최솟값 $\frac34$를 가진다.`,
       why:R`$z\mapsto z+\frac1z$는 원을 타원으로 보내요. 타원의 긴 반지름·짧은 반지름이 곧 최대·최소 거리예요.`}
    ]}
  ],
  answer:R`최댓값 $\frac54$, 최솟값 $\frac34$`,
  check:[R`$z=2$: $\frac12(2+\frac12)=\frac54$ ✓, $z=2i$: $\frac12|2i-\frac i2|=\frac34$ ✓`],
  traps:[R`$|z+\frac1z|\le|z|+\frac1{|z|}$만 쓰면 최댓값만 나와요. 최솟값은 직접 계산.`]
},

// ═══════════════════════════════════════
'2020b10': {
  kind:'서술형',
  title:R`정함수 $f$: $|f(z)+z^2|\ge3$, $|f(2)|=3$ → $|f(i)|$의 최솟값`,
  problem:R`다음 조건을 만족시키는 정함수(entire function) $f(z)$에 대하여 $|f(i)|$의 최솟값을 풀이 과정과 함께 쓰시오. [4점]
(가) 모든 복소수 $z$에 대하여 $|f(z)+z^2|\ge3$이다.
(나) $|f(2)|=3$`,
  idea: R`$g=f+z^2$이 0이 안 되고 $|\frac1g|\le\frac13$ → 리우빌로 $g=c$ (상수, $|c|\ge3$). $f=c-z^2$. (나) $|c-4|=3$, 구하는 것 $|f(i)|=|c+1|$. $c$는 중심 4, 반지름 3인 원 위에서 $|c|\ge3$인 부분 → 끝점 $c=2\pm\sqrt5i$에서 최소 $\sqrt{14}$.`,
  flow:[
    {k:'thm',  t:'1/(f + z²) 정함수, |·| ≤ 1/3 → 상수', d:'리우빌'},
    {k:'calc', t:'f = c − z², |c| ≥ 3', d:''},
    {k:'calc', t:'|f(2)| = |c − 4| = 3, |f(i)| = |c + 1|', d:''},
    {k:'calc', t:'원 |c − 4| = 3과 |c| = 3의 교점: c = 2 ± √5 i', d:'허용 범위 Re c ≥ 2'},
    {k:'goal', t:'최솟값 |3 ± √5 i| = √14', d:'최댓값은 c = 7일 때 8'}
  ],
  concepts:[C.liouville],
  methods:[
    {name:'리우빌 + 기하', steps:[
      {t:'f의 모양', b:R`$g=f+z^2$이라 하면 $g$는 정함수이고 $|g|\ge3$이므로 영점이 없다. 따라서 $\frac1g$은 정함수이고 $\left|\frac1g\right|\le\frac13$이므로, 리우빌 정리에 의하여 상수이다. 그러므로 $f(z)=c-z^2$ ($|c|\ge3$)이다.`},
      {t:'조건 정리', b:R`$|f(2)|=|c-4|=3$이고 $|f(i)|=|c+1|$이다. 따라서 $c$는 원 $|c-4|=3$ 위에 있으면서 $|c|\ge3$을 만족하는 점이다.`},
      {t:'허용 호', b:R`두 원 $|c-4|=3$, $|c|=3$의 교점은 $x^2+y^2=9$, $(x-4)^2+y^2=9$에서 $x=2$, $y=\pm\sqrt5$이다. 원 $|c-4|=3$ 중 $|c|\ge3$인 부분은 $\mathrm{Re}\,c\ge2$인 호이다($c=1$ 근처의 호는 $|c|<3$이므로 제외된다).`},
      {t:'최솟값', b:R`$|c+1|$은 $c$와 $-1$ 사이의 거리이다. 위의 호에서 $-1$에 가장 가까운 점은 호의 끝점 $c=2\pm\sqrt5i$이므로, 최솟값은 $|3\pm\sqrt5i|=\sqrt{9+5}=\sqrt{14}$이다.`,
       why:R`원 위에서 $-1$과의 거리는 $c=1$(가장 가까움)에서 $c=7$(가장 멂)으로 갈수록 커져요. $c=1$ 근처가 잘려 나갔으니 최소는 잘린 경계(끝점)에서 나와요.`}
    ]},
    {name:'수치 확인', steps:[
      {t:'검산', b:R`(검산) $c=2+\sqrt5i$이면 $|c|=3$, $|c-4|=|-2+\sqrt5i|=3$이고 $|c+1|=\sqrt{14}\approx3.742$이다.`}
    ]}
  ],
  answer:R`$\sqrt{14}$`,
  half:[R`**$\frac1{f+z^2}$에 리우빌 → $f=c-z^2$, $|c|\ge3$**.`, R`**원 $|c-4|=3$의 $|c|\ge3$ 부분에서 $|c+1|$ 최소 → 끝점 $2\pm\sqrt5i$ → $\sqrt{14}$**.`],
  traps:[R`(기존 앱 답 8은 **오류**: 8은 $c=7$일 때의 **최댓값**이에요. 문제는 최솟값을 묻고, 정답은 $\sqrt{14}$.)`, R`$|c|\ge3$ 조건을 빠뜨리면 $c=1$에서 최소 2라고 틀려요.`]
},

// ═══════════════════════════════════════
'2018b4': {
  kind:'서술형',
  title:R`정함수 $|f(z)|\le|e^z-1|$, $f(1)=1$ → $f'(0)$`,
  problem:R`정함수(entire function) $f(z)$가 모든 복소수 $z$에 대하여 부등식 $|f(z)|\le|e^z-1|$을 만족시킨다. $f(1)=1$일 때, $f'(0)$의 값을 풀이 과정과 함께 쓰시오. [4점]
※ 필요하면 증명 없이 사용: 양수 $r$에 대하여 영역 $\{0<|z-a|<r\}$에서 함수 $g(z)$가 해석적이고 유계이면 $\lim_{z\to a}g(z)$가 존재하고, 그 값으로 채운 함수는 $z=a$에서 해석적이다.`,
  idea: R`$g=\frac f{e^z-1}$은 $e^z=1$인 점($2k\pi i$)을 빼고 해석, $|g|\le1$ → 주어진 정리로 그 점들도 채워져 정함수, 리우빌로 상수 $c$. $f=c(e^z-1)$, $f(1)=1$ → $c=\frac1{e-1}$, $f'(0)=c=\frac1{e-1}$.`,
  flow:[
    {k:'calc', t:'g = f/(eᶻ − 1), |g| ≤ 1 (z ≠ 2kπi)', d:''},
    {k:'thm',  t:'유계 → 2kπi 제거가능 → g 정함수', d:'주어진 정리'},
    {k:'thm',  t:'리우빌 → g = c', d:''},
    {k:'calc', t:'f = c(eᶻ − 1), f(1) = 1 → c = 1/(e − 1)', d:''},
    {k:'goal', t:'f′(0) = c·e⁰ = 1/(e − 1)', d:''}
  ],
  concepts:[C.removable, C.liouville],
  methods:[
    {name:'비율 + 리우빌', steps:[
      {t:'비율 함수', b:R`$e^z-1=0$인 것은 $z=2k\pi i$ ($k\in\mathbb Z$)인 것과 동치이다. 그 밖의 점에서 $g(z)=\frac{f(z)}{e^z-1}$은 해석적이고 주어진 부등식에 의하여 $|g|\le1$이다.`},
      {t:'정함수로', b:R`각 $2k\pi i$의 구멍 난 근방에서 $g$는 유계이므로, 주어진 정리에 의하여 극한값으로 채운 $g$는 그 점에서 해석적이다. 따라서 $g$는 정함수이고 $|g|\le1$이므로 리우빌 정리에 의하여 상수 $c$이다.`,
       why:R`$e^z-1$의 영점에서는 부등식 때문에 $f$도 0이에요. 그래서 나눠도 폭발하지 않고 "구멍"만 생기는데, 주어진 정리가 그 구멍을 메워 줘요.`},
      {t:'답', b:R`따라서 $f=c(e^z-1)$이고 $f(1)=c(e-1)=1$에서 $c=\frac1{e-1}$이다. $f'(z)=ce^z$이므로 $f'(0)=\frac1{e-1}$이다.`}
    ]}
  ],
  answer:R`$f'(0)=\dfrac1{e-1}$`,
  half:[R`**$g=\frac f{e^z-1}$ 유계 → 제거가능 → 정함수 → 상수**.`, R`**$c=\frac1{e-1}$ → $f'(0)=\frac1{e-1}$**.`],
  traps:[R`$e^z-1$의 영점이 $z=0$ 하나라고 착각 — $2k\pi i$ 무한히 많아요(모두 같은 논리로 처리).`]
},

// ═══════════════════════════════════════
'2017a11': {
  kind:'서술형',
  title:R`$0<|z|<1$에서 $|f|\le1+\ln\frac{1+|z|}{2|z|}$: $z=0$ 제거가능, $f(\frac12)=1$일 때 $f(\frac{1+i}3)$`,
  problem:R`복소평면 $\mathbb{C}$의 영역 $D=\{z\in\mathbb{C}\mid0<|z|<1\}$에 대하여 함수 $f:D\to\mathbb{C}$는 해석적(analytic)이다. 임의의 $z\in D$에 대하여 함수 $f(z)$가 부등식
$$|f(z)|\le1+\ln\left(\frac{1+|z|}{2|z|}\right)$$를 만족시킨다. $z=0$은 함수 $f(z)$의 제거 가능 특이점(없앨 수 있는 특이점, removable singular point)임을 보이고, $f\left(\frac12\right)=1$일 때 $f\left(\frac{1+i}3\right)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$|zf(z)|\le|z|+|z|\ln\frac{1+|z|}2+|z|\ln\frac1{|z|}\to0$ → 제거가능. 채운 $f$는 단위원판에서 해석. $|z|=r$에서 $|f|\le1+\ln\frac{1+r}{2r}\xrightarrow{r\to1}1$ → 최대 절댓값 원리로 $|f|\le1$. $f(\frac12)=1$은 내부 최대 → $f\equiv1$.`,
  flow:[
    {k:'calc', t:'|z f(z)| ≤ |z| + |z| ln((1+|z|)/2) + |z| ln(1/|z|) → 0', d:'r ln r → 0'},
    {k:'thm',  t:'lim z f(z) = 0 → z = 0 제거가능', d:'리만 정리'},
    {k:'thm',  t:'|z| = r: |f| ≤ 1 + ln((1+r)/(2r)) → 1 (r → 1)', d:'최대 절댓값 원리 → |f| ≤ 1'},
    {k:'calc', t:'|f(½)| = 1 = 최댓값 (내부)', d:'→ 상수'},
    {k:'goal', t:'f ≡ 1 → f((1+i)/3) = 1', d:''}
  ],
  concepts:[C.removable, C.maxmod],
  methods:[
    {name:'리만 정리 + 최대 절댓값 원리', steps:[
      {t:'제거가능', b:R`주어진 부등식에서
$$|z|\,|f(z)|\le|z|+|z|\ln\frac{1+|z|}2+|z|\ln\frac1{|z|}$$이다. $z\to0$이면 처음 두 항은 0으로 수렴하고 $r\ln\frac1r\to0$이므로 $\lim_{z\to0}zf(z)=0$이다. $z=0$이 극이나 진성 특이점이면 $zf(z)\to0$일 수 없으므로, $z=0$은 제거가능 특이점이다.`,
       why:R`$\ln\frac1{|z|}$은 0 근처에서 무한대로 가지만 아주 천천히 가요. $|z|$를 곱하면 0으로 눌려서, $f$가 $\frac1z$보다 느리게 커진다는 뜻이 돼요.`},
      {t:R`$|f|\le1$`, b:R`$f(0)$을 극한값으로 정하면 $f$는 $|z|<1$에서 해석적이다. $|z|<r<1$이면 최대 절댓값 원리에 의하여 $|f(z)|\le\max_{|w|=r}|f(w)|\le1+\ln\frac{1+r}{2r}$이다. $r\to1^-$이면 우변은 $1+\ln1=1$로 수렴하므로 $|f(z)|\le1$이다.`},
      {t:'상수', b:R`$|f(\frac12)|=1$이므로 $|f|$는 내부의 점 $\frac12$에서 최댓값을 가진다. 최대 절댓값 원리에 의하여 $f$는 상수이고 $f\equiv f(\frac12)=1$이다. 따라서 $f\left(\frac{1+i}3\right)=1$이다.`}
    ]}
  ],
  answer:R`$\lim_{z\to0}zf(z)=0$이므로 제거가능; $f\equiv1$, $f\left(\frac{1+i}3\right)=1$`,
  half:[R`**$|zf(z)|\to0$ → 제거가능 특이점**.`, R`**$r\to1$에서 상한 1 → 최대 절댓값 원리 → $f\equiv1$**.`],
  traps:[R`$|z|=1$은 정의역 밖이라 바로 대입할 수 없어요. $r<1$에서 쓰고 $r\to1$ 극한을 취해야 해요.`]
},
// ═══════════════════════════════════════
// 조화함수·코시–리만·평균값 성질
// ═══════════════════════════════════════
'2023a7': {
  kind:'서술형',
  title:R`$u=x^2-2xy+ay^2+4x-6y$: $a=-1$일 때 원둘레 적분, $a=2$일 때 최솟값`,
  problem:R`실수 $a$에 대하여 함수 $u:\mathbb R^2\to\mathbb R$를
$$u(x,y)=x^2-2xy+ay^2+4x-6y$$라 하자. $a=-1$일 때 적분 $\displaystyle\int_0^{2\pi}u(1+2\cos\theta,\,2\sin\theta)\,d\theta$의 값을 풀이 과정과 함께 쓰시오. 또한 $a=2$일 때 $u(x,y)$의 최솟값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$a=-1$이면 $\Delta u=2-2=0$ → 조화함수 → 평균값 성질: 적분 $=2\pi u(1,0)=2\pi\cdot5=10\pi$. $a=2$이면 $\nabla u=0$에서 $(-1,1)$, 이차항 $(x-y)^2+y^2$가 양의 정부호 → 최솟값 $u(-1,1)=-5$.`,
  flow:[
    {k:'calc', t:'a = −1: uₓₓ + u_yy = 2 + (−2) = 0', d:'조화함수'},
    {k:'thm',  t:'평균값 성질: ∫u(중심 + 2e^(iθ))dθ = 2π·u(중심)', d:'중심 (1, 0), 반지름 2'},
    {k:'calc', t:'u(1, 0) = 1 + 4 = 5 → 10π', d:''},
    {k:'calc', t:'a = 2: uₓ = 2x − 2y + 4 = 0, u_y = −2x + 4y − 6 = 0', d:'임계점 (−1, 1)'},
    {k:'thm',  t:'x² − 2xy + 2y² = (x − y)² + y² > 0', d:'양의 정부호 → 전역 최소'},
    {k:'goal', t:'적분 10π, 최솟값 −5', d:''}
  ],
  concepts:[C.harmonic, C.meanval, C.quadmin],
  methods:[
    {name:'평균값 성질 + 임계점', steps:[
      {t:'조화 확인', b:R`$a=-1$이면 $u_{xx}=2$, $u_{yy}=2a=-2$이므로 $\Delta u=0$이다. 따라서 $u$는 $\mathbb R^2$ 전체에서 조화함수이다.`,
       why:R`"원 위의 매개변수 적분"이 보이면 평균값 성질을 떠올리고, 그 전제인 "조화함수인가"를 먼저 확인해요. $a=-1$이 정확히 그 조건을 만드는 값이에요.`},
      {t:'평균값 성질', b:R`점 $(1+2\cos\theta,2\sin\theta)$는 중심이 $(1,0)$, 반지름이 2인 원 위를 움직인다. 조화함수의 평균값 성질에 의하여
$$\int_0^{2\pi}u(1+2\cos\theta,2\sin\theta)\,d\theta=2\pi\,u(1,0)=2\pi(1+4)=10\pi$$이다.`},
      {t:'임계점', b:R`$a=2$이면 $u_x=2x-2y+4=0$, $u_y=-2x+4y-6=0$이다. 두 식을 더하면 $2y-2=0$이므로 $y=1$, $x=-1$이 유일한 임계점이다.`},
      {t:'최소 판정', b:R`헤시안 행렬 $\begin{pmatrix}2&-2\\-2&4\end{pmatrix}$는 $2>0$이고 행렬식이 $8-4=4>0$이므로 양의 정부호이다. $u$는 이차함수이므로 임계점에서 전역 최솟값을 가지고, 최솟값은 $u(-1,1)=1+2+2-4-6=-5$이다.`,
       why:R`이차함수는 헤시안이 상수 행렬이라 "국소 최소"가 곧 "전역 최소"예요. 일반 함수와 달리 경계·무한대 확인이 따로 필요 없어요.`}
    ]},
    {name:'직접 적분 (검산)', steps:[
      {t:'전개', b:R`(검산) $x=1+2\cos\theta$, $y=2\sin\theta$를 대입하면 $x^2=1+4\cos\theta+4\cos^2\theta$, $-2xy=-4\sin\theta-8\sin\theta\cos\theta$, $-y^2=-4\sin^2\theta$, $4x=4+8\cos\theta$, $-6y=-12\sin\theta$이다. 한 주기에서 $\cos\theta,\sin\theta,\sin\theta\cos\theta$의 평균은 0이고 $\cos^2\theta,\sin^2\theta$의 평균은 $\frac12$이므로 $u$의 평균은 $1+2-2+4=5$이고, 적분값은 $10\pi$이다.`}
    ]},
    {name:'완전제곱 (최솟값)', steps:[
      {t:'정리', b:R`$u=(x-y+2)^2+(y-1)^2-5$로 정리된다. 실제로 $(x-y+2)^2=x^2-2xy+y^2+4x-4y+4$, $(y-1)^2=y^2-2y+1$이므로 합에서 5를 빼면 $x^2-2xy+2y^2+4x-6y$이다. 따라서 최솟값은 $-5$이다.`}
    ]}
  ],
  answer:R`적분값 $10\pi$, 최솟값 $-5$`,
  half:[R`**$a=-1$이면 $\Delta u=0$ → 평균값 성질 → $2\pi u(1,0)=10\pi$**.`, R`**임계점 $(-1,1)$, 양의 정부호 → 최솟값 $-5$**.`],
  traps:[R`평균값 성질의 중심은 원점이 아니라 $(1,0)$이에요. $2\pi u(0,0)=0$으로 쓰면 틀려요.`, R`$u$가 조화함수가 아니면($a\ne-1$) 평균값 성질을 쓸 수 없어요. 조화 확인을 답안에 꼭 적으세요.`]
},

// ═══════════════════════════════════════
'2022b11': {
  kind:'서술형',
  title:R`$f=e^{-3y}\cos(ax)+bx^2-4y^2+iv$가 정함수 → $a,b$와 $f''(\frac\pi2)$`,
  problem:R`복소수 $z=x+iy$ ($x,y$는 실수)에 대한 함수
$$f(z)=e^{-3y}\cos(ax)+bx^2-4y^2+iv(x,y)$$가 정함수(entire function)가 되도록 하는 양의 실수 $a$, $b$의 값과, 이때의 $f''\!\left(\frac\pi2\right)$의 값을 각각 풀이 과정과 함께 쓰시오. (단, $v(x,y)$는 실숫값 함수이다.) [4점]`,
  idea: R`실부 $u$가 조화: $(9-a^2)e^{-3y}\cos ax+(2b-8)=0$ 항등 → $a=3$, $b=4$. $f(x)=u(x,0)+iv(x,0)$ 꼴로 보면 $f(z)=e^{3iz}+4z^2$ ($+$ 허수 상수). $f''=-9e^{3iz}+8$ → $f''(\frac\pi2)=8+9i$.`,
  flow:[
    {k:'thm',  t:'정함수의 실부 u는 조화: uₓₓ + u_yy = 0', d:''},
    {k:'calc', t:'(9 − a²)e^(−3y)cos ax + (2b − 8) = 0 (항등)', d:''},
    {k:'calc', t:'a = 3, b = 4', d:'양수 조건'},
    {k:'calc', t:'f(z) = e^(3iz) + 4z² + ic', d:'CR로 v 결정'},
    {k:'goal', t:'f″(π/2) = −9e^(3πi/2) + 8 = 8 + 9i', d:''}
  ],
  concepts:[C.harmonic, C.cr, C.harmconj],
  methods:[
    {name:'조화 조건 → 조화켤레', steps:[
      {t:'조화 조건', b:R`$u=e^{-3y}\cos(ax)+bx^2-4y^2$이라 하면 $f$가 정함수이기 위해서는 $u$가 조화함수이어야 한다. $u_{xx}=-a^2e^{-3y}\cos ax+2b$, $u_{yy}=9e^{-3y}\cos ax-8$이므로
$$\Delta u=(9-a^2)e^{-3y}\cos ax+(2b-8)=0$$이 모든 $(x,y)$에서 성립해야 한다. 따라서 $a^2=9$, $b=4$이고, $a>0$이므로 $a=3$이다.`,
       why:R`$v$를 모르는데 "정함수가 되게"라는 조건만 있어요. 해석함수의 실부는 반드시 조화라는 사실로 $v$ 없이 $u$만으로 $a,b$를 잡을 수 있어요.`},
      {t:R`$v$`, b:R`코시–리만 방정식 $v_y=u_x=-3e^{-3y}\sin3x+8x$를 $y$에 대하여 적분하면 $v=e^{-3y}\sin3x+8xy+g(x)$이다. $v_x=3e^{-3y}\cos3x+8y+g'(x)$를 $-u_y=3e^{-3y}\cos3x+8y$와 비교하면 $g'=0$이므로 $g=c$ (상수)이다.`},
      {t:'닫힌 꼴', b:R`$e^{-3y}(\cos3x+i\sin3x)=e^{3i(x+iy)}=e^{3iz}$이고 $4(x^2-y^2)+8ixy=4z^2$이므로
$$f(z)=e^{3iz}+4z^2+ic$$이다.`,
       why:R`$f''$을 구하려면 $u,v$를 각각 편미분하는 것보다 $z$에 대한 식으로 묶어 바로 미분하는 게 훨씬 빠르고 실수가 적어요.`},
      {t:R`$f''$`, b:R`$f''(z)=-9e^{3iz}+8$이고 $e^{3i\pi/2}=-i$이므로 $f''(\frac\pi2)=8+9i$이다.`}
    ]},
    {name:R`$f'=u_x-iu_y$ 이용 (지름길)`, steps:[
      {t:'공식', b:R`$f$가 해석적이면 $f'=u_x+iv_x=u_x-iu_y$이다. $u_x=-3e^{-3y}\sin3x+8x$, $u_y=-3e^{-3y}\cos3x-8y$이므로
$$f'=-3e^{-3y}\sin3x+8x+i(3e^{-3y}\cos3x+8y)$$이다.`},
      {t:R`$y=0$`, b:R`$y=0$을 대입하면 $f'(x)=-3\sin3x+8x+3i\cos3x=3ie^{3ix}+8x$이고, 항등정리에 의하여 $f'(z)=3ie^{3iz}+8z$이다. 따라서 $f''=-9e^{3iz}+8$이다.`}
    ]}
  ],
  answer:R`$a=3$, $b=4$, $f''\!\left(\dfrac\pi2\right)=8+9i$`,
  half:[R`**실부가 조화 → $(9-a^2)e^{-3y}\cos ax+2b-8\equiv0$ → $a=3,b=4$**.`, R`**$f=e^{3iz}+4z^2$ (+상수) → $f''(\frac\pi2)=8+9i$**.`],
  traps:[R`$e^{3i\pi/2}=-i$ (부호 주의: $\cos\frac{3\pi}2=0$, $\sin\frac{3\pi}2=-1$).`, R`$v$에 붙는 상수 $ic$는 $f''$에 영향이 없어요.`]
},

// ═══════════════════════════════════════
'2019b4': {
  kind:'서술형',
  title:R`$v=e^{-y}(x\cos x-y\sin x)$, $\oint_C -yu\,dx+xu\,dy=6\pi$ → $f(0)$과 $u$`,
  problem:R`실숫값을 갖는 두 함수 $u(x,y)$, $v(x,y)=e^{-y}(x\cos x-y\sin x)$와 복소수 $z=x+iy$ ($x,y$는 실수)에 대하여, $f(z)=u(x,y)+iv(x,y)$가 정함수(entire function)이다. 곡선 $C$가 $x=\cos t$, $y=\sin t$ $(0\le t\le2\pi)$로 정의된 원일 때,
$$\int_C -yu(x,y)\,dx+xu(x,y)\,dy=6\pi$$이다. $f(0)$의 값과 함수 $u(x,y)$를 각각 풀이 과정과 함께 쓰시오. [4점]
※ 다음 정리는 필요하면 증명 없이 사용할 수 있다.
복소평면의 열린 집합 $D$에서 해석적인 함수 $f:D\to\mathbb C$에 대하여, $r>0$이고 $\{z\in\mathbb C\mid|z-z_0|\le r\}\subset D$이면 $f(z_0)=\dfrac1{2\pi}\displaystyle\int_0^{2\pi}f(z_0+re^{it})\,dt$이다.`,
  idea: R`$v(x,0)=x\cos x$. $ze^{iz}$의 허부가 $e^{-y}(x\sin x+y\cos x)$, 실부가 $e^{-y}(x\cos x-y\sin x)=v$ → $f=ize^{iz}+c$ ($c$ 실수). 단위원에서 $-y\,dx+x\,dy=dt$ → $\int_0^{2\pi}u\,dt=6\pi$ → 평균값 성질의 실부: $2\pi u(0,0)=6\pi$, $u(0,0)=3$. $v(0,0)=0$ → $f(0)=3$, $u=3-e^{-y}(x\sin x+y\cos x)$.`,
  flow:[
    {k:'calc', t:'단위원: −y dx + x dy = (sin²t + cos²t)dt = dt', d:''},
    {k:'calc', t:'∫₀^(2π) u(cos t, sin t) dt = 6π', d:''},
    {k:'thm',  t:'평균값 정리의 실부: = 2π·u(0, 0)', d:'Re f = u'},
    {k:'calc', t:'u(0, 0) = 3, v(0, 0) = 0 → f(0) = 3', d:''},
    {k:'calc', t:'v = Re(z e^(iz)) → f = i z e^(iz) + 3', d:'CR / 닫힌 꼴'},
    {k:'goal', t:'u = 3 − e^(−y)(x sin x + y cos x)', d:''}
  ],
  concepts:[C.meanval, C.cr, C.harmconj],
  methods:[
    {name:'평균값 성질 → 닫힌 꼴', steps:[
      {t:'선적분 정리', b:R`$x=\cos t$, $y=\sin t$이면 $dx=-\sin t\,dt$, $dy=\cos t\,dt$이므로 $-y\,dx+x\,dy=(\sin^2t+\cos^2t)dt=dt$이다. 따라서 주어진 조건은 $\int_0^{2\pi}u(\cos t,\sin t)\,dt=6\pi$이다.`,
       why:R`주어진 정리는 원 위의 "$dt$ 적분"이에요. 선적분을 $dt$ 적분으로 바꿔야 정리를 쓸 수 있어서, 단위원에서 $x\,dy-y\,dx=dt$가 되는 것을 먼저 보여요.`},
      {t:R`$f(0)$`, b:R`주어진 정리에서 $z_0=0$, $r=1$이라 하면 $f(0)=\frac1{2\pi}\int_0^{2\pi}f(e^{it})dt$이다. 실수부를 비교하면 $u(0,0)=\frac1{2\pi}\cdot6\pi=3$이다. 또 $v(0,0)=e^0(0-0)=0$이므로 $f(0)=3$이다.`},
      {t:R`$f$의 닫힌 꼴`, b:R`$$ze^{iz}=(x+iy)e^{-y}(\cos x+i\sin x)=e^{-y}(x\cos x-y\sin x)+ie^{-y}(x\sin x+y\cos x)$$이므로 $ze^{iz}$의 실수부가 $v$이다. 여기에 $i$를 곱하면
$$ize^{iz}=-e^{-y}(x\sin x+y\cos x)+i\,e^{-y}(x\cos x-y\sin x)$$이므로 $ize^{iz}$의 허수부가 $v$와 같다. 따라서 $f(z)-ize^{iz}$는 허수부가 0인 정함수이므로 상수 $c$이다.`,
       why:R`정함수는 허부가 같으면 실수 상수 차이밖에 없어요($g=f-ize^{iz}$는 허부가 0인 정함수 → CR로 상수). 그래서 $f=ize^{iz}+c$, $c$는 실수.`},
      {t:R`$u$`, b:R`$f(0)=c=3$이므로 $f(z)=ize^{iz}+3$이고, $u(x,y)=3-e^{-y}(x\sin x+y\cos x)$이다.`}
    ]},
    {name:'CR 방정식으로 직접 $u$', steps:[
      {t:R`$u_x=v_y$`, b:R`$v=e^{-y}(x\cos x-y\sin x)$에서 $v_y=e^{-y}(-x\cos x+y\sin x-\sin x)$이고, 코시–리만 방정식에 의하여 $u_x=v_y$, $u_y=-v_x=-e^{-y}(\cos x-x\sin x-y\cos x)$이다.`},
      {t:'적분·검산', b:R`$u=-e^{-y}(x\sin x+y\cos x)+c$를 미분하면 위의 두 식을 모두 만족한다. $c=u(0,0)=3$이므로 같은 결과를 얻는다.`}
    ]}
  ],
  answer:R`$f(0)=3$, $u(x,y)=3-e^{-y}(x\sin x+y\cos x)$`,
  half:[R`**단위원에서 $-y\,dx+x\,dy=dt$ → 평균값 정리 → $u(0,0)=3$, $f(0)=3$**.`, R`**$f=ize^{iz}+3$ (또는 CR 적분) → $u=3-e^{-y}(x\sin x+y\cos x)$**.`],
  traps:[R`$f(0)=u(0,0)+iv(0,0)$인데 $v(0,0)=0$임을 꼭 계산해 적으세요.`, R`CR로 구한 $u$에는 상수 $c$가 남아요. 이 상수를 정하는 것이 선적분 조건의 역할이에요.`]
},
// ═══════════════════════════════════════
// 유수정리·실적분
// ═══════════════════════════════════════
'2027a7': {
  isNew:true, year:2027, type:'전공A', cat:'residue', pts:4,
  kind:'서술형',
  title:R`$f=\frac1{(z^2-(2-2i)z+1-2i)(z^2-2z+1)}$의 모든 유수, $\oint_{C(2)}f$, $\oint_{C(3)}f$`,
  problem:R`복소함수
$$f(z)=\frac{1}{\left(z^2-(2-2i)z+1-2i\right)\left(z^2-2z+1\right)}$$에 대하여 모든 특이점(singular point)에 대한 유수(residue)를 풀이 과정과 함께 쓰시오. 또한 복소평면에서 중심이 원점이고 반지름의 길이가 $r$인 원을 시계반대방향으로 한 바퀴 도는 곡선을 $C(r)$이라 할 때, $\displaystyle\int_{C(2)}f(z)\,dz$와 $\displaystyle\int_{C(3)}f(z)\,dz$의 값을 각각 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$z^2-(2-2i)z+1-2i=(z-1)(z-1+2i)$ → $f=\frac1{(z-1)^3(z-1+2i)}$. $z=1$: 3차 극, 유수 $\frac12\left(\frac1{z-1+2i}\right)''\Big|_{1}=\frac1{(2i)^3}=\frac i8$. $z=1-2i$: 단순극, 유수 $\frac1{(-2i)^3}=-\frac i8$. $|1-2i|=\sqrt5$ → $C(2)$ 안엔 $z=1$만: $2\pi i\cdot\frac i8=-\frac\pi4$. $C(3)$엔 둘 다: 합 0 → $0$.`,
  flow:[
    {k:'calc', t:'z² − (2−2i)z + 1 − 2i = (z − 1)(z − 1 + 2i)', d:'z = 1 대입 시 0'},
    {k:'calc', t:'f = 1/((z − 1)³(z − 1 + 2i))', d:''},
    {k:'thm',  t:'3차 극 z = 1: Res = ½·g″(1), g = 1/(z − 1 + 2i)', d:''},
    {k:'calc', t:'Res(1) = 1/(2i)³ = i/8, Res(1 − 2i) = 1/(−2i)³ = −i/8', d:''},
    {k:'calc', t:'|1| = 1 < 2 < √5 = |1 − 2i| < 3', d:'내부 판정'},
    {k:'goal', t:'∮C(2) = 2πi·(i/8) = −π/4, ∮C(3) = 0', d:''}
  ],
  concepts:[C.resthm, C.ressum],
  methods:[
    {name:'인수분해 → 극의 유수', steps:[
      {t:'인수분해', b:R`$p(z)=z^2-(2-2i)z+1-2i$라 하자. $p(1)=1-(2-2i)+1-2i=0$이므로 $z-1$은 $p(z)$의 인수이다. 두 근의 합이 $2-2i$이므로 나머지 근은 $1-2i$이고, $p(z)=(z-1)(z-1+2i)$이다. 또 $z^2-2z+1=(z-1)^2$이므로
$$f(z)=\frac1{(z-1)^3(z-(1-2i))}$$이다. 따라서 $f$의 특이점은 3차 극 $z=1$과 단순극 $z=1-2i$이다.`,
       why:R`두 번째 이차식 $(z-1)^2$와 공통인 근이 있는지 먼저 대입해 보는 게 요령이에요. 공통근이 있으면 극의 차수가 올라가 유수 계산법이 바뀌어요.`},
      {t:R`$z=1$ (3차 극)`, b:R`$g(z)=(z-1+2i)^{-1}$이라 하면 $g$는 $z=1$ 근방에서 해석적이고 $f=\frac{g}{(z-1)^3}$이므로 $\mathrm{Res}_{z=1}f=\frac{g''(1)}{2!}$이다. $g''(z)=2(z-1+2i)^{-3}$이므로
$$\mathrm{Res}_{z=1}f=\frac1{(2i)^3}=\frac1{-8i}=\frac i8$$이다.`,
       why:R`$m$차 극에서는 $(z-z_0)^mf$를 $m-1$번 미분해 $(m-1)!$로 나눠요. 여기선 $m=3$이라 2번 미분, $2!$로 나눠요.`},
      {t:R`$z=1-2i$ (단순극)`, b:R`$z=1-2i$는 단순극이므로
$$\mathrm{Res}_{z=1-2i}f=\lim_{z\to1-2i}(z-1+2i)f(z)=\frac1{(-2i)^3}=\frac1{8i}=-\frac i8$$이다.`},
      {t:'적분', b:R`$|1|=1$, $|1-2i|=\sqrt5\approx2.24$이다. $C(2)$의 내부에는 $z=1$만 있으므로 유수 정리에 의하여 $\int_{C(2)}f\,dz=2\pi i\cdot\frac i8=-\frac\pi4$이다. $C(3)$의 내부에는 두 극이 모두 있으므로 $\int_{C(3)}f\,dz=2\pi i\left(\frac i8-\frac i8\right)=0$이다.`}
    ]},
    {name:'유수 총합으로 검산', steps:[
      {t:'차수', b:R`(검산) 분모는 4차, 분자는 0차이므로 모든 유수의 합은 0이다. 실제로 $\frac i8+\left(-\frac i8\right)=0$이고, 따라서 모든 극을 감싸는 $C(3)$ 위의 적분은 0이다.`}
    ]}
  ],
  answer:R`$\mathrm{Res}_{z=1}f=\dfrac i8$, $\mathrm{Res}_{z=1-2i}f=-\dfrac i8$; $\displaystyle\int_{C(2)}f\,dz=-\frac\pi4$, $\displaystyle\int_{C(3)}f\,dz=0$`,
  half:[R`**인수분해 $f=\frac1{(z-1)^3(z-1+2i)}$, 3차 극·단순극 구분**.`, R`**유수 $\pm\frac i8$, 내부 판정($\sqrt5$) → $-\frac\pi4$, $0$**.`],
  traps:[R`$z=1$을 2차 극으로 보면 유수를 잘못 구해요. 첫 이차식에도 $(z-1)$이 들어 있어 3차예요.`, R`$(2i)^3=-8i$, $\frac1{-8i}=\frac i8$ — 부호 주의.`]
},

// ═══════════════════════════════════════
'2022a10': {
  kind:'서술형',
  title:R`$\oint_{|z-i|=2}\left\{\frac{4e^{-iz}}{(z+6i)(z-2i)}+\bar z\right\}dz$`,
  problem:R`복소평면에서 중심이 $i$이고 반지름의 길이가 $2$인 원을 시계반대방향으로 한 바퀴 도는 곡선 $C$에 대하여 선적분
$$\int_C\left\{\frac{4e^{-iz}}{(z+6i)(z-2i)}+\bar z\right\}dz$$의 값을 풀이 과정과 함께 쓰시오. (단, $\bar z$는 $z$의 켤레복소수이다.) [4점]`,
  idea: R`해석적 부분은 유수 정리: 내부 극 $2i$ ($|2i-i|=1<2$), $-6i$는 외부 → $2\pi i\cdot\frac{4e^2}{8i}=\pi e^2$. $\bar z$ 부분은 해석적이 아니라 따로: $\oint\bar z\,dz=2i\times$넓이 $=8\pi i$. 합 $\pi e^2+8\pi i$.`,
  flow:[
    {k:'calc', t:'극 2i: |2i − i| = 1 < 2 (내부), −6i: 7 > 2 (외부)', d:''},
    {k:'calc', t:'Res(2i) = 4e^(2)/(8i) = e²/(2i)', d:'e^(−i·2i) = e²'},
    {k:'calc', t:'첫 항 적분 = 2πi·e²/(2i) = πe²', d:''},
    {k:'thm',  t:'∮ z̄ dz = 2i·(넓이) = 2i·4π', d:'z̄는 비해석 → 그린 정리'},
    {k:'goal', t:'πe² + 8πi', d:''}
  ],
  concepts:[C.resthm, C.zbarint],
  methods:[
    {name:'유수 정리 + 넓이 공식', steps:[
      {t:'해석적 부분', b:R`$\frac{4e^{-iz}}{(z+6i)(z-2i)}$의 극은 $2i$와 $-6i$이다. $|2i-i|=1<2$이므로 $2i$는 $C$의 내부에 있고, $|-6i-i|=7>2$이므로 $-6i$는 외부에 있다. $\mathrm{Res}_{2i}=\frac{4e^{-i(2i)}}{2i+6i}=\frac{4e^2}{8i}$이므로 유수 정리에 의하여 이 부분의 적분은 $2\pi i\cdot\frac{e^2}{2i}=\pi e^2$이다.`},
      {t:R`$\bar z$ 부분`, b:R`$\bar z\,dz=(x\,dx+y\,dy)+i(x\,dy-y\,dx)$이다. 앞부분은 완전미분이므로 닫힌곡선 위의 적분이 0이고, 뒷부분은 그린 정리에 의하여 $C$로 둘러싸인 넓이의 2배이다. 따라서 $\oint_C\bar z\,dz=2i\cdot4\pi=8\pi i$이다.`,
       why:R`$\bar z$는 코시–리만을 만족하지 않아(비해석) 유수 정리를 쓸 수 없어요. 두 항을 분리해 각자 맞는 도구로 처리하는 게 핵심이에요.`},
      {t:'합', b:R`따라서 구하는 값은 $\pi e^2+8\pi i$이다.`}
    ]},
    {name:R`$\bar z$를 원 위에서 바꾸기`, steps:[
      {t:'치환', b:R`$|z-i|=2$이면 $(z-i)\overline{(z-i)}=4$이므로 $\bar z+i=\frac4{z-i}$, 즉 $\bar z=\frac4{z-i}-i$이다. 따라서 $\oint_C\bar z\,dz=\oint_C\left(\frac4{z-i}-i\right)dz=4\cdot2\pi i-0=8\pi i$이다.`,
       why:R`곡선 위에서만 성립하는 식으로 $\bar z$를 해석함수로 바꾸면 유수 정리를 쓸 수 있어요. 원 위의 $\bar z$ 적분에서 자주 쓰는 기술이에요.`}
    ]}
  ],
  answer:R`$\pi e^2+8\pi i$`,
  half:[R`**내부 극 $2i$만, 유수 $\frac{e^2}{2i}$ → $\pi e^2$**.`, R`**$\oint\bar z\,dz=2i\cdot$넓이$=8\pi i$** (또는 $\bar z=\frac4{z-i}-i$).`],
  traps:[R`$\bar z$에 유수 정리를 쓰거나, 코시 정리로 0이라 하면 틀려요.`, R`$e^{-i\cdot2i}=e^{2}$ (부호 주의).`]
},

// ═══════════════════════════════════════
'2015a3': {
  kind:'서술형',
  title:R`[서술형 3번] $\lim\int_{C_R}\frac{ze^{ibz}}{z^2+a^2}dz=0$ 증명, $\int_{-\infty}^\infty\frac{xe^{ibx}}{x^2+a^2}dx$`,
  problem:R`(2015학년도 전공A 서술형 3번) 복소평면 $\mathbb C$에서 반지름의 길이가 $R$인 반원을 $C_R=\{Re^{it}\in\mathbb C\mid0\le t\le\pi\}$라고 할 때, $a>0$과 $b>0$에 대하여 $\displaystyle\lim_{R\to\infty}\int_{C_R}\frac{ze^{ibz}}{z^2+a^2}\,dz=0$임을 보이고 $\displaystyle\int_{-\infty}^{\infty}\frac{xe^{ibx}}{x^2+a^2}\,dx$의 값을 풀이 과정과 함께 쓰시오. [5점]`,
  idea: R`$C_R$ 위 $|e^{ibz}|=e^{-bR\sin t}$, $|z^2+a^2|\ge R^2-a^2$ → 조던 부등식으로 $\le\frac{R^2}{R^2-a^2}\cdot\frac\pi{bR}\to0$. 상반평면의 극은 $ia$뿐, 유수 $\frac{ia\,e^{-ab}}{2ia}=\frac{e^{-ab}}2$ → 적분 $\pi i\,e^{-ab}$.`,
  flow:[
    {k:'calc', t:'z = Re^(it): |e^(ibz)| = e^(−bR sin t), |z² + a²| ≥ R² − a²', d:''},
    {k:'thm',  t:'조던: ∫₀^π e^(−bR sin t)dt < π/(bR)', d:'sin t ≥ 2t/π'},
    {k:'calc', t:'|∫C_R| ≤ R²/(R² − a²) · π/(bR) → 0', d:''},
    {k:'calc', t:'상반평면 극 ia: Res = e^(−ab)/2', d:'g/h′'},
    {k:'goal', t:'∫ = 2πi·e^(−ab)/2 = πi e^(−ab)', d:''}
  ],
  concepts:[C.jordan, C.resthm],
  methods:[
    {name:'반원 경로 + 조던 부등식', steps:[
      {t:'크기 추정', b:R`$z=Re^{it}$이면 $dz=iRe^{it}dt$이고 $|e^{ibz}|=|e^{ibR\cos t}|e^{-bR\sin t}=e^{-bR\sin t}$이다. $R>a$이면 $|z^2+a^2|\ge R^2-a^2$이므로
$$\left|\int_{C_R}\frac{ze^{ibz}}{z^2+a^2}dz\right|\le\frac{R\cdot R}{R^2-a^2}\int_0^\pi e^{-bR\sin t}dt$$이다.`},
      {t:'조던 부등식', b:R`$0\le t\le\frac\pi2$에서 $\sin t\ge\frac{2t}\pi$(조던 부등식)이므로
$$\int_0^\pi e^{-bR\sin t}dt=2\int_0^{\pi/2}e^{-bR\sin t}dt\le2\int_0^{\pi/2}e^{-2bRt/\pi}dt<\frac{\pi}{bR}$$이다. 따라서 $\left|\int_{C_R}\right|<\frac{\pi R}{b(R^2-a^2)}\to0$이다.`,
       why:R`ML 부등식만 쓰면 $\frac{R\cdot\pi R}{R^2-a^2}\to\pi$로 0이 안 나와요. 분자가 $z$(1차)라 분모와 차수 차이가 1뿐이기 때문이에요. 그래서 $e^{ibz}$의 감쇠를 조던 부등식으로 정밀하게 써야 해요.`},
      {t:'유수', b:R`상반평면에 있는 피적분함수의 극은 단순극 $ia$뿐이고
$$\mathrm{Res}_{z=ia}=\frac{ze^{ibz}}{2z}\Big|_{z=ia}=\frac{e^{ib\cdot ia}}2=\frac{e^{-ab}}2$$이다.`},
      {t:'실적분', b:R`선분 $[-R,R]$과 $C_R$로 이루어진 닫힌곡선에 유수 정리를 적용하면 $\int_{-R}^R+\int_{C_R}=2\pi i\cdot\frac{e^{-ab}}2$이다. $R\to\infty$로 보내면
$$\int_{-\infty}^\infty\frac{xe^{ibx}}{x^2+a^2}dx=\pi i\,e^{-ab}$$이다.`}
    ]},
    {name:'실부·허부로 검산', steps:[
      {t:'대칭', b:R`(검산) $\frac{x\cos bx}{x^2+a^2}$은 기함수이므로 실수부의 적분은 0이고, 허수부 $\int\frac{x\sin bx}{x^2+a^2}dx=\pi e^{-ab}$는 잘 알려진 값과 일치한다.`}
    ]}
  ],
  answer:R`$\displaystyle\int_{-\infty}^\infty\frac{xe^{ibx}}{x^2+a^2}dx=\pi i\,e^{-ab}$`,
  half:[R`**$|e^{ibz}|=e^{-bR\sin t}$ + 조던 부등식 → $C_R$ 적분 $\to0$**.`, R`**극 $ia$의 유수 $\frac{e^{-ab}}2$ → $\pi i e^{-ab}$**.`],
  traps:[R`단순 ML 부등식으로는 0이 안 나와요(차수 차이 1). 조던 부등식이 필수예요.`, R`하반평면 극 $-ia$는 포함하지 않아요($b>0$이라 위로 닫음).`]
},

// ═══════════════════════════════════════
'2014b2': {
  kind:'서술형',
  title:R`[서술형 2번] $T(f)=\oint_{|z|=1}f\,dz$의 선형성, $\ker T$의 기저, $T^{-1}(2)$`,
  problem:R`(2014학년도 전공B 서술형 2번) 다음 4개의 복소함수
$$f_1(z)=z,\quad f_2(z)=\bar z,\quad f_3(z)=e^z,\quad f_4(z)=e^{\bar z}$$로 생성되는 복소 벡터 공간 $\{a_1f_1+a_2f_2+a_3f_3+a_4f_4\mid a_1,a_2,a_3,a_4\in\mathbb C\}$를 $V$라 하자. 여기서 $\bar z$는 $z$의 켤레복소수이다. 복소평면 $\mathbb C$ 상의 시계반대방향의 단위원 $C:|z|=1$에 대하여 사상(map) $T:V\to\mathbb C$를 $T(f)=\displaystyle\int_Cf(z)\,dz$로 정의하자.
$T$가 선형사상임을 증명하시오. 선형사상 $T$의 핵(kernel) $\ker(T)$의 기저를 구하고, $\ker(T)$를 이용하여 $T^{-1}(2)=\{f\in V\mid T(f)=2\}$를 나타내시오. [10점]`,
  idea: R`적분의 선형성 → $T$ 선형. $|z|=1$에서 $\bar z=\frac1z$: $T(f_1)=T(f_3)=0$ (코시), $T(f_2)=\oint\frac{dz}z=2\pi i$, $T(f_4)=\oint e^{1/z}dz=2\pi i\cdot1$. $T(f)=2\pi i(a_2+a_4)$ → $\ker T=\mathrm{span}\{z,e^z,\bar z-e^{\bar z}\}$, $T^{-1}(2)=-\frac i\pi\bar z+\ker T$.`,
  flow:[
    {k:'thm',  t:'T(αf + g) = αT(f) + T(g)', d:'적분의 선형성'},
    {k:'calc', t:'|z| = 1 ⇒ z̄ = 1/z', d:''},
    {k:'calc', t:'T(z) = T(eᶻ) = 0, T(z̄) = 2πi, T(e^(z̄)) = 2πi', d:'코시 / 유수 / 로랑'},
    {k:'calc', t:'T(f) = 2πi(a₂ + a₄)', d:''},
    {k:'calc', t:'ker T = span{z, eᶻ, z̄ − e^(z̄)}', d:'dim = 4 − 1 = 3'},
    {k:'goal', t:'T⁻¹(2) = −(i/π)z̄ + ker T', d:'특수해 + 핵'}
  ],
  concepts:[C.resthm, C.laurentres],
  methods:[
    {name:'기저별 값 → 핵 → 해집합', steps:[
      {t:'선형성', b:R`$f,g\in V$, $\alpha\in\mathbb C$이면 적분의 선형성에 의하여
$$T(\alpha f+g)=\int_C(\alpha f+g)dz=\alpha\int_Cf\,dz+\int_Cg\,dz=\alpha T(f)+T(g)$$이므로 $T$는 선형사상이다. $\blacksquare$`},
      {t:'기저 값', b:R`$z$와 $e^z$는 정함수이므로 코시 적분 정리에 의하여 $T(f_1)=T(f_3)=0$이다. $C$ 위에서 $\bar z=\frac1z$이므로 $T(f_2)=\oint\frac{dz}{z}=2\pi i$이다. 또 $T(f_4)=\oint e^{1/z}dz$이고 $e^{1/z}=\sum\frac{1}{n!z^n}$의 $z^{-1}$ 계수가 1이므로 $T(f_4)=2\pi i$이다.`,
       why:R`$\bar z$, $e^{\bar z}$는 해석적이 아니지만, 곡선 위에서는 $\bar z=\frac1z$라 해석함수(원점에서만 특이)로 바꿀 수 있어요. 적분은 곡선 위 값만 쓰니 이 치환이 정당해요.`},
      {t:'핵', b:R`$f=a_1f_1+a_2f_2+a_3f_3+a_4f_4$이면 $T(f)=2\pi i(a_2+a_4)$이므로 $T(f)=0$인 것은 $a_4=-a_2$인 것과 동치이다. 따라서
$$\ker T=\{a_1z+a_3e^z+a_2(\bar z-e^{\bar z})\}$$이고 기저는 $\{z,\ e^z,\ \bar z-e^{\bar z}\}$이다. 이는 차원정리 $4-1=3$과 일치한다.`},
      {t:R`$T^{-1}(2)$`, b:R`$T(c\bar z)=2\pi ic=2$에서 $c=\frac1{\pi i}=-\frac i\pi$이므로 $-\frac i\pi\bar z$는 $T(f)=2$의 한 해이다. 따라서
$$T^{-1}(2)=-\frac i\pi\bar z+\ker T=\left\{-\frac i\pi\bar z+b_1z+b_2e^z+b_3(\bar z-e^{\bar z})\mid b_j\in\mathbb C\right\}$$이다.`,
       why:R`선형사상의 역상은 "특수해 하나 + 핵" 꼴이에요(연립방정식 해집합과 같은 구조). 문제가 "$\ker T$를 이용하여"라고 한 이유예요.`}
    ]}
  ],
  answer:R`$\ker T$의 기저 $\{z,\ e^z,\ \bar z-e^{\bar z}\}$, $T^{-1}(2)=-\dfrac i\pi\bar z+\ker T$`,
  half:[R`**$|z|=1$에서 $\bar z=\frac1z$ → $T(\bar z)=T(e^{\bar z})=2\pi i$, 나머지 0**.`, R`**$\ker T$ 기저, 역상 $=$ 특수해 $+\ker T$**.`],
  traps:[R`$f_1,\dots,f_4$가 일차독립이라는 전제(차원 4)가 있어야 $\dim\ker T=3$이 맞아요.`, R`특수해는 $-\frac i\pi e^{\bar z}$ 등 다른 것을 써도 같은 집합이에요.`]
},
// ═══════════════════════════════════════
// 해석성 조건 · 켤레 z̄가 든 선적분
// ═══════════════════════════════════════
'2017a6': {
  kind:'기입형',
  title:R`$f=(x^ny+xy^n+x+y)+iv$가 $z=1$에서 해석적인 $n$과 $f'(1)$`,
  problem:R`복소수 $z=x+iy$ ($x,y$는 실수)에 대한 함수
$$f(z)=(x^ny+xy^n+x+y)+iv(x,y)$$가 $z=1$에서 해석적(analytic)이 되도록 하는 자연수 $n$의 값과 이때의 $f'(1)$의 값을 각각 구하시오. (단, $v(x,y)$는 실숫값 함수이다.) [2점]`,
  idea: R`$z=1$ 근방에서 $u$가 조화: $\Delta u=n(n-1)(x^{n-2}y+xy^{n-2})\equiv0$ → $n=1$. $u=2xy+x+y$, $f'=u_x-iu_y=(2y+1)-i(2x+1)$ → $f'(1)=1-3i$.`,
  flow:[
    {k:'thm',  t:'z = 1에서 해석적 → 그 근방에서 u는 조화', d:''},
    {k:'calc', t:'Δu = n(n − 1)(x^(n−2)y + xy^(n−2))', d:''},
    {k:'calc', t:'근방에서 ≡ 0 → n(n − 1) = 0 → n = 1', d:'n = 2면 2(x + y) ≠ 0'},
    {k:'calc', t:'u = 2xy + x + y, f′ = uₓ − iu_y', d:''},
    {k:'goal', t:'f′(1) = 1 − 3i', d:''}
  ],
  concepts:[C.analpt, C.harmonic, C.cr],
  methods:[
    {name:R`조화 조건 → $f'=u_x-iu_y$`, steps:[
      {t:R`$n$`, b:R`$u=x^ny+xy^n+x+y$라 하면 $u_{xx}=n(n-1)x^{n-2}y$, $u_{yy}=n(n-1)xy^{n-2}$이다. $f$가 $z=1$에서 해석적이면 $z=1$의 어떤 근방에서 $\Delta u=0$이어야 한다. $n\ge2$이면 $x^{n-2}y+xy^{n-2}$는 그 근방에서 항등적으로 0이 아니므로(예를 들어 $n=2$이면 $2(x+y)$로 $z=1$에서 2) 조건을 만족하지 않는다. 따라서 $n=1$이다.`,
       why:R`"한 점에서 해석적"은 근방 전체에서 미분가능이라는 뜻이라 조화 조건을 근방 전체에 요구할 수 있어요. 한 점에서만 CR을 만족하는 것("미분가능")과 구분하는 게 핵심이에요.`},
      {t:R`$f'(1)$`, b:R`$n=1$이면 $u=2xy+x+y$이다. $f$가 해석적이므로 $f'=u_x+iv_x=u_x-iu_y=(2y+1)-i(2x+1)$이고, $(x,y)=(1,0)$을 대입하면 $f'(1)=1-3i$이다.`,
       why:R`$v$를 구하지 않아도 CR($v_x=-u_y$)로 $f'$을 $u$만으로 쓸 수 있어요. 기입형에서는 이 지름길이 시간을 많이 아껴줘요.`}
    ]},
    {name:'닫힌 꼴로 검산', steps:[
      {t:R`$f(z)$`, b:R`(검산) $2xy=\mathrm{Im}(z^2)=\mathrm{Re}(-iz^2)$이므로 $u=\mathrm{Re}(-iz^2)+\mathrm{Re}((1-i)z)$이다. 따라서 $f=-iz^2+(1-i)z+ic$이고 $f'(1)=-2i+1-i=1-3i$이다.`}
    ]}
  ],
  answer:R`$n=1$, $f'(1)=1-3i$`,
  check:[R`$f'=u_x-iu_y$의 부호: $f'=u_x+iv_x$, $v_x=-u_y$.`, R`$n=2$도 $(1,0)$에서는 $\Delta u=2$로 0이 아니니 확실히 제외돼요.`],
  traps:[R`$f'=u_x+iu_y$로 쓰면 $1+3i$로 틀려요.`]
},

// ═══════════════════════════════════════
'2024a2': {
  kind:'기입형',
  title:R`$\oint_{|z|=1}\bar z\,dz-\frac1{\bar z}\,d\bar z$`,
  problem:R`복소평면에서 중심이 원점이고 반지름의 길이가 $1$인 원을 시계 반대방향으로 한 바퀴 도는 곡선 $C$에 대하여 적분
$$\int_C\bar z\,dz-\frac1{\bar z}\,d\bar z$$의 값을 구하시오. (단, $\bar z$는 $z$의 켤레복소수이다.) [2점]`,
  idea: R`$z=e^{i\theta}$: $\bar z\,dz=i\,d\theta$ → $2\pi i$. $\frac{d\bar z}{\bar z}=-i\,d\theta$ → $-2\pi i$. 차 $4\pi i$.`,
  flow:[
    {k:'calc', t:'z = e^(iθ), z̄ = e^(−iθ)', d:'0 ≤ θ ≤ 2π'},
    {k:'calc', t:'z̄ dz = e^(−iθ)·ie^(iθ)dθ = i dθ → 2πi', d:''},
    {k:'calc', t:'dz̄/z̄ = −ie^(−iθ)dθ/e^(−iθ) = −i dθ → −2πi', d:''},
    {k:'goal', t:'2πi − (−2πi) = 4πi', d:''}
  ],
  concepts:[C.zbarint],
  methods:[
    {name:'매개변수화', steps:[
      {t:'첫째 항', b:R`$z=e^{i\theta}$ ($0\le\theta\le2\pi$)로 매개화하면 $\bar z=e^{-i\theta}$, $dz=ie^{i\theta}d\theta$이므로 $\int_C\bar z\,dz=\int_0^{2\pi}e^{-i\theta}\cdot ie^{i\theta}d\theta=2\pi i$이다.`},
      {t:'둘째 항', b:R`$d\bar z=-ie^{-i\theta}d\theta$이므로 $\int_C\frac1{\bar z}d\bar z=\int_0^{2\pi}\frac{-ie^{-i\theta}}{e^{-i\theta}}d\theta=-2\pi i$이다.`,
       why:R`$d\bar z$는 $dz$가 아니에요. $\bar z(\theta)=e^{-i\theta}$를 $\theta$로 미분해 $-ie^{-i\theta}d\theta$로 써야 해요. $\bar z$는 반대 방향으로 도는 원이라 $\oint\frac{d\bar z}{\bar z}=-2\pi i$.`},
      {t:'답', b:R`따라서 구하는 값은 $2\pi i-(-2\pi i)=4\pi i$이다.`}
    ]},
    {name:R`$\bar z=\frac1z$ 치환`, steps:[
      {t:'변환', b:R`$|z|=1$에서 $\bar z=\frac1z$이고 $d\bar z=-\frac{dz}{z^2}$이다. 따라서 첫째 적분은 $\oint\frac{dz}z=2\pi i$, 둘째 적분은 $\oint z\cdot\left(-\frac{dz}{z^2}\right)=-2\pi i$이고, 구하는 값은 $4\pi i$이다.`}
    ]}
  ],
  answer:R`$4\pi i$`,
  check:[R`$\oint\bar z\,dz=2i\times$넓이$=2\pi i$ ✓`, R`둘째 항 부호($-$)와 $d\bar z$의 부호($-$)가 겹쳐 $+2\pi i$가 돼요.`],
  traps:[R`$\frac1{\bar z}d\bar z$를 $\frac{dz}{z}$처럼 $2\pi i$로 보면 답이 0으로 틀려요.`]
},

// ═══════════════════════════════════════
'2019a5': {
  kind:'기입형',
  title:R`위쪽 반원 + 실선분 $C$ 위 $\int_C(x^2-y^2-y)+i(2xy-x)\,dz$`,
  problem:R`복소평면에서 곡선 $C$가
$$C:z(t)=\begin{cases}e^{i\pi t}, & 0\le t\le1\\ t-2, & 1<t\le3\end{cases}$$일 때, 복소적분
$$\int_C(x^2-y^2-y)+i(2xy-x)\,dz$$의 값을 구하시오. (단, $x,y$는 실수이고 $z=x+iy$는 복소수이다.) [2점]`,
  idea: R`피적분함수 $=z^2-i\bar z$. $C$는 위쪽 반원판의 경계(반시계, 닫힘). $\oint z^2=0$, $\oint\bar z\,dz=2i\cdot\frac\pi2=\pi i$ → $0-i\cdot\pi i=\pi$.`,
  flow:[
    {k:'calc', t:'(x² − y²) + i·2xy = z², −y − ix = −i(x − iy) = −iz̄', d:''},
    {k:'calc', t:'C: 1 → −1 (위 반원) → 1 (실축): 닫힌 곡선, 반시계', d:''},
    {k:'thm',  t:'∮z² dz = 0 (코시)', d:''},
    {k:'thm',  t:'∮z̄ dz = 2i·(반원판 넓이 π/2) = πi', d:''},
    {k:'goal', t:'0 − i·πi = π', d:''}
  ],
  concepts:[C.cauchy, C.zbarint],
  methods:[
    {name:R`$z^2-i\bar z$로 분해`, steps:[
      {t:'변형', b:R`$z^2=(x^2-y^2)+2ixy$이고 $i\bar z=i(x-iy)=y+ix$이므로 피적분함수는 $z^2-i\bar z$이다.`,
       why:R`$x,y$로 주어진 식은 먼저 $z$와 $\bar z$로 다시 써 봐요. 해석적인 부분($z^2$)과 아닌 부분($\bar z$)이 갈라져서 각각 맞는 도구를 쓸 수 있어요.`},
      {t:'곡선', b:R`$t$가 $0$에서 $1$까지 변할 때 $z$는 위쪽 반원을 따라 $1$에서 $-1$로 가고, $t$가 $1$에서 $3$까지 변할 때 실축을 따라 $-1$에서 $1$로 간다. 따라서 $C$는 반원판의 경계를 시계반대방향으로 한 바퀴 도는 닫힌곡선이다.`},
      {t:'계산', b:R`$z^2$은 정함수이므로 $\oint z^2dz=0$이다. $\oint\bar z\,dz$는 반원 부분이 $\int_0^1e^{-i\pi t}\cdot i\pi e^{i\pi t}dt=i\pi$, 실축 부분이 $\int_{-1}^1x\,dx=0$이므로 $i\pi$이다. 따라서 구하는 값은 $0-i(i\pi)=\pi$이다.`}
    ]},
    {name:'넓이 공식', steps:[
      {t:'검산', b:R`(검산) 넓이 공식에 의하여 $\oint\bar z\,dz=2i\times\frac\pi2=\pi i$이다.`}
    ]}
  ],
  answer:R`$\pi$`,
  check:[R`$-i\cdot i\pi=\pi$ (부호: $-i^2=1$).`, R`곡선이 닫혀 있는지($z(0)=z(3)=1$) 먼저 확인해야 코시 정리를 써요.`],
  traps:[R`$-y-ix$를 $-i\bar z$가 아니라 $-iz$로 보면 해석적이라 답이 0으로 틀려요.`]
},
// ═══════════════════════════════════════
// 편각원리 · 루셰 정리
// ═══════════════════════════════════════
'2026a3': {
  kind:'기입형',
  title:R`편각원리: $\oint_{C(2)}\frac{f'}{f}$와 $\oint_{C(r)}\frac{f'}{f}=0$인 양의 정수 $r$의 개수`,
  problem:R`복소함수
$$f(z)=\frac{(z-i+1)^5(z+1+i)^4}{z^6(z-1+4i)^3(z-9+2i)^5}e^z$$과 복소평면에 중심이 원점이고 반지름의 길이가 $r$인 원을 시계반대방향으로 한 바퀴 도는 곡선 $C(r)$이 있다. 선적분 $\displaystyle\int_{C(2)}\frac{f'(z)}{f(z)}dz$의 값을 구하시오. 또한 $\displaystyle\int_{C(r)}\frac{f'(z)}{f(z)}dz=0$을 만족시키는 양의 정수 $r$의 개수를 구하시오. [2점]`,
  idea: R`영점 $-1+i$(5차), $-1-i$(4차), 모두 $|\cdot|=\sqrt2$. 극점 $0$(6차), $1-4i$(3차, $\sqrt{17}$), $9-2i$(5차, $\sqrt{85}$). $C(2)$: $Z-P=9-6=3$ → $6\pi i$. $Z-P=0$은 $\sqrt{17}<r<\sqrt{85}$, 즉 $r=5,\dots,9$ → 5개.`,
  flow:[
    {k:'calc', t:'영점 −1 ± i: 5 + 4 = 9 (|z| = √2)', d:'eᶻ는 영점·극점 없음'},
    {k:'calc', t:'극점 0: 6, 1 − 4i: 3 (√17), 9 − 2i: 5 (√85)', d:''},
    {k:'thm',  t:'∮f′/f = 2πi(Z − P)', d:'편각원리'},
    {k:'calc', t:'C(2): 9 − 6 = 3 → 6πi', d:''},
    {k:'calc', t:'Z − P = 0 ⇔ 9 − (6 + 3) = 0 ⇔ √17 < r < √85', d:''},
    {k:'goal', t:'6πi, r = 5, 6, 7, 8, 9 → 5개', d:''}
  ],
  concepts:[C.argprin],
  methods:[
    {name:'편각원리 + 반지름 표', steps:[
      {t:'위치', b:R`$f$의 영점은 $z=-1+i$ (5위)와 $z=-1-i$ (4위)이고, 둘 다 $|z|=\sqrt2\approx1.41$이다. 극은 $z=0$ (6위), $z=1-4i$ (3위, $|z|=\sqrt{17}\approx4.12$), $z=9-2i$ (5위, $|z|=\sqrt{85}\approx9.22$)이다. $e^z$는 영점이 없고, 이 점들은 모두 정수 반지름의 원 위에 있지 않다.`,
       why:R`편각원리는 곡선 위에 영점·극점이 없어야 써요. 정수 $r$ 원 위에 걸리는 점이 없는지 먼저 확인해 두면 안심이에요.`},
      {t:R`$C(2)$`, b:R`편각원리에 의하여 $\int_{C(r)}\frac{f'}fdz=2\pi i(Z-P)$이다. $C(2)$의 내부에는 영점이 $5+4=9$개, 극이 $z=0$의 6개 있으므로 $\int_{C(2)}\frac{f'}fdz=2\pi i(9-6)=6\pi i$이다.`},
      {t:'반지름별', b:R`반지름별로 $Z-P$를 구하면 $r=1$이면 $0-6$, $r=2,3,4$이면 $9-6=3$, $r=5,\dots,9$이면 $9-9=0$, $r\ge10$이면 $9-14=-5$이다. 따라서 적분값이 0이 되는 양의 정수 $r$은 $5,6,7,8,9$의 5개이다.`}
    ]}
  ],
  answer:R`$6\pi i$, $5$개`,
  check:[R`$z-i+1=0$의 근은 $i-1$ (부호 주의), 크기는 어차피 $\sqrt2$.`, R`$e^z$는 영점이 없어 $\frac{f'}{f}$에 $+1$(해석적)만 더해져 적분값에 영향 없음.`],
  traps:[R`차수(5, 4, 6, 3, 5)를 빠뜨리고 점의 개수로 세면 틀려요.`]
},

// ═══════════════════════════════════════
'2023b11': {
  kind:'서술형',
  title:R`루셰 정리로 $z^3-z-4=0$의 $|z|<2$ 근 개수, $\oint_{|z|=2}\frac{dz}{(z-3)(z^3-z-4)}$`,
  problem:R`복소방정식 $z^3-z-4=0$이 영역 $\{z\in\mathbb C\mid|z|<2\}$에서 갖는 근의 개수를 풀이 과정과 함께 쓰시오. 또한 원점을 중심으로 하고 반지름의 길이가 2인 원을 시계반대방향으로 한 바퀴 도는 곡선을 $C$라 할 때, 선적분 $\displaystyle\int_C\frac1{(z-3)(z^3-z-4)}dz$의 값을 풀이 과정과 함께 쓰시오. (단, 다중근의 경우 중복되는 수만큼 근의 개수로 인정한다.) [4점]
※ 다음 정리는 필요하면 증명 없이 사용할 수 있다.
함수 $f(z)$와 $g(z)$가 단순닫힌곡선(simple closed curve) $\gamma$와 그 내부에서 해석적이라 하자. 곡선 $\gamma$ 위의 모든 점 $z$에 대하여 부등식 $|g(z)|<|f(z)|$이 성립하면 두 함수 $f(z)$와 $f(z)+g(z)$는 $\gamma$ 내부에서 같은 개수의 영점(zero)을 갖는다.`,
  idea: R`$f=z^3$, $g=-z-4$: $|z|=2$에서 $|g|\le6<8=|f|$ → 근 3개(전부 내부). 피적분함수의 유수 총합 0(차수 차 4) → 내부 유수 합 $=-\mathrm{Res}_{3}=-\frac1{20}$ → $2\pi i\cdot\left(-\frac1{20}\right)=-\frac{\pi i}{10}$.`,
  flow:[
    {k:'calc', t:'|z| = 2: |z³| = 8, |−z − 4| ≤ 2 + 4 = 6', d:''},
    {k:'thm',  t:'루셰: z³ − z − 4와 z³의 근 개수 같음', d:''},
    {k:'calc', t:'근 3개 = 모든 근이 |z| < 2', d:'3차식'},
    {k:'thm',  t:'유수 총합 = 0 (분모 4차)', d:''},
    {k:'calc', t:'내부 유수 합 = −Res(3) = −1/20', d:'h(3) = 20'},
    {k:'goal', t:'근 3개, 적분 −πi/10', d:''}
  ],
  concepts:[C.rouche, C.ressum, C.resthm],
  methods:[
    {name:'루셰 + 외부 유수', steps:[
      {t:'루셰', b:R`$f(z)=z^3$, $g(z)=-z-4$라 하면 둘 다 정함수이고, $|z|=2$ 위에서
$$|g(z)|\le|z|+4=6<8=|f(z)|$$이다. 주어진 정리(루셰 정리)에 의하여 $f+g=z^3-z-4$는 $|z|<2$에서 $z^3$과 같은 개수, 즉 3개의 근(중복 포함)을 가진다.`,
       why:R`$|z|=2$에서 가장 큰 항은 $z^3$(크기 8)이에요. 나머지 항을 삼각부등식으로 크게 잡아도 6이라 확실히 작으니, 큰 항을 $f$로 잡으면 돼요.`},
      {t:'내부 특이점', b:R`삼차방정식의 근은 정확히 3개이므로 $h(z)=z^3-z-4$의 근 $z_1,z_2,z_3$은 모두 $C$의 내부에 있다. 한편 $z=3$은 $C$의 외부에 있다.`},
      {t:'유수 총합', b:R`$F=\frac1{(z-3)h(z)}$의 분모는 4차, 분자는 0차이므로 모든 유수의 합은 0이다. $\mathrm{Res}_{z=3}F=\frac1{h(3)}=\frac1{20}$이므로 $\sum_k\mathrm{Res}_{z_k}F=-\frac1{20}$이다.`,
       why:R`$h$의 근은 깔끔하게 구해지지 않아요. 안의 유수를 직접 구하는 대신, 밖에 있는 하나($z=3$)만 구해 "총합 0"으로 넘기는 게 이 문제의 의도예요.`},
      {t:'적분', b:R`유수 정리에 의하여 $\int_CF\,dz=2\pi i\cdot\left(-\frac1{20}\right)=-\frac{\pi i}{10}$이다.`}
    ]},
    {name:'큰 원으로 변형 (같은 원리)', steps:[
      {t:'논리', b:R`$R>3$이면 $|z|=R$에서 $|F|$는 $R^{-4}$ 정도이므로 $\oint_{|z|=R}F=0$이다. 한편 $\oint_{|z|=R}F=\oint_CF+2\pi i\,\mathrm{Res}_{z=3}F$이므로 $\oint_CF=-2\pi i\cdot\frac1{20}$이다.`}
    ]}
  ],
  answer:R`근의 개수 $3$, $\displaystyle\int_C\frac{dz}{(z-3)(z^3-z-4)}=-\frac{\pi i}{10}$`,
  half:[R`**$|z|=2$에서 $|-z-4|\le6<8=|z^3|$ → 루셰 → 3개**.`, R`**유수 총합 0 → 내부 합 $-\frac1{20}$ → $-\frac{\pi i}{10}$**.`],
  traps:[R`루셰 부등식은 곡선 위 "모든 점"에서 필요해요. $|-z-4|\le|z|+4$로 최대를 잡아야 해요.`, R`$h(3)=27-3-4=20$.`]
},

// ═══════════════════════════════════════
'2021b8': {
  kind:'서술형',
  title:R`$f=z^6-1$, $\oint_{|z-\frac12|=1}\frac{z^3f'(z)}{f(z)}dz$`,
  problem:R`복소함수 $f(z)=z^6-1$에 대하여
$$\int_C\frac{z^3f'(z)}{f(z)}dz$$의 값을 풀이 과정과 함께 쓰시오. 여기서 $C$는 복소평면에서 점 $\left(\frac12,0\right)$을 중심으로 하고 반지름의 길이가 1인 원을 시계반대방향으로 한 바퀴 도는 곡선이다. [4점]`,
  idea: R`$f$의 영점 = 6제곱근 $e^{ik\pi/3}$. $|z-\frac12|<1$ 안: $1$, $e^{\pm i\pi/3}$ (거리 $\frac12$, $\frac{\sqrt3}2$). $\frac{f'}{f}$의 단순극 유수 1 → $z^3\frac{f'}f$ 유수 $z_k^3$: $1,-1,-1$. 적분 $2\pi i(-1)=-2\pi i$.`,
  flow:[
    {k:'calc', t:'영점 zₖ = e^(ikπ/3), k = 0, …, 5', d:''},
    {k:'calc', t:'|zₖ − ½| < 1 ⇔ k = 0, 1, 5', d:'1/2, √3/2 < 1; 나머지 ≥ √7/2'},
    {k:'thm',  t:'g·f′/f의 zₖ에서 유수 = g(zₖ) (단순 영점)', d:''},
    {k:'calc', t:'zₖ³: 1, e^(iπ) = −1, e^(−iπ) = −1', d:''},
    {k:'goal', t:'2πi(1 − 1 − 1) = −2πi', d:''}
  ],
  concepts:[C.argprin, C.resthm],
  methods:[
    {name:'일반화 편각원리', steps:[
      {t:'내부 영점', b:R`$f(z)=z^6-1$의 영점은 $z_k=e^{ik\pi/3}$ ($k=0,\dots,5$)이다. 중심 $\frac12$까지의 거리는 $k=0$이면 $\frac12$, $k=1,5$이면 $\left|\pm\frac{\sqrt3}2i\right|=\frac{\sqrt3}2$, $k=2,4$이면 $\sqrt{1+\frac34}=\frac{\sqrt7}2$, $k=3$이면 $\frac32$이다. 따라서 $C$의 내부에 있는 영점은 $k=0,1,5$의 세 개이다.`},
      {t:'유수', b:R`각 $z_k$는 단순 영점이므로 그 근방에서 $\frac{f'}f=\frac1{z-z_k}+(\text{해석함수})$이고, 따라서 $\mathrm{Res}_{z_k}\frac{z^3f'}{f}=z_k^3$이다.`,
       why:R`$\frac{f'}f$는 영점에서 "유수 = 차수"인 단순극이에요. 앞에 해석함수 $g$를 곱하면 유수가 $g(z_k)$배가 돼요. 그래서 $f'$을 직접 계산할 필요가 없어요.`},
      {t:'합', b:R`유수 정리에 의하여 구하는 값은 $2\pi i\{1^3+(e^{i\pi/3})^3+(e^{-i\pi/3})^3\}=2\pi i(1-1-1)=-2\pi i$이다.`}
    ]},
    {name:'직접 유수', steps:[
      {t:'계산', b:R`(검산) $\frac{z^3f'}{f}=\frac{z^3\cdot6z^5}{z^6-1}$이고 단순극 $z_k$에서 유수는 $\frac{6z_k^8}{6z_k^5}=z_k^3$이므로 같은 결과를 얻는다.`}
    ]}
  ],
  answer:R`$-2\pi i$`,
  half:[R`**내부 영점 $1,e^{\pm i\pi/3}$ (거리 계산)**.`, R`**유수 $z_k^3$ → $1-1-1$ → $-2\pi i$**.`],
  traps:[R`원의 중심이 원점이 아니라 $\frac12$예요. $|z|<1$로 판정하면 안 돼요(단위근은 전부 경계에 걸림).`]
},
// ═══════════════════════════════════════
// 테일러·로랑 급수·특이점
// ═══════════════════════════════════════
'2026b8': {
  kind:'서술형',
  title:R`$\mathbb C-\{0\}$에서 해석적이 되는 $a,b,c,d$와 $e^{1/z}f(z)$의 로랑 계수 $a_{-1}$`,
  problem:R`복소수 $z=x+iy$ ($x,y$는 실수)에 대한 함수
$$f(z)=\frac{x+ay}{x^2+y^2}+x^2+by^2+i\left(\frac{cy}{x^2+y^2}+dxy\right)$$가 영역 $\mathbb C-\{0\}$에서 해석적(analytic)이 되도록 하는 실수 $a,b,c,d$의 값을 풀이 과정과 함께 쓰시오.
또한 $e^{\frac1z}f(z)$의 $z=0$을 중심으로 하는 로랑 급수(Laurent series)를 $\displaystyle\sum_{n=-\infty}^\infty a_nz^n$이라 할 때, $a_{-1}$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`CR 방정식을 비교하면 $a=0$, $c=-1$ (분수 부분이 $\frac{x-iy}{x^2+y^2}=\frac1z$), $b=-1$, $d=2$ (다항 부분이 $z^2$). $f=\frac1z+z^2$. $e^{1/z}f$의 $z^{-1}$ 계수: $\frac1z\cdot1+z^2\cdot\frac1{3!z^3}$ → $1+\frac16=\frac76$.`,
  flow:[
    {k:'thm',  t:'해석적 ⇔ uₓ = v_y, u_y = −vₓ (ℂ − {0})', d:''},
    {k:'calc', t:'분수 부분 비교 → a = 0, c = −1', d:'(x − iy)/(x² + y²) = 1/z'},
    {k:'calc', t:'다항 부분 비교 → d = 2, b = −1', d:'x² − y² + 2ixy = z²'},
    {k:'calc', t:'f = 1/z + z²', d:''},
    {k:'calc', t:'e^(1/z) = Σ 1/(n! zⁿ)', d:''},
    {k:'goal', t:'a₋₁ = 1 (1/z·1) + 1/3! (z²·1/(6z³)) = 7/6', d:''}
  ],
  concepts:[C.cr, C.essential],
  methods:[
    {name:'CR 계수 비교 → 급수 곱', steps:[
      {t:'CR 정리', b:R`$r^2=x^2+y^2$이라 하고 $u=\frac{x+ay}{r^2}+x^2+by^2$, $v=\frac{cy}{r^2}+dxy$라 하자. 편미분하면
$$u_x=\frac{y^2-x^2-2axy}{r^4}+2x,\qquad v_y=\frac{c(x^2-y^2)}{r^4}+dx$$
$$u_y=\frac{a(x^2-y^2)-2xy}{r^4}+2by,\qquad -v_x=\frac{2cxy}{r^4}-dy$$이다.`},
      {t:'계수 비교', b:R`코시–리만 방정식 $u_x=v_y$에서 $(y^2-x^2)$항을 비교하면 $c=-1$, $xy$항을 비교하면 $a=0$, 다항식 부분을 비교하면 $d=2$이다. $u_y=-v_x$에서 $-2xy=2cxy$는 성립하고, $2b=-d$이므로 $b=-1$이다.`,
       why:R`$\frac1{r^4}$이 붙은 부분과 다항식 부분은 서로 다른 함수라 각각 따로 같아야 해요. 이렇게 "종류별로" 비교하면 미지수 4개가 한 번에 정해져요.`},
      {t:'닫힌 꼴', b:R`$\frac{x-iy}{x^2+y^2}=\frac{\bar z}{|z|^2}=\frac1z$이고 $x^2-y^2+2ixy=z^2$이므로 $f(z)=\frac1z+z^2$이다.`},
      {t:R`$a_{-1}$`, b:R`$e^{1/z}=1+\frac1z+\frac1{2!z^2}+\frac1{3!z^3}+\cdots$이므로 $\left(\frac1z+z^2\right)e^{1/z}$에서 $z^{-1}$항은 $\frac1z\cdot1$과 $z^2\cdot\frac1{6z^3}$에서 나온다. 따라서 $a_{-1}=1+\frac16=\frac76$이다.`,
       why:R`곱에서 $z^{-1}$이 되는 짝은 "$f$의 항 차수 + $e^{1/z}$의 항 차수 $=-1$"이에요. $z^2$ 쪽 짝($n=3$)을 빠뜨리기 쉬워요.`}
    ]},
    {name:R`$\frac1z$·$z^2$을 바로 알아보기`, steps:[
      {t:'관찰', b:R`$\frac1z=\frac{x-iy}{x^2+y^2}$이므로 분수 부분은 $\frac{k}{z}$ 꼴이어야 하고, 실수부 $\frac{x+ay}{r^2}$와 허수부 $\frac{cy}{r^2}$를 비교하면 $k=1$, $a=0$, $c=-1$이다. 다항식 부분은 $z^2$ 꼴이어야 하므로 $b=-1$, $d=2$이다.`}
    ]}
  ],
  answer:R`$a=0,\ b=-1,\ c=-1,\ d=2$ $\left(f(z)=\dfrac1z+z^2\right)$, $a_{-1}=\dfrac76$`,
  half:[R`**CR로 $a=0,b=-1,c=-1,d=2$, $f=\frac1z+z^2$**.`, R`**$e^{1/z}$ 전개, $z^{-1}$ 짝 두 개 → $\frac76$**.`],
  traps:[R`$z^2\cdot\frac{1}{3!z^3}$ 항을 놓치면 $a_{-1}=1$로 틀려요.`]
},

// ═══════════════════════════════════════
'2025b9': {
  kind:'서술형',
  title:R`$u=e^{-x}\cos y$, $f(0)=1$인 정함수 $f$와 $\oint_{|z|=1}f(1/z)\,dz$`,
  problem:R`복소수 $z=x+iy$ ($x,y$는 실수)에 대한 함수
$$f(z)=e^{-x}\cos y+iv(x,y)\quad(\text{단, }v(x,y)\text{는 실숫값 함수})$$가 정함수(전해석함수, entire function)이고 $f(0)=1$을 만족시킬 때, $f(z)$를 풀이 과정과 함께 쓰시오.
또한 복소평면에서 중심이 원점이고 반지름의 길이가 1인 원을 시계반대방향으로 한 바퀴 도는 곡선 $C$에 대하여 선적분 $\displaystyle\int_Cf\!\left(\frac1z\right)dz$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`CR로 $v=-e^{-x}\sin y+k$ → $f=e^{-z}+ik$, $f(0)=1$ → $k=0$, $f=e^{-z}$. $f(1/z)=e^{-1/z}=\sum\frac{(-1)^n}{n!z^n}$, 유수 $-1$ → $-2\pi i$.`,
  flow:[
    {k:'calc', t:'v_y = uₓ = −e^(−x)cos y → v = −e^(−x)sin y + g(x)', d:''},
    {k:'calc', t:'vₓ = −u_y → g′ = 0', d:''},
    {k:'calc', t:'f = e^(−x)(cos y − i sin y) + ik = e^(−z) + ik, f(0) = 1 → k = 0', d:''},
    {k:'calc', t:'e^(−1/z) = 1 − 1/z + 1/(2z²) − …', d:'진성 특이점'},
    {k:'goal', t:'∮ = 2πi·(−1) = −2πi', d:''}
  ],
  concepts:[C.harmconj, C.essential],
  methods:[
    {name:'조화켤레 → 로랑 급수', steps:[
      {t:R`$v$`, b:R`$u=e^{-x}\cos y$라 하면 코시–리만 방정식에 의하여 $v_y=u_x=-e^{-x}\cos y$이므로 $v=-e^{-x}\sin y+g(x)$이다. $v_x=e^{-x}\sin y+g'(x)=-u_y=e^{-x}\sin y$이므로 $g'=0$이고 $g=k$ (상수)이다.`},
      {t:R`$f$`, b:R`따라서 $f=e^{-x}(\cos y-i\sin y)+ik=e^{-(x+iy)}+ik=e^{-z}+ik$이다. $f(0)=1+ik=1$이므로 $k=0$이고 $f(z)=e^{-z}$이다.`},
      {t:'적분', b:R`$f(1/z)=e^{-1/z}=\sum_{n\ge0}\frac{(-1)^n}{n!}z^{-n}$이므로 $z=0$은 진성 특이점이고 $z^{-1}$의 계수는 $-1$이다. 유수 정리에 의하여 $\oint_Cf\!\left(\frac1z\right)dz=2\pi i\cdot(-1)=-2\pi i$이다.`,
       why:R`$e^{-1/z}$는 $z=0$에서 극점이 아니라 진성 특이점이라 $g/h'$ 같은 공식을 쓸 수 없어요. 로랑 급수를 펼쳐 $c_{-1}$을 읽는 것이 유일한 정석이에요.`}
    ]},
    {name:'치환 $w=1/z$ (검산)', steps:[
      {t:'변환', b:R`(검산) $z=\frac1w$로 치환하면 $dz=-\frac{dw}{w^2}$이고 방향이 바뀌므로 $\oint_{|z|=1}e^{-1/z}dz=\oint_{|w|=1}\frac{e^{-w}}{w^2}dw=2\pi i\cdot(e^{-w})'|_{w=0}=-2\pi i$이다.`}
    ]}
  ],
  answer:R`$f(z)=e^{-z}$, $\displaystyle\int_Cf\!\left(\frac1z\right)dz=-2\pi i$`,
  half:[R`**CR → $f=e^{-z}$** ($f(0)=1$로 상수 결정).`, R`**$e^{-1/z}$ 로랑 급수 $c_{-1}=-1$ → $-2\pi i$**.`],
  traps:[R`$e^{-1/z}$의 $z^{-1}$ 계수 부호는 $-1$이에요 ($n=1$: $\frac{(-1)^1}{1!}$).`]
},

// ═══════════════════════════════════════
'2020a9': {
  kind:'서술형',
  title:R`$\frac{e^x-1}{1-x}$의 3차 테일러 다항식과 $\oint_{|z|=\frac12}\frac{e^z-1}{z^4(1-z)}dz$`,
  problem:R`정의역이 $\{x\in\mathbb R\mid-1<x<1\}$인 함수 $f(x)=\dfrac{e^x-1}{1-x}$의 $x=0$에서의 3차 테일러 다항식을 구하시오. 또한 복소평면에서 원점을 중심으로 하고 반지름의 길이가 $\frac12$인 원을 시계반대방향으로 한 바퀴 도는 곡선 $C$에 대하여 선적분
$$\int_C\frac{e^z-1}{z^4(1-z)}dz$$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$(x+\frac{x^2}2+\frac{x^3}6)(1+x+x^2)$ → $x+\frac32x^2+\frac53x^3$. 피적분함수 $=\frac{g(z)}{z^4}$, $g$는 $|z|<1$에서 해석적이고 같은 급수 → 유수 $=[z^3]g=\frac53$ → $\frac{10\pi i}3$.`,
  flow:[
    {k:'calc', t:'e^x − 1 = x + x²/2 + x³/6 + …', d:''},
    {k:'calc', t:'× (1 + x + x² + …)', d:'코시 곱'},
    {k:'calc', t:'P₃ = x + (3/2)x² + (5/3)x³', d:''},
    {k:'thm',  t:'Res₀ g(z)/z⁴ = [z³]g', d:'z = 1은 C 밖'},
    {k:'goal', t:'2πi·5/3 = 10πi/3', d:''}
  ],
  concepts:[C.seriesmul, C.laurentres],
  methods:[
    {name:'급수 곱 → 유수', steps:[
      {t:'곱', b:R`$e^x-1=x+\frac{x^2}2+\frac{x^3}6+\cdots$와 $\frac1{1-x}=1+x+x^2+\cdots$를 곱하면 $x$의 계수는 $1$, $x^2$의 계수는 $\frac12+1=\frac32$, $x^3$의 계수는 $\frac16+\frac12+1=\frac53$이다. 따라서
$$P_3(x)=x+\frac32x^2+\frac53x^3$$이다.`,
       why:R`3차까지 미분해 $f'''(0)$을 구하는 것보다 아는 급수 두 개를 곱하는 게 훨씬 빠르고 실수가 적어요.`},
      {t:'적분', b:R`$g(z)=\frac{e^z-1}{1-z}$는 $|z|<1$에서 해석적이고 그 테일러 급수는 실수의 경우와 같은 계수를 가진다. $C$ 안의 특이점은 $z=0$뿐이고($z=1$은 밖) $\mathrm{Res}_{z=0}\frac{g}{z^4}=[z^3]g=\frac53$이므로, 유수 정리에 의하여 적분값은 $2\pi i\cdot\frac53=\frac{10\pi i}3$이다.`,
       why:R`문제의 첫 질문(테일러 다항식)이 둘째 질문의 유수를 그대로 주도록 설계돼 있어요. $z^4$로 나누면 $z^3$ 계수가 $z^{-1}$ 계수가 돼요.`}
    ]},
    {name:'코시 적분 공식 (검산)', steps:[
      {t:'공식', b:R`(검산) 코시 적분 공식에 의하여 $\oint\frac{g(z)}{z^4}dz=\frac{2\pi i}{3!}g'''(0)$이고 $g'''(0)=3!\cdot\frac53=10$이므로 적분값은 $\frac{2\pi i\cdot10}{6}=\frac{10\pi i}3$이다.`}
    ]}
  ],
  answer:R`$P_3(x)=x+\dfrac32x^2+\dfrac53x^3$, 적분값 $\dfrac{10\pi i}{3}$`,
  half:[R`**급수 곱으로 $x+\frac32x^2+\frac53x^3$**.`, R`**$[z^3]g=\frac53$ = 유수 → $\frac{10\pi i}3$** ($z=1$ 외부 언급).`],
  traps:[R`유수는 $z^4$로 나누니 $z^3$ 계수예요. $z^4$ 계수를 쓰면 틀려요.`]
},

// ═══════════════════════════════════════
'2016b7': {
  kind:'서술형',
  title:R`[서술형 7번] $f=\frac{e^z}{e^{2z}+1}$의 홀수 차 계수 $=0$ 증명, $\oint_{|z|=1}\frac{f(z)}{z^3}dz$`,
  problem:R`(2016학년도 전공B 서술형 7번) 복소함수 $f(z)=\dfrac{e^z}{e^{2z}+1}$ $\left(|z|<\dfrac\pi2\right)$의 점 $z_0=0$에 관한 테일러(Taylor) 급수 전개를 $f(z)=\displaystyle\sum_{n=0}^\infty a_nz^n$이라 하자. 음이 아닌 모든 정수 $n$에 대하여 $a_{2n+1}=0$임을 보이시오. 또한 복소평면에서 시계반대방향의 단위원 $C:|z|=1$에 대하여 $\displaystyle\int_C\frac{f(z)}{z^3}dz$의 값을 풀이 과정과 함께 쓰시오. [5점]`,
  idea: R`$f=\frac1{e^z+e^{-z}}$는 우함수 → 홀수 계수 0. $f=\frac1{2+z^2+\cdots}=\frac12-\frac{z^2}4+\cdots$, $a_2=-\frac14$. 유수 $a_2$ → $-\frac{\pi i}2$. ($f$의 극 $\pm\frac{\pi i}2$는 단위원 밖.)`,
  flow:[
    {k:'calc', t:'f = 1/(eᶻ + e^(−z))', d:'분자·분모 ÷ eᶻ'},
    {k:'thm',  t:'f(−z) = f(z) → 계수 비교 → a₂ₙ₊₁ = 0', d:''},
    {k:'calc', t:'eᶻ + e^(−z) = 2 + z² + …', d:''},
    {k:'calc', t:'f = ½ · 1/(1 + z²/2 + …) = ½ − z²/4 + …', d:'a₂ = −1/4'},
    {k:'goal', t:'∮ f/z³ = 2πi·a₂ = −πi/2', d:'극 ±πi/2는 |z| = 1 밖'}
  ],
  concepts:[C.parity, C.seriesmul],
  methods:[
    {name:'우함수 + 급수 나눗셈', steps:[
      {t:'변형', b:R`분자와 분모를 $e^z$로 나누면 $f(z)=\frac1{e^z+e^{-z}}$이므로 $f(-z)=\frac1{e^{-z}+e^z}=f(z)$이다.`},
      {t:'증명', b:R`$f(-z)=\sum a_n(-1)^nz^n$이고 $f(-z)=f(z)=\sum a_nz^n$이므로, 테일러 급수의 유일성에 의하여 $a_n(-1)^n=a_n$이다. $n=2k+1$이면 $-a_n=a_n$이므로 $a_{2k+1}=0$이다. $\blacksquare$`,
       why:R`"모든 홀수 계수가 0"을 하나씩 계산할 수는 없어요. 함수 전체의 대칭(우함수)을 보이고 급수의 유일성으로 한 번에 끝내는 게 핵심이에요.`},
      {t:R`$a_2$`, b:R`$e^z+e^{-z}=2+z^2+\frac{z^4}{12}+\cdots$이므로
$$f=\frac12\left(1+\frac{z^2}2+\cdots\right)^{-1}=\frac12-\frac{z^2}4+\cdots$$이고 $a_2=-\frac14$이다.`},
      {t:'적분', b:R`$e^{2z}+1=0$인 것은 $z=\frac{(2k+1)\pi i}2$인 것과 동치이고, 가장 가까운 $\pm\frac{\pi i}2$도 $|z|=\frac\pi2>1$이므로 $f$는 단위원과 그 내부에서 해석적이다. 따라서 $\frac f{z^3}$의 $C$ 안의 특이점은 $z=0$뿐이고 $\mathrm{Res}_0\frac f{z^3}=a_2$이므로, 적분값은 $2\pi i\cdot\left(-\frac14\right)=-\frac{\pi i}2$이다.`,
       why:R`단위원 안에 $f$의 다른 극이 없음을 꼭 확인해야 "원점 유수 하나"로 끝낼 수 있어요. $\frac\pi2\approx1.57>1$이 그 근거예요.`}
    ]},
    {name:R`$a_2=\frac{f''(0)}2$ 직접`, steps:[
      {t:'미분', b:R`$f=\frac12\mathrm{sech}\,z$이고 $(\mathrm{sech}\,z)''|_{z=0}=-1$이므로 $f''(0)=-\frac12$이고 $a_2=\frac{f''(0)}2=-\frac14$이다.`}
    ]}
  ],
  answer:R`$f(-z)=f(z)$이므로 $a_{2n+1}=0$; $\displaystyle\int_C\frac{f(z)}{z^3}dz=-\frac{\pi i}{2}$`,
  half:[R`**$f=\frac1{e^z+e^{-z}}$ 우함수 → 계수 비교로 $a_{2n+1}=0$**.`, R`**$a_2=-\frac14$, 단위원 안 극 없음 → $-\frac{\pi i}2$**.`],
  traps:[R`$a_2$를 $\frac14$로 쓰는 부호 실수 주의($\frac1{1+t}=1-t+\cdots$).`]
},
// ═══════════════════════════════════════
// 일차분수변환
// ═══════════════════════════════════════
'2025a7': {
  kind:'서술형',
  title:R`$T(0)=-1,T(i)=-i,T(2)=3$인 $T$와 단위원의 상 $W$에서 $1+i$까지 최소 거리`,
  problem:R`확장 복소평면(extended complex plane) $\mathbb C\cup\{\infty\}$에서 정의된 일차분수변환(선형분수변환, linear fractional transformation, bilinear transformation) $T$가
$$T(0)=-1,\quad T(i)=-i,\quad T(2)=3$$을 만족시킬 때, $T(z)$를 풀이 과정과 함께 쓰시오. 또한 $W=\{T(z)\mid|z|=1,\ z\in\mathbb C\}$라고 할 때, $W$의 원소와 복소수 $1+i$ 사이의 거리의 최솟값을 풀이 과정과 함께 쓰시오. [4점]`,
  idea: R`$T=\frac{az+b}{cz+1}$로 놓고 대입 → $T(z)=\frac{z+1}{z-1}$. 극 $z=1$이 단위원 위 → 상은 직선. $T(-1)=0$, $T(\pm i)=\mp i$ → $W$ = 허수축. $1+i$에서 허수축까지 거리 1 ($w=i=T(-i)$에서 달성).`,
  flow:[
    {k:'calc', t:'T = (az + b)/(cz + 1), T(0) = b = −1', d:'d ≠ 0이라 d = 1로'},
    {k:'calc', t:'T(i) = −i → ai − 1 = c − i → a = −1, c = −1', d:''},
    {k:'calc', t:'T = (z + 1)/(z − 1), T(2) = 3 ✓', d:''},
    {k:'thm',  t:'극 z = 1이 |z| = 1 위 → 상은 직선', d:'원·직선 보존'},
    {k:'calc', t:'T(−1) = 0, T(i) = −i, T(−i) = i → W = 허수축', d:''},
    {k:'goal', t:'최소 거리 = |Re(1 + i)| = 1', d:'w = i에서'}
  ],
  concepts:[C.mobius],
  methods:[
    {name:'계수 결정 → 상의 모양', steps:[
      {t:R`$T$`, b:R`$T(z)=\frac{az+b}{cz+d}$라 하자. $T(0)=-1$이 유한이므로 $d\ne0$이고, $d=1$로 놓으면 $b=-1$이다. $T(i)=\frac{ai-1}{ci+1}=-i$에서 $ai-1=c-i$이므로 $c=-1$, $a=-1$이다. 따라서
$$T(z)=\frac{-z-1}{-z+1}=\frac{z+1}{z-1}$$이다. $T(2)=3$이고 $ad-bc=-1-1\ne0$이므로 조건을 만족한다.`},
      {t:'상의 모양', b:R`$T(1)=\infty$이고 $1$은 단위원 위의 점이므로, 일차분수변환이 원·직선을 원·직선으로 보낸다는 성질에 의하여 단위원의 상은 직선이다. $T(-1)=0$, $T(i)=-i$, $T(-i)=\frac{1-i}{-1-i}=i$이므로 이 직선은 허수축이다.`,
       why:R`일차분수변환은 원을 원 또는 직선으로 보내요. 어느 쪽인지는 "극이 원 위에 있는가"로 바로 판별돼요. 직선이면 세 점 중 두 점만으로도 직선이 정해지고 셋째로 검산해요.`},
      {t:'최소 거리', b:R`따라서 $W$는 허수축 $\{iy\mid y\in\mathbb R\}$이다. $1+i$에서 허수축까지의 거리는 $|\mathrm{Re}(1+i)|=1$이고, $w=i$에서 달성된다. 따라서 최솟값은 1이다.`}
    ]},
    {name:R`$|z|=1$을 직접 변환`, steps:[
      {t:'역변환', b:R`$w=\frac{z+1}{z-1}$을 $z$에 대하여 풀면 $z=\frac{w+1}{w-1}$이다. $|z|=1$인 것은 $|w+1|=|w-1|$인 것과 동치이고, 이는 $w$가 $-1$과 $1$의 수직이등분선, 즉 허수축 위에 있는 것과 같다.`}
    ]}
  ],
  answer:R`$T(z)=\dfrac{z+1}{z-1}$, 최솟값 $1$`,
  half:[R`**$T=\frac{z+1}{z-1}$** (세 점 대입·검산).`, R`**극 $1$이 단위원 위 → $W$=허수축 → 거리 1**.`],
  traps:[R`$W$를 원으로 착각해 중심·반지름을 구하려 하면 막혀요. 극이 원 위에 있는지 먼저 보세요.`]
},

// ═══════════════════════════════════════
'2018a5': {
  kind:'기입형',
  title:R`$T(0)=2,\ T(1)=2i,\ T(\infty)=-2$인 일차분수변환의 $T(2i)$`,
  problem:R`확장 복소평면(extended complex plane) $\mathbb C\cup\{\infty\}$에서 정의된 일차분수변환(선형분수변환, linear fractional transformation, bilinear transformation) $T$가
$$T(0)=2,\quad T(1)=2i,\quad T(\infty)=-2$$를 만족시킬 때, $T(2i)$의 값을 구하시오. [2점]`,
  idea: R`$T(\infty)=\frac ac=-2$, $T(0)=\frac bd=2$. $c=1$: $T=\frac{-2z+2d}{z+d}$, $T(1)=2i$ → $d=i$. $T(z)=\frac{-2z+2i}{z+i}$, $T(2i)=\frac{-2i}{3i}=-\frac23$.`,
  flow:[
    {k:'calc', t:'T(∞) = a/c = −2, T(0) = b/d = 2', d:''},
    {k:'calc', t:'c = 1: T = (−2z + 2d)/(z + d)', d:''},
    {k:'calc', t:'T(1) = 2i → d = (1 + i)/(1 − i) = i', d:''},
    {k:'goal', t:'T(2i) = (−4i + 2i)/(3i) = −2/3', d:''}
  ],
  concepts:[C.mobius],
  methods:[
    {name:'계수 결정', steps:[
      {t:'조건', b:R`$T(z)=\frac{az+b}{cz+d}$라 하자. $T(\infty)=\frac ac=-2$이므로 $c=1$, $a=-2$로 놓을 수 있고, $T(0)=\frac bd=2$이므로 $b=2d$이다.`,
       why:R`$T(\infty)$는 최고차 계수의 비, $T(0)$은 상수항의 비예요. 이 둘로 미지수가 하나($d$)로 줄어요.`},
      {t:R`$d$`, b:R`$T(1)=\frac{-2+2d}{1+d}=2i$에서 $-2+2d=2i+2id$, 즉 $d(1-i)=1+i$이므로 $d=\frac{1+i}{1-i}=i$이다.`},
      {t:'값', b:R`따라서 $T(z)=\frac{-2z+2i}{z+i}$이고 $T(2i)=\frac{-4i+2i}{3i}=-\frac23$이다.`}
    ]},
    {name:'복비 불변', steps:[
      {t:'복비', b:R`일차분수변환은 복비를 보존한다. $z_3=\infty$이면 $(z,0,1,\infty)=z$이고, $(w,2,2i,-2)=\frac{(w-2)(2i+2)}{(w+2)(2i-2)}=-i\frac{w-2}{w+2}$이다. $z=2i$를 대입하면 $-i\frac{w-2}{w+2}=2i$이므로 $\frac{w-2}{w+2}=-2$이고 $w=-\frac23$이다.`}
    ]}
  ],
  answer:R`$-\dfrac23$`,
  check:[R`$T(1)=\frac{-2+2i}{1+i}=2i$ ✓ (분모 유리화).`, R`$\frac{1+i}{1-i}=\frac{(1+i)^2}{2}=i$.`],
  traps:[R`$T(\infty)=-2$를 $\frac bd$로 착각하면 안 돼요. $\infty$에서는 $z$의 계수 비 $\frac ac$.`]
},
// ═══════════════════════════════════════
// 2012·2013 (1차 객관식)
// ═══════════════════════════════════════
'2012a28': {
  isNew:true, year:2012, type:'1차', cat:'residue', pts:2, kind:'객관식',
  title:R`[1차 28번] $\frac1{2\pi i}\oint_{|z|=5}\frac{\cos z}{\sin z}dz$`,
  problem:R`(2012학년도 1차 28번) 복소평면에서 $C=\{z\in\mathbb C\mid|z|=5\}$가 반시계방향으로 한 바퀴 도는 곡선일 때,
$$\frac1{2\pi i}\int_C\frac{\cos z}{\sin z}dz$$의 값은?
① $-1$　② $0$　③ $1$　④ $2$　⑤ $3$`,
  idea: R`$\frac{\cos z}{\sin z}=\frac{(\sin z)'}{\sin z}$ → 편각원리: $|z|<5$ 안 $\sin z$의 영점 $0,\pm\pi$ ($2\pi>5$) → 3. 정답 ⑤.`,
  flow:[
    {k:'thm',  t:'cos z / sin z = f′/f (f = sin z)', d:'편각원리'},
    {k:'calc', t:'sin z = 0 ⇔ z = kπ, |kπ| < 5 ⇔ k = −1, 0, 1', d:'π ≈ 3.14, 2π ≈ 6.28'},
    {k:'goal', t:'Z − P = 3 → ⑤', d:''}
  ],
  concepts:[C.argprin, C.resthm],
  methods:[
    {name:'편각원리', steps:[
      {t:'영점', b:R`$\sin z=0$인 것은 복소수 범위에서도 $z=k\pi$ ($k\in\mathbb Z$)인 것과 동치이다. $|k\pi|<5$인 것은 $k=0,\pm1$이고 이들은 모두 단순 영점이다.`,
       why:R`$\cot z$는 $\sin z$의 로그미분이에요. 그래서 "극점 유수를 하나씩 구하기"보다 "$\sin z$의 영점 개수 세기"로 바로 끝나요.`},
      {t:'값', b:R`$\frac{\cos z}{\sin z}=\frac{f'}{f}$ ($f=\sin z$)이므로 편각원리에 의하여 $\frac1{2\pi i}\oint\frac{f'}f=Z-P=3-0=3$이다. 따라서 답은 ⑤이다.`}
    ]},
    {name:'유수 직접', steps:[
      {t:'유수', b:R`$z=k\pi$에서 $\frac{\cos z}{\sin z}$의 유수는 $\frac{\cos k\pi}{(\sin z)'|_{k\pi}}=\frac{\cos k\pi}{\cos k\pi}=1$이고, $C$ 안에 이러한 극이 3개 있으므로 값은 3이다.`}
    ]}
  ],
  answer:R`⑤ $3$`,
  check:[R`$\sin z$의 영점은 실수 $k\pi$뿐 ($\sin(x+iy)=0$ ⇒ $y=0$).`, R`$2\pi\approx6.28>5$라 $\pm2\pi$는 밖.`],
  traps:[R`원점 하나만 세서 ③을 고르는 실수.`]
},

// ═══════════════════════════════════════
'2012a29': {
  isNew:true, year:2012, type:'1차', cat:'entire', pts:2, kind:'객관식',
  title:R`[1차 29번] 단위원판에서 연속함수가 해석적이기 위한 필요충분조건`,
  problem:R`(2012학년도 1차 29번) 복소평면에서 영역 $D=\{z\in\mathbb C\mid|z|<1\}$에 대하여 연속함수 $f:D\to\mathbb C$가 해석적(analytic, holomorphic)이기 위한 필요충분조건을 <보기>에서 있는 대로 고른 것은?
<보기>
ㄱ. $D$에서 $f(z)$로 수렴하는 멱급수 $\sum_{n=0}^\infty a_nz^n$이 존재한다.
ㄴ. $D$에 포함되는 모든 단순닫힌경로(단순폐곡선, simple closed contour) $C$에 대하여 $\int_Cf(z)dz=0$이다.
ㄷ. $D$에서 $\frac{dF}{dz}=f$를 만족하는 해석함수 $F$가 존재한다.
① ㄱ　② ㄱ, ㄴ　③ ㄱ, ㄷ　④ ㄴ, ㄷ　⑤ ㄱ, ㄴ, ㄷ`,
  idea: R`ㄱ 테일러 정리(원판 전체에서 수렴) ↔ 멱급수의 합은 해석. ㄴ 코시–구르사 ↔ 모레라. ㄷ 원판(단순연결)이라 원시함수 존재 ↔ 해석함수의 도함수는 해석. 모두 필요충분 → ⑤.`,
  flow:[
    {k:'thm',  t:'ㄱ: 해석 ⇒ 테일러 급수가 D 전체에서 수렴 / 멱급수 ⇒ 해석', d:''},
    {k:'thm',  t:'ㄴ: 코시–구르사(⇒) / 모레라(⇐, f 연속)', d:''},
    {k:'thm',  t:'ㄷ: 단순연결 ⇒ 원시함수 / F 해석 ⇒ F′ = f 해석', d:''},
    {k:'goal', t:'⑤ ㄱ, ㄴ, ㄷ', d:''}
  ],
  concepts:[C.morera, C.cauchy],
  methods:[
    {name:'양방향 확인', steps:[
      {t:'ㄱ', b:R`ㄱ: $f$가 $|z|<1$에서 해석적이면 0을 중심으로 하는 테일러 급수의 수렴반경은 1 이상이므로 $D$에서 $f$로 수렴한다. 역으로 거듭제곱급수는 수렴원 안에서 해석적이다. 따라서 ㄱ은 필요충분조건이다.`},
      {t:'ㄴ', b:R`ㄴ: 원판은 단순연결이므로 $f$가 해석적이면 코시–구르사 정리에 의하여 적분은 0이다. 역으로 $f$가 연속이고 모든 닫힌곡선 위의 적분이 0이면 모레라 정리에 의하여 $f$는 해석적이다. 따라서 ㄴ도 필요충분조건이다.`,
       why:R`문제에서 $f$가 "연속"이라고 준 이유가 모레라 정리의 가정이기 때문이에요.`},
      {t:'ㄷ', b:R`ㄷ: $f$가 해석적이면 ㄴ에 의하여 적분이 경로에 무관하므로 $F(z)=\int_0^zf$가 원시함수이다. 역으로 $F$가 해석적이면 해석함수는 무한 번 미분가능하므로 $f=F'$도 해석적이다. 따라서 ㄱ, ㄴ, ㄷ 모두 필요충분조건이고 답은 ⑤이다.`}
    ]}
  ],
  answer:R`⑤ ㄱ, ㄴ, ㄷ`,
  check:[R`영역이 원판(단순연결)이라 ㄴ⇒, ㄷ⇒가 성립. 구멍 뚫린 영역이면 깨져요(예: $\frac1z$).`, R`ㄴ의 ⇐는 $f$ 연속이 필요(모레라).`],
  traps:[R`ㄴ을 "코시 정리의 결론일 뿐 역은 아니다"라고 빼면 ③. 모레라 정리가 역이에요.`]
},

// ═══════════════════════════════════════
'2013a27': {
  isNew:true, year:2013, type:'1차', cat:'entire', pts:1.5, kind:'객관식',
  title:R`[1차 27번] $f=(x^3-2axy-bxy^2)+i(2x^2-ay^2+bx^2y-y^3)$ 정함수 → $a^2+b^2$`,
  problem:R`(2013학년도 1차 27번) 두 실수 $a$와 $b$에 대하여 복소함수
$$f(x+iy)=(x^3-2axy-bxy^2)+i(2x^2-ay^2+bx^2y-y^3)\quad(x,y\text{는 실수})$$가 정함수(entire function)일 때, $a^2+b^2$의 값은? [1.5점]
① 10　② 13　③ 17　④ 18　⑤ 20`,
  idea: R`$u_x=3x^2-2ay-by^2$, $v_y=-2ay+bx^2-3y^2$ → $b=3$. $u_y=-2ax-2bxy$, $-v_x=-4x-2bxy$ → $a=2$. $a^2+b^2=13$ ②. ($f=z^3+2iz^2$)`,
  flow:[
    {k:'thm',  t:'정함수 ⇔ CR: uₓ = v_y, u_y = −vₓ', d:''},
    {k:'calc', t:'3x² − 2ay − by² = bx² − 2ay − 3y² → b = 3', d:''},
    {k:'calc', t:'−2ax − 2bxy = −4x − 2bxy → a = 2', d:''},
    {k:'goal', t:'a² + b² = 13 → ②', d:''}
  ],
  concepts:[C.cr],
  methods:[
    {name:'CR 계수 비교', steps:[
      {t:R`$u_x=v_y$`, b:R`코시–리만 방정식 $u_x=v_y$에서 $3x^2-2ay-by^2=bx^2-2ay-3y^2$이다. $x^2$의 계수를 비교하면 $b=3$이고, $y^2$의 계수도 $b=3$으로 일치한다.`},
      {t:R`$u_y=-v_x$`, b:R`$u_y=-v_x$에서 $-2ax-2bxy=-(4x+2bxy)$이므로 $a=2$이다. 따라서 $a^2+b^2=4+9=13$이고 답은 ②이다.`,
       why:R`CR 두 식을 같은 단항식끼리 비교하면 미지수가 바로 나와요. 두 식 모두 확인해야 모순이 없는지 알 수 있어요.`}
    ]},
    {name:'닫힌 꼴 검산', steps:[
      {t:R`$f(z)$`, b:R`(검산) $y=0$을 대입하면 $f(x)=x^3+2ix^2$이므로 항등정리에 의하여 $f=z^3+2iz^2$이다. 이 함수의 실수부는 $x^3-3xy^2-4xy$이므로 $2a=4$, $b=3$이다.`}
    ]}
  ],
  answer:R`② $13$`,
  check:[R`$b=3$은 $u_x=v_y$의 $x^2$항과 $y^2$항 두 곳에서 일치 확인.`, R`$y=0$ 대입 지름길로 30초 검산.`],
  traps:[R`$u_y=-v_x$의 부호를 놓치면 $a=-2$가 나오지만 제곱이라 답은 같아요(그래도 부호는 정확히).`]
},

// ═══════════════════════════════════════
'2013a28': {
  isNew:true, year:2013, type:'1차', cat:'series', pts:2.5, kind:'객관식',
  title:R`[1차 28번] "모든 $w$에 대해 $f(z_n)\to w$인 $z_n\to0$ 존재"인 고립특이점 — 진성 특이점 고르기`,
  problem:R`(2013학년도 1차 28번) [조건]을 만족시키는 고립특이점(isolated singularity) $z=0$을 갖는 복소함수만을 <보기>에서 있는 대로 고른 것은? [2.5점]
[조건] 임의의 $w\in\mathbb C$에 대하여 $\lim_{n\to\infty}z_n=0$이고 $\lim_{n\to\infty}f(z_n)=w$인 수열 $\{z_n\}$이 존재한다.
<보기>
ㄱ. $f(z)=z\sin\frac1z$　ㄴ. $f(z)=\frac{\sin z}{e^z-1}$　ㄷ. $f(z)=\frac1{\sin z}$
① ㄱ　② ㄴ　③ ㄱ, ㄴ　④ ㄱ, ㄷ　⑤ ㄴ, ㄷ`,
  idea: R`[조건] ⇔ 진성 특이점 (카소라티–바이어슈트라스; 제거가능이면 극한 하나뿐, 극이면 $\infty$로 감). ㄱ 진성 ✓, ㄴ $\to1$ 제거가능, ㄷ 단순극. ①`,
  flow:[
    {k:'thm',  t:'제거가능: f → L 하나 / 극: |f| → ∞', d:'조건 불만족'},
    {k:'thm',  t:'진성: 카소라티–바이어슈트라스 → 조건 만족', d:''},
    {k:'calc', t:'ㄱ z sin(1/z) = 1 − 1/(3! z²) + … : 진성', d:''},
    {k:'calc', t:'ㄴ → 1 (제거가능), ㄷ 단순극', d:''},
    {k:'goal', t:'① ㄱ', d:''}
  ],
  concepts:[C.singtype],
  methods:[
    {name:'특이점 분류', steps:[
      {t:'조건의 의미', b:R`고립특이점이 제거가능이면 $f(z_n)$은 한 값으로 수렴하고, 극이면 $|f(z_n)|\to\infty$이므로 모든 $w$에 대하여 조건을 만족할 수 없다. 진성 특이점이면 카소라티–바이어슈트라스 정리에 의하여 0의 구멍 난 근방의 상이 조밀하므로, $|z_n|<\frac1n$이고 $|f(z_n)-w|<\frac1n$인 $z_n$을 택할 수 있다. 따라서 조건은 $z=0$이 진성 특이점인 것과 동치이다.`,
       why:R`조건 문장을 "어떤 특이점인가"로 번역하는 게 핵심이에요. 세 종류 중 진성만 남아요.`},
      {t:'ㄱ', b:R`ㄱ: $z\sin\frac1z=z\left(\frac1z-\frac1{3!z^3}+\cdots\right)=1-\frac1{6z^2}+\cdots$이므로 음의 차수 항이 무한히 많다. 따라서 $z=0$은 진성 특이점이고 조건을 만족한다.`},
      {t:'ㄴ, ㄷ', b:R`ㄴ: $\frac{\sin z}{e^z-1}=\frac{z-\cdots}{z+\cdots}\to1$이므로 $z=0$은 제거가능 특이점이다. ㄷ: $z=0$은 $\sin z$의 단순 영점이므로 $\frac1{\sin z}$의 단순극이다. 따라서 답은 ①이다.`}
    ]}
  ],
  answer:R`① ㄱ`,
  check:[R`ㄱ은 $z$가 곱해져 있어도 로랑 급수에 음의 차수가 무한히 남아요.`, R`ㄴ은 분자·분모 모두 단순 영점 → 비가 유한.`],
  traps:[R`ㄱ에서 "$|z\sin\frac1z|\le|z|$"로 착각하면 안 돼요. 복소수에서 $\sin$은 유계가 아니에요($\frac1z$가 허수축으로 가면 폭발).`]
}

};
})();
