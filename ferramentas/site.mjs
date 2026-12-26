// Gera index.html, textos/*.html e feed.xml. A página funciona sem JavaScript.
// Rodar: node ferramentas/site.mjs
import fs from 'fs';
import {draw} from './desenho.mjs';
import {D,T} from './figuras.mjs';
import {TEXTOS} from './textos.mjs';
const SITE='https://vertexdevs.org/',MES='Dezembro de 2026',MESISO='2026-12';
const sig=fs.readFileSync('assets/assinatura.svg','utf8').replace(/<\?xml.*?\?>/,'').trim().replace('fill="#08090a"','fill="currentColor"');
const cross='<i class="x l"></i><i class="x r"></i>',grid=`<div class="grid" aria-hidden="true">${'<i></i>'.repeat(12)}</div>`;
const min=t=>Math.max(2,Math.round(t.corpo.replace(/<[^>]+>/g,' ').split(/\s+/).length/190));
const P=[['Documentos fiscais de transporte','O motorista envia a foto da nota pelo WhatsApp, o operador aprova e o sistema emite CT-e, CIOT e MDF-e na SEFAZ. Foram 1.398 documentos em três meses.','p1'],
['Compras com integração ao SAP','Portal em sete etapas, da requisição ao contas a pagar, com alçadas por valor. A escrita no SAP Business One foi validada no ambiente do cliente.','p2'],
['ERP de um grupo de franquias','Reconstrução do sistema de um grupo com várias empresas: vendas, estoque, fiscal, financeiro e resultado consolidado.','p3'],
['Finance AI, ERP financeiro da Viver de IA','Resultado, conciliação, cobrança e fiscal para grupos com até seis CNPJs. Os agentes preparam e uma pessoa aprova.','p4'],
['Plataforma de uma corretora de seguros','Atendimento no WhatsApp, CRM e financeiro no mesmo lugar, com um robô que espelha o sistema da rede de corretoras.','p5'],
['Atendimento por voz e WhatsApp','Um agente liga para interessados em carros, tira dúvidas e marca visita ao stand, com registro no CRM. Em uso em Portugal.','p6']];
const VIDA=[['2013 a 2018','Engenharia, UNIPAMPA','Base em modelagem, medição e controle de processos.'],['2018 a 2019','Engenheiro consultor','Responsável técnico, com registro no CREA, na indústria metalmecânica.'],['2019 a 2025','Fundador de SaaS','Produto, tecnologia e operação comercial de um SaaS de energia.'],['2021 a 2026','Consultor de processos','Projetos estaduais e nacionais para indústrias, Sistema S e FIESC.'],['2026 a hoje','Mentor, Viver de IA','Sistemas de gestão e de processos com IA.']];
const I=[['Fiscal','NF-e, NFC-e, NFS-e Nacional, CT-e, MDF-e, eSocial, EFD-Reinf, SPED, CBS e IBS'],['ERPs','TOTVS Protheus, TOTVS RM, Fluig, SAP Business One, SAP S/4HANA, Omie, Bling, Conta Azul'],['Bancos e pagamentos','Open Finance, CNAB 240 e 400, OFX, PIX, boleto, Asaas, Stripe'],['Comércio exterior','Portal Único Siscomex, DUIMP, Catálogo de Produtos, LPCO, classificação NCM']];
const wa='https://wa.me/5521920509475';
const DESC='Guilherme Barboza, engenheiro, mentor e desenvolvedor. Textos sobre processos, sistemas de gestão e IA aplicada.';
const head=({r='',titulo,desc,url,ld,tipo='website'})=>`<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${titulo}</title>
  <meta name="description" content="${desc}" />
  <meta name="theme-color" content="#fafafa" />
  <link rel="canonical" href="${url}" />
  <link rel="icon" type="image/png" sizes="64x64" href="${r}assets/favicon-64.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="${r}assets/apple-touch-icon.png" />
  <link rel="alternate" type="application/rss+xml" title="Textos de Guilherme Barboza" href="${r}feed.xml" />
  <meta property="og:title" content="${titulo}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:image" content="${SITE}assets/og-image.jpg" />
  <meta property="og:url" content="${url}" />
  <meta property="og:type" content="${tipo}" />
  <link rel="preload" href="${r}assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${r}styles.css" />
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`;
const topo=r=>`<header class="top"><a class="brand" href="${r}index.html" aria-label="Guilherme Barboza, início">${sig}</a>
<nav aria-label="Seções"><a href="${r}index.html#textos">Textos</a><a href="${r}index.html#projetos">Projetos</a><a href="${r}index.html#sobre">Sobre</a><a href="${r}index.html#contato">Contato</a></nav></header>`;
const pe=`<footer>${cross}<p>Vertex Sistemas e Inteligência Artificial Ltda<br>CNPJ 70.809.314/0001-15<br>Florianópolis, SC</p>${sig}</footer>`;
const pessoa={'@type':'Person',name:'Guilherme Barboza',jobTitle:'Engenheiro, mentor e desenvolvedor',url:SITE,sameAs:['https://www.linkedin.com/in/ghmbarboza']};
const linhas=draw(760,760,g=>{g.c(400,400,330);g.raw('<circle class="d gira" cx="400" cy="400" r="214"/><circle class="d gira volta" cx="400" cy="400" r="286"/>');g.l(400,0,400,760,1);g.l(0,400,760,400,1);g.l(40,136,760,136,1);g.l(110,760,560,0,1);g.x(400,400,9);g.x(70,400,6);g.x(730,400,6);g.dim(716,136,716,400);g.dim(70,52,400,52);g.l(70,52,70,392,1);g.go('M400 70A330 330 0 1 1 399 70',26,0,3.5);g.go('M400 186A214 214 0 1 0 401 186',19,0,2.5)},'hl');

const inicio=head({titulo:'Guilherme Barboza',desc:DESC,url:SITE,ld:{'@context':'https://schema.org',...pessoa}})+`
<body>
<div class="sheet">${grid}
${topo('')}
<main id="inicio">
<section class="hero">${cross}
 <div class="lines" aria-hidden="true">${linhas}</div>
 <i class="mira v" aria-hidden="true"></i><i class="mira h" aria-hidden="true"></i>
 <img class="me" src="assets/gb-hero.webp" width="798" height="1341" fetchpriority="high" alt="Guilherme Barboza em pé, de braços cruzados, sorrindo" />
 <div class="copy"><h1 aria-label="Guilherme Barboza"><span aria-hidden="true"><b>Guilherme</b></span><span aria-hidden="true"><b>Barboza</b></span></h1><p class="role">Engenheiro, mentor<br>e desenvolvedor</p>
 <p class="lead">Trabalho com processos e sistemas de gestão, principalmente os que têm muita regra e muita exceção. Aqui escrevo sobre o que aprendo quando eles entram em uso.</p></div>
</section>

<section id="textos" class="band inv">${cross}
 <div class="abre"><h2>Textos</h2><img src="assets/gb-textos.webp" width="871" height="987" loading="lazy" alt="Guilherme Barboza de camisa branca, explicando algo com a mão" /></div>
 <div class="posts">
 ${TEXTOS.map(t=>`<a class="post" href="textos/${t.slug}.html"><div><h3>${t.titulo}</h3><p>${t.resumo}</p><small>${min(t)} min de leitura</small></div>${T[t.fig]}</a>`).join('\n ')}
 </div>
</section>

<section id="trabalho" class="band">${cross}
 <h2>Começo pela operação. <span>O sistema vem depois de entender como o trabalho é feito hoje, incluindo as planilhas e os combinados que ficam fora dele.</span></h2>
 <div class="three">
 ${[['processo','Processo','Acompanho quem executa, levanto regras e exceções e identifico onde o trabalho trava. Às vezes a mudança necessária é só na ordem das etapas.'],['sistema','Sistema','Trabalho com ERP, financeiro, compras, atendimento e as integrações com o que a empresa já usa. Cálculo e regra fiscal ficam em código.'],['ia','IA','Uso onde há volume e interpretação, como ler documentos e responder perguntas. As decisões que envolvem responsabilidade continuam com uma pessoa.']].map(([k,t,x])=>`<article>${D[k]}<h3>${t}</h3><p>${x}</p></article>`).join('\n ')}
 </div>
</section>

<section id="projetos" class="band">${cross}
 <h2>Projetos. <span>Sistemas de gestão que desenhei e construí, em setores diferentes.</span></h2>
 <div class="rows">
 ${P.map(([t,x,k])=>`<article><div><h3>${t}</h3><p>${x}</p></div>${D[k]}</article>`).join('\n ')}
 </div>
 <h3 class="sub">Integrações com que já trabalhei</h3>
 <dl class="spec">${I.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
</section>

<section id="sobre" class="band traj">${cross}
 <div class="quem"><h2>Sobre. <span>Cheguei ao software pela operação.</span></h2>
 <p class="intro">Quando alguém traz um pedido de sistema, procuro primeiro entender o que as pessoas fazem, por que fazem daquele jeito e o que acontece quando algo sai do previsto. Esse hábito vem da engenharia e da consultoria.</p>
 <p class="intro">Hoje sou mentor na Viver de IA, onde já fiz mais de 300 mentorias com empresários e equipes. A conversa parte do processo da empresa e, como também desenvolvo, muitas vezes termina com o sistema, o banco de dados e o código abertos na mesa.</p></div>
 <div class="foto"><img src="assets/gb-sobre.webp" width="801" height="1322" loading="lazy" alt="Guilherme Barboza de braços cruzados, olhando para o lado" /></div>
 <ol class="time">${VIDA.map(([d,t,x])=>`<li><time>${d}</time><div><h3>${t}</h3><p>${x}</p></div></li>`).join('')}</ol>
</section>

<section id="contato" class="band cont">${cross}
 <div><h2>Contato. <span>Se um texto lembrou um problema seu, me escreva.</span></h2><p>Projetos e contratações são tratados pela <a href="https://viverdeia.ai">Viver de IA</a>.</p></div>
 <dl class="spec one"><div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/ghmbarboza">ghmbarboza</a></dd></div><div><dt>WhatsApp</dt><dd><a href="${wa}">+55 21 92050-9475</a></dd></div><div><dt>E-mail</dt><dd><a href="mailto:guilherme.barboza@vertexdevs.org">guilherme.barboza@vertexdevs.org</a></dd></div></dl>
</section>
</main>
${pe}
</div>
<script src="site.js"></script>
</body>
</html>
`;
fs.writeFileSync('index.html',inicio);

const ancora=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
fs.mkdirSync('textos',{recursive:true});
TEXTOS.forEach((t,i)=>{const n=TEXTOS[(i+1)%TEXTOS.length],hs=[];
 const corpo=t.corpo.replace(/<h2>(.*?)<\/h2>/g,(_,h)=>{hs.push(h);return `<h2 id="${ancora(h)}">${h}</h2>`});
 const url=`${SITE}textos/${t.slug}.html`;
 fs.writeFileSync(`textos/${t.slug}.html`,head({r:'../',titulo:`${t.titulo} · Guilherme Barboza`,desc:t.resumo,url,tipo:'article',ld:{'@context':'https://schema.org','@type':'BlogPosting',headline:t.titulo,description:t.resumo,datePublished:MESISO,inLanguage:'pt-BR',url,author:pessoa}})+`
<body class="leitura">
<i class="regua" aria-hidden="true"></i>
<div class="sheet">${grid}
${topo('../')}
<main>
<article class="texto">
 <header>${cross}<h1>${t.titulo}</h1><p>${t.resumo}</p><small>${MES} · ${min(t)} min de leitura</small></header>
 <figure>${cross}${T[t.fig]}</figure>
 <div class="corpo">${cross}<aside><nav aria-label="Neste texto">${hs.map(h=>`<a href="#${ancora(h)}">${h}</a>`).join('')}</nav></aside><div class="prosa">${corpo}</div></div>
</article>
<a class="prox" href="${n.slug}.html">${cross}<small>Próximo texto</small><span>${n.titulo}</span></a>
</main>
${pe}
</div>
<script src="../site.js"></script>
</body>
</html>
`)});
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
fs.writeFileSync('feed.xml',`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Guilherme Barboza</title><link>${SITE}</link><description>${DESC}</description><language>pt-BR</language>
${TEXTOS.map(t=>`<item><title>${esc(t.titulo)}</title><link>${SITE}textos/${t.slug}.html</link><guid>${SITE}textos/${t.slug}.html</guid><description>${esc(t.resumo)}</description></item>`).join('\n')}
</channel></rss>
`);
