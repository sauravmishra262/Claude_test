// Shared animation engine for the "Paisa" reel series. Each video defines SCENES and CFG, then calls render(t).
const W=1080,H=1920;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const F="'Inter Display'";
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,p)=>a+(b-a)*p;
const P=(t,a,b)=>clamp((t-a)/(b-a));
const eo3=p=>1-Math.pow(1-p,3);
const eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const eoBack=p=>{const c1=1.9,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)};
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return((s>>>0)%100000)/100000}}
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const crf=n=>'₹'+(n/1e7).toFixed(2)+' Cr';
const lk=n=>n>=1e7?crf(n):n>=1e5?'₹'+(n/1e5).toFixed(1)+' L':inr(n);
function sip(p,yrs,r=0.12){const i=r/12,n=yrs*12;return n<=0?0:p*((Math.pow(1+i,n)-1)/i)*(1+i)}
const C={gold:'#FFC83D',saf:'#FF9933',grn:'#19C37D',flag:'#138808',red:'#FF4D5E',wh:'#F4F6FF',dim:'#9AA3C7',pink:'#FF7EB6',blue:'#5AB8FF'};
const tw=(s,u,a,b)=>s.slice(0,Math.floor(clamp((u-a)/(b-a))*s.length));

function txt(s,x,y,o={}){
  const {size=80,weight=900,color=C.wh,align='center',alpha=1,scale=1,rot=0,spacing=0,glow=0,glowColor=null,maxW=960,stroke=0}=o;
  if(alpha<=0.001||scale<=0.001||!s)return 0;
  ctx.save();ctx.globalAlpha*=clamp(alpha);ctx.translate(x,y);ctx.rotate(rot);ctx.scale(scale,scale);
  ctx.font=`${weight} ${size}px ${F}`;ctx.letterSpacing=spacing+'px';
  let w=ctx.measureText(s).width;if(w*scale>maxW){ctx.scale(maxW/(w*scale),maxW/(w*scale))}
  ctx.textAlign=align;ctx.textBaseline='middle';
  if(glow){ctx.shadowColor=glowColor||(typeof color==='string'?color:C.gold);ctx.shadowBlur=glow}
  const st=typeof color==='function'?color(w,size):color;
  if(stroke){ctx.strokeStyle=st;ctx.lineWidth=stroke;ctx.strokeText(s,0,0)}else{ctx.fillStyle=st;ctx.fillText(s,0,0)}
  ctx.restore();return w;
}
// slam-in headline: big scale-down with overshoot
function slam(s,x,y,u,at,o={}){const p=P(u,at,at+0.32);if(p<=0)return;txt(s,x,y,{...o,scale:(o.scale||1)*lerp(o.from||2.6,1,eoBack(p)),alpha:p*1.5})}
// fade-up line
function rise(s,x,y,u,at,o={}){const p=P(u,at,at+0.4);if(p<=0)return;txt(s,x,y+lerp(36,0,eo3(p)),{...o,alpha:p*(o.alpha??1)})}
function pill(s,x,y,o={}){const{bg=C.red,fg='#fff',size=34,alpha=1,scale=1}=o;if(alpha<=0||scale<=0)return;
  ctx.save();ctx.globalAlpha*=clamp(alpha);ctx.translate(x,y);ctx.scale(scale,scale);ctx.font=`800 ${size}px ${F}`;ctx.letterSpacing='5px';
  const w=ctx.measureText(s).width+size*1.6,h=size*1.9;ctx.fillStyle=bg;ctx.shadowColor=bg;ctx.shadowBlur=30;ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,h/2);ctx.fill();
  ctx.shadowBlur=0;ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,2.5,size*0.04);ctx.restore()}
function pillIn(s,x,y,u,at,o={}){pill(s,x,y,{...o,scale:eoBack(P(u,at,at+0.3)),alpha:P(u,at,at+0.15)})}
function goldGrad(shine){return (w)=>{const g=ctx.createLinearGradient(-w/2,0,w/2,0);
  g.addColorStop(0,'#FF9F00');g.addColorStop(clamp(shine-0.12),'#FFD54A');g.addColorStop(clamp(shine),'#FFFBE6');g.addColorStop(clamp(shine+0.12),'#FFD54A');g.addColorStop(1,'#FFB300');return g}}
function grad2(a,b){return (w)=>{const g=ctx.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,a);g.addColorStop(1,b);return g}}
function card(x,y,w,h,o={}){const{fill='rgba(255,255,255,0.05)',stroke='rgba(255,255,255,0.14)',lw=2,r=28,glow=0,glowColor=null,alpha=1}=o;if(alpha<=0)return;
  ctx.save();ctx.globalAlpha*=alpha;if(glow){ctx.shadowColor=glowColor;ctx.shadowBlur=glow}ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,r);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();ctx.restore()}
function button(s,x,y,u,at,t){const bt=P(u,at,at+0.3);if(bt<=0)return;const k=eoBack(bt)*(1+0.03*Math.sin(t*6));ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  const g=ctx.createLinearGradient(-380,0,380,0);g.addColorStop(0,'#19C37D');g.addColorStop(1,'#7EE08A');ctx.fillStyle=g;ctx.shadowColor='#19C37D';ctx.shadowBlur=45;
  ctx.beginPath();ctx.roundRect(-400,-72,800,144,72);ctx.fill();ctx.shadowBlur=0;
  const sx=((t*0.7)%1.6-0.3)*800-400;const sg=ctx.createLinearGradient(sx-60,0,sx+60,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,0.45)');sg.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=sg;ctx.beginPath();ctx.roundRect(-400,-72,800,144,72);ctx.fill();ctx.restore();
  txt(s,x,y+2,{size:56,color:'#03200F',scale:k,maxW:720})}

function bg(t,acc){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0C1436');g.addColorStop(1,'#03050D');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const a=acc.join(','),pulse=0.22+0.05*Math.sin(t*Math.PI*2*0.9);
  const r=ctx.createRadialGradient(W/2,H*0.45,0,W/2,H*0.45,1000);r.addColorStop(0,`rgba(${a},${pulse})`);r.addColorStop(1,`rgba(${a},0)`);ctx.fillStyle=r;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(255,255,255,0.035)';ctx.lineWidth=2;const off=(t*30)%90;
  for(let x=-90+off;x<W+90;x+=90){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
  for(let y=-90+off;y<H+90;y+=90){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
  const R=rng(7);for(let i=0;i<24;i++){const x=R()*W,sp=25+R()*55,sz=36+R()*80,ph=R()*H,al=0.035+R()*0.05;const y=((ph-t*sp)%H+H)%H;
    txt('₹',x+Math.sin(t*0.7+i)*20,y,{size:sz,weight:800,alpha:al,rot:Math.sin(t+i)*0.3})}
  const v=ctx.createRadialGradient(W/2,H/2,H*0.35,W/2,H/2,H*0.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.55)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
}
function shakeAt(t){let a=0;for(const[ti,amp]of CFG.IMP){const k=(t-ti)/0.45;if(k>=0&&k<1)a+=amp*(1-k)*(1-k)}return[Math.sin(t*97)*a,Math.cos(t*83)*a]}
function flash(t){let a=0;for(const ti of CFG.FLASH){const k=(t-ti)/0.3;if(k>=0&&k<1)a+=0.5*(1-k)}if(a>0){ctx.fillStyle=`rgba(255,250,230,${a})`;ctx.fillRect(0,0,W,H)}}
function drawCoin(x,y,r,rot,a){ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(Math.abs(Math.cos(rot))*0.8+0.2,1);
  const g=ctx.createRadialGradient(-r*.3,-r*.3,0,0,0,r);g.addColorStop(0,'#FFF3B0');g.addColorStop(.5,'#FFC83D');g.addColorStop(1,'#B8860B');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle='#8A6408';ctx.lineWidth=r*.12;ctx.stroke();
  ctx.fillStyle='#8A6408';ctx.font=`900 ${r*1.1}px ${F}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('₹',0,r*0.05);ctx.restore()}
function coins(t,t0,cx,cy,n,seed){const u=t-t0;if(u<0||u>2.4)return;const R=rng(seed);
  for(let i=0;i<n;i++){const ang=R()*Math.PI*2,sp=500+R()*1200,vx=Math.cos(ang)*sp,vy=Math.sin(ang)*sp-700,sz=20+R()*30,spin=4+R()*12;
    drawCoin(cx+vx*u,cy+vy*u+1100*u*u,sz,u*spin,clamp(1.6-u/1.5))}}
function wipe(t,T){const p=P(t,T-0.35,T+0.35);if(p<=0||p>=1)return;const e=eio(p);ctx.save();ctx.translate(W/2,H/2);ctx.rotate(-0.35);
  const d=lerp(3300,-3300,e),th=960,cols=['#FF9933','#F4F6FF','#138808'];
  for(let i=0;i<3;i++){ctx.fillStyle=cols[i];ctx.fillRect(-2200,d+(i-1.5)*th,4400,th+2)}ctx.restore()}
function progressBar(t){const y=36,w=W-80;ctx.fillStyle='rgba(255,255,255,0.12)';ctx.beginPath();ctx.roundRect(40,y,w,8,4);ctx.fill();
  const g=ctx.createLinearGradient(40,0,40+w,0);g.addColorStop(0,'#FF9933');g.addColorStop(.5,'#F4F6FF');g.addColorStop(1,'#138808');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(40,y,Math.max(8,w*t/CFG.DUR),8,4);ctx.fill()}
function disclaimer(lines,a){lines.forEach((s,i)=>txt(s,W/2,1862-(lines.length-1-i)*38,{size:26,weight:500,color:C.dim,alpha:0.75*a,maxW:1000}))}
function seriesTag(s,a=1){txt(s,W/2,96,{size:28,weight:800,color:C.dim,spacing:6,alpha:0.8*a})}
function upArrows(u,y0,a,col=C.gold){for(let i=0;i<6;i++){const q=((u*0.8+i/6)%1);const y=y0-q*900;ctx.save();ctx.globalAlpha=0.08*Math.sin(Math.PI*q)*a;ctx.strokeStyle=col;ctx.lineWidth=18;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(340,y+120);ctx.lineTo(540,y);ctx.lineTo(740,y+120);ctx.stroke();ctx.restore()}}
function render(t){
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
  let si=0;for(let i=0;i<SCENES.length;i++)if(t>=SCENES[i].at)si=i;const sc=SCENES[si];
  bg(t,sc.acc);const [sx,sy]=shakeAt(t);ctx.save();ctx.translate(sx,sy);sc.fn(t-sc.at,t);ctx.restore();
  flash(t);for(let i=1;i<SCENES.length;i++)wipe(t,SCENES[i].at);progressBar(t);
}
window.render=render;

// ---- optional host (presenter cut-out). Call loadHost(src) before render; render.js waits for it to load.
let HOST=null;function loadHost(src){HOST=new Image();HOST.src=src;window.HOST=HOST}
const HOST_FACE={x:0.443,y:0.13};   // face centre as a fraction of the cut-out (set per photo)
function hostFull(cx,bottom,h,a=1,t=0,glow='rgba(255,200,61,0.45)'){if(!HOST||!HOST.complete||a<=0.001)return;const w=h*HOST.width/HOST.height;
  ctx.save();ctx.globalAlpha*=clamp(a);ctx.shadowColor=glow;ctx.shadowBlur=45;ctx.drawImage(HOST,cx-w/2,bottom-h+Math.sin(t*1.6)*4,w,h);ctx.restore()}
function hostBadge(x,y,r,a=1,t=0,label=null){if(!HOST||!HOST.complete||a<=0.001)return;const sc=eoBack(clamp(a));
  ctx.save();ctx.globalAlpha*=clamp(a*1.5);ctx.translate(x,y);ctx.scale(sc,sc);
  ctx.shadowColor='rgba(255,200,61,0.7)';ctx.shadowBlur=35;ctx.fillStyle='#0C1436';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.clip();const h=r*2/0.36,w=h*HOST.width/HOST.height;
  const g=ctx.createRadialGradient(0,-r*0.2,0,0,0,r);g.addColorStop(0,'#2A3A7A');g.addColorStop(1,'#0C1436');ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);
  ctx.drawImage(HOST,-HOST_FACE.x*w,-HOST_FACE.y*h-r*0.05,w,h);ctx.restore();
  const rg=ctx.createLinearGradient(-r,0,r,0);rg.addColorStop(0,'#FF9933');rg.addColorStop(0.5,'#FFC83D');rg.addColorStop(1,'#19C37D');
  ctx.strokeStyle=rg;ctx.lineWidth=r*0.09;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();ctx.restore();
  if(label)pill(label,x,y+r+34,{bg:'#FFC83D',fg:'#1A0D00',size:22,alpha:clamp(a*1.5),scale:sc})}
