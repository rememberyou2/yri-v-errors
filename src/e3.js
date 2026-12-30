/* ===== 小型 WebGL2 3D 引擎（自寫，離線可用）===== */
const E3=(()=>{
const PI=Math.PI,hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255].map(x=>(x/255)**2.2)};
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const ID=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const look=(e,t,u=[0,1,0])=>{const z=nm(sub(e,t)),x=nm(cr(u,z)),y=cr(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};
const persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const ortho=(s,n,f)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]);
const tm=(p,r,s)=>{const[cx,sx,cy,sy,cz,sz]=[Math.cos(r[0]),Math.sin(r[0]),Math.cos(r[1]),Math.sin(r[1]),Math.cos(r[2]),Math.sin(r[2])];
 return new Float32Array([(cy*cz+sy*sx*sz)*s[0],cx*sz*s[0],(cy*sx*sz-sy*cz)*s[0],0,(sy*sx*cz-cy*sz)*s[1],cx*cz*s[1],(sy*sz+cy*sx*cz)*s[1],0,sy*cx*s[2],-sx*s[2],cy*cx*s[2],0,p[0],p[1],p[2],1])};
/* ---- 幾何：每頂點 x y z nx ny nz u v ---- */
const quad=(o,a,b,c,d,na,nb,nc,nd)=>{for(const[p,n]of[[a,na],[b,nb||na],[c,nc||na],[a,na],[c,nc||na],[d,nd||na]])o.push(...p,...n,0,0)};
function box(w,h,d,b){const H=[w/2,h/2,d/2],o=[];b=Math.min(b??Math.min(w,h,d)*.12,Math.min(...H)*.9);
 const V=(a,S)=>S.map((q,i)=>q*(i===a?H[i]:H[i]-b)),E=(a,S)=>[0,1,2].map(i=>i===a?S[i]:0);
 for(let a=0;a<3;a++){const j=(a+1)%3,k=(a+2)%3;for(const s of[-1,1]){const S=(x,y)=>{const q=[0,0,0];q[a]=s;q[j]=x;q[k]=y;return q};quad(o,V(a,S(-1,-1)),V(a,S(1,-1)),V(a,S(1,1)),V(a,S(-1,1)),E(a,S(1,1)));
  for(const t of[-1,1]){const A=S(t,-1),B=S(t,1);quad(o,V(a,A),V(a,B),V(j,B),V(j,A),E(a,A),E(a,A),E(j,A),E(j,A))}}}
 for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1]){const S=[x,y,z];for(let a=0;a<3;a++)o.push(...V(a,S),...E(a,S),0,0)}return o}
function lathe(P,{seg=24,a0=0,a1=PI*2,smooth=0}={}){const o=[],sn=P.slice(1).map((q,i)=>{const d=[q[1]-P[i][1],P[i][0]-q[0]],l=Math.hypot(...d)||1;return[d[0]/l,d[1]/l]});
 const pn=P.map((_,i)=>{const a=sn[Math.max(0,i-1)],b=sn[Math.min(sn.length-1,i)],d=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...d)||1;return[d[0]/l,d[1]/l]});
 for(let k=0;k<seg;k++){const A=a0+(a1-a0)*k/seg,B=a0+(a1-a0)*(k+1)/seg,f=(q,t)=>[q[0]*Math.sin(t),q[1],q[0]*Math.cos(t)];
  for(let i=0;i<sn.length;i++){const n1=smooth?pn[i]:sn[i],n2=smooth?pn[i+1]:sn[i];quad(o,f(P[i],A),f(P[i],B),f(P[i+1],B),f(P[i+1],A),f(n1,A),f(n1,B),f(n2,B),f(n2,A))}}return o}
const cyl=(r1,r2,h,seg=24)=>lathe([[0,0],[r1,0],[r2,h],[0,h]],{seg});
const sph=(seg=16,n=8)=>lathe(Array.from({length:n+1},(_,i)=>[Math.sin(PI*i/n),-Math.cos(PI*i/n)]),{seg,smooth:1});
function shell(O,I,a0,a1,seg=30){const L=O.length-1,o=[...lathe(O,{seg,a0,a1}),...lathe(I,{seg,a0,a1}),...lathe([O[0],I[0]],{seg,a0,a1}),...lathe([O[L],I[L]],{seg,a0,a1})];
 for(const t of[a0,a1]){const f=q=>[q[0]*Math.sin(t),q[1],q[0]*Math.cos(t)],n=[Math.cos(t),0,-Math.sin(t)];for(let i=0;i<L;i++)quad(o,f(O[i]),f(O[i+1]),f(I[i+1]),f(I[i]),n)}return o}
const torus=(R,r,seg=40)=>lathe(Array.from({length:13},(_,i)=>[R+r*Math.cos(i*PI/6),r*Math.sin(i*PI/6)]),{seg,smooth:1});
const plane=(w,h)=>{const o=[];for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push(x*w/2,y*h/2,0,0,0,1,(x+1)/2,(1-y)/2);return o};
/* 凸多邊形擠出（xy 平面，厚度 d 沿 z）*/
function ext(P,d){const o=[],c=P.reduce((a,q)=>[a[0]+q[0]/P.length,a[1]+q[1]/P.length],[0,0]);P.forEach((q,i)=>{const r=P[(i+1)%P.length],n=nm([r[1]-q[1],q[0]-r[0],0]);quad(o,[...q,-d/2],[...r,-d/2],[...r,d/2],[...q,d/2],n);for(const s of[-1,1])for(const v of[c,q,r])o.push(...v,s*d/2,0,0,s,0,0)});return o}
/* ---- 網格與節點 ---- */
function mesh(g,c='#ffffff',r=.5,m=0){const n=g.length/8,d=new Float32Array(n*13),k=hex(c);for(let i=0;i<n;i++){for(let j=0;j<8;j++)d[i*13+j]=g[i*8+j];d.set([...k,r,m],i*13+8)}return{d,n}}
const node=(g,o={})=>({g,p:[0,0,0],r:[0,0,0],s:1,v:true,a:1,e:null,t:null,k:[],...o});
const grp=(k,o={})=>node(null,{...o,k});
const S3=s=>typeof s==='number'?[s,s,s]:s;
function bake(root,o={}){const L=[];let tot=0;(function f(q,M){const W=mul(M,tm(q.p,q.r,S3(q.s)));if(q.g){L.push([q.g,W]);tot+=q.g.n}q.k.forEach(c=>f(c,W))})(root,ID);const d=new Float32Array(tot*13);let at=0;
 for(const[g,W]of L){const a=[W[0],W[1],W[2]],b=[W[4],W[5],W[6]],c=[W[8],W[9],W[10]],x=cr(b,c),y=cr(c,a),z=cr(a,b);d.set(g.d,at*13);
  for(let i=0;i<g.n;i++){const j=(at+i)*13,[px,py,pz,nx,ny,nz]=d.subarray(j,j+6);const n=nm([0,1,2].map(q=>x[q]*nx+y[q]*ny+z[q]*nz));for(let q=0;q<3;q++){d[j+q]=W[q]*px+W[4+q]*py+W[8+q]*pz+W[12+q];d[j+3+q]=n[q]}}at+=g.n}return node({d,n:tot},o)}
/* ---- 著色 ---- */
const VS=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 u;layout(location=3)in vec3 c;layout(location=4)in vec2 q;
uniform mat4 M,VP,LM;out vec3 P,N,C;out vec2 U,Q;out vec4 S;void main(){vec4 w=M*vec4(p,1.);P=w.xyz;N=transpose(inverse(mat3(M)))*n;U=u;C=c;Q=q;S=LM*w;gl_Position=VP*w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 P,N,C;in vec2 U,Q;in vec4 S;out vec4 o;
uniform vec3 eye,L,tint,emi,bg;uniform float al,ut,fog;uniform sampler2D tex;uniform sampler2DShadow sm;
vec3 env(vec3 d,float r){vec3 c=mix(vec3(.13,.14,.155),vec3(.62,.67,.72),smoothstep(-.35-r*.5,.7+r*.3,d.y));
 float k=mix(70.,3.5,sqrt(r)),g=mix(3.2,.55,r);c+=vec3(1.,.98,.94)*g*pow(max(dot(d,normalize(vec3(-.55,.65,.55))),0.),k);c+=vec3(.75,.86,1.)*g*.7*pow(max(dot(d,normalize(vec3(.85,.35,.35))),0.),k);
 c+=vec3(.9,.95,1.)*g*.5*pow(max(dot(d,normalize(vec3(.1,.5,-.9))),0.),k);return c;}
void main(){vec3 V=normalize(eye-P),n=normalize(N);if(dot(n,V)<0.)n=-n;
 vec3 b=C*tint;if(ut>.5){vec3 t=pow(texture(tex,U).rgb,vec3(2.2));o=vec4(pow(t*1.05,vec3(1./2.2)),al);return;}
 float r=Q.x,m=Q.y,sh=0.;vec3 s=S.xyz/S.w*.5+.5;float bias=.0012+.003*(1.-max(dot(n,L),0.));
 if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){vec2 px=1./vec2(textureSize(sm,0));for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sh+=texture(sm,vec3(s.xy+vec2(i,j)*px*1.4,s.z-bias));sh/=9.;}else sh=1.;
 float d=max(dot(n,L),0.)*sh,nv=max(dot(n,V),.02);vec3 f0=mix(vec3(.04),b,m),F=f0+(max(vec3(1.-r),f0)-f0)*pow(1.-nv,5.);
 vec3 h=normalize(L+V);float a=max(r*r,.02),nh=max(dot(n,h),0.),D=a*a/(3.1416*pow(nh*nh*(a*a-1.)+1.,2.));
 vec3 c=b*(1.-m)*(vec3(1.,.97,.92)*d*1.6+mix(vec3(.17,.18,.2),vec3(.42,.46,.5),n.y*.5+.5)*(.75+.25*sh));
 c+=env(reflect(-V,n),r)*F*(.55+.45*sh)+F*min(D,12.)*d*.5+emi;
 c=mix(c,bg,1.-exp(-pow(length(eye-P)*fog,3.)));
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),al);}`;
function make(cv,{bg='#20272d',light=[-.45,1,.55],center=[0,0,0],radius=8,fog=0,sms=2048}={}){
 const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
 const A=prog(VS,FS),B=prog(`#version 300 es
layout(location=0)in vec3 p;uniform mat4 M,VP;void main(){gl_Position=VP*M*vec4(p,1.);}`,`#version 300 es
precision mediump float;void main(){}`);
 const st=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,st);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,sms,sms);for(const[k,v]of[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,st,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const vao=new Map(),tx=new Map(),L=nm(light),bgl=hex(bg);let PV=ID,W=1,H=1,ql=1,lt=0,av=16,nf=0;
 const up=g=>{let v=vao.get(g);if(!v){v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,g.d,gl.STATIC_DRAW);[[3,0],[3,3],[2,6],[3,8],[2,11]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,52,o*4)});vao.set(g,v)}return v};
 const tex=t=>{let q=tx.get(t);if(!q){q={h:gl.createTexture(),n:-1};tx.set(t,q)}gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,q.h);if(q.n!==t.n){q.n=t.n;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,t.cv);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}};
 function render(root,{eye,tgt,fov=.6}){if(!cv.clientWidth)return;const rc=cv.getBoundingClientRect();if(rc.bottom<0||rc.top>innerHeight)return;const nw=performance.now(),gp=nw-lt;lt=nw;if(gp<250){av+=(gp-av)*.05;if(++nf>60&&av>45&&ql>.5){ql-=.2;nf=0;av=30}}const dpr=Math.min(devicePixelRatio||1,2)*ql,w=Math.max(1,Math.round(cv.clientWidth*dpr)),h=Math.max(1,Math.round(cv.clientHeight*dpr));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}W=cv.clientWidth;H=cv.clientHeight;
  const op=[],tr=[];(function f(q,M,s){if(!q.v||q.a<=.003)return;const m=mul(M,tm(q.p,q.r,S3(q.s)));if(q.g){const z=m[12]-eye[0],y=m[13]-eye[1],x=m[14]-eye[2];(q.a<1||q.add?tr:op).push([q,m,x*x+y*y+z*z])}for(const c of q.k)f(c,m)})(root,ID);tr.sort((a,b)=>b[2]-a[2]);
  const LV=mul(ortho(radius,.1,radius*4),look(center.map((c,i)=>c+L[i]*radius*2),center));
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.useProgram(B.p);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,sms,sms);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(B.u.VP,false,LV);
  for(const[q,m]of op)if(!q.ns&&!q.tex){gl.uniformMatrix4fv(B.u.M,false,m);gl.bindVertexArray(up(q.g));gl.drawArrays(gl.TRIANGLES,0,q.g.n)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);const c=parseInt(bg.slice(1),16);gl.clearColor((c>>16)/255,(c>>8&255)/255,(c&255)/255,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  PV=mul(persp(fov,w/h,.1,120),look(eye,tgt));gl.useProgram(A.p);const u=A.u;gl.uniformMatrix4fv(u.VP,false,PV);gl.uniformMatrix4fv(u.LM,false,LV);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.L,L);gl.uniform3fv(u.bg,bgl);gl.uniform1f(u.fog,fog);gl.uniform1i(u.sm,0);gl.uniform1i(u.tex,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,st);
  const go=([q,m])=>{gl.uniformMatrix4fv(u.M,false,m);gl.uniform3fv(u.tint,q.t||[1,1,1]);gl.uniform3fv(u.emi,q.e||[0,0,0]);gl.uniform1f(u.al,q.a);gl.uniform1f(u.ut,q.tex?1:0);const v=up(q.g);if(q.tex)tex(q.tex);gl.bindVertexArray(v);gl.drawArrays(gl.TRIANGLES,0,q.g.n)};
  if(!tex.d){tex.d={cv:Object.assign(document.createElement('canvas'),{width:2,height:2}),n:0}}tex(tex.d);
  op.forEach(go);gl.enable(gl.BLEND);gl.depthMask(false);for(const q of tr){gl.blendFunc(gl.SRC_ALPHA,q[0].add?gl.ONE:gl.ONE_MINUS_SRC_ALPHA);go(q)}gl.depthMask(true)}
 const proj=v=>{const o=[0,1,2,3].map(r=>PV[r]*v[0]+PV[4+r]*v[1]+PV[8+r]*v[2]+PV[12+r]);return o[3]>0?[(o[0]/o[3]*.5+.5)*W,(.5-o[1]/o[3]*.5)*H]:null};
 return{gl,render,proj,radius(v){radius=v},light(v){nm(v).forEach((x,i)=>L[i]=x)}}}
/* ---- 轉動視角與文字標籤 ---- */
function orbit(cv){const o={az:0,el:0,z:1,reset(){o.az=o.el=0;o.z=1},zoom(f){o.z=Math.min(1.9,Math.max(.45,o.z*f))}},P=new Map();let pd=0;cv.tabIndex=0;cv.style.touchAction='pan-y';cv.style.cursor='grab';
 cv.onpointerdown=e=>{P.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'};
 cv.onpointermove=e=>{const q=P.get(e.pointerId);if(!q)return;if(P.size===2){P.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)o.zoom(pd/d);pd=d;return}o.az-=(e.clientX-q[0])*.008;o.el=Math.max(-.9,Math.min(1,o.el+(e.clientY-q[1])*.006));P.set(e.pointerId,[e.clientX,e.clientY])};
 cv.onpointerup=cv.onpointercancel=e=>{P.delete(e.pointerId);pd=0;cv.style.cursor='grab'};cv.ondblclick=o.reset;
 cv.onkeydown=e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(k){e.preventDefault();o.az+=k[0];o.el=Math.max(-.9,Math.min(1,o.el+k[1]))}else if(e.key==='+'||e.key==='=')o.zoom(.88);else if(e.key==='-')o.zoom(1.14)};return o}
const eyeAt=(t,az,el,d)=>{el=Math.max(.04,Math.min(1.5,el));return[t[0]+d*Math.sin(az)*Math.cos(el),t[1]+d*Math.sin(el),t[2]+d*Math.cos(az)*Math.cos(el)]};
function labels(box,g,L){while(box.children.length<L.length)box.append(document.createElement('span'));[...box.children].forEach((e,i)=>{const l=L[i],p=l&&g.proj(l[1]);if(!p||p[0]<0||p[1]<0||p[0]>box.clientWidth||p[1]>box.clientHeight){e.style.display='none';return}e.style.display='';if(e.textContent!==l[0])e.textContent=l[0];const w=(e.offsetWidth||60)/2+4;e.style.transform=`translate(${Math.min(box.clientWidth-w,Math.max(w,p[0]))}px,${Math.max(16,p[1])}px) translate(-50%,-50%)`;e.className=l[2]||''})}
return{PI,hex,box,lathe,cyl,sph,shell,torus,plane,ext,mesh,node,grp,bake,make,orbit,eyeAt,labels}})();
