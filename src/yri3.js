/* ===== YRi-V 檢查機 3D：1 單位約 113 mm，板子往 +x 走，正面朝 +z。外殼依型錄外形尺寸，內部機構為示意 ===== */
function Yri3(cv){const{PI,box,cyl,sph,plane,mesh,node,grp,bake,make,orbit,eyeAt,lathe}=E3,{B,C,cv:canvas}=K3;
const g=make(cv,{bg:'#1b2126',center:[0,0,-.5],radius:13,fog:.008,light:[-.4,1,.55]});if(!g)return null;
const WH='#e4e6e8',DG='#43454a',CK='#1d1e22',MT='#aeb7be',DK='#23292e',BL='#1f46b4',GD=-7,TOP=7.28,BY=1,FT='"Microsoft JhengHei","Noto Sans TC",sans-serif';
const root=grp([]),add=(q,p=root)=>(p.k.push(q),q),rep=(n,f)=>Array.from({length:n},(_,k)=>f(k));
add(B(110,.1,110,'#2b3238',[0,GD-.05,0],.8));
/* ---- 機台內部底座、輸送 ---- */
const st=[B(10.4,5.2,11.8,WH,[0,-3.9,-.3],.4,0,{b:.1}),B(10.4,.3,11.8,'#59646d',[0,-1.2,-.3],.55,.3)];
for(const k of[-1,1])st.push(B(.7,4.6,11.4,'#4b565f',[k*4.75,1.1,-.4],.5,.3),B(.5,.3,11.2,MT,[k*4.75,3.55,-.4],.25,.9));
for(const z of[-1.12,1.12]){st.push(B(11.4,.42,.18,'#b9c2c9',[0,.86,z*1.09],.3,.8),B(11.4,.06,.13,'#15181b',[0,.93,z*.97],.8));for(let x=-4.8;x<5;x+=2.4)st.push(B(.2,1.8,.2,'#6b757d',[x,-.2,z*1.09],.4,.6))}
for(const k of[-1,1])for(const z of[4.6,-5.4])st.push(C(.6,.7,.2,'#15181b',[k*4.4,GD,z],.5),C(.28,.28,.6,'#23272b',[k*4.4,GD+.18,z],.5));
add(bake(grp(st)));
/* ---- 基板 ---- */
const bd=[B(3.4,.06,2.1,'#12693c',[0,0,0],.4,0,{b:.008}),...[-.9,.9].map(z=>C(.055,.055,.004,'#ffd27a',[z*1.7,.03,z],.3,.9,{seg:14}))];
for(const[x,z,w,d]of[[-.95,-.45,.55,.55],[.75,-.5,.7,.42],[1.2,.45,.36,.5]]){bd.push(B(w,.09,d,'#1b1f23',[x,.09,z],.5));for(let k=0,n=Math.round(w/.08);k<n;k++)for(const e of[-1,1])bd.push(B(.03,.03,.1,'#d5dadd',[x-w/2+(k+.5)*w/n,.05,z+e*(d/2+.04)],.25,.9,{b:.002}))}
for(let k=0;k<14;k++){const x=-1.3+k%7*.26,z=.25+(k/7|0)*.3;bd.push(B(.13,.05,.07,'#30363c',[x,.06,z],.45),B(.03,.055,.072,'#e4e8ea',[x-.055,.06,z],.25,.9),B(.03,.055,.072,'#e4e8ea',[x+.055,.06,z],.25,.9))}
bd.push(C(.15,.15,.26,'#c9d0d6',[.35,.05,.62],.25,.8),B(.34,.05,.34,'#22282d',[.35,.055,.62],.6));
const board=add(bake(grp(bd))),clamp=[-1,1].map(k=>add(B(3.6,.1,.16,'#e0a03a',[0,1.08,k*1.07],.35,.6)));
const stopper=add(B(.14,.5,.4,'#e0a03a',[1.85,.8,0],.35,.5));
const gauge=add(bake(grp([B(1.5,.12,1.2,'#59646d',[1,.98,.4],.4,.5),B(.8,.06,.7,'#f1f3f4',[1,1.07,.4],.6),B(.3,.1,.3,'#c9d0d6',[1,1.12,.4],.25,.9)])));
/* ---- 龍門與檢查頭 ---- */
const beam=add(bake(grp([B(9.9,.9,.7,'#c9ced3',[0,4.15,0],.35,.4),B(9.6,.12,.08,MT,[0,4.42,.4],.2,.95),B(9.6,.12,.08,MT,[0,3.88,.4],.2,.95)])));
const head=add(grp([bake(grp([B(1.5,1.5,.5,'#dfe3e6',[0,4.15,.68],.35,.3,{b:.06}),B(1,2.1,.8,'#2a3036',[0,3.75,1.15],.45,.3,{b:.06}),C(.34,.34,.7,'#15181b',[0,2.55,1.15],.4,.3),C(.26,.3,.35,MT,[0,2.35,1.15],.2,.95),
 node(mesh(lathe([[.86,0],[.84,.22],[.68,.46],[.42,.62],[.3,.64]],{seg:36}),'#30383f',.55,.2),{p:[0,1.72,1.15]}),...rep(4,k=>{const a=PI/4+k*PI/2;return grp([B(.24,.5,.24,'#1f4aa0',[0,0,0],.4,.3)],{p:[Math.sin(a)*1.02,2.36,1.15+Math.cos(a)*1.02],r:[.75,a,0]})})]))]));
/* 光環（依高度分層）與 8 個投影機 */
const ring=rep(3,k=>add(node(mesh(E3.torus(.82-.17*k,.028,36),'#ffffff',.4),{p:[0,1.78+.17*k,1.15],ns:1}),head));
const pj=rep(8,k=>{const a=k*PI/4;return add(grp([B(.28,.72,.28,'#59646d',[0,.2,0],.4,.4,{b:.03}),C(.1,.1,.08,'#8fd3ff',[0,-.24,0],.1,.3)],{p:[Math.sin(a)*1.2,2.7,1.15+Math.cos(a)*1.2],r:[.62,a,0]}),head)});
const cone=add(node(mesh(cyl(.62,.3,.66,28),'#fff2c8',.5),{p:[0,1.06,1.15],a:.13,ns:1,add:1,e:[.5,.45,.3]}),head),fr=rep(9,k=>add(node(mesh(box(.07,.012,1,0),'#7cc4ff',.4),{ns:1,e:[.25,.9,1.9],a:.75,add:1}),head));
const ray=add(node(mesh(cyl(.42,.05,1,18),'#7cc4ff',.4),{ns:1,a:.16,add:1,e:[.1,.4,1]}),head),las=add(node(mesh(box(.025,1.4,1,0),'#ff4a3c',.4),{ns:1,a:.35,add:1,e:[1.6,.1,.05],p:[0,1.75,1.15]}),head);
/* ---- 外殼 ---- */
const w=11.1,h=w/2,zf=6.1,zb=-6.7,cw=1.35,W=w-cw*2,zc=(zf+zb)/2,D=zf-zb,sh=[B(w,.3,D-2.6,WH,[0,TOP-.15,zc-1.3],.4,0,{b:.08}),B(w,TOP+6.2,.3,WH,[0,(TOP-6.2)/2,zb+.15],.4)];
for(const k of[-1,1]){const x=k*(h-.13);sh.push(B(.26,6.4,D-.4,WH,[x,-3.1,zc],.4,0,{b:.02}),B(.26,TOP-2.7,D-.4,WH,[x,(TOP+2.7)/2,zc],.4,0,{b:.05}),B(.26,2.7,(D-4.4)/2,WH,[x,1.4,zf-(D-4.4)/4-.2],.4,0,{b:.01}),B(.26,2.7,(D-4.4)/2,WH,[x,1.4,zb+(D-4.4)/4+.2],.4,0,{b:.01}),B(cw,TOP+6.2,.7,WH,[k*(h-cw/2),(TOP-6.2)/2,zf-.35],.4,0,{b:.1}))}
sh.push(B(W,3.55,.4,DG,[0,.02,zf-.3],.45,.15,{b:.04}),B(W,4.3,.4,DG,[0,-4,zf-.3],.45,.15,{b:.04}),B(2.6,.14,1.2,'#f1f2f3',[h-1.5,2.35,zf+.5],.35,0,{b:.05}),B(1.9,.07,.65,'#22262b',[h-1.55,2.46,zf+.55],.6),C(.24,.24,.16,'#111417',[h-.65,.5,zf],.4,0,{r:[PI/2,0,0]}));
for(let r=0;r<5;r++)for(const k of[-1,1])sh.push(B(.62,.05,.03,'#6b757d',[k*(h-.68),4.4+r*.14,zf+.01],.6,0,{b:0}));
const shell=add(grp([bake(grp(sh),{ns:1})])),hood=add(grp([bake(grp([B(W,.3,2.8,CK,[0,-.15,1.4],.35,.1,{b:.1}),B(W,3.9,.3,CK,[0,-2.2,2.72],.3,.1,{b:.1}),B(W,.72,.5,BL,[0,-4.35,2.74],.3,.2,{b:.14}),B(W-1,.2,.3,'#16307e',[0,-4.72,2.86],.35,.1,{b:.08})]),{ns:1}),node(mesh(box(W-1.1,2.9,.05,.01),'#050608',.05),{p:[0,-2.15,2.9],ns:1})],{p:[0,TOP,zf-2.9]}),shell);
const nt=canvas(384,100);{const x=nt.cv.getContext('2d');x.fillStyle='#e0e2e4';x.fillRect(0,0,384,100);x.fillStyle='#5b5f66';x.font='italic 800 74px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('YRi-V',192,54)}add(node(mesh(plane(1.1,.29)),{p:[-h+.68,TOP-.6,zf+.012],tex:nt}),shell);
const lamps=['#24b060','#e8872a','#d9281c'].map((c,k)=>add(node(mesh(cyl(.17,.17,.36),c,.3),{p:[-h+1.5,TOP+.75+k*.37,1.5]}),shell));add(C(.1,.1,.75,'#ecebe6',[-h+1.5,TOP,1.5],.4),shell);
const S=canvas(480,290),pan=add(grp([B(4.1,2.55,.22,'#15171a',[0,0,0],.35,0,{b:.05}),node(mesh(plane(3.8,2.28)),{p:[0,0,.12],tex:S}),B(.4,.4,.8,'#30353a',[0,0,-.45],.5)],{p:[h-2.15,5.25,zf+1]}),shell),btn=add(grp([B(.5,.5,.06,'#f2c230',[0,0,0],.5),C(.17,.17,.2,'#e8251a',[0,0,.03],.3,0,{r:[PI/2,0,0]})],{p:[h-.65,3.3,zf+.02]}),shell);
let key='';const scr=(t,sub,bad)=>{const k=t+sub+bad;if(k===key)return;key=k;const x=S.cv.getContext('2d');x.fillStyle=bad?'#7a1410':'#12324f';x.fillRect(0,0,480,290);x.fillStyle=bad?'#d9281c':'#1f4f9e';x.fillRect(0,0,480,56);x.fillStyle='#fff';x.textBaseline='middle';x.font=`700 30px ${FT}`;x.textAlign='left';x.fillText(sub,16,30);x.textAlign='center';let z=64;do{x.font=`800 ${z}px ${FT}`;z-=3}while(x.measureText(t).width>440&&z>12);x.fillText(t,240,172);S.n++};
/* ---- 視角 [目標, 方位, 仰角, 距離] ---- */
const V={def:[[.3,1.9,0],.5,.36,10.5],ng:[[.5,1.7,.1],.55,.36,8.6],line:[[0,1.2,0],.42,.5,14],width:[[0,1,0],.25,.85,9],clamp:[[.4,1.1,0],.6,.32,7.5],mark:[[.9,1.6,.3],.5,.4,8],code:[[-.4,1.6,.1],.5,.4,8],servo:[[0,2.8,-.3],.5,.35,14],proj:[[.5,2,.2],.6,.3,8],cal:[[.5,2,.2],.6,.3,8],light:[[.5,1.8,.2],.55,.16,7.5],link:[[.3,3,.2],.65,.28,10],laser:[[.5,1.8,.2],.6,.28,8]},OUT=new Set(['circ','air','scr','temp']);
const orb=orbit(cv);let mode='follow',cur=null,hv=0,back=false,hd=[0,0];
function draw(s,c,dt){const T=c.still?0:c.T,ex=mode==='all'||OUT.has(s.w);shell.v=ex;
 board.p=[s.bx+(s.jam&&!c.still?Math.sin(T/40)*.03:0),BY+(1-s.cl)*-.0,0];board.r=[0,s.sk||0,0];board.v=Math.abs(s.bx)<6;gauge.v=s.w==='cal';clamp.forEach((q,k)=>{q.p=[0,1.09,(k?1:-1)*(1.07+(1-s.cl)*.2)]});stopper.p=[1.85,.8-(1-s.st)*.55,0];
 const x=s.hx,z=s.hz-1.15;beam.p=[0,0,z];head.p=[x,0,z];
 ring.forEach((q,k)=>{const on=s.lt&&!(c.why==='dim'&&k===1);q.e=on?[[1.5,1.4,1.3],[1.5,1.4,1.3],[1.5,1.4,1.3]][k]:[.02,.02,.02]});cone.v=!!s.lt;const a=(T/520|0)%8,dead=c.why==='dead'&&a===2;
 pj.forEach((q,k)=>{const on=s.pj&&k===a&&!dead;q.k[1].e=on?[.4,1.6,3]:null;q.k[0].t=c.why==='dead'&&k===2?[2.2,.4,.3]:null});const an=a*PI/4,on=!!s.pj&&!dead;
 fr.forEach((q,k)=>{q.v=on;const o=((k/9+T/2600)%1-.5)*1.1;q.p=[Math.cos(an)*o,1.13,1.15-Math.sin(an)*o];q.r=[0,an,0];q.s=[1,1,Math.sqrt(Math.max(.01,.34-o*o))*2]});
 ray.v=on;ray.p=[Math.sin(an)*.03,1.12,1.15+Math.cos(an)*.03];ray.r=[.66,an,0];ray.s=[1,1.7,1];las.v=!!s.la;las.p=[((T/1300)%1-.5)*1.1,1.8,1.15];
 const H=ex?s.hd:0;hv+=(H-hv)*(c.snap?1:Math.min(1,dt*.008));hood.r=[-1.15*hv,0,0];const bl=Math.sin(T/160)>0;lamps[0].e=!s.al?[.05,1.3,.4]:null;lamps[2].e=s.al&&(bl||c.still)?[1.9,.08,.04]:null;btn.k[1].p=[0,0,s.big?-.06:.03];scr(s.al?c.msg:'自動運轉',s.al?'訊息':'YRi-V',!!s.al);
 let v=mode==='all'||ex?[[0,.2,0],.5+(back?PI:0),.2,mode==='all'?28:27]:V[s.w]||V.def;const ar=cv.clientWidth/Math.max(1,cv.clientHeight),kd=ar<1.3?1.32:1;v=[v[0],v[1],v[2],v[3]*kd];
 if(!cur||c.snap)cur=[[...v[0]],...v.slice(1)];else{const k=Math.min(1,dt*.0028);cur[0]=cur[0].map((q,i)=>q+(v[0][i]-q)*k);for(let i=1;i<4;i++)cur[i]+=(v[i]-cur[i])*k}
 const el=Math.max(.05,Math.min(1.45,cur[2]+orb.el));g.radius(ex?14:8);g.render(root,{eye:eyeAt(cur[0],cur[1]+orb.az,el,cur[3]*orb.z),tgt:cur[0],fov:.6});
 if(ex)return back&&mode==='all'?[['後側',[0,3,zb]]]:[['機蓋',[-1.6,5.6,zf]],['操作螢幕',[h-2.1,6.8,zf+1]],['急停鈕',[h-.65,2.85,zf+.2]],['基板出口',[h+.1,1.4,0]]];
 const L=[],P=(t,p,k='')=>L.push([t,p,k]),n=s.w;
 P('檢查頭',[x+.9,4.4,s.hz]);if(['ng','mark','cal','proj','light','link','code'].includes(n)){P('相機',[x-.55,3.3,s.hz+.4])}
 if(['cal','proj','ng'].includes(n))P(n==='proj'&&c.why==='dead'?'不亮的投影機':'3D 投影機',n==='proj'?[x+1.7,3.1,s.hz]:[x+1.5,2.75,s.hz+.5],n==='proj'&&c.why==='dead'?'r':'');
 if(n==='light')P('分層光源',[x-1.1,1.95,s.hz+.4],c.why==='dim'?'r':'');if(gauge.v)P('校正塊',[1,.8,1.2]);if(board.v)P('基板',[s.bx-1.2,1.15,.9]);
 if(n==='line'){P('入口',[-5.4,1.6,0]);P('出口',[5.4,1.6,0]);P('擋板',[1.95,1.25,-.2])}if(n==='clamp')P('夾板',[-.9,1.3,1.1]);if(n==='servo')P('X 軸',[-3,4.9,z]);if(n==='servo')P('Y 軸',[4.75,3.9,2.6]);return L}
return{draw,orb,proj:g.proj,mode(m){mode=m;orb.reset()},look(){back=!back;orb.reset();return back}}}
