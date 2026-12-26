import {useRef} from 'react';
import {Topo,Pe} from './Comum.jsx';
import {useLaco,useRolagem} from './uso.js';
const on=(c,x='')=>`${x}${c?' on':''}`;
// cena 1: cada tarefa cai em quem deve cuidar dela
const TAREFAS=[[0,'Ler a foto da nota'],[1,'Calcular o imposto'],[2,'Aprovar o pagamento'],[0,'Entender o e-mail'],[1,'Conferir o CNPJ'],[2,'Negociar o atraso']];
function Triagem(){const [r,p]=useLaco(9,900);return <div className="cenap tri" ref={r} aria-hidden="true">{['IA','Código','Pessoa'].map((c,k)=><div key={c}><b>{c}</b>{TAREFAS.map(([a,t],i)=>a===k&&<span key={t} className={on(p>i)}>{t}</span>)}</div>)}</div>}
// cena 2: o agente prepara tudo e espera uma pessoa
function Clique(){const [r,p]=useLaco(9,850);return <div className="cenap cli" ref={r} aria-hidden="true"><ol>{['Pedido lido','Dados conferidos no cadastro','Documento preenchido'].map((t,i)=><li key={t} className={on(p>i)}><i/>{t}</li>)}</ol><div className={on(p>3,'pede')}><small>{p>6?'Emitido':'Aguardando uma pessoa'}</small><span className={on(p>6)}>Emitir</span><svg viewBox="0 0 24 24" className={on(p>4,'seta')}><path d="M4 2l15 11-7 1-4 7z"/></svg></div></div>}
// cena 3: o que vive fora do sistema
const FORA=[[14,16,'Planilha de prazos'],[86,16,'Grupo no WhatsApp'],[13,50,'E-mail com anexo'],[87,50,'Caderno do estoque'],[16,84,'Papel na gaveta'],[84,84,'Combinado verbal']];
function Fora(){const [r,p]=useLaco(9,800);return <div className="cenap fora" ref={r} aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">{FORA.map(([x,y],i)=><path key={i} className={on(p>i)} vectorEffect="non-scaling-stroke" d={`M${x} ${y}L50 50`}/>)}</svg><b>ERP</b>{FORA.map(([x,y,t],i)=><span key={t} className={on(p>i)} style={{left:x+'%',top:y+'%'}}>{t}</span>)}</div>}
const PALESTRAS=[
 ['O que cabe à IA, ao código e a uma pessoa','Nem toda tarefa pede IA. Mostramos como separar o que exige interpretação, o que precisa dar sempre o mesmo resultado e o que envolve responsabilidade, com exemplos do financeiro, do fiscal e do atendimento.','Diretores, gestores e equipes que estão começando',Triagem],
 ['Até onde deixar um agente agir sozinho','Um agente que lê, confere e preenche já resolve boa parte do trabalho. A discussão é quem aprova, o que fica registrado e quando pedir confirmação só atrapalha. Contamos casos em que acertamos e em que voltamos atrás.','Operações, tecnologia, jurídico e controles internos',Clique],
 ['O que acontece fora do ERP','Planilhas, mensagens e combinados sustentam processos que o sistema não enxerga. Falamos de como encontrar essas partes, decidir o que merece virar sistema e onde a IA ajuda a ligar as pontas.','Indústria, transporte, varejo e quem vai trocar de sistema',Fora]];
const OFICINAS=[
 ['Do processo ao protótipo','1 dia','O grupo traz um processo real, desenha as etapas e as exceções e termina o dia com uma primeira versão funcionando.'],
 ['Atendimento por WhatsApp e voz','4 horas','Roteiro, limites e passagem para uma pessoa. Cada grupo monta um agente e testa com conversas difíceis.'],
 ['Documentos que viram dados','4 horas','Notas, contratos e comprovantes lidos por IA, com as conferências que impedem um dado errado de seguir adiante.']];
const HACK=[['Antes','Escolha dos problemas','Conversamos com as áreas e escolhemos processos que cabem em dois dias.'],['Dia 1, manhã','Desenho','Quem faz o trabalho explica o caso, e as equipes definem o que será construído.'],['Dia 1, tarde','Construção','Equipes mistas, de negócio e tecnologia, com mentoria em cada mesa.'],['Dia 2, manhã','Teste com quem usa','A solução passa por casos reais e pelas exceções que costumam derrubá-la.'],['Dia 2, tarde','Apresentação','Cada equipe mostra o que funciona, o que falta e se vale continuar.']];
const CURSOS=[
 ['IA para quem decide','4 horas','O que pedir, o que medir e como avaliar uma proposta com IA antes de contratar ou construir.'],
 ['IA no financeiro','8 horas, em 2 encontros','Conciliação, contas a pagar, cobrança e fechamento, com a conferência de cada número.'],
 ['Construir sistemas com Lovable e Claude','12 horas, em 4 encontros','Do banco de dados à publicação, com acesso por perfil, testes e cuidados com dados de clientes.'],
 ['Capacitação para equipes','Formato sob medida','Partimos dos processos da empresa, treinamos a turma neles e acompanhamos as primeiras semanas de uso.']];
function Hack(){const s=useRef(null);useRolagem(s,(_,b)=>s.current.style.setProperty('--v',Math.max(0,Math.min(1,(innerHeight*.8-b.top)/b.height))));
 return <section className="hack" id="hackathon" ref={s}><header><h2>Hackathon</h2><p>Dois dias dentro da empresa, com gente do negócio e da tecnologia na mesma mesa, para sair com soluções testadas em problemas dela.</p></header><ol>{HACK.map(([q,t,x],i)=><li key={q} style={{'--i':i}}><small>{q}</small><h3>{t}</h3><p>{x}</p></li>)}</ol></section>}
export default function Palestras(){return <><Topo casa="index.html" atual="Palestras"/><main className="pal">
 <section className="abrep" id="inicio"><div><h1>Palestras<br/>e cursos</h1><p>Levamos para o palco e para a sala de aula o que aprendemos construindo sistemas com IA dentro da operação. Presencial ou on-line, com exemplos da área de quem está ouvindo.</p><nav aria-label="Nesta página">{[['palestras','Palestras'],['workshops','Workshops'],['hackathon','Hackathon'],['cursos','Cursos']].map(([h,n])=><a key={h} href={'#'+h}>{n}</a>)}</nav></div><img src="assets/via-falando.webp" width="1000" height="1260" fetchPriority="high" alt="Guilherme Barboza explicando uma ideia no escritório"/></section>
 <section className="temas" id="palestras"><header><h2>Palestras</h2><p>De 40 a 60 minutos, com tempo para perguntas.</p></header>{PALESTRAS.map(([t,x,q,F])=><article key={t}><div><h3>{t}</h3><p>{x}</p><dl><dt>Para quem</dt><dd>{q}</dd></dl></div><F/></article>)}</section>
 <section className="ofic" id="workshops"><header><h2>Workshops</h2><p>Turmas pequenas, com computador aberto e um caso de verdade.</p></header><ul>{OFICINAS.map(([t,d,x])=><li key={t}><h3>{t}</h3><p>{x}</p><span>{d}</span></li>)}</ul></section>
 <Hack/>
 <section className="curs" id="cursos"><header><h2>Cursos curtos e capacitações</h2></header><ul>{CURSOS.map(([t,d,x])=><li key={t}><span>{d}</span><h3>{t}</h3><p>{x}</p></li>)}</ul></section>
 </main><Pe/></>}
