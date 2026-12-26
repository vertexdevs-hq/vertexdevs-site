// Biblioteca de traço: gera SVG em tempo de construção.
const f=n=>+n.toFixed(1);
export function draw(w,h,fn,cls=''){let o='';
 const p=(d,c='')=>{o+=`<path${c?` class="${c}"`:''}${c=='d'?'':' pathLength="1"'} d="${d}"/>`};
 const g={p,
  l:(x,y,a,b,d)=>p(`M${f(x)} ${f(y)}L${f(a)} ${f(b)}`,d?'d':''),
  poly:(P,close=true,d)=>p('M'+P.map(q=>q.map(f).join(' ')).join('L')+(close?'Z':''),d?'d':''),
  c:(x,y,r,d,fill)=>{o+=`<circle${d||fill?` class="${d?'d':'f'}"`:''}${d?'':' pathLength="1"'} cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`},
  r:(x,y,a,b,d)=>g.poly([[x,y],[x+a,y],[x+a,y+b],[x,y+b]],true,d),
  dia:(x,y,a,b,d)=>g.poly([[x-a,y],[x,y-b],[x+a,y],[x,y+b]],true,d),
  box:(x,y,a,b,e)=>{o+=`<path class="f" pathLength="1" d="M${f(x-a)} ${f(y)}L${f(x)} ${f(y-b)}L${f(x+a)} ${f(y)}V${f(y+e)}L${f(x)} ${f(y+b+e)}L${f(x-a)} ${f(y+e)}Z"/>`;g.poly([[x-a,y],[x,y+b],[x+a,y]],false);g.l(x,y+b,x,y+b+e)},
  a:(x,y,a,b,d,t=6)=>{g.l(x,y,a,b,d);const k=Math.atan2(b-y,a-x);g.poly([[a-t*Math.cos(k+.5),b-t*Math.sin(k+.5)],[a,b],[a-t*Math.cos(k-.5),b-t*Math.sin(k-.5)]],false)},
  dim:(x,y,a,b)=>{const k=Math.atan2(b-y,a-x)+Math.PI/2,c=5*Math.cos(k),s=5*Math.sin(k);g.l(x,y,a,b);g.l(x-c,y-s,x+c,y+s);g.l(a-c,b-s,a+c,b+s)},
  go:(d,t=4,b=0,r=3)=>{o+=`<circle class="go" r="${r}"><animateMotion dur="${t}s" begin="${-b}s" repeatCount="indefinite" path="${d}"/></circle>`},
  raw:s=>{o+=s},
  x:(x,y,r=5)=>{g.l(x-r,y,x+r,y);g.l(x,y-r,x,y+r)},
  t:(x,y,s,an='middle')=>{o+=`<text x="${x}" y="${y}" text-anchor="${an}">${s}</text>`}};
 fn(g);return `<svg class="dr ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${o}</svg>`}
export const doc=(g,x,y,w=30,h=38,n=3)=>{g.poly([[x,y],[x+w-9,y],[x+w,y+9],[x+w,y+h],[x,y+h]]);g.poly([[x+w-9,y],[x+w-9,y+9],[x+w,y+9]],false);for(let i=0;i<n;i++)g.l(x+6,y+15+i*7,x+w-(i==n-1?13:6),y+15+i*7)};

