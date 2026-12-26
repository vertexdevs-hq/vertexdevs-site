import {useEffect,useRef,useState} from 'react';
import {calmo} from './uso.js';
// Figuras de Chladni: a chapa vibra, os grãos pulam onde ela se move e param onde ela fica quieta.
const ESP=[
 ['Sistemas de gestão','Financeiro, compras, fiscal e estoque no mesmo lugar, com cada número ligado à sua origem.',[3,5,1]],
 ['Agentes de IA','Atendimento por voz e WhatsApp que consulta o sistema, registra o que fez e sabe a hora de chamar uma pessoa.',[2,7,-1]],
 ['Integrações','ERP, banco, prefeitura, SEFAZ e portais sem API conversando entre si.',[4,6,1]],
 ['Processos','Antes de construir, entendemos como o trabalho acontece, inclusive as exceções.',[1,4,-1]],
 ['Dados','Modelagem, conciliação e conferência para que o número da tela seja o número certo.',[5,8,-1]],
 ['Mentoria em IA','Sentamos com empresários e equipes para decidir o que construir e construir junto.',null]];
const G=220,TEMPO=6500;
function campo([n,m,s]){const F=new Float32Array(G*G),gx=new Float32Array(G*G),gy=new Float32Array(G*G),P=Math.PI;let mx=0;
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){const x=i/(G-1),y=j/(G-1),v=Math.cos(n*P*x)*Math.cos(m*P*y)+s*Math.cos(m*P*x)*Math.cos(n*P*y);F[j*G+i]=v;mx=Math.max(mx,Math.abs(v))}
 for(let k=0;k<F.length;k++)F[k]/=mx;
 for(let j=1;j<G-1;j++)for(let i=1;i<G-1;i++){const k=j*G+i,f=F[k],a=(F[k+1]-F[k-1])*G/2,b=(F[k+G]-F[k-G])*G/2,q=a*a+b*b+30;gx[k]=-f*a/q;gy[k]=-f*b/q}
 for(let k=0;k<F.length;k++)F[k]=Math.abs(F[k]);return {F,gx,gy}}
const cor=(r,g,b)=>255<<24|b<<16|g<<8|r;
function retrato(img,n){const L=500,c=document.createElement('canvas');c.width=c.height=L;const x=c.getContext('2d',{willReadFrequently:true}),w=775;x.drawImage(img,(L-w)/2-8,5,w,w*img.naturalHeight/img.naturalWidth);x.globalCompositeOperation='destination-in';const gr=x.createLinearGradient(0,360,0,L);gr.addColorStop(0,'#fff');gr.addColorStop(1,'transparent');x.fillStyle=gr;x.fillRect(0,0,L,L);
 const d=x.getImageData(0,0,L,L).data,A=new Float32Array(L*L);let s=0;for(let i=0;i<A.length;i++){const k=i*4;s+=.05*(d[k+3]>200)+Math.pow((d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255*d[k+3]/255,1.15);A[i]=s}
 const X=new Float32Array(n),Y=new Float32Array(n),C=new Uint32Array(n);for(let j=0;j<n;j++){const r=Math.random()*s;let a=0,b=A.length-1;while(a<b){const m=a+b>>1;A[m]<r?a=m+1:b=m}const k=a*4;X[j]=(a%L+Math.random())/L;Y[j]=((a/L|0)+Math.random())/L;C[j]=cor(Math.min(255,d[k]*1.08+14),Math.min(255,d[k+1]*1.08+12),Math.min(255,d[k+2]*1.08+12))}return {X,Y,C}}
export default function Areia(){const cv=useRef(null),alvo=useRef(0),bate=useRef(0),parado=useRef(null),[i,set]=useState(0),[solta,setSolta]=useState(true),[ver,setVer]=useState(false);
 const vai=k=>{setSolta(false);set(k)};
 useEffect(()=>{alvo.current=i;bate.current=1;parado.current?.()},[i]);
 useEffect(()=>{if(!solta||!ver||calmo())return;const t=setTimeout(()=>set(k=>(k+1)%ESP.length),TEMPO);return()=>clearTimeout(t)},[i,solta,ver]);
 useEffect(()=>{const c=cv.current,q=c.getContext('2d'),img=new Image(),quieto=calmo();let raf=0,vis=false,vivo=true,W,H,D,buf,u32,R=null,tilt=.8,ult=0,mx=-9e9,my=-9e9,e=1;
  const N=innerWidth<800?12000:30000,X=new Float32Array(N),Y=new Float32Array(N),Z=new Float32Array(N),V=new Float32Array(N),K=new Uint32Array(N),FS=ESP.map(a=>a[2]&&campo(a[2]));
  for(let j=0;j<N;j++){X[j]=Math.random();Y[j]=Math.random();const g=150+Math.random()*105|0;K[j]=cor(g,g,g)}
  const mede=()=>{D=Math.min(1.5,devicePixelRatio||1);W=c.width=c.clientWidth*D|0;H=c.height=c.clientHeight*D|0;buf=q.createImageData(W,H);u32=new Uint32Array(buf.data.buffer)};
  const passo=(dt,f,rosto)=>{for(let j=0;j<N;j++){let x=X[j],y=Y[j],a;
    if(rosto){a=.1;x+=(R.X[j]-x)*(.035+(j%7)*.006)*dt+(Math.random()-.5)*(.0012+e*.02);y+=(R.Y[j]-y)*(.035+(j%7)*.006)*dt+(Math.random()-.5)*(.0012+e*.02)}
    else{const k=Math.min(G-1,y*G|0)*G+Math.min(G-1,x*G|0);a=f.F[k];const s=(.013+a*.05)*(.62+e*1.5);x+=f.gx[k]*.05*dt+(Math.random()-.5)*s;y+=f.gy[k]*.05*dt+(Math.random()-.5)*s}
    X[j]=x<0?-x:x>1?2-x:x;Y[j]=y<0?-y:y>1?2-y:y;
    if(Z[j]<=0&&Math.random()<.05+a*.4)V[j]=(.004+a*.02+e*.03)*Math.random();Z[j]+=V[j]*dt;V[j]-=.0011*dt;if(Z[j]<0){Z[j]=0;V[j]=0}}};
  const quadro=t=>{raf=0;if(!vivo)return;const dt=Math.min(2.2,(t-ult)/16.7||1);ult=t;const rosto=!ESP[alvo.current][2]&&R,f=FS[alvo.current]||FS[0];
   if(bate.current){e=1;bate.current=0}e*=Math.pow(.968,dt);const pulso=Math.pow(Math.max(0,Math.sin(t*.0042)),8)*.16;const e0=e;e+=pulso;passo(dt,f,rosto);e=e0;
   tilt+=((rosto?0:.8)-tilt)*.05*dt;u32.fill(0);const est=W<H*1.05,T=est?Math.min(W*.68,H*.44):Math.min(H*.7,W*.38),cx=est?W/2:W*.7,cy=(est?H*.3:H*.5)+Math.sin(t*.09)*e*5*D,rz=(rosto?0:1)*tilt*(.5+Math.sin(t*.00011)*.35),cr=Math.cos(rz),sr=Math.sin(rz),ct=Math.cos(tilt),st=Math.sin(tilt);
   const proj=(x,y,z)=>{const a=(x-.5)*cr-(y-.5)*sr,b=(x-.5)*sr+(y-.5)*cr,p=1/(1.25-(b*st+z*ct)*.55)*1.25;return [cx+a*p*T,cy+(b*ct-z*st)*p*T,p]};
   const s2=D>1.2,rr=70*D;
   for(let j=0;j<N;j++){const x0=X[j]-.5,y0=Y[j]-.5,z=Z[j],a=x0*cr-y0*sr,b=x0*sr+y0*cr,p=1.25/(1.25-(b*st+z*ct)*.55);let x=cx+a*p*T,y=cy+(b*ct-z*st)*p*T;
    const hx=x-mx,hy=y-my,h=hx*hx+hy*hy;if(h<rr*rr){const l=Math.sqrt(h)||1,w=(1-l/rr)*.022,ux=hx/l,uy=hy/l;X[j]+=(ux*cr+uy*sr)*w;Y[j]+=(uy*cr-ux*sr)*w;V[j]+=.004}
    const px=x|0,py=y|0;if(px<0||py<0||px>W-3||py>H-3)continue;const cc=rosto?(e<.55||j%3?R.C[j]:K[j]):K[j],l=py*W+px;u32[l]=cc;if(s2||j%3){u32[l+1]=cc;u32[l+W]=cc;u32[l+W+1]=cc}}
   q.putImageData(buf,0,0);const k=Math.min(1,tilt/.8);if(k>.02){const o=[[0,0],[1,0],[1,1],[0,1]],tr=(z,g)=>{q.beginPath();o.forEach(([x,y],n)=>{const [a,b]=proj(x*(1+2*g)-g,y*(1+2*g)-g,z);n?q.lineTo(a,b):q.moveTo(a,b)});q.closePath();q.stroke()};q.strokeStyle='#fff';q.lineWidth=D;q.globalAlpha=.55*k;tr(0,.02);for(let n=1;n<5;n++){q.globalAlpha=(.26-n*.05)*k;tr(-.045*n-e*.02*Math.sin(t*.05+n),.02+n*.012*(1+e))}q.globalAlpha=1}
   if(vis&&!quieto)raf=requestAnimationFrame(quadro)};
  const anda=()=>{ult=performance.now();raf||=requestAnimationFrame(quadro)};
  const mv=v=>{const r=c.getBoundingClientRect();mx=(v.clientX-r.left)*D;my=(v.clientY-r.top)*D},sai=()=>{mx=my=-9e9},toque=()=>{bate.current=1};
  mede();if(quieto){parado.current=()=>{const ro=!ESP[alvo.current][2]&&R;bate.current=0;e=0;for(let k=0;k<240;k++)passo(1,FS[alvo.current]||FS[0],ro);Z.fill(0);tilt=ro?0:.8;anda()};parado.current()}
  const o=new IntersectionObserver(([v])=>{vis=v.isIntersecting;setVer(v.intersectionRatio>.35);vis&&anda()},{threshold:[0,.4]});o.observe(c);const re=()=>{mede();anda()};addEventListener('resize',re);c.addEventListener('pointermove',mv);c.addEventListener('pointerleave',sai);c.addEventListener('pointerdown',toque);
  const h=document.querySelector('.hero .eu');img.src=h.currentSrc||h.src;img.decode().then(()=>{R=retrato(img,N)}).catch(()=>{});
  return()=>{vivo=false;o.disconnect();cancelAnimationFrame(raf);removeEventListener('resize',re)}},[]);
 return <section className="areia" id="especialidades"><canvas ref={cv} aria-hidden="true"/><div className="esp"><h2>O que fazemos</h2><ul>{ESP.map(([t,x],k)=><li key={t} className={k===i?'on':''}><button onClick={()=>vai(k)} aria-expanded={k===i}>{t}</button><div><p>{x}</p></div>{k===i&&solta&&ver&&<i style={{animationDuration:TEMPO+'ms'}}/>}</li>)}</ul></div></section>}
