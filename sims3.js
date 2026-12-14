/* Simulations for Units III and IV. Uses helpers H from sims.js. */
{
const S=window.SIMS,H=window.H;
const ln=(x,pts,c,w=3,d)=>{x.strokeStyle=c;x.lineWidth=w;x.setLineDash(d||[]);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.setLineDash([])};
const arr=(x,x1,y1,x2,y2,c,w=3)=>{ln(x,[[x1,y1],[x2,y2]],c,w);const a=Math.atan2(y2-y1,x2-x1),h=10;x.fillStyle=c;x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4));x.lineTo(x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4));x.fill()};
const ax=(x,l,t,r,b,xl,yl)=>{ln(x,[[l,t],[l,b],[r,b]],H.ink(),1.5);if(xl)T(x,xl,r,b+16,12,'right');if(yl)T(x,yl,l+4,t+4,12)};
const D2R=Math.PI/180,T=H.txt,F=H.fmt,WATER='rgba(47,127,214,.35)',HOT='#e8432e',COLD='#2f7fd6',OK='#2e9e5b',SUN='#f39237';

/* 3.1 viscosity: plates and velocity profile */
S.visc=el=>{const c=H.cv(el,240,'Fluid between a fixed plate and a moving plate; the velocity grows linearly from 0 to U');const P={t:0};
 const v=H.ui(el,[['mu','Viscosity μ (Pa·s)',0.001,1,0.001,0.1,a=>a],['U','Plate speed U (m/s)',0.1,5,0.1,1,a=>a],['y','Gap y (mm)',0.5,10,0.5,2,a=>a]],v=>`τ = μ du/dy = ${v.mu} × ${v.U}/${v.y/1000} = <b>${F(v.mu*v.U/(v.y/1000))} Pa</b><br>Newton's law of viscosity: shear stress ∝ velocity gradient.`);
 return dt=>{const [x,w,h]=H.fit(c),t=40,b=h-30;P.t+=dt*v.U;x.fillStyle=WATER;x.fillRect(20,t,w-40,b-t);x.fillStyle='#8a939b';x.fillRect(20,b,w-40,8);const px=20+((P.t*40)%(w-140));x.fillStyle='#555';x.fillRect(20,t-10,w-40,10);arr(x,w/2-40,t-22,w/2+40,t-22,HOT);T(x,'U',w/2,t-28,13,'center',HOT);
  for(let i=0;i<=8;i++){const y=b-(b-t)*i/8,L=(w*.35)*i/8;arr(x,60,y,60+L+2,y,COLD,2)}T(x,'u = 0 at fixed plate',w-24,b-6,12,'right');T(x,'linear profile du/dy = U/y',w-24,t+18,12,'right')}};

/* 3.2/3.3 manometer */
S.mano=el=>{const c=H.cv(el,280,'U-tube manometer: the difference in mercury levels shows the pressure difference');
 const v=H.ui(el,[['dp','Pressure difference (kPa)',0,40,1,10,a=>a],['sm','Manometer liquid S',1,13.6,0.1,13.6,a=>a]],v=>{const hm=v.dp*1000/((v.sm-1)*1000*9.81);v.hm=hm;return `Differential manometer (water above the liquid): p₁ − p₂ = h<sub>m</sub>(S<sub>m</sub> − 1)ρg → h<sub>m</sub> = <b>${F(hm*1000)} mm</b><br>Simple: p = ρgh. 1 m of water ≈ 9.81 kPa; mercury S = 13.6.`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2,bot=h-30,top=40,gap=90,tw=22,mid=(top+bot)/2+20,d=Math.min(110,v.hm*800);
  const L=mid+d/2,R=mid-d/2;x.fillStyle=WATER;x.fillRect(cx-gap-tw/2,top,tw,L-top);x.fillRect(cx+gap-tw/2,top,tw,R-top);x.fillStyle='#9aa3ad';x.fillRect(cx-gap-tw/2,L,tw,bot-L);x.fillRect(cx+gap-tw/2,R,tw,bot-R);x.fillRect(cx-gap-tw/2,bot,2*gap+tw,14);
  ln(x,[[cx-gap+tw,L],[cx+gap+tw+20,L]],HOT,1.5,[4,4]);ln(x,[[cx+gap+tw/2,R],[cx+gap+tw+20,R]],HOT,1.5,[4,4]);if(d>4){arr(x,cx+gap+tw+14,L,cx+gap+tw+14,R+2,HOT,2);T(x,'h',cx+gap+tw+22,(L+R)/2,14,'left',HOT)}
  T(x,'p₁',cx-gap,top-8,15,'center');T(x,'p₂',cx+gap,top-8,15,'center');T(x,'manometer liquid',cx,bot-6,12,'center')}};

/* 3.4 hydrostatic force on vertical plate */
S.hydro=el=>{const c=H.cv(el,280,'Vertical plate under water: pressure grows with depth, total force acts at the centre of pressure below the centroid');
 const v=H.ui(el,[['b','Plate width b (m)',0.5,4,0.5,2,a=>a],['d','Plate height d (m)',0.5,4,0.5,3,a=>a],['top','Depth of top edge (m)',0,5,0.5,0,a=>a]],v=>{const hg=v.top+v.d/2,A=v.b*v.d,F_=1000*9.81*A*hg,Ig=v.b*v.d**3/12,hp=hg+Ig/(A*hg);return `F = ρ g A x̄ = 9810 × ${A} × ${F(hg)} = <b>${F(F_/1000)} kN</b><br>Centre of pressure h* = x̄ + I<sub>G</sub>/(A x̄) = <b>${F(hp)} m</b> (below the centroid at ${F(hg)} m)${v.top==0?'<br>Top at surface → h* = 2d/3.':''}`});
 return dt=>{const [x,w,h]=H.fit(c),s=Math.min((h-40)/(v.top+v.d+.5),60),y0=24,px=w*.35;x.fillStyle=WATER;x.fillRect(0,y0,w,h-y0);T(x,'free surface',8,y0-6,12);
  const yt=y0+v.top*s,yb=yt+v.d*s;x.fillStyle='#8a939b';x.fillRect(px-6,yt,12,yb-yt);for(let i=0;i<=8;i++){const yy=yt+(yb-yt)*i/8,L=(v.top+v.d*i/8)*s*0.8;arr(x,px+8+L,yy,px+8,yy,HOT,2)}
  const hg=v.top+v.d/2,hp=hg+v.d*v.d/12/hg;if(isFinite(hp)){const yp=y0+hp*s;arr(x,px+120,yp,px+10,yp,'#222',4);T(x,'F at centre of pressure',Math.min(px+124,w-150),yp-8,12)}T(x,'G',px-18,y0+hg*s+4,13,'center')}};

/* 3.5 floating body and metacentre */
S.float=el=>{const c=H.cv(el,280,'A floating block: it sinks until it displaces its own weight; it is stable while the metacentre M is above G');
 const v=H.ui(el,[['s','Block relative density',0.1,0.95,0.05,0.6,a=>a],['bw','Width b (m)',0.4,3,0.1,1.2,a=>a],['ht','Height (m)',0.4,3,0.1,1,a=>a]],v=>{const dft=v.s*v.ht,BM=v.bw*v.bw/(12*dft),BG=v.ht/2-dft/2,GM=BM-BG;v.dft=dft;v.GM=GM;return `Draft = S × H = <b>${F(dft)} m</b><br>BM = I/V = b²/(12 × draft) = ${F(BM)} m, BG = ${F(BG)} m → GM = BM − BG = <b>${F(GM)} m</b> → ${GM>0?'✅ stable':'❌ unstable (will tip over)'}`});
 return dt=>{const [x,w,h]=H.fit(c),s=Math.min((h-40)/(v.ht+.4),(w-60)/(v.bw+.5),90),wl=h*.45,cx=w/2,tilt=Math.sin(H.time()*1.5)*0.08*(v.GM>0?1:2.5);
  x.fillStyle=WATER;x.fillRect(0,wl,w,h-wl);x.save();x.translate(cx,wl);x.rotate(tilt);const top=-(v.ht-v.dft)*s;x.fillStyle='#d9a45b';x.fillRect(-v.bw*s/2,top,v.bw*s,v.ht*s);
  const G=top+v.ht*s/2,B=v.dft*s/2,M=B-(v.bw*v.bw/(12*v.dft))*s;H.dot(x,0,G,6,HOT);T(x,'G',10,G+4,13,'left',HOT);H.dot(x,0,B,6,COLD);T(x,'B',10,B+4,13,'left',COLD);if(M>-h){H.dot(x,0,M,6,OK);T(x,'M',-22,M+4,13,'left',OK)}x.restore()}};

/* 3.6/3.8 venturi + Bernoulli */
S.venturi=el=>{const c=H.cv(el,280,'Venturimeter: water speeds up in the narrow throat and its pressure drops, shown by the piezometer tubes');const P={p:[]};for(let i=0;i<50;i++)P.p.push({x:Math.random(),y:Math.random()*2-1});
 const v=H.ui(el,[['Q','Flow rate Q (L/s)',2,40,1,15,a=>a],['d1','Inlet dia (mm)',100,300,10,200,a=>a],['d2','Throat dia (mm)',40,150,5,100,a=>a]],v=>{const A1=Math.PI/4*(v.d1/1000)**2,A2=Math.PI/4*(v.d2/1000)**2,V1=v.Q/1000/A1,V2=v.Q/1000/A2,dh=(V2*V2-V1*V1)/(2*9.81);v.V1=V1;v.V2=V2;v.dh=dh;
  return `Continuity: A₁V₁ = A₂V₂ → V₁ = ${F(V1)} m/s, V₂ = <b>${F(V2)} m/s</b><br>Bernoulli: p/ρg + V²/2g + z = constant → pressure head drop = (V₂² − V₁²)/2g = <b>${F(dh*1000)} mm of water</b><br>Q = C<sub>d</sub> A₁A₂√(2gh)/√(A₁² − A₂²)`});
 return dt=>{const [x,w,h]=H.fit(c),cy=h*.7,r1=Math.min(40,v.d1/6),r2=Math.max(8,r1*v.d2/v.d1),rad=X=>{const t=X/w;if(t<.25||t>.85)return r1;if(t<.45)return r1+(r2-r1)*(t-.25)/.2;if(t<.55)return r2;return r2+(r1-r2)*(t-.55)/.3};
  x.fillStyle=WATER;x.beginPath();for(let X=0;X<=w;X+=4)x.lineTo(X,cy-rad(X));for(let X=w;X>=0;X-=4)x.lineTo(X,cy+rad(X));x.fill();ln(x,Array.from({length:w/4+1},(_,i)=>[i*4,cy-rad(i*4)]),'#666',2);ln(x,Array.from({length:w/4+1},(_,i)=>[i*4,cy+rad(i*4)]),'#666',2);
  P.p.forEach(p=>{const X=p.x*w,sp=v.V1*(r1/rad(X))**2;p.x+=dt*sp*0.08;if(p.x>1)p.x=0;H.dot(x,X,cy+p.y*rad(X)*.85,2.5,COLD)});
  const base=40,h1=Math.min(cy-r1-base,110),h2=Math.max(8,h1-Math.min(h1-8,v.dh*300));[[w*.12,h1,r1],[w*.5,h2,r2]].forEach(([X,hh,r])=>{x.fillStyle='rgba(47,127,214,.6)';x.fillRect(X-5,cy-r-hh,10,hh);x.strokeStyle='#666';x.strokeRect(X-5,cy-r-120,10,120)});T(x,'1',w*.12,cy+r1+16,13,'center');T(x,'2 (throat)',w*.5,cy+r2+16,13,'center')}};

/* 3.9 tank draining through an orifice */
S.tank=el=>{const c=H.cv(el,260,'Water jet from an orifice: the jet speed is √(2gH)');
 const v=H.ui(el,[['H','Head H (m)',0.5,10,0.5,4,a=>a],['cd','C<sub>d</sub>',0.6,1,0.01,0.62,a=>a],['d','Orifice dia (mm)',10,100,5,50,a=>a]],v=>{const V=Math.sqrt(2*9.81*v.H),Q=v.cd*Math.PI/4*(v.d/1000)**2*V;v.V=V;return `Torricelli: V = √(2gH) = <b>${F(V)} m/s</b><br>Q = C<sub>d</sub> a √(2gH) = <b>${F(Q*1000)} L/s</b> (C<sub>d</sub> = C<sub>c</sub> × C<sub>v</sub> ≈ 0.62)`});
 return dt=>{const [x,w,h]=H.fit(c),tx=30,tw=w*.3,bot=h-40,wl=bot-Math.min(bot-30,v.H*18);x.fillStyle=WATER;x.fillRect(tx,wl,tw,bot-wl);ln(x,[[tx,20],[tx,bot],[tx+tw,bot],[tx+tw,20]],'#666',3);
  const oy=bot-12,pts=[];for(let t=0;t<2;t+=.02){const X=tx+tw+v.V*t*25,Y=oy+0.5*9.81*t*t*25;if(Y>h)break;pts.push([X,Y])}ln(x,pts,COLD,4);arr(x,tx+tw+30,wl,tx+tw+30,oy,HOT,2);T(x,'H',tx+tw+36,(wl+oy)/2,14,'left',HOT)}};

/* 3.10 jet on plates and vanes */
S.jet=el=>{const c=H.cv(el,260,'A water jet hits a plate or curved vane; the force depends on how much the water is turned');
 const v=H.ui(el,[['V','Jet speed V (m/s)',5,40,1,20,a=>a],['d','Jet dia (mm)',10,100,5,50,a=>a],['th','Turning angle θ (°)',0,180,15,90,a=>a+'°'],['u','Plate speed u (m/s)',0,20,1,0,a=>a]],v=>{const a=Math.PI/4*(v.d/1000)**2,Vr=v.V-v.u,F_=1000*a*Vr*Vr*(1-Math.cos(v.th*D2R));
  return `F = ρ a (V − u)² (1 − cos θ) = <b>${F(F_)} N</b><br>θ = 90° (flat plate): ρaV² · θ = 180° (U-vane): 2ρaV² ${v.u>0?`<br>Work done/s = F·u = <b>${F(F_*v.u/1000)} kW</b>; best efficiency when u = V/3 (single moving plate)`:''}`});
 return dt=>{const [x,w,h]=H.fit(c),cy=h/2,px=w*.6;ln(x,[[20,cy],[px-10,cy]],COLD,10);const th=v.th*D2R;
  x.strokeStyle='#666';x.lineWidth=6;x.beginPath();x.arc(px-50,cy,40,-Math.min(th,Math.PI)/2- (th>Math.PI/2?0:0),Math.min(th,Math.PI)/2);x.stroke();
  [-1,1].forEach(s=>{const ang=Math.PI-th;arr(x,px,cy+s*20,px+60*Math.cos(ang),cy+s*(20+60*Math.sin(ang)),COLD,4)});arr(x,px+60,cy,px+130,cy,HOT,5);T(x,'F',px+136,cy+5,15,'left',HOT)}};

/* 3.16-3.18 turbines / pumps: velocity diagram + efficiency curve */
S.pelton=el=>{const c=H.cv(el,280,'Pelton wheel efficiency against bucket speed ratio u/V: best near 0.46');
 const v=H.ui(el,[['r','Speed ratio φ = u/V',0,1,0.02,0.46,a=>a],['k','Bucket factor k',0.8,1,0.01,0.95,a=>a],['b','Deflection angle (°)',150,180,1,165,a=>a+'°']],v=>{const eta=r=>2*r*(1-r)*(1+v.k*Math.cos((180-v.b)*D2R));v.f=eta;return `Hydraulic efficiency η = 2φ(1 − φ)(1 + k cos β) = <b>${F(eta(v.r)*100)}%</b><br>Maximum when u = V/2 (ideal); in practice φ ≈ 0.43–0.47. V = C<sub>v</sub>√(2gH).`});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=20,r=w-20,b=h-30;ax(x,l,t,r,b,'u/V','η');const pts=[];for(let i=0;i<=50;i++){const p=i/50;pts.push([l+(r-l)*p,b-(b-t)*v.f(p)/2])}ln(x,pts,COLD,3);const X=l+(r-l)*v.r,Y=b-(b-t)*v.f(v.r)/2;H.dot(x,X,Y,7,HOT);T(x,F(v.f(v.r)*100)+'%',X+10,Y-6,13,'left',HOT);T(x,'0.5',l+(r-l)*.5,b+16,12,'center')}};
S.pump=el=>{const c=H.cv(el,280,'Centrifugal pump head–discharge curve and system curve; the crossing point is the operating point');const P={a:0};
 const v=H.ui(el,[['N','Speed N (rpm)',600,3000,100,1450,a=>a],['hs','Static head (m)',0,40,1,15,a=>a],['k','Pipe loss factor',0.01,0.2,0.01,0.05,a=>a]],v=>{const s=v.N/1450,H0=50*s*s,a=0.08;let Q=0;for(let q=0;q<60;q+=.05){if(H0-a*q*q<=v.hs+v.k*q*q){Q=q;break}}v.Q=Q;v.H0=H0;return `Pump: H = ${F(H0)} − 0.08Q² · System: H = ${v.hs} + ${v.k}Q²<br>Operating point Q ≈ <b>${F(Q)} L/s</b>, H ≈ <b>${F(v.hs+v.k*Q*Q)} m</b><br>Affinity laws: Q ∝ N, H ∝ N², P ∝ N³. N<sub>s</sub> = N√Q/H<sup>3/4</sup>.`});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=20,r=w-20,b=h-30,qm=30,hm=80;ax(x,l,t,r,b,'Q (L/s)','H (m)');const X=q=>l+(r-l)*q/qm,Y=hh=>b-(b-t)*hh/hm;const a=[],s=[];for(let q=0;q<=qm;q+=.5){const hp=v.H0-0.08*q*q;if(hp>0)a.push([X(q),Y(hp)]);s.push([X(q),Y(Math.min(hm,v.hs+v.k*q*q))])}ln(x,a,COLD,3);ln(x,s,HOT,3);H.dot(x,X(v.Q),Y(v.hs+v.k*v.Q*v.Q),7,OK);T(x,'pump',X(1),Y(v.H0)-6,12,'left',COLD);T(x,'system',r-4,Math.max(t+12,s[s.length-1][1]-6),12,'right',HOT)}};

/* 3.20 compressible: Mach number and nozzle */
S.nozzle=el=>{const c=H.cv(el,260,'Area ratio A/A* against Mach number: a converging–diverging nozzle needed to go supersonic');
 const v=H.ui(el,[['M','Mach number M',0.1,3,0.05,0.8,a=>a],['g','γ',1.1,1.67,0.01,1.4,a=>a]],v=>{const g=v.g,M=v.M,AR=M2=>(1/M2)*((2/(g+1))*(1+(g-1)/2*M2*M2))**((g+1)/(2*(g-1)));v.AR=AR;const T0=1+(g-1)/2*M*M,cr=(2/(g+1))**(g/(g-1));
  return `Stagnation temperature ratio T₀/T = 1 + (γ−1)M²/2 = <b>${F(T0)}</b><br>A/A* = <b>${F(AR(M))}</b> ${M<1?'(subsonic: area must shrink to speed up)':'(supersonic: area must grow to speed up)'}<br>Critical pressure ratio p*/p₀ = (2/(γ+1))<sup>γ/(γ−1)</sup> = <b>${F(cr)}</b><br>Sound speed c = √(γRT).`});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=20,r=w-20,b=h-30;ax(x,l,t,r,b,'M','A/A*');const X=m=>l+(r-l)*m/3,Y=a=>b-(b-t)*Math.min(a,4)/4;const p=[];for(let m=0.15;m<=3;m+=.03)p.push([X(m),Y(v.AR(m))]);ln(x,p,COLD,3);ln(x,[[X(1),t],[X(1),b]],'#999',1,[4,4]);T(x,'M = 1 (throat)',X(1)+4,t+12,12);H.dot(x,X(v.M),Y(v.AR(v.M)),7,HOT)}};

/* 4.1-4.4 p-V process */
S.pv=el=>{const c=H.cv(el,300,'A gas process on a p–V diagram: the area under the curve is the work done');
 const v=H.ui(el,[['n','Index n (pVⁿ = C)',0,1.67,0.01,1.4,a=>a],['r','Expansion ratio V₂/V₁',1.2,8,0.1,3,a=>a],['p1','p₁ (kPa)',100,2000,50,1000,a=>a]],v=>{const V1=0.1,V2=V1*v.r,p2=v.p1*(1/v.r)**v.n,W=Math.abs(v.n-1)<1e-3?v.p1*V1*Math.log(v.r):(v.p1*V1-p2*V2)/(v.n-1);v.p2=p2;
  const nm=v.n==0?'constant pressure (isobaric)':Math.abs(v.n-1)<.01?'isothermal (pV = C)':Math.abs(v.n-1.4)<.01?'adiabatic/isentropic for air (γ = 1.4)':'polytropic';
  return `${nm}: p₂ = p₁(V₁/V₂)ⁿ = <b>${F(p2)} kPa</b><br>Work W = ${v.n==1?'p₁V₁ ln(V₂/V₁)':'(p₁V₁ − p₂V₂)/(n − 1)'} = <b>${F(W)} kJ</b> (V₁ = 0.1 m³)<br>Constant volume (n = ∞): W = 0.`});
 return dt=>{const [x,w,h]=H.fit(c),l=44,t=20,r=w-20,b=h-30;ax(x,l,t,r,b,'V','p');const Vm=0.1*8,X=V=>l+(r-l)*V/Vm,Y=p=>b-(b-t)*p/2000;const pts=[];for(let i=0;i<=60;i++){const V=0.1+0.1*(v.r-1)*i/60;pts.push([X(V),Y(v.p1*(0.1/V)**v.n)])}
  x.fillStyle='rgba(243,146,55,.25)';x.beginPath();x.moveTo(X(.1),b);pts.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(X(.1*v.r),b);x.fill();ln(x,pts,HOT,3);H.dot(x,pts[0][0],pts[0][1],6,COLD);H.dot(x,pts[60][0],pts[60][1],6,COLD);T(x,'1',pts[0][0]+8,pts[0][1],13);T(x,'2',pts[60][0]+8,pts[60][1]-4,13);T(x,'area = work',(pts[0][0]+pts[60][0])/2,b-8,12,'center')}};

/* 4.5 heat engine / Carnot */
S.carnot=el=>{const c=H.cv(el,280,'A heat engine takes heat from a hot reservoir, gives work, and rejects heat to a cold one');const P={t:0};
 const v=H.ui(el,[['th','Hot reservoir T<sub>H</sub> (K)',400,1500,10,800,a=>a],['tl','Cold reservoir T<sub>L</sub> (K)',250,400,5,300,a=>a],['q','Heat in Q<sub>H</sub> (kJ)',100,2000,50,1000,a=>a]],v=>{const e=1-v.tl/v.th;v.e=e;return `Carnot efficiency η = 1 − T<sub>L</sub>/T<sub>H</sub> = <b>${F(e*100)}%</b> (the best any engine can do)<br>Max work = ηQ<sub>H</sub> = <b>${F(e*v.q)} kJ</b>, heat rejected ≥ ${F(v.q*(1-e))} kJ<br>COP refrigerator = T<sub>L</sub>/(T<sub>H</sub> − T<sub>L</sub>) = ${F(v.tl/(v.th-v.tl))}, heat pump = T<sub>H</sub>/(T<sub>H</sub> − T<sub>L</sub>) = ${F(v.th/(v.th-v.tl))}`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2;P.t+=dt;x.fillStyle=HOT;x.fillRect(cx-90,10,180,40);T(x,'Hot  '+v.th+' K',cx,36,14,'center','#fff');x.fillStyle=COLD;x.fillRect(cx-90,h-50,180,40);T(x,'Cold  '+v.tl+' K',cx,h-24,14,'center','#fff');
  H.dot(x,cx,h/2,34,'#8a939b');T(x,'E',cx,h/2+6,18,'center','#fff');const pulse=4+2*Math.sin(P.t*5);arr(x,cx,52,cx,h/2-36,HOT,pulse+4);arr(x,cx,h/2+36,cx,h-52,COLD,pulse+4*(1-v.e));arr(x,cx+36,h/2,cx+36+Math.max(20,120*v.e),h/2,OK,pulse+6*v.e);T(x,'Q in',cx+8,(52+h/2-36)/2,12);T(x,'W = '+F(v.e*v.q)+' kJ',cx+40,h/2-12,13,'left',OK)}};

/* 4.9/4.10 T-s diagram with Rankine cycle */
S.rankine=el=>{const c=H.cv(el,300,'T–s diagram of water with the Rankine cycle: pump, boiler, turbine, condenser');
 const v=H.ui(el,[['pb','Boiler pressure (bar)',10,150,5,40,a=>a],['sh','Superheat (°C above saturation)',0,250,10,100,a=>a],['pc','Condenser pressure (bar)',0.05,1,0.05,0.1,a=>a]],v=>{const Ts=p=>100*Math.pow(p,0.25)+273,Th=Ts(v.pb)+v.sh,Tl=Ts(v.pc),Tm=(Ts(v.pb)+Th)/2,eta=1-Tl/((Ts(v.pb)*2+Tm)/3);v.Ts=Ts;
  return `Approx. saturation temps: boiler ${F(Ts(v.pb)-273)} °C, condenser ${F(Tl-273)} °C<br>Rough efficiency (mean temperature of heat addition) ≈ <b>${F(eta*100*0.85)}%</b><br>η = (W<sub>T</sub> − W<sub>P</sub>)/Q<sub>in</sub> = [(h₁ − h₂) − (h₄ − h₃)]/(h₁ − h₄). Higher boiler pressure, superheat, lower condenser pressure → higher η.`});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=20,r=w-20,b=h-30;ax(x,l,t,r,b,'s','T');const X=s=>l+(r-l)*s/9,Y=T=>b-(b-t)*(T-273)/700;
  const dome=[];for(let i=0;i<=40;i++){const f=i/40,T=273+374*Math.sin(f*Math.PI);dome.push([X(1+7*f),Y(T)])}ln(x,dome,'#999',2);
  const Tb=v.Ts(v.pb),Tc=v.Ts(v.pc),sf=s=>1+3.5*(1-Math.cos((s)*Math.PI/2)),sL=0.4+(Tb-273)/374*2.9,sG=8-(Tb-273)/374*2.9,Th=Tb+v.sh,s1=sG+v.sh/150;
  const cyc=[[X(1.2),Y(Tc)],[X(1.3),Y(Tb-15)],[X(sL+1),Y(Tb)],[X(sG),Y(Tb)],[X(s1),Y(Th)],[X(s1),Y(Tc)],[X(1.2),Y(Tc)]];ln(x,cyc,HOT,3);['3','4','','','1','2'].forEach((n,i)=>n&&T(x,n,cyc[i][0]+6,cyc[i][1]-4,13,'left',HOT));T(x,'saturation dome',X(4.5),Y(273+374)-6,12,'center')}};

/* 4.11 Otto / Diesel p-V cycle */
S.otto=el=>{const c=H.cv(el,300,'Otto and Diesel cycles on a p–V diagram; efficiency rises with compression ratio');
 const v=H.ui(el,[['r','Compression ratio r',4,22,0.5,8,a=>a],['g','γ',1.3,1.4,0.01,1.4,a=>a],['rc','Cut-off ratio ρ (Diesel, 1 = Otto)',1,3,0.1,1,a=>a]],v=>{const eo=1-1/v.r**(v.g-1),ed=1-(1/v.r**(v.g-1))*(v.rc**v.g-1)/(v.g*(v.rc-1||1e-9));v.e=v.rc<=1.0001?eo:ed;
  return `Otto: η = 1 − 1/r<sup>γ−1</sup> = <b>${F(eo*100)}%</b><br>Diesel (ρ = ${v.rc}): η = 1 − (1/r<sup>γ−1</sup>)·(ρ<sup>γ</sup> − 1)/[γ(ρ − 1)] = <b>${v.rc<=1.0001?'same as Otto':F(ed*100)+'%'}</b><br>For the same r: Otto > Dual > Diesel. Same max pressure: Diesel > Dual > Otto.`});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=20,r=w-20,b=h-30;ax(x,l,t,r,b,'V','p');const Vc=1,Vs=v.r,X=V=>l+(r-l)*(V-0.5)/(22),Y=p=>b-(b-t)*Math.log(p)/Math.log(400);
  const p1=1,p2=p1*v.r**v.g,V3=Vc*v.rc,p3=v.rc>1.0001?p2:p2*2.2,p4=p3*(V3/Vs)**v.g,c1=[],c2=[];for(let i=0;i<=30;i++){const V=Vs-(Vs-Vc)*i/30;c1.push([X(V),Y(p1*(Vs/V)**v.g)])}for(let i=0;i<=30;i++){const V=V3+(Vs-V3)*i/30;c2.push([X(V),Y(p3*(V3/V)**v.g)])}
  ln(x,c1,COLD,3);ln(x,[[X(Vc),Y(p2)],[X(V3),Y(p3)]],HOT,3);ln(x,c2,HOT,3);ln(x,[[X(Vs),Y(p4)],[X(Vs),Y(p1)]],COLD,3);T(x,'1',X(Vs)+5,Y(p1),13);T(x,'2',X(Vc)-12,Y(p2),13);T(x,'3',X(V3)+5,Y(p3)-4,13);T(x,'4',X(Vs)+5,Y(p4),13);T(x,'η = '+F(v.e*100)+'%',r-4,t+14,14,'right',HOT)}};

/* 4.12 Brayton */
S.brayton=el=>{const c=H.cv(el,260,'Brayton gas turbine cycle efficiency against pressure ratio');
 const v=H.ui(el,[['rp','Pressure ratio r<sub>p</sub>',2,30,0.5,8,a=>a],['g','γ',1.3,1.4,0.01,1.4,a=>a],['T1','Inlet T₁ (K)',250,320,5,300,a=>a],['T3','Max T₃ (K)',900,1700,50,1200,a=>a]],v=>{const e=1-1/v.rp**((v.g-1)/v.g),ropt=(v.T3/v.T1)**(v.g/(2*(v.g-1)));v.e=e;return `η = 1 − 1/r<sub>p</sub><sup>(γ−1)/γ</sup> = <b>${F(e*100)}%</b><br>Pressure ratio for max net work: r<sub>p</sub> = (T₃/T₁)<sup>γ/2(γ−1)</sup> = <b>${F(ropt)}</b><br>Back work ratio is large (compressor eats 40–60% of turbine work).`});
 return dt=>{const [x,w,h]=H.fit(c),l=40,t=20,r=w-20,b=h-30;ax(x,l,t,r,b,'r_p','η');const X=p=>l+(r-l)*p/30,Y=e=>b-(b-t)*e/.7;const p=[];for(let q=1;q<=30;q+=.5)p.push([X(q),Y(1-1/q**((v.g-1)/v.g))]);ln(x,p,COLD,3);H.dot(x,X(v.rp),Y(v.e),7,HOT);T(x,F(v.e*100)+'%',X(v.rp)+10,Y(v.e)+4,13,'left',HOT)}};

/* 4.17/4.18 refrigeration cycle */
S.refrig=el=>{const c=H.cv(el,280,'Vapour compression refrigeration: compressor, condenser, expansion valve, evaporator');const P={t:0};
 const v=H.ui(el,[['te','Evaporator temp (°C)',-30,10,1,-10,a=>a],['tc','Condenser temp (°C)',25,60,1,40,a=>a],['RE','Refrigerating effect (kJ/kg)',100,200,5,150,a=>a]],v=>{const cop=(v.te+273)/(v.tc-v.te),W=v.RE/cop;return `Carnot COP = T<sub>e</sub>/(T<sub>c</sub> − T<sub>e</sub>) = <b>${F(cop)}</b> (real cycle is lower)<br>COP = refrigerating effect ÷ compressor work → work ≈ ${F(W)} kJ/kg<br>1 TR = 210 kJ/min = 3.5 kW. Mass flow for 1 TR = 210/RE = <b>${F(210/v.RE)} kg/min</b>`});
 return dt=>{const [x,w,h]=H.fit(c),l=w*.2,r=w*.8,t=50,b=h-50;P.t+=dt;x.lineWidth=4;ln(x,[[l,t],[r,t],[r,b],[l,b],[l,t]],'#9aa3ad',4);
  const k=(P.t*0.25)%1,path=[[r,b],[r,t],[l,t],[l,b],[r,b]],seg=Math.floor(k*4),f=k*4-seg,a=path[seg],bb=path[seg+1];H.dot(x,a[0]+(bb[0]-a[0])*f,a[1]+(bb[1]-a[1])*f,8,seg<2?HOT:COLD);
  x.fillStyle=HOT;x.fillRect(l+30,t-18,r-l-60,36);T(x,'Condenser '+v.tc+'°C',w/2,t+5,12,'center','#fff');x.fillStyle=COLD;x.fillRect(l+30,b-18,r-l-60,36);T(x,'Evaporator '+v.te+'°C',w/2,b+5,12,'center','#fff');
  H.dot(x,r,(t+b)/2,22,'#555');T(x,'Comp.',r,(t+b)/2+5,12,'center','#fff');x.fillStyle=SUN;x.fillRect(l-14,(t+b)/2-14,28,28);T(x,'Expansion valve',l+20,(t+b)/2+5,12)}};

/* 4.19 psychrometric chart */
S.psychro=el=>{const c=H.cv(el,300,'Psychrometric chart: dry bulb temperature on the x-axis, humidity ratio on the y-axis, curves of constant relative humidity');
 const v=H.ui(el,[['t','Dry bulb temp (°C)',0,45,1,30,a=>a],['rh','Relative humidity (%)',10,100,5,60,a=>a]],v=>{const ps=t=>0.61078*Math.exp(17.27*t/(t+237.3)),pv=v.rh/100*ps(v.t),W=0.622*pv/(101.325-pv),dp=237.3*Math.log(pv/0.61078)/(17.27-Math.log(pv/0.61078)),hh=1.005*v.t+W*(2501+1.88*v.t);v.ps=ps;
  return `Vapour pressure p<sub>v</sub> = φ p<sub>s</sub> = ${F(pv)} kPa<br>Humidity ratio ω = 0.622 p<sub>v</sub>/(p − p<sub>v</sub>) = <b>${F(W*1000)} g/kg dry air</b><br>Dew point = <b>${F(dp)} °C</b> · Enthalpy h = 1.005t + ω(2501 + 1.88t) = <b>${F(hh)} kJ/kg</b><br>At 100% RH: DBT = WBT = DPT.`});
 return dt=>{const [x,w,h]=H.fit(c),l=30,t=20,r=w-46,b=h-30;ln(x,[[l,b],[r,b],[r,t]],H.ink(),1.5);T(x,'DBT °C',(l+r)/2,b+18,12,'center');T(x,'ω',r+6,t+10,13);const X=tt=>l+(r-l)*tt/45,Y=W=>b-(b-t)*W/0.045,Wf=(tt,rh)=>{const pv=rh*v.ps(tt);return 0.622*pv/(101.325-pv)};
  [20,40,60,80,100].forEach(rh=>{const p=[];for(let tt=0;tt<=45;tt+=1)p.push([X(tt),Y(Math.min(.05,Wf(tt,rh/100)))]);ln(x,p,rh==100?COLD:'rgba(47,127,214,.45)',rh==100?3:1.5);T(x,rh+'%',p[p.length-1][0]-4,Math.max(t+8,p[p.length-1][1]),11,'right',COLD)});
  const Wp=Wf(v.t,v.rh/100);H.dot(x,X(v.t),Y(Wp),7,HOT);ln(x,[[X(v.t),Y(Wp)],[r,Y(Wp)]],HOT,1,[4,4])}};
}
