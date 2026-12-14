/* Simulations for Units VI and VII. Uses helpers H from sims.js. */
{
const S=window.SIMS,H=window.H;
const ln=(x,pts,c,w=3,d)=>{x.strokeStyle=c;x.lineWidth=w;x.setLineDash(d||[]);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.setLineDash([])};
const arr=(x,x1,y1,x2,y2,c,w=3)=>{ln(x,[[x1,y1],[x2,y2]],c,w);const a=Math.atan2(y2-y1,x2-x1),h=10;x.fillStyle=c;x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4));x.lineTo(x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4));x.fill()};
const ax=(x,l,t,r,b,xl,yl)=>{ln(x,[[l,t],[l,b],[r,b]],H.ink(),1.5);if(xl)T(x,xl,r,b+16,12,'right');if(yl)T(x,yl,l+4,t+4,12)};
const T=H.txt,F=H.fmt,HOT='#e8432e',COLD='#2f7fd6',OK='#2e9e5b',SUN='#f39237',GR='#8a939b';

/* 6.1 unit cells */
S.crystal=el=>{const c=H.cv(el,290,'A rotating cubic unit cell with its atoms: simple cubic, body-centred or face-centred');
 const D={SC:{n:1,cn:6,apf:0.52,r:'a/2',pts:[]},BCC:{n:2,cn:8,apf:0.68,r:'√3a/4',pts:[[0,0,0]]},FCC:{n:4,cn:12,apf:0.74,r:'√2a/4',pts:[[0,0,-1],[0,0,1],[0,-1,0],[0,1,0],[-1,0,0],[1,0,0]]}},K=['SC','BCC','FCC'];
 const v=H.ui(el,[['k','Cell type (0 SC, 1 BCC, 2 FCC)',0,2,1,1,a=>K[a]]],v=>{const d=D[K[v.k]];return `<b>${K[v.k]}</b>: atoms per cell = <b>${d.n}</b>, coordination number = <b>${d.cn}</b>, packing factor = <b>${d.apf}</b>, r = ${d.r}<br>${K[v.k]=='BCC'?'α-iron, Cr, Mo, W':K[v.k]=='FCC'?'γ-iron, Al, Cu, Ni, Ag, Au, Pb':'only polonium'} · HCP: 6 atoms, CN 12, APF 0.74 (Zn, Mg, Ti)`});
 return dt=>{const [x,w,h]=H.fit(c),s=Math.min(w,h)*.27,cx=w/2,cy=h/2,a=H.time()*.5,P=(X,Y,Z)=>{const x1=X*Math.cos(a)-Z*Math.sin(a),z1=X*Math.sin(a)+Z*Math.cos(a),y1=Y*Math.cos(.45)-z1*Math.sin(.45),z2=Y*Math.sin(.45)+z1*Math.cos(.45);return [cx+x1*s,cy+y1*s,z2]};
  const cr=[];for(const X of[-1,1])for(const Y of[-1,1])for(const Z of[-1,1])cr.push([X,Y,Z]);
  cr.forEach(p=>cr.forEach(q=>{const d=Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2]);if(d==2){const A=P(...p),B=P(...q);ln(x,[[A[0],A[1]],[B[0],B[1]]],GR,1.5)}}));
  const at=cr.map(p=>[...P(...p),COLD]).concat(D[K[v.k]].pts.map(p=>[...P(...p),HOT]));at.sort((m,n)=>m[2]-n[2]).forEach(p=>H.dot(x,p[0],p[1],v.k==2?11:13,p[3]))}};

/* 6.3 lever rule on a simple isomorphous diagram */
S.lever=el=>{const c=H.cv(el,290,'Binary isomorphous phase diagram with a tie line: the lever rule gives the amounts of liquid and solid');
 const v=H.ui(el,[['c','Alloy composition (% B)',5,95,1,40,a=>a+'%'],['t','Temperature (% of range)',5,95,1,50,a=>a+'%']],v=>{const T=v.t/100,cL=100*(1-T)**0.8*0.0+100*(1-T),cS=100*(1-T)*0.55;const L=Math.min(100,Math.max(0,cL)),Sc=Math.min(100,Math.max(0,cS));v.L=L;v.S=Sc;
  if(v.c<=Sc)return `Below the solidus: all <b>solid (α)</b>.`;if(v.c>=L)return `Above the liquidus: all <b>liquid</b>.`;const fL=(v.c-Sc)/(L-Sc);return `Two-phase region. Tie line: solid has ${F(Sc)}% B, liquid has ${F(L)}% B.<br>Lever rule: liquid fraction = (C₀ − C<sub>S</sub>)/(C<sub>L</sub> − C<sub>S</sub>) = <b>${F(fL*100)}%</b>, solid = <b>${F(100-fL*100)}%</b>`});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=20,r=w-20,b=h-30;ax(x,l,t,r,b,'% B','T');const X=p=>l+(r-l)*p/100,Y=f=>b-(b-t)*f;const liq=[],sol=[];for(let i=0;i<=40;i++){const f=i/40;liq.push([X(100*(1-f)),Y(f)]);sol.push([X(55*(1-f)),Y(f)])}
  ln(x,liq,HOT,3);ln(x,sol,COLD,3);T(x,'liquidus',X(70),Y(.34)-6,12,'left',HOT);T(x,'solidus',X(14),Y(.78)-6,12,'left',COLD);T(x,'L',X(88),Y(.8),14);T(x,'α',X(8),Y(.2),14);
  const y=Y(v.t/100);if(v.c>v.S&&v.c<v.L)ln(x,[[X(v.S),y],[X(v.L),y]],OK,2);H.dot(x,X(v.c),y,7,'#222')}};

/* 6.4 iron-carbon diagram (simplified) */
S.fec=el=>{const c=H.cv(el,320,'Simplified iron–iron carbide diagram showing eutectoid at 0.8% C, 727 °C and eutectic at 4.3% C, 1147 °C');
 const v=H.ui(el,[['c','Carbon %',0,6.67,0.05,0.8,a=>a+'%']],v=>{const C=v.c;let s;if(C<0.008)s='Pure iron / ferrite (BCC, soft).';else if(C<0.8)s=`<b>Hypo-eutectoid steel</b>: pro-eutectoid ferrite + pearlite. Pearlite ≈ ${F(C/0.8*100)}%, ferrite ≈ ${F(100-C/0.8*100)}%.`;else if(Math.abs(C-0.8)<0.03)s='<b>Eutectoid steel</b>: 100% pearlite (ferrite + cementite lamellae).';else if(C<=2.0)s=`<b>Hyper-eutectoid steel</b>: pearlite + pro-eutectoid cementite. Cementite ≈ ${F((C-0.8)/(6.67-0.8)*100)}%.`;else if(C<4.3)s='<b>Hypo-eutectic cast iron</b> (white CI if cooled fast): ledeburite + pearlite.';else if(Math.abs(C-4.3)<0.05)s='<b>Eutectic</b>: ledeburite (1147 °C).';else s='<b>Hyper-eutectic white cast iron</b>: primary cementite + ledeburite.';
  return s+'<br>Key points: eutectoid 0.8% C, 727 °C (γ → α + Fe₃C) · eutectic 4.3% C, 1147 °C (L → γ + Fe₃C) · peritectic 0.16% C, 1493 °C · max C in γ 2.0% (2.11%), in α 0.025% · Fe₃C has 6.67% C.'});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=16,r=w-16,b=h-26;ax(x,l,t,r,b,'% C','T °C');const X=C=>l+(r-l)*C/6.67,Y=Tc=>b-(b-t)*(Tc-500)/1150;
  ln(x,[[X(0),Y(1538)],[X(4.3),Y(1147)],[X(6.67),Y(1250)]],HOT,2.5);ln(x,[[X(2.0),Y(1147)],[X(6.67),Y(1147)]],'#555',2);ln(x,[[X(0),Y(912)],[X(0.8),Y(727)],[X(2.0),Y(1147)]],COLD,2.5);ln(x,[[X(0.025),Y(727)],[X(6.67),Y(727)]],'#555',2);ln(x,[[X(0),Y(1400)],[X(2.0),Y(1147)]],SUN,2);
  T(x,'L',X(3.2),Y(1450),14);T(x,'γ (austenite)',X(0.5),Y(1000),12);T(x,'α + Fe₃C',X(3),Y(620),12);T(x,'727',X(6.67)-24,Y(727)-4,11);T(x,'1147',X(6.67)-30,Y(1147)-4,11);T(x,'0.8',X(0.8)-6,b+14,11);T(x,'2.0',X(2)-6,b+14,11);T(x,'4.3',X(4.3)-6,b+14,11);
  ln(x,[[X(v.c),t],[X(v.c),b]],OK,2,[5,4])}};

/* 6.8/6.9 TTT diagram with cooling curves */
S.ttt=el=>{const c=H.cv(el,300,'TTT diagram of eutectoid steel with a cooling curve: fast cooling misses the nose and gives martensite');
 const v=H.ui(el,[['k','Cooling rate (log scale)',0,4,0.1,2,a=>['furnace','air','oil','water','brine'][Math.round(a)]||a]],v=>{const k=v.k;const p=k<0.8?'<b>Annealing</b> (furnace cool): coarse pearlite – softest.':k<1.6?'<b>Normalising</b> (air cool): fine pearlite – stronger, tougher.':k<2.6?'<b>Oil quench</b>: just touches the nose – pearlite + bainite + martensite (or martensite if cooling beats the critical rate).':'<b>Water/brine quench</b>: misses the nose → <b>martensite</b> (BCT, hardest, brittle) – then temper.';return p+'<br>Critical cooling rate = slowest rate that just misses the nose. Ms ≈ 220 °C, Mf ≈ −50 °C for eutectoid steel. Austempering → bainite; martempering → martensite with less distortion.'});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=16,r=w-16,b=h-26;ax(x,l,t,r,b,'log time','T');const X=lt=>l+(r-l)*(lt+1)/6,Y=Tc=>b-(b-t)*(Tc+50)/800;
  const sC=[],fC=[];for(let Tc=700;Tc>=230;Tc-=10){const n=Math.abs(Tc-540)/160;sC.push([X(0+1.6*n*n),Y(Tc)]);fC.push([X(1.3+1.6*n*n),Y(Tc)])}ln(x,sC,HOT,2.5);ln(x,fC,COLD,2.5);ln(x,[[l,Y(727)],[r,Y(727)]],'#999',1,[4,4]);ln(x,[[l,Y(220)],[r,Y(220)]],'#555',2);T(x,'Ms',r-24,Y(220)-4,12);T(x,'Mf',r-24,Y(-30)-4,12);ln(x,[[l,Y(-30)],[r,Y(-30)]],'#555',1);T(x,'P',X(2.2),Y(640),13);T(x,'B',X(2.8),Y(380),13);T(x,'727',l+2,Y(727)-4,11);
  const rate=Math.pow(10,2.2-v.k),cp=[];for(let lt=-1;lt<5;lt+=.05){const tt=10**lt,Tc=760-650*(1-Math.exp(-tt/rate));cp.push([X(lt),Y(Math.max(-40,Tc))])}ln(x,cp,OK,3)}};

/* 6.13 hardness tests */
S.hardness=el=>{const c=H.cv(el,250,'Brinell test: a hard ball pressed into the metal leaves a round dent; a bigger dent means a softer metal');
 const v=H.ui(el,[['P','Load P (kgf)',500,3000,250,3000,a=>a],['d','Dent diameter d (mm)',2,6,0.1,4,a=>a],['D','Ball D (mm)',5,10,5,10,a=>a]],v=>{const bhn=2*v.P/(Math.PI*v.D*(v.D-Math.sqrt(v.D*v.D-v.d*v.d)));return `BHN = 2P/[πD(D − √(D² − d²))] = <b>${F(bhn)}</b><br>Vickers: diamond pyramid 136°, VHN = 1.854P/d². Rockwell: depth of penetration (C scale cone 150 kgf, B scale ball 100 kgf). Shore scleroscope: rebound. Mohs: scratch (1 talc … 10 diamond).`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2,top=h*.55,R=Math.min(60,h*.28),dd=v.d/v.D*R;x.fillStyle='#c9ced3';x.fillRect(20,top,w-40,h-top-10);const depth=R-Math.sqrt(Math.max(0,R*R-dd*dd)),bob=(1+Math.sin(H.time()*2))/2;
  x.fillStyle=H.ink()=='#fff'?'#ddd':'#fff';x.beginPath();x.arc(cx,top-R+depth*bob,R,0,7);x.fillStyle='#8a939b';x.fill();arr(x,cx,top-2*R-30,cx,top-2*R+depth*bob-4,HOT,3);T(x,'P',cx+8,top-2*R-14,14,'left',HOT);ln(x,[[cx-dd,top+18],[cx+dd,top+18]],COLD,2);T(x,'d',cx,top+34,13,'center',COLD)}};

/* 7.4 Chvorinov */
S.chvorinov=el=>{const c=H.cv(el,260,'Solidification time grows with (volume ÷ surface area) squared; a riser must freeze after the casting');
 const v=H.ui(el,[['a','Casting cube side (cm)',2,30,1,10,a=>a],['d','Riser diameter (cm)',2,30,1,12,a=>a],['B','Mould constant B (s/cm²)',1,5,0.5,2,a=>a]],v=>{const M1=v.a/6,M2=v.d/6,t1=v.B*M1*M1,t2=v.B*M2*M2;v.t1=t1;v.t2=t2;return `Chvorinov: t = B (V/A)². Cube modulus = a/6 = ${F(M1)} cm → t = <b>${F(t1)} s</b><br>Riser (cylinder H = D): modulus = D/6 = ${F(M2)} cm → t = <b>${F(t2)} s</b> → ${t2>=1.2*t1?'✅ riser freezes later – good':'❌ riser freezes too early – make it bigger'}<br>Same volume: sphere has the smallest area → longest time (best riser shape).`});
 return dt=>{const [x,w,h]=H.fit(c),s=Math.min(7,(h-60)/Math.max(v.a,v.d),(w*0.3)/Math.max(v.a,v.d)),b=h-30,x1=w*.3,x2=w*.68,ph=(H.time()%6)/6;
  const sq=v.a*s,rd=v.d*s;const f1=Math.min(1,ph*Math.max(v.t1,v.t2)/v.t1),f2=Math.min(1,ph*Math.max(v.t1,v.t2)/v.t2);
  x.fillStyle=HOT;x.fillRect(x1-sq/2,b-sq,sq,sq);x.fillStyle=COLD;x.fillRect(x1-sq/2,b-sq,sq,sq*0+sq*f1);x.fillStyle=HOT;x.fillRect(x2-rd/2,b-rd,rd,rd);x.fillStyle=COLD;x.fillRect(x2-rd/2,b-rd,rd,rd*f2);T(x,'casting',x1,b+16,12,'center');T(x,'riser',x2,b+16,12,'center');T(x,'blue = solid',w-10,18,12,'right',COLD)}};

/* 7.6 rolling */
S.rollmill=el=>{const c=H.cv(el,250,'Strip passing between two rolls: thickness reduces, the strip speeds up');
 const v=H.ui(el,[['h0','Initial thickness (mm)',5,50,1,25,a=>a],['dh','Draft Δh (mm)',1,15,0.5,5,a=>a],['R','Roll radius (mm)',50,500,10,250,a=>a],['mu','Friction μ',0.05,0.5,0.01,0.1,a=>a]],v=>{const dmax=v.mu*v.mu*v.R,L=Math.sqrt(v.R*v.dh),ang=Math.acos(1-v.dh/(2*v.R))*180/Math.PI;return `Maximum draft = μ²R = <b>${F(dmax)} mm</b> ${v.dh<=dmax?'✅ rolls will bite':'❌ too much draft – strip won\'t enter'}<br>Contact length L = √(RΔh) = ${F(L)} mm · angle of bite = ${F(ang)}° (≤ tan⁻¹μ = ${F(Math.atan(v.mu)*180/Math.PI)}°)<br>Volume constant: h₀v₀ = h₁v₁ → exit speed ×${F(v.h0/(v.h0-v.dh))}. Neutral point: roll and strip speeds equal.`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2,cy=h/2,h0=Math.min(60,v.h0*1.6),h1=Math.max(4,h0*(v.h0-v.dh)/v.h0),R=Math.max(20,Math.min(60,(h-h1)/2-12)),a=H.time();
  [-1,1].forEach(s=>{H.dot(x,cx,cy+s*(R+h1/2),R,'#9aa3ad');ln(x,[[cx,cy+s*(R+h1/2)],[cx+R*.8*Math.cos(a*s),cy+s*(R+h1/2)+R*.8*Math.sin(a*s)]],'#555',2)});
  x.fillStyle=SUN;x.beginPath();x.moveTo(10,cy-h0/2);x.lineTo(cx-R*.6,cy-h0/2);x.lineTo(cx,cy-h1/2);x.lineTo(w-10,cy-h1/2);x.lineTo(w-10,cy+h1/2);x.lineTo(cx,cy+h1/2);x.lineTo(cx-R*.6,cy+h0/2);x.lineTo(10,cy+h0/2);x.fill();arr(x,20,cy,60,cy,HOT,2);arr(x,w-90,cy,w-30,cy,HOT,2)}};

/* 7.13 Merchant / shear angle */
S.merchant=el=>{const c=H.cv(el,280,'Orthogonal cutting: the tool shears metal along the shear plane, the chip slides up the rake face');
 const v=H.ui(el,[['a','Rake angle α (°)',-10,30,1,10,a=>a+'°'],['r','Chip thickness ratio r = t/t<sub>c</sub>',0.2,0.8,0.01,0.4,a=>a],['mu','Friction angle β (°)',20,70,1,40,a=>a+'°']],v=>{const a=v.a*Math.PI/180,phi=Math.atan(v.r*Math.cos(a)/(1-v.r*Math.sin(a)))*180/Math.PI,mer=45+v.a/2-v.mu/2;v.phi=phi;return `Shear angle tan φ = r cos α/(1 − r sin α) → φ = <b>${F(phi)}°</b><br>Merchant: 2φ + β − α = 90° → φ = 45° + α/2 − β/2 = <b>${F(mer)}°</b><br>Bigger rake angle / less friction → larger φ → thinner chip, less force. Chip velocity V<sub>c</sub> = rV.`});
 return dt=>{const [x,w,h]=H.fit(c),y0=h*.62,tx=w*.55,a=v.a*Math.PI/180,phi=v.phi*Math.PI/180,tc=30/v.r*0.4;
  x.fillStyle='#c9ced3';x.fillRect(10,y0,w-20,h-y0-10);x.fillRect(10,y0-30,tx-10,30);x.fillStyle='#555';x.beginPath();x.moveTo(tx,y0);x.lineTo(tx+Math.tan(a)*(-130)+0,y0-130);x.lineTo(tx+90,y0-130);x.lineTo(tx+60,y0);x.fill();
  const sx=tx-30/Math.tan(phi);ln(x,[[sx,y0-30],[tx,y0]],HOT,3,[6,4]);T(x,'shear plane φ',Math.max(14,sx-90),y0-44,12,'left',HOT);
  x.fillStyle=SUN;x.beginPath();x.moveTo(sx,y0-30);x.lineTo(tx,y0);x.lineTo(tx-Math.sin(a)*120,y0-120*Math.cos(a));x.lineTo(tx-Math.sin(a)*120-tc,y0-120*Math.cos(a));x.fill();T(x,'chip',tx-Math.sin(a)*120-tc-36,y0-110,12);arr(x,w-40,y0+20,w-120,y0+20,COLD,2);T(x,'work feed',w-40,y0+38,11,'right',COLD)}};

/* 7.13 Taylor tool life */
S.taylor=el=>{const c=H.cv(el,260,'Taylor tool life curve: higher cutting speed means much shorter tool life');
 const v=H.ui(el,[['n','Exponent n',0.1,0.6,0.01,0.25,a=>a],['C','Constant C (m/min)',50,600,10,300,a=>a],['V','Cutting speed V (m/min)',20,500,5,150,a=>a]],v=>{const Tl=(v.C/v.V)**(1/v.n);v.T=Tl;return `VTⁿ = C → T = (C/V)<sup>1/n</sup> = <b>${F(Tl)} min</b><br>n ≈ 0.1 HSS, 0.2–0.25 carbide, 0.4–0.6 ceramic. Halving V multiplies life by 2<sup>1/n</sup> = ${F(2**(1/v.n))}×.`});
 return dt=>{const [x,w,h]=H.fit(c),l=44,t=16,r=w-16,b=h-28;ax(x,l,t,r,b,'V (m/min)','T (min)');const X=V=>l+(r-l)*V/500,Y=Tl=>b-(b-t)*Math.min(1,Math.log10(1+Tl)/3);const p=[];for(let V=10;V<=500;V+=5)p.push([X(V),Y((v.C/V)**(1/v.n))]);ln(x,p,COLD,3);H.dot(x,X(v.V),Y(v.T),7,HOT);T(x,F(v.T)+' min',X(v.V)+10,Y(v.T)-6,12,'left',HOT)}};

/* 7.15/7.16 machining time */
S.lathe=el=>{const c=H.cv(el,240,'Turning on a lathe: the workpiece spins and the tool moves along it');const P={x:0};
 const v=H.ui(el,[['D','Work diameter D (mm)',20,300,5,80,a=>a],['V','Cutting speed V (m/min)',10,300,5,60,a=>a],['f','Feed f (mm/rev)',0.05,1,0.05,0.25,a=>a],['L','Length L (mm)',20,500,10,200,a=>a]],v=>{const N=1000*v.V/(Math.PI*v.D),Tm=v.L/(v.f*N);v.N=N;return `N = 1000V/(πD) = <b>${F(N)} rpm</b><br>Machining time = L/(fN) = <b>${F(Tm)} min</b> per pass · MRR = 1000 V f d (mm³/min)`});
 return dt=>{const [x,w,h]=H.fit(c),cy=h/2,r=Math.min(50,v.D/3+10),l=40,L=w-120;P.x=(P.x+dt*v.f*v.N/60*0.8)%L;x.fillStyle='#9aa3ad';x.fillRect(l,cy-r,L,2*r);x.fillStyle='#555';x.fillRect(10,cy-r-10,30,2*r+20);
  for(let i=0;i<8;i++){const yy=cy-r+((H.time()*v.N/30+i*2*r/8)%(2*r));ln(x,[[l,yy],[l+L-P.x,yy]],'rgba(0,0,0,.12)',1)}x.fillStyle='#c9ced3';x.fillRect(l+L-P.x,cy-r+6,P.x,2*r-12);
  x.fillStyle=HOT;x.beginPath();x.moveTo(l+L-P.x,cy+r-4);x.lineTo(l+L-P.x+12,cy+r+30);x.lineTo(l+L-P.x-12,cy+r+30);x.fill();arr(x,l+L-P.x+30,cy+r+40,l+L-P.x-10,cy+r+40,COLD,2);T(x,'feed',l+L-P.x+34,cy+r+44,11)}};

/* 7.9/7.10 arc welding heat input */
S.weld=el=>{const c=H.cv(el,240,'An arc moving along a joint: heat input depends on voltage, current and travel speed');
 const v=H.ui(el,[['V','Arc voltage (V)',10,40,1,25,a=>a],['I','Current (A)',50,500,10,200,a=>a],['s','Travel speed (mm/s)',1,15,0.5,5,a=>a],['e','Arc efficiency η',0.3,0.95,0.05,0.8,a=>a]],v=>{const Hh=v.e*v.V*v.I/v.s;return `Heat input = η V I / v = ${v.e} × ${v.V} × ${v.I}/${v.s} = <b>${F(Hh/1000)} kJ/mm</b><br>Arc efficiency: SAW ≈ 0.9–0.99 (highest), SMAW ≈ 0.7–0.8, GTAW ≈ 0.4–0.7. DCSP (electrode −) → deeper penetration; DCRP → better cleaning, thin sheets.`});
 return dt=>{const [x,w,h]=H.fit(c),y=h*.6,p=((H.time()*v.s*8)%(w-60))+30;x.fillStyle='#9aa3ad';x.fillRect(10,y,w/2-12,40);x.fillRect(w/2+2,y,w/2-12,40);x.fillStyle=SUN;x.fillRect(30,y-4,p-30,10);
  x.fillStyle='#555';x.fillRect(p-5,y-90,10,70);const g=x.createRadialGradient(p,y-12,2,p,y-12,30);g.addColorStop(0,'#fff8c0');g.addColorStop(1,'rgba(246,177,28,0)');x.fillStyle=g;x.beginPath();x.arc(p,y-12,30,0,7);x.fill()}};

/* 7.21/7.22 CNC tool path */
S.cnc=el=>{const c=H.cv(el,280,'CNC tool path: G00 rapid moves, G01 straight cuts and G02/G03 arcs on the X–Z plane');const P={t:0};
 const v=H.ui(el,[['F','Feed rate (mm/min)',50,1000,50,300,a=>a]],v=>`Program (turning, X = diameter):<br><code>G00 X0 Z2</code> rapid · <code>G01 Z0 F${v.F}</code> feed · <code>G01 X20</code> face · <code>G01 Z−20</code> turn · <code>G02 X40 Z−30 R10</code> arc (CW) · <code>G01 Z−50</code> · <code>G00 X60 Z5</code><br>G90 absolute / G91 incremental · M03 spindle CW · M05 stop · M06 tool change · M30 end and rewind.`);
 return dt=>{const [x,w,h]=H.fit(c),cz=w-30,s=Math.min((w-60)/60,(h-40)/35),cxp=h-20,Pt=(X,Z)=>[cz+Z*s,cxp-X/2*s];P.t=(P.t+dt*v.F/600)%1;
  x.fillStyle='rgba(138,147,155,.35)';x.fillRect(Pt(0,-55)[0],Pt(60,0)[1],55*s,30*s);const path=[[0,2],[0,0],[20,0],[20,-20],null,[40,-30],[40,-50],[60,5]];
  const pts=[];pts.push(Pt(0,2),Pt(0,0),Pt(20,0),Pt(20,-20));for(let k=0;k<=12;k++){const an=Math.PI/2*k/12;pts.push(Pt(20+20*(1-Math.cos(an)),-20-10*Math.sin(an)))}pts.push(Pt(40,-50),Pt(60,5));ln(x,pts,HOT,3);const i=Math.floor(P.t*(pts.length-1)),f=P.t*(pts.length-1)-i,a=pts[i],b=pts[i+1]||a;H.dot(x,a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,7,COLD);
  ln(x,[[cz,cxp],[cz-50,cxp]],'#555',1.5);T(x,'Z',cz-56,cxp+4,12,'right');ln(x,[[cz,cxp],[cz,cxp-50]],'#555',1.5);T(x,'X',cz+4,cxp-52,12)}};

/* 7.19 EDM / unconventional: MRR comparison */
S.ecm=el=>{const c=H.cv(el,240,'Electrochemical machining: metal dissolves atom by atom into the electrolyte; removal rate follows Faraday\'s law');
 const v=H.ui(el,[['I','Current I (A)',100,5000,100,1000,a=>a],['A','Atomic mass A',20,120,1,56,a=>a],['z','Valency z',1,4,1,2,a=>a],['rho','Density (g/cm³)',2,20,0.1,7.86,a=>a]],v=>{const mrr=v.I*v.A/(96500*v.z*v.rho);return `Faraday: MRR = I A/(F z ρ) = ${v.I} × ${v.A}/(96 500 × ${v.z} × ${v.rho}) = <b>${F(mrr)} cm³/s</b> (${F(mrr*60)} cm³/min)<br>ECM: no tool wear, no residual stress, any hardness (must conduct). EDM: spark erosion, dielectric oil, tool wears. USM: hard brittle materials (glass). LBM/EBM: tiny holes (EBM in vacuum).`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2,gap=h*.45;x.fillStyle='rgba(47,127,214,.25)';x.fillRect(20,gap-20,w-40,60);x.fillStyle='#555';x.fillRect(cx-40,20,80,gap-30);T(x,'tool (−)',cx,16,12,'center');x.fillStyle='#9aa3ad';x.fillRect(20,gap+40,w-40,h-gap-50);T(x,'work (+)',cx,h-10,12,'center');
  for(let i=0;i<14;i++){const ph=(H.time()*v.I/1000+i/14)%1;H.dot(x,cx-35+i*5,gap+38-ph*50,3,SUN)}}};
}
