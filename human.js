/* Хүний 3D загвар. Биеийн суурь: MakeHuman (CC0). Царай нь бодит хүн биш. */
window.Human=(()=>{
const LT=matchMedia('(pointer:coarse)').matches,LN=n=>LT?Math.max(6,Math.round(n*.72)):n,T=THREE,BASE=()=>document.baseURI;let M,buf,sets=[],tex={},env=null;
const SKIN=['#dcb39a','#cfa186','#bd8c70','#8f5c3b','#66432b','#472d1e'],HAIR=['#1d1815','#261d18','#171311'];
const lin=c=>new T.Color(c).convertSRGBToLinear();
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const arr=(C,[o,n])=>new C(buf,o,n);
const sc=(a,k)=>{const f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=a[i]*k;return f};
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
/* утасны хөнгөн хувилбар: ойролцоо оройнуудыг нийлүүлж гурвалжныг цөөлнө. Нүүр, гарын хуруу бүтнээрээ */
const LC=[['skin',.021],['jersey',.024],['trim',0],['shorts',.0],['trim2',0],['sock',.02],['shoe',.015],['sole',.015],['lace',.0]];
function lite(g){const P=g.attributes.position.array,N=g.attributes.normal.array,X=g.index.array,o=[];LC.forEach(([k,c],gi)=>{const G=g.groups[gi],e=new Map(),fx=new Set(),n0=2**20,s0=o.length;
  for(let i=G.start;i<G.start+G.count;i+=3)for(let a=0;a<3;a++){const p=X[i+a],q=X[i+(a+1)%3],h=p<q?p*n0+q:q*n0+p;e.set(h,(e.get(h)||0)+1)}for(const[h,n]of e)if(n===1){fx.add(Math.floor(h/n0));fx.add(h%n0)}
  const m=new Map(),v=new Map(),id=i=>{let q=v.get(i);if(q!==undefined)return q;const x=P[i*3],y=P[i*3+1],z=P[i*3+2];q=i;if(c&&!fx.has(i)&&!(k==='skin'&&(y>1.50||Math.abs(x)>.48))&&!(k==='jersey'&&y<1.08)){const t=k==='skin'?0:.5*c,key=Math.round((x+t)/c)+'_'+Math.round(y/c)+'_'+Math.round((z+t)/c)+'_'+Math.round(N[i*3])+Math.round(N[i*3+2]);if(m.has(key))q=m.get(key);else m.set(key,i)}v.set(i,q);return q};
  for(let i=G.start;i<G.start+G.count;i+=3){const a=id(X[i]),b=id(X[i+1]),d=id(X[i+2]);if(a!==b&&b!==d&&a!==d)o.push(a,b,d)}G.start=s0;G.count=o.length-s0});g.setIndex(new T.BufferAttribute(new Uint32Array(o),1))}
let CR,CB;const carr=(C,r)=>new C(CB,r[0],r[1]);
async function load(prog){
 const cp=fetch('crowd.json?v=1').then(r=>{if(!r.ok)throw Error('crowd.json');return r.json()});cp.catch(()=>{});
 const j=await fetch('body.json?v=5');if(!j.ok)throw Error('body.json?v=5');M=await j.json();
 const r=await fetch('mesh.json?v=5');if(!r.ok)throw Error('mesh.json?v=5');
 const rd=r.body?.getReader?.(),last=M.crowd.stand.n0,total=(last[0]+last[1])*4/3;let txt='';
 if(rd){const dc=new TextDecoder();let n=0;for(;;){const{done,value}=await rd.read();if(done)break;n+=value.length;txt+=dc.decode(value,{stream:true});prog?.(Math.min(1,n/total))}}else txt=await r.text();
 CR=await cp;{const b=atob(CR.b),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);CB=u.buffer;CR.b=0}
 const bs=atob(JSON.parse(txt).b),u=new Uint8Array(bs.length);for(let i=0;i<bs.length;i++)u[i]=bs.charCodeAt(i);buf=u.buffer;
 const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='skin.jpg?v=5'});
 const ld=(u,srgb)=>new Promise(ok=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.flipY=false;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;t.needsUpdate=true;ok(t)};i.onerror=()=>ok(null);i.src=u});
 [tex.brow,tex.eyeI,tex.fj,tex.fs,tex.sn]=await Promise.all([ld('brow.png?v=5'),ld('eye.jpg',1),ld('fold_j.jpg?v=6'),ld('fold_s.jpg?v=5'),ld('skin_n.jpg?v=6')]);
 if(LT&&tex.sn){const k=new T.CanvasTexture(cv(1024,1024,(g,W,H)=>g.drawImage(tex.sn.image,0,0,W,H)));k.flipY=false;tex.sn=k}
 tex.skin=new T.Texture(im);tex.skin.flipY=false;tex.skin.encoding=T.sRGBEncoding;tex.skin.anisotropy=4;tex.skin.needsUpdate=true;
 tex.beard=new T.TextureLoader().load(M.beard);tex.beard.flipY=false;
 // даавууны үрчлээ
 const S=256,h=new Float32Array(S*S);const R=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();
 for(let k=0;k<26;k++){const a=(R()-.5)*1.3,f=1+(R()*3|0),g=(R()*4|0)-2,ph=R()*7,am=.5/(f+Math.abs(g));for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=x/S,v=y/S;h[y*S+x]+=am*(1-Math.abs(Math.sin(Math.PI*(f*u+g*v)+ph+1.4*Math.sin(2*Math.PI*(v+a)))))}}
 const nm=cv(S,S,(g)=>{const d=g.createImageData(S,S);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const w=(x%2)*(y%2)*.05,q=(a,b)=>h[((b+S)%S)*S+(a+S)%S];const dx=(q(x-1,y)-q(x+1,y))*3+w,dy=(q(x,y-1)-q(x,y+1))*3+w,l=1/Math.hypot(dx,dy,1),i=(y*S+x)*4;d.data[i]=128+127*dx*l;d.data[i+1]=128+127*dy*l;d.data[i+2]=128+127*l;d.data[i+3]=255}g.putImageData(d,0,0)});
 tex.cloth=new T.CanvasTexture(nm);tex.cloth.wrapS=tex.cloth.wrapT=T.RepeatWrapping;tex.cloth.repeat.set(3,1.5);
 tex.eye=new T.CanvasTexture(cv(1024,512,(g,W,H)=>{g.fillStyle='#d9d0c8';g.fillRect(0,0,W,H);if(tex.eyeI){const k=285;g.save();g.beginPath();g.arc(256,256,k*.5,0,7);g.clip();g.drawImage(tex.eyeI.image,256-k*.5*1.0,256-k*.5*1.0,k,k);g.restore()}else{g.fillStyle='#2a160c';g.beginPath();g.arc(256,256,70,0,7);g.fill();g.fillStyle='#050303';g.beginPath();g.arc(256,256,30,0,7);g.fill()}const q=g.createLinearGradient(0,190,0,330);q.addColorStop(0,'#1a0f0a90');q.addColorStop(.35,'#1a0f0a18');q.addColorStop(1,'#1a0f0a00');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#ffffffe0';g.beginPath();g.arc(272,238,7,0,7);g.fill()}));tex.eye.encoding=T.sRGBEncoding;
 const MO=M.morph,addM=(p,ref,w)=>{const D=arr(Int8Array,ref),n=p.length;for(let k=0;k<MO.k;k++){const c=w[k]*MO.sc[k],o=k*n;if(c)for(let i=0;i<n;i++)p[i]+=D[o+i]*c}};tex.addSkin=(g,w)=>{const P=g.attributes.position.array,N=g.attributes.normal.array,ix=arr(Uint16Array,MO.ix),D=arr(Int8Array,MO.d),E=arr(Int8Array,MO.n),m=ix.length;for(let k=0;k<MO.k;k++){const c=w[k]*MO.sc[k],e=w[k]/127;if(!w[k])continue;for(let i=0;i<m;i++)for(let a=0;a<3;a++){const q=(k*m+i)*3+a;P[ix[i]*3+a]+=D[q]*c;N[ix[i]*3+a]+=E[q]*e}}for(let i=0;i<m;i++){const j=ix[i]*3,l=Math.hypot(N[j],N[j+1],N[j+2])||1;N[j]/=l;N[j+1]/=l;N[j+2]/=l}};
 const GR=['skin','jersey','trim','shorts','trim2','sock','shoe','sole','lace'];
 sets=M.var.map(v=>{const P=[],N=[],U=[],I=[],X=[],W=[];let base=0,at=0;const g=new T.BufferGeometry();
  const vr={};GR.forEach((k,gi)=>{vr[k]=[base,0];const d=v.g[k],p=sc(arr(Int16Array,d.p),1/12000),n=sc(arr(Int8Array,d.n),1/127),u=sc(arr(Uint16Array,d.uv),1/65535),f=arr(Uint16Array,d.f);P.push(p);N.push(n);U.push(u);X.push(arr(Uint8Array,d.si));W.push(sc(arr(Uint8Array,d.sw),1/255));const ix=new Uint32Array(f.length);for(let i=0;i<f.length;i++)ix[i]=f[i]+base;I.push(ix);g.addGroup(at,f.length,gi);at+=f.length;base+=p.length/3;vr[k][1]=base});g.userData.vr=vr;
  const cat=(A,C)=>{const o=new C(A.reduce((s,a)=>s+a.length,0));let q=0;for(const a of A){o.set(a,q);q+=a.length}return o};
  g.setAttribute('position',new T.BufferAttribute(cat(P,Float32Array),3));g.setAttribute('normal',new T.BufferAttribute(cat(N,Float32Array),3));g.setAttribute('uv',new T.BufferAttribute(cat(U,Float32Array),2));g.setAttribute('skinIndex',new T.BufferAttribute(cat(X,Uint8Array),4));g.setAttribute('skinWeight',new T.BufferAttribute(cat(W,Float32Array),4));g.setIndex(new T.BufferAttribute(cat(I,Uint32Array),1));
  if(LT||window.__lite)lite(g);
  g.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.9);
  const J=v.joints.map(a=>new T.Vector3(...a)),bi=n=>M.bones.indexOf(n),fix=M.bones.map(()=>new T.Quaternion()),dn=new T.Vector3(0,-1,0);
  for(const s of['L','R'])for(const[a,b]of[['ua','fa'],['fa','hd'],['hd',0],['ul','ll'],['ll','ft']]){const d=b?J[bi(b+s)].clone().sub(J[bi(a+s)]):new T.Vector3(...v.knk[s==='L'?0:1]).sub(J[bi('hd'+s)]);fix[bi(a+s)].setFromUnitVectors(d.normalize(),dn)}
  const HJ=J[bi('head')];
  /* үс: st(v) -> [уртын үржвэр, самналтын чиг xyz], v={x,y,z толгойн дундаас, n нормал, tp оройн хэсэг 0..1, e зах 0..1} */
  const fur=(d,L0,len,fm,w,st,bun)=>{const L=LN(L0);let p=sc(arr(Int16Array,d.p),1/12000);if(fm)addM(p,fm,w);let n=sc(arr(Int8Array,d.n),1/127),u=sc(arr(Uint16Array,d.uv),1/65535),f=arr(Uint16Array,d.f),c=p.length/3;let y1=-9,z0=9;for(let i=0;i<c;i++){y1=Math.max(y1,p[i*3+1]);z0=Math.min(z0,p[i*3+2])}
   const bn0=c;if(bun){const A=14,B_=9,r=.038,cy=y1-.040,cz=z0+.004,P=[...p],N=[...n],U=[...u],F=[...f];for(let j=0;j<=B_;j++)for(let i=0;i<=A;i++){const a=i/A*2*Math.PI,b=j/B_*Math.PI,x=Math.sin(b)*Math.cos(a),z=Math.sin(b)*Math.sin(a),y=Math.cos(b);P.push(x*r*1.12,cy+y*r,cz+z*r*.95);N.push(x,y,z);U.push(1,0)}for(let j=0;j<B_;j++)for(let i=0;i<A;i++){const a=c+j*(A+1)+i,b=a+A+1;F.push(a,a+1,b,b,a+1,b+1)}p=new Float32Array(P);n=new Float32Array(N);u=new Float32Array(U);f=F;c=p.length/3}
   const q=new T.BufferGeometry(),PP=new Float32Array(c*3*L),NN=new Float32Array(c*3*L),F3=new Float32Array(c*3*L),ly=new Float32Array(c*L),ii=new Uint32Array(f.length*L),S_=[];
   for(let i=0;i<c;i++){const e=Math.min(1,u[i*2]*2.2),tp=Math.max(0,Math.min(1,(n[i*3+1]+.05)/.5)),b=i>=bn0;S_.push(b?[.55,0,0,0,1]:st?[...st({x:p[i*3],y:p[i*3+1]-y1,z:p[i*3+2],nx:n[i*3],ny:n[i*3+1],nz:n[i*3+2],tp,e}),0]:[1,0,0,0,0])}
   for(let l=0;l<L;l++){const t=l/(L-1);for(let i=0;i<c;i++){const s=S_[i],e=Math.min(1,u[i*2]*2.2),o=.0012+len*t*(st?s[0]*(.35+.65*e):(.25+.75*e)*(1+.35*Math.max(0,n[i*3+1]))),dn=s[1]*n[i*3]+s[2]*n[i*3+1]+s[3]*n[i*3+2];for(let k=0;k<3;k++){const cb=s[k+1]-n[i*3+k]*dn*.85;PP[(l*c+i)*3+k]=p[i*3+k]-HJ.getComponent(k)+n[i*3+k]*o+cb*t*Math.sqrt(t)*e;NN[(l*c+i)*3+k]=n[i*3+k]+s[k+1]*14*t;F3[(l*c+i)*3+k]=p[i*3+k]}ly[l*c+i]=t+(len<.004?.12+(1-Math.min(1,u[i*2]*2.2))*.75:(1-Math.min(1,u[i*2]*5))*.6+(s[0]<.3&&!s[4]?.20*(1-s[0]/.3):0))}for(let i=0;i<f.length;i++)ii[l*f.length+i]=f[i]+l*c}
   q.setAttribute('position',new T.BufferAttribute(PP,3));q.setAttribute('normal',new T.BufferAttribute(NN,3));q.setAttribute('seed',new T.BufferAttribute(F3,3));q.setAttribute('lay',new T.BufferAttribute(ly,1));q.setIndex(new T.BufferAttribute(ii,1));return q};
  const h1=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
  const HST=[ /* 0 богино, 1 хусуулсан, 2 хажуу тийш самнасан, 3 боодолтой, 4 өндөр оройтой фэйд */
   [14,.0150,v=>{const k=v.tp*v.tp*(3-2*v.tp),g=ss(.02,.13,v.z);return[.26+.62*k+.42*k*g,.003*h1(Math.round(v.x*40),2)*k,.007*k*g,.007*k*(1-.6*g)]}],
   [6,.0024,null],
   [22,.023,v=>{const pt=v.x+.036,k=v.tp*v.tp*(3-2*v.tp),g=Math.min(1,Math.abs(pt)/.012),r=pt>0?1:0;return[(.10+k*(r?1:.35))*(.12+.88*g),k*(r?.026:-.006),-.004*r*k,.010*k*r]}],
   [18,.0105,v=>{const k=Math.max(0,Math.min(1,(v.y+.115)/.05));return[.10+.75*k,0,.003*k,-.020*k]},1],
   [22,.030,v=>{const k=ss(.30,.95,v.tp),l=.80+.30*h1(Math.round(v.x*70),Math.round(v.z*70));return[.045+k*l*(1-.35*ss(.05,.11,Math.hypot(v.x*1.25,v.z-.01))),-v.x*.05*k,.002*k,0]}]];
  return{g,J,bn:M.bones,fix,HJ,fax:v.fax,pn:v.pn,eyes:v.eyes,hair:(w,k)=>{const h=HST[k]||HST[0];return fur(v.g.hair,h[0],h[1],v.fm.hair,w,h[2],h[3])},beard:w=>fur(v.g.beard,6,.0016,v.fm.beard,w)}});
 tex.par=M.par}
const furMat=(c,f)=>{const m=new T.MeshStandardMaterial({color:lin(c),roughness:.92,envMapIntensity:.22,side:T.DoubleSide});m.alphaToCoverage=true;m.onBeforeCompile=s=>{s.vertexShader='attribute vec3 seed;attribute float lay;varying vec3 vS;varying float vL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=seed;vL=lay;');
 s.fragmentShader=`varying vec3 vS;varying float vL;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\n`+s.fragmentShader.replace('#include <color_fragment>',`vec3 q=vS*${f}.;vec3 c0=floor(q);float hh=h3(c0);vec3 fr=fract(q)-.5;vec3 cq=vS*130.;vec3 cf=fract(cq),ci=floor(cq);cf=cf*cf*(3.-2.*cf);float cl=mix(mix(mix(h3(ci),h3(ci+vec3(1,0,0)),cf.x),mix(h3(ci+vec3(0,1,0)),h3(ci+vec3(1,1,0)),cf.x),cf.y),mix(mix(h3(ci+vec3(0,0,1)),h3(ci+vec3(1,0,1)),cf.x),mix(h3(ci+vec3(0,1,1)),h3(ci+vec3(1,1,1)),cf.x),cf.y),cf.z);float n=hh*1.15*mix(1.,.55+.75*cl,.8)-dot(fr,fr)*.5;float fa=clamp((n-vL)/max(fwidth(n-vL),.0001)*.6+.5,0.,1.);fa=min(fa,smoothstep(-.02,.10,n-vL));if(fa<.04)discard;diffuseColor.a*=fa;diffuseColor.rgb*=(.45+.9*clamp(vL,0.,1.))*(.7+.9*h3(c0+3.));`)};m.customProgramCacheKey=()=>'fur'+f;return m};
const skinM=(m,bd,bs=0,bw=1,wt={value:0})=>{m.color.multiplyScalar(1.30);const uB={value:new T.Vector4(...(M.brow||[0,0,1,1]))},uS={value:new T.Vector2(bs,bw)};m.onBeforeCompile=s=>{s.uniforms.tBr={value:tex.brow};s.uniforms.uB=uB;s.uniforms.uS=uS;s.uniforms.uWt=wt;if(bd)s.uniforms.tBd={value:tex.beard};s.vertexShader='varying vec3 vB;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;');
 s.fragmentShader='uniform sampler2D tBr;uniform vec4 uB;uniform vec2 uS;uniform float uWt;float sw,bdd;\n'+(LT?'#define LITE\n':'')+(bd?'#define BRD\nuniform sampler2D tBd;\n':'')+`varying vec3 vB;float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float pore(vec3 p){float a=ns(p*620.),b=ns(p*1150.+7.),c=ns(p*150.);return -.55*smoothstep(.62,.95,a)-.35*smoothstep(.6,.95,b)+.35*c;}
`+s.fragmentShader.replace('#include <lights_pars_begin>','#include <lights_pars_begin>').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 
#ifndef LITE
{float fw=length(fwidth(vB));float k=1.-smoothstep(.0006,.0022,fw);if(k>0.){float e=.0005;vec3 g=vec3(pore(vB+vec3(e,0,0)),pore(vB+vec3(0,e,0)),pore(vB+vec3(0,0,e)))-pore(vB);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 bx=dFdx(vB),by=dFdy(vB);float hx=dot(g,bx)/e,hy=dot(g,by)/e;vec3 qa=cross(sy,normal),qb=cross(normal,sx);float dt=dot(sx,qa);normal=normalize(abs(dt)*normal-sign(dt)*(hx*qa+hy*qb)*.00020*k);
 if(uWt>.15&&fw<.0012){vec3 c=vB*230.,ic=floor(c),o=vec3(hs(ic+3.),hs(ic+7.),hs(ic+13.))*.5+.25,d=fract(c)-o;float rd=.10+.13*hs(ic+21.),l=length(d),on=step(hs(ic+31.),sw*.34)*step(.5,sw+.2);bdd=on*smoothstep(rd,rd*.7,l)*(1.-smoothstep(.0006,.0012,fw));vec3 od=normalize(d+1e-4);vec3 vg=vec3(dot(od,bx),dot(od,by),0.);vec3 ta=normalize(sx),tb=normalize(cross(normal,sx));normal=normalize(normal+(ta*vg.x/max(length(sx),1e-6)+tb*vg.y/max(length(sy),1e-6))*bdd*.55*l/rd);}}}
#endif
`)
 .replace('#include <map_fragment>',`#include <map_fragment>
{vec2 bq=(vUv-uB.xy)/uB.zw;if(bq.x>0.&&bq.x<1.&&bq.y>0.&&bq.y<1.){float br=texture2D(tBr,vec2((bq.x+uS.x)*.25,bq.y),-1.).r;diffuseColor.rgb*=mix(vec3(1.),vec3(.085,.065,.055),clamp((br*1.25+texture2D(tBr,vec2((bq.x+uS.x)*.25,bq.y),2.5).r*.45)*uS.y,0.,.86));}}
#ifdef BRD
diffuseColor.rgb*=mix(vec3(1.),vec3(.10,.085,.08),texture2D(tBd,vUv).r*.9);
#endif
`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 
#ifndef LITE
roughnessFactor*=.86+.3*ns(vB*70.);
#endif
roughnessFactor-=.10*smoothstep(.05,.0,abs(vB.x))*step(1.62,vB.y);
{float y=vB.y;sw=max(.45,max(smoothstep(1.74,1.80,y),smoothstep(1.58,1.52,y)*smoothstep(1.30,1.42,y)));
#ifndef LITE
sw*=.55+.75*ns(vB*31.);
#endif
sw=clamp(sw*uWt,0.,1.);roughnessFactor=mix(roughnessFactor,.20,sw*.85);diffuseColor.rgb*=1.-.07*sw;}roughnessFactor=clamp(roughnessFactor,.32,1.);{float dl=dot(diffuseColor.rgb,vec3(.33));roughnessFactor=mix(1.,roughnessFactor,smoothstep(.008,.07,dl));}`)
 .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifndef LITE\nmaterial.specularRoughness=mix(material.specularRoughness,.13,bdd*.8);\n#endif')

 .replace('#include <lights_physical_pars_fragment>',T.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;','float nl0=dot(geometry.normal,directLight.direction);vec3 wr=vec3(.40,.15,.08);vec3 irrD=clamp((nl0+wr)/((1.+wr)*(1.+wr)),0.,1.)*directLight.color;vec3 irradiance = dotNL * directLight.color;').replace('irradiance *= PI; // punctual light','irradiance *= PI;irrD*=PI;').replace('irradiance *= PI;','irradiance *= PI;irrD*=PI;').replace('irrD*=PI;irrD*=PI;','irrD*=PI;').replace('reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert','reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irrD * BRDF_Diffuse_Lambert'))};m.customProgramCacheKey=()=>'skin6'+(bd?'b':'');return m};
const sockM=m=>{m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vN0,vB;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvN0=normal;vB=position;');s.fragmentShader='varying vec3 vN0,vB;\n'+s.fragmentShader.replace('#include <color_fragment>',`float an=atan(vN0.x,vN0.z)*9.;float rb=.5+.5*cos(an*2.);rb=mix(rb,.6,smoothstep(.5,1.6,fwidth(an)));diffuseColor.rgb*=.74+.30*rb;diffuseColor.rgb*=.90+.10*smoothstep(.0,.05,abs(fract(vB.y*22.)-.5));`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float k=1.-smoothstep(.25,1.0,fwidth(an));vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float hh=cos(an*2.)*.0006*k;vec3 qa=cross(sy,normal),qb=cross(normal,sx);float dt=dot(sx,qa);normal=normalize(abs(dt)*normal-sign(dt)*(dFdx(hh)*qa+dFdy(hh)*qb));}`)};m.customProgramCacheKey=()=>'sock2';return m};
const shoeM=m=>{m.onBeforeCompile=s=>{s.fragmentShader=(LT?'#define LITE\n':'')+NS3+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 {float b=texture2D(bumpMap,vUv).x,pt=smoothstep(.61,.655,b),ho=smoothstep(.40,.30,b);roughnessFactor=mix(.52,.23,pt);roughnessFactor=mix(roughnessFactor,.95,ho);
#ifndef LITE
 float n=ns(vec3(vUv*vec2(420.,120.),1.));roughnessFactor+=(n-.5)*mix(.22,.06,pt);diffuseColor.rgb*=1.-.05*(1.-pt)*n;
#endif
 }`)};m.customProgramCacheKey=()=>'shoe2';return m};
const soleM=m=>{m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vB;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;');s.fragmentShader='varying vec3 vB;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float z=vB.z*150.,fw=fwidth(z),k=1.-smoothstep(.25,.8,fw),gv=abs(fract(z)-.5)*2.,m=smoothstep(.026,.021,vB.y)*smoothstep(.004,.008,vB.y),ln=1.-smoothstep(.0,.0016,abs(vB.y-.027));vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float hh=(smoothstep(.15,.55,gv)*m*.0010-ln*.0008)*k;vec3 qa=cross(sy,normal),qb=cross(normal,sx);float dt=dot(sx,qa);normal=normalize(abs(dt)*normal-sign(dt)*(dFdx(hh)*qa+dFdy(hh)*qb));diffuseColor.rgb*=1.-.30*k*max(m*(1.-smoothstep(.1,.5,gv)),ln);}`)};m.customProgramCacheKey=()=>'sole1';return m};
const eyeG=new T.SphereGeometry(.0155,32,24);
/* Өмсгөлийн зураг: зүүн тал = урд, баруун тал = ар */
/* даавууны зөөлөн нугалаа, хажуугийн сүүдэр */
let FD={};function folds(c,n){const W=c.width,H=c.height,k=W+'';if(!FD[k])FD[k]=cv(W/2,H/2,(g,w,h)=>{let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;g.filter='blur('+w/110+'px)';for(const x0 of[0,w/2]){const q=g.createLinearGradient(x0,0,x0+w/2,0);q.addColorStop(0,'#00000070');q.addColorStop(.16,'#00000012');q.addColorStop(.5,'#ffffff16');q.addColorStop(.84,'#00000012');q.addColorStop(1,'#00000070');g.fillStyle=q;g.fillRect(x0,0,w/2,h);
  for(let i=0;i<n;i++){const a=x0+r()*w/2,y=h*(.25+r()*.8),l=h*(.12+r()*.34),dx=(r()-.5)*w*.09,lw=w*(.004+r()*.009);for(const[o,cl]of[[0,'#0000004d'],[lw*1.15,'#ffffff30']]){g.strokeStyle=cl;g.lineWidth=lw;g.beginPath();g.moveTo(a+o,y);g.quadraticCurveTo(a+dx*1.4+o,y-l*.5,a+dx+o,y-l);g.stroke()}}}});c.getContext('2d').drawImage(FD[k],0,0,W,H)}
const KQ=matchMedia('(pointer:coarse)').matches?1:2;
function kit(t,p){const c=cv(1024*KQ,512*KQ,g=>{g.scale(KQ,KQ);KIT.shirt(g,1024,512,t,p)});folds(c,10);const x=new T.CanvasTexture(c);x.flipY=false;x.encoding=T.sRGBEncoding;x.anisotropy=8;return x}
const shoeC={};function shoeT(a,t){const k=a+t.k+t.c;if(shoeC[k])return shoeC[k];const lm=q=>{const z=new T.Color(q);return z.r*.3+z.g*.6+z.b*.1},b=[KIT.of(t).shoe,t.k,t.c,KIT.of(t).tr].find(q=>q&&lm(q)<.62)||'#1c2a55';const mk=bump=>cv(2048,512,(g,W,H)=>{
  const X=f=>f*W,Y=v=>v*H,c=(x,y)=>bump?y:x;g.fillStyle=c(a,'#808080');g.fillRect(0,0,W,H);
  const poly=(P,col,h)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.closePath();g.fillStyle=c(col,h);g.fill();g.lineJoin='round';g.strokeStyle=c('#00000055','#505050');g.lineWidth=5;g.stroke();g.setLineDash([9,7]);g.strokeStyle=c('#ffffff66','#a8a8a8');g.lineWidth=2.5;g.save();g.clip();g.lineWidth=16;g.strokeStyle=c('#ffffff40','#b0b0b0');g.lineWidth=14;g.setLineDash([9,7]);g.stroke();g.restore();g.setLineDash([])};
  // хушууны нүх
  for(let y=.44,k=0;y<.76;y+=.044,k++)for(let q=-6;q<=6;q++){const x=.5+(q+(k%2?.5:0))*.0105;if(Math.abs(x-.5)>.066-(k>5?.012:0))continue;g.fillStyle=c('#3a3d46','#303030');g.beginPath();g.ellipse(X(x),Y(y),4.2,5,0,0,7);g.fill()}
  for(const m of[0,1]){const f=x=>m?1-x:x;
   poly([[f(.5),0],[f(.315),0],[f(.325),.16],[f(.37),.30],[f(.42),.36],[f(.5),.36]],b,'#a8a8a8');      // хушууны тойрог
   poly([[f(.235),0],[f(.292),0],[f(.352),.62],[f(.405),.80],[f(.42),1],[f(.27),1],[f(.262),.70]],b,'#acacac'); // үдээсний хэсэг
   poly([[f(0),0],[f(.125),0],[f(.115),.26],[f(.075),.46],[f(0),.50]],b,'#aeaeae');                 // өсгий
   poly([[f(0),.66],[f(.10),.70],[f(.20),.74],[f(.262),.80],[f(.262),1],[f(0),1]],b,'#b4b4b4');         // зах
   // өөрийн хээ: хажуугийн алхан судал
   const M=[[.138,.20],[.138,.56],[.178,.56],[.178,.32],[.160,.32],[.160,.44]],N=[[.186,.20],[.186,.56],[.226,.56],[.226,.32],[.206,.32],[.206,.44]];
   for(const L of[M,N]){g.beginPath();L.forEach((p,i)=>i?g.lineTo(X(f(p[0])),Y(p[1])):g.moveTo(X(f(p[0])),Y(p[1])));g.lineWidth=17;g.lineJoin='miter';g.lineCap='butt';g.strokeStyle=c(b,'#a2a2a2');g.stroke()}
   for(let i=0;i<6;i++){g.beginPath();g.arc(X(f(.292+i*.0175)),Y(.835),6.5,0,7);g.fillStyle=c('#e9e9ec','#2a2a2a');g.fill()}}
  g.fillStyle=c('#17171b','#606060');g.fillRect(0,H*.885,W,H*.115)});
 const x=new T.CanvasTexture(mk(0)),n=new T.CanvasTexture(mk(1));x.encoding=T.sRGBEncoding;for(const q of[x,n]){q.flipY=false;q.wrapS=T.RepeatWrapping;q.anisotropy=8}x.bump=n;return shoeC[k]=x}
function pants(t,p){const c=cv(512*KQ,256*KQ,g=>{g.scale(KQ,KQ);KIT.short(g,512,256,t,p);const q=g.createLinearGradient(0,52,0,92);q.addColorStop(0,'#00000085');q.addColorStop(.35,'#00000060');q.addColorStop(1,'#00000000');g.fillStyle=q;g.fillRect(0,0,512,92)});folds(c,10);const x=new T.CanvasTexture(c);x.flipY=false;x.encoding=T.sRGBEncoding;x.anisotropy=4;return x}
const mkW=rn=>Array.from({length:M.morph.k},(_,k)=>{const a=(rn()+rn()-1)*1.05;return k===15?Math.max(0,a)*.4+.25:k>=14&&k<=17?Math.max(0,a)*.38:k===20?a*.3:k===13?a*.35-.42:k===12?a*.3+.25:k===10?a*.35:k===11||k===21||k===22?a*.5:a*.72}),weights=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return mkW(()=>(h=Math.imul(h^h>>>15,2246822519)+0x9e3779b9>>>0,((h^h>>>13)>>>0)/4294967296)).map(v=>Math.round(v*100)/100)};
/* бие бүр өөр: байрлал, өндрөөс хамаарсан жин, мөр, гар, хөлийн бүдүүн */
const BLD={PG:-.75,G:-.6,SG:-.4,SF:.05,F:.25,PF:.75,C:1.15};
function buildOf(p){let h=2166136261;for(const c of 'b'+p.n)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const r=()=>(h=Math.imul(h^h>>>15,2246822519)+0x9e3779b9>>>0,((h^h>>>13)>>>0)/4294967296);const b=(BLD[String(p.pos||'').split(/[/, ]/)[0]]??0)+(r()-.5)*.95+((p.ht||195)-196)*.012;return{b:Math.max(-1.15,Math.min(1.12,b)),w:(r()-.5)*.9,l:(r()-.5)*.8,z:Math.max(0,r()-.45)*(b>.2?1.2:.4)}}
function shapeB(g,S,p){const o=buildOf(p),b=o.b,P=g.attributes.position.array,SI=g.attributes.skinIndex.array,SW=g.attributes.skinWeight.array,n=P.length/3,F=M.bones.map((k,i)=>{const c=k.replace(/[LR]$/,''),nx={ua:'fa',fa:'hd',ul:'ll',ll:'ft'}[c],s=k.slice(-1),J=S.J[i];if(nx){const q=S.J[M.bones.indexOf(nx+s)],d=q.clone().sub(J).normalize(),f={ua:.185,fa:.105,ul:.130,ll:.095}[c]*b+(c[0]==='u'||c==='fa'?o.l*.03:0);return{J,d,f}}
  if(/^(hip|sp1|sp2|cl)$/.test(c))return{J,t:1,x:(c==='sp2'||c==='cl'?.105:.078)*b+(c==='sp2'||c==='cl'?o.w*.045:0),z:.10*b+(c==='sp1'||c==='hip'?o.z*.12:0)};if(c==='neck')return{J,t:1,x:.08*b,z:.08*b};return null}),cz=S.J[1].z;
 for(let i=0;i<n;i++){let dx=0,dy=0,dz=0;const x=P[i*3],y=P[i*3+1],z=P[i*3+2];for(let k=0;k<4;k++){const w=SW[i*4+k];if(!w)continue;const f=F[SI[i*4+k]];if(!f)continue;if(f.t){dx+=w*f.x*x;dz+=w*f.z*(z-cz)}else{const ax=x-f.J.x,ay=y-f.J.y,az=z-f.J.z,d=ax*f.d.x+ay*f.d.y+az*f.d.z;dx+=w*f.f*(ax-f.d.x*d);dy+=w*f.f*(ay-f.d.y*d);dz+=w*f.f*(az-f.d.z*d)}}P[i*3]+=dx;P[i*3+1]+=dy;P[i*3+2]+=dz}}
/* сул өмсгөл: майка бүсэлхийгээр уужим, шорт доошоо өргөсөж, нугалаа гүн */

function loose(g,S,vr,seed){const P=g.attributes.position.array,r0=seed%97;for(const k of['jersey','shorts','trim2'])for(let i=vr[k][0];i<vr[k][1];i++){const y=P[i*3+1],x=P[i*3],z=P[i*3+2];if(k!=='jersey'){const c=(x>0?1:-1)*.13,a=Math.atan2(x-c,z),f=Math.sin(a*4+r0)*ss(.92,.66,y)*.0035;P[i*3]+=Math.sin(a)*f;P[i*3+2]+=Math.cos(a)*f}else{const a=Math.atan2(x,z),f=Math.sin(a*5+r0+y*8)*ss(1.36,1.05,y)*.0035;P[i*3]+=Math.sin(a)*f;P[i*3+2]+=Math.cos(a)*f}}}
/* даавууны хөдөлгөөн: хурд, хурдатгалаас хоцорч намирна */
const GL2_=typeof WebGL2RenderingContext!=='undefined';
/* даавууны материал: сүлжмэл нүх, ирмэгийн гялбаа, хөлс нэвчилт */
const NS3=`float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
const clothF=(s,hem)=>{s.fragmentShader='varying vec3 vB;uniform float uWt;\n'+(LT?'#define LITE\n':'')+NS3+'float cw;vec2 kn;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 cw=0.;kn=vec2(0.);
#if defined(USE_MAP) && !defined(LITE)
 {vec2 c=vUv*vec2(${hem?'250.,190.':'330.,225.'});c.x+=.5*step(1.,mod(c.y,2.));float k=1.-smoothstep(.17,.52,max(length(dFdx(vUv*vec2(330.,225.))),length(dFdy(vUv*vec2(330.,225.)))));
  if(k>0.){vec2 f=fract(c)-.5;float r=length(f*vec2(1.,1.25)),o=smoothstep(.36,.16,r);diffuseColor.rgb*=1.-.34*o*k;kn=f/max(r,.05)*smoothstep(.10,.27,r)*smoothstep(.44,.30,r)*.85*k;}
  if(uWt>.02){float n=ns(vB*vec3(26.,15.,26.))*.6+ns(vB*61.)*.4,y=vB.y;
   float g=${hem?'smoothstep(.93,1.03,y)*.8':'max(exp(-pow(vB.x/.075,2.))*smoothstep(1.02,1.30,y),max(smoothstep(.11,.165,abs(vB.x))*smoothstep(1.12,1.30,y),smoothstep(1.33,1.42,y)*.9))'};
   cw=smoothstep(.0,.15,g*uWt*1.15-.10-n*.62);diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.60),vec3(.88,.87,.85),smoothstep(.25,.75,dot(diffuseColor.rgb,vec3(.33)))),cw);}}
#endif`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.42,cw*.8);')
 .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;','mapN.xy *= normalScale;mapN.xy+=kn;\n#if defined(USE_MAP) && !defined(LITE)\n{vec2 px=1.4/vec2(textureSize(map,0));float fw=length(fwidth(vUv))/px.x,k=1.-smoothstep(1.2,3.6,fw);if(k>0.){const vec3 L=vec3(.35,.45,.2);vec2 g=vec2(dot(texture2D(map,vUv+vec2(px.x,0.)).rgb-texture2D(map,vUv-vec2(px.x,0.)).rgb,L),dot(texture2D(map,vUv+vec2(0.,px.y)).rgb-texture2D(map,vUv-vec2(0.,px.y)).rgb,L));float m=length(g);mapN.xy+=g*smoothstep(.10,.22,m)*k*1.1;}}\n#endif\n'))
 .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 {float nv=1.-saturate(dot(geometry.normal,geometry.viewDir));reflectedLight.indirectSpecular+=irradiance*RECIPROCAL_PI*mix(vec3(.5),diffuseColor.rgb,.55)*nv*nv*nv*.32*(1.-cw*.6);}`)};
const clothM=(m,u,hem)=>{m.onBeforeCompile=s=>{s.uniforms.uCl=u.a;s.uniforms.uCv=u.v;s.uniforms.uWt=u.w;clothF(s,hem);s.vertexShader='varying vec3 vB;uniform vec4 uCl;uniform vec3 uCv;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vB=position;
 {float h=${hem?'smoothstep(1.02,.66,position.y)':'smoothstep(1.42,1.0,position.y)'};float w=sin(position.y*31.+uCl.x+position.x*17.)*.6+sin(position.z*27.-uCl.x*1.31+position.y*13.)*.4;vec2 dc=normalize(position.xz-vec2(${hem?'sign(position.x)*.125':'0.'},-.005)+1e-5);transformed.xz+=dc*w*h*uCl.y;float sl=length(uCv)+1e-5,sd=dot(uCv.xz/sl,dc);transformed+=uCv*h*mix(${hem?'.10':'.12'},1.,smoothstep(-.35,.75,sd));transformed.xz+=dc*h*sl*.10;transformed.y+=h*sl*.12*smoothstep(-.2,.8,sd);}`);
 };m.customProgramCacheKey=()=>'cl4'+(hem?1:0)+(m.map?'m':'');return m};
function make(t,p,i){
 let h=2166136261;for(const c of(p.fs?'face'+p.fs:p.n+t.n))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const rn=()=>(h=Math.imul(h^h>>>15,2246822519)+0x9e3779b9>>>0,((h^h>>>13)>>>0)/4294967296),W=Array.isArray(p.mw)&&p.mw.length===M.morph.k?p.mw:mkW(rn);
 const v=p.fc??(p.sk>=3?3+(rn()*2|0):rn()*4|0),S=sets[v%sets.length],own=[],SG=S.g.clone();tex.addSkin(SG,W);shapeB(SG,S,p,W);loose(SG,S,S.g.userData.vr,h>>>3);own.push(SG),std=(c,o)=>{const m=new T.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.8,skinning:true},o));own.push(m);return m};
 const KT=KIT.of(t),jm=kit(t,p),pm=pants(t,p),D=T.DoubleSide,ns=new T.Vector2(.95,.95),sh='#f4f5f6';
 const CU={a:{value:new T.Vector4(0,0,0,0)},v:{value:new T.Vector3()},w:{value:0}};const mats=[skinM(std('#'+new T.Color(SKIN[p.sk]).offsetHSL((rn()-.5)*.012,(rn()-.5)*.07,(rn()-.62)*.085).getHexString(),Object.assign({map:tex.skin,roughness:.45,envMapIntensity:.72},tex.sn?{normalMap:tex.sn,normalScale:new T.Vector2(1.15,1.15)}:{})),p.bd,(h>>>11)%4,.85+((h>>>14)%5)*.09,CU.w),clothM(std('#fff',{map:jm,normalMap:tex.fj||tex.cloth,normalScale:ns,side:D,envMapIntensity:.8,roughness:.7}),CU,0),clothM(std(KT.tr,{side:D,roughness:.75}),CU,0),clothM(std('#fff',{map:pm,normalMap:tex.fs||tex.cloth,normalScale:ns,side:D,envMapIntensity:.8,roughness:.68}),CU,1),clothM(std(KT.tr,{side:D,roughness:.75}),CU,1),sockM(std('#f1f2f4',{roughness:.95,envMapIntensity:.7})),shoeM(std('#fff',{roughness:.5,map:shoeT(sh,t),bumpMap:shoeT(sh,t).bump,bumpScale:.0016,side:D})),soleM(std('#f3f3f1',{roughness:.62})),std(sh==='#f1f2f4'?'#e8e9ec':'#f4f4f6',{roughness:.9,side:D})];
 const bones=M.bones.map(()=>new T.Bone()),g=new T.Group(),B={};M.bones.forEach((n,k)=>{B[n]=bones[k];const q=M.par[k];bones[k].position.copy(S.J[k]);if(q>=0){bones[k].position.sub(S.J[q]);bones[q].add(bones[k])}});
 const mesh=new T.SkinnedMesh(SG,mats);mesh.add(bones[0]);mesh.bind(new T.Skeleton(bones,S.J.map(j=>new T.Matrix4().makeTranslation(-j.x,-j.y,-j.z))),new T.Matrix4());mesh.castShadow=true;mesh.onBeforeRender=addBD(SG,S);mesh.frustumCulled=false;g.add(mesh);
 const hm=furMat(HAIR[i%3],[560,760,480,520,250][p.hr]||560);own.push(hm);if(p.hr>=0&&p.hr<5){const hg=S.hair(W,p.hr);own.push(hg);const h=new T.Mesh(hg,hm);h.userData.fur=1;B.head.add(h)}
 if(p.bd&&!LT){const bm=furMat(HAIR[i%3],2300);own.push(bm);const bg=S.beard(W);own.push(bg);const q=new T.Mesh(bg,bm);q.userData.fur=1;B.head.add(q)}
 const o_eyes=[],em=new T.MeshStandardMaterial({map:tex.eye,roughness:.14,envMapIntensity:.22});own.push(em);for(const[ei,e]of S.eyes.entries()){const m=new T.Mesh(eyeG,em),d=[0,0,0];for(let k=0;k<M.morph.k;k++)for(let a=0;a<3;a++)d[a]+=M.morph.eye[k][ei][a]*W[k];o_eyes.push(m);m.position.set(e[0]*.975-S.HJ.x+d[0],e[1]-S.HJ.y+d[1],e[2]-S.HJ.z+d[2]+.0002);m.rotation.y=-Math.PI/2+Math.PI/2*0;m.rotation.y=0;B.head.add(m)}
 if(0){const b=new T.Mesh(new T.TorusGeometry(.098,.013,8,40),std(t.k,{skinning:false}));b.scale.set(.93,1.17,1.5);b.position.set(0,S.eyes[0][1]+.072-S.HJ.y,S.eyes[0][2]-.078-S.HJ.z);b.rotation.x=Math.PI/2-.13;b.scale.set(.8,1.03,1.6);B.head.add(b)}
 const o={g,B,S,CU,cl:{x:0,z:0,vx:0,vz:0},cloth(vx,vz,f,dt){const c=o.cl,C=Math.cos(f),N=Math.sin(f),V=Math.hypot(vx,vz),lx=-(vx*C-vz*N)*.0055,lz=-(vx*N+vz*C)*.0065;const K=90,Dm=9;dt=Math.min(dt,.033);c.vx+=((lx-c.x)*K-c.vx*Dm)*dt;c.vz+=((lz-c.z)*K-c.vz*Dm)*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;CU.v.value.set(c.x,0,c.z);CU.w.value=Math.min(1,CU.w.value+dt*(.0015+V*.0021));CU.a.value.x+=dt*(3+V*3.2);CU.a.value.y=.0015+Math.min(.008,V*.0014)},eyes:o_eyes,big:p.ht/204};for(const k of['hip','sp','hd','al','ar','el','er','ll','lr','kl','kr','wl','wr'])o[k]=new T.Object3D();
 g.scale.setScalar((p.ht+(p.ht-194)*.22)/202);{const k=Math.pow(202/p.ht,.62)*(1+buildOf(p).b*.012);B.head.scale.setScalar(k)}g.rotation.order='YXZ';
 const bi=n=>M.bones.indexOf(n),J=S.J,L1=J[bi('ulL')].y-J[bi('llL')].y,L2=J[bi('llL')].y-J[bi('ftL')].y,an=J[bi('ftL')].y+.012,hd0=J[0].y-J[bi('ulL')].y,q=new T.Quaternion(),e=new T.Euler();
 const FA=S.fax,FQ=new T.Quaternion(),FX=new T.Vector3(),FP=new T.Quaternion();
 /* хуруу: c=[эрхий,долоовор,дунд,ядам,чигчий] нугаралт, sp=дэлгэлт */
 o.fing=(s,c,sp=0)=>{for(let k=1;k<6;k++){const a=c[k-1];FX.set(...FA[s][k-1]);const pn=S.pn[s];for(let j=1;j<4;j++){const w=k===1?[.35,.6,.75][j-1]:[.75,1.05,.7][j-1];FQ.setFromAxisAngle(FX,a*w);if(j===1&&sp){FP.setFromAxisAngle(new T.Vector3(...pn),(k===1?-1.6:(k-3.3)*.5)*sp*(s==='L'?1:-1));FQ.premultiply(FP)}B['f'+k+j+s].quaternion.copy(FQ)}}};
 o.relax=()=>{o.fing('L',[.25,.28,.36,.44,.52]);o.fing('R',[.25,.3,.38,.44,.5])};o.relax();
 const pf=M.par.map(k=>k<0?new T.Quaternion():S.fix[k].clone().invert());
 const set=(n,Q)=>{const k=bi(n);B[n].quaternion.copy(pf[k]).multiply(Q).multiply(S.fix[k])};
 const eu=(n,x,y,z)=>set(n,q.setFromEuler(e.set(x,y,z)));let hy=null;
 o.sync=(air,dt,run,ph)=>{const s=o.sp.rotation,h=o.hd.rotation;eu('sp1',s.x*.5,s.y*.5,s.z*.5);eu('sp2',s.x*.5,s.y*.5,s.z*.5);eu('neck',h.x*.4-s.x*.35,h.y*.4,0);eu('head',h.x*.6-s.x*.35,h.y*.6,0);
  let hi=0;for(const[k,a,f,w,l,n,z]of[['L',o.al,o.el,o.wl,o.ll,o.kl,1],['R',o.ar,o.er,o.wr,o.lr,o.kr,-1]]){const r=Math.min(1,Math.max(0,(-a.rotation.x-1.1)/1.7));eu('cl'+k,0,0,z*r*.42);eu('ua'+k,a.rotation.x,a.rotation.y,a.rotation.z+z*.07+z*r*.47);eu('fa'+k,f.rotation.x,f.rotation.y,f.rotation.z);eu('hd'+k,w.rotation.x,0,w.rotation.z);
   const lx=l.rotation.x,kx=n.rotation.x,lz=l.rotation.z;eu('ul'+k,lx,l.rotation.y,lz);eu('ll'+k,kx,0,0);const sw=Math.max(0,lx+kx-.25)*run;eu('ft'+k,air>.08?.55:-(lx+kx)+sw*.9,0,-lz*.9);
   hi=Math.max(hi,(L1*Math.cos(lx)+L2*Math.cos(lx+kx))*Math.cos(lz)+an)}
  if(air>.08)hi=Math.max(hi,L1+L2*.9);const y=hi+hd0;hy=hy===null?y:hy+(y-hy)*(1-Math.exp(-dt*28));B.hip.position.y=hy};
 /* гарыг бөмбөг дээр тавих (2 үет IK) */
 const v1=new T.Vector3(),v2=new T.Vector3(),v4=new T.Vector3(),v5=new T.Vector3(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),yq=new T.Quaternion(),DN=new T.Vector3(0,-1,0),UP=new T.Vector3(0,1,0);
 o.grip=(s,x,y,z,w)=>{if(w<=0)return;g.updateMatrixWorld(true);const U=B['ua'+s],Fa=B['fa'+s],Hd=B['hd'+s];U.getWorldPosition(v1);Fa.getWorldPosition(v2);Hd.getWorldPosition(v4);const a=v1.distanceTo(v2),b=v2.distanceTo(v4),fy=g.rotation.y;yq.setFromAxisAngle(UP,fy);
  v5.set(x-Math.sin(fy)*.09,y+.05,z-Math.cos(fy)*.09).sub(v1);let d=Math.min(v5.length(),(a+b)*.995);d=Math.max(d,Math.abs(a-b)+.02);const dir=v5.normalize().clone(),k=(a*a+d*d-b*b)/(2*a*d),sn=Math.sqrt(Math.max(0,1-k*k)),pole=new T.Vector3(s==='L'?.5:-.5,-.25,-1).applyQuaternion(yq);pole.addScaledVector(dir,-pole.dot(dir)).normalize();
  const ud=dir.clone().multiplyScalar(k).addScaledVector(pole,sn),el=v1.clone().addScaledVector(ud,a),fd=v1.clone().addScaledVector(dir,d).sub(el).normalize(),iy=yq.clone().invert();
  const E=(vd,Q)=>Q.setFromUnitVectors(DN,vd.clone().applyQuaternion(iy)).premultiply(yq);
  U.parent.getWorldQuaternion(q3);E(ud,q1).multiply(S.fix[bi('ua'+s)]);q2.copy(q3).invert().multiply(q1);U.quaternion.slerp(q2,w);U.updateMatrixWorld(true);
  U.getWorldQuaternion(q3);E(fd,q1).multiply(S.fix[bi('fa'+s)]);q2.copy(q3).invert().multiply(q1);Fa.quaternion.slerp(q2,w);
  Hd.quaternion.slerp(pf[bi('hd'+s)].clone().multiply(q1.setFromEuler(e.set(-1.0,0,0))).multiply(S.fix[bi('hd'+s)]),w)};
 o.dispose=()=>{own.forEach(m=>m.dispose());jm.dispose();pm.dispose()};return o}
/* тоглогчийн бие: 1=сүүдэр зурах үед хөнгөн, дараа нь бүтэн; 2=шалны тусгалд хөнгөн; 0=бүтэн */
const BD=new Set();let bM=0;
function mkBL(S){const G=S.g,P=G.attributes.position,X=G.index.array,k=.03,m=new Map(),v=new Uint32Array(P.count);for(let i=0;i<P.count;i++){const s=Math.round(P.getX(i)/k)+'_'+Math.round(P.getY(i)/k)+'_'+Math.round(P.getZ(i)/k);if(!m.has(s))m.set(s,i);v[i]=m.get(s)}const o=[],gl=[];for(const g of G.groups){const s0=o.length;for(let i=g.start;i<g.start+g.count;i+=3){const a=v[X[i]],b=v[X[i+1]],c=v[X[i+2]];if(a!==b&&b!==c&&a!==c)o.push(a,b,c)}gl.push([s0,o.length-s0])}return S.BL={l:new T.BufferAttribute(P.count>65535?new Uint32Array(o):new Uint16Array(o),1),gl}}
function addBD(g,S){const L=S.BL||mkBL(S),q={g,f:g.index,l:L.l,gf:g.groups.map(x=>[x.start,x.count]),gl:L.gl,on:0,n:0};BD.add(q);g.addEventListener('dispose',()=>BD.delete(q));return()=>{q.n++;if(bM!==2)swB(q,0)}}
const swB=(q,w)=>{if(q.on===w)return;q.on=w;q.g.index=w?q.l:q.f;const G=w?q.gl:q.gf;q.g.groups.forEach((g,i)=>{g.start=G[i][0];g.count=G[i][1]})};
/* бүтэн индекс нь нэг удаа зурагдаж карт руу очсоны дараа л хөнгөн хувилбарыг ээлжилнэ */
function lodB(m){if(m===1&&bM===2)return;bM=m;for(const q of BD)if(q.n>2)swB(q,m?1:0)}
/* Үзэгчид: 3 бие (эр, том биетэй, эм) x 3 нарийвчлал, 4 байрлалын хооронд хувирна. Бүгд instancing */
const CG=new Set();let cL=-1;const cT=b=>Math.min(2,b+(LT?1:0)+Math.max(0,3-(cL<0?(LT?2:3):cL)-(LT?1:0)));
function lodC(l){if(l===cL)return;cL=l;for(const o of CG)o.geometry=o.gs(cT(o.tr))}
function crowd(tr,st,vi,list,U){const D=CR.v[vi],kp=st?[4,6,5,3]:[0,1,2,3],n=list.length,A=(k,f)=>{const a=new Float32Array(n*k);list.forEach((l,i)=>a.set(f(l),i*k));return new T.InstancedBufferAttribute(a,k)};
 const I={iP:A(4,l=>[l.x,l.y,l.z,l.r]),iA:A(3,l=>lin(l.a).toArray()),iB:A(4,l=>[...lin(l.b).toArray(),l.sf?1:0]),iS:A(3,l=>lin(l.s).toArray()),iV:A(3,l=>[l.v??Math.random(),l.sc??(.86+Math.random()*.12),l.lg??-1])};
 const bs=new T.Box3();for(const l of list){bs.expandByPoint(new T.Vector3(l.x-1,l.y-.1,l.z-1));bs.expandByPoint(new T.Vector3(l.x+1,l.y+2.5,l.z+1))}const sph=bs.getBoundingSphere(new T.Sphere());
 const base=t=>{const d=D.t[t];if(d.ba)return d.ba;const P=k=>new T.BufferAttribute(sc(carr(Int16Array,d[k]),1/8000),3),N=k=>new T.BufferAttribute(sc(carr(Int8Array,d[k]),1/127),3),u=carr(Uint16Array,d.u),k=carr(Uint8Array,d.k),tu=new Float32Array(k.length*3);for(let i=0;i<k.length;i++){tu[i*3]=u[i*2]/65535;tu[i*3+1]=u[i*2+1]/65535;tu[i*3+2]=k[i]}return d.ba={ix:new T.BufferAttribute(new Uint16Array(carr(Uint16Array,d.f)),1),bp:P('b'),tu:new T.BufferAttribute(tu,3),p:[0,1,2,3,4,5,6].map(i=>P('p'+i)),n:[0,1,2,3,4,5,6].map(i=>N('n'+i))}};
 const GS=[];const gs=t=>{if(GS[t])return GS[t];const b=base(t),g=new T.InstancedBufferGeometry();g.setIndex(b.ix);g.setAttribute('position',b.p[kp[0]]);g.setAttribute('normal',b.n[kp[0]]);g.setAttribute('p1',b.p[kp[1]]);g.setAttribute('n1',b.n[kp[1]]);g.setAttribute('p2',b.p[kp[2]]);g.setAttribute('p3',b.p[kp[3]]);g.setAttribute('n3',b.n[kp[3]]);g.setAttribute('bp',b.bp);g.setAttribute('tu',b.tu);for(const k in I)g.setAttribute(k,I[k]);g.instanceCount=n;g.boundingSphere=sph;return GS[t]=g};
 const FR=tr>=(LT?1:2),f=v=>(+v).toFixed(4),v2=a=>`vec2(${f(a[0])},${f(a[1])})`,m=new T.MeshLambertMaterial({color:'#fff'});
 m.onBeforeCompile=s=>{for(const k of['uT','uC','uH','uBl'])s.uniforms[k]=U[k];s.uniforms.tSk={value:tex.skin};s.uniforms.tBr={value:tex.brow};s.uniforms.uBw={value:new T.Vector4(...(M.brow||[0,0,1,1]))};
  s.vertexShader=`attribute vec4 iP,iB;attribute vec3 iA,iS,iV,p1,n1,p2,p3,n3,bp,tu;uniform float uT,uC,uH;uniform vec2 uBl;varying vec3 vB,vU,vA,vS;varying vec4 vP;varying vec2 vI;\n`+s.vertexShader.replace('#include <beginnormal_vertex>',`
   float ph=iV.x*43.,h7=fract(iV.x*7.31),h13=fract(iV.x*13.7);float w1=smoothstep(-.12,.12,sin(uT*.13+ph)+(h13-.62)*1.6),ch=smoothstep(0.,.35,uC*1.25-iV.x*.95),up=ch*step(h7,.64),cl=ch-up;
   float cs=cos(iP.w),sn=sin(iP.w);vec3 on=normalize(mix(mix(normal,n1,w1*(1.-cl)),n3,up));
   float hk=tu.z>.5&&tu.z<2.5?1.:tu.z>2.5?0.:smoothstep(${f(D.nk+.0)},${f(D.nk+.08)},bp.y);vec2 db=uBl-iP.xz;float ya=atan(db.x,db.y)-iP.w;ya=mod(ya+3.14159,6.28318)-3.14159;ya=clamp(ya,-1.05,1.05)*step(abs(ya),2.2)*.8*hk*step(iV.x,2.)+sin(uT*.4+ph)*.10*hk;float yc=cos(ya),ys=sin(ya);on=vec3(yc*on.x+ys*on.z,on.y,-ys*on.x+yc*on.z);
   vec3 objectNormal=vec3(cs*on.x+sn*on.z,on.y,-sn*on.x+cs*on.z);`).replace('#include <begin_vertex>',`
   vec3 q=mix(mix(position,p1,w1),p2,cl*(.80+.20*sin(uT*14.+ph)));q=mix(q,p3,up);
   float hz=mix(mix(mix(${f(D.hz[kp[0]][1])},${f(D.hz[kp[1]][1])},w1),${f(D.hz[kp[2]][1])},cl),${f(D.hz[kp[3]][1])},up);q.z-=hz;q=vec3(yc*q.x+ys*q.z,q.y,-ys*q.x+yc*q.z);q.z+=hz;
   if(tu.z>2.5&&iB.w<.5)q=vec3(0.,1.,0.);
   q.x+=up*sin(uT*5.+ph)*.10*max(0.,q.y-1.75);q.y+=-${f(D.feet)}+up*.10*abs(sin(uT*6.5+ph));q.xz*=.95+.12*h13;q*=iV.y;
   vB=bp;vU=tu;vA=iA;vS=iS;vP=iB;vI=vec2(iV.x,mix(1.,mix(1.3,.62,smoothstep(.2,5.5,iP.y)),uH));
   vec3 transformed=vec3(cs*q.x+sn*q.z,q.y,-sn*q.x+cs*q.z)+iP.xyz;`);
  s.fragmentShader=`varying vec3 vB,vU,vA,vS;varying vec4 vP;varying vec2 vI;uniform sampler2D tSk,tBr;uniform vec4 uBw;uniform float uH;
#define uH_ clamp(uH,0.,1.)
  float n2(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=dot(i,vec3(1.,57.,113.));vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*43758.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*43758.5);vec4 c=mix(a,b,f.z);vec2 d=mix(c.xz,c.yw,f.x);return mix(d.x,d.y,f.y);}\n${FR?'#define n2(p) (.5+.22*sin(dot(p,vec3(2.1,1.7,1.3))))\n#define FAR\n':''}`+s.fragmentShader.replace('#include <color_fragment>',`{
   vec3 k,b=vB;float K=vU.z,w=max(length(fwidth(b)),.0008),x=abs(b.x),a1=fract(vI.x*17.3),a2=fract(vI.x*91.7),a3=fract(vI.x*37.1);const vec2 UA=${v2(D.ua)},HD=${v2(D.hd)};const vec3 EC=vec3(0.,${f(D.ec[1])},${f(D.ec[2])});const float EX=${f(D.ex)},NK=${f(D.nk)},HP=${f(D.hip)},AN=${f(D.an)};
   if(K<.5){vec2 ad=HD-UA;float al=length(ad);ad/=al;vec2 av=vec2(x,b.y)-UA;float t=x>UA.x*.85&&abs(av.x*ad.y-av.y*ad.x)<.13?dot(av,ad)/al:0.;
    float sl=a1<.38?.36+.12*a2:1.0,ny=NK+.045-.075*smoothstep(-.03,.09,b.z)*(1.-.6*a3)+x*.25;float sk=max(smoothstep(-w,w,(t-sl)*al),smoothstep(-w,w,b.y-ny)*step(t,.3));
    vec3 c=vA;float fo=n2(vec3(b.x*13.,b.y*5.+x*10.,b.z*12.)+vI.x*30.),ty=a2;
    if(ty<.09)c=mix(c,mix(vec3(.75),c*.25,step(.4,dot(c,vec3(.33)))),step(.5,fract(b.y*8.+t*3.)));
    else if(ty<.36){float zp=smoothstep(.030+w,.030-w,x-(b.y-HP)*.02)*step(0.,b.z)*step(t,.05);c=mix(c,mix(vec3(.72,.71,.69),vec3(.10,.11,.13),step(.5,a3)),zp);c*=1.-.45*smoothstep(.012,.004,abs(x-.036-(b.y-HP)*.02))*step(0.,b.z)*step(t,.05);}
    else if(ty<.52)c=mix(c,mix(vec3(.70),c*.30,step(.35,dot(c,vec3(.33)))),smoothstep(-w,w,b.y-NK+.17)*step(t,.9));
    else if(ty<.72){float lg=smoothstep(w,-w,length(max(vec2(x,abs(b.y-NK+.20))-vec2(.050,.018),0.))-.010)*step(0.,b.z);c=mix(c,mix(vec3(.80),vec3(.05,.06,.10),step(.4,dot(c,vec3(.33)))),lg*.8);}
    c*=1.-.35*smoothstep(.02,.012,abs(t-sl+.03)*al);c*=.62+.62*fo;
    float pt=smoothstep(w,-w,b.y-HP-.02-.03*a3)*step(t,.3);vec3 p=vP.rgb*(.62+.6*n2(vec3(b.x*12.,b.y*8.,b.z*11.)+vI.x*9.))*(1.-.35*smoothstep(.006,.002,abs(x-.10-.05*(HP-b.y)))*.5);c=mix(c*(1.-.5*smoothstep(.03,.0,b.y-HP-.02-.03*a3)*(1.-pt)),p,pt);
    float sh=smoothstep(w,-w,b.y-AN-.035);c=mix(c,mix(vec3(.03),vec3(.62),step(.55,a3))*mix(1.,.0+1.6,smoothstep(.030,.022,b.y)),sh);
    vec3 s=vS*1.02;if(b.y>NK-.02&&t<.3){
#ifdef FAR
 vec2 e=vec2(x-EX,b.y-EC.y);float fz=step(EC.z-.03,b.z);s=vS*1.15*(1.-fz*(.72*smoothstep(.019,.008,length(e*vec2(1.,1.9)))+.45*smoothstep(.008,.002,abs(e.y-.024))*step(x,.052)+.40*smoothstep(.008,.003,abs(e.y+.073))*step(x,.024)));
#else
 vec3 tx=sRGBToLinear(texture2D(tSk,vU.xy)).rgb;tx=mix(vec3(dot(tx,vec3(.33))),tx,.85);float fc=smoothstep(EC.y-.098,EC.y-.080,b.y)*smoothstep(EC.z-.085,EC.z-.065,b.z);s=vS*1.62*mix(vec3(.64)*(1.-.30*smoothstep(EC.y-.085,EC.y-.125,b.y)*smoothstep(EC.z+.03,EC.z-.03,b.z)),tx,fc);vec2 bq=(vU.xy-uBw.xy)/uBw.zw;if(bq.x>0.&&bq.x<1.&&bq.y>0.&&bq.y<1.)s*=mix(vec3(1.),vec3(.10,.08,.07),clamp(texture2D(tBr,vec2((bq.x+floor(a1*4.))*.25,bq.y)).r*1.3,0.,.85));
     vec2 e=vec2(x-EX,b.y-EC.y);if(b.z>EC.z-.03){${vi<2?`if(a2<.22)s*=mix(vec3(1.),vec3(.42,.38,.37),smoothstep(EC.y-.045,EC.y-.085,b.y));`:`s=mix(s,vec3(.42,.06,.07),.5*smoothstep(.026,.018,x)*smoothstep(.012,.007,abs(b.y-EC.y+.073))*step(.4,a3));`}if(a3>.91){float r=length(e*vec2(.85,1.));s=mix(s,vec3(.015),smoothstep(.0014+w,.0008,abs(r-.022))*.9);s=mix(s,vec3(.015),smoothstep(.0014+w,.0008,abs(e.y))*step(.022,e.x)+smoothstep(.0014+w,.0008,abs(e.y-.004))*step(x,EX-.021));}}
#endif
}
    k=mix(c,s,sk);}
   else if(K<1.5){${vi<2?`if(a3<.20){k=mix(vA,vec3(.03),step(.5,a2));k=mix(k,vec3(.65),smoothstep(.006,.003,abs(b.y-EC.y-.085))*step(.5,a1));k*=.65+.35*sin(atan(b.x,b.z+.0)*46.);}else`:''}{k=a1<.84?vec3(.013,.010,.009):a1<.97?vec3(.055,.028,.015):vec3(.17,.085,.035);k*=.6+1.1*n2(vec3(b.x*70.,b.y*9.,b.z*70.));}}
   else if(K<2.5){vec2 e=vec2(x-EX,b.y-EC.y);float r=length(e);k=mix(vec3(.62,.58,.55),vec3(.03,.017,.01),smoothstep(.0066,.0056,r));k=mix(k,vec3(.9),smoothstep(.0016,.0008,length(e-vec2(.002,.002))));k*=mix(.35,1.,smoothstep(.008,.002,e.y));}
   else{k=mix(vA,vec3(.75),step(.86,abs(b.x))+step(abs(b.y-.5),.10));k*=.75+.25*sin(b.x*9.+vI.x*20.);}
   diffuseColor.rgb*=k*vI.y;totalEmissiveRadiance+=k*vI.y*.075*(1.-uH_);}`)};m.customProgramCacheKey=()=>'cr7'+vi+st+FR;
 const o=new T.Mesh(gs(cT(tr)),m);o.tr=tr;o.gs=gs;CG.add(o);o.off=()=>{CG.delete(o);for(const g of GS)g&&g.dispose();m.dispose()};o.frustumCulled=true;return o}
return{lodC,lodB,load,make,weights,crowd,SKIN,info:()=>M.crowd,faces:()=>sets.length}})();
