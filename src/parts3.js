/* ===== 共用零件：剖面吸嘴、元件、料帶、基板 ===== */
const K3=(()=>{const{PI,hex,box,lathe,cyl,sph,shell,torus,ext,mesh,node,grp,bake}=E3;
const B=(w,h,d,c,p=[0,0,0],r=.5,m=0,o={})=>node(mesh(box(w,h,d,o.b),c,r,m),{p,...o}),C=(r1,r2,h,c,p=[0,0,0],r=.35,m=0,o={})=>node(mesh(cyl(r1,r2,h,o.seg),c,r,m),{p,...o});
const cv=(w,h)=>({cv:Object.assign(document.createElement('canvas'),{width:w,height:h}),n:0});
const chip=(w=1.28,h=.52,d=.72)=>bake(grp([B(w*.98,h*.94,d*.96,'#30363c',[0,0,0],.45),B(w*.21,h,d,'#e4e8ea',[-w*.4,0,0],.25,.9),B(w*.21,h,d,'#e4e8ea',[w*.4,0,0],.25,.9),B(w*.5,.01,d*.6,'#454c53',[0,h*.475,0],.6)]));
const ST='#c9d0d6',A0=.3+.95,A1=.3-.95+2*PI,dot=mesh(sph(8,6),'#000000',.9);
const BLUE=[.12,.75,1.7],RED=[1.9,.07,.03],WHITE=[1,1.1,1.2];
/* 吸嘴外形（一體，不剖開）：陶瓷細嘴、深色圓盤、金屬座 */
const TIP='#ece5d6',DSK='#2a3036',nozSolid=(k=1,ky=k)=>bake(grp([node(mesh(lathe([[0,0],[.32,0],[.33,.5],[.52,1.9]],{seg:28}),TIP,.45)),node(mesh(lathe([[.5,1.9],[1.2,1.9],[1.25,1.95],[1.25,2.1],[1.2,2.15],[.6,2.15]],{seg:36}),DSK,.55)),node(mesh(lathe([[.62,2.15],[.62,2.7],[.78,2.8],[.78,3.1],[.5,3.15],[.5,3.6],[0,3.6]],{seg:28}),ST,.28,.95))],{s:[k,ky,k]}));
/* 剖面吸嘴，原點在吸嘴口；細嘴外徑小於元件寬度 */
function nozzle(){const top=6,o={};const body=bake(grp([node(mesh(shell([[.33,.34],[.52,1.9]],[[.16,.34],[.16,1.9]],A0,A1),TIP,.45)),node(mesh(shell([[1.2,1.9],[1.25,1.95],[1.25,2.1],[1.2,2.15]],[[.16,1.9],[.16,1.95],[.16,2.1],[.16,2.15]],A0,A1),DSK,.55)),
 node(mesh(shell([[.62,2.15],[.62,2.7],[.8,2.85]],[[.16,2.15],[.16,2.7],[.16,2.85]],A0,A1),ST,.28,.95)),node(mesh(shell([[.8,2.85],[.8,top]],[[.16,2.85],[.16,top]],A0,A1),'#9aa5ad',.3,.95)),node(mesh(shell([[.86,3.5],[.86,3.75]],[[.78,3.5],[.78,3.75]],A0,A1),DSK,.7))]));
 const tipO=node(mesh(shell([[.32,0],[.33,.34]],[[.16,0],[.16,.34]],A0,A1),TIP,.45)),tipX=grp([node(mesh(shell([[.32,0],[.33,.34]],[[.16,0],[.16,.34]],A0+1.15,A1),TIP,.45)),node(mesh(shell([[.33,.2],[.33,.34]],[[.16,.26],[.16,.34]],A0,A0+1.15),'#8f2f22',.7))]);
 const air=node(mesh(cyl(.15,.15,top-.05,16),'#4fc3f7',.4),{a:.3,p:[0,.02,0],ns:1});
 const clog=grp([node(mesh(sph(),'#7a4c28',.9),{s:[.17,.26,.17]}),node(mesh(sph(),'#8d5c33',.9),{p:[.03,.2,.03],s:[.14,.13,.14]})],{p:[0,1.05,0]});
 const dirt=grp([0,1,2,3,4,5].map(k=>node(mesh(sph(10,6),'#7a4c28',.35),{p:[Math.sin(k*1.05)*.22,-.01,Math.cos(k*1.05)*.22],s:[.16,.08,.15]})));
 const fl=Array.from({length:16},()=>node(dot,{s:.055,ns:1})),lk=Array.from({length:18},()=>node(dot,{s:.06,ns:1}));
 o.n=grp([body,tipO,tipX,air,clog,dirt,...fl,...lk]);
 /* v 負壓 0~1；why 原因代號；leak 0/1/-1/2；blow 吹氣 */
 o.set=(v,why,T,leak=0,blow=0,calm=0)=>{tipO.v=why!=='crack';tipX.v=why==='crack';clog.v=why==='clog';dirt.v=why==='stick';air.a=blow?.2:v*.42+.01;
  const c=blow||calm?WHITE:v>.5?BLUE:RED;fl.forEach((q,k)=>{q.v=v>.04||!!blow;let u=(k/16+T*(blow?-.0009:v>.5?.00022:.0006))%1;if(u<0)u+=1;const y=why==='clog'?1.4+u*4.4:u*5.8;q.p=[Math.sin(k*2.4)*.07,y,Math.cos(k*2.4)*.07];q.e=c});
  lk.forEach((q,k)=>{const f=leak===2?(k%2?1:-1):leak;q.v=!!leak&&(leak===2||k<11);const u=(k*.137+T*.0009)%1,z=Math.sin(k*2.1)*.55*(1-u),R=1.5*(1-u)+.24;q.p=[f*R,-.0+.32*(1-u)*Math.abs(Math.sin(k*1.7)),z+.1];q.s=.045+.045*Math.sin(u*PI);q.e=calm?WHITE:RED})};
 return o}
/* 料帶：8 mm 紙帶，1 mm = 0.75。送料方向 -x；定位孔在後緣，位於兩個料袋中間；元件長邊橫跨料帶（z）*/
const TT=.87,REST=.61;
function tape(){const P=3,paper='#cdbd96',HZ=-2.62,mod=()=>bake(grp([B(P,.57,3.16,paper,[0,.585,-2.32],.9,0,{b:0}),B(P,.57,1.36,paper,[0,.585,1.42],.9,0,{b:0}),B(P-.94,.57,1.48,paper,[1.5,.585,0],.9,0,{b:0}),B(P,.03,6,'#b9a77c',[0,.325,-.9],.95,0,{b:0}),C(.56,.56,.012,'#14181c',[1.5,TT-.004,HZ],.95,0,{seg:32})]));
 const m0=mod(),mods=[-3,-2,-1,0,1,2,3].map(()=>node(m0.g)),chips=mods.map(()=>chip()),pin=bake(grp([C(.4,.34,.2,'#c3cbd1',[0,0,HZ],.3,.9),C(.34,.12,.24,'#c3cbd1',[0,.2,HZ],.3,.9)])).g,pins=mods.map(()=>node(pin));
 const film=L=>grp(L.map(([x0,y0,x1,y1])=>node(mesh(box(Math.hypot(x1-x0,y1-y0)+.01,.02,4,.002),'#9ad4ff',.12),{p:[(x0+x1)/2,(y0+y1)/2,0],r:[0,0,Math.atan2(y1-y0,x1-x0)],a:.34,ns:1})));
 /* 蓋帶在剝離片邊緣折返，往送料器後方拉 */
 const cx=2.02,cy=1.06,R=.16,A=k=>-PI/2-k*(PI-.5)/8,q=k=>[cx+Math.cos(A(k))*R,cy+Math.sin(A(k))*R],arc=Array.from({length:8},(_,k)=>[...q(k),...q(k+1)]),e=q(8);
 const fO=grp([...film([[cx,cy-R,11,cy-R],...arc,[...e,e[0]+7,e[1]+3.82]]).k,B(.5,.06,4.6,'#c3cbd1',[2.3,1.08,0],.25,.95,{b:.02}),...[-2.42,2.42].map(z=>B(.5,.75,.2,'#c3cbd1',[2.3,.76,z],.3,.9))]),fX=film([[-9,cy-R,11,cy-R]]);
 const bed=bake(grp([B(21,1.5,6.5,'#a9b2b9',[-.5,-.45,-.9],.4,.6,{b:.04}),B(21,.5,.16,'#8b959d',[-.5,.5,2.24],.35,.8),B(21,.7,.16,'#8b959d',[-.5,.6,-4.04],.35,.8),B(21,.05,.5,'#c3cbd1',[-.5,.96,-3.86],.25,.9)]));
 const o={n:grp([bed,...mods,...pins,...chips,fO,fX])};
 /* tp 進給格數；has(n,n0) 是否有料 */
 o.set=(tp,off,has,cover,tilt)=>{const n0=Math.ceil(tp-.001);mods.forEach((m,k)=>{const n=n0-3+k,x=off+P*(n-tp);m.p=[x,0,0];const h=x+1.5,u=(h+1.5)/2.4;pins[k].v=Math.abs(u)<1;pins[k].p=[h,.62-.3*u*u,0];const c=chips[k];c.v=!!has(n,n0);const up=tilt&&n===n0;c.p=[x,up?.99:REST,0];c.r=[0,PI/2,up?PI/2:0]});fO.v=!cover;fX.v=!!cover};return o}
/* 基板：上表面 y=.28 */
function pcb(len=14){const past=[-.56,.56].map(()=>node(mesh(sph(20,10),'#aeb7be',.55,.35))),dry=[-.56,.56].map(x=>grp(Array.from({length:9},(_,k)=>node(mesh(sph(8,5),'#6f777d',.95),{p:[x+Math.sin(k*2.3)*.24,.4,Math.cos(k*3.1)*.24],s:[.1,.05,.09]}))));
 const base=bake(grp([B(len,.9,4.4,'#0f4f2e',[0,-.17,0],.45,0,{b:.02}),B(len,.05,4.42,'#c98a2b',[0,-.02,0],.4,.8,{b:.004}),B(len,.05,4.42,'#c98a2b',[0,-.34,0],.4,.8,{b:.004}),...[-.56,.56].map(x=>B(.8,.08,.9,'#d99a3a',[x,.32,0],.3,.9,{b:.02})),...[-4.2,-3,3,4.2].map(x=>B(.7,.06,.7,'#d99a3a',[x,.31,-1.1],.3,.9,{b:.02})),...[-1.6,1.6].map(z=>B(len,.02,.08,'#2d8a56',[0,.285,z],.4)),B(1.1,.5,1.1,'#1b1f23',[-3.6,.55,-1.1],.5),B(1.1,.5,1.1,'#1b1f23',[3.6,.55,-1.1],.5)]));
 return{n:grp([base,...past,...dry]),set(press,isDry){past.forEach((q,k)=>{q.v=!isDry;q.p=[k?.56:-.56,.36,0];q.s=press?[.42,.13,.46]:[.36,.27,.38]});dry.forEach(q=>q.v=!!isDry)}}}
return{B,C,cv,chip,nozSolid,nozzle,tape,pcb,dot,BLUE,RED,WHITE}})();
