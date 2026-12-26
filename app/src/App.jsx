import {useEffect,useRef,useState} from 'react';
import CountUp from './rb/CountUp.jsx';
import ScrollVelocity from './rb/ScrollVelocity.jsx';
import Antigravity from './rb/Antigravity.jsx';
import Areia from './Areia.jsx';
import Minis from './Minis.jsx';
import {useRolagem} from './uso.js';
import {T} from '../../ferramentas/figuras.mjs';
import {TEXTOS} from '../../ferramentas/textos.mjs';
import sig from '../../assets/assinatura.svg?raw';
const Sig=()=><span className="sig" dangerouslySetInnerHTML={{__html:sig.replace(/<\?xml.*?\?>/,'').replace('fill="#08090a"','fill="currentColor"')}}/>;
const mov=v=>{try{localStorage.setItem('mov',v)}catch{}location.reload()};
const VIDA=[['2013','Engenharia, UNIPAMPA','Base em modelagem, medição e controle de processos.'],['2018','Engenheiro consultor','Responsável técnico, com registro no CREA, na indústria metalmecânica.'],['2019','Fundador de SaaS','Produto, tecnologia e operação comercial de um SaaS de energia.'],['2021','Consultor de processos','Projetos estaduais e nacionais para indústrias, Sistema S e FIESC.'],['2026','Mentor, Viver de IA','Sistemas de gestão e de processos com IA.']];
const FOTOS=[['via-falando',1000,1260,'Guilherme Barboza conversando no escritório'],['via-explicando',1400,1172,'Guilherme Barboza sentado, explicando com as mãos'],['via-quadro',1300,1046,'Guilherme Barboza concentrado diante de um quadro branco'],['via-em-pe',1100,1128,'Guilherme Barboza de pé, explicando'],['via-ouvindo',1000,1110,'Guilherme Barboza ouvindo durante uma reunião']];
function Hero(){const h=useRef(null),[g,set]=useState(false);useEffect(()=>set(true),[]);
 useRolagem(h,(_,b)=>h.current.style.setProperty('--s',Math.max(0,Math.min(1,-b.top/b.height))));
 return <section className="hero" ref={h} id="inicio">{g&&<div className="campo" aria-hidden="true"><Antigravity count={240} colors={['#9a9ba3','#c4c5ca','#d8d8dc']} lightMode particleSize={.6} magnetRadius={15} ringRadius={11} ambient={.16} waveSpeed={.35} depthFactor={.35} maxDevicePixelRatio={1.5}/></div>}
 <h1 aria-label="Guilherme Barboza"><span aria-hidden="true"><b>Guilherme</b></span><span aria-hidden="true"><b>Barboza</b></span></h1>
 <img className="eu" src="assets/gb-hero.webp" width="798" height="1341" fetchPriority="high" alt="Guilherme Barboza em pé, de braços cruzados, sorrindo"/>
 <div className="apoio"><p className="papel">Mentor de IA, engenheiro e desenvolvedor</p><p>Colocamos IA para trabalhar dentro da operação: processos, sistemas de gestão e atendimento, principalmente onde há muita regra e muita exceção.</p></div></section>}
function Mentoria(){const s=useRef(null),t=useRef(null);useRolagem(s,p=>{const e=t.current;e.style.transform=innerWidth>900?`translate3d(${-p*(e.scrollWidth-innerWidth)}px,0,0)`:''});
 return <section className="mentoria" ref={s} id="mentoria"><div className="preso"><div className="trilho" ref={t}>
  <div className="fala1"><h2>Mentoria com o caso real aberto na mesa</h2><p>Na Viver de IA, acompanhamos empresários e equipes que estão levando IA para dentro da empresa. Olhamos o sistema, o banco de dados e o código junto com quem usa, e ajudamos a decidir o que precisa de IA e o que se resolve de um jeito mais simples.</p></div>
  {FOTOS.map(([f,w,h,a],i)=><figure key={f} className={'f'+i}><img src={`assets/${f}.webp`} width={w} height={h} loading="lazy" alt={a}/></figure>)}
 </div></div></section>}
function Notas(){const r=useRef(null),ir=d=>r.current.scrollBy({left:d*r.current.firstChild.offsetWidth,behavior:'smooth'});
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target;s.classList.toggle('on',e.isIntersecting);e.isIntersecting?s.unpauseAnimations():s.pauseAnimations()}),{threshold:.2});r.current.querySelectorAll('svg.dr').forEach(d=>{[...d.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,40)));o.observe(d)});r.current.classList.add('mo');return()=>o.disconnect()},[]);
 return <section className="notas" id="notas"><header><h2>Bastidores</h2><p>O que aprendemos quando os sistemas entram em uso.</p><div className="setas"><button onClick={()=>ir(-1)} aria-label="Anterior">←</button><button onClick={()=>ir(1)} aria-label="Próximo">→</button></div></header>
 <div className="capas" ref={r}>{TEXTOS.map((t,i)=><a key={t.slug} className={'capa c'+i} href={`textos/${t.slug}.html`}><div className="arte" dangerouslySetInnerHTML={{__html:T[t.fig]}}/><h3>{t.titulo}</h3><p>{t.resumo}</p></a>)}</div></section>}
const NUM=[[458,'','mentorias em 2026'],[508,'','empresas atendidas'],[594,'','pessoas nas mentorias'],[4.95,'','nota média em 666 avaliações'],[279,'','aplicativos criados no Lovable'],[3.69,' mi','de linhas de código no Lovable']];
function Numeros(){return <section className="numeros" aria-label="Números"><p className="topo1"><b>Top 1%</b><span>entre todos que construíram no Lovable em 2026</span></p><dl>{NUM.map(([n,x,l])=><div key={l}><dt>{l}</dt><dd><CountUp to={n} suffix={x} duration={.9}/></dd></div>)}</dl></section>}
function Casa(){const s=useRef(null);useRolagem(s,(_,b)=>s.current.style.setProperty('--v',Math.max(0,Math.min(1,(innerHeight*.85-b.top)/(innerHeight*.75)))));
 return <section className="vertex" id="trajetoria" ref={s}><h2>Viver de IA</h2><div className="dupla"><p className="grande">É onde o Guilherme trabalha hoje, como mentor e desenvolvedor.</p><p>Antes vieram a engenharia, a indústria, um produto próprio de software e a consultoria de processos. É dessa mistura que sai o jeito de trabalhar: entender a operação, desenhar, construir e acompanhar o uso.</p></div>
 <ol className="linha">{VIDA.map(([a,t,x],i)=><li key={a} style={{'--k':i}}><time>{a}</time><h3>{t}</h3><p>{x}</p></li>)}</ol></section>}
export default function App(){const t=useRef(null);useEffect(()=>{let y=scrollY;const f=()=>{const n=scrollY;if(Math.abs(n-y)>6){t.current.classList.toggle('some',n>y&&n>120);y=n}};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);return <><header className="topo" ref={t}><a href="#inicio" className="marca" aria-label="Guilherme Barboza, Vertex, início"><Sig/><span>Vertex</span></a><nav aria-label="Seções"><a href="#sistemas">Sistemas</a><a href="#mentoria">Mentoria</a><a href="#notas">Bastidores</a><a href="#contato">Contato</a></nav></header>
 <main><Hero/><Areia/>
 <div className="faixa" aria-label="Integrações com que já trabalhamos"><ScrollVelocity velocity={45} numCopies={4} outlineAlternate texts={['TOTVS Protheus · SAP Business One · SAP S/4HANA · Omie · Bling · Conta Azul · Fluig · ','NF-e · CT-e · MDF-e · eSocial · SPED · Open Finance · CNAB · PIX · WhatsApp · DUIMP · ','Agentes de voz · Conciliação bancária · Aprovação por alçada · Robôs de portal · Busca em documentos · CRM · Supabase · ']}/></div>
 <Minis/><Mentoria/><Numeros/><Notas/><Casa/></main>
 <footer id="contato"><h2>Vamos conversar</h2><dl><div><dt>WhatsApp</dt><dd><a href="https://wa.me/5521920509475">+55 21 92050-9475</a></dd></div><div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/ghmbarboza">ghmbarboza</a></dd></div><div><dt>E-mail</dt><dd><a href="mailto:guilherme.barboza@vertexdevs.org">guilherme.barboza@vertexdevs.org</a></dd></div></dl><p className="via">Projetos e contratações são tratados pela <a href="https://viverdeia.ai">Viver de IA</a>.</p><div className="fim"><Sig/><p>Vertex Sistemas e Inteligência Artificial Ltda<br/>CNPJ 70.809.314/0001-15<br/>Florianópolis, SC<br/><button className="menos" onClick={()=>mov('0')}>Reduzir animações</button></p></div></footer><button className="mov" onClick={()=>mov('1')}>Ativar animações</button></>}
