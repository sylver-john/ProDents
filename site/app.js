{
const NS='http://www.w3.org/2000/svg',PI=Math.PI;
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=x=>x<0?0:x>1?1:x;
const ease=t=>t<.5?4*t*t*t:1-((-2*t+2)**3)/2;
const mk=(tag,at,par)=>{const e=document.createElementNS(NS,tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e};
const setA=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
const f1=v=>v.toFixed(1);

/* ---------- Lecteur commun : étapes, lecture, curseur ---------- */
function makePlayer(root,n,draw){
 const arts=[...root.querySelectorAll('.txt article')],sb=[...root.querySelectorAll('.steps button')];
 const scrub=root.querySelector('.scrub'),pb=root.querySelector('.play'),pt=root.querySelector('.pt');
 const HOLD=7500;let p=0,cur=-1,anim=0,playing=false,holdT=0,started=false,active=false;
 function ui(){
  const c=Math.round(p);
  if(c!==cur){cur=c;arts.forEach((a,j)=>{a.hidden=j!==c});sb.forEach((b,j)=>{if(j===c)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
  sb.forEach((b,j)=>b.style.setProperty('--f',cl(p-j+1).toFixed(3)));
  if(document.activeElement!==scrub)scrub.value=p;
 }
 function render(q){p=Math.max(0,Math.min(n-1,q));draw(p);ui()}
 function go(to,cb){
  cancelAnimationFrame(anim);
  const from=p,dur=RM?0:Math.min(4200,1500*Math.abs(to-from)),t0=performance.now();
  const tick=now=>{const u=dur?cl((now-t0)/dur):1;render(from+(to-from)*u);if(u<1)anim=requestAnimationFrame(tick);else if(cb)cb()};
  anim=requestAnimationFrame(tick);
 }
 function setPlay(){pb.classList.toggle('on',playing);pt.textContent=playing?'Pause':'Lecture'}
 function hold(){clearTimeout(holdT);if(!playing)return;const c=Math.round(p);if(c>=n-1){stop();return}holdT=setTimeout(()=>{if(playing)go(c+1,hold)},HOLD)}
 function play(now){playing=true;setPlay();const c=Math.round(p);if(c>=n-1){render(0);hold();return}if(now)go(c+1,hold);else hold()}
 function stop(){playing=false;clearTimeout(holdT);setPlay()}
 function jump(t){stop();go(Math.max(0,Math.min(n-1,t)))}
 pb.addEventListener('click',()=>{if(playing){stop();go(Math.round(p))}else play(true)});
 root.querySelector('.prev').addEventListener('click',()=>jump(Math.round(p)-1));
 root.querySelector('.next').addEventListener('click',()=>jump(Math.round(p)+1));
 sb.forEach((b,j)=>b.addEventListener('click',()=>jump(j)));
 scrub.addEventListener('input',()=>{stop();cancelAnimationFrame(anim);render(+scrub.value)});
 return{
  activate(){active=true;render(p);if(!started&&!RM){started=true;setTimeout(()=>{if(active&&!playing&&p===0)play(false)},500)}},
  deactivate(){active=false;stop();cancelAnimationFrame(anim)},
  key(d){jump(Math.round(p)+d)},
  redraw(){if(active)render(p)}
 };
}

/* ---------- Page 1 : odontogenèse d'une dent ---------- */
function odoInit(){
 const CX=380,E1=100;
 const B={base:106,W:70,Ho:8,w:70,Hi:-16,n:2,P:40,pap:.35,lam:0,lamW:24,frag:0,fol:0,knot:0,sr:0,ol:0,layers:0,pal:0,dg:0,d:0,eg:0,e:0,R:0,k:1,hers:0,hfrag:0,cem:0,bone:0,succ:0,link:0,sx:190,sy:200,sr2:4,eo:1};
 const OV=[{},
 {base:200,W:56,Ho:56,w:56,Hi:-52,P:100,pap:.8,lam:1,lamW:26,ol:1},
 {base:290,W:112,Ho:130,w:74,Hi:62,n:2.4,P:74,pap:1,lamW:22,fol:.9,knot:1,sr:.55,layers:.5},
 {base:410,W:150,Ho:270,w:126,Hi:205,n:3.2,P:60,lamW:18,frag:.35,fol:1,knot:0,sr:1,layers:1,pal:.35,succ:1,link:1,sx:190,sy:190,sr2:18},
 {Ho:262,W:146,frag:.8,lam:.55,pal:1,dg:1,d:15,eg:.8,e:13,sx:175,sy:225,sr2:24,link:.4},
 {base:330,Ho:228,W:146,sr:.5,layers:.6,pal:.5,lam:0,link:0,eg:1,e:16,d:18,R:130,k:.62,P:34,hers:1,cem:.35,bone:1,fol:.3,sx:150,sy:400,sr2:28},
 {base:240,Ho:225,W:144,sr:.2,layers:.3,pal:.2,eo:.35,ol:.4,R:230,k:.55,P:26,hers:.35,hfrag:1,cem:1,fol:0,sx:140,sy:450,sr2:36}];
 const S=[];OV.forEach((o,i)=>S.push({...(i?S[i-1]:B),...o}));
 function at(p){const i=Math.min(Math.floor(p),5),f=ease(cl(p-i)),a=S[i],b=S[i+1],s={};for(const k in a)s[k]=a[k]+(b[k]-a[k])*f;s.i=i;s.f=f;return s}
 const sp=(v,x)=>Math.sign(v)*Math.abs(v)**x;
 const out=(s,t)=>[CX+s.W*sp(Math.cos(t),2/s.n),s.base-s.Ho*Math.abs(Math.sin(t))**(2/s.n)];
 const inn=(s,t)=>[CX+s.w*sp(Math.cos(t),2/s.n),s.base-s.Hi*Math.abs(Math.sin(t))**(2/s.n)];
 const N=64,T=g=>Array.from({length:N+1},(_,j)=>g(j/N));
 const pts=(fn,s,t0,t1)=>T(u=>fn(s,t0+(t1-t0)*u));
 const P2=a=>a.map(q=>f1(q[0])+','+f1(q[1])).join(' L');
 const sideX=(s,sg,y)=>CX+sg*(s.w-(s.w-s.w*s.k)*(s.R>0?(y-s.base)/s.R:0));
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const off=(s,t,dd)=>{const a=inn(s,t),b=out(s,t),dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;return[a[0]+dx/m*dd,a[1]+dy/m*dd]};
 const fo=s=>{const top=s.base-s.Ho-18,bot=s.base+s.R+s.P+18;return{cy:(top+bot)/2,ry:(bot-top)/2,rx:s.W+22}};
 const pulpA=s=>[CX+24,s.base+s.P*.25-Math.max(s.Hi,0)*.32+s.R*.3];
 const folA=s=>{const f=fo(s);return[CX-f.rx*.94,f.cy+f.ry*.34]};
 const grow=g=>`0 ${(.5-g/2).toFixed(4)} ${g.toFixed(4)} 2`;
 const set=(id,o)=>setA($(id),o);
 const c7=v=>[v,v,v,v,v,v,v];
 const L=[
 {t:'Cavité buccale',s:'r',y:[36,36,36,36,36,36,30],v:c7(1)},
 {t:'Épithélium buccal',s:'l',y:c7(46),v:[1,1,1,1,1,1,0],a:()=>[175,86]},
 {t:'Gencive',s:'l',y:c7(46),v:[0,0,0,0,0,0,1],a:()=>[175,86]},
 {t:'Ectomésenchyme',s:'l',y:c7(612),v:[1,1,1,1,0,0,0]},
 {t:'Épaississement\népithélial',s:'r',y:c7(160),v:[1,0,0,0,0,0,0],a:()=>[CX+52,108]},
 {t:'Condensation de\nl’ectomésenchyme',s:'r',y:[236,300,300,300,300,300,300],v:[1,1,0,0,0,0,0],a:s=>[CX+24,s.base+(s.P-s.Hi)/2]},
 {t:'Lame dentaire',s:'l',y:[135,135,135,118,118,118,118],v:[0,1,1,1,0,0,0],a:s=>[CX-s.lamW/2,(E1+s.base-s.Ho)/2]},
 {t:'Bourgeon dentaire',s:'r',y:c7(170),v:[0,1,0,0,0,0,0],a:s=>[CX+s.W*.72,s.base-s.Ho*.55]},
 {t:'Organe de l’émail',s:'r',y:c7(180),v:[0,0,1,0,0,0,0],a:s=>mid(out(s,.8),inn(s,.8))},
 {t:'Nœud de l’émail',s:'l',y:c7(245),v:[0,0,1,0,0,0,0],a:s=>[CX-7,s.base-s.Hi-9]},
 {t:'Papille dentaire',s:'r',y:[330,330,330,300,300,300,300],v:[0,0,1,1,0,0,0],a:pulpA},
 {t:'Pulpe dentaire',s:'r',y:[310,310,310,310,310,290,250],v:[0,0,0,0,1,1,1],a:pulpA},
 {t:'Follicule dentaire',s:'l',y:[330,330,330,395,400,400,400],v:[0,0,1,1,1,0,0],a:folA},
 {t:'Épithélium adamantin\nexterne',s:'r',y:c7(180),v:[0,0,0,1,0,0,0],a:s=>out(s,.7)},
 {t:'Réticulum étoilé',s:'r',y:c7(122),v:[0,0,0,1,0,0,0],a:s=>mid(out(s,1.25),inn(s,1.25))},
 {t:'Épithélium adamantin\ninterne',s:'l',y:c7(300),v:[0,0,0,1,0,0,0],a:s=>inn(s,PI-.75)},
 {t:'Anse cervicale',s:'r',y:c7(440),v:[0,0,0,1,1,0,0],a:s=>[CX+(s.W+s.w)/2,s.base]},
 {t:'Germe de la dent\npermanente',s:'l',y:[234,234,234,234,275,455,515],v:[0,0,0,1,1,1,1],a:s=>[s.sx,s.sy+s.sr2]},
 {t:'Dentine',s:'l',y:[170,170,170,170,170,150,150],v:[0,0,0,0,1,1,1],a:s=>off(s,PI-.9,-s.d/2)},
 {t:'Odontoblastes',s:'l',y:c7(345),v:[0,0,0,0,1,0,0],a:s=>off(s,PI-.45,-(s.d+4))},
 {t:'Émail',s:'r',y:[150,150,150,150,150,125,62],v:[0,0,0,0,1,1,1],a:s=>off(s,1.1,s.e/2)},
 {t:'Améloblastes',s:'r',y:c7(230),v:[0,0,0,0,1,0,0],a:s=>off(s,.55,s.e+5)},
 {t:'Gaine épithéliale\nde Hertwig',s:'r',y:c7(500),v:[0,0,0,0,0,1,0],a:s=>[CX+s.w*s.k+4,s.base+s.R+8]},
 {t:'Cément',s:'r',y:c7(400),v:[0,0,0,0,0,0,1],a:s=>{const y=s.base+s.R*.6;return[sideX(s,1,y)+3,y]}},
 {t:'Ligament\nalvéolo-dentaire',s:'l',y:c7(330),v:[0,0,0,0,0,0,1],a:s=>{const y=s.base+s.R*.5;return[sideX(s,-1,y)-7,y]}},
 {t:'Os alvéolaire',s:'l',y:c7(612),v:[0,0,0,0,0,1,1]}];
 const lg=$('labels');
 const LB=L.map(o=>{
  const g=mk('g',null,lg),ln=o.a?mk('line',{class:'ld'},g):null,dot=o.a?mk('circle',{class:'dot',r:4},g):null;
  const tx=mk('text',{'text-anchor':o.s==='l'?'start':'end'},g),parts=o.t.split('\n');
  parts.forEach((t,j)=>{const ts=mk('tspan',{x:o.s==='l'?14:746,y:j*21},tx);ts.textContent=t});
  return{...o,g,ln,dot,tx,nl:parts.length,wd:0};
 });
 const measure=()=>LB.forEach(l=>{try{const w=Math.max(...[...l.tx.children].map(c=>c.getComputedTextLength()));l.wd=w>0?w:l.t.length*9}catch(e){l.wd=l.t.length*9}});
 function render(p){
  const s=at(p),i=s.i,f=s.f,yb=s.base+s.R,wk=s.w*s.k;
  const eoD='M'+P2([...pts(out,s,PI,0),...pts(inn,s,0,PI)])+'Z';
  set('eo',{d:eoD,opacity:(1-s.sr)*s.eo});
  set('eoS',{d:eoD,opacity:s.sr*s.eo});
  set('kEO',{d:eoD});
  set('eoL',{d:eoD,opacity:s.ol*Math.max(s.eo,.5),'stroke-width':2+2*s.layers});
  const inD='M'+P2(pts(inn,s,PI,0));
  set('si',{d:inD,opacity:s.layers*.9*(1-s.pal*.5)});
  set('iee',{d:inD,opacity:s.layers*(1-s.pal*.6)});
  set('amel',{d:inD,opacity:s.pal,'stroke-width':2*(s.e+9)});
  set('ena',{d:inD,'stroke-width':2*s.e,'stroke-dasharray':grow(s.eg),opacity:s.e>.4?1:0});
  set('enaE',{d:inD,'stroke-width':2*s.e+3,'stroke-dasharray':grow(s.eg),opacity:s.e>.4?1:0});
  const papD='M'+P2([...pts(inn,s,0,PI),[CX-wk,yb],...T(u=>{const a=PI-PI*u;return[CX+wk*Math.cos(a),yb+s.P*Math.sin(a)]})])+'Z';
  set('pap',{d:papD,opacity:s.pap});set('papD',{d:papD,opacity:s.pap});set('kPap',{d:papD});
  const denD='M'+P2([[CX-wk,yb],...pts(inn,s,PI,0),[CX+wk,yb]]);
  set('odo',{d:denD,opacity:s.pal,'stroke-width':2*(s.d+7)});
  set('den',{d:denD,'stroke-width':2*s.d,'stroke-dasharray':grow(s.dg),opacity:s.d>.4?1:0});
  const F=fo(s);set('fol',{cx:CX,cy:F.cy,rx:F.rx,ry:F.ry,opacity:s.fol});
  const bt=s.base+18,pd=12;
  if(s.bone>.01&&s.R>20){
   const sock=[[sideX(s,-1,bt)-pd,bt],[CX-wk-pd,yb],...T(u=>{const a=PI-PI*u;return[CX+(wk+pd)*Math.cos(a),yb+(s.P+pd)*Math.sin(a)]}),[sideX(s,1,bt)+pd,bt]];
   set('bone',{d:`M0,${f1(bt)}H760V640H0Z M`+P2(sock)+'Z',opacity:s.bone});
  }else set('bone',{d:'',opacity:0});
  set('crypt',{cx:s.sx,cy:s.sy,rx:s.sr2+14,ry:s.sr2+12,opacity:s.bone});
  set('succ',{cx:s.sx,cy:s.sy,r:s.sr2,opacity:s.succ});
  const ly=(E1+s.base-s.Ho)/2;
  set('link',{d:`M${CX-s.lamW/2+3},${f1(ly)}L${f1(s.sx)},${f1(s.sy)}`,opacity:s.succ*s.link});
  set('lam',{d:`M${CX},${E1-4}V${f1(s.base-s.Ho+4)}`,'stroke-width':s.lamW,opacity:s.lam,'stroke-dasharray':s.frag>.01?`${f1(60*(1-s.frag)+7)} ${f1(9*s.frag)}`:'none'});
  set('knot',{transform:`translate(${CX},${f1(s.base-s.Hi-9)})`,opacity:s.knot});
  const h=sg=>`M${f1(CX+sg*(s.W+s.w)/2)},${f1(s.base)}L${f1(CX+sg*(wk+4))},${f1(yb+2)}Q${f1(CX+sg*(wk+4))},${f1(yb+16)} ${f1(CX+sg*wk*.55)},${f1(yb+16)}`;
  const hd=s.hfrag>.02?`${f1(14-8*s.hfrag)} ${f1(9*s.hfrag)}`:'none';
  set('hL',{d:h(-1),opacity:s.hers,'stroke-dasharray':hd});set('hR',{d:h(1),opacity:s.hers,'stroke-dasharray':hd});
  const cm=sg=>s.R>26?`M${f1(sideX(s,sg,s.base+16)+sg*3)},${f1(s.base+16)}L${f1(sideX(s,sg,yb-8)+sg*3)},${f1(yb-8)}`:'';
  set('cL',{d:cm(-1),opacity:s.cem});set('cR',{d:cm(1),opacity:s.cem});
  LB.forEach(l=>{
   const op=l.v[i]+(l.v[i+1]-l.v[i])*f;
   if(op<.01){l.g.setAttribute('visibility','hidden');return}
   l.g.removeAttribute('visibility');l.g.setAttribute('opacity',op.toFixed(3));
   const ty=l.y[i]+(l.y[i+1]-l.y[i])*f;
   l.tx.setAttribute('transform',`translate(0,${f1(ty)})`);
   if(l.a){
    const q=l.a(s),x1=l.s==='l'?14+l.wd+7:746-l.wd-7,y1=ty+(l.nl-1)*10.5-6;
    setA(l.ln,{x1:f1(x1),y1:f1(y1),x2:f1(q[0]),y2:f1(q[1])});
    setA(l.dot,{cx:f1(q[0]),cy:f1(q[1])});
   }
  });
 }
 return{draw:render,measure};
}

/* ---------- Pages 2 et 3 : dentures ---------- */
const wk=w=>(w-38)/52.18; // semaines in utero (après fécondation) -> années
const G=6; // profondeur de la gencive sous le plan d'occlusion, en mm
const NAME={IC:'Incisive centrale',IL:'Incisive latérale',C:'Canine',PM1:'1re prémolaire',PM2:'2e prémolaire',M1:'1re molaire',M2:'2e molaire',M3:'3e molaire'};
// dents temporaires : clé, forme, largeur, hauteur couronne, longueur racine (mm), apparition du germe (sem. in utero), début minéralisation (sem.), couronne achevée (ans), éruption min–max (mois), racine achevée (ans), chute (ans)
const PRI={
 U:[['IC','I',6.5,6,10,7,14,.125,8,12,1.5,6.5],['IL','I',5.1,5.6,11.4,7,16,.21,9,13,2,7.5],['C','C',7,6.5,13.5,7.5,17,.75,16,22,3.25,11],['M1','M',7.3,5.1,10,8,15.5,.5,13,19,2.5,10],['M2','M',8.2,5.7,11.7,10,19,.92,25,33,3,11]],
 L:[['IC','I',4,5,9,7,14,.21,6,10,1.5,6.3],['IL','I',4.5,5.2,10,7,16,.25,10,16,1.5,7.2],['C','C',5.8,6,11.5,7.5,17,.75,17,23,3.25,9.5],['M1','M',7.7,6,9.8,8,15.5,.46,14,18,2.25,10],['M2','M',9.9,5.5,11.3,10,18,.83,23,31,3,11]]};
// dents permanentes : clé, forme, largeur, couronne, racine (mm), germe, début minéralisation, couronne achevée, éruption min–max, racine achevée (ans)
const PER={
 U:[['IC','I',8.5,10.5,13,-.33,.3,4.5,7,8,10],['IL','I',6.5,9,13,-.33,.9,4.5,8,9,11],['C','C',7.5,10,17,-.3,.37,6.5,11,12,14],['PM1','P',7,8.5,14,0,1.6,5.5,10,11,12.5],['PM2','P',6.5,8.5,14,.8,2.1,6.5,10,12,13],['M1','M',10,7.5,13,-.4,0,2.75,6,7,9.5],['M2','M',9,7,12,.75,2.75,7.5,12,13,15],['M3','M',8.5,6.5,11,4,8,14,17,21,21.5]],
 L:[['IC','I',5,9,12.5,-.33,.3,4.5,6,7,9],['IL','I',5.5,9.5,14,-.33,.3,4.5,7,8,10],['C','C',7,11,16,-.3,.37,6.5,9,10,13],['PM1','P',7,8.5,14,0,1.9,5.5,10,12,13],['PM2','P',7,8,14.5,.8,2.4,6.5,11,12,13.5],['M1','M',11,7.5,14,-.4,0,2.75,6,7,9.5],['M2','M',10.5,7,13,.75,2.75,7.5,11,13,14.5],['M3','M',10,7,11,4,9,14,17,21,21.5]]};
// silhouettes : couronne de la pointe (v=0) au collet (v=1), racine du collet (v=0) à l'apex (v=1)
const CR={
 I:[[-.36,1],[-.44,.7],[-.5,.35],[-.47,.15],[-.38,.02],[-.2,0],[.2,0],[.38,.02],[.47,.15],[.5,.35],[.44,.7],[.36,1]],
 C:[[-.34,1],[-.42,.75],[-.5,.45],[-.45,.3],[-.22,.12],[-.05,.01],[.05,.01],[.22,.12],[.45,.3],[.5,.45],[.42,.75],[.34,1]],
 P:[[-.36,1],[-.42,.8],[-.5,.5],[-.45,.3],[-.25,.12],[-.06,.01],[.06,.01],[.25,.12],[.45,.3],[.5,.5],[.42,.8],[.36,1]],
 M:[[-.42,1],[-.47,.7],[-.5,.35],[-.45,.12],[-.32,0],[-.2,.03],[-.08,.12],[0,.14],[.08,.12],[.2,.03],[.32,0],[.45,.12],[.5,.35],[.47,.7],[.42,1]]};
const RT={
 s:[[.36,0],[.3,.45],[.16,.9],[.05,1],[-.05,1],[-.16,.9],[-.3,.45],[-.36,0]],
 m:[[.42,0],[.45,.4],[.4,.85],[.3,1],[.2,.93],[.15,.45],[.06,.22],[-.06,.22],[-.15,.45],[-.2,.93],[-.3,1],[-.4,.85],[-.45,.4],[-.42,0]],
 mp:[[.42,0],[.52,.45],[.56,.88],[.47,1],[.37,.88],[.22,.38],[.07,.18],[-.07,.18],[-.22,.38],[-.37,.88],[-.47,1],[-.56,.88],[-.52,.45],[-.42,0]]};

function buildTeeth(){
 const T=[];
 for(const arch of ['U','L']){
  let x=0;const prim={};
  PRI[arch].forEach(r=>{const[k,kind,w,ch,rl,iw,cw,cc,e0,e1,rc,ex]=r;const t={id:arch+'p'+k,arch,set:'p',k,kind,w,ch,rl,init:wk(iw),cs:wk(cw),cc,e0:e0/12,e1:e1/12,rc,ex,xc:x+w/2,d0:G+2};x+=w;prim[k]=t;T.push(t)});
  x=0;
  PER[arch].forEach(r=>{const[k,kind,w,ch,rl,init,cs,cc,e0,e1,rc]=r;const pk={IC:'IC',IL:'IL',C:'C',PM1:'M1',PM2:'M2'}[k];let d0;
   if(pk){const p=prim[pk];d0=kind==='P'?p.ch+p.rl*.75:p.ch+p.rl+1.5}else d0={M1:8,M2:10,M3:12}[k];
   T.push({id:arch+'d'+k,arch,set:'d',k,kind,w,ch,rl,init,cs,cc,e0,e1,rc,xc:x+w/2,d0});x+=w});
 }
 return T;
}
const fmtAge=a=>{
 if(a<-.02)return Math.round(38+a*52.18)+'e semaine in utero';
 if(a<.04)return 'Naissance';
 if(a<2){const m=Math.round(a*12);return m+' mois'}
 const h=Math.floor(a*2)/2,y=Math.floor(h);return y+' ans'+(h>y?' ½':'');
};

function makeChart(root,cfg){
 const T=buildTeeth().filter(cfg.keep);
 const sv=root.querySelector('svg.ch');
 const{W,H,Yo,hs,vs,x0,id}=cfg,gu=Yo-G*vs,gl=Yo+G*vs,bo=2.5*vs;
 sv.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const defs=mk('defs',null,sv);
 const pat=mk('pattern',{id:id+'-bone',width:46,height:40,patternUnits:'userSpaceOnUse'},defs);
 mk('rect',{class:'bf',width:46,height:40},pat);
 const ph=mk('g',{class:'gumf'},pat);mk('ellipse',{cx:12,cy:10,rx:8,ry:5},ph);mk('ellipse',{cx:34,cy:28,rx:9,ry:6},ph);
 const pc=mk('g',{class:'bc'},pat);[[30,8],[10,30],[22,20]].forEach(([x,y])=>mk('circle',{cx:x,cy:y,r:1.6},pc));
 mk('rect',{class:'cav',width:W,height:H},sv);
 mk('rect',{class:'gumf',width:W,height:gu},sv);
 mk('rect',{fill:`url(#${id}-bone)`,width:W,height:gu-bo},sv);
 mk('rect',{class:'gumf',y:gl,width:W,height:H-gl},sv);
 mk('rect',{fill:`url(#${id}-bone)`,y:gl+bo,width:W,height:H-gl-bo},sv);
 mk('path',{class:'midl',d:`M${x0} 0V${H}`},sv);
 const Lc=mk('g',null,sv),Lg=mk('g',null,sv),Lb=mk('g',null,sv),Lh=mk('g',null,sv),Ln=mk('g',null,sv),Lo=mk('g',null,sv);
 T.forEach((t,j)=>{
  const cp=mk('clipPath',{id:`${id}-c${j}`},defs);t.clip=mk('rect',null,cp);
  t.crypt=mk('ellipse',{class:'crypt'},Lc);
  t.germ=mk('path',{class:'germ'},Lg);
  t.g=mk('g',{class:t.set==='p'?'tp':'td'},Lb);
  t.body=mk('g',{'clip-path':`url(#${id}-c${j})`},t.g);
  t.out=mk('path',{class:'dn'},t.body);t.cr=mk('path',{class:'en'},t.body);t.pu=mk('path',{class:'pu'},t.body);
  t.hl=mk('path',{class:'hl'},Lh);
 });
 const NM=[];
 ['U','L'].forEach(arch=>T.filter(t=>t.set===cfg.focus&&t.arch===arch).forEach((t,j)=>{
  const y=arch==='U'?(j%2?50:26):(j%2?H-12:H-34);
  const tx=mk('text',{class:'nm',x:f1(x0+t.xc*hs),y,'text-anchor':'middle'},Ln);tx.textContent=NAME[t.k];NM.push([tx,t]);
 }));
 const an=(s,y)=>{const e=mk('text',{class:'an',transform:`translate(24 ${f1(y)}) rotate(-90)`,'text-anchor':'middle'},Ln);e.textContent=s};
 an('Maxillaire',gu/2);an('Mandibule',(gl+H)/2);
 const CO=(cfg.callouts||[]).map(o=>{
  const g=mk('g',null,Lo),ln=mk('line',{class:'ld'},g),dot=mk('circle',{class:'dot',r:4},g),tx=mk('text',null,g);
  o.t.split('\n').forEach((s,j)=>{const ts=mk('tspan',{x:o.x,y:o.y+j*21},tx);ts.textContent=s});
  return{...o,g,ln,dot,tt:o.tooth?T.find(t=>t.id===o.tooth):null};
 });

 function tooth(t,a){
  let r=cl((a-t.cc)/(t.rc-t.cc)),gone=0;
  if(t.ex){r*=1-cl((a-(t.ex-2.5))/2.5);gone=cl((a-t.ex)/.12)}
  const op=cl((a-t.init)/.02)*(1-gone)*(t.set===cfg.focus?1:cfg.ghost);
  t.on=false;
  if(op<.01){[t.g,t.crypt,t.germ,t.hl].forEach(e=>e.setAttribute('visibility','hidden'));t.anc=null;return}
  [t.g,t.crypt,t.germ,t.hl].forEach(e=>e.removeAttribute('visibility'));
  const g=cl((a-t.init)/(t.cs-t.init)),c=cl((a-t.cs)/(t.cc-t.cs));
  const em=(t.e0+t.e1)/2,pe=t.set==='p'?.5:1;
  let d;
  if(a<=t.cc)d=t.d0;
  else if(a<em)d=t.d0+(G-t.d0)*ease(cl((a-t.cc)/(em-t.cc)));
  else d=G*(1-ease(cl((a-em)/pe)));
  const sg=t.arch==='U'?-1:1,X=u=>x0+(t.xc+u)*hs,Y=v=>Yo+sg*(d+v)*vs;
  const toS=pp=>'M'+pp.map(([u,v])=>f1(X(u))+','+f1(Y(v))).join(' L')+'Z';
  const cp=CR[t.kind].map(([u,v])=>[u*t.w,v*t.ch]);
  const rp=(t.kind==='M'?(t.set==='p'?RT.mp:RT.m):RT.s).map(([u,v])=>[u*t.w,t.ch+v*t.rl]);
  const crD=toS(cp);
  t.out.setAttribute('d',toS([...cp,...rp]));
  t.cr.setAttribute('d',crD);
  t.pu.setAttribute('d',toS([...cp.map(([u,v])=>[u*.38,t.ch*(.42+.58*v/t.ch)]),...rp.map(([u,v])=>[u*.38,v])]));
  const s=.35+.65*g;
  setA(t.germ,{d:toS(cp.map(([u,v])=>[u*s,t.ch/2+(v-t.ch/2)*s])),opacity:(op*.6*(1-cl((a-t.cc)/.4))).toFixed(3)});
  setA(t.crypt,{cx:f1(X(0)),cy:f1(Y(t.ch*.55)),rx:f1((t.w/2+1.2)*hs),ry:f1((t.ch*.6+1.4)*vs),opacity:(op*(1-cl((a-(em-.3))/.3))).toFixed(3)});
  t.g.setAttribute('opacity',op.toFixed(3));
  if(c<=0)t.body.setAttribute('visibility','hidden');
  else{
   t.body.removeAttribute('visibility');
   const vmax=c<1?c*t.ch:t.ch+r*t.rl,y1=Y(-.6),y2=Y(vmax);
   setA(t.clip,{x:f1(X(-t.w)),y:f1(Math.min(y1,y2)),width:f1(2*t.w*hs),height:f1(Math.abs(y2-y1))});
  }
  t.on=t.set===cfg.focus&&a>=t.e0&&a<=t.e1&&!gone;
  setA(t.hl,{d:crD,opacity:t.on&&c>0?op.toFixed(3):0});
  t.anc={crown:[X(0),Y(t.ch*.5)],apex:[X(0),Y(t.ch+r*t.rl)]};
 }

 // diagramme des âges d'éruption
 const gt=root.querySelector('.gt'),[g0,g1]=cfg.axis,pcn=v=>((v-g0)/(g1-g0)*100);
 const rows=T.filter(t=>t.set===cfg.focus).sort((x,y)=>(x.e0+x.e1)-(y.e0+y.e1)||(x.arch<y.arch?-1:1));
 gt.innerHTML=rows.map(t=>`<div class="gr"><div class="gl"><b>${NAME[t.k]} ${t.arch==='U'?'sup.':'inf.'}</b><span>${cfg.win(t)}</span></div><div class="gk"><i style="left:${pcn(t.e0).toFixed(2)}%;width:${(pcn(t.e1)-pcn(t.e0)).toFixed(2)}%"></i><u></u></div></div>`).join('')
  +`<div class="gr gx"><div></div><div class="gk">${cfg.ticks.map(([v,l],j,a)=>`<span style="left:${pcn(v).toFixed(2)}%;transform:translateX(${j===0?'0':j===a.length-1?'-100%':'-50%'})">${l}</span>`).join('')}</div></div>`;
 const GR=[...gt.querySelectorAll('.gr:not(.gx)')].map((el,j)=>({el,u:el.querySelector('u'),t:rows[j]}));
 const agev=root.querySelector('.agev'),now=root.querySelector('.now');
 const first=Math.min(...rows.map(t=>t.e0));
 const A=cfg.A;

 function draw(q){
  const i=Math.min(Math.floor(q),A.length-2),f=ease(cl(q-i)),a=A[i]+(A[i+1]-A[i])*f;
  T.forEach(t=>tooth(t,a));
  NM.forEach(([tx,t])=>tx.classList.toggle('on',!!t.on));
  CO.forEach(o=>{
   const op=o.v[i]+(o.v[i+1]-o.v[i])*f;
   const q2=o.tt?(o.tt.anc&&o.tt.anc[o.part]):o.pt;
   if(op<.01||!q2){o.g.setAttribute('visibility','hidden');return}
   o.g.removeAttribute('visibility');o.g.setAttribute('opacity',op.toFixed(3));
   setA(o.ln,{x1:o.x-6,y1:o.y-5,x2:f1(q2[0]),y2:f1(q2[1])});setA(o.dot,{cx:f1(q2[0]),cy:f1(q2[1])});
  });
  agev.textContent=fmtAge(a);
  const on=T.filter(t=>t.on).sort((x,y)=>x.e0-y.e0);
  now.textContent=on.length?'En train de percer : '+on.map(t=>NAME[t.k].toLowerCase()+' '+(t.arch==='U'?'supérieure':'inférieure')).join(', '):(a<first?cfg.none:'Aucune dent en train de percer');
  const inA=a>=g0&&a<=g1;
  GR.forEach(r=>{r.u.style.display=inA?'':'none';r.u.style.left=pcn(a).toFixed(2)+'%';r.el.classList.toggle('on',!!r.t.on)});
 }
 return makePlayer(root,A.length,draw);
}

const CFG_TMP={id:'tmp',W:620,H:640,Yo:320,hs:11.5,vs:9,x0:50,focus:'p',ghost:.35,none:'Aucune dent visible dans la bouche',
 keep:t=>t.set==='p'||['IC','IL','C','PM1','PM2','M1'].includes(t.k),
 A:[wk(11),wk(18),0,.92,1.58,2.75,4.5],axis:[0,3],
 win:t=>`${Math.round(t.e0*12)}–${Math.round(t.e1*12)} mois`,
 ticks:[[0,'0'],[.5,'6 mois'],[1,'12'],[1.5,'18'],[2,'24'],[2.5,'30'],[3,'36 mois']],
 callouts:[
  {t:'Germe dentaire',v:[1,1,0,0,0,0,0],tooth:'UpIC',part:'crown',x:470,y:298},
  {t:'Bourrelet gingival',v:[0,0,1,0,0,0,0],pt:[50+22*11.5,320+G*9],x:470,y:330},
  {t:'Germe de la dent\npermanente',v:[0,0,0,0,0,1,1],tooth:'LdPM2',part:'crown',x:470,y:298}]};
const CFG_PER={id:'per',W:760,H:760,Yo:380,hs:10.5,vs:9,x0:50,focus:'d',ghost:1,none:'Aucune dent permanente n’a encore percé',
 keep:()=>true,
 A:[0,3,6.5,8.5,11,13,21],axis:[5,22],
 win:t=>`${t.e0}–${t.e1} ans`,
 ticks:[[5,'5 ans'],[8,'8'],[11,'11'],[14,'14'],[17,'17'],[20,'20'],[22,'22 ans']],
 callouts:[
  {t:'Germe temporaire',v:[1,0,0,0,0,0,0],tooth:'UpM1',part:'crown',x:575,y:360},
  {t:'Dent temporaire',v:[0,1,0,0,0,0,0],tooth:'UpM1',part:'crown',x:575,y:360},
  {t:'Germe permanent',v:[1,1,0,0,0,0,0],tooth:'LdC',part:'crown',x:575,y:410},
  {t:'Dent de six ans',v:[0,0,1,0,0,0,0],tooth:'UdM1',part:'crown',x:575,y:360},
  {t:'Racine en résorption',v:[0,0,1,0,0,0,0],tooth:'LpIL',part:'apex',x:575,y:410}]};

/* ---------- Navigation entre les pages ---------- */
const odo=odoInit();
const V={
 odontogenese:{el:$('v-odo'),ctl:makePlayer($('v-odo'),7,odo.draw),pre:odo.measure},
 temporaire:{el:$('v-tmp'),ctl:makeChart($('v-tmp'),CFG_TMP)},
 permanente:{el:$('v-per'),ctl:makeChart($('v-per'),CFG_PER)}};
let curV=null;
function route(){
 const h=location.hash.slice(1),k=V[h]?h:'odontogenese';
 if(curV===k)return;
 for(const key in V)if(key!==k){V[key].el.hidden=true;V[key].ctl.deactivate()}
 const v=V[k];v.el.hidden=false;
 document.querySelectorAll('.tabs a').forEach(a=>{if(a.getAttribute('href')==='#'+k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(v.pre)v.pre();
 v.ctl.activate();
 const st=v.el.querySelector('.stage');st.scrollLeft=(st.scrollWidth-st.clientWidth)/2;
 if(curV!==null)window.scrollTo(0,0);
 curV=k;
}
addEventListener('hashchange',route);
route();
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT'||e.altKey||e.ctrlKey||e.metaKey)return;
 const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(d){V[curV].ctl.key(d);e.preventDefault()}
});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(curV==='odontogenese'){odo.measure();V.odontogenese.ctl.redraw()}});
}
