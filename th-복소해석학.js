// 이론서 보강 — 복소해석학
(function(){
const R = String.raw;
window.THX = window.THX || {};
window.THX['복소해석학'] = {
home:{ cr:'entire/harm' },
merge:{ argp:'argprin' },
more:{
  resthm:{ways:[
    {n:'단순극점', f:R`$\mathrm{Res}_{a}f=\lim_{z\to a}(z-a)f(z)$`, w:''},
    {n:R`$\frac{g}{h}$ 꼴 단순극점`, f:R`$h(a)=0$, $h'(a)\ne0$, $g(a)\ne0$ ⇒ $\mathrm{Res}=\dfrac{g(a)}{h'(a)}$`, w:R`$\frac1{z^4+1}$, $\cot z$ 등.`},
    {n:R`$m$위 극점`, f:R`$\mathrm{Res}=\dfrac1{(m-1)!}\lim_{z\to a}\dfrac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf(z)\right]$`, w:''},
    {n:'로랑 전개', f:R`$z^{-1}$항의 계수 $c_{-1}$`, w:R`진성 특이점($e^{1/z}$ 꼴)은 이것뿐.`},
    {n:'무한대 유수', f:R`$\sum_{\text{유한}}\mathrm{Res}+\mathrm{Res}_\infty=0$, $\mathrm{Res}_\infty f=-\mathrm{Res}_0\frac1{z^2}f\left(\frac1z\right)$`, w:R`곡선 안 극점이 많을 때 바깥 하나로 계산.`}
  ]},
  singtype:{ways:[
    {n:'제거가능', f:R`$\lim_{z\to a}f$ 존재 ⇔ 근방에서 유계 ⇔ 로랑 주부 없음`, w:''},
    {n:R`$m$위 극점`, f:R`$|f|\to\infty$ ⇔ 주부가 유한 ($z^{-m}$까지)`, w:R`$f=\frac{g}{(z-a)^m}$, $g(a)\ne0$.`},
    {n:'진성', f:R`주부가 무한 ⇔ 극한도 $\infty$도 아님 (카소라티–바이어슈트라스: 상이 조밀)`, w:R`$e^{1/z}$, $\sin\frac1z$.`}
  ]},
  harmconj:{ways:[
    {n:'코시–리만 적분', f:R`$v_y=u_x$를 $y$로 적분 후 $v_x=-u_y$로 $x$만의 함수 결정`, w:''},
    {n:'밀른–톰슨', f:R`$f'(z)=u_x(z,0)-iu_y(z,0)$ → 적분`, w:R`$f(z)$의 닫힌 꼴이 바로 나옴.`},
    {n:'극좌표', f:R`$u_r=\frac1rv_\theta$, $v_r=-\frac1ru_\theta$`, w:R`$\ln r$, $r^n\cos n\theta$ 꼴.`},
    {n:'알려진 실수부', f:R`$\mathrm{Re}(z^n)$, $\mathrm{Re}(e^z)$, $\ln|z|$ 등과 맞춰 보기`, w:''}
  ]},
  rouche:{ways:[
    {n:'루셰', f:R`$C$ 위에서 $|g|<|f|$ ⇒ $f$와 $f+g$의 $C$ 안 영점 수 같음`, w:R`가장 큰 항을 $f$로.`},
    {n:'고리 영역', f:R`$r<|z|<R$ 안 영점 수 = $|z|<R$ 개수 − $|z|\le r$ 개수`, w:''},
    {n:'편각원리', f:R`$\frac1{2\pi i}\oint\frac{f'}f=Z-P$`, w:''}
  ]},
  mobius:{ways:[
    {n:'세 점 결정 (교차비)', f:R`$\dfrac{(w-w_1)(w_2-w_3)}{(w-w_3)(w_2-w_1)}=\dfrac{(z-z_1)(z_2-z_3)}{(z-z_3)(z_2-z_1)}$`, w:''},
    {n:'원판 → 원판', f:R`$w=e^{i\theta}\dfrac{z-a}{1-\bar az}$ ($|a|<1$)`, w:''},
    {n:'상반평면 → 원판', f:R`$w=\dfrac{z-i}{z+i}$`, w:''},
    {n:'성질', f:R`원·직선 → 원·직선, 대칭점 쌍 보존, $\infty\mapsto\frac ac$, $-\frac dc\mapsto\infty$`, w:''}
  ]}
},
add:{
'entire/liou':[
  {k:'fta', nk:true, name:'대수학의 기본정리 (리우빌로 증명)',
   easy:R`상수가 아닌 다항식이 근이 없다면 $\frac1p$가 유계인 정함수 → 상수 → 모순.`,
   formal:R`$\deg p\ge1$ ⇒ $\exists z_0$, $p(z_0)=0$.`,
   ex:R`$|z|\to\infty$에서 $|p(z)|\to\infty$이므로 $\frac1{p}$ 유계.`},
  {k:'identity', nk:true, name:'항등정리 (영점의 고립성)',
   easy:R`영역에서 해석적인 두 함수가 집적점을 갖는 집합 위에서 같으면 전체에서 같아요.`,
   formal:R`$f$ 해석, 영역 연결, $\{f=0\}$이 집적점을 가지면 $f\equiv0$.`,
   ex:R`$f(\frac1n)=\frac1{n^2}$ ($n\in\mathbb N$)인 해석함수(원판) ⇒ $f(z)=z^2$.`},
  {k:'schwarz', nk:true, name:'슈바르츠 보조정리',
   easy:R`단위원판을 자기 자신으로 보내고 $0$을 $0$으로 보내면, 원점에서 멀어지지 않아요.`,
   formal:R`$f:\mathbb D\to\mathbb D$ 해석, $f(0)=0$ ⇒ $|f(z)|\le|z|$, $|f'(0)|\le1$. 등호 ⇔ $f(z)=e^{i\theta}z$.`,
   ex:R`$|f(\frac12)|\le\frac12$.`}
],
'entire/anal':[
  {k:'cif', name:'코시 적분 공식 (도함수 포함)',
   easy:R`해석함수의 값과 도함수는 둘레 위 값의 적분으로 정해져요. 분모가 $(z-a)^{n+1}$인 선적분에 바로 써요.`,
   formal:R`$f^{(n)}(a)=\dfrac{n!}{2\pi i}\oint_C\dfrac{f(z)}{(z-a)^{n+1}}dz$ ($a$는 $C$ 안).`,
   ex:R`$\oint_{|z|=1}\frac{e^z}{z^3}dz=\frac{2\pi i}{2!}e^0=\pi i$.`},
  {k:'branch', nk:true, name:R`다가함수의 분지: $\log z$, $z^{1/2}$, $z^a$`,
   easy:R`$\log z$는 $2\pi i$만큼 값이 여러 개. 주치를 정하면 음의 실축에서 끊겨요.`,
   formal:R`$\mathrm{Log}\,z=\ln|z|+i\,\mathrm{Arg}\,z$ ($-\pi<\mathrm{Arg}\le\pi$), $z^a=e^{a\log z}$.`,
   ex:R`$i^i=e^{i\log i}=e^{-\pi/2-2k\pi}$ (주치 $e^{-\pi/2}$).`}
],
'residue/res':[
  {k:'multiconn', nk:true, name:'다중연결영역에서의 경로적분 (변형 정리)',
   easy:R`구멍이 여러 개 뚫린 영역에서는, 바깥 경로의 적분이 안쪽 구멍들을 각각 도는 적분의 합과 같아요.`,
   formal:R`$C$가 양의 방향 단순 닫힌 경로, $C_1,\dots,C_n$이 $C$ 내부에서 서로 겹치지 않는 양의 방향 단순 닫힌 경로이고, $f$가 $C$와 $C_k$들 사이의 영역과 그 경계에서 해석적이면 $\displaystyle\oint_Cf\,dz=\sum_{k=1}^n\oint_{C_k}f\,dz.$ 증명: 경로들을 선분으로 이어 단순연결영역 둘로 나누고 각각에 코시-구르사 정리 → 이은 선분의 적분은 왕복으로 상쇄.`,
   ex:R`$\oint_{|z|=3}\frac{dz}{z(z-1)}=\oint_{|z|=\frac12}+\oint_{|z-1|=\frac12}=2\pi i(-1)+2\pi i(1)=0$.`,
   tip:R`특이점을 작은 원으로 감싸 바깥 경로를 줄여 가는 사고가 유수정리의 출발점. 증명 과정·아이디어·계산 모두 중요.`},
  {k:'realint', name:'유수로 실적분 구하기: 유형 모음',
   easy:R`실적분을 복소 선적분으로 바꾸고 유수로 계산해요. 유형마다 쓰는 경로가 정해져 있어요.`,
   ways:[
    {n:R`$\int_0^{2\pi}R(\cos\theta,\sin\theta)d\theta$`, f:R`$z=e^{i\theta}$: $\cos\theta=\frac{z+z^{-1}}2$, $d\theta=\frac{dz}{iz}$, 단위원 안 유수`, w:''},
    {n:R`$\int_{-\infty}^\infty\frac{P}{Q}dx$`, f:R`$\deg Q\ge\deg P+2$: $2\pi i\sum_{\mathrm{Im}>0}\mathrm{Res}$`, w:'큰 반원 적분 → 0.'},
    {n:R`$\int_{-\infty}^\infty\frac PQe^{iax}dx$`, f:R`$a>0$, $\deg Q\ge\deg P+1$: 조던 보조정리로 같은 공식`, w:R`$\cos$, $\sin$은 실수부·허수부.`},
    {n:'실축 위 단순극점', f:R`작은 반원 우회 → 주치값 $=2\pi i\sum_{\mathrm{Im}>0}+\pi i\sum_{\text{실축}}$`, w:R`$\int_{-\infty}^{\infty}\frac{\sin x}xdx=\pi$.`},
    {n:'열쇠구멍 경로', f:R`$\int_0^\infty\frac{x^{a-1}}{1+x}dx=\dfrac{\pi}{\sin\pi a}$ $(0<a<1)$`, w:R`$x^a$, $\ln x$가 든 적분.`}
   ]}
],
'series/laurent':[
  {k:'laurentways', nk:true, name:'로랑 급수 구하는 방법 모음',
   easy:R`어느 고리 영역에서 전개하는지가 핵심. 영역마다 급수가 달라요.`,
   ways:[
    {n:'부분분수 + 등비급수', f:R`$\frac1{z-b}=-\frac1b\sum\left(\frac zb\right)^n$ ($|z|<|b|$), $=\frac1z\sum\left(\frac bz\right)^n$ ($|z|>|b|$)`, w:R`$\frac1{(z-1)(z-2)}$: $|z|<1$, $1<|z|<2$, $|z|>2$ 세 가지.`},
    {n:'알려진 급수 대입', f:R`$e^{1/z}=\sum\frac1{n!z^n}$, $\frac{\sin z}{z^3}$ 등`, w:''},
    {n:'중심 이동', f:R`$w=z-a$로 바꿔 $w$의 급수로`, w:''},
    {n:'나눗셈·곱', f:R`$\frac1{\sin z}=\frac1z\cdot\frac1{1-z^2/6+\cdots}$`, w:'처음 몇 항만 필요할 때.'}
   ]}
],
'series/mobius':[
  {k:'conformal', nk:true, name:'등각사상 기본: 거듭제곱·지수 사상',
   easy:R`$f'\ne0$인 해석함수는 각을 보존해요. 부채꼴·띠 영역을 반평면으로 펴는 데 써요.`,
   formal:R`$w=z^n$: 각 $\frac\pi n$인 부채꼴 → 상반평면. $w=e^z$: 띠 $0<\mathrm{Im}z<\pi$ → 상반평면.`,
   ex:R`1사분면 → 상반평면: $w=z^2$.`}
]
}
};
})();
