import {writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {layout,nav,urlFor,escape} from './js/layout.js';
import {builds,notes} from './js/content.js';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
function generate(key,item) {
 const slug=item?item.id+'/':'';
 const folder='.'+urlFor(key)+slug;
 mkdirSync(folder,{recursive:true});
 const name=item?(item.name||item.title)+(key==='albums'?' · Album':''):key==='home'?'Creative Developer':key[0].toUpperCase()+key.slice(1);
 const title=key==='home'?'Ameer Marwan · Creative Developer':escape(name)+' · Ameer Marwan';
 const summary=escape(item?.line||item?.intro||'I’m Ameer Marwan, a creative developer in Saudi Arabia. Explore my web apps, 3D experiments, code and project notes.');
 const hero=item?.cover||item?.image||(key==='about'?'about-code.svg':'home-code.svg');
 writeFileSync(folder+'index.html',`<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${summary}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${summary}">
<meta property="og:image" content="/media/${hero}">
<meta name="theme-color" content="#eeeeee">
<link rel="icon" href="/media/ameer.jpg">
<link rel="preload" href="/fonts/libre-700.woff2" as="font" crossorigin>
<link rel="preload" href="/fonts/libre-500.woff2" as="font" crossorigin>
<link rel="stylesheet" href="/theme.css">
<link rel="stylesheet" href="/glass.css">
${key==='home'?'<link rel="preload" href="/media/home-code.svg" as="image" fetchpriority="high">':''}
<script>try{const h=new Date().getHours(),saved=localStorage.getItem("ameer-color-manual");document.documentElement.dataset.theme=saved||(h>=7&&h<19?'light':'dark');document.documentElement.dataset.nav=localStorage.getItem("ameer-nav")||(innerWidth<1200?"bottom":"left")}catch{}</script>
<link rel="modulepreload" href="/js/layout.js">
<link rel="modulepreload" href="/js/github.js">
<link rel="modulepreload" href="/js/content.js">
<link rel="modulepreload" href="/js/media.js">
<link rel="modulepreload" href="/js/icons.js">
<link rel="modulepreload" href="/js/snapshot.js">
<script type="module" src="/js/app.js"></script>
</head>
<body data-page="${key}" data-id="${item?.id||''}">${layout(key,item?.id)}</body>
</html>`);
}
for(const key of nav) generate(key);
generate('albums');
for(const item of builds){generate('work',item);generate('albums',item);}

console.log('Generated',nav.length+2*builds.length+1,'pages');

