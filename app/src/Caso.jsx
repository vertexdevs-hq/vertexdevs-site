import {useRef} from 'react';
import CountUp from './rb/CountUp.jsx';
import {Topo,Pe} from './Comum.jsx';
import {useLaco,useRolagem} from './uso.js';
import {CASOS} from './casos.js';
import {TEXTOS} from '../../ferramentas/textos.mjs';
const on=(c,x='')=>`${x}${c?' on':''}`;
// CT-e e MDF-e não quebram no hífen
const tx=s=>s.split(/(CT-e|MDF-e)/).map((p,i)=>i%2?<span key={i} className="junto">{p}</span>:p);
// aberturas: o caminho inteiro, etapa por etapa
const ROTA=[['Foto da nota','motorista'],['Leitura e conferência','sistema'],['Aprovação','operador'],['CT-e','robô'],['CIOT','robô'],['MDF-e','robô'],['PDF no grupo','motorista']];
function Rota(){const [r,p]=useLaco(10,800);return <ol className="rota" ref={r} aria-hidden="true">{ROTA.map(([t,q],i)=><li key={t} className={on(p>=i,q==='operador'?'gente':'')}><i/><b>{t}</b><span>{q}</span></li>)}</ol>}
const ETAPAS=['Requisição','Aprovação','Cotação','Aprovação da cotação','Pedido no SAP','Recebimento','Contas a pagar'];
// o recebimento diverge uma vez, volta para a cotação e segue até o fim
const PASSEIO=[0,1,2,3,4,5,2,3,4,5,6,6];
function Etapas(){const [r,k]=useLaco(PASSEIO.length,800),p=PASSEIO[k];return <ol className="rota volta" ref={r} aria-hidden="true">{ETAPAS.map((t,i)=><li key={t} className={on(p>=i)}><i/><b>{t}</b></li>)}<li className={on(k===5||k===6,'arco')}><em>divergência</em></li></ol>}
// o que deu errado
function Protocolo(){const [r,p]=useLaco(8,900);return <div className="cenap prot" ref={r} aria-hidden="true"><div className="papel1"><b>CT-e</b><dl><div className={on(p>0)}><dt>Número</dt><dd>{p>0?'000.123':''}</dd></div><div className={on(p>4)}><dt>Autorização</dt><dd>{p>4?'recebida':p>1?'aguardando a SEFAZ':''}</dd></div></dl></div><div className={on(p>5,'libera')}>{p>5?'Enviado ao motorista':'Entrega retida'}</div></div>}
function Sessao(){const [r,p]=useLaco(9,800);return <div className="cenap sess" ref={r} aria-hidden="true">{[['Antes',1],['Depois',0]].map(([n,cai])=><div key={n} className="pista"><small>{n}</small><div className="trk"><b className={on(cai&&p>4,'barra'+(cai?' cai':''))} style={{'--x':Math.min(p,cai?4:8)/8}}/><i className={on(cai?p>=4:p>=8)} style={{left:cai?'50%':'100%'}}/></div><p><span>{cai&&p>4?'sessão encerrada':p>=8?'emissão concluída':'robô emitindo'}</span><span className={on(cai?p>=4:p>=8)}>{cai?'rotina entra':'rotina espera e entra'}</span></p></div>)}</div>}
function Cancelado(){const [r,p]=useLaco(8,850);return <div className="cenap canc" ref={r} aria-hidden="true"><ul>{[1,2,3,4].map(i=><li key={i} className={on(p>=i)}><span>Tentativa {i}</span><small>{p>=i?'recusada':''}</small></li>)}</ul><div className={on(p>5,'fimc')}><b>Cancelado</b><span>a retomada para aqui</span></div></div>}
const CMP=[['Valor total','presente','ausente'],['Pedido','chave interna','número'],['Testes','25 aprovados','8 de 10 reprovados']];
function Mock(){const [r,p]=useLaco(8,850);return <div className="cenap mock" ref={r} aria-hidden="true"><div className="cab"><span/><b>Imaginada</b><b>Real</b></div>{CMP.map(([c,a,b],i)=><div key={c} className={on(p>i,a!==b?'dif':'')}><span>{c}</span><i>{a}</i><i>{p>i?b:''}</i></div>)}</div>}
function Rede(){const [r,p]=useLaco(9,800);return <div className="cenap redec" ref={r} aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">{[14,34,54].map((y,i)=><path key={y} className={on(p>i)} vectorEffect="non-scaling-stroke" d={`M24 ${y}L58 ${y}`}/>)}<path className={on(p>4,'boa')} vectorEffect="non-scaling-stroke" d="M24 82L78 82L78 58"/></svg>{[14,34,54].map((y,i)=><span key={y} className={on(p>i)} style={{top:y+'%'}}>endereço {i+1}</span>)}<span className={on(p>4,'fixo')} style={{top:'82%'}}>endereço fixo</span><em className={on(p>5)}/><b className={on(p>5)}>SAP</b></div>}
function Tela(){const [r,p]=useLaco(8,900),n=p>2&&p<6;return <div className="cenap telas" ref={r} aria-hidden="true"><div className={on(n,'mold')}><nav>{[0,1,2,3].map(i=><i key={i}/>)}</nav><div><u/><u/><u/><u/></div></div><p>{n?'Versão que propusemos':p>5?'A anterior, de volta':'Tela que a equipe usava'}</p></div>}
const CENAS={rota:Rota,etapas:Etapas,protocolo:Protocolo,sessao:Sessao,cancelado:Cancelado,mock:Mock,rede:Rede,tela:Tela};
function Mudou({l}){const s=useRef(null);useRolagem(s,(_,b)=>s.current.style.setProperty('--v',Math.max(0,Math.min(1,(innerHeight*.8-b.top)/b.height))));
 return <section className="mudou" ref={s}><h2>O que mudou</h2><ul>{l.map(([t,a,d,x],i)=><li key={t} style={{'--i':i,'--n':l.length}}><h3>{t}</h3><p className="era"><small>Antes</small>{a}</p><p><small>Depois</small>{d}{x&&<> <a href={`textos/${x}.html`}>Ler o texto sobre isso</a></>}</p></li>)}</ul></section>}
export default function Caso({n}){const c=CASOS[n],A=CENAS[c.cena],[f,w,h,alt,foco]=c.foto,q=CASOS[c.prox],T=TEXTOS.filter(t=>c.textos.includes(t.slug)),[dn,dt]=c.destaque;
 return <><Topo casa="index.html"/><main className="caso">
 <section className="abrec" id="inicio"><div><h1>{c.titulo}</h1><p>{c.resumo}</p></div><A/></section>
 <section className="ctx"><img src={`assets/${f}.webp`} width={w} height={h} alt={alt} loading="lazy" style={foco&&{'--foco':foco}}/><div><h2>Contexto</h2>{c.contexto.map(x=><p key={x}>{tx(x)}</p>)}</div></section>
 <section className="limites"><h2>Restrições</h2><ul>{c.limites.map(([t,x])=><li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ul></section>
 <section className="temas"><h2>O que deu errado</h2><p className="ilus">As figuras são ilustrativas.</p>{c.erros.map(e=>{const C=CENAS[e.cena];return <article key={e.t}><div><h3>{e.t}</h3>{e.x.map(x=><p key={x}>{x}</p>)}</div><C/></article>})}</section>
 <Mudou l={c.mudancas}/>
 <section className="result"><h2>Resultado registrado</h2><p className="maior"><b>{typeof dn==='number'?<CountUp to={dn} separator="." duration={.9}/>:dn}</b><span>{dt}</span></p><dl>{c.numeros.map(([v,s,l])=><div key={l}><dt>{l}</dt><dd>{typeof v==='number'?<CountUp to={v} suffix={s} duration={.9}/>:v}</dd></div>)}</dl><p className="obs">{c.nota}</p></section>
 {T.length>0&&<section className="leia"><h2>Leia também</h2><ul>{T.map(t=><li key={t.slug}><a href={`textos/${t.slug}.html`}><h3>{t.titulo}</h3><p>{t.resumo}</p></a></li>)}</ul></section>}
 <a className="outro" href={c.prox+'.html'}><span>Outro caso</span><b>{q.titulo}</b><i aria-hidden="true">→</i></a>
 </main><Pe/></>}
