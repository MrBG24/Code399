/* Animated simulations, one per idea. Each SIMS[name](el) builds its canvas + controls inside el and returns a draw(dt) function. */
window.SIMS={};
{
const S=window.SIMS;
const H=window.H={};
H.ink=()=>getComputedStyle(document.body).color;
H.fit=c=>{const d=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return [x,w,h]};
H.mix=t=>{t=Math.max(0,Math.min(1,t));return `rgb(${232+(47-232)*t|0},${67+(127-67)*t|0},${46+(214-46)*t|0})`};
H.fmt=(v,d=3)=>{if(!isFinite(v))return '∞';const a=Math.abs(v);if(a!==0&&(a>=1e6||a<1e-3))return v.toExponential(2).replace('e+','×10^').replace('e-','×10^-');return Number(v.toPrecision(4)).toLocaleString('en-IN',{maximumFractionDigits:d})};
H.txt=(x,s,a,b,size=14,al='left',col)=>{x.font=`600 ${size}px Fredoka,Nunito,sans-serif`;x.textAlign=al;x.fillStyle=col||H.ink();x.fillText(s,a,b)};
H.dot=(x,a,b,r,c)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=c;x.fill()};
H.cv=(el,h,label)=>{const c=document.createElement('canvas');c.style.height=h+'px';c.setAttribute('role','img');c.setAttribute('aria-label',label);el.appendChild(c);return c};
H.kick=()=>{};
/* sliders: defs = [key,label,min,max,step,value,format] ; cb(v) returns readout html */
H.ui=(el,defs,cb)=>{
 const box=document.createElement('div');box.className='ctl';
 box.innerHTML=defs.map(d=>`<label>${d[1]}: <span></span><input type="range" min="${d[2]}" max="${d[3]}" step="${d[4]}" value="${d[5]}"></label>`).join('')+'<div class="out"></div>';
 el.appendChild(box);
 const ins=[...box.querySelectorAll('input')],sp=[...box.querySelectorAll('label span')],v={};
 const run=()=>{defs.forEach((d,i)=>{v[d[0]]=+ins[i].value;sp[i].textContent=d[6]?d[6](v[d[0]]):v[d[0]]});box.querySelector('.out').innerHTML=cb(v)||'';H.kick()};
 ins.forEach(i=>i.addEventListener('input',run));run();return v};
const two=el=>{const g=document.createElement('div');g.className='simgrid';el.appendChild(g);return g};
const axes=(x,l,t,r,b)=>{x.strokeStyle=H.ink();x.lineWidth=1.5;x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke()};
const curve=(x,pts,col,lw=4,dash)=>{x.strokeStyle=col;x.lineWidth=lw;x.setLineDash(dash||[]);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.setLineDash([])};
const wave=(x,x1,y1,x2,y2,col,ph)=>{const n=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/n,uy=(y2-y1)/n;x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();for(let s=0;s<=n;s+=3){const o=Math.sin(s/7-ph)*5;const px=x1+ux*s-uy*o,py=y1+uy*s+ux*o;s?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()};
let T=0;H.time=()=>T;H.step=dt=>{T+=dt};

/* 5.1 three modes */
S.modes=el=>{
 const c=H.cv(el,300,'Animation: conduction along a rod, convection loops in air, radiation waves across empty space');
 const v=H.ui(el,[['Ts','Hot plate temperature',310,700,10,400,a=>a+' K'],['h','Air h',2,50,1,10,a=>a+' W/m²K'],['e','Emissivity ε',0.1,1,0.05,0.9]],v=>{
  const qc=v.h*(v.Ts-300),qr=v.e*5.67e-8*(v.Ts**4-300**4),hr=v.e*5.67e-8*(v.Ts**2+300**2)*(v.Ts+300);
  return `Room and walls at 300 K, plate area 1 m²<br>Convection: Q = hAΔT = ${v.h} × 1 × ${v.Ts-300} = <b>${H.fmt(qc)} W</b><br>Radiation: Q = εσA(T₁⁴ − T₂⁴) = ${v.e} × 5.67×10⁻⁸ × (${v.Ts}⁴ − 300⁴) = <b>${H.fmt(qr)} W</b><br>h<sub>r</sub> = εσ(T₁² + T₂²)(T₁ + T₂) = ${H.fmt(hr)} W/m²K → radiation is ${H.fmt(qr/(qc+qr)*100,0)}% of the total.`});
 const P={cd:[],cv:[]};for(let i=0;i<14;i++)P.cv.push({a:Math.random()*6.28,r:.3+Math.random()*.6});
 return dt=>{const [x,w,h]=H.fit(c),vert=w<560,pw=vert?w:w/3,ph=vert?h/3:h,heat=(v.Ts-310)/390;
  const box=(i)=>vert?[0,i*ph]:[i*pw,0];
  ['CONDUCTION','CONVECTION','RADIATION'].forEach((n,i)=>{const [ox,oy]=box(i);x.fillStyle=i%2?'rgba(47,127,214,.08)':'rgba(232,67,46,.07)';x.fillRect(ox+3,oy+3,pw-6,ph-6);H.txt(x,n,ox+12,oy+22,14)});
  /* conduction rod */
  let [ox,oy]=box(0);const ry=oy+ph*.6;x.fillStyle='#8a939b';x.fillRect(ox+pw*.2,ry-8,pw*.7,16);x.fillStyle='#e8432e';x.fillRect(ox+pw*.08,ry-24,pw*.12,48);
  for(let k=0;k<9;k++){const px=ox+pw*.24+k*pw*.075,j=Math.sin(H.time()*(8+heat*20)+k)*(2+5*(1-k/9)*(.3+heat));H.dot(x,px+j,ry,4.5,H.mix(k/9))}
  H.txt(x,'atoms shake and pass it on',ox+pw*.5,oy+ph-12,12,'center');
  /* convection */
  [ox,oy]=box(1);x.fillStyle=H.mix(1-heat-.1);x.fillRect(ox+pw*.15,oy+ph-30,pw*.7,10);
  P.cv.forEach(p=>{p.a+=dt*(.6+v.h/25);const cx=ox+pw*.5,cy=oy+ph*.5,X=cx+Math.cos(p.a)*pw*.28*p.r,Y=cy+Math.sin(p.a)*ph*.22*p.r;H.dot(x,X,Y,4,H.mix(.5-Math.cos(p.a)*.5))});
  H.txt(x,'hot air rises, cool air sinks',ox+pw*.5,oy+ph-8,12,'center');
  /* radiation */
  [ox,oy]=box(2);H.dot(x,ox+pw*.22,oy+ph*.55,Math.min(pw,ph)*.16,`rgb(255,${180-heat*120|0},40)`);x.fillStyle='#2f7fd6';x.fillRect(ox+pw*.78,oy+ph*.3,10,ph*.5);
  for(let k=0;k<3;k++){const y=oy+ph*(.42+k*.12);wave(x,ox+pw*.36,y,ox+pw*.76,y,'#f39237',H.time()*(4+heat*8)+k)}
  H.txt(x,'waves need no air',ox+pw*.5,oy+ph-12,12,'center');
 }};

/* 5.2 plane wall */
const mats=[['Copper',385,'#c87533'],['Steel',45,'#8a939b'],['Brick',0.7,'#b5523b'],['Glass wool',0.04,'#e9c46a']];
S.wall=el=>{
 const c=H.cv(el,280,'Animation: heat dots moving through a wall from hot to cold, with a straight temperature line');const W={p:[],acc:0};
 const v=H.ui(el,[['m','Material',0,3,1,2,a=>mats[a][0]+' (k = '+mats[a][1]+')'],['L','Thickness L',0.05,0.5,0.01,0.2,a=>a.toFixed(2)+' m'],['T1','Hot side T₁',40,200,5,100,a=>a+' °C'],['T2','Cold side T₂',0,35,1,20,a=>a+' °C']],v=>{
  const k=mats[v.m][1],R=v.L/k;W.Q=(v.T1-v.T2)/R;return `A = 1 m² · R = L/(kA) = ${v.L}/(${k} × 1) = <b>${H.fmt(R)} K/W</b><br>Q = ΔT/R = ${v.T1-v.T2}/${H.fmt(R)} = <b>${H.fmt(W.Q)} W</b>`});
 return dt=>{const [x,w,h]=H.fit(c),ww=w*(0.1+0.3*(v.L-0.05)/0.45),a=(w-ww)/2,b=a+ww;
  x.fillStyle='rgba(232,67,46,.18)';x.fillRect(0,0,a,h);x.fillStyle='rgba(47,127,214,.18)';x.fillRect(b,0,w-b,h);x.fillStyle=mats[v.m][2];x.fillRect(a,0,ww,h);
  const lq=Math.log10(W.Q+1);W.acc+=(3+7*lq)*dt;while(W.acc>=1){W.acc--;W.p.push({x:Math.random()*a*.9,y:h*.12+Math.random()*h*.76})}
  W.p=W.p.filter(p=>{p.x+=(p.x>a&&p.x<b?20+16*lq:90)*dt;return p.x<w});W.p.forEach(p=>H.dot(x,p.x,p.y,4.5,H.mix((p.x-a)/(b-a))));
  const ty=T=>h*.88-(T/200)*h*.76;curve(x,[[6,ty(v.T1)],[a,ty(v.T1)],[b,ty(v.T2)],[w-6,ty(v.T2)]],H.ink(),3,[8,6]);
  H.txt(x,`HOT ${v.T1}°C`,10,22,15,'left','#e8432e');H.txt(x,`COLD ${v.T2}°C`,w-10,22,15,'right','#2f7fd6');H.txt(x,`L = ${v.L.toFixed(2)} m`,(a+b)/2,h-10,14,'center','#fff')}};

S.series=el=>{
 const c=H.cv(el,250,'Animation: heat through five layers; temperature falls like a staircase');const P={p:[],acc:0};
 const v=H.ui(el,[['L','Glass-wool thickness',0,0.15,0.01,0.05,a=>(a*100).toFixed(0)+' cm']],v=>{
  P.ls=[['Room air film',0.1,0,'#9ecbff'],['Brick',0.2/0.7,0.2,'#b5523b'],['Glass wool',v.L/0.05,v.L,'#e9c46a'],['Plaster',0.04,0.02,'#d9d4cc'],['Outside air film',0.04,0,'#9ecbff']];
  const R=P.ls.reduce((s,l)=>s+l[1],0);P.q=20/R;
  return P.ls.map(l=>`<div class="bar"><span>${l[0]}</span><i style="width:${(l[1]/R*100).toFixed(1)}%;background:${l[3]}"></i><span>${(l[1]/R*100).toFixed(0)}%</span></div>`).join('')+`Per m²: ΣR = ${P.ls.map(l=>H.fmt(l[1])).join(' + ')} = <b>${H.fmt(R)}</b> m²K/W → q = 20/${H.fmt(R)} = <b>${H.fmt(P.q)} W/m²</b>`});
 return dt=>{const [x,w,h]=H.fit(c),f=w*.06,sc=(w-w*.12-2*f)/0.37,tot=0.22+v.L;let px=(w-(2*f+tot*sc))/2;
  const sg=P.ls.map(l=>{const wd=l[2]?l[2]*sc:f,s=[px,wd,l];px+=wd;return s});
  x.fillStyle='rgba(232,67,46,.18)';x.fillRect(0,0,sg[0][0],h);x.fillStyle='rgba(47,127,214,.18)';x.fillRect(px,0,w-px,h);
  sg.forEach(([a,wd,l])=>{x.globalAlpha=l[2]?1:.45;x.fillStyle=l[3];x.fillRect(a,0,wd,h);x.globalAlpha=1});
  P.acc+=P.q*1.1*dt;while(P.acc>=1){P.acc--;P.p.push({x:0,y:h*.12+Math.random()*h*.7})}P.p=P.p.filter(p=>{p.x+=80*dt;return p.x<w});P.p.forEach(p=>H.dot(x,p.x,p.y,4,H.mix(p.x/w)));
  const ty=T=>h*.9-(T/25)*h*.75;let T=25;const pts=[[4,ty(T)]];sg.forEach(([a,wd,l])=>{pts.push([a,ty(T)]);T-=P.q*l[1];pts.push([a+wd,ty(T)])});pts.push([w-4,ty(T)]);curve(x,pts,H.ink(),3,[8,6]);
  H.txt(x,'25°C room',8,20,14,'left','#e8432e');H.txt(x,'5°C outside',w-8,20,14,'right','#2f7fd6')}};

S.parallel=el=>{
 const c=H.cv(el,240,'Animation: few heat dots through a thick brick wall and many through a thin window');const P={a:[],b:[],ac:0,bc:0};
 return dt=>{const [x,w,h]=H.fit(c),mid=h*.58;
  x.fillStyle='rgba(232,67,46,.18)';x.fillRect(0,0,w*.38,h);x.fillStyle='rgba(47,127,214,.18)';x.fillRect(w*.62,0,w*.38,h);
  x.fillStyle='#b5523b';x.fillRect(w*.38,0,w*.24,mid);x.fillStyle='rgba(150,210,255,.7)';x.fillRect(w*.49,mid+6,w*.02,h-mid-6);x.fillStyle=H.ink();x.fillRect(w*.38,mid,w*.24,6);
  P.ac+=6.3*dt;P.bc+=32*dt;while(P.ac>=1){P.ac--;P.a.push({x:0,y:10+Math.random()*(mid-20)})}while(P.bc>=1){P.bc--;P.b.push({x:0,y:mid+14+Math.random()*(h-mid-28)})}
  const mv=(r,s)=>r.filter(p=>{p.x+=(p.x>w*.38&&p.x<w*.62?s:90)*dt;return p.x<w});P.a=mv(P.a,25);P.b=mv(P.b,90);
  [...P.a,...P.b].forEach(p=>H.dot(x,p.x,p.y,4,H.mix(p.x/w)));
  H.txt(x,'Brick 9 m² → 630 W',w*.5,mid/2,14,'center','#fff');H.txt(x,'Window 1 m² → 3200 W',w*.5,h-8,14,'center')}};

S.pipe=el=>{
 const g=two(el),c=H.cv(g,300,'Animation: heat dots spreading outward through pipe insulation'),c2=H.cv(g,300,'Graph: log temperature curve in a pipe wall vs straight line in a flat wall');const P={p:[],acc:0};
 const v=H.ui(el,[['r2','Insulation outer radius r₂',60,150,1,100,a=>a+' mm']],v=>{const Q=2*Math.PI*0.06*160/Math.log(v.r2/50);
  return `k = 0.06, r₁ = 50 mm, faces 200 °C and 40 °C<br>Q/L = 2πk(T₁ − T₂)/ln(r₂/r₁) = 60.32/ln(${v.r2}/50) = 60.32/${Math.log(v.r2/50).toFixed(3)} = <b>${H.fmt(Q)} W/m</b><br>Flux at inner face ${H.fmt(Q/(2*Math.PI*.05),0)} W/m², at outer face ${H.fmt(Q/(2*Math.PI*v.r2/1000),0)} W/m² → same Q, spread thinner.`});
 return dt=>{let [x,w,h]=H.fit(c);const cx=w/2,cy=h/2,s=Math.min(w,h)*.46/150,R1=50*s,R2=v.r2*s;
  x.fillStyle='rgba(47,127,214,.15)';x.fillRect(0,0,w,h);H.dot(x,cx,cy,R2,'#e9c46a');H.dot(x,cx,cy,R1,'#8a939b');H.dot(x,cx,cy,R1-6,'#e8432e');
  P.acc+=30*dt;while(P.acc>=1){P.acc--;P.p.push({r:R1,a:Math.random()*6.283})}P.p=P.p.filter(p=>{p.r+=45*dt;return p.r<R2+20});
  P.p.forEach(p=>{x.globalAlpha=p.r>R2?Math.max(0,1-(p.r-R2)/20):1;H.dot(x,cx+p.r*Math.cos(p.a),cy+p.r*Math.sin(p.a),3.5,H.mix((p.r-R1)/(R2-R1)));x.globalAlpha=1});
  H.txt(x,'steam',cx,cy+5,13,'center','#fff');
  [x,w,h]=H.fit(c2);const l=48,r=w-12,t=20,b=h-40,X=q=>l+(q-50)/(v.r2-50)*(r-l),Y=T=>b-(T-30)/180*(b-t);axes(x,l,t,r,b);
  curve(x,[[X(50),Y(200)],[X(v.r2),Y(40)]],'#9aa3ad',2,[6,6]);const pts=[];for(let i=0;i<=60;i++){const q=50+(v.r2-50)*i/60;pts.push([X(q),Y(200-160*Math.log(q/50)/Math.log(v.r2/50))])}curve(x,pts,'#e8432e');
  H.txt(x,'200°C',l-4,Y(200)+5,12,'right');H.txt(x,'40°C',l-4,Y(40)+5,12,'right');H.txt(x,'radius r →',(l+r)/2,b+30,13,'center');H.txt(x,'pipe: log curve',r,t+14,13,'right','#e8432e');H.txt(x,'flat wall: straight',r,t+32,12,'right','#9aa3ad')}};

S.critical=el=>{
 const pre=[{n:'Thin wire',r1:1.5,k:0.15,h:10,max:45},{n:'Steam pipe',r1:50,k:0.05,h:10,max:150}];
 const g=two(el),c=H.cv(g,300,'Animation: wire with insulation coat; heat dots leave faster or slower'),c2=H.cv(g,300,'Graph: heat loss vs coat radius with a peak at the critical radius');const C={p:[],acc:0};
 const Rv=(p,r)=>1/(2*Math.PI*(r/1000)*p.h),Qr=(p,r)=>50/(Math.log(r/p.r1)/(2*Math.PI*p.k)+Rv(p,r));
 const v=H.ui(el,[['i','Object',0,1,1,0,a=>pre[a].n+` (r₁ = ${pre[a].r1} mm, k = ${pre[a].k}, h = ${pre[a].h})`],['s','Coat thickness',0,100,1,10,a=>a+'%']],v=>{
  const p=pre[v.i];C.pr=p;C.r=p.r1+(p.max-p.r1)*v.s/100;C.rc=p.k/p.h*1000;let m=0;for(let i=0;i<=200;i++)m=Math.max(m,Qr(p,p.r1+(p.max-p.r1)*i/200));C.qm=m;C.Q=Qr(p,C.r);
  const msg=C.rc<=p.r1?`r<sub>c</sub> = ${H.fmt(C.rc)} mm is smaller than the pipe itself, so any insulation <b>reduces</b> loss.`:C.r<C.rc?`Coat radius ${H.fmt(C.r)} mm is <b>below</b> r<sub>c</sub> → more coat = <b>more</b> heat loss.`:`Coat radius ${H.fmt(C.r)} mm is <b>past</b> r<sub>c</sub> → more coat = <b>less</b> heat loss.`;
  return `r<sub>c</sub> = k/h = ${p.k}/${p.h} = <b>${H.fmt(C.rc)} mm</b> · loss now (ΔT = 50 K) = <b>${H.fmt(C.Q)} W/m</b> (bare ${H.fmt(Qr(p,p.r1))} W/m)<br>${msg}`});
 return dt=>{const p=C.pr;let [x,w,h]=H.fit(c);const cx=w/2,cy=h/2,s=Math.min(w,h)*.4/p.max,R1=Math.max(p.r1*s,2.5),R2=C.r*s;
  x.fillStyle='rgba(47,127,214,.15)';x.fillRect(0,0,w,h);if(C.rc>p.r1&&C.rc<p.max){x.setLineDash([5,5]);x.strokeStyle=H.ink();x.beginPath();x.arc(cx,cy,C.rc*s,0,7);x.stroke();x.setLineDash([])}
  H.dot(x,cx,cy,R2,'#4f9e6b');H.dot(x,cx,cy,R1,v.i?'#e8432e':'#c87533');
  C.acc+=40*(C.Q/C.qm)*dt;while(C.acc>=1){C.acc--;C.p.push({r:R2,a:Math.random()*6.283})}C.p=C.p.filter(q=>{q.r+=50*dt;return q.r<R2+60});
  C.p.forEach(q=>{x.globalAlpha=Math.max(0,1-(q.r-R2)/60);H.dot(x,cx+q.r*Math.cos(q.a),cy+q.r*Math.sin(q.a),3.5,'#f39237');x.globalAlpha=1});
  H.txt(x,'green = coat · dashed = r꜀',w/2,h-10,12,'center');
  [x,w,h]=H.fit(c2);const l=50,r=w-12,t=22,b=h-40,X=q=>l+(q-p.r1)/(p.max-p.r1)*(r-l),qa=[];let lo=1e9;for(let i=0;i<=120;i++){const q=p.r1+(p.max-p.r1)*i/120,Q=Qr(p,q);qa.push([q,Q]);lo=Math.min(lo,Q)}
  const Y=q=>b-(q-lo*.9)/(C.qm*1.05-lo*.9)*(b-t);axes(x,l,t,r,b);
  if(C.rc>p.r1&&C.rc<p.max){curve(x,[[X(C.rc),t],[X(C.rc),b]],H.ink(),1.5,[5,5]);H.txt(x,'r꜀ = max loss',X(C.rc)+5,t+12,12)}
  curve(x,qa.map(([q,Q])=>[X(q),Y(Q)]),'#e8432e');H.dot(x,X(C.r),Y(C.Q),8,'#4f9e6b');H.txt(x,'heat loss',l+4,t-6,12);H.txt(x,'coat radius →',(l+r)/2,b+30,13,'center')}};

/* 5.3 heat generation in a slab */
S.gen=el=>{
 const c=H.cv(el,280,'Animation: a slab making heat inside; temperature curve is a hill (parabola)');const P={p:[],acc:0};
 const v=H.ui(el,[['q','Heat made inside q̇',1,50,1,10,a=>a+' ×10⁵ W/m³'],['L','Half thickness L',5,40,1,20,a=>a+' mm'],['k','Conductivity k',5,100,1,20,a=>a+' W/m·K']],v=>{
  const dT=v.q*1e5*(v.L/1000)**2/(2*v.k);P.dT=dT;return `Both faces held at 50 °C<br>T<sub>max</sub> − T<sub>s</sub> = q̇L²/(2k) = ${v.q}×10⁵ × ${(v.L/1000)}² / (2 × ${v.k}) = <b>${H.fmt(dT)} K</b> → centre at <b>${H.fmt(50+dT)} °C</b><br>Heat leaving each face per m² = q̇L = ${H.fmt(v.q*1e5*v.L/1000)} W/m²`});
 return dt=>{const [x,w,h]=H.fit(c),ww=w*(.15+.5*v.L/40),a=(w-ww)/2,b=a+ww,cx=w/2,t=Math.min(1,P.dT/400);
  const g=x.createLinearGradient(a,0,b,0);g.addColorStop(0,'#f6b11c');g.addColorStop(.5,`rgb(232,${150-100*t|0},46)`);g.addColorStop(1,'#f6b11c');x.fillStyle=g;x.fillRect(a,0,ww,h);
  x.fillStyle='rgba(47,127,214,.15)';x.fillRect(0,0,a,h);x.fillRect(b,0,w-b,h);
  P.acc+=v.q*1.5*dt;while(P.acc>=1){P.acc--;P.p.push({x:a+Math.random()*ww,y:h*.15+Math.random()*h*.7,d:Math.random()<.5?-1:1})}
  P.p=P.p.filter(q=>{q.x+=q.d*60*dt;return q.x>0&&q.x<w});P.p.forEach(q=>H.dot(x,q.x,q.y,3.5,'#e8432e'));
  const pts=[];for(let i=0;i<=40;i++){const xx=-1+i/20;pts.push([cx+xx*ww/2,h*.85-(1-xx*xx)*h*.65*Math.max(.15,t)])}curve(x,pts,H.ink(),3,[8,6]);
  H.txt(x,'hottest in the middle',cx,h*.12,14,'center')}};

/* 5.4 fin */
S.fin=el=>{
 const c=H.cv(el,300,'Animation: a fin rod sticking out of a hot wall, getting cooler along its length');
 const v=H.ui(el,[['k','Fin material k',10,400,5,200,a=>a+' W/m·K'],['h','Air h',5,100,1,25,a=>a+' W/m²K'],['L','Fin length L',2,30,1,10,a=>a+' cm']],v=>{
  const D=.01,m=Math.sqrt(4*v.h/(v.k*D)),mL=m*v.L/100,eta=Math.tanh(mL)/mL,P=Math.PI*D,A=Math.PI*D*D/4,Q=Math.sqrt(v.h*P*v.k*A)*80*Math.tanh(mL),eff=Q/(v.h*A*80);v.m=m;v.mL=mL;
  return `Pin fin D = 1 cm, base 80 K above air<br>m = √(hP/kA) = √(4h/kD) = <b>${H.fmt(m)} m⁻¹</b> · mL = ${H.fmt(mL)}<br>Efficiency η = tanh(mL)/mL = <b>${H.fmt(eta*100,1)}%</b> · Q = √(hPkA)·θ<sub>b</sub>·tanh(mL) = <b>${H.fmt(Q)} W</b><br>Effectiveness ε = Q<sub>fin</sub>/Q<sub>no fin</sub> = <b>${H.fmt(eff)}</b> ${eff>2?'(worth it, > 2)':'(not worth it)'}`});
 return dt=>{const [x,w,h]=H.fit(c),y=h*.32,len=(w-80)*Math.min(1,v.L/30)*.95+20,x0=50;x.fillStyle='#e8432e';x.fillRect(10,y-50,40,100);H.txt(x,'hot wall',30,y+70,12,'center');
  for(let i=0;i<len;i+=2){const th=Math.cosh(v.m*(len-i)/len*v.L/100)/Math.cosh(v.mL);x.fillStyle=H.mix(1-th);x.fillRect(x0+i,y-10,2.5,20)}
  for(let k=0;k<6;k++){const px=x0+((H.time()*40+k*len/6)%len);H.txt(x,'≈',px,y-18,14,'center','#2f7fd6')}
  const l=x0,r=x0+len,t=h*.55,b=h-24;axes(x,l,t,r+10,b);const pts=[];for(let i=0;i<=50;i++){const xx=i/50;pts.push([l+xx*len,b-(b-t)*Math.cosh(v.mL*(1-xx))/Math.cosh(v.mL)])}curve(x,pts,'#e8432e');
  H.txt(x,'θ/θb along the fin',l+6,t+2,12);H.txt(x,'tip',r,b+16,12,'center')}};

/* 5.5 lumped cooling */
S.lumped=el=>{
 const g=two(el),c=H.cv(g,280,'Animation: a hot steel ball cooling in air, changing colour'),c2=H.cv(g,280,'Graph: exponential cooling curve');const P={t:0};
 const v=H.ui(el,[['D','Ball diameter D',5,100,1,20,a=>a+' mm'],['h','h of fluid',10,1000,10,100,a=>a+' W/m²K']],v=>{
  const Lc=v.D/1000/6,Bi=v.h*Lc/45,tau=7800*460*Lc/v.h;P.tau=tau;P.t=0;
  return `Steel ball: k = 45, ρ = 7800, c = 460 · from 300 °C in 30 °C fluid<br>L<sub>c</sub> = V/A = D/6 = ${H.fmt(Lc*1000)} mm · Bi = hL<sub>c</sub>/k = <b>${H.fmt(Bi)}</b> ${Bi<0.1?'✔ < 0.1, lumped method OK':'✗ > 0.1, lumped method NOT valid'}<br>Time constant τ = ρcL<sub>c</sub>/h = <b>${H.fmt(tau)} s</b> · after τ the ball has lost 63.2% of its extra heat`});
 return dt=>{P.t+=dt*P.tau/4;if(P.t>4*P.tau)P.t=0;const th=Math.exp(-P.t/P.tau),T=30+270*th;
  let [x,w,h]=H.fit(c);x.fillStyle='rgba(47,127,214,.15)';x.fillRect(0,0,w,h);const R=Math.min(w,h)*.12+v.D/100*Math.min(w,h)*.18;H.dot(x,w/2,h/2,R,H.mix(1-th));
  H.txt(x,H.fmt(T,0)+' °C',w/2,h/2+5,16,'center','#fff');H.txt(x,'t = '+H.fmt(P.t,0)+' s',w/2,h-12,13,'center');
  [x,w,h]=H.fit(c2);const l=46,r=w-12,t=20,b=h-38,X=s=>l+s/(4*P.tau)*(r-l),Y=T=>b-(T-30)/270*(b-t);axes(x,l,t,r,b);
  const pts=[];for(let i=0;i<=60;i++){const s=4*P.tau*i/60;pts.push([X(s),Y(30+270*Math.exp(-s/P.tau))])}curve(x,pts,'#e8432e');
  curve(x,[[X(P.tau),b],[X(P.tau),Y(30+270*.368)]],'#2f7fd6',2,[5,5]);H.txt(x,'τ',X(P.tau),b+14,13,'center','#2f7fd6');H.dot(x,X(P.t),Y(T),7,'#4f9e6b');
  H.txt(x,'300°C',l-4,Y(300)+5,11,'right');H.txt(x,'30°C',l-4,Y(30),11,'right');H.txt(x,'time →',(l+r)/2,b+30,13,'center')}};

/* 5.6 Reynolds number flow */
const fl=[['Water',1e-6,7],['Air',1.5e-5,0.7],['Engine oil',1e-4,1000]];
S.reynolds=el=>{
 const c=H.cv(el,240,'Animation: flow in a pipe, smooth lines at low Reynolds number, swirling at high');const P={p:[]};
 for(let i=0;i<70;i++)P.p.push({x:Math.random(),y:Math.random(),o:0});
 const v=H.ui(el,[['f','Fluid',0,2,1,0,a=>fl[a][0]],['V','Speed V',0.01,1,0.01,0.05,a=>a.toFixed(2)+' m/s']],v=>{
  const Re=v.V*0.02/fl[v.f][1];P.Re=Re;return `Pipe D = 2 cm · ν = ${fl[v.f][1]} m²/s · Pr = ${fl[v.f][2]}<br>Re = VD/ν = ${v.V} × 0.02 / ${fl[v.f][1]} = <b>${H.fmt(Re,0)}</b> → <b>${Re<2300?'LAMINAR (smooth layers)':Re<4000?'TRANSITION (wobbly)':'TURBULENT (swirly eddies)'}</b>`});
 return dt=>{const [x,w,h]=H.fit(c),tb=Math.min(1,Math.max(0,(P.Re-2300)/3000));x.fillStyle='rgba(47,127,214,.12)';x.fillRect(0,20,w,h-40);x.fillStyle='#8a939b';x.fillRect(0,12,w,8);x.fillRect(0,h-20,w,8);
  P.p.forEach(p=>{const yy=p.y*2-1,u=tb>.5?1-Math.abs(yy)**7:1-yy*yy;p.x+=dt*(.15+.25*u);p.o+=(Math.random()-.5)*tb*dt*3;p.o*=.97;p.y=Math.min(.98,Math.max(.02,p.y+p.o*dt*4));if(p.x>1)p.x=0;
   H.dot(x,p.x*w,24+p.y*(h-48),3.5,'#2f7fd6')});H.txt(x,P.Re<2300?'smooth layers':'mixing swirls',w/2,h-2,12,'center')}};

/* 5.7 flat plate boundary layers */
const prs=[['Liquid metal',0.01],['Air',0.7],['Water',7],['Oil',100]];
S.plate=el=>{
 const c=H.cv(el,280,'Animation: air flowing over a flat plate; velocity and thermal boundary layers grow along it');const P={p:[]};for(let i=0;i<60;i++)P.p.push({x:Math.random(),y:Math.random()});
 const v=H.ui(el,[['U','Air speed U',1,30,1,10,a=>a+' m/s'],['p','Fluid Pr',0,3,1,1,a=>prs[a][0]+' (Pr = '+prs[a][1]+')']],v=>{
  const ReL=v.U*1/1.5e-5,xc=5e5*1.5e-5/v.U;P.xc=xc;return `Plate 1 m long, ν = 1.5×10⁻⁵ m²/s<br>Re<sub>L</sub> = UL/ν = <b>${H.fmt(ReL,0)}</b> · turbulence starts at x<sub>c</sub> = 5×10⁵ν/U = <b>${H.fmt(xc)} m</b><br>Laminar: δ = 5x/√Re<sub>x</sub> · δ<sub>t</sub>/δ = Pr<sup>−1/3</sup> = <b>${H.fmt(prs[v.p][1]**(-1/3))}</b> → thermal layer ${prs[v.p][1]<1?'THICKER':prs[v.p][1]>1?'THINNER':'same'} than velocity layer`});
 return dt=>{const [x,w,h]=H.fit(c),pb=h-30,sc=(h-60)/0.06,del=X=>{const Rx=v.U*X/1.5e-5;return X<P.xc?5*X/Math.sqrt(Rx||1):0.37*X/Rx**0.2};
  x.fillStyle='#8a939b';x.fillRect(0,pb,w,10);const vel=[],th=[];for(let i=1;i<=80;i++){const X=i/80,d=del(X);vel.push([X*w,pb-Math.min(pb-10,d*sc)]);th.push([X*w,pb-Math.min(pb-10,d*sc*prs[v.p][1]**(-1/3))])}
  x.fillStyle='rgba(232,67,46,.15)';x.beginPath();x.moveTo(0,pb);th.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(w,pb);x.fill();
  curve(x,vel,'#2f7fd6',3);curve(x,th,'#e8432e',3,[7,5]);if(P.xc<1){curve(x,[[P.xc*w,pb],[P.xc*w,20]],H.ink(),1.5,[4,4]);H.txt(x,'turbulent →',P.xc*w+4,32,12)}
  P.p.forEach(p=>{const X=p.x,d=Math.max(del(X)*sc,4),yy=pb-p.y*(pb-20),eta=(pb-yy)/d,u=eta>=1?1:1.5*eta-.5*eta**3;p.x+=dt*.25*Math.max(.05,u);if(p.x>1){p.x=0;p.y=Math.random()}H.dot(x,p.x*w,yy,3,'#2f7fd6')});
  H.txt(x,'blue = velocity layer δ   red dashed = thermal layer δt (exaggerated height)',8,16,12)}};

/* 5.8 pipe velocity profile */
S.pipeflow=el=>{
 const c=H.cv(el,260,'Animation: velocity profile in a pipe, parabola in laminar flow, flat in turbulent flow');const P={p:[]};for(let i=0;i<60;i++)P.p.push({x:Math.random(),y:Math.random()});
 const v=H.ui(el,[['Re','Reynolds number Re',500,60000,500,1500,a=>a.toLocaleString('en-IN')]],v=>{
  const lam=v.Re<2300;P.lam=lam;const Nu=0.023*v.Re**0.8*0.7**0.4;
  return lam?`Re < 2300 → <b>laminar</b>, parabolic profile, u<sub>max</sub> = 2 u<sub>mean</sub><br>Fully developed: Nu = <b>3.66</b> (constant wall temperature) or <b>4.36</b> (constant heat flux), whatever the Re`:`Re > 2300 → <b>${v.Re<10000?'transition / turbulent':'turbulent'}</b>, flat profile, u<sub>max</sub> ≈ 1.2 u<sub>mean</sub><br>Dittus–Boelter (air, Pr 0.7, heating): Nu = 0.023 Re<sup>0.8</sup> Pr<sup>0.4</sup> = <b>${H.fmt(Nu)}</b>${v.Re<10000?' (formula needs Re > 10 000)':''}`});
 return dt=>{const [x,w,h]=H.fit(c),t=20,b=h-20,cy=(t+b)/2;x.fillStyle='rgba(47,127,214,.1)';x.fillRect(0,t,w,b-t);x.fillStyle='#8a939b';x.fillRect(0,t-8,w,8);x.fillRect(0,b,w,8);
  const u=y=>{const r=Math.abs(y);return P.lam?1-r*r:(1-r)**(1/7)};const pts=[];for(let i=0;i<=40;i++){const yy=-1+i/20;pts.push([w*.15+w*.35*u(yy),cy+yy*(b-t)/2])}
  curve(x,[[w*.15,t],[w*.15,b]],H.ink(),1.5);curve(x,pts,'#e8432e',3);
  for(let i=0;i<=8;i++){const yy=-1+i/4*.95+.025;const L=w*.35*u(yy);x.strokeStyle='#e8432e';x.lineWidth=1.5;x.beginPath();x.moveTo(w*.15,cy+yy*(b-t)/2);x.lineTo(w*.15+L,cy+yy*(b-t)/2);x.stroke()}
  P.p.forEach(p=>{const yy=p.y*2-1;p.x+=dt*.35*u(yy*.98);if(p.x>1)p.x=0;H.dot(x,p.x*w,cy+yy*(b-t)/2*.96,3,'#2f7fd6')});
  H.txt(x,P.lam?'laminar: parabola':'turbulent: flat',w*.55,t+18,14)}};

/* 5.9 free convection plate */
S.free=el=>{
 const c=H.cv(el,300,'Animation: hot vertical plate warming air which rises up along it');const P={p:[],acc:0};
 const v=H.ui(el,[['dT','Plate hotter than air by',5,150,5,40,a=>a+' K'],['L','Plate height L',0.1,3,0.1,0.5,a=>a.toFixed(1)+' m']],v=>{
  const Tf=300+v.dT/2,b=1/Tf,Gr=9.81*b*v.dT*v.L**3/(1.6e-5)**2,Ra=Gr*0.7,Nu=Ra<1e9?0.59*Ra**0.25:0.1*Ra**(1/3),hh=Nu*0.027/v.L;P.dT=v.dT;
  return `Air at 300 K · film T<sub>f</sub> = ${H.fmt(Tf)} K · β = 1/T<sub>f</sub><br>Gr = gβΔTL³/ν² = <b>${H.fmt(Gr)}</b> · Ra = Gr·Pr = <b>${H.fmt(Ra)}</b> → ${Ra<1e9?'laminar (Ra < 10⁹): Nu = 0.59 Ra<sup>1/4</sup>':'turbulent (Ra > 10⁹): Nu = 0.10 Ra<sup>1/3</sup>'} = <b>${H.fmt(Nu)}</b><br>h = Nu·k/L = <b>${H.fmt(hh)} W/m²K</b> (free convection in gases is small: 2–25)`});
 return dt=>{const [x,w,h]=H.fit(c),px=w*.45;x.fillStyle='rgba(47,127,214,.1)';x.fillRect(0,0,w,h);x.fillStyle='#e8432e';x.fillRect(px-6,20,12,h-40);
  P.acc+=(10+P.dT/4)*dt;while(P.acc>=1){P.acc--;const s=Math.random()<.5?-1:1;P.p.push({x:px+s*(10+Math.random()*20),y:h-15,s})}
  P.p=P.p.filter(p=>{p.y-=dt*(25+P.dT*1.2)*(1+(h-p.y)/h);p.x+=p.s*dt*(p.y<30?40:4);return p.y>0});P.p.forEach(p=>H.dot(x,p.x,p.y,3.5,H.mix(Math.min(1,Math.abs(p.x-px)/60))));
  H.txt(x,'warm air is lighter → it floats up (buoyancy)',w/2,h-4,12,'center')}};

/* 5.10 Planck spectrum */
S.planck=el=>{
 const c=H.cv(el,300,'Graph: black-body emission against wavelength; the peak moves left as temperature rises');
 const v=H.ui(el,[['T','Body temperature T',300,6000,100,1500,a=>a+' K']],v=>`Wien: λ<sub>max</sub> = 2898/T = 2898/${v.T} = <b>${H.fmt(2898/v.T)} μm</b><br>Stefan–Boltzmann: E<sub>b</sub> = σT⁴ = 5.67×10⁻⁸ × ${v.T}⁴ = <b>${H.fmt(5.67e-8*v.T**4)} W/m²</b><br>${v.T>=4000?'Peak near the visible band – it glows white/yellow.':v.T>=800?'Red-hot: a little visible light, mostly infrared.':'All infrared – invisible to our eyes.'}`);
 const E=(l,T)=>3.742e8/(l**5*(Math.exp(1.4388e4/(l*T))-1));
 return ()=>{const [x,w,h]=H.fit(c),l=46,r=w-12,t=20,b=h-36,lm=10,X=q=>l+q/lm*(r-l),Em=E(2898/v.T,v.T),Y=e=>b-e/Em*(b-t)*.9;
  const vis=x.createLinearGradient(X(.38),0,X(.75),0);['#7b2cbf','#2f7fd6','#2bb24c','#f6d31c','#f39237','#e8432e'].forEach((c,i)=>vis.addColorStop(i/5,c));x.globalAlpha=.25;x.fillStyle=vis;x.fillRect(X(.38),t,X(.75)-X(.38),b-t);x.globalAlpha=1;
  axes(x,l,t,r,b);[0.6,1.6].forEach((f,i)=>{const T2=v.T*f;if(T2<300)return;const pts=[];for(let i2=1;i2<=200;i2++){const q=lm*i2/200;pts.push([X(q),Math.max(t,Y(E(q,T2)))])}curve(x,pts,'#9aa3ad',1.5,[5,5])});
  const pts=[];for(let i=1;i<=240;i++){const q=lm*i/240;pts.push([X(q),Y(E(q,v.T))])}curve(x,pts,'#e8432e');const lx=X(2898/v.T);curve(x,[[lx,b],[lx,t+10]],'#2f7fd6',2,[5,5]);
  H.txt(x,'λmax',lx+4,t+20,13,'left','#2f7fd6');H.txt(x,'visible',X(.56),b+14,11,'center');H.txt(x,'wavelength λ (μm) →',(l+r)/2,b+30,13,'center');H.txt(x,'0',l,b+14,11,'center');H.txt(x,'10',r,b+14,11,'right');
  H.txt(x,'grey dashed: hotter and cooler bodies',r,t+14,12,'right','#9aa3ad')}};

/* 5.11 radiation shields */
S.shields=el=>{
 const c=H.cv(el,260,'Animation: radiation between two plates, with shields in between cutting it down');
 const v=H.ui(el,[['n','Number of shields n',0,5,1,1],['e','Emissivity ε (all surfaces)',0.05,1,0.05,0.8]],v=>{
  const q0=5.67e-8*(800**4-300**4)/(2/v.e-1),q=q0/(v.n+1);v.q0=q0;v.q=q;return `Plates at 800 K and 300 K, same ε everywhere<br>No shield: q = σ(T₁⁴ − T₂⁴)/(1/ε₁ + 1/ε₂ − 1) = <b>${H.fmt(q0)} W/m²</b><br>With ${v.n} shield${v.n==1?'':'s'}: q = q₀/(n + 1) = <b>${H.fmt(q)} W/m²</b> → cut to ${H.fmt(100/(v.n+1),1)}%`});
 return ()=>{const [x,w,h]=H.fit(c),a=w*.1,b=w*.9;x.fillStyle='#e8432e';x.fillRect(a-14,20,14,h-40);x.fillStyle='#2f7fd6';x.fillRect(b,20,14,h-40);
  const pos=[a];for(let i=1;i<=v.n;i++)pos.push(a+(b-a)*i/(v.n+1));pos.push(b);
  for(let i=1;i<=v.n;i++){x.fillStyle='#c0c7cf';x.fillRect(pos[i]-3,30,6,h-60)}
  for(let i=0;i<pos.length-1;i++){const f=1-i/(pos.length-1)*.9;for(let k=0;k<3;k++){const y=h*(.3+k*.2);x.globalAlpha=.3+.7*f/(v.n+1)**.3;wave(x,pos[i]+6,y,pos[i+1]-6,y,'#f39237',H.time()*6+k);x.globalAlpha=1}}
  H.txt(x,'800 K',a-7,h-6,12,'center');H.txt(x,'300 K',b+7,h-6,12,'center')}};

/* 5.12 heat exchanger flow */
S.hxflow=el=>{
 const c=H.cv(el,260,'Animation: double-pipe heat exchanger, hot fluid inside and cold fluid outside, flowing same way or opposite');const P={h:[],c:[]};
 for(let i=0;i<30;i++){P.h.push({x:Math.random(),y:Math.random()});P.c.push({x:Math.random(),y:Math.random()})}
 const v=H.ui(el,[['m','Flow arrangement',0,1,1,1,a=>a?'Counter flow (opposite directions)':'Parallel flow (same direction)']],v=>v.m?'Counter flow: hot enters left, cold enters right. The cold fluid can leave <b>hotter than the hot fluid leaves</b>. Most effective arrangement, needs the least area.':'Parallel flow: both enter on the left. The cold outlet can never get hotter than the hot outlet. Big temperature difference at entry, small at exit.');
 return dt=>{const [x,w,h]=H.fit(c),cy=h/2,ri=h*.13,ro=h*.36;x.fillStyle='rgba(47,127,214,.15)';x.fillRect(0,cy-ro,w,2*ro);x.fillStyle='rgba(232,67,46,.25)';x.fillRect(0,cy-ri,w,2*ri);
  x.fillStyle='#8a939b';x.fillRect(0,cy-ri-3,w,3);x.fillRect(0,cy+ri,w,3);x.fillRect(0,cy-ro-6,w,6);x.fillRect(0,cy+ro,w,6);
  P.h.forEach(p=>{p.x+=dt*.18;if(p.x>1)p.x=0;H.dot(x,p.x*w,cy-ri+p.y*2*ri,4,H.mix(p.x*.6))});
  P.c.forEach(p=>{const d=v.m?-1:1;p.x+=d*dt*.18;if(p.x>1)p.x=0;if(p.x<0)p.x=1;const pos=v.m?1-p.x:p.x;const yy=p.y<.5?cy-ro+p.y*2*(ro-ri):cy+ri+(p.y-.5)*2*(ro-ri);H.dot(x,p.x*w,yy,4,H.mix(1-pos*.6))});
  H.txt(x,'hot →',8,cy+5,13,'left','#fff');H.txt(x,v.m?'← cold':'cold →',v.m?w-8:8,cy-ro+18,13,v.m?'right':'left')}};

/* 5.13 LMTD */
S.lmtd=el=>{
 const c=H.cv(el,300,'Graph: hot and cold temperatures along the exchanger with the temperature differences at each end');
 const v=H.ui(el,[['m','Flow',0,1,1,1,a=>a?'Counter flow':'Parallel flow'],['hi','Hot in',80,200,5,150,a=>a+' °C'],['ho','Hot out',40,150,5,90,a=>a+' °C'],['ci','Cold in',10,60,5,30,a=>a+' °C'],['co','Cold out',20,140,5,70,a=>a+' °C']],v=>{
  const d1=v.m?v.hi-v.co:v.hi-v.ci,d2=v.m?v.ho-v.ci:v.ho-v.co;v.d1=d1;v.d2=d2;
  if(v.ho>=v.hi||v.co<=v.ci)return '⚠ Hot must cool down and cold must warm up.';if(d1<=0||d2<=0)return '⚠ Impossible: the temperatures cross. Lower the cold outlet'+(v.m?'':' (in parallel flow, cold out must stay below hot out)')+'.';
  const L=Math.abs(d1-d2)<1e-9?d1:(d1-d2)/Math.log(d1/d2);return `ΔT₁ = ${d1} K, ΔT₂ = ${d2} K<br>LMTD = (ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂) = (${d1} − ${d2})/ln(${d1}/${d2}) = <b>${H.fmt(L)} K</b><br>Arithmetic mean (AMTD) = ${H.fmt((d1+d2)/2)} K → LMTD is always ≤ AMTD${d1==d2?' (equal here because ΔT₁ = ΔT₂)':''}`});
 return ()=>{const [x,w,h]=H.fit(c),l=40,r=w-50,t=20,b=h-36,Y=T=>b-(T)/210*(b-t),X=s=>l+s*(r-l);axes(x,l,t,r,b);
  const prof=(a,z)=>{const pts=[];for(let i=0;i<=30;i++)pts.push([X(i/30),Y(a+(z-a)*i/30)]);return pts};
  curve(x,prof(v.hi,v.ho),'#e8432e');curve(x,v.m?prof(v.co,v.ci):prof(v.ci,v.co),'#2f7fd6');
  const lt=v.m?v.co:v.ci,rt=v.m?v.ci:v.co;curve(x,[[X(0)+6,Y(v.hi)],[X(0)+6,Y(lt)]],H.ink(),2,[4,4]);curve(x,[[X(1)-6,Y(v.ho)],[X(1)-6,Y(rt)]],H.ink(),2,[4,4]);
  H.txt(x,'ΔT₁',X(0)+10,(Y(v.hi)+Y(lt))/2,13);H.txt(x,'ΔT₂',X(1)-10,(Y(v.ho)+Y(rt))/2,13,'right');H.txt(x,'hot',r+4,Y(v.ho)+4,12,'left','#e8432e');H.txt(x,'cold',r+4,Y(rt)+4,12,'left','#2f7fd6');
  H.txt(x,'length along exchanger →',(l+r)/2,b+28,13,'center');H.txt(x,v.m?'cold flows ←':'cold flows →',(l+r)/2,t+4,12,'center','#2f7fd6')}};

/* 5.14 effectiveness NTU */
S.entu=el=>{
 const c=H.cv(el,300,'Graph: effectiveness against NTU for counter and parallel flow');
 const ec=(N,C)=>C>=.999?N/(1+N):(1-Math.exp(-N*(1-C)))/(1-C*Math.exp(-N*(1-C))),ep=(N,C)=>(1-Math.exp(-N*(1+C)))/(1+C);
 const v=H.ui(el,[['C','Capacity ratio C = Cmin/Cmax',0,1,0.05,0.5],['N','NTU = UA/Cmin',0.1,5,0.1,1.5]],v=>`Counter flow ε = <b>${H.fmt(ec(v.N,v.C)*100,1)}%</b> · Parallel flow ε = <b>${H.fmt(ep(v.N,v.C)*100,1)}%</b><br>${v.C==0?'C = 0 (boiling/condensing): ε = 1 − e<sup>−NTU</sup>, same for every arrangement.':'Parallel flow can never pass ε = 1/(1 + C) = '+H.fmt(100/(1+v.C),1)+'%.'}<br>Q = ε·C<sub>min</sub>(T<sub>h,in</sub> − T<sub>c,in</sub>)`);
 return ()=>{const [x,w,h]=H.fit(c),l=44,r=w-12,t=20,b=h-36,X=n=>l+n/5*(r-l),Y=e=>b-e*(b-t);axes(x,l,t,r,b);
  const pc=[],pp=[];for(let i=1;i<=80;i++){const n=5*i/80;pc.push([X(n),Y(ec(n,v.C))]);pp.push([X(n),Y(ep(n,v.C))])}curve(x,pc,'#e8432e');curve(x,pp,'#2f7fd6',3,[7,5]);
  H.dot(x,X(v.N),Y(ec(v.N,v.C)),7,'#e8432e');H.dot(x,X(v.N),Y(ep(v.N,v.C)),7,'#2f7fd6');H.txt(x,'counter',r,Y(ec(5,v.C))-8,12,'right','#e8432e');H.txt(x,'parallel',r,Y(ep(5,v.C))+16,12,'right','#2f7fd6');
  H.txt(x,'1.0',l-4,t+5,11,'right');H.txt(x,'0',l-4,b,11,'right');H.txt(x,'NTU →',(l+r)/2,b+28,13,'center');H.txt(x,'ε',l+6,t+10,13)}};

/* 5.15 diffusion */
S.diffuse=el=>{
 const c=H.cv(el,260,'Animation: gas molecules wandering from a high-concentration end to a low-concentration end of a tube');const P={p:[],acc:0};
 const v=H.ui(el,[['D','Diffusivity D',0.2,3,0.1,1,a=>a.toFixed(1)+'×10⁻⁵ m²/s'],['L','Tube length L',5,50,1,20,a=>a+' cm']],v=>{
  const N=v.D*1e-5*(1-0.1)/(v.L/100);P.D=v.D;return `Molecules spread from crowded (left) to empty (right). This is <b>Fick's law</b>, the twin of Fourier's law.<br>J = −D dC/dx = D(C₁ − C₂)/L = ${v.D}×10⁻⁵ × (1 − 0.1)/${v.L/100} = <b>${H.fmt(N)} mol/m²s</b> (C in mol/m³)`});
 return dt=>{const [x,w,h]=H.fit(c),t=30,b=h-60;x.fillStyle='rgba(47,127,214,.08)';x.fillRect(0,t,w,b-t);x.fillStyle='#8a939b';x.fillRect(0,t-6,w,6);x.fillRect(0,b,w,6);
  P.acc+=40*dt*P.D;while(P.acc>=1&&P.p.length<400){P.acc--;P.p.push({x:2,y:t+Math.random()*(b-t)})}
  const s=Math.sqrt(P.D)*60*Math.sqrt(dt||.016)*3;P.p=P.p.filter(p=>{p.x+=(Math.random()-.5)*s*2;p.y+=(Math.random()-.5)*s*2;if(p.x<0)p.x=-p.x;p.y=Math.min(b-2,Math.max(t+2,p.y));return p.x<w});
  const bins=new Array(10).fill(0);P.p.forEach(p=>{bins[Math.min(9,p.x/w*10|0)]++;H.dot(x,p.x,p.y,3,'#7b2cbf')});const mx=Math.max(...bins,1);
  bins.forEach((n,i)=>{x.fillStyle='rgba(123,44,191,.5)';const bh=n/mx*40;x.fillRect(i*w/10+3,h-8-bh,w/10-6,bh)});H.txt(x,'how crowded each part is ↓',8,t-12,12)}};

/* 5.16 three boundary layers */
S.layers=el=>{
 const c=H.cv(el,280,'Graph: velocity, thermal and concentration boundary layers over a plate');
 const v=H.ui(el,[['Pr','Prandtl number Pr = ν/α',0.5,10,0.1,0.7],['Sc','Schmidt number Sc = ν/D',0.5,10,0.1,2]],v=>{const Le=v.Sc/v.Pr;
  return `δ<sub>t</sub>/δ = Pr<sup>−1/3</sup> = ${H.fmt(v.Pr**(-1/3))} · δ<sub>c</sub>/δ = Sc<sup>−1/3</sup> = ${H.fmt(v.Sc**(-1/3))}<br>Lewis number Le = Sc/Pr = α/D = <b>${H.fmt(Le)}</b> ${Math.abs(Le-1)<.1?'≈ 1 → heat and mass layers are the same (h/h<sub>m</sub> = ρc<sub>p</sub>)':''}<br>Pr compares momentum vs heat · Sc compares momentum vs mass · Le compares heat vs mass`});
 return ()=>{const [x,w,h]=H.fit(c),pb=h-24,sc=(h-60)/1.6;x.fillStyle='#8a939b';x.fillRect(0,pb,w,8);
  const lay=(f,col,dash)=>{const pts=[];for(let i=0;i<=60;i++){const X=i/60;pts.push([X*w,pb-sc*f*Math.sqrt(X)])}curve(x,pts,col,3,dash)};
  lay(1,'#2f7fd6');lay(v.Pr**(-1/3),'#e8432e',[7,5]);lay(v.Sc**(-1/3),'#7b2cbf',[2,5]);
  H.txt(x,'velocity δ',w-6,pb-sc*1+14,12,'right','#2f7fd6');H.txt(x,'thermal δt',w-6,pb-sc*v.Pr**(-1/3)-6,12,'right','#e8432e');H.txt(x,'concentration δc',w-6,pb-sc*v.Sc**(-1/3)-22,12,'right','#7b2cbf')}};
}
