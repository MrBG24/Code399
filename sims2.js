/* Simulations for Units I and II. Uses helpers H from sims.js. */
{
const S=window.SIMS,H=window.H;
const two=el=>{const g=document.createElement('div');g.className='simgrid';el.appendChild(g);return g};
const ax=(x,l,t,r,b)=>{x.strokeStyle=H.ink();x.lineWidth=1.5;x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke()};
const ln=(x,pts,c,w=3,d)=>{x.strokeStyle=c;x.lineWidth=w;x.setLineDash(d||[]);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.setLineDash([])};
const arr=(x,x1,y1,x2,y2,c,w=3)=>{ln(x,[[x1,y1],[x2,y2]],c,w);const a=Math.atan2(y2-y1,x2-x1),h=10;x.fillStyle=c;x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4));x.lineTo(x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4));x.fill()};
const D2R=Math.PI/180,T=H.txt,F=H.fmt;

/* 1.1 resultant of two forces */
S.forces=el=>{const c=H.cv(el,300,'Two forces P and Q at an angle, with their resultant R drawn by the parallelogram law');
 const v=H.ui(el,[['P','Force P',5,100,5,40,a=>a+' N'],['Q','Force Q',5,100,5,30,a=>a+' N'],['t','Angle θ between them',0,180,5,60,a=>a+'°']],v=>{const R=Math.sqrt(v.P**2+v.Q**2+2*v.P*v.Q*Math.cos(v.t*D2R)),al=Math.atan2(v.Q*Math.sin(v.t*D2R),v.P+v.Q*Math.cos(v.t*D2R))/D2R;v.R=R;v.al=al;
  return `R = √(P² + Q² + 2PQ cos θ) = √(${v.P}² + ${v.Q}² + 2 × ${v.P} × ${v.Q} × cos ${v.t}°) = <b>${F(R)} N</b><br>Direction: tan α = Q sin θ/(P + Q cos θ) → α = <b>${F(al)}°</b> from P${v.t==90?'<br>θ = 90° → R = √(P² + Q²)':''}${v.P==v.Q?'<br>Equal forces → R = 2P cos(θ/2)':''}`});
 return ()=>{const [x,w,h]=H.fit(c),ox=w*.25,oy=h*.78,s=Math.min(w*.55,h*.6)/100,P=[ox+v.P*s,oy],Q=[ox+v.Q*s*Math.cos(v.t*D2R),oy-v.Q*s*Math.sin(v.t*D2R)],Rp=[P[0]+Q[0]-ox,P[1]+Q[1]-oy];
  ln(x,[P,Rp,Q],'#9aa3ad',1.5,[5,5]);arr(x,ox,oy,P[0],P[1],'#2f7fd6');arr(x,ox,oy,Q[0],Q[1],'#4f9e6b');arr(x,ox,oy,Rp[0],Rp[1],'#e8432e',4);H.dot(x,ox,oy,6,H.ink());
  T(x,'P',P[0]+6,P[1]+16,15,'left','#2f7fd6');T(x,'Q',Q[0]-4,Q[1]-8,15,'right','#4f9e6b');T(x,'R = '+F(v.R)+' N',Rp[0]+6,Rp[1]-6,15,'left','#e8432e');T(x,'parallelogram law',w-10,20,12,'right')}};

/* 1.3 block on an incline with friction */
S.incline=el=>{const c=H.cv(el,300,'A block on an inclined plane; it slides when the slope angle passes the angle of friction');const P={s:0,v:0};
 const v=H.ui(el,[['a','Slope angle α',0,60,1,20,a=>a+'°'],['m','Coefficient of friction μ',0.05,1,0.05,0.4]],v=>{const phi=Math.atan(v.m)/D2R;P.s=0;P.v=0;v.phi=phi;const W=100,N=W*Math.cos(v.a*D2R),Fd=W*Math.sin(v.a*D2R),Fm=v.m*N;
  return `Block weight W = 100 N. Angle of friction φ = tan⁻¹μ = <b>${F(phi)}°</b> (angle of repose)<br>Normal N = W cos α = ${F(N)} N · pull down slope = W sin α = ${F(Fd)} N · max friction μN = ${F(Fm)} N<br>${v.a>phi?'<b>α > φ → the block SLIDES</b>':'<b>α ≤ φ → the block stays still</b> (friction holds it)'}`});
 return dt=>{const [x,w,h]=H.fit(c),a=v.a*D2R,L=w*.8,x0=w*.1,y0=h*.85,x1=x0+L*Math.cos(a),y1=y0-L*Math.sin(a);
  if(v.a>v.phi){P.v+=9.81*(Math.sin(a)-v.m*Math.cos(a))*dt*.4;P.s+=P.v*dt*60;if(P.s>L*.7){P.s=0;P.v=0}}
  x.fillStyle='rgba(181,82,59,.25)';x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y0);x.lineTo(x1,y1);x.fill();ln(x,[[x0,y0],[x1,y1]],'#b5523b',4);
  const d=L*.8-P.s,cx=x0+d*Math.cos(a),cy=y0-d*Math.sin(a);x.save();x.translate(cx,cy);x.rotate(-a);x.fillStyle='#2f7fd6';x.fillRect(-22,-34,44,34);x.restore();
  const mx=cx-17*Math.sin(a),my=cy-17*Math.cos(a);arr(x,mx,my,mx,my+60,'#e8432e');T(x,'W',mx+6,my+60,13,'left','#e8432e');arr(x,mx,my,mx-45*Math.sin(a),my-45*Math.cos(a),'#4f9e6b');T(x,'N',mx-45*Math.sin(a)-4,my-45*Math.cos(a)-4,13,'right','#4f9e6b');
  arr(x,cx,cy,cx+40*Math.cos(a),cy-40*Math.sin(a),'#f39237');T(x,'friction',cx+44*Math.cos(a),cy-44*Math.sin(a),12,'left','#f39237');T(x,'α = '+v.a+'°',x1-50,y0-8,13)}};

/* 1.6 projectile */
S.projectile=el=>{const c=H.cv(el,300,'A ball thrown at an angle follows a parabola');const P={t:0};
 const v=H.ui(el,[['u','Launch speed u',5,40,1,20,a=>a+' m/s'],['th','Launch angle θ',5,85,1,45,a=>a+'°']],v=>{const g=9.81,s=Math.sin(v.th*D2R),c2=Math.cos(v.th*D2R);v.T=2*v.u*s/g;v.Rg=v.u**2*Math.sin(2*v.th*D2R)/g;v.Hm=v.u**2*s*s/(2*g);P.t=0;
  return `Time of flight T = 2u sin θ/g = <b>${F(v.T)} s</b><br>Range R = u² sin 2θ/g = <b>${F(v.Rg)} m</b> (biggest at θ = 45°)<br>Max height H = u² sin²θ/(2g) = <b>${F(v.Hm)} m</b>`});
 return dt=>{const [x,w,h]=H.fit(c),g=9.81,sc=Math.min((w-50)/(v.u**2/g),(h-60)/(v.u**2/(2*g)));P.t+=dt;if(P.t>v.T+0.6)P.t=0;const tt=Math.min(P.t,v.T);
  x.fillStyle='#4f9e6b';x.fillRect(0,h-16,w,16);const X=t=>20+v.u*Math.cos(v.th*D2R)*t*sc,Y=t=>h-16-(v.u*Math.sin(v.th*D2R)*t-g*t*t/2)*sc;
  const pts=[];for(let i=0;i<=60;i++){const t=v.T*i/60;pts.push([X(t),Y(t)])}ln(x,pts,'#9aa3ad',2,[5,5]);H.dot(x,X(tt),Y(tt),8,'#e8432e');
  T(x,'R = '+F(v.Rg)+' m',X(v.T),h-22,13,'right');T(x,'H = '+F(v.Hm)+' m',X(v.T/2),Y(v.T/2)-10,13,'center')}};

/* SHM / spring-mass with damping */
S.spring=el=>{const g=two(el),c=H.cv(g,300,'A mass on a spring bouncing up and down; damping makes it die away'),c2=H.cv(g,300,'Graph of displacement against time');const P={t:0,h:[]};
 const v=H.ui(el,[['k','Spring stiffness k',100,5000,100,1000,a=>a+' N/m'],['m','Mass m',1,20,1,5,a=>a+' kg'],['z','Damping ratio ζ',0,1.2,0.05,0.1]],v=>{v.wn=Math.sqrt(v.k/v.m);v.fn=v.wn/(2*Math.PI);P.t=0;P.h=[];
  return `ω<sub>n</sub> = √(k/m) = √(${v.k}/${v.m}) = <b>${F(v.wn)} rad/s</b> · f<sub>n</sub> = ω<sub>n</sub>/2π = <b>${F(v.fn)} Hz</b> · period = ${F(1/v.fn)} s<br>Static deflection δ = mg/k = ${F(v.m*9.81/v.k*1000)} mm → f<sub>n</sub> = 0.4985/√δ(m)<br>ζ = ${v.z}: ${v.z==0?'undamped – goes on forever':v.z<1?'<b>under-damped</b> – oscillates and dies away':v.z==1?'<b>critically damped</b> – returns fastest without oscillating':'<b>over-damped</b> – creeps back slowly, no oscillation'}`});
 const disp=t=>{const z=v.z,wn=v.wn;if(z<1){const wd=wn*Math.sqrt(1-z*z);return Math.exp(-z*wn*t)*Math.cos(wd*t)}if(Math.abs(z-1)<1e-6)return Math.exp(-wn*t)*(1+wn*t);const s=Math.sqrt(z*z-1),r1=-wn*(z-s),r2=-wn*(z+s);return (r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r2-r1)};
 return dt=>{const sl=Math.max(.15,Math.min(1,3/v.fn));P.t+=dt*sl;const tm=6/v.fn;if(P.t>tm){P.t=0}const y=disp(P.t);
  let [x,w,h]=H.fit(c);const cx=w/2,top=20,eq=h*.55,my=eq+y*h*.25;x.fillStyle='#8a939b';x.fillRect(cx-60,top-8,120,8);x.strokeStyle=H.ink();x.lineWidth=2;x.beginPath();x.moveTo(cx,top);for(let i=1;i<=16;i++)x.lineTo(cx+(i%2?14:-14),top+(my-30-top)*i/16);x.lineTo(cx,my-30);x.stroke();
  x.fillStyle='#2f7fd6';x.fillRect(cx-30,my-30,60,50);T(x,'m',cx,my+2,16,'center','#fff');ln(x,[[cx-80,eq],[cx+80,eq]],'#9aa3ad',1,[4,4]);
  [x,w,h]=H.fit(c2);const l=30,r=w-10,t0=20,b=h-30,mid=(t0+b)/2;ax(x,l,t0,r,b);ln(x,[[l,mid],[r,mid]],'#9aa3ad',1,[4,4]);const pts=[];for(let i=0;i<=200;i++){const t=tm*i/200;pts.push([l+(r-l)*i/200,mid-disp(t)*(b-t0)*.45])}ln(x,pts,'#e8432e',2.5);H.dot(x,l+(r-l)*P.t/tm,mid-y*(b-t0)*.45,6,'#2f7fd6');T(x,'time →',(l+r)/2,b+20,12,'center')}};

/* forced vibration response */
S.resonance=el=>{const c=H.cv(el,300,'Magnification factor against frequency ratio for different damping');
 const v=H.ui(el,[['r','Frequency ratio ω/ω<sub>n</sub>',0,3,0.05,0.8],['z','Damping ratio ζ',0.05,1,0.05,0.2]],v=>{const MF=1/Math.sqrt((1-v.r**2)**2+(2*v.z*v.r)**2),TR=Math.sqrt(1+(2*v.z*v.r)**2)/Math.sqrt((1-v.r**2)**2+(2*v.z*v.r)**2);v.MF=MF;
  return `Magnification factor MF = 1/√[(1 − r²)² + (2ζr)²] = <b>${F(MF)}</b><br>Transmissibility TR = ${F(TR)} ${v.r>Math.SQRT2?'→ <b>isolation works</b> (r > √2, TR < 1)':'→ no isolation (r < √2, TR ≥ 1)'}<br>${Math.abs(v.r-1)<0.1?'<b>Resonance!</b> ω ≈ ω<sub>n</sub> – amplitude limited only by damping':''}`});
 return ()=>{const [x,w,h]=H.fit(c),l=40,r=w-12,t=20,b=h-36,X=q=>l+q/3*(r-l),Y=m=>b-Math.min(m,5)/5*(b-t);ax(x,l,t,r,b);
  [0.1,0.25,0.5,1].forEach((z,k)=>{const pts=[];for(let i=0;i<=150;i++){const q=3*i/150;pts.push([X(q),Y(1/Math.sqrt((1-q*q)**2+(2*z*q)**2))])}ln(x,pts,['#e8432e','#f39237','#2f7fd6','#4f9e6b'][k],1.5);T(x,'ζ='+z,X(1)+4,Y(1/(2*z))+(k*0+12),11,'left')});
  ln(x,[[X(v.r),b],[X(v.r),t]],H.ink(),1.5,[5,5]);H.dot(x,X(v.r),Y(v.MF),7,H.ink());ln(x,[[X(Math.SQRT2),b],[X(Math.SQRT2),b-12]],'#7b2cbf',3);T(x,'√2',X(Math.SQRT2),b+14,12,'center','#7b2cbf');T(x,'1',X(1),b+14,12,'center');T(x,'ω/ωn →',(l+r)/2,b+30,12,'center');T(x,'MF',l+4,t+10,12)}};

/* gears */
S.gears=el=>{const c=H.cv(el,280,'Two meshing gears turning in opposite directions; the small one spins faster');const P={a:0};
 const v=H.ui(el,[['T1','Driver teeth T₁',10,60,1,20],['T2','Driven teeth T₂',10,90,1,40],['N1','Driver speed N₁',100,2000,50,1000,a=>a+' rpm']],v=>{v.N2=v.N1*v.T1/v.T2;return `Velocity ratio = N₁/N₂ = T₂/T₁ = ${v.T2}/${v.T1} = <b>${F(v.T2/v.T1)}</b><br>N₂ = N₁ × T₁/T₂ = ${v.N1} × ${v.T1}/${v.T2} = <b>${F(v.N2)} rpm</b> (opposite direction)<br>Pitch-line speed is the SAME for both gears: πd₁N₁ = πd₂N₂`});
 const gear=(x,cx,cy,R,n,ang,col)=>{x.fillStyle=col;x.beginPath();for(let i=0;i<n*2;i++){const a=ang+i*Math.PI/n,rr=i%2?R:R+R*.12/Math.max(1,n/20)+5;x.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));x.lineTo(cx+rr*Math.cos(a+Math.PI/n),cy+rr*Math.sin(a+Math.PI/n))}x.fill();H.dot(x,cx,cy,6,'#fff');ln(x,[[cx,cy],[cx+R*.8*Math.cos(ang),cy+R*.8*Math.sin(ang)]],'#fff',3)};
 return dt=>{const [x,w,h]=H.fit(c),m=Math.min((w-40)/(v.T1+v.T2)/1.25,(h-60)/Math.max(v.T1,v.T2)/1.2),R1=v.T1*m/2,R2=v.T2*m/2,cy=h/2,c1=w/2-(R1+R2)/2,c2=c1+R1+R2;P.a+=dt*v.N1/600;
  gear(x,c1,cy,R1,v.T1,P.a,'#2f7fd6');gear(x,c2,cy,R2,v.T2,-P.a*v.T1/v.T2+Math.PI/v.T2,'#e8432e');T(x,'driver '+v.N1+' rpm',c1,cy+R1+24,12,'center');T(x,'driven '+F(v.N2)+' rpm',c2,cy+R2+24 > h-4?h-4:cy+R2+24,12,'center')}};

/* four-bar linkage */
S.fourbar=el=>{const c=H.cv(el,300,'A four-bar linkage: the crank turns fully and the rocker swings');const P={a:0};
 const v=H.ui(el,[['s','Crank (shortest) s',20,80,5,40,a=>a+' mm'],['l','Coupler',60,160,5,120,a=>a+' mm'],['p','Rocker',40,160,5,100,a=>a+' mm'],['q','Fixed link',60,160,5,140,a=>a+' mm']],v=>{const L=[v.s,v.l,v.p,v.q],mx=Math.max(...L),mn=Math.min(...L),ok=mx+mn<=L.reduce((a,b)=>a+b)-mx-mn;
  return `Grashof's law: s + l ≤ p + q (shortest + longest ≤ sum of other two)<br>${mn}+${mx} = ${mn+mx} ${ok?'≤':'>'} ${L.reduce((a,b)=>a+b)-mx-mn} → ${ok?'<b>Grashof linkage</b>: at least one link can rotate fully':'<b>Non-Grashof</b>: no link can make a full turn (triple rocker)'}<br>Fixing the link next to the shortest → crank-rocker; fixing the shortest → double crank; fixing the opposite one → double rocker.`});
 return dt=>{const [x,w,h]=H.fit(c),sc=Math.min(w/(v.q+v.s+v.p)*0.9,h/(v.l+v.s)*0.7),A=[w/2-v.q*sc/2,h*.7],D=[A[0]+v.q*sc,A[1]];P.a+=dt*1.2;
  const B=[A[0]+v.s*sc*Math.cos(P.a),A[1]-v.s*sc*Math.sin(P.a)],dx=D[0]-B[0],dy=D[1]-B[1],d=Math.hypot(dx,dy),L2=v.l*sc,L3=v.p*sc;
  x.fillStyle='#8a939b';x.fillRect(A[0]-10,A[1]+6,D[0]-A[0]+20,8);
  if(d>L2+L3||d<Math.abs(L2-L3)){T(x,'this crank position is impossible – the links cannot close',w/2,24,13,'center','#e8432e');ln(x,[A,B],'#2f7fd6',6);return}
  const a2=Math.acos((L2*L2+d*d-L3*L3)/(2*L2*d)),base=Math.atan2(dy,dx),C=[B[0]+L2*Math.cos(base-a2),B[1]+L2*Math.sin(base-a2)];
  ln(x,[A,B],'#2f7fd6',7);ln(x,[B,C],'#f39237',7);ln(x,[C,D],'#4f9e6b',7);[A,B,C,D].forEach(p=>H.dot(x,p[0],p[1],6,H.ink()));T(x,'crank',(A[0]+B[0])/2-8,(A[1]+B[1])/2,12,'right','#2f7fd6');T(x,'coupler',(B[0]+C[0])/2,(B[1]+C[1])/2-8,12,'center','#f39237');T(x,'rocker',(C[0]+D[0])/2+8,(C[1]+D[1])/2,12,'left','#4f9e6b');T(x,'fixed link',(A[0]+D[0])/2,A[1]+30,12,'center')}};

/* governor (Watt / Porter) */
S.governor=el=>{const c=H.cv(el,300,'A Watt governor: balls fly out and the sleeve rises as speed increases');const P={a:0};
 const v=H.ui(el,[['N','Spindle speed N',40,200,5,80,a=>a+' rpm']],v=>{const w=2*Math.PI*v.N/60,hh=9.81/(w*w);v.hh=hh;return `Watt governor height h = g/ω² = 895/N² (m) = <b>${F(hh*1000)} mm</b><br>Faster → balls fly out → h smaller → sleeve rises → fuel/steam valve closes a little.<br>Flywheel smooths speed within ONE cycle; governor controls MEAN speed over many cycles.`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2,top=30,hpx=Math.min(h-90,Math.max(30,v.hh*1000*1.2)),Lp=Math.min(h-60,200),ang=Math.acos(Math.min(.99,hpx/Lp));P.a+=dt*v.N/30;
  ln(x,[[cx,10],[cx,h-10]],H.ink(),4);const rr=Lp*Math.sin(ang)*Math.abs(Math.cos(P.a))+0;const bx1=cx-Lp*Math.sin(ang)*Math.cos(P.a),bx2=cx+Lp*Math.sin(ang)*Math.cos(P.a),by=top+hpx;
  ln(x,[[cx,top],[bx1,by]],'#8a939b',3);ln(x,[[cx,top],[bx2,by]],'#8a939b',3);const sy=top+2*hpx;ln(x,[[bx1,by],[cx,Math.min(h-20,sy)]],'#8a939b',2);ln(x,[[bx2,by],[cx,Math.min(h-20,sy)]],'#8a939b',2);
  H.dot(x,bx1,by,14,'#e8432e');H.dot(x,bx2,by,14,'#e8432e');x.fillStyle='#2f7fd6';x.fillRect(cx-14,Math.min(h-26,sy)-6,28,14);ln(x,[[cx-50,top],[cx-50,by]],'#4f9e6b',1.5,[4,4]);T(x,'h',cx-56,(top+by)/2,14,'right','#4f9e6b');T(x,'sleeve',cx+20,Math.min(h-26,sy)+4,12,'left','#2f7fd6')}};

/* rotating unbalance */
S.balance=el=>{const c=H.cv(el,300,'Masses on a rotating shaft: their centrifugal forces add as vectors; a balance mass cancels the resultant');const P={a:0};
 const v=H.ui(el,[['m1','Mass 1 × radius',0,100,5,60,a=>a+' kg·mm'],['m2','Mass 2 × radius',0,100,5,40,a=>a+' kg·mm'],['th','Angle between them',0,180,5,90,a=>a+'°']],v=>{const rx=v.m1+v.m2*Math.cos(v.th*D2R),ry=v.m2*Math.sin(v.th*D2R);v.R=Math.hypot(rx,ry);v.ang=Math.atan2(ry,rx);
  return `Unbalance (mr) adds like vectors: Σmr = √(Σmr cos θ)² + (Σmr sin θ)²) = <b>${F(v.R)} kg·mm</b><br>Balance mass: same mr = ${F(v.R)}, placed exactly OPPOSITE the resultant (at ${F(v.ang/D2R+180)}°).<br>Centrifugal force F = m r ω² grows with the SQUARE of speed.`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2,cy=h/2,s=Math.min(w,h)*.38/100;P.a+=dt*2;const rot=(a)=>[Math.cos(a+P.a),Math.sin(a+P.a)];
  x.strokeStyle='#9aa3ad';x.lineWidth=1;x.beginPath();x.arc(cx,cy,100*s,0,7);x.stroke();H.dot(x,cx,cy,8,H.ink());
  [[v.m1,0,'#2f7fd6'],[v.m2,v.th*D2R,'#4f9e6b']].forEach(([m,a,col])=>{const [u,q]=rot(-a);if(m>0){ln(x,[[cx,cy],[cx+u*m*s,cy+q*m*s]],col,3);H.dot(x,cx+u*m*s,cy+q*m*s,6+m/12,col)}});
  if(v.R>1){const [u,q]=rot(-v.ang);arr(x,cx,cy,cx+u*v.R*s,cy+q*v.R*s,'#e8432e',2);const [u2,q2]=rot(-v.ang+Math.PI);H.dot(x,cx+u2*v.R*s,cy+q2*v.R*s,8,'#f6b11c');T(x,'balance mass',cx+u2*v.R*s,cy+q2*v.R*s-12,12,'center')}
  T(x,'red arrow = unbalance',10,20,12,'left','#e8432e')}};

/* stress-strain (tension test) */
S.stressstrain=el=>{const g=two(el),c=H.cv(g,300,'A bar being pulled in a tension test and stretching'),c2=H.cv(g,300,'Stress-strain curve of mild steel with elastic limit, yield, ultimate and breaking points');const P={e:0};
 const v=H.ui(el,[['P','Load P',0,160,2,40,a=>a+' kN'],['d','Bar diameter d',10,30,1,20,a=>a+' mm'],['L','Length L',100,1000,50,500,a=>a+' mm']],v=>{const A=Math.PI*v.d**2/4,s=v.P*1000/A,E=200000,e=s/E;v.s=s;v.dl=Math.min(s,250)/E*v.L;
  return `Area A = πd²/4 = ${F(A)} mm² · stress σ = P/A = <b>${F(s)} N/mm² (MPa)</b><br>${s<=250?`Elastic (below yield 250 MPa): strain ε = σ/E = ${F(e)} · elongation δ = PL/AE = <b>${F(s/E*v.L)} mm</b>`:'<b>Past yield (250 MPa) – permanent stretch!</b> Hooke\'s law no longer holds.'}<br>Steel E = 200 GPa = 2 × 10⁵ N/mm²`});
 return ()=>{let [x,w,h]=H.fit(c);const len=h*.55+Math.min(v.s,420)/420*h*.2,wd=v.d*2*Math.max(.55,1-Math.max(0,v.s-380)/200);x.fillStyle='#8a939b';x.fillRect(w/2-40,10,80,16);x.fillRect(w/2-40,10+len+20,80,16);
  x.fillStyle=v.s>250?'#e8432e':'#2f7fd6';x.fillRect(w/2-wd/2,26,wd,len);arr(x,w/2,10+len+40,w/2,h-6,'#f39237',3);T(x,'P',w/2+10,h-10,14,'left','#f39237');
  [x,w,h]=H.fit(c2);const l=40,r=w-12,t=20,b=h-34,X=q=>l+q*(r-l),Y=q=>b-q/450*(b-t);ax(x,l,t,r,b);
  const pts=[[0,0],[.08,250],[.1,255],[.13,245],[.18,250],[.5,420],[.75,440],[.95,360]];ln(x,pts.map(p=>[X(p[0]),Y(p[1])]),'#e8432e');
  [['elastic limit',.08,250],['yield',.13,245],['ultimate',.75,440],['break',.95,360]].forEach(p=>{H.dot(x,X(p[1]),Y(p[2]),4,H.ink());T(x,p[0],X(p[1])+6,Y(p[2])-6,11)});
  const sv=Math.min(v.s,440),ex=sv<=250?sv/250*.08:.5;H.dot(x,X(ex),Y(sv),7,'#2f7fd6');T(x,'strain ε →',(l+r)/2,b+24,12,'center');T(x,'stress σ',l+4,t-6,12)}};

/* Mohr's circle */
S.mohr=el=>{const c=H.cv(el,320,"Mohr's circle for a 2-D stress state showing principal stresses and maximum shear");
 const v=H.ui(el,[['sx','σx',-100,150,5,80,a=>a+' MPa'],['sy','σy',-100,150,5,20,a=>a+' MPa'],['t','τxy',-80,80,5,30,a=>a+' MPa']],v=>{const cc=(v.sx+v.sy)/2,R=Math.hypot((v.sx-v.sy)/2,v.t);v.c=cc;v.R=R;const th=0.5*Math.atan2(2*v.t,v.sx-v.sy)/D2R;
  return `Centre C = (σx + σy)/2 = ${F(cc)} · radius R = √[((σx − σy)/2)² + τ²] = ${F(R)}<br>Principal stresses σ₁ = C + R = <b>${F(cc+R)} MPa</b>, σ₂ = C − R = <b>${F(cc-R)} MPa</b><br>Max shear τ<sub>max</sub> = R = <b>${F(R)} MPa</b> · principal plane angle θ<sub>p</sub> = ${F(th)}°`});
 return ()=>{const [x,w,h]=H.fit(c),cy=h/2,s=Math.min(w,h)*.42/Math.max(60,Math.abs(v.c)+v.R),cx=w/2-v.c*s;ln(x,[[10,cy],[w-10,cy]],H.ink(),1.5);ln(x,[[cx,10],[cx,h-10]],H.ink(),1.5);
  x.strokeStyle='#e8432e';x.lineWidth=3;x.beginPath();x.arc(cx+v.c*s,cy,v.R*s,0,7);x.stroke();const A=[cx+v.sx*s,cy-v.t*s],B=[cx+v.sy*s,cy+v.t*s];ln(x,[A,B],'#2f7fd6',2);H.dot(x,A[0],A[1],6,'#2f7fd6');H.dot(x,B[0],B[1],6,'#2f7fd6');
  H.dot(x,cx+(v.c+v.R)*s,cy,6,'#4f9e6b');H.dot(x,cx+(v.c-v.R)*s,cy,6,'#4f9e6b');T(x,'σ₁',cx+(v.c+v.R)*s+4,cy+16,13,'left','#4f9e6b');T(x,'σ₂',cx+(v.c-v.R)*s-4,cy+16,13,'right','#4f9e6b');
  H.dot(x,cx+v.c*s,cy-v.R*s,5,'#f39237');T(x,'τmax',cx+v.c*s,cy-v.R*s-8,12,'center','#f39237');T(x,'σ →',w-12,cy-6,12,'right');T(x,'τ',cx+6,16,12)}};

/* simply supported beam with point load */
S.beam=el=>{const c=H.cv(el,360,'Simply supported beam with a point load: reactions, shear force and bending moment diagrams');
 const v=H.ui(el,[['W','Load W',5,100,5,40,a=>a+' kN'],['a','Load position a from left',0.5,5.5,0.5,2,a=>a+' m']],v=>{const L=6,b=L-v.a,RA=v.W*b/L,RB=v.W*v.a/L,M=v.W*v.a*b/L;v.RA=RA;v.RB=RB;v.M=M;
  return `Span L = 6 m. R<sub>A</sub> = Wb/L = <b>${F(RA)} kN</b>, R<sub>B</sub> = Wa/L = <b>${F(RB)} kN</b><br>Max bending moment (under the load) M = Wab/L = <b>${F(M)} kN·m</b>${v.a==3?' = WL/4 (load at centre)':''}<br>Shear force jumps by W under the load; BM is maximum where SF changes sign.`});
 return ()=>{const [x,w,h]=H.fit(c),l=30,r=w-30,X=q=>l+q/6*(r-l),by=60;x.fillStyle='#b5523b';x.fillRect(l,by,r-l,10);
  x.fillStyle=H.ink();[l,r].forEach(p=>{x.beginPath();x.moveTo(p,by+10);x.lineTo(p-10,by+26);x.lineTo(p+10,by+26);x.fill()});arr(x,X(v.a),10,X(v.a),by-2,'#e8432e');T(x,v.W+' kN',X(v.a)+6,22,12,'left','#e8432e');
  T(x,'RA '+F(v.RA),l,by+42,11,'center');T(x,'RB '+F(v.RB),r,by+42,11,'center');
  const sy=170,ss=50/100;T(x,'SFD',4,sy-30,12);ln(x,[[l,sy],[r,sy]],'#9aa3ad',1);x.fillStyle='rgba(47,127,214,.35)';x.fillRect(l,sy-v.RA*ss,X(v.a)-l,v.RA*ss);x.fillRect(X(v.a),sy,r-X(v.a),v.RB*ss);
  const my=h-20,ms=Math.min(110/(v.M||1),1.2);T(x,'BMD',4,my-100,12);ln(x,[[l,my],[r,my]],'#9aa3ad',1);x.fillStyle='rgba(232,67,46,.35)';x.beginPath();x.moveTo(l,my);x.lineTo(X(v.a),my-v.M*ms);x.lineTo(r,my);x.fill();T(x,'Mmax '+F(v.M),X(v.a),my-v.M*ms-6,12,'center','#e8432e')}};

/* torsion */
S.torsion=el=>{const c=H.cv(el,280,'A shaft twisted by a torque: shear stress is zero at the centre and maximum at the surface');const P={a:0};
 const v=H.ui(el,[['Pw','Power P',1,100,1,20,a=>a+' kW'],['N','Speed N',100,3000,50,1000,a=>a+' rpm'],['d','Shaft diameter d',20,100,5,40,a=>a+' mm']],v=>{const Tq=60*v.Pw*1000/(2*Math.PI*v.N),tau=16*Tq*1000/(Math.PI*v.d**3);v.tau=tau;
  return `Torque T = 60P/(2πN) = 60 × ${v.Pw*1000}/(2π × ${v.N}) = <b>${F(Tq)} N·m</b><br>Max shear stress τ = 16T/(πd³) = <b>${F(tau)} N/mm²</b><br>Torsion equation: T/J = τ/R = Gθ/L · J = πd⁴/32 · hollow shaft is stronger for the same weight`});
 return dt=>{const [x,w,h]=H.fit(c),cy=h*.4,l=40,r=w*.62,R=Math.min(50,h*.25);P.a+=dt*v.N/300;x.fillStyle='#8a939b';x.fillRect(l,cy-R,r-l,2*R);
  for(let i=0;i<8;i++){const u=(i/8+P.a/20)%1,xx=l+u*(r-l);ln(x,[[xx,cy-R],[xx+R*.6,cy+R]],'#5a6470',1.5)}x.fillStyle='#4f4f4f';x.fillRect(l-14,cy-R-10,14,2*R+20);
  const cx=w*.82,cr=Math.min(w*.14,h*.3);x.strokeStyle=H.ink();x.lineWidth=2;x.beginPath();x.arc(cx,cy,cr,0,7);x.stroke();for(let k=1;k<=4;k++){const rr=cr*k/4;arr(x,cx+rr,cy,cx+rr,cy-rr*.6*(v.tau/120+.3),'#e8432e',2)}
  T(x,'τ = 0 at centre, max at surface',w/2,cy+cr+22,12,'center');T(x,'τmax = '+F(v.tau)+' MPa',w/2,h-12,14,'center','#e8432e')}};

/* thin cylinder */
S.cylinder=el=>{const c=H.cv(el,280,'Thin cylinder under internal pressure: hoop stress is twice the longitudinal stress');
 const v=H.ui(el,[['p','Internal pressure p',0.5,10,0.5,2,a=>a+' MPa'],['d','Diameter d',200,2000,50,1000,a=>a+' mm'],['t','Wall thickness t',2,30,1,10,a=>a+' mm']],v=>{const sh=v.p*v.d/(2*v.t),sl=v.p*v.d/(4*v.t);v.sh=sh;v.sl=sl;
  return `Hoop (circumferential) stress σ<sub>h</sub> = pd/2t = <b>${F(sh)} MPa</b><br>Longitudinal stress σ<sub>l</sub> = pd/4t = <b>${F(sl)} MPa</b> (exactly half) · thin if d/t > 20: here ${F(v.d/v.t)}<br>Thin sphere: σ = pd/4t in every direction – a sphere is twice as strong as a cylinder.`});
 return ()=>{const [x,w,h]=H.fit(c),cx=w*.42,cy=h/2,Rx=Math.min(w*.32,180),Ry=Math.min(h*.32,80);x.fillStyle='rgba(47,127,214,.2)';x.strokeStyle='#2f7fd6';x.lineWidth=Math.max(2,v.t/2);x.beginPath();x.ellipse(cx,cy,Rx,Ry,0,0,7);x.fill();x.stroke();
  for(let i=0;i<8;i++){const a=i*Math.PI/4;arr(x,cx+Rx*.45*Math.cos(a),cy+Ry*.45*Math.sin(a),cx+Rx*.85*Math.cos(a),cy+Ry*.85*Math.sin(a),'#9aa3ad',1.5)}
  const s=Math.min(1,60/Math.max(v.sh,1));arr(x,cx,cy-Ry-4,cx+Math.max(16,v.sh*s*1.5),cy-Ry-4,'#e8432e',4);T(x,'hoop σh',cx,cy-Ry-14,13,'left','#e8432e');
  arr(x,cx+Rx+4,cy,cx+Rx+4+Math.max(10,v.sl*s*1.5),cy,'#f39237',4);T(x,'σl',cx+Rx+10,cy+18,13,'left','#f39237');T(x,'p',cx,cy+5,16,'center','#2f7fd6')}};

/* Euler column */
S.column=el=>{const c=H.cv(el,300,'A slender column buckling sideways under an axial load; end conditions change the effective length');const ends=[['Both ends hinged',1],['One fixed, one free',2],['Both ends fixed',0.5],['One fixed, one hinged',1/Math.SQRT2]];
 const v=H.ui(el,[['e','End condition',0,3,1,0,a=>ends[a][0]+' (Le = '+F(ends[a][1])+'L)'],['L','Length L',1,6,0.5,3,a=>a+' m']],v=>{const E=200e3,I=Math.PI*50**4/64,Le=ends[v.e][1]*v.L*1000,Pc=Math.PI**2*E*I/Le**2;v.k=ends[v.e][1];
  return `Euler load P<sub>cr</sub> = π²EI/L<sub>e</sub>² (steel E = 200 GPa, solid rod d = 50 mm)<br>L<sub>e</sub> = ${F(v.k)} × ${v.L} m = ${F(Le/1000)} m → P<sub>cr</sub> = <b>${F(Pc/1000)} kN</b><br>Compared with both-hinged, this column carries <b>${F(1/v.k**2)}×</b> the load (1/k²).`});
 return ()=>{const [x,w,h]=H.fit(c),cx=w/2,t=30,b=h-20,L=b-t,amp=30;const e=v.e;let pts=[];for(let i=0;i<=40;i++){const s=i/40;let dx;if(e==0)dx=Math.sin(Math.PI*s);else if(e==1)dx=1-Math.cos(Math.PI*s/2);else if(e==2)dx=(1-Math.cos(2*Math.PI*s))/2;else dx=Math.sin(Math.PI*s*1.43)*Math.max(0,1-s*0.3)*s*1.3;pts.push([cx+dx*amp,b-s*L])}
  ln(x,[[cx,t],[cx,b]],'#9aa3ad',1.5,[5,5]);ln(x,pts,'#2f7fd6',8);arr(x,pts[40][0],t-26,pts[40][0],t-2,'#e8432e',3);x.fillStyle='#8a939b';x.fillRect(cx-40,b,80,10);if(e!=0)x.fillRect(cx-40,b-4,80,6);if(e==2||e==3){}T(x,'P',pts[40][0]+8,t-10,14,'left','#e8432e');T(x,ends[e][0],w-10,20,12,'right')}};

/* helical spring */
S.helical=el=>{const c=H.cv(el,280,'A close-coiled helical spring compressing under load');
 const v=H.ui(el,[['W','Load W',50,1000,50,300,a=>a+' N'],['D','Mean coil diameter D',20,80,5,40,a=>a+' mm'],['d','Wire diameter d',3,10,0.5,5,a=>a+' mm'],['n','Active coils n',4,20,1,10]],v=>{const G=80000,dl=8*v.W*v.D**3*v.n/(G*v.d**4),C=v.D/v.d,K=(4*C-1)/(4*C-4)+0.615/C,tau=K*8*v.W*v.D/(Math.PI*v.d**3);v.dl=dl;
  return `Deflection δ = 8WD³n/(Gd⁴) = <b>${F(dl)} mm</b> · stiffness k = W/δ = ${F(v.W/dl)} N/mm<br>Spring index C = D/d = ${F(C)} · Wahl factor K = (4C−1)/(4C−4) + 0.615/C = ${F(K)}<br>Max shear stress τ = K·8WD/(πd³) = <b>${F(tau)} MPa</b> (G = 80 GPa)`});
 return ()=>{const [x,w,h]=H.fit(c),cx=w/2,top=30,free=h-70,len=Math.max(30,free-Math.min(free*.8,v.dl*2)),wd=v.D*1.5,bot=top+len;x.fillStyle='#8a939b';x.fillRect(cx-wd,top-10,wd*2,10);x.fillRect(cx-wd,bot,wd*2,10);
  x.strokeStyle='#2f7fd6';x.lineWidth=v.d;x.beginPath();for(let i=0;i<=v.n*20;i++){const s=i/(v.n*20);x.lineTo(cx+wd*.8*Math.sin(s*v.n*2*Math.PI),top+s*len)}x.stroke();arr(x,cx,h-6,cx,bot+12,'#e8432e',3);T(x,'W = '+v.W+' N',cx+10,h-10,13,'left','#e8432e')}};

/* belt friction */
S.belt=el=>{const c=H.cv(el,280,'A belt over a pulley: tight side tension T1, slack side T2, ratio e^(μθ)');const P={a:0};
 const v=H.ui(el,[['m','Coefficient of friction μ',0.1,0.6,0.05,0.3],['th','Angle of lap θ',90,270,5,180,a=>a+'°'],['T2','Slack side tension T₂',100,1000,50,400,a=>a+' N'],['V','Belt speed v',2,30,1,10,a=>a+' m/s']],v=>{const r=Math.exp(v.m*v.th*D2R);v.T1=v.T2*r;
  return `T₁/T₂ = e<sup>μθ</sup> = e<sup>${v.m} × ${F(v.th*D2R)}</sup> = <b>${F(r)}</b> → T₁ = <b>${F(v.T1)} N</b><br>Power P = (T₁ − T₂)v = (${F(v.T1)} − ${v.T2}) × ${v.V} = <b>${F((v.T1-v.T2)*v.V/1000)} kW</b><br>θ in RADIANS! Max power when the centrifugal tension T<sub>c</sub> = T<sub>max</sub>/3.`});
 return dt=>{const [x,w,h]=H.fit(c),r1=Math.min(h*.3,70),c1=[w*.28,h/2],c2=[w*.75,h/2],r2=r1*.6;P.a+=dt*v.V/8;
  [[c1,r1],[c2,r2]].forEach(([p,r],k)=>{x.fillStyle='#8a939b';x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();ln(x,[[p[0],p[1]],[p[0]+r*Math.cos(P.a*(k?r1/r2:1)),p[1]+r*Math.sin(P.a*(k?r1/r2:1))]],'#fff',3)});
  ln(x,[[c1[0],c1[1]-r1],[c2[0],c2[1]-r2]],'#e8432e',2+v.T1/300);ln(x,[[c1[0],c1[1]+r1],[c2[0],c2[1]+r2]],'#2f7fd6',2+v.T2/300);
  T(x,'tight T₁ = '+F(v.T1)+' N',w/2,c1[1]-r1-10,13,'center','#e8432e');T(x,'slack T₂ = '+v.T2+' N',w/2,c1[1]+r1+22,13,'center','#2f7fd6')}};

/* cam & follower */
S.cam=el=>{const g=two(el),c=H.cv(g,300,'A cam rotating and pushing a follower up and down'),c2=H.cv(g,300,'Follower displacement diagram for one cam revolution');const P={a:0};const mo=['Uniform velocity','Simple harmonic','Uniform acceleration (parabolic)','Cycloidal'];
 const v=H.ui(el,[['m','Follower motion',0,3,1,1,a=>mo[a]],['L','Lift',10,40,5,25,a=>a+' mm']],v=>`Rise 0–120°, dwell 120–180°, return 180–300°, dwell 300–360°.<br>${['Uniform velocity: infinite acceleration at start and end – only for slow cams.','SHM: smooth; acceleration jumps at the ends – medium speeds.','Parabolic: constant ± acceleration – lowest max acceleration.','Cycloidal: zero acceleration at both ends – best for HIGH speeds (no jerk at ends).'][v.m]}`);
 const s=(f)=>[f,(1-Math.cos(Math.PI*f))/2,f<.5?2*f*f:1-2*(1-f)**2,f-Math.sin(2*Math.PI*f)/(2*Math.PI)][v.m];
 const y=a=>{a=((a%360)+360)%360;if(a<120)return s(a/120);if(a<180)return 1;if(a<300)return 1-s((a-180)/120);return 0};
 return dt=>{P.a=(P.a+dt*90)%360;let [x,w,h]=H.fit(c);const cx=w/2,cy=h*.65,rb=Math.min(w,h)*.17,lift=v.L*1.6;
  x.fillStyle='#f6b11c';x.beginPath();for(let i=0;i<=360;i+=3){const rr=rb+lift*y(i),a=(i+90)*D2R-P.a*D2R;x.lineTo(cx+rr*Math.cos(a),cy-rr*Math.sin(a))}x.fill();H.dot(x,cx,cy,5,H.ink());
  const fy=cy-rb-lift*y(P.a);x.fillStyle='#2f7fd6';x.fillRect(cx-8,fy-90,16,90);H.dot(x,cx,fy,9,'#2f7fd6');T(x,'follower',cx+14,fy-60,12,'left','#2f7fd6');
  [x,w,h]=H.fit(c2);const l=30,r=w-10,t=30,b=h-34,X=a=>l+a/360*(r-l),Y=q=>b-q*(b-t);ax(x,l,t,r,b);const pts=[];for(let i=0;i<=360;i+=3)pts.push([X(i),Y(y(i))]);ln(x,pts,'#e8432e');H.dot(x,X(P.a),Y(y(P.a)),6,'#2f7fd6');T(x,'cam angle (0–360°) →',(l+r)/2,b+22,12,'center');T(x,'lift',l+4,t-8,12)}};

/* rolling disc / rotation */
const T0=(x,t,X,Y)=>T(x,t,X,Y,11,X>200?'right':'left');
S.rolling=el=>{const c=H.cv(el,280,'A race down the same slope: sphere, disc, ring and a sliding block; less moment of inertia means faster');const P={t:0};const sh=[['Solid sphere',2/5],['Solid disc',1/2],['Ring',1],['Sliding block (no friction)',0]];
 const v=H.ui(el,[['a','Slope angle',5,45,1,20,a=>a+'°']],v=>{P.t=0;return sh.map(s=>`${s[0]}: a = g sin θ/(1 + k²/r²) = <b>${F(9.81*Math.sin(v.a*D2R)/(1+s[1]))} m/s²</b>`).join('<br>')+'<br>Smaller k²/r² → faster. Sphere beats disc beats ring. Rolling bearings use this low-friction rolling.'});
 return dt=>{const [x,w,h]=H.fit(c),g=9.81*Math.sin(v.a*D2R);P.t+=dt;const l=20,r=w-24,lane=(h-30)/4,amax=g,T=Math.sqrt(2/amax);if(P.t>T*1.3+1)P.t=0;
  T0(x,'start',l,14);T0(x,'finish',r,14);ln(x,[[r,20],[r,h-6]],'#9aa3ad',2,[5,5]);
  sh.forEach((s,k)=>{const acc=g/(1+s[1]),d=Math.min(1,0.5*acc*P.t*P.t),px=l+12+d*(r-l-24),py=26+lane*k+lane/2,col=['#e8432e','#f39237','#2f7fd6','#4f9e6b'][k];ln(x,[[l,py+12],[r,py+12]],'#c9ced3',2);
   if(s[1]>0){H.dot(x,px,py,11,col);const ang=d*(r-l)/11;ln(x,[[px,py],[px+10*Math.cos(ang),py+10*Math.sin(ang)]],'#fff',2)}else{x.fillStyle=col;x.fillRect(px-11,py-10,22,22)}
   T0(x,s[0]+(d>=1?' ✓':''),l+2,py-14)})}};

/* centroid of a composite T or L section */
S.centroid=el=>{const c=H.cv(el,300,'A T-section made of two rectangles with its centroid marked');
 const v=H.ui(el,[['b1','Flange width',40,200,10,120,a=>a+' mm'],['t1','Flange thickness',10,40,5,20,a=>a+' mm'],['b2','Web width',10,60,5,20,a=>a+' mm'],['h2','Web height',40,200,10,100,a=>a+' mm']],v=>{const A1=v.b1*v.t1,A2=v.b2*v.h2,y1=v.h2+v.t1/2,y2=v.h2/2,yb=(A1*y1+A2*y2)/(A1+A2);v.yb=yb;
  return `ȳ = (A₁y₁ + A₂y₂)/(A₁ + A₂) from the bottom<br>= (${A1} × ${y1} + ${A2} × ${y2})/(${A1} + ${A2}) = <b>${F(yb)} mm</b><br>By symmetry x̄ is on the centre line. Moment of inertia: use parallel axis I = I<sub>G</sub> + Ah².`});
 return ()=>{const [x,w,h]=H.fit(c),H2=v.h2+v.t1,s=Math.min((h-40)/H2,(w-40)/v.b1),cx=w/2,b=h-20;x.fillStyle='#2f7fd6';x.fillRect(cx-v.b2*s/2,b-v.h2*s,v.b2*s,v.h2*s);x.fillStyle='#4f9e6b';x.fillRect(cx-v.b1*s/2,b-H2*s,v.b1*s,v.t1*s);
  const gy=b-v.yb*s;ln(x,[[cx-v.b1*s/2-20,gy],[cx+v.b1*s/2+20,gy]],'#e8432e',1.5,[5,4]);H.dot(x,cx,gy,7,'#e8432e');T(x,'G (ȳ = '+F(v.yb)+' mm)',cx+v.b1*s/2+24 < w-90?cx+v.b1*s/2+24:cx+12,gy-6,13,'left','#e8432e')}};

/* gyroscope */
S.gyro=el=>{const c=H.cv(el,280,'A spinning disc precessing: gyroscopic couple C = I ω ωp');const P={a:0,s:0};
 const v=H.ui(el,[['I','Moment of inertia I',0.1,2,0.1,0.5,a=>a+' kg·m²'],['N','Spin speed N',500,5000,100,2000,a=>a+' rpm'],['wp','Precession ω<sub>p</sub>',0.1,2,0.1,0.5,a=>a+' rad/s']],v=>{const w=2*Math.PI*v.N/60;return `Spin ω = 2πN/60 = ${F(w)} rad/s<br>Gyroscopic couple C = I ω ω<sub>p</sub> = ${v.I} × ${F(w)} × ${v.wp} = <b>${F(v.I*w*v.wp)} N·m</b><br>Spin axis, precession axis and couple axis are all at right angles to each other.`});
 return dt=>{const [x,w,h]=H.fit(c),cx=w/2,cy=h/2;P.a+=dt*v.wp;P.s+=dt*v.N/200;const R=Math.min(w,h)*.3,dx=Math.cos(P.a),dz=Math.sin(P.a);
  x.strokeStyle='#9aa3ad';x.lineWidth=1;x.beginPath();x.ellipse(cx,cy+R*.9,R*1.1,R*.3,0,0,7);x.stroke();const ex=cx+dx*R,ey=cy+dz*R*.25;ln(x,[[cx,cy+R*.9],[cx,cy]],H.ink(),4);ln(x,[[cx,cy],[ex,ey]],H.ink(),3);
  x.save();x.translate(ex,ey);x.fillStyle='#2f7fd6';x.beginPath();x.ellipse(0,0,R*.18*Math.abs(dz)+6,R*.5,0,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.lineTo(R*.15*Math.cos(P.s)*Math.abs(dz),R*.45*Math.sin(P.s));x.stroke();x.restore();
  T(x,'spin ω',ex+R*.2,ey-R*.5,12,'left','#2f7fd6');T(x,'precession ωp ↻',cx,cy+R*.9+R*.3+18,12,'center')}};

/* screw jack */
S.screw=el=>{const c=H.cv(el,260,'A screw jack lifting a load; efficiency depends on helix angle and friction angle');
 const v=H.ui(el,[['p','Pitch p',2,12,1,6,a=>a+' mm'],['d','Mean diameter d',20,80,5,40,a=>a+' mm'],['m','μ (friction)',0.05,0.3,0.01,0.15]],v=>{const al=Math.atan(v.p/(Math.PI*v.d)),ph=Math.atan(v.m),eta=Math.tan(al)/Math.tan(al+ph),emax=(1-Math.sin(ph))/(1+Math.sin(ph));
  return `Helix angle tan α = p/(πd) → α = ${F(al/D2R)}° · friction angle φ = ${F(ph/D2R)}°<br>Efficiency η = tan α/tan(α + φ) = <b>${F(eta*100)}%</b> · max possible η = (1 − sin φ)/(1 + sin φ) = ${F(emax*100)}%<br>${al<ph?'α < φ → <b>self-locking</b> (load will not run down by itself); η < 50%':'α > φ → <b>overhauling</b>: load can run down by itself'}`});
 return ()=>{const [x,w,h]=H.fit(c),cx=w/2,b=h-14,hgt=h*.65,R=Math.min(50,v.d);x.fillStyle='#8a939b';x.fillRect(cx-R-20,b-20,2*R+40,20);x.strokeStyle='#5a6470';x.lineWidth=3;x.beginPath();const turns=hgt/(v.p*2.5);
  for(let i=0;i<=turns*20;i++){const s=i/(turns*20);x.lineTo(cx+R*.5*Math.sin(s*turns*2*Math.PI),b-20-s*hgt)}x.stroke();x.fillStyle='#e8432e';x.fillRect(cx-R,b-20-hgt-22,2*R,22);T(x,'load W',cx,b-20-hgt-28,13,'center','#e8432e');T(x,'pitch '+v.p+' mm',cx+R+10,b-60,12)}};
}
