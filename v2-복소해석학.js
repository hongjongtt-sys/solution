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
};

window.V2['복소해석학'] = {

// ═══════════════════════════════════════
'2027b11': {
  isNew:true, year:2027, type:'전공B', cat:'entire', pts:4,
  kind:'서술형',
  title:R`$f=1+\sum c_nz^n$, $\frac{M(r)}{r^4}\to0$: $c_4$, 실계수 $f(4i)=0$일 때 $\oint_C\frac{f'}fdz$`,
  problem:R`정함수(전해석함수, entire function) $f(z)=1+\sum_{n=1}^\infty c_nz^n$이
$$\lim_{r\to\infty}\frac1{r^4}\max\{|f(z)|:|z|=r\}=0$$
을 만족시킨다. $c_4$의 값을 풀이 과정과 함께 쓰시오. 또한 모든 $n$에 대하여 $c_n$은 실수이고 $f(4i)=0$일 때, $\displaystyle\int_C\frac{f'(z)}{f(z)}dz$의 값을 풀이 과정과 함께 쓰시오. (단, $C$는 복소평면에서 중심이 $1-3i$이고 반지름의 길이가 2인 원을 시계반대방향으로 한 바퀴 도는 곡선이다.) [4점]`,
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
      {t:R`$c_4$`, b:R`$|c_n|\le\frac{M(r)}{r^n}=\frac{M(r)}{r^4}\cdot\frac1{r^{n-4}}$. $n\ge4$이면 $r\to\infty$에서 $\to0$ → $c_n=0$. 특히 $c_4=0$.`,
       why:R`"최댓값이 $r^4$보다 느리게 자란다"는 건 4차 이상 항이 없다는 뜻이에요. 정함수가 다항식으로 줄어드는 순간이라 리우빌 정리의 확장판이에요.`},
      {t:'근', b:R`$f$는 3차 이하 실계수 다항식, $f(0)=1\neq0$. $f(4i)=0$ → $f(-4i)=0$ → $(z^2+16)\mid f$. 차수 ≤ 3이므로 남은 근은 많아야 하나이고 실수.`},
      {t:'원 안의 근', b:R`$C$: 중심 $1-3i$, 반지름 2.
$|-4i-(1-3i)|=|-1-i|=\sqrt2<2$ → 안. $|4i-(1-3i)|=|-1+7i|>2$ → 밖. 실수 $x$: $|x-(1-3i)|\ge3>2$ → 밖.`},
      {t:'적분', b:R`편각 원리(정함수라 극 없음): $\int_C\frac{f'}fdz=2\pi i\times1=2\pi i$.`}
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
$$\frac{\partial u}{\partial x}\frac{\partial v}{\partial y}-\frac{\partial u}{\partial y}\frac{\partial v}{\partial x}>(u(x,-y))^2+(v(x,-y))^2$$
일 때, $\dfrac{f'(1-i)}{f(1+i)}$의 값을 풀이 과정과 함께 쓰시오. (단, $\bar z$는 $z$의 켤레복소수이다.) [4점]`,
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
      {t:R`$g$ 정함수`, b:R`$f(z)=\sum a_nz^n$ (모든 $z$에서 수렴) → $g(z)=\overline{f(\bar z)}=\sum\overline{a_n}z^n$도 모든 $z$에서 수렴하는 거듭제곱급수 → 정함수. (또는 $g=U+iV$, $U(x,y)=u(x,-y)$, $V=-v(x,-y)$가 코시–리만을 만족함을 확인.)`},
      {t:'부등식 해석', b:R`코시–리만 $u_x=v_y$, $u_y=-v_x$ → 좌변 $=u_x^2+v_x^2=|f'(z)|^2$. 우변 $=|f(\bar z)|^2=|g(z)|^2$. 즉 $|g(z)|<|f'(z)|$.`},
      {t:'상수', b:R`$|f'(z)|>|g(z)|\ge0$이라 $f'$은 영점이 없음 → $h=\frac g{f'}$ 정함수, $|h|<1$ → 리우빌로 상수 $c$. $g(i)=\overline{f(\bar i)}=\overline{f(-i)}=1$, $f'(i)=\pi$ → $c=\frac1\pi$.`,
       why:R`"한 정함수가 다른 정함수보다 항상 작다"는 조건은 비율을 만들어 리우빌을 쓰라는 신호예요.`},
      {t:'미분방정식', b:R`$g=cf'$을 미분: $g'(z)=\overline{f'(\bar z)}=cf''(z)$. 또 $f(z)=\overline{g(\bar z)}=\bar c\,\overline{f'(\bar z)}=\bar c\cdot cf''(z)=\frac1{\pi^2}f''(z)$.
→ $f''=\pi^2f$ → $f=Ae^{\pi z}+Be^{-\pi z}$.`},
      {t:'상수 결정', b:R`$f'(i)=\pi(Ae^{i\pi}-Be^{-i\pi})=\pi(-A+B)=\pi$ → $B-A=1$. $f(-i)=Ae^{-i\pi}+Be^{i\pi}=-(A+B)=1$ → $A+B=-1$. → $A=-1$, $B=0$. $f(z)=-e^{\pi z}$.`},
      {t:'답', b:R`$\frac{f'(1-i)}{f(1+i)}=\frac{-\pi e^{\pi-\pi i}}{-e^{\pi+\pi i}}=\pi e^{-2\pi i}=\pi$.`}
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
      {t:'대입', b:R`$z=2(\cos\theta+i\sin\theta)$, $\frac1z=\frac12(\cos\theta-i\sin\theta)$ → $z+\frac1z=\frac52\cos\theta+\frac32i\sin\theta$.`},
      {t:'크기', b:R`$|f|=\frac12\sqrt{\frac{25}4\cos^2\theta+\frac94\sin^2\theta}=\frac14\sqrt{9+16\cos^2\theta}$ → $\cos^2\theta=1$일 때 $\frac54$, $0$일 때 $\frac34$.`,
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
      {t:'f의 모양', b:R`$g=f+z^2$은 정함수, $|g|\ge3$ → 영점 없음 → $\frac1g$ 정함수, $\left|\frac1g\right|\le\frac13$ → 상수. 따라서 $f(z)=c-z^2$, $|c|\ge3$.`},
      {t:'조건 정리', b:R`$|f(2)|=|c-4|=3$, $|f(i)|=|c+1|$. $c$는 원 $|c-4|=3$ 위이면서 $|c|\ge3$.`},
      {t:'허용 호', b:R`두 원 $|c-4|=3$, $|c|=3$의 교점: $x^2+y^2=9$, $(x-4)^2+y^2=9$ → $x=2$, $y=\pm\sqrt5$. $|c|\ge3$인 부분은 $\mathrm{Re}\,c\ge2$인 호(0 쪽 호 $c=1$ 근처는 $|c|<3$이라 제외).`},
      {t:'최솟값', b:R`$|c+1|$은 $c$와 $-1$ 사이의 거리. 허용 호 위에서 $-1$에 가장 가까운 점은 호의 끝점 $c=2\pm\sqrt5i$ → $|3\pm\sqrt5i|=\sqrt{9+5}=\sqrt{14}$.`,
       why:R`원 위에서 $-1$과의 거리는 $c=1$(가장 가까움)에서 $c=7$(가장 멂)으로 갈수록 커져요. $c=1$ 근처가 잘려 나갔으니 최소는 잘린 경계(끝점)에서 나와요.`}
    ]},
    {name:'수치 확인', steps:[
      {t:'검산', b:R`$c=2+\sqrt5i$: $|c|=3$ ✓, $|c-4|=|-2+\sqrt5i|=3$ ✓, $|c+1|=\sqrt{14}\approx3.742$. 원 전체를 훑은 수치 계산에서도 허용 범위의 최솟값 $3.7417$ ✓.`}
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
      {t:'비율 함수', b:R`$e^z-1=0$ ⟺ $z=2k\pi i$. 그 외 점에서 $g(z)=\frac{f(z)}{e^z-1}$은 해석적이고 $|g|\le1$.`},
      {t:'정함수로', b:R`각 $2k\pi i$의 구멍 난 근방에서 $g$는 유계 → 정리로 극한값으로 채우면 해석적 → $g$는 정함수, $|g|\le1$ → 리우빌로 상수 $c$.`,
       why:R`$e^z-1$의 영점에서는 부등식 때문에 $f$도 0이에요. 그래서 나눠도 폭발하지 않고 "구멍"만 생기는데, 주어진 정리가 그 구멍을 메워 줘요.`},
      {t:'답', b:R`$f=c(e^z-1)$, $f(1)=c(e-1)=1$ → $c=\frac1{e-1}$. $f'(z)=ce^z$ → $f'(0)=\frac1{e-1}$.`}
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
$$|f(z)|\le1+\ln\left(\frac{1+|z|}{2|z|}\right)$$
를 만족시킨다. $z=0$은 함수 $f(z)$의 제거 가능 특이점(없앨 수 있는 특이점, removable singular point)임을 보이고, $f\left(\frac12\right)=1$일 때 $f\left(\frac{1+i}3\right)$의 값을 풀이 과정과 함께 쓰시오. [4점]`,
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
      {t:'제거가능', b:R`$|z|\,|f(z)|\le|z|+|z|\ln\frac{1+|z|}2+|z|\ln\frac1{|z|}$. $z\to0$이면 첫 두 항 $\to0$, $r\ln\frac1r\to0$ → $\lim zf(z)=0$ → $z=0$은 제거가능 특이점(극이나 진성 특이점이면 $zf(z)\to0$일 수 없음).`,
       why:R`$\ln\frac1{|z|}$은 0 근처에서 무한대로 가지만 아주 천천히 가요. $|z|$를 곱하면 0으로 눌려서, $f$가 $\frac1z$보다 느리게 커진다는 뜻이 돼요.`},
      {t:R`$|f|\le1$`, b:R`$f(0)$을 채운 $f$는 $|z|<1$에서 해석. $|z|<r<1$이면 최대 절댓값 원리로 $|f(z)|\le\max_{|w|=r}|f(w)|\le1+\ln\frac{1+r}{2r}$. $r\to1^-$이면 우변 $\to1+\ln1=1$ → $|f(z)|\le1$.`},
      {t:'상수', b:R`$|f(\frac12)|=1$은 내부 점에서 최댓값 → $f$ 상수 → $f\equiv f(\frac12)=1$. 따라서 $f\left(\frac{1+i}3\right)=1$.`}
    ]}
  ],
  answer:R`$\lim_{z\to0}zf(z)=0$이므로 제거가능; $f\equiv1$, $f\left(\frac{1+i}3\right)=1$`,
  half:[R`**$|zf(z)|\to0$ → 제거가능 특이점**.`, R`**$r\to1$에서 상한 1 → 최대 절댓값 원리 → $f\equiv1$**.`],
  traps:[R`$|z|=1$은 정의역 밖이라 바로 대입할 수 없어요. $r<1$에서 쓰고 $r\to1$ 극한을 취해야 해요.`]
}

};
})();
