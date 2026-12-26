import {useEffect,useRef,useState} from 'react';
import sig from '../../assets/assinatura.svg?raw';
const S=sig.replace(/<\?xml.*?\?>/,'').trim().replace('fill="#08090a"','fill="currentColor"');
export const Sig=()=><span className="sig" dangerouslySetInnerHTML={{__html:S}}/>;
export const mov=v=>{try{localStorage.setItem('mov',v)}catch{}location.reload()};
const guias=c=>[[c+'#sistemas','Sistemas'],[c+'#mentoria','Mentoria'],['palestras.html','Palestras'],['videos.html','Vídeos'],[c+'#notas','Bastidores'],['#contato','Contato']];
// casa: vazio na página principal, index.html nas outras
export function Topo({casa='',atual}){const t=useRef(null),[a,set]=useState(false);
 useEffect(()=>{let y=scrollY;const f=()=>{const n=scrollY;if(Math.abs(n-y)>6){t.current.classList.toggle('some',n>y&&n>120);y=n}},k=e=>e.key==='Escape'&&set(false);addEventListener('scroll',f,{passive:true});addEventListener('keydown',k);return()=>{removeEventListener('scroll',f);removeEventListener('keydown',k)}},[]);
 useEffect(()=>{document.documentElement.classList.toggle('aberto',a)},[a]);
 const L=guias(casa).map(([h,n])=><a key={n} href={h} aria-current={n===atual?'page':undefined} onClick={()=>set(false)}>{n}</a>);
 return <><header className="topo" ref={t}><a href={casa||'#inicio'} className="marca" aria-label="Guilherme Barboza, Vertex, início"><Sig/><span>Vertex</span></a><nav aria-label="Seções">{L}</nav><button className="abre-menu" aria-expanded={a} aria-controls="menu" onClick={()=>set(!a)}>{a?'Fechar':'Menu'}</button></header>
 <nav id="menu" className="gaveta" aria-label="Menu" inert={!a}>{L}</nav></>}
export const Pe=()=><><footer id="contato"><h2>Vamos conversar</h2><dl><div><dt>WhatsApp</dt><dd><a href="https://wa.me/5521920509475">+55 21 92050-9475</a></dd></div><div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/ghmbarboza">ghmbarboza</a></dd></div><div><dt>E-mail</dt><dd><a href="mailto:guilherme.barboza@vertexdevs.org">guilherme.barboza@vertexdevs.org</a></dd></div></dl><p className="via">Projetos, convites e contratações são tratados pela <a href="https://viverdeia.ai">Viver de IA</a>.</p><div className="fim"><Sig/><p>Vertex Sistemas e Inteligência Artificial Ltda<br/>CNPJ 70.809.314/0001-15<br/>Florianópolis, SC<br/><button className="menos" onClick={()=>mov('0')}>Reduzir animações</button></p></div></footer><button className="mov" onClick={()=>mov('1')}>Ativar animações</button></>;
