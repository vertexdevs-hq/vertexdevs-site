import {useEffect,useRef,useState} from 'react';
import {T} from '../../ferramentas/figuras.mjs';
import {Topo,Pe} from './Comum.jsx';
// Para publicar um vídeo: preencher id com o código do YouTube. Sem id, aparece como "Em breve".
// texto: página do site sobre o mesmo assunto, enquanto o vídeo não sai.
export const CANAL='';
export const VIDEOS=[
 {id:'',t:'Da foto da nota ao documento emitido',x:'O caminho completo de um documento de transporte: a foto, a conferência, a aprovação e a emissão.',foto:'via-explicando'},
 {id:'',t:'Quando pedir confirmação não acrescenta segurança',x:'O operador explicou por que o clique a mais não ajudava.',fig:'confirmacao',texto:'confirmacao-humana'},
 {id:'',t:'Uma tela vazia pode significar três coisas',x:'Em dia, trabalhando ou impedido, e como mostrar a diferença.',fig:'tela',texto:'tela-vazia'},
 {id:'',t:'Doze alertas que nunca chegaram a existir',x:'O código estava certo e ninguém recebia nada.',fig:'alerta',texto:'alerta-que-nao-existia'},
 {id:'',t:'O texto estava certo, mas a voz disse outra palavra',x:'Por que ouvir a ligação, e não só ler a transcrição.',fig:'voz',texto:'texto-e-voz'},
 {id:'',t:'IA, código ou uma pessoa: como decidir',x:'Um processo do financeiro separado tarefa por tarefa.',foto:'via-quadro'},
 {id:'',t:'O que olhar antes de trocar de ERP',x:'As partes do trabalho que não estão no sistema atual.',foto:'via-ouvindo'}];
function Video({v,g}){const [toca,set]=useState(false);
 return <article className={(g?'vid g':'vid')+(v.foto?' cf':'')}><div className="tela">{toca?<iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`} title={v.t} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>:<>{v.foto?<img src={`assets/${v.foto}.webp`} alt="" loading={g?'eager':'lazy'}/>:<div className="arte" dangerouslySetInnerHTML={{__html:T[v.fig]}}/>}{v.id?<button onClick={()=>set(true)} aria-label={'Assistir: '+v.t}><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button>:<span className="breve">Em breve</span>}</>}</div>
 <h3>{v.t}</h3><p>{v.x}</p>{!v.id&&v.texto&&<a href={`textos/${v.texto}.html`}>Ler o texto</a>}</article>}
export default function Videos(){const r=useRef(null),[a,...o]=VIDEOS;
 useEffect(()=>{const ob=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target;s.classList.toggle('on',e.isIntersecting);e.isIntersecting?s.unpauseAnimations():s.pauseAnimations()}),{threshold:.2});r.current.querySelectorAll('svg.dr').forEach(d=>{[...d.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,40)));ob.observe(d)});r.current.classList.add('mo');return()=>ob.disconnect()},[]);
 return <><Topo casa="index.html" atual="Vídeos"/><main className="vids" ref={r}><header id="inicio"><h1>Vídeos</h1><p>No canal, vamos abrir os sistemas e mostrar como funcionam por dentro, o que deu errado e o que mudamos. {CANAL?<a href={CANAL}>Abrir o canal no YouTube</a>:'Estes são os primeiros temas.'}</p></header><Video v={a} g/><div className="grade">{o.map(v=><Video key={v.t} v={v}/>)}</div></main><Pe/></>}
