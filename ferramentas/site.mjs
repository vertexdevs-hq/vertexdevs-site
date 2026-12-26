// Gera o index.html. Os desenhos são SVG calculados aqui; a página funciona sem JavaScript.
import fs from 'fs';
const old=fs.readFileSync('index.html','utf8');
const sig=fs.readFileSync('assets/assinatura.svg','utf8').replace(/<\?xml.*?\?>/,'').trim();
const f=n=>+n.toFixed(1);
function draw(w,h,fn,cls=''){let o='';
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
  x:(x,y,r=5)=>{g.l(x-r,y,x+r,y);g.l(x,y-r,x,y+r)},
  t:(x,y,s,an='middle')=>{o+=`<text x="${x}" y="${y}" text-anchor="${an}">${s}</text>`}};
 fn(g);return `<svg class="dr ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${o}</svg>`}
const doc=(g,x,y,w=30,h=38,n=3)=>{g.poly([[x,y],[x+w-9,y],[x+w,y+9],[x+w,y+h],[x,y+h]]);g.poly([[x+w-9,y],[x+w-9,y+9],[x+w,y+9]],false);for(let i=0;i<n;i++)g.l(x+6,y+15+i*7,x+w-(i==n-1?13:6),y+15+i*7)};

const D={
 processo:draw(280,190,g=>{g.dia(140,100,132,82,1);g.box(62,82,30,16,9);g.box(136,46,30,16,9);g.box(142,124,30,16,9);g.box(222,88,30,16,9);g.a(84,70,113,59);g.a(82,97,117,117);g.a(166,60,199,76);g.a(172,117,199,103);g.a(140,68,141,104,1);g.x(140,18);g.x(272,100)}),
 sistema:draw(280,190,g=>{g.dia(128,128,104,54,1);g.box(128,116,62,32,10);g.box(128,84,46,24,14);g.box(128,50,30,16,14);g.l(24,128,24,60,1);g.l(232,128,232,60,1);g.dim(254,34,254,158);g.l(160,34,262,34,1);g.l(190,158,262,158,1);g.x(24,54);g.x(128,186,4)}),
 ia:draw(280,190,g=>{const P=[[30,30],[52,58],[26,84],[58,104],[34,132],[60,152],[74,26],[78,80],[82,128]];P.forEach(([x,y],i)=>g.c(x,y,3+i%3));[[56,58],[83,80],[86,128]].forEach(([x,y])=>g.a(x,y,120,92+(y-92)*.25,1));g.box(154,84,32,18,22);g.a(188,92,214,92);g.r(220,64,38,56);[76,86,96,106].forEach((y,i)=>g.l(227,y,i%2?243:251,y));g.dim(122,150,186,150);g.x(154,40);g.l(154,46,154,64,1)}),
 mentoria:draw(620,194,g=>{g.l(0,120,620,120,1);
  g.c(62,120,38,0,1);[[48,108],[70,102],[56,128],[78,124],[64,140]].forEach(([x,y])=>g.c(x,y,3.4));
  g.r(182,82,76,76);[[194,96],[194,116],[194,136],[226,106],[226,128]].forEach(([x,y],i)=>i==3?(g.l(x,y,x+20,y+10),g.l(x+20,y,x,y+10)):g.r(x,y,20,9));
  g.dia(378,120,44,44);g.dia(378,120,27,27,1);g.c(378,120,4);
  g.c(536,120,38,0,1);g.poly([[519,121],[531,133],[554,107]],false);
  g.a(104,120,176,120);g.a(262,120,330,120);g.a(426,120,494,120);
  g.dim(24,186,574,186);g.x(220,40);g.x(536,40);g.l(220,46,220,78,1);g.l(536,46,536,78,1)}),
 p1:draw(420,110,g=>{g.r(20,20,40,68);g.r(27,34,26,30);g.c(40,49,6);g.c(40,77,3.5);g.a(72,54,118,54);g.c(146,54,22);g.poly([[136,55],[143,62],[157,46]],false);g.a(176,54,222,54);[0,9,18].forEach(k=>g.poly([[236+k,26+k*.6],[264+k,26+k*.6],[264+k,66+k*.6],[236+k,66+k*.6]],k==18));g.a(296,54,342,54);g.box(374,46,24,13,18);g.dim(20,102,398,102)}),
 p2:draw(420,110,g=>{doc(g,20,34);g.a(60,53,98,53);g.dia(130,53,26,26);g.t(130,57,'1');g.a(160,53,190,53);g.dia(222,53,26,26);g.t(222,57,'2');g.a(252,53,290,53);[0,14,28].forEach(k=>{g.p(`M304 ${30+k}a26 8 0 0 0 52 0`)});g.p('M304 30a26 8 0 1 1 52 0a26 8 0 1 1-52 0');g.l(304,30,304,72);g.l(356,30,356,72);g.p('M304 72a26 8 0 0 0 52 0');g.a(362,53,400,53,1);g.dim(20,102,400,102)}),
 p3:draw(420,110,g=>{g.dia(210,72,160,32,1);g.box(100,52,26,14,16);g.box(180,34,26,14,26);g.box(250,60,30,16,14);g.box(326,44,26,14,20);g.l(122,58,158,46);g.l(202,56,226,64);g.l(280,66,302,56);g.l(204,38,302,46,1);g.x(40,72);g.x(380,72)}),
 p4:draw(420,110,g=>{g.l(20,86,400,86);[34,52,44,66,58,72].forEach((h,i)=>g.r(36+i*34,86-h,18,h));g.poly([[45,44],[79,28],[113,36],[147,16],[181,22],[215,10]],false,1);g.a(256,54,296,54);g.c(326,54,22);g.poly([[316,55],[323,62],[337,46]],false);g.a(354,54,396,54,1);g.dim(36,102,232,102)}),
 p5:draw(420,110,g=>{g.p('M46 20L76 30V54C76 74 62 86 46 92C30 86 16 74 16 54V30Z');g.poly([[34,56],[43,65],[60,46]],false);g.a(88,56,136,56);g.r(148,24,72,64);g.l(148,38,220,38);[50,62,74].forEach(y=>g.l(158,y,y==62?196:210,y));g.r(232,24,72,64,1);g.l(232,38,304,38,1);[50,62,74].forEach(y=>g.l(242,y,y==62?280:294,y,1));g.a(316,56,358,56);doc(g,370,36)}),
 p6:draw(420,110,g=>{g.l(16,56,196,56,1);for(let i=0;i<22;i++){const h=6+30*Math.abs(Math.sin(i*.75)*Math.cos(i*.21));g.l(22+i*8,56-h,22+i*8,56+h)}g.a(206,56,250,56);g.r(264,24,72,64);g.l(264,40,336,40);[282,300,318].forEach(x=>g.l(x,40,x,88));g.l(264,56,336,56);g.l(264,72,336,72);g.c(309,64,5);g.a(346,56,394,56,1)})
};
const cross='<i class="x l"></i><i class="x r"></i>';
const head=old.slice(0,old.indexOf('<body')).replace(/<script type="application\/ld\+json">/,m=>m).replace(/\s*<link rel="preload"[^>]*(webp|mono)[^>]*>/g,'').replaceAll('Guilherme Barboza, mentor e desenvolvedor na Viver de IA. Processos, sistemas de gestão e IA aplicada.','Guilherme Barboza, engenheiro, mentor e desenvolvedor. Processos, sistemas de gestão e IA aplicada.').replace('"jobTitle":"Mentor e desenvolvedor"','"jobTitle":"Engenheiro, mentor e desenvolvedor"').replace('</head>','  <link rel="preload" as="image" href="assets/gb-hero.webp" />\n</head>');
const P=[['Documentos fiscais de transporte','O motorista envia a foto da nota pelo WhatsApp, o operador aprova e o sistema emite CT-e, CIOT e MDF-e na SEFAZ. Foram 1.398 documentos em três meses.','p1'],
['Compras com integração ao SAP','Portal em sete etapas, da requisição ao contas a pagar, com alçadas por valor. A escrita no SAP Business One foi validada no ambiente do cliente.','p2'],
['ERP de um grupo de franquias','Reconstrução do sistema de um grupo com várias empresas: vendas, estoque, fiscal, financeiro e resultado consolidado.','p3'],
['Finance AI, ERP financeiro da Viver de IA','Resultado, conciliação, cobrança e fiscal para grupos com até seis CNPJs. Os agentes preparam e uma pessoa aprova.','p4'],
['Plataforma de uma corretora de seguros','Atendimento no WhatsApp, CRM e financeiro no mesmo lugar, com um robô que espelha o sistema da rede de corretoras.','p5'],
['Atendimento por voz e WhatsApp','Um agente liga para interessados em carros, tira dúvidas e marca visita ao stand, com registro no CRM. Em uso em Portugal.','p6']];
const T=[['2013 a 2018','Engenharia, UNIPAMPA','Base em modelagem, medição e controle de processos.'],['2018 a 2019','Engenheiro consultor','Responsável técnico, com registro no CREA, na indústria metalmecânica.'],['2019 a 2025','Fundador de SaaS','Produto, tecnologia e operação comercial de um SaaS de energia.'],['2021 a 2026','Consultor de processos','Projetos estaduais e nacionais para indústrias, Sistema S e FIESC.'],['2026 a hoje','Mentor, Viver de IA','Sistemas de gestão e de processos com IA.']];
const I=[['Fiscal','NF-e, NFC-e, NFS-e Nacional, CT-e, MDF-e, eSocial, EFD-Reinf, SPED, CBS e IBS'],['ERPs','TOTVS Protheus, TOTVS RM, Fluig, SAP Business One, SAP S/4HANA, Omie, Bling, Conta Azul'],['Bancos e pagamentos','Open Finance, CNAB 240 e 400, OFX, PIX, boleto, Asaas, Stripe'],['Comércio exterior','Portal Único Siscomex, DUIMP, Catálogo de Produtos, LPCO, classificação NCM']];
const wa='https://wa.me/5521920509475';
const body=`<body>
<div class="sheet"><div class="grid" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
<header class="top"><a class="brand" href="#inicio" aria-label="Guilherme Barboza, Vertex">${sig}<span>Vertex</span></a>
<nav aria-label="Seções"><a href="#trabalho">Como trabalho</a><a href="#mentoria">Mentoria</a><a href="#projetos">Projetos</a><a href="#sobre">Trajetória</a><a href="#contato">Contato</a></nav></header>
<main id="inicio">
<section class="hero">${cross}
 <div class="lines" aria-hidden="true">${draw(760,760,g=>{g.c(400,400,330);g.c(400,400,214,1);g.l(400,0,400,760,1);g.l(0,400,760,400,1);g.l(40,136,760,136,1);g.l(110,760,560,0,1);g.x(400,400,9);g.x(70,400,6);g.x(730,400,6);g.dim(716,136,716,400);g.dim(70,52,400,52);g.l(70,52,70,392,1)},'hl')}</div>
 <img class="me" src="assets/gb-hero.webp" width="798" height="1341" fetchpriority="high" alt="Guilherme Barboza em pé, de braços cruzados, sorrindo" />
 <div class="copy"><h1>Guilherme<br>Barboza</h1><p class="role">Engenheiro, mentor<br>e desenvolvedor</p>
 <p class="lead">Trabalho com processos e sistemas de gestão, principalmente os que têm muita regra e muita exceção. São mais de dez anos entre engenharia, consultoria e software. Hoje sou mentor na Viver de IA.</p>
 <a class="go" href="${wa}">Falar no WhatsApp<b></b></a></div>
</section>

<section id="trabalho" class="band">${cross}
 <h2>Começo pela operação. <span>O sistema vem depois de entender como o trabalho é feito hoje, incluindo as planilhas e os combinados que ficam fora dele.</span></h2>
 <div class="three">
 ${[['processo','Processo','Acompanho quem executa, levanto regras e exceções e identifico onde o trabalho trava. Às vezes a mudança necessária é só na ordem das etapas.'],['sistema','Sistema','Trabalho com ERP, financeiro, compras, atendimento e as integrações com o que a empresa já usa. Cálculo e regra fiscal ficam em código.'],['ia','IA','Uso onde há volume e interpretação, como ler documentos e responder perguntas. As decisões que envolvem responsabilidade continuam com uma pessoa.']].map(([k,t,x])=>`<article>${D[k]}<h3>${t}</h3><p>${x}</p></article>`).join('\n ')}
 </div>
</section>

<section id="mentoria" class="band ment">${cross}
 <div class="mt"><h2>Mentoria. <span>Construir junto, com o caso real na mesa.</span></h2>
 <p>Na Viver de IA, acompanho empresas que estão levando IA para dentro da operação. A conversa parte do processo delas.</p>
 <p>Como também desenvolvo, olho o sistema, o banco de dados e o código junto com a equipe, e ajudo a decidir o que precisa de IA e o que se resolve de um jeito mais simples.</p></div>
 <div class="scene"><div class="flow">${D.mentoria}<ol><li>Como é hoje</li><li>O que atrapalha</li><li>O que vem primeiro</li><li>Em uso</li></ol></div><img src="assets/gb-mentoria.webp" width="947" height="975" loading="lazy" alt="Guilherme explicando, com a mão aberta em direção ao diagrama" /></div>
 <dl class="nums"><div><dt>mentorias com empresários e equipes</dt><dd>300+</dd></div><div><dt>nota média nas mentorias</dt><dd>4,95</dd></div><div><dt>avaliações recebidas</dt><dd>650+</dd></div></dl>
</section>

<section id="projetos" class="band">${cross}
 <h2>Projetos. <span>Sistemas de gestão que desenhei e construí, em setores diferentes.</span></h2>
 <div class="rows">
 ${P.map(([t,x,k],i)=>`<article><b class="n">${String(i+1).padStart(2,'0')}</b><div><h3>${t}</h3><p>${x}</p></div>${D[k]}</article>`).join('\n ')}
 </div>
 <h3 class="sub">Integrações com que já trabalhei</h3>
 <dl class="spec">${I.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
</section>

<section id="sobre" class="band traj">${cross}
 <img src="assets/gb-sobre.webp" width="683" height="1342" loading="lazy" alt="Guilherme em pé, com a mão no bolso, olhando para o lado" />
 <div><h2>Trajetória. <span>Cheguei ao software pela operação.</span></h2>
 <p class="intro">Quando alguém traz um pedido de sistema, procuro primeiro entender o que as pessoas fazem, por que fazem daquele jeito e o que acontece quando algo sai do previsto. Esse hábito vem da engenharia e da consultoria.</p>
 <ol class="time">${T.map(([d,t,x])=>`<li><time>${d}</time><div><h3>${t}</h3><p>${x}</p></div></li>`).join('')}</ol></div>
</section>

<section id="contato" class="band cont">${cross}
 <div><h2>Contato. <span>Pode me chamar para conversar.</span></h2><p>Projetos e contratações são tratados pela <a href="https://viverdeia.ai">Viver de IA</a>.</p></div>
 <dl class="spec one"><div><dt>WhatsApp</dt><dd><a href="${wa}">+55 21 92050-9475</a></dd></div><div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/ghmbarboza">ghmbarboza</a></dd></div><div><dt>E-mail</dt><dd><a href="mailto:guilherme.barboza@vertexdevs.org">guilherme.barboza@vertexdevs.org</a></dd></div></dl>
</section>
</main>
<footer>${cross}<p>Vertex Sistemas e Inteligência Artificial Ltda<br>CNPJ 70.809.314/0001-15<br>Florianópolis, SC</p>${sig}</footer>
</div>
<script>(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window))return;document.documentElement.classList.add('mo');const o=new IntersectionObserver(e=>e.forEach(i=>{if(i.isIntersecting){i.target.classList.add('on');o.unobserve(i.target)}}),{threshold:.2});document.querySelectorAll('.dr').forEach(d=>{[...d.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,40)));o.observe(d)})})()</script>
</body>
</html>
`;
fs.writeFileSync('index.html',head+body);
