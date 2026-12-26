// Gera textos/*.html e feed.xml. A página principal sai de app/ (npm run build).
// Rodar: node ferramentas/site.mjs
import fs from 'fs';
import {T} from './figuras.mjs';
import {TEXTOS} from './textos.mjs';
const SITE='https://vertexdevs.org/',MES='Dezembro de 2026',MESISO='2026-12';
const sig=fs.readFileSync('assets/assinatura.svg','utf8').replace(/<\?xml.*?\?>/,'').trim().replace('fill="#08090a"','fill="currentColor"');
const cross='<i class="x l"></i><i class="x r"></i>',grid=`<div class="grid" aria-hidden="true">${'<i></i>'.repeat(12)}</div>`;
const min=t=>Math.max(2,Math.round(t.corpo.replace(/<[^>]+>/g,' ').split(/\s+/).length/190));
const DESC='Bastidores de sistemas com IA dentro da operação, por Guilherme Barboza e Vertex.';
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
const topo=r=>`<header class="top"><a class="brand" href="${r}index.html" aria-label="Guilherme Barboza, Vertex, início">${sig}<span>Vertex</span></a>
<nav aria-label="Seções"><a href="${r}index.html#sistemas">Sistemas</a><a href="${r}index.html#mentoria">Mentoria</a><a href="${r}palestras.html">Palestras</a><a href="${r}videos.html">Vídeos</a><a href="${r}index.html#notas">Bastidores</a><a href="${r}index.html#contato">Contato</a></nav></header>`;
const pe=`<footer>${cross}<p>Vertex Sistemas e Inteligência Artificial Ltda<br>CNPJ 70.809.314/0001-15<br>Florianópolis, SC</p>${sig}</footer>`;
const pessoa={'@type':'Person',name:'Guilherme Barboza',jobTitle:'Engenheiro, mentor e desenvolvedor',url:SITE,sameAs:['https://www.linkedin.com/in/ghmbarboza']};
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
