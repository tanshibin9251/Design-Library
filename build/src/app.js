const DATA=window.DL_DATA;DATA.graphics=DATA.graphics||[];DATA.assets=DATA.assets||[];DATA.acats=DATA.acats||[];DATA.agroups=DATA.agroups||[];DATA.gtypes=DATA.gtypes||[];
/* demo documents are built in the browser from small pieces, so the page data stays light */
const FXREP=(base,pairs)=>pairs.reduce((a,[k,v])=>a.replace(k,()=>v),base);
DATA.effects.forEach(e=>{let d;Object.defineProperty(e,'demo',{get(){return d||(d=FXREP(DATA.fxbase,[['__STAGE__',e.bleed?'bleed':''],['__FXCSS__',e.css],['__FXHTML__',e.html],['__FXJS__',e.js?'<script>'+e.js+'<\/script>':'']]))}})});
DATA.transitions.forEach(t=>{let a,b;Object.defineProperty(t,'demo',{get(){return a||(a=FXREP(DATA.ptbase,[['/*__PTCSS__*/',t.css]]))}});Object.defineProperty(t,'demoAuto',{get(){return b||(b=FXREP(DATA.ptbaseAuto,[['/*__PTCSS__*/',t.css]]))}})});
const KEYS=['primary','secondary','text','accent','surface','border'];
const LAB={primary:'Main',secondary:'Second',accent:'Accent',surface:'Background',border:'Lines',text:'Text'};
const FONTS=['Lora','Mulish','Inter','Poppins','Montserrat','Work Sans','Lato','DM Sans','Manrope','Plus Jakarta Sans','Outfit','Playfair Display','Fraunces','Cormorant Garamond','EB Garamond','Newsreader','Merriweather','DM Serif Display','Crimson Pro','Libre Baskerville','Source Sans 3','Source Serif 4','Archivo','Anton','Bebas Neue','Oswald','Space Grotesk','Noto Sans SC','Noto Serif SC'];
const KIND={template:'Website',effect:'Effect',transition:'Page transition',graphic:'Graphic',asset:'Graphic'};

const LOGO='<svg viewBox="0 0 185 28" aria-hidden="true" focusable="false"><use href="#logo"/></svg>',MARK='<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><use href="#mark"/></svg>';
const PT_EASE=[['cubic-bezier(.7,0,.2,1)','Slow in, slow out'],['ease','Natural'],['ease-in-out','Even'],['cubic-bezier(.2,.8,.2,1)','Quick start'],['cubic-bezier(.34,1.56,.64,1)','A little bounce'],['linear','Steady']];
/* the site speaks English; Chinese names stay in the data so Chinese words still find things */
const optsOf=l=>l.map(o=>({id:o.id,name:o.name,en:o.name,zh:o.zh||''}));
const FG=[['type','Type',optsOf(DATA.types),'types'],['ind','Industry',optsOf(DATA.inds),'ind'],['sty','Feel',optsOf(DATA.styletax),'styles']];
const [TL,IL,YL]=FG.map(g=>Object.fromEntries(g[2].map(o=>[o.id,o.name]))),EN=Object.fromEntries(FG.flatMap(g=>g[2].map(o=>[g[0]+o.id,o.en+' '+o.zh])));
const DFX={primary:'#1f2a44',secondary:'#4b5675',text:'#1f2328',accent:'#e8590c',surface:'#faf8f5',border:'#e6e0d6',head:'Lora',body:'Mulish',radius:12,scale:100,speed:100};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sg=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},ss=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
const S={live:true,grp:[],sort:'',home:true,ac:'all',acol:'',asize:480,abg:'chk',sec:'template',q:'',f:{type:[],ind:[],sty:[],col:[]},gf:{type:[],sty:[]},ecat:'buttons',tech:'',tgrp:'',part:'hero',pwho:'',pk:{},route:null,client:null,page:'home',dev:'desktop',tab:'style',msec:'colour',pcat:'one',panel:false,open:{},orig:false,back:'#/',chosen:'',clearing:false};
let C={},CSTORE={};
/* ---------- favourites: kept in this browser only ---------- */
let FAV=[];try{FAV=JSON.parse(sg('dl_favs','[]'))}catch(e){}FAV=Array.isArray(FAV)?FAV.filter(s=>typeof s==='string'&&s.includes(':')):[];
let PROJECTS=DLState.migrate(sg('dl_projects_v1',''),FAV);
const activeProject=()=>PROJECTS.projects.find(p=>p.id===PROJECTS.active);
FAV=activeProject().items;
function saveProjects(){activeProject().items=FAV;const stored=ss('dl_projects_v1',JSON.stringify(PROJECTS));ss('dl_favs',JSON.stringify(FAV));if(!stored)toast('This browser is out of space. Download a backup from My projects before you close this page')}
/* the client's brand belongs to the project; a client link carries its own (CB) */
const NOBRAND={on:false,name:'',c1:'#8a2f1d',c2:'#f0c75e',logo:''};
let CB=null;const brand=()=>CB||activeProject().brand||NOBRAND;
function rebrand(){Object.keys(C).forEach(s=>{const x=DATA.templates.find(t=>t.slug===s);if(!x)return;const B=brand();C[s].primary=B.on?B.c1:x.colors.primary;C[s].accent=B.on?B.c2:x.colors.accent})}
function setBrand(b){activeProject().brand=b;saveProjects();rebrand()}
const isFav=(k,s)=>FAV.includes(k+':'+s);
function toggleFav(k,s){const key=k+':'+s,i=FAV.indexOf(key);i<0?FAV.push(key):FAV.splice(i,1);saveProjects();return i<0}
const items=k=>k==='effect'?DATA.effects:k==='transition'?DATA.transitions:k==='graphic'?DATA.graphics:k==='asset'?DATA.assets:k==='part'?PITEMS:DATA.templates;
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;'),esc2=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2800)}
function copy(t,m){const f=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();toast(ok?m||'Copied':'Could not copy. Allow this site to use the clipboard')};if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(t).then(()=>toast(m||'Copied'),f);else f()}
/* ---------- state ---------- */
const px=(v,d)=>{const m=/([\d.]+)px/.exec(v||'');return m?parseFloat(m[1]):d};
const REFW=1440;
function st(kind,x){if(kind==='asset')return{};if(kind==='graphic')return gcols(x);if(kind==='effect')return C.fx||(C.fx={...DFX});if(kind==='transition')return C.pt||(C.pt={...DFX,radius:12,dur:600,ease:PT_EASE[0][0],color:DFX.accent});const box=CB?CSTORE:C;if(!box[x.slug]){const B=brand();box[x.slug]=rawSt(x);if(B.on){box[x.slug].primary=B.c1;box[x.slug].accent=B.c2}}return box[x.slug]}
const rawSt=x=>({...x.colors,head:x.fonts.head,body:x.fonts.body,scale:100,radius:px(x.tok.radius,8),pad:px(x.tok.pad,88),padU:'px',w:1300,wU:'px',pt:'none',ptdur:600});
const ptCSS=slug=>{const t=DATA.transitions.find(a=>a.slug===slug);return t?t.css:''};
function sizes(x){const t=st('template',x),k=t.scale/100,T=x.tok,base=px(T.pad,88);
 return{h1:Math.round(px(T.h1,56)*k)+'px',h2:Math.round(px(T.h2,40)*k)+'px',h3:Math.round(px(T.h3,22)*k)+'px',h1big:Math.round(px(T.h1big||T.h1,56)*k)+'px',body:Math.round(px(T.fsb,16)*k)+'px',radius:t.radius+'px',pad:(t.padU==='px'?t.pad:Math.round(base*t.pad/100))+'px',w:t.w+t.wU}}
const CJK=",'Noto Sans SC','Noto Serif SC',sans-serif";
function tplVars(x){const t=st('template',x),z=sizes(x),T=x.tok,v={};
 KEYS.forEach(k=>v['--c-'+k]=t[k]);
 Object.assign(v,{'--radius':z.radius,'--hlh':T.hlh,'--hw':T.hw,'--hcase':T.hcase,'--hls':T.hls,'--h1':z.h1,'--h2':z.h2,'--h3':z.h3,'--h1big':z.h1big,'--pad':z.pad,'--ew':T.ew,'--fs-body':z.body,'--stat':T.stat,'--w':z.w,'--pt-dur':t.ptdur+'ms','--pt-ease':PT_EASE[0][0],'--pt-color':t.accent});return v}
function payload(kind,x){const t=st(kind,x);
 if(kind==='transition'){const v={};KEYS.forEach(k=>v['--'+k]=t[k]);v['--radius']=t.radius+'px';v['--pt-dur']=t.dur+'ms';v['--pt-ease']=t.ease;v['--pt-color']=t.color;return{type:'dl-set',vars:v,head:t.head,body:t.body,ptcss:x.css}}
 if(kind==='effect'){const v={};KEYS.forEach(k=>v['--'+k]=t[k]);v['--radius']=t.radius+'px';v['--scale']=t.scale/100;v['--speed']=t.speed/100;return{type:'dl-set',vars:v,head:t.head,body:t.body}}
 return{type:'dl-set',vars:tplVars(x),head:t.head,body:t.body,ptcss:t.pt==='none'?'':ptCSS(t.pt)}}
const origPayload=x=>{const k=x.slug,box=CB?CSTORE:C,keep=box[k];box[k]=rawSt(x);const p=payload('template',x);box[k]=keep;return p};
function lum(h){const n=parseInt(h.slice(1),16),a=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const onc=h=>lum(h)>.45?'#111111':'#ffffff';
const gfonts=t=>'https://fonts.googleapis.com/css?family='+[...new Set([t.head,t.body,'Noto Sans SC'])].map(f=>f.replace(/ /g,'+')+':300,400,500,600,700,800').join('|')+'&display=swap';
/* ---------- compose a template into HTML ---------- */
const FILE={home:{html:'index.html',php:'index.php'}};
const href=(slug,ext)=>slug==='home'?'index.'+ext:slug+'.'+ext;
function rootCSS(x,static_){const t=st('template',x),v=tplVars(x);
 v['--f-head']=`'${t.head}'${CJK}`;v['--f-body']=`'${t.body}'${CJK}`;
 if(static_){['primary','secondary','accent','surface'].forEach(k=>v['--on-'+k]=onc(t[k]))}
 return':root{\n'+Object.entries(v).map(([k,a])=>`  ${k}: ${a};`).join('\n')+'\n}'}
/* {{p:page}} becomes a link, {{img:file}} a photo that ships with the template: assets/img/ inside a download, the public address everywhere else */
const links=(html,fn,ib='')=>html.replace(/\{\{p:([\w-]+)\}\}/g,(_,s)=>fn(s)).replace(/\{\{img:([\w.-]+)\}\}/g,(_,n)=>ib+n);
const imgURL=x=>new URL(`api/website/templates/${x.pg}/${x.slug}/img/`,document.baseURI.split('#')[0]).href;
const RAWJS="<script>document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(h.indexOf('#/')===0){e.preventDefault();parent.postMessage({type:'dl-page',page:h.slice(2)},'*')}});parent.postMessage({type:'dl-ready'},'*')<\/script>";
function rawDoc(x,start){let h=links(x.pages[start]||x.pages.home||'',s=>'#/'+s);return /<\/body>/i.test(h)?h.replace(/<\/body>/i,()=>RAWJS+'</body>'):h+RAWJS}
/* preview only, never exported: puts the client's name or logo in the header, and scrolls the page while the card is hovered */
const PVJS=`(function(){var raf;addEventListener('message',function(e){var d=e.data||{};
if(d.type==='p-brand'){var n=document.querySelector('header,nav,.nav')||document.body,a=[].filter.call(n.querySelectorAll('a'),function(x){return x.getAttribute('href')==='#/home'})[0];if(!a)return;if(a.__o==null)a.__o=a.innerHTML;
if(d.logo){a.textContent='';var i=new Image();i.src=d.logo;i.alt=d.name||'';i.style.cssText='height:40px;width:auto;max-width:200px;object-fit:contain;display:block';a.appendChild(i)}else if(d.name){a.textContent=d.name}else a.innerHTML=a.__o}
if(d.type==='p-scroll'){cancelAnimationFrame(raf);var from=scrollY,to=d.on?document.documentElement.scrollHeight-innerHeight:0,t0=performance.now(),dur=d.on?Math.max(1500,(to-from)*1.6):500;document.documentElement.style.scrollBehavior='auto';(function s(t){var k=Math.max(0,Math.min(1,(t-t0)/dur));scrollTo(0,from+(to-from)*k);if(k<1)raf=requestAnimationFrame(s)})(t0)}})})();`;
function previewDoc(x,start,onlyHome){if(x.format==='documents')return rawDoc(x,start);const t=st('template',x),r=onlyHome?['home']:Object.keys(x.pages);
 const mains=r.map(s=>`<main data-page="${s}"${s===start?' class="on"':''}>${x.pages[s]}</main>`).join('');
 return links(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="${gfonts(t)}"><style>${rootCSS(x,false)}\n${DATA.css}</style><style id="ptcss">${t.pt==='none'?'':ptCSS(t.pt)}</style>${!onlyHome&&S.live&&DATA.livecss?`<style>${DATA.livecss}</style>`:''}</head><body>${x.nav}${mains}${x.foot}<script>${PVJS}<\/script><script>window.START=${JSON.stringify(start)};window.PTON=${t.pt!=='none'};${DATA.runtime}<\/script>${!onlyHome&&S.live&&DATA.livejs?`<script>window.LIVE=${JSON.stringify(x.live||[])};${DATA.livejs}<\/script>`:''}</body></html>`,s=>'#/'+s,imgURL(x))}
/* single standalone page (inline css) */
function pageFile(x,slug,ext,ib=imgURL(x)){const t=st('template',x),pg=x.pages[slug]||x.pages.home;
 return links(`<!doctype html>\n<html lang="en"><head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${esc2(x.pagelist.find(p=>p.slug===slug).label)} · ${esc2(x.name)}</title>\n<link rel="stylesheet" href="${gfonts(t)}">\n<style>\n${rootCSS(x,true)}\n${styleCSS(x)}</style>\n</head><body${lum(t.surface)<.25?' class="dk"':''}>\n${x.nav}\n<main>${pg}</main>\n${x.foot}\n</body></html>\n`,s=>href(s,ext),ib)}
/* ---------- zip (store only) ---------- */
const CRCT=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRCT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function makeZip(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;const d=new Date(),dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1)),dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate());
 const u16=n=>[n&255,(n>>8)&255],u32=n=>[n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255];
 files.forEach(f=>{const nm=enc.encode(f.name),data=f.data instanceof Uint8Array?f.data:enc.encode(f.data),crc=crc32(data);
  const lh=new Uint8Array([0x50,0x4b,3,4,...u16(20),...u16(0x0800),...u16(0),...u16(dt),...u16(dd),...u32(crc),...u32(data.length),...u32(data.length),...u16(nm.length),...u16(0)]);
  parts.push(lh,nm,data);
  cd.push(new Uint8Array([0x50,0x4b,1,2,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(dt),...u16(dd),...u32(crc),...u32(data.length),...u32(data.length),...u16(nm.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),nm);
  off+=lh.length+nm.length+data.length});
 const cdsz=cd.reduce((a,b)=>a+b.length,0);
 const end=new Uint8Array([0x50,0x4b,5,6,...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(cdsz),...u32(off),...u16(0)]);
 return new Blob([...parts,...cd,end],{type:'application/zip'})}
function download(name,data,type){const b=data instanceof Blob?data:new Blob([data],{type:type||'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Downloading '+name)}
/* ---------- exports: template ---------- */
const tokensCSS=x=>{const t=st('template',x);return`/* ${x.name} — design tokens. Edit here, every page updates. */\n@import url('${gfonts(t)}');\n\n${rootCSS(x,true)}\n`};
const styleCSS=x=>DATA.css.replace('main[data-page]{display:none}main[data-page].on{display:block}\n','')+(x&&st('template',x).pt!=='none'?'\n/* page transition: '+st('template',x).pt+' */\n'+ptCSS(st('template',x).pt):'');
const slugName=x=>x.slug;
function readme(x,kind){const n=Object.keys(x.pages).length;return`# ${x.name}\n\nExported from Design Library · ${n} pages · ${kind}\n\n## Structure\n- assets/css/tokens.css  ← colours, fonts, sizes, content width, section spacing\n- assets/css/style.css   ← components and layout (uses the tokens)\n${kind==='PHP'?'- includes/header.php, includes/footer.php  ← shared header and footer\n- *.php  ← one file per page\n':'- *.html  ← one file per page\n'}\n## Customise\nOpen assets/css/tokens.css and change the variables. Pages: ${x.pagelist.map(p=>p.label).join(', ')}.\n\nAll text and images are placeholders — replace them with your own.\n`}
/* photos are fetched only when somebody downloads */
async function imgFiles(x,to){return Promise.all((x.imgs||[]).map(async n=>{const r=await fetch(imgURL(x)+n);if(!r.ok)throw Error(n);return{name:to+n,data:new Uint8Array(await r.arrayBuffer())}}))}
function zipWith(x,name,files,to){if(!(x.imgs||[]).length)return download(name,makeZip(files));toast('Getting the photos ready');imgFiles(x,to).then(i=>download(name,makeZip([...files,...i])),()=>toast('The photos did not load. Please try again'))}
function zipHTML(x){const f=[];Object.keys(x.pages).forEach(s=>{const d=pageFile(x,s,'html','assets/img/').replace(/<style>[\s\S]*?<\/style>/,'<link rel="stylesheet" href="assets/css/tokens.css">\n<link rel="stylesheet" href="assets/css/style.css">').replace(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>\n/,'');f.push({name:href(s,'html'),data:d})});
 f.push({name:'assets/css/tokens.css',data:tokensCSS(x)},{name:'assets/css/style.css',data:styleCSS(x)},{name:'README.md',data:readme(x,'HTML')});return f}
function zipPHP(x){const t=st('template',x),f=[];const nav=links(x.nav,s=>href(s,'php'),'assets/img/'),foot=links(x.foot,s=>href(s,'php'),'assets/img/');
 f.push({name:'includes/header.php',data:`<?php\n// Usage in a page:  $title = 'About'; include 'includes/header.php';\n$title = $title ?? '${x.name.replace(/'/g,"\\'")}';\n$dark = ${lum(t.surface)<.25?'true':'false'};\n?>\n<!doctype html>\n<html lang="en"><head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title><?= htmlspecialchars($title) ?> · ${esc2(x.name)}</title>\n<link rel="stylesheet" href="assets/css/tokens.css">\n<link rel="stylesheet" href="assets/css/style.css">\n</head><body<?= $dark ? ' class="dk"' : '' ?>>\n${nav}\n<main>\n`},{name:'includes/footer.php',data:`</main>\n${foot}\n</body></html>\n`});
 Object.keys(x.pages).forEach(s=>{const lab=x.pagelist.find(p=>p.slug===s).label;f.push({name:href(s,'php'),data:`<?php $title = '${lab.replace(/'/g,"\\'")}'; include 'includes/header.php'; ?>\n${links(x.pages[s],q=>href(q,'php'),'assets/img/')}\n<?php include 'includes/footer.php'; ?>\n`})});
 f.push({name:'assets/css/tokens.css',data:tokensCSS(x)},{name:'assets/css/style.css',data:styleCSS(x)},{name:'.htaccess',data:'# Optional: serve /about instead of /about.php\nRewriteEngine On\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule ^([a-z0-9-]+)/?$ $1.php [L]\n'},{name:'README.md',data:readme(x,'PHP')});return f}
function elGlobals(x){const t=st('template',x),z=sizes(x);return JSON.stringify({template:x.slug,global_colors:{primary:t.primary,secondary:t.secondary,text:t.text,accent:t.accent,custom:{surface:t.surface,border:t.border}},global_fonts:{headings:t.head,body:t.body},sizes:{h1:z.h1,h2:z.h2,h3:z.h3,body:z.body},radius:z.radius,section_padding:z.pad,content_width:z.w,pages:x.pagelist.map(p=>p.slug)},null,2)}
function elPrompt(x){const t=st('template',x),z=sizes(x);return`# Build "${x.name}" in Elementor\n\nYou are working in WordPress with Elementor (Pro) through MCP. Recreate this template.\n\n## 1. Site Settings › Global Colors\nPrimary ${t.primary} · Secondary ${t.secondary} · Text ${t.text} · Accent ${t.accent} · Surface ${t.surface} · Border ${t.border}\n\n## 2. Global Fonts\nHeadings: ${t.head} · Body: ${t.body}\nH1 ${z.h1} / H2 ${z.h2} / H3 ${z.h3} / Body ${z.body}\n\n## 3. Layout\nContent width ${z.w} · Section padding ${z.pad} vertical · Border radius ${z.radius}\n\n## 4. Pages to create (use the HTML files in /html as the visual reference)\n${x.pagelist.map(p=>`- ${p.label} (${p.slug}) — html/${p.slug}.html`).join('\n')}\n\n## Rules\n- Bind every colour and font to the Global Colors / Fonts above. Never hard-code hex.\n- Use native widgets (Heading, Text, Button, Image Box, Icon List, Form). Use the HTML widget only for effects.\n- Build the header and footer once as Theme Builder templates; use the Menu widget for navigation.\n`}
function elKit(x){const f=[{name:'README.md',data:`# ${x.name} — Elementor kit\n\n- global-style.json: colours, fonts, sizes\n- prompt-for-claude-code.md: paste into Claude Code (with your Elementor MCP) to build the site\n- html/: every page as standalone HTML — open in a browser for reference or paste into an Elementor HTML widget\n- tokens.css: Additional CSS for Elementor › Site Settings\n\nNote: this is not an Elementor .json import file. Elementor builds are best recreated with native widgets; the prompt and globals make that fast.\n`},{name:'global-style.json',data:elGlobals(x)},{name:'prompt-for-claude-code.md',data:elPrompt(x)},{name:'tokens.css',data:tokensCSS(x)}];Object.keys(x.pages).forEach(s=>f.push({name:'html/'+s+'.html',data:pageFile(x,s,'html','../img/')}));return f}
const EXPT={
 css:x=>tokensCSS(x),json:x=>elGlobals(x),globals:x=>elGlobals(x),prompt:x=>elPrompt(x),
 page:x=>pageFile(x,S.page,'html'),
 php:x=>`<?php $title = '${x.pagelist.find(p=>p.slug===S.page).label}'; include 'includes/header.php'; ?>\n${links(x.pages[S.page],q=>href(q,'php'),imgURL(x))}\n<?php include 'includes/footer.php'; ?>`};
/* ---------- exports: effects ---------- */
const fxVars=()=>{const t=st('effect');return`:root{\n${KEYS.map(k=>`  --${k}: ${t[k]};`).join('\n')}\n  --on-primary: ${onc(t.primary)};\n  --on-accent: ${onc(t.accent)};\n  --font-heading: '${t.head}', 'Noto Serif SC', serif;\n  --font-body: '${t.body}', 'Noto Sans SC', sans-serif;\n  --radius: ${t.radius}px;\n  --scale: ${t.scale/100};   /* text size multiplier */\n  --speed: ${t.speed/100};   /* animation speed multiplier */\n}`};
const fxSnippet=x=>{const t=st('effect');return`<!-- ${x.name} — paste where you want it -->\n<link rel="stylesheet" href="${gfonts(t)}">\n<style>\n${fxVars()}\n\n${x.css}\n</style>\n\n${x.html}\n${x.js?`\n<script>\n${x.js}\n<\/script>`:''}`};
/* ---------- json site / transition exports ---------- */
function jsonSite(x){const t=st('template',x),z=sizes(x),c={},J=h=>links(h,s=>`{{p:${s}}}`,imgURL(x));KEYS.forEach(k=>c[k]=t[k]);
 return JSON.stringify({format:'design-library-site@1',template:x.slug,name:x.name,tokens:{colors:c,fonts:{heading:t.head,body:t.body},sizes:{h1:z.h1,h2:z.h2,h3:z.h3,body:z.body},radius:z.radius,section_padding:z.pad,content_width:z.w},page_transition:{name:t.pt,duration_ms:t.ptdur,css:t.pt==='none'?'':ptCSS(t.pt)},taxonomy:{types:x.types,industries:x.ind,styles:x.styles},nav_html:J(x.nav),footer_html:J(x.foot),css:styleCSS(x),pages:x.pagelist.map(p=>({slug:p.slug,label:p.label,group:p.group,html:J(x.pages[p.slug])}))},null,2)}
const ptVars=x=>{const t=st('transition',x);return`:root {\n  --pt-dur: ${t.dur}ms;\n  --pt-ease: ${t.ease};\n  --pt-color: ${t.color};\n}`};
const ptSnippet=x=>`/* Page transition — ${x.name} */\n${ptVars(x)}\n\n${x.css}`;
const ptUse=x=>`HOW TO USE — ${x.name}\n\n1) Static HTML / PHP site (multi-page)\n   Paste the CSS into your shared stylesheet (e.g. assets/css/style.css).\n   Every page that loads it animates on navigation. No JavaScript needed.\n\n2) Single-page app / custom JS\n   Wrap your DOM update:\n   document.startViewTransition(() => { render(newPage); });\n   The same CSS drives the animation.\n\n3) Elementor\n   Site Settings › Custom CSS › paste the CSS. Works on normal page-to-page links.\n\n4) Keep the header still\n   The snippet already sets  .nav { view-transition-name: site-nav }.\n   Change the selector if your header uses another class.\n\nBrowser support: Chrome / Edge 126+ and Safari 18.2+ animate between pages.\nBrowsers without support (e.g. Firefox) simply navigate normally — nothing breaks.\nPlease respect reduced motion:\n   @media (prefers-reduced-motion: reduce) { ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; } }`;
/* ---------- routing / filtering ---------- */
const go=h=>{location.hash=h};
/* the list view lives in the URL (#/?s=template&sty=warm&q=cafe), so refresh, Back and shared links keep the same filters. Older links still work. */
const STY_OLD={aurora:'futuristic',glass:'futuristic',geometric:'futuristic',darkluxury:'dark',earthy:'warm',organic:'warm',handdrawn:'warm',swiss:'editorial',typographic:'editorial',scandi:'minimal',artdeco:'elegant',clay:'playful',y2k:'playful',pastel:'playful',neobrutal:'bold',maximal:'bold'};
/* 16 client groups became 8 on 2026-12-31; links made before that still work */
const GRP_OLD={decor:'home',sport:'health',tech:'corp',folio:'corp',stay:'travel',event:'travel',media:'other',ngo:'other',pet:'other',car:'other'};
const MOVED=Object.fromEntries(['wave','slant','curve','torn-paper'].map(s=>['effect/divider-'+s,'effect/decor-divider-sampler']));
function listQS(){const p=new URLSearchParams(),put=(k,v)=>{if(Array.isArray(v)?v.length:v)p.set(k,Array.isArray(v)?v.join(','):v)},sec=S.sec;
 p.set('s',sec);put('q',S.q.trim());
 if(sec==='template'){put('g',S.grp);put('o',S.sort);put('type',S.f.type);put('ind',S.f.ind);put('sty',S.f.sty);put('col',S.f.col)}
 else if(sec==='effect'){if(!S.q.trim())put('ec',S.ecat);put('tech',S.tech)}
 else if(sec==='transition')put('tg',S.tgrp);
 else if(sec==='graphic'){put('gt',S.gf.type);put('gs',S.gf.sty)}
 else if(S.ac!=='all')put('ac',S.ac);
 const s=p.toString().replace(/%2C/gi,',');return'?'+s}
const lh=()=>'#/'+listQS();
function syncList(){try{const h=lh();if(location.hash!==h){history.replaceState(null,'',h||'#/');last=location.hash||'#/';S.back=last}}catch(e){}}
function applyQS(qs){const p=new URLSearchParams(qs),g=k=>p.get(k)||'',l=k=>g(k)?g(k).split(',').filter(Boolean):[],sec=g('s')||'template';
 S.sec=KIND.hasOwnProperty(sec)?sec:'template';S.q=g('q');S.grp=[...new Set(l('g').map(v=>GRP_OLD[v]||v))].filter(v=>WHO.some(w=>w[0]===v&&v!=='any'));S.sort=SORTS.some(o=>o[0]===g('o'))?g('o'):'';
 const sty=[...new Set(l('sty').map(id=>STY_OLD[id]||id))];
 S.f={type:l('type'),ind:l('ind'),sty,col:l('col')};
 if(l('g').includes('shop'))S.f.type.push('ecommerce'); /* shops used to sit among the industries */
 S.f.ind=S.f.ind.filter(id=>{if(DATA.templates.some(t=>t.ind.includes(id)))return true;const w=WHO.find(w=>(w[2]||[]).includes(id));if(w&&!S.grp.includes(w[0]))S.grp.push(w[0]);return false});
 FG.forEach(([k,,opts])=>{S.f[k]=S.f[k].filter(id=>opts.some(o=>o.id===id))});
 if(ecat(g('ec'))&&DATA.effects.some(f=>f.cat===g('ec')))S.ecat=g('ec');else if(g('ec')==='dividers')S.ecat='decor';S.tech=['css','js'].includes(g('tech'))?g('tech'):'';
 S.tgrp=DATA.ptgroups.includes(g('tg'))?g('tg'):'';
 S.gf={type:l('gt').filter(id=>GT[id]),sty:l('gs').filter(id=>YL[id])};
 S.ac=g('ac')&&(AC[g('ac')]||g('ac')==='palette')?g('ac'):'all'}
function parse(){let h=location.hash,m=/^#\/(\w+)\/([\w-]+)(?:\/([\w-]+))?/.exec(h);
 if(m&&MOVED[m[1]+'/'+m[2]]){history.replaceState(null,'','#/'+MOVED[m[1]+'/'+m[2]]);h=location.hash;m=/^#\/(\w+)\/([\w-]+)/.exec(h)}
 S.client=null;CB=null;S.home=/^(#\/?)?$/.test(h);S.guide=h==='#/guide';S.saved=h==='#/saved'||h==='#/compare';S.parts=/^#\/parts(\/|$)/.test(h);S.route=null;S.page='home';
 if(/^#\/client([\/?]|$)/.test(h)){parseClient(h);return}
 if(S.parts){const k=h.split('/')[2];S.part=PARTS.some(p=>p[0]===k)?k:'hero';return}
 if(m&&m[1]==='asset'&&DATA.assets.some(a=>a.slug===m[2])){S.sec='asset';S.ac='all';S.q='';S.pk.asset=m[2];S.home=false;S.want=true;return}
 if(m){const kind=KIND.hasOwnProperty(m[1])?m[1]:'template';S.route={kind,slug:m[2]};const x=cur();if(m[3]&&x&&(x.pagelist||[]).some(p=>p.slug===m[3]))S.page=m[3];return}
 if(!S.guide&&!S.saved)applyQS(h.indexOf('#/?')===0?h.slice(3):'')}
/* search: every word must match; a word also matches its synonyms (cafe = coffee = 咖啡). Add words to SYN, one group per line. */
const SYN=[
 ['cafe','café','coffee','bakery','咖啡','咖啡店','烘焙','面包'],
 ['restaurant','dining','food','culinary','kitchen','餐厅','餐饮','美食','饭店'],
 ['shop','store','ecommerce','e-commerce','commerce','retail','网店','商店','电商','商城','卖'],
 ['portfolio','folio','gallery','showcase','作品集','作品'],
 ['company','corporate','business','enterprise','公司','企业','官网'],
 ['blog','magazine','news','journal','博客','杂志','文章','新闻'],
 ['landing','campaign','launch','落地页','推广','活动页'],
 ['education','school','tuition','course','learning','academy','教育','学校','补习','课程','培训','学习'],
 ['health','clinic','medical','wellness','spa','massage','健康','诊所','医疗','按摩','养生'],
 ['fitness','gym','sport','sports','workout','健身','运动'],
 ['beauty','salon','cosmetic','skincare','美容','美发','护肤','化妆'],
 ['event','events','wedding','festival','expo','活动','婚礼','展会','节日'],
 ['travel','tour','hotel','homestay','resort','trip','旅游','旅行','酒店','民宿'],
 ['property','realestate','estate','housing','房产','地产','房屋'],
 ['interior','furniture','decor','renovation','家具','室内','装修','装饰'],
 ['tech','saas','software','startup','technology','科技','软件','创业'],
 ['pet','pets','宠物'],
 ['law','legal','lawyer','律师','法律'],
 ['dark','night','black','深色','暗色','黑色'],
 ['minimal','clean','simple','minimalist','简约','极简','简洁'],
 ['playful','fun','colorful','cute','活泼','可爱','缤纷'],
 ['elegant','luxury','premium','luxe','高端','优雅','奢华','高级'],
 ['warm','cozy','handcrafted','温暖','温馨','手作'],
 ['japanese','japan','日式','日本','和风'],
 ['poster','flyer','海报','传单'],
 ['banner','ads','横幅','广告'],
 ['thumbnail','cover','缩略图','封面'],
 ['hover','悬停','鼠标'],
 ['scroll','scrolling','滚动'],
 ['button','cta','按钮'],
 ['animation','animated','motion','动画','动效'],
 ['font','typography','typographic','字体','排版'],
 ['transition','转场','过渡'],
 ['icon','icons','图标'],
 ['background','texture','背景','纹理'],
 ['logo','brand','branding','标志','品牌'],
];
const isCJK=s=>/[㐀-鿿]/.test(s);
const ALT={};
function altsOf(tok){if(ALT[tok])return ALT[tok];const o=[];SYN.forEach(g=>{if(g.some(t=>isCJK(t)?(isCJK(tok)&&tok.includes(t)):t===tok))g.forEach(t=>{if(t!==tok&&!o.includes(t))o.push(t)})});return ALT[tok]=o}
const WRE={};
function wordHit(h,a){if(isCJK(a))return h.includes(a);const r=WRE[a]||(WRE[a]=new RegExp('(^|[^a-z0-9])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z0-9])'));return r.test(h)}
const HAY=new WeakMap();
const hayOf=x=>{let h=HAY.get(x);if(h===undefined){h=(x.name+' '+(x.zh||'')+' '+(x.line||'')+' '+(x.tag||'')+' '+(x.types?((whoOf(x)||[])[1]||'')+' '+((whoOf(x)||[])[3]||''):'')+' '+(x.cat&&(ecat(x.cat)||AC[x.cat])?(ecat(x.cat)||AC[x.cat]).zh+' '+(ecat(x.cat)||AC[x.cat]).name+' ':'')+' '+x.slug+' '+(x.types||[]).map(t=>TL[t]+' '+EN['type'+t]+' '+t).join(' ')+' '+(x.ind||[]).map(t=>IL[t]+' '+EN['ind'+t]+' '+t).join(' ')+' '+(x.styles||[]).map(t=>YL[t]+' '+EN['sty'+t]+' '+t).join(' ')+' '+(x.pagelist||[]).map(p=>p.label).join(' ')+' '+(x.cat||'')+' '+(x.group||'')+' '+(x.type||'')+' '+(x.size?x.size.label:'')+' '+(x.tags||[]).join(' ')).toLowerCase();HAY.set(x,h)}return h};
const matchQ=(x,q)=>{const h=hayOf(x);return q.split(/\s+/).filter(Boolean).every(t=>h.includes(t)||altsOf(t).some(a=>wordHit(h,a)))};
/* nothing found: suggest the closest site type / industry / style, and say where else the words do match */
const lev=(a,b)=>{const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++){d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)):j;if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}}return d[a.length][b.length]};
function suggestions(q){const toks=q.split(/\s+/).filter(Boolean),out=[];
 FG.forEach(([k,,opts])=>opts.forEach(o=>{const words=(o.id+' '+o.en).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const hit=toks.some(t=>[t,...altsOf(t)].some(a=>!isCJK(a)&&words.some(w=>w===a||w.startsWith(a)&&a.length>=3))||(t.length>=4&&!isCJK(t)&&words.some(w=>w.length>=4&&lev(t,w)<=1)));
  if(hit&&DATA.templates.some(x=>x[FG.find(g=>g[0]===k)[3]].includes(o.id)))out.push({k,id:o.id,name:o.name})}));
 return out.slice(0,6)}
function passes(x,skip){const q=S.q.trim().toLowerCase();if(q&&!matchQ(x,q))return false;if(skip!=='g'&&S.grp.length&&!S.grp.some(v=>inWho(x,WHO.find(w=>w[0]===v))))return false;for(const[k,,,f]of FG){if(k===skip)continue;if(S.f[k].length&&!S.f[k].some(v=>x[f].includes(v)))return false}return true}
function list(){const q=S.q.trim().toLowerCase();
 if(S.sec==='template'){const a=DATA.templates.filter(x=>passes(x,null)),o=S.sort;return o==='seen'?recents().filter(t=>a.includes(t)):o==='pages'?a.sort((x,y)=>y.pagelist.length-x.pagelist.length):o?a.sort((x,y)=>(lum(y.colors.surface)-lum(x.colors.surface))*(o==='light'?1:-1)):rank(a)}
 if(S.sec==='effect')return DATA.effects.filter(x=>(q?matchQ(x,q):x.cat===S.ecat)&&(!S.tech||x.tech===S.tech));
 if(S.sec==='graphic')return DATA.graphics.filter(x=>gpasses(x,null));
 if(S.sec==='asset')return DATA.assets.filter(x=>(!q||matchQ(x,q))&&(q||S.ac==='all'||x.cat===S.ac));
 return DATA.transitions.filter(x=>(!q||matchQ(x,q))&&(!S.tgrp||x.group===S.tgrp))}
const ecat=id=>DATA.ecats.find(c=>c.id===id);
/* ---------- extra exports ---------- */
EXPT.rawpage=x=>links(x.pages[S.page]||x.pages.home,q=>href(q,'html'));
function pageWidget(x){const pg=x.pages[S.page]||x.pages.home;return`<style>\n${rootCSS(x,true)}\n${styleCSS(x)}</style>\n${links(x.nav,s=>href(s,'html'),imgURL(x))}\n<main>${links(pg,s=>href(s,'html'),imgURL(x))}</main>\n${links(x.foot,s=>href(s,'html'),imgURL(x))}`}
EXPT.widget=pageWidget;EXPT.tok=x=>elGlobals(x);EXPT.snip=x=>fxSnippet(x);EXPT.vars=()=>fxVars();EXPT.ptcss=x=>ptSnippet(x);EXPT.ptuse=x=>ptUse(x);
const partHTML=x=>x.format==='documents'?links(x.pages[x.sp[S.part]||'home']||x.pages.home,q=>href(q,'html')):pageFile(x,x.sp[S.part]||'home','html');
function doDownload(w,x=cur()){const n=x.slug;
 if(w==='a-file'){const a=x;if(a.format==='svg')download(a.slug+'.svg',acolored(a),'image/svg+xml');else{const l=document.createElement('a');l.href=aurl(a);l.download=a.file;document.body.appendChild(l);l.click();l.remove()}}
 else if(w==='g-html')download(n+'.html',gdoc(x,gcols(x)),'text/html');
 else if(w==='g-doc')download(n+'-DESIGN.md',x.design||'','text/markdown');
 else if(w==='zip-html')zipWith(x,n+'-html-site.zip',zipHTML(x),'assets/img/');
 else if(w==='zip-php')zipWith(x,n+'-php-site.zip',zipPHP(x),'assets/img/');
 else if(w==='zip-el')zipWith(x,n+'-elementor-kit.zip',elKit(x),'img/');
 else if(w==='zip-raw')download(n+'-site.zip',makeZip(Object.keys(x.pages).map(s=>({name:href(s,'html'),data:links(x.pages[s],q=>href(q,'html'))}))));
 else if(w==='json-site')download(n+'.site.json',jsonSite(x),'application/json');
 else if(w==='page-html')download(href(S.page,'html'),x.format==='documents'?EXPT.rawpage(x):pageFile(x,S.page,'html'),'text/html');
 else if(w==='page-php')download(href(S.page,'php'),EXPT.php(x),'text/plain')}
/* ---------- graphics and assets ---------- */
const GST={};
const GT=Object.fromEntries((DATA.gtypes||[]).map(t=>[t.id,t]));
const gbase=x=>({...x.colors,head:x.fonts.head,body:x.fonts.body});
const gcols=x=>GST[x.slug]||(GST[x.slug]=gbase(x));
function gvars(t){const v={};KEYS.forEach(k=>v['--c-'+k]=t[k]);['primary','secondary','accent','surface'].forEach(k=>v['--on-'+k]=onc(t[k]));v['--f-head']=`'${t.head}'${CJK}`;v['--f-body']=`'${t.body}'${CJK}`;return v}
const gcss=t=>':root{'+Object.entries(gvars(t)).map(([k,v])=>k+':'+v).join(';')+'}';
function gdoc(x,t){t=t||gbase(x);return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=${x.size.w}"><title>${esc2(x.name)} · ${x.size.w}×${x.size.h}</title><link rel="stylesheet" href="${gfonts(t)}"><style>\n${gcss(t)}\nhtml,body{margin:0;background:#fff}\n</style></head><body>\n${x.html}\n</body></html>\n`}
function gpasses(x,skip){const q=S.q.trim().toLowerCase();if(q&&!matchQ(x,q))return false;
 if(skip!=='type'&&S.gf.type.length&&!S.gf.type.includes(x.type))return false;
 if(skip!=='sty'&&S.gf.sty.length&&!S.gf.sty.some(v=>x.styles.includes(v)))return false;return true}
function gapply(){const x=cur(),t=gcols(x),f=$('#pv');if(!f)return;
 if(f.dataset.fonts!==t.head+'|'+t.body){f.dataset.fonts=t.head+'|'+t.body;f.srcdoc=gdoc(x,t);return}
 const d=f.contentDocument;if(d&&d.documentElement)Object.entries(gvars(t)).forEach(([k,v])=>d.documentElement.style.setProperty(k,v))}
EXPT.grecipe=x=>x.design||'';EXPT.ghtml=x=>gdoc(x,gcols(x));
EXPT.gcanva=x=>{const t=gcols(x),T=(GT[x.type]||{name:x.type}).name.toLowerCase();return`Use Canva to create a NEW ${T} design in the style of "${x.name}". Do not copy or reuse any existing Canva template; build it from scratch using the recipe below.\n\n## Canvas\nCustom size ${x.size.w} × ${x.size.h} px (${x.size.label}).\n\n## Colors (use exactly these hex values)\nPrimary ${t.primary} · Secondary ${t.secondary} · Text ${t.text} · Accent ${t.accent} · Surface/background ${t.surface} · Border/lines ${t.border}\n\n## Fonts\nHeadings: ${t.head} · Body: ${t.body}. If a font is not available in Canva, pick the closest one and tell me which. For Chinese text use Noto Sans SC or Noto Serif SC, and never italic for Chinese headings.\n\n## Design recipe (layout traits, things to avoid, tone). Follow it closely\n${x.design||x.tag}\n\n## Rules\n- Replace all placeholder text with my content below.\n- Where I give no image, leave a clearly labelled placeholder ("Image needed") and list what is missing at the end.\n- Keep text large enough to read at small size.\n- When done, give me the Canva edit link and export a PNG.\n\n## My content\n<headline, supporting text, date/price/CTA, brand name, and any images or logo I upload>`};
EXPT.gprompt=x=>{const t=gcols(x);return`Use the Design Library graphic "${x.name}" (${x.slug}, ${x.type} ${x.size.w}×${x.size.h}) as the reference and design a NEW ${x.type}. Do not copy it.\n\n1. Read its recipe (MCP get_graphic("${x.slug}", format="doc") or library/graphics/${x.slug}/DESIGN.md). Follow the layout traits and the don't list.\n2. Keep the canvas ${x.size.w}×${x.size.h}. Colours and fonts only through CSS variables (current: primary ${t.primary}, secondary ${t.secondary}, text ${t.text}, accent ${t.accent}, surface ${t.surface}, border ${t.border}; fonts ${t.head} / ${t.body}).\n3. Replace all placeholder text with my content. Where I give no image, keep a placeholder that says "Image needed" and tell me.\n4. Chinese text needs Noto Sans SC / Noto Serif SC fallback, and no italic on Chinese headings.\n5. Export a PNG by screenshotting the page at exactly ${x.size.w}×${x.size.h}.\n\nMy brief: <describe the ${x.type} here>`};
const AC=Object.fromEntries((DATA.acats||[]).map(c=>[c.id,c]));
const aurl=x=>'api/graphic/assets/'+x.cat+'/'+x.file;
const acolored=x=>(x.svg||'').replace(/currentColor/g,S.acol).replace('<svg style="width:100%;height:100%" ','<svg ');
EXPT.asvg=x=>acolored(x);
EXPT.ause=x=>`Asset: ${x.name} (${x.slug}) — ${x.cat}, ${x.format}${x.w?', '+x.w+'×'+x.h:''}\nFile: library/assets/${x.cat}/${x.slug}/${x.file}\nPublic: /api/graphic/assets/${x.cat}/${x.file}\n`+(x.format==='svg'?`Single-colour SVG (fill = currentColor). Inline it and set CSS color: ${S.acol}.\n`:'Raster image: use as a layer (img / background-image).\n')+`Use it as one layer of a larger design. Keep colours on CSS variables where possible.`;

/* ---------- names and small helpers ---------- */
const WHO=[['any','Anyone',null,''],...DATA.clients.map(c=>[c.id,c.name,c.industries,c.zh||''])];
const FE={warm:'Warm',minimal:'Clean',elegant:'Elegant',bold:'Bold',playful:'Playful',corporate:'Professional',japanese:'Japanese',retro:'Retro',editorial:'Editorial',futuristic:'Technical',dark:'Dark'};
const PARTS=[['hero','Whole openers'],['price','Prices'],['faq','Questions'],['contact','Contact pages'],['team','Teams'],['footer','Whole footers']];
const TGN={Soft:'Soft',Slide:'Slide',Wipe:'Wipe','3D':'3D',Pattern:'Pattern',Fx:'Special'};
const inWho=(t,w)=>(w[2]||[]).some(k=>t.ind.includes(k)),whoOf=x=>WHO.slice(1).find(w=>inWho(x,w));
const nm=x=>x.name.replace(/'/g,'’'),line=x=>(x.tag||'').split(/: |\. |; ?/)[0].replace(/\.$/,'').replace(/'/g,'’');
const feelOf=x=>FE[(x.styles||[])[0]]||'',low=s=>/^Japanese/.test(s)?s:s[0].toLowerCase()+s.slice(1);
const noCJK=l=>l.filter(s=>!isCJK(s));
const uc=c=>c.toUpperCase();
/* the finished ones with real photos come first; the rest keep the library order */
const FIRST=['restaurant-warm','cafe-bakery','kissa-showa','retro-diner','velvet-churn','whole-fish','fine-dining','cafe-debout','chez-odile','green-acre','hap-lok','seven-seats','wok-and-steam','washoku-note','sugar-and-crumb','daily-table','blue-hour','trailhead-outdoor','thai-touch','oakline-furniture','tsukimi-ryokan','blueprint-build','wedding-photo','pet-boutique'];
const rank=a=>{const p=x=>{const i=FIRST.indexOf(x.slug);return i<0?99:i};return a.map((x,i)=>[x,i]).sort((m,n)=>p(m[0])-p(n[0])||m[1]-n[1]).map(r=>r[0])};
const T_=s=>DATA.templates.find(t=>t.slug===s);
const recents=()=>{try{return JSON.parse(sg('dl_recent','[]')).map(T_).filter(Boolean)}catch(e){return[]}};
const seen=x=>ss('dl_recent',JSON.stringify([x.slug,...recents().map(t=>t.slug).filter(s=>s!==x.slug)].slice(0,8)));
const SORTS=[['','Recommended first'],['seen','Opened lately'],['pages','Most pages first'],['light','Light first'],['dark','Dark first']];

/* ---------- pictures: <slug>.avif cover, -m phone, -full whole page, --<part> one section (tools/gen_page_images.mjs) ---------- */
const jpg=x=>`previews/website/templates/${x.pg}/${x.slug}.jpg?v=${x.pv}`,longH=x=>Math.round(x.h/1.2);
const thumb=(x,k='')=>x.pi?`previews/website/pages/${x.pg}/${x.slug}${k}.avif?v=${x.pi}`:jpg(x);
const shot=(x,eager)=>`<img src="${thumb(x)}" alt="" ${eager?'':'loading="lazy"'} decoding="async" width="1200" height="750" data-jpg="${jpg(x)}">`;
const IMG=n=>`assets/img/${n}.avif?v=${DATA.imgv[n+'.avif']||1}`;
/* parts of a template can be saved on their own; the key is <template>--<part> */
const hasPart=(t,k)=>!!t.pi&&(k==='hero'||!!t.sec[k]);
const PARTN={hero:'opener',price:'prices',faq:'questions',contact:'contact page',team:'team',footer:'footer'};
const PITEMS=DATA.templates.flatMap(t=>PARTS.filter(([k])=>hasPart(t,k)).map(([k])=>({slug:t.slug+'--'+k,name:t.name+' '+PARTN[k],t,k})));
const partTo=(t,k)=>`#/template/${t.slug}${t.sp[k]?'/'+t.sp[k]:''}`,partH=(t,k)=>k==='hero'?750:Math.round(t.sec[k]/1.2);
const partImg=(t,k,lazy)=>`<img src="${k==='hero'?thumb(t):thumb(t,'--'+k)}" alt="" ${lazy?'loading="lazy"':''} decoding="async" width="1200" height="${partH(t,k)}" data-jpg="${jpg(t)}">`;
const fxPic=f=>f.pv?`<img src="previews/website/effects/${f.eg}/${f.cat}/${f.slug}.jpg?v=${f.pv}" alt="" loading="lazy" decoding="async" width="640" height="400">`:'';
const mask=x=>x.format==='svg'?`<i class="mk" style="-webkit-mask-image:url('${aurl(x)}');mask-image:url('${aurl(x)}')"></i>`:`<img src="${aurl(x)}" alt="" loading="lazy" decoding="async">`;

/* ---------- colour families: the hue of the template's liveliest colour ---------- */
const chroma=h=>{const n=parseInt(h.slice(1),16),a=[n>>16&255,n>>8&255,n&255];return Math.max(...a)-Math.min(...a)};
const tint=x=>{const c=x.colors;return[c.primary,c.accent,c.secondary].reduce((a,b)=>chroma(b)>chroma(a)+40?b:a)};
const HUES=[['mono','Black and white','#17191b','黑白灰'],['red','Red','#b9342a','红色'],['orange','Orange','#e47a2e','橙色'],['yellow','Yellow','#f0c443','黄色'],['green','Green','#3f7b4f','绿色'],['teal','Teal','#2f8f8a','青色'],['blue','Blue','#2b4fa8','蓝色'],['purple','Purple','#6a4ba3','紫色'],['pink','Pink','#e08aa4','粉色']];
const hsl=h=>{const n=parseInt(h.slice(1),16),[r,g,b]=[n>>16&255,n>>8&255,n&255].map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,H=d?(M===r?(g-b)/d+6:M===g?(b-r)/d+2:(r-g)/d+4)%6*60:0;return[H,d,(M+m)/2]};
const hueOf=c=>{const[H,d]=hsl(c);return d<.13?'mono':H<14||H>=350?'red':H<38?'orange':H<66?'yellow':H<158?'green':H<196?'teal':H<248?'blue':H<292?'purple':'pink'};
DATA.templates.forEach(x=>{x.cols=[hueOf(tint(x))]});FG.push(['col','Colour',HUES.map(h=>({id:h[0],name:h[1],en:h[0]})),'cols']);
/* a font name set in its own font; only the letters it needs are fetched */
function specFont(f){const id='ff-'+f.replace(/\W+/g,'-');if(!document.getElementById(id)){const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(f).replace(/%20/g,'+')+'&display=swap&text='+encodeURIComponent([...new Set(f)].join(''));document.head.append(l)}return`font-family:'${esc(f)}',var(--ui)`}

/* ---------- icons: one thin line, same weight as the text ---------- */
const IC={websites:'<path d="M2 3h16v14H2zM2 7.5h16M7.500 7.500V17"/>',parts:'<path d="M2 3h16v4H2zM2 10h7v7H2zM12 10h6v7h-6z"/>',assets:'<circle cx="7" cy="7" r="4.500"/><path d="M18 17H8l5-8.500z"/>',projects:'<path d="M2 16.500V4h6l2 2.500h8v10z"/>',guide:'<path d="M10 5C8 3.500 5 3.300 2 4v12c3-.7 6-.5 8 1 2-1.500 5-1.700 8-1V4c-3-.7-6-.5-8 1zM10 5v12"/>',find:'<circle cx="8.500" cy="8.500" r="5.500"/><path d="M12.500 12.500 18 18"/>',down:'<path d="m5 8 5 5 5-5"/>',back:'<path d="m12 4-6 6 6 6"/>',next:'<path d="m8 4 6 6-6 6"/>',check:'<path d="m4 10.500 4 4 8-9"/>',shut:'<path d="M4 4l12 12M16 4 4 16"/>',desktop:'<path d="M1.500 3h17v11h-17zM6 17.500h8"/>',tablet:'<path d="M4 2h12v16H4z"/>',mobile:'<path d="M6 2h8v16H6z"/>'};
const ic=k=>`<svg class="ic" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d=""/>${IC[k]}</svg>`;
/* a choice inside a sentence: the visible words set the width, the real select lies on top */
const choice=(attr,label,opts,cur,cls='')=>`<span class="pick ${cls}"><span aria-hidden="true">${esc2((opts.find(o=>o[0]===cur)||opts[0])[1])}</span>${ic('down')}<select ${attr} aria-label="${label}">${opts.map(o=>`<option value="${esc(o[0])}" ${o[0]===cur?'selected':''}>${esc2(o[1])}</option>`).join('')}</select></span>`;
const strip=(cs,cls='')=>`<span class="strip ${cls}" aria-hidden="true">${cs.map(c=>`<i style="background:${c}"></i>`).join('')}</span>`;
const tplStrip=x=>{const t=st('template',x);return strip(['primary','secondary','accent','surface','border'].map(k=>t[k]))};
const pick=(k,s,cls='')=>{const on=isFav(k,s);return`<button class="b sv ${on?'on':''} ${cls}" data-fav="${k}:${s}" data-cls="${cls}" aria-pressed="${on}">${on?'Saved':cls.includes('to')?'Save to '+esc2(activeProject().name):'Save'}</button>`};
const COPY=()=>`© 2027 Design Library · Powered by <a href="https://grownotic.com" target="_blank" rel="noopener">Grownotic</a>`;
const savedEntries=()=>FAV.map(key=>{const i=key.indexOf(':'),k=key.slice(0,i),s=key.slice(i+1);return{key,k,s,x:items(k).find(a=>a.slug===s)}});

/* ---------- the dashboard frame: graphite rail, page, and sometimes a panel on the right ---------- */
const NAV=[['websites','Websites','#/?s=template'],['parts','Parts','#/parts/price'],['assets','Assets','#/?s=asset'],['projects','My projects','#/saved']];
function workHTML(){const p=activeProject(),T=savedEntries().filter(e=>e.k==='template'&&e.x),B=p.brand;
 return`<p>Working on</p>${choice('data-project-select','Project you are working on',PROJECTS.projects.map(x=>[x.id,x.name]),p.id,'pj')}${T.length?`<div class="mini">${T.slice(0,3).map(e=>`<a href="#/template/${e.s}" aria-label="Open ${esc(nm(e.x))}">${shot(e.x)}</a>`).join('')}</div>`:''}${B?strip([B.c1,B.c2]):''}<a class="t" href="#/saved">Open project</a>`}
function shell(on,body,side=''){const cp=side.includes('class="cp"'),mf=`<footer class="mf"><a class="t" href="#/guide">Guide</a><p>${COPY()}</p></footer>`;const n=([k,t,h])=>`<a href="${h}" ${on===k?'aria-current="page"':''}>${ic(k)}<span>${t}</span></a>`;
 return`<div class="fr ${side?'has':''}"><header class="rail"><a class="logo" href="#/" aria-label="Design Library, home">${LOGO}</a><nav aria-label="Main">${NAV.map(n).join('')}</nav><section class="work" aria-label="Current project">${workHTML()}</section><div class="low"><a class="gd" href="#/guide" ${on==='guide'?'aria-current="page"':''}>${ic('guide')}<span>Guide</span></a><p>${COPY()}</p></div></header>
 <main id="main">${body}${cp?'':mf}</main>${side}${cp?mf:''}</div>`}
const searchBox=(ph,label)=>`<form id="gs" role="search" class="${S.q?'show':''}">${ic('find')}<input type="search" id="q" name="gq" aria-label="${label}" placeholder="${ph}" value="${esc(S.q)}" autocomplete="off"></form><button class="fbtn" data-find aria-label="${label}" aria-controls="gs">${ic('find')}</button>`;

/* ---------- home ---------- */
/* the wall: one column each, [width, '' or 'm' for phone pictures, where it starts, designs]. Phone pictures are build/src/img/wall-<slug>.avif */
const WALL=[[360,'',-90,'pulse-records folio-portfolio sugar-and-crumb blue-hour tsukimi-ryokan'],[196,'m',-250,'restaurant-warm kissa-showa green-acre'],[560,'',-120,'cafe-bakery hap-lok fine-dining washoku-note'],[196,'m',-40,'velvet-churn wok-and-steam cafe-debout'],[360,'',-60,'green-acre retro-diner ippon-dojo hanabi-matsuri blueprint-build'],[196,'m',-180,'seven-seats chez-odile cafe-bakery'],[560,'',-300,'whole-fish daily-table bold-studio kissa-showa'],[196,'m',-90,'oakline-furniture washoku-note hap-lok'],[360,'',-140,'wedding-photo wok-and-steam pet-boutique petal-desk restaurant-warm'],[196,'m',-200,'fine-dining whole-fish retro-diner']];
const wallHTML=()=>`<div class="wall" data-wall aria-hidden="true">${WALL.map(([,m,,l],c)=>l.split(' ').map(T_).filter(Boolean).map(t=>`<a href="#/template/${t.slug}" tabindex="-1" draggable="false" data-c="${c}"><img alt="" draggable="false" decoding="async" data-src="${m?IMG('wall-'+t.slug):thumb(t)}" data-jpg="${jpg(t)}"><span>${esc2(nm(t))}</span></a>`).join('')).join('')}</div>`;
const HOMEWHO=[['food','Menus, bookings and a picture that makes people hungry.','home-food'],['home','Rooms, materials and finished work, with a way to ask for a quote.','home-home'],['edu','Timetables, fees and a free trial people can book themselves.','home-edu']];
const feelPic=(s,k,c)=>{const t=T_(s)||DATA.templates.find(x=>(x.styles||[]).includes(k));return`<a class="${c}" href="#/?s=template&sty=${k}"><img src="${thumb(t,'-full')}" alt="" loading="lazy" decoding="async" width="1200" height="1500" data-jpg="${jpg(t)}"><strong>${FE[k]}</strong></a>`};
function homeView(){const W=WHO.slice(1),big=HOMEWHO.map(([id,say,pic])=>[W.find(w=>w[0]===id),say,pic]).filter(r=>r[0]),menu=T_('restaurant-warm'),L=(n,h)=>`<a class="t" href="${h}">${n}</a>`;
 return`<header class="htop"><a class="logo" href="#/" aria-label="Design Library, home">${LOGO}</a><button class="menu" data-menu aria-expanded="false" aria-controls="hnav">Menu</button><nav id="hnav" aria-label="Main">${NAV.map(([,n,h])=>`<a href="${h}">${n}</a>`).join('')}</nav></header>
 <main id="main"><section class="hero">${wallHTML()}<button class="hold" data-hold aria-label="${wallHeld?'Let the wall move':'Stop the wall moving'}">${HOLD[+wallHeld]}</button><div class="hc"><h1>Websites, ready to move into.</h1><p><a class="b k" href="#/?s=template">Browse websites</a><span>or drag the wall to look around</span></p></div></section>
 <section class="hs who"><h2>Who is it for?</h2>${big.map(([w,say,pic])=>`<article><a href="#/?s=template&g=${w[0]}" tabindex="-1" aria-hidden="true"><img src="${IMG(pic)}" alt="" loading="lazy" decoding="async" width="1440" height="900"></a><div><h3>${w[1]}</h3><p>${say}</p>${L('See '+low(w[1]),'#/?s=template&g='+w[0])}</div></article>`).join('')}<ul>${W.filter(w=>!big.some(r=>r[0]===w)).map(w=>`<li><a href="#/?s=template&g=${w[0]}">${w[1]}</a></li>`).join('')}</ul></section>
 <section class="hs feel"><h2>What should it feel like?</h2>${feelPic('cafe-debout','minimal','f1')}${feelPic('seven-seats','japanese','f2')}${feelPic('retro-diner','bold','f3')}<p>${['warm','elegant','playful','retro','editorial','dark'].map(k=>L(FE[k],'#/?s=template&sty='+k)).join('')}</p></section>
 <section class="swap"><div><h2>Start with this one.</h2><img src="${IMG('home-before')}" alt="The Crumb &amp; Co bakery website in yellow and blue" loading="lazy" decoding="async" width="1400" height="760"><p>Crumb &amp; Co, as it comes</p>${strip(['#ffe06a','#1636a8','#ffffff'])}<p class="say2">Type the client’s name and pick two colours. Every website in the library changes with them.</p></div><div><h2>Hand over theirs.</h2><img src="${IMG('home-after')}" alt="The same website as Rumah Roti, in green" loading="lazy" decoding="async" width="1400" height="760"><p>Rumah Roti, same website</p>${strip(['#d9e48a','#173f35','#ffffff'])}<a class="b lt" href="#/saved">Try your client’s colours</a></div></section>
 <section class="hs one"><h2>Only need one part?</h2><p>Take a price list, a booking form or a menu, and drop it into a page you already have.</p><div class="og">${[['Prices','#/parts/price',1216],['Bookings','#/parts/contact',1270],['Menus',menu?partTo(menu,'price'):'#/parts/price',1135]].map(([n,h,y],i)=>`<a href="${h}"><img src="${IMG('home-part-'+(i+1))}" alt="" loading="lazy" decoding="async" width="1000" height="${y}"><strong>${n}</strong></a>`).join('')}</div>
 <p class="mv"><span>Things that move</span>${[['Buttons','#/?s=effect&ec=buttons'],['Menus','#/?s=effect&ec=header'],['Scroll effects','#/?s=effect&ec=scroll'],['Page transitions','#/?s=transition'],['Loaders','#/?s=effect&ec=loaders']].map(r=>L(...r)).join('')}</p></section>
 <section class="keep"><img src="${IMG('home-keep')}" alt="" loading="lazy" decoding="async" width="1800" height="1125"><div><h2>Keep the shortlist in one place.</h2><p>Save designs to a project, add the client’s colours and send one link.</p><a class="b k" href="#/saved">Start a project</a></div></section></main>
 <footer class="hf"><a class="logo" href="#/" aria-label="Design Library, home">${LOGO}</a><a class="t" href="#/guide">Guide</a><p>${COPY()}</p></footer>`}
/* the wall goes on for ever in every direction: a column that leaves on one side comes back on the other.
   It drifts slowly until someone holds it, and a press that did not move is an ordinary link. */
const HOLD=['<svg class="ic" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M7 4v12M13 4v12"/></svg>','<svg class="ic" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M6 4v12l10-6z"/></svg>'];
let wallX=0,wallY=0,wallHeld=false,wall=null;
function startWall(){const w=$('[data-wall]');wall=null;if(!w)return;
 const A=$$('a',w).map(el=>({el,im:$('img',el),c:+el.dataset.c})),G=16,mod=(n,m)=>(n%m+m)%m;let W,H,TW,cols,wide,vx=0,vy=0,d=null,over=false,seen=true,last=0,raf=0,moved=false;
 const layout=()=>{W=w.clientWidth;H=w.clientHeight;const sum=WALL.reduce((n,c)=>n+c[0]+G,0),k=Math.max(Math.min(1.35,Math.max(.62,W/1440)),H/830,W/(sum-580));let x=-150*k;
  cols=WALL.map(([cw])=>{const o={x,w:cw*k,h:0};x+=(cw+G)*k;return o});TW=sum*k;wide=560*k;
  A.forEach(a=>{const c=cols[a.c];a.h=c.w*(WALL[a.c][1]?844/390:.625);a.y=c.h;c.h+=a.h+G*k;a.el.style.width=c.w+'px';a.el.style.height=a.h+'px'});cols.forEach((c,i)=>{c.y=WALL[i][2]*k});paint()};
 const paint=()=>{A.forEach(a=>{const c=cols[a.c],X=mod(c.x+wallX+wide,TW)-wide,Y=mod(c.y+a.y+wallY+a.h,c.h)-a.h;a.el.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`;
  if(a.im.dataset.src&&X<W+240&&X+c.w>-240&&Y<H+240){a.im.src=a.im.dataset.src;delete a.im.dataset.src}})};
 const drift=()=>!wallHeld&&!calm.matches&&!over;
 const step=n=>{raf=0;if(!w.isConnected||!seen)return;const s=Math.min(50,n-last||16)/1000;last=n;
  if(!d){const f=Math.pow(.05,s),tx=drift()?-20:0,ty=drift()?-9:0;vx=tx+(vx-tx)*f;vy=ty+(vy-ty)*f;wallX+=vx*s;wallY+=vy*s;paint();if(!drift()&&Math.hypot(vx,vy)<2){vx=vy=0;return}}
  go()};
 const go=()=>{if(!raf)raf=requestAnimationFrame(step)},wake=()=>{if(!raf){last=performance.now();go()}};
 w.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});w.addEventListener('pointerleave',()=>{over=false;wake()});
 w.addEventListener('pointerdown',e=>{if(e.button)return;d={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId};moved=false;vx=vy=0});
 w.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const x=e.clientX-d.x,y=e.clientY-d.y;if(!moved){if(Math.hypot(x,y)<6)return;moved=true;w.setPointerCapture(d.id);w.classList.add('grab')}
  const n=performance.now(),s=Math.max(8,n-d.t)/1000;vx=vx*.6+x/s*.4;vy=vy*.6+y/s*.4;wallX+=x;wallY+=y;d.x=e.clientX;d.y=e.clientY;d.t=n;paint()});
 const end=()=>{if(!d)return;if(performance.now()-d.t>90||calm.matches)vx=vy=0;const m=Math.hypot(vx,vy);if(m>2600){vx*=2600/m;vy*=2600/m}d=null;w.classList.remove('grab');wake()};
 w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);
 w.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);w.addEventListener('dragstart',e=>e.preventDefault());
 w.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();wallX-=e.deltaX;paint()},{passive:false});
 new IntersectionObserver(es=>{seen=es[es.length-1].isIntersecting;if(seen)wake()}).observe(w);
 wall={layout,wake};layout();wake()}
function holdWall(b){wallHeld=!wallHeld;b.innerHTML=HOLD[+wallHeld];b.setAttribute('aria-label',wallHeld?'Let the wall move':'Stop the wall moving');if(wall)wall.wake()}

/* ---------- Websites ---------- */
const multi=()=>[...(S.grp.length>1?S.grp.map(id=>['g',id,WHO.find(w=>w[0]===id)[1]]):[]),...(S.f.sty.length>1?S.f.sty.map(id=>['sty',id,FE[id]||YL[id]]):[]),...(S.f.type.length>1?S.f.type.map(id=>['type',id,TL[id]]):[]),...(S.f.col.length>1?S.f.col.map(id=>['col',id,HUES.find(h=>h[0]===id)[1]]):[]),...S.f.ind.map(id=>['ind',id,IL[id]])];
const anyF=()=>S.grp.length||S.q.trim()||FG.some(([k])=>S.f[k].length);
const sayWeb=()=>`Websites for ${choice('data-ask="who"','Who the website is for',WHO.map(w=>[w[0],low(w[1])]),S.grp[0]||'any')} that feel ${choice('data-ask="feel"','How it should feel',[['any','any way'],...DATA.styletax.map(s=>[s.id,low(FE[s.id]||s.name)])],S.f.sty[0]||'any')}`;
const huesHTML=()=>HUES.map(h=>{const n=DATA.templates.some(x=>passes(x,'col')&&x.cols[0]===h[0]),on=S.f.col.includes(h[0]);return`<button data-hue="${h[0]}" aria-pressed="${on}" aria-label="${h[1]}" title="${h[1]}" style="background:${h[2]}" ${n||on?'':'disabled'}>${on?ic('check'):''}</button>`}).join('');
const filtHTML=()=>`<span class="lb" id="hl">Main colour</span><span class="hues" role="group" aria-labelledby="hl">${huesHTML()}</span>${choice('data-ask="type"','Type of site',[['any','Type of site'],...DATA.types.map(t=>[t.id,t.name])],S.f.type[0]||'any','ty')}${choice('data-sort','Order',SORTS,S.sort,'ty msrt')}${anyF()?'<button class="t" data-fclear>Clear</button>':''}`;
const card=x=>`<article class="card ${isWide()&&peekCur()===x?'on':''}"><a class="pic" href="#/template/${x.slug}" data-peek="${x.slug}" ${brand().on?`data-frame="template:${x.slug}"`:''} aria-label="${esc(nm(x))}">${brand().on?'':shot(x)}</a><h2><a href="#/template/${x.slug}" tabindex="-1" data-peek="${x.slug}">${esc2(nm(x))}</a></h2><span>${feelOf(x)}</span></article>`;
const brandNote=()=>{const p=activeProject();return p.brand&&p.brand.on?`<p class="note">These are shown in the colours of ${esc2(p.brand.name||p.name)}. <button class="t" data-brandoff>Show the original colours</button></p>`:''};
function resultsHTML(){if(where()==='asset')return assetResults();const a=list(),q=S.q.trim().toLowerCase(),m=multi(),near=!a.length&&q?suggestions(q):[];
 const more=q?[['effect','Parts that move','#/?s=effect'],['transition','Page transitions','#/?s=transition'],['asset','Assets','#/?s=asset']].filter(([k])=>items(k).some(x=>matchQ(x,q))):[];
 return`${brandNote()}${m.length?`<p class="chips">${m.map(([k,id,n])=>`<button data-unf="${k}:${id}" aria-label="Remove ${esc(n)}">${esc2(n)}${ic('shut')}</button>`).join('')}</p>`:''}${a.length?`<div class="grid">${a.map(card).join('')}</div>`:`<div class="none"><h2>${S.sort==='seen'?'Nothing opened yet':'Nothing fits all of that'}</h2><p>${S.sort==='seen'?'Open a design and it will be kept here.':'Try another word, or let go of one choice.'}</p><p class="chips">${near.map(s=>`<button data-suggest="${s.k}:${s.id}">${esc2(s.k==='sty'?FE[s.id]||s.name:s.name)}</button>`).join('')}<button data-fclear>Clear everything</button></p></div>`}${more.length?`<p class="alsoin"><span>Also has “${esc2(S.q.trim())}”</span>${more.map(([,n,h])=>`<a class="t" href="${h}&q=${encodeURIComponent(S.q.trim())}">${n}</a>`).join('')}</p>`:''}`}
function countText(){const w=where(),n=peekList().length;return w==='palette'?'Colour palettes':n?`${n} found`:'Nothing found'}
const sideHTML_=()=>`<aside class="peek" id="peek" aria-label="Quick look"></aside>`;
const findView=()=>shell('websites',`<div class="top">${searchBox('Search a name, a client or a feature','Search websites')}${choice('data-sort','Order',SORTS,S.sort,'srt')}</div><h1 class="say" id="say">${sayWeb()}</h1><div class="filt" id="filt">${filtHTML()}</div><p class="vh" id="fcount" role="status">${countText()}</p><div id="results">${resultsHTML()}</div>`,sideHTML_());

/* ---------- Parts: where on the page, then which kind ---------- */
const AREAS=[['head','Headers and menus',[['e','header','Headers'],['e','nav','Menus']]],['open','Openers and titles',[['p','hero','Whole openers'],['e','hero','Openers that move'],['e','headings','Titles'],['e','text','Text']]],['content','Content',[['p','team','Teams'],['p','faq','Questions'],['e','cards','Cards'],['e','images','Pictures'],['e','carousels','Sliders'],['e','stats','Numbers'],['e','accordion','Folding text'],['e','testimonials','Reviews'],['e','timeline','Steps'],['e','video','Video'],['e','widgets','Widgets'],['e','marquee','Moving lines']]],['sell','Selling',[['p','price','Prices'],['e','pricing','Price tables'],['e','ecom','Products and baskets']]],['contact','Contact',[['p','contact','Contact pages'],['e','forms','Forms'],['e','buttons','Buttons'],['e','modal','Pop-ups']]],['foot','Footers',[['p','footer','Whole footers'],['e','footer','Footers that move']]]];
const ANYW=[['bg','Backgrounds',[['e','backgrounds','Backgrounds'],['e','decor','Decoration'],['e','dividers','Dividers'],['e','icons','Icons and badges'],['e','cursor','Pointer']]],['scroll','Scroll effects',[['e','scroll','Scroll effects']]],['move','Page transitions',[['t','','All'],...DATA.ptgroups.map(g=>['t',g,TGN[g]||g])]],['load','Loaders',[['e','loaders','Loaders']]]];
const hasTab=([k,id])=>k==='p'?PITEMS.some(p=>p.k===id):k==='e'?DATA.effects.some(f=>f.cat===id):!id||DATA.transitions.some(t=>t.group===id);
const tabHref=([k,id])=>k==='p'?'#/parts/'+id:k==='e'?'#/?s=effect&ec='+id:'#/?s=transition'+(id?'&tg='+id:'');
const curTab=()=>S.parts?['p',S.part]:S.sec==='effect'?['e',S.ecat]:['t',S.tgrp];
const inArea=a=>{const c=curTab();return a[2].some(t=>t[0]===c[0]&&t[1]===c[1])};
const SK={head:[[78,44,5,12],[85,44,5,12],[92,44,5,12]],open:[[6,70,34,4],[6,78,22,4],[70,14,24,72]],content:[[6,70,28,18],[36,70,28,18],[66,70,28,18],[60,20,34,3],[60,28,34,3],[60,36,20,3]],sell:[[50,20,26,5],[84,20,10,5],[50,43,26,5],[84,43,10,5],[50,66,26,5],[84,66,10,5]],contact:[[50,18,44,18],[50,42,44,18],[74,68,20,18]],foot:[[50,26,11,6],[66,26,11,6],[82,26,11,6],[50,44,11,6],[66,44,11,6],[82,44,11,6],[50,62,8,6],[66,62,8,6],[82,62,8,6]]};
const mapHTML=()=>{const q=S.q.trim(),go1=a=>tabHref(a[2].find(hasTab)||a[2][0]);return`<div class="map">${AREAS.map(a=>`<a class="m-${a[0]}" href="${go1(a)}" ${!q&&inArea(a)?'aria-current="true"':''}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${SK[a[0]].map(r=>`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join('')}</svg><span>${a[1]}</span></a>`).join('')}</div><p class="lb">Anywhere on the page</p><div class="any">${ANYW.map(a=>`<a href="${go1(a)}" ${!q&&inArea(a)?'aria-current="true"':''}>${a[1]}</a>`).join('')}</div>`};
const partList=()=>{const q=S.q.trim().toLowerCase();return rank(DATA.templates.filter(t=>hasPart(t,S.part)&&(!S.pwho||inWho(t,WHO.find(w=>w[0]===S.pwho)))&&(!q||matchQ(t,q))))};
const pslug=x=>x.t?x.t.slug+'--'+x.k:x.slug;
/* a transition card is its own CSS stopped halfway between two pages; pointing at it plays the movement once */
const trPic=t=>`<span class="tr" data-frame="transition:${t.slug}" data-w="900" data-still></span>`;
const stillDoc=t=>`<!doctype html><html><head><meta charset="utf-8"><style>:root{--pt-dur:${t.dur||600}ms}html,body{margin:0;height:100%;overflow:hidden;background:#d3d8db;isolation:isolate}.o,.n{position:absolute;inset:0;padding:64px;font:400 128px/1 'Kumbh Sans',Arial,sans-serif;letter-spacing:-.02em}.o{background:#fff;color:#17191b}.n{background:#17191b;color:#fff}.o i,.n i{position:absolute;left:64px;right:64px;bottom:64px;height:42%;background:#d3d8db}.n i{background:#8a4526}${t.css.replace(/@view-transition\s*\{[^}]*\}/g,'').replace(/::view-transition-old\(root\)/g,'.o').replace(/::view-transition-new\(root\)/g,'.n').replace(/::view-transition-group\(root\)/g,'.g').replace(/::view-transition(?=\s*\{)/g,'body')}</style></head><body><div class="o">About<i></i></div><div class="n">Contact<i></i></div></body></html>`;
function halfway(f){const d=f.contentDocument;if(!d||!d.getAnimations)return;const a=d.getAnimations(),end=Math.max(0,...a.map(x=>x.effect.getComputedTiming().endTime));a.forEach(x=>{x.pause();x.currentTime=end*.4})}
function playStill(p){const f=$('iframe',p);if(calm.matches||!f||!f.contentDocument)return;const a=f.contentDocument.getAnimations();clearTimeout(p.tm);a.forEach(x=>{x.currentTime=0;x.play()});p.tm=setTimeout(()=>f.isConnected&&halfway(f),Math.max(0,...a.map(x=>x.effect.getComputedTiming().endTime))+700)}
const pcPic=(w,x)=>w==='part'?partImg(x,S.part,1):w==='effect'?fxPic(x):trPic(x);
const pcard=(w,x)=>`<button class="pc" data-peek="${x.slug}" aria-label="Show ${esc(nm(x))}"><span class="pp">${pcPic(w,x)}</span><strong>${esc2(nm(x))}</strong></button>`;
function featHTML(){const w=where(),x=peekCur();if(!x)return'';if(w==='part'){const p=S.part,k=x.slug+'--'+p;return`<div class="fp long" tabindex="0" role="region" aria-label="${esc(nm(x))}, larger">${partImg(x,p)}</div><div class="fb"><strong>${esc2(nm(x))}</strong><a class="t" href="${partTo(x,p)}">Open the page</a><button class="b" data-pkcopy="template:${x.slug}:part">Copy code</button>${pick('part',k)}</div>`}
 const T=w==='transition';return`<div class="fp" id="pstage" data-frame="${w}:${x.slug}" data-w="${innerWidth<700?520:860}" data-play></div><div class="fb"><strong>${esc2(nm(x))}</strong><a class="t" href="#/${w}/${x.slug}">Customise</a><button class="b" data-pkcopy="${w}:${x.slug}:${T?'ptcss':'snip'}">Copy code</button>${pick(w,x.slug)}</div>`}
function partsGrid(){const w=where(),a=peekList(),q=S.q.trim();if(!a.length)return`<div class="none"><h2>Nothing called “${esc2(q)}” here</h2><p>Try another word, or choose a place on the page.</p><p class="chips"><button data-unq>Clear the search</button></p></div>`;
 const c=peekCur();return`<div class="pg ${a.length<3?'few':''}"><section class="feat" id="feat" aria-label="Chosen part">${featHTML()}</section>${a.filter(x=>x!==c).map(x=>pcard(w,x)).join('')}</div>`}
function partsView(){const q=S.q.trim(),area=[...AREAS,...ANYW].find(inArea)||AREAS[3],c=curTab();const tabs=q?[['p','Parts of a website',DATA.templates.some(t=>matchQ(t,q.toLowerCase()))],['effect','Parts that move',DATA.effects.some(t=>matchQ(t,q.toLowerCase()))],['transition','Page transitions',DATA.transitions.some(t=>matchQ(t,q.toLowerCase()))]].filter(r=>r[2]):area[2].filter(hasTab);
 return shell('parts',`<div class="top">${searchBox('Search a part, for example booking or menu','Search parts')}</div><div class="pl"><div class="where"><h1 class="say sm">Where on the page?</h1>${mapHTML()}</div><div class="what"><div class="ah"><h2>${q?`“${esc2(q)}”`:area[1]}</h2><div class="tabs">${q?tabs.map(([k,n])=>`<button data-psec="${k}" ${(S.parts?'p':S.sec)===k?'aria-current="true"':''}>${n}</button>`).join(''):tabs.length>1?tabs.map(t=>`<a href="${tabHref(t)}" ${t[0]===c[0]&&t[1]===c[1]?'aria-current="true"':''}>${t[2]}</a>`).join(''):''}</div>${S.parts?choice('data-pwho','Show parts from websites for',[['','From any website'],...WHO.slice(1).filter(w=>DATA.templates.some(t=>hasPart(t,S.part)&&inWho(t,w))).map(w=>[w[0],w[1]])],S.pwho,'ty'):''}</div><p class="vh" id="fcount" role="status">${countText()}</p><div id="results">${partsGrid()}</div></div></div>`)}

/* ---------- Assets ---------- */
const ASET=[['all','everything','All'],['sticker','stickers','Stickers'],['frame','frames','Frames'],['line','lines','Lines'],['shape','shapes','Shapes'],['icon','icons','Icons'],['texture','textures','Textures'],['background','backgrounds','Backgrounds'],['photo','photos','Photos'],['cutout','cut-outs','Cut-outs'],['mockup','mock-ups','Mock-ups'],['logo','logos','Logos']].filter(a=>a[0]==='all'||DATA.assets.some(x=>x.cat===a[0]));
const pbrand=()=>activeProject().brand;
const acols=()=>{const B=pbrand(),n=B&&(B.name||activeProject().name);return[...(B?[[B.c1,n+'’s main colour'],[B.c2,n+'’s second colour']]:[]),['#17191b','black'],['#ffffff','white'],...HUES.slice(1).map(h=>[h[2],low(h[1])])]};
const setA=c=>{S.acol=c.toLowerCase();S.acolFor=activeProject().id};
const acolInit=()=>{if(S.acolFor!==activeProject().id){const B=pbrand();setA(B?B.c1:'#17191b')}};
const abgOf=()=>{const B=pbrand(),c=[B&&B.c2,'#f0f2f3','#17191b'].filter(Boolean);return c.find(b=>ratio(b,S.acol)>=2)||c[c.length-1]};
const sayAsset=()=>{const o=acols();if(!o.some(c=>c[0].toLowerCase()===S.acol))o.push([S.acol,uc(S.acol)]);return`Show me ${choice('data-acat','What to show',[...ASET.map(a=>[a[0],a[1]]),['palette','colour palettes']],S.sec==='graphic'?'all':S.ac)}${S.ac==='palette'?'':` in ${choice('data-acolor','Colour of the graphics',o.map(c=>[c[0].toLowerCase(),c[1]]),S.acol)}`}`};
const PAL=DATA.palettes.map((p,i)=>({slug:'pal-'+i,name:p.name,p,i}));
const palCard=p=>`<button class="plc" data-peek="${p.slug}" aria-pressed="${isWide()&&peekCur()===p}"><span>${[0,1,3,5,4].map(i=>`<i style="background:${p.p.c[i]}"></i>`).join('')}</span><strong>${esc2(p.name)}</strong></button>`;
const palList=()=>{const q=S.q.trim().toLowerCase();return PAL.filter(p=>(S.pcat==='one'||p.p.cat===S.pcat)&&(!q||(p.name+' '+p.p.cat).toLowerCase().includes(q)))};
const PAL5=['Bakery','Terracotta','Green Juice','Midnight Brass','Coastal'].map(n=>PAL.find(p=>p.name===n)).filter(Boolean);
function assetResults(){const q=S.q.trim();if(S.sec==='graphic')return`<div class="grid">${list().map(x=>`<article class="card"><a class="pic" href="#/graphic/${x.slug}" data-frame="graphic:${x.slug}" aria-label="${esc(nm(x))}"></a><h2><a href="#/graphic/${x.slug}">${esc2(nm(x))}</a></h2><span>${x.size.w} × ${x.size.h}</span></article>`).join('')||'<div class="none"><h2>No finished graphics yet</h2><p>Stickers, frames, lines and icons are under Assets.</p><p class="chips"><a href="#/?s=asset">See the assets</a></p></div>'}</div>`;
 if(S.ac==='palette'){const l=palList();return`<div class="ah"><h2>Colour palettes</h2>${choice('data-pcatv','Kind of palette',[['one','Every kind'],...DATA.pcats.map(c=>[c.id,c.name])],S.pcat,'ty')}</div>${l.length?`<div class="pls all">${l.map(palCard).join('')}</div>`:noneA()}`}
 const a=S.ac==='all'?arank(list()):list();return`${q||S.ac!=='all'?'':`<div class="ah"><h2>Colour palettes</h2><button class="t end" data-acat="palette">See every palette</button></div><div class="pls">${PAL5.map(palCard).join('')}</div>`}<div class="ah gr"><h2>Graphics</h2><div class="tabs">${ASET.map(t=>`<button data-acat="${t[0]}" ${!q&&S.ac===t[0]?'aria-current="true"':''}>${t[2]}</button>`).join('')}</div></div>${a.length?`<div class="tray" style="--ac:${S.acol};--ab:${lum(S.acol)>.6?'#202326':'#fff'};--as:${abgOf()}">${a.map(x=>`<button data-peek="${x.slug}" aria-label="${esc(nm(x))}" title="${esc(nm(x))}" aria-pressed="${isWide()&&peekCur()===x}">${mask(x)}</button>`).join('')}</div>`:noneA()}`}
const noneA=()=>`<div class="none"><h2>Nothing called “${esc2(S.q.trim())}”</h2><p>Try another word, for example arrow, frame or badge.</p><p class="chips"><button data-unq>Clear the search</button></p></div>`;
/* a mix of kinds first, so the tray does not open on a row of plain lines */
const AFIRST=['price-tag','badge-seal','badge-starburst-24','burst-comic','ribbon-banner','arrow-circle','frame-ticket','frame-stamp','frame-arch','frame-bubble','frame-polaroid','frame-label-tag','underline-brush','circle-scribble','arrow-curved','rule-wave','corner-brackets','rule-zigzag','blob-a','sparkle-4','half-circle','quarter-circle','star-8','starburst-16'];
const arank=a=>[...a].sort((x,y)=>(AFIRST.indexOf(x.slug)+1||99)-(AFIRST.indexOf(y.slug)+1||99));
const assetView=()=>shell('assets',`<div class="top">${searchBox('Search a shape, for example arrow or badge','Search assets')}</div><h1 class="say" id="say">${sayAsset()}</h1><p class="vh" id="fcount" role="status">${countText()}</p><div id="results">${assetResults()}</div>`,S.sec==='graphic'?'':sideHTML_());
/* a PNG at the chosen width, drawn in the browser */
async function pngOf(x){await loadA(x);const d=new DOMParser().parseFromString(acolored(x),'image/svg+xml').documentElement,h=Math.round(S.asize*(x.h||1)/(x.w||1));d.setAttribute('width',S.asize);d.setAttribute('height',h);const u=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(d)],{type:'image/svg+xml'})),i=new Image();try{await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=u});const c=document.createElement('canvas');c.width=S.asize;c.height=h;c.getContext('2d').drawImage(i,0,0,S.asize,h);const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)throw 0;download(x.slug+'.png',b)}finally{URL.revokeObjectURL(u)}}

/* ---------- the quick look on the right, and which item it shows ---------- */
const isWide=()=>innerWidth>=1180;
const where=()=>S.parts?'part':S.sec==='effect'||S.sec==='transition'?S.sec:S.sec==='asset'||S.sec==='graphic'?'asset':'template';
const peekKey=()=>{const w=where();return w==='asset'&&S.ac==='palette'?'palette':w};
const peekList=()=>S.parts?partList():where()==='asset'?S.ac==='palette'?palList():S.ac==='all'?arank(list()):list():list();
const peekCur=()=>{const l=peekList(),k=S.pk[peekKey()];if(k&&/^pal-/.test(k)&&where()==='asset')return PAL.find(p=>p.slug===k);return l.find(x=>x.slug===k)||(k&&where()==='asset'&&DATA.assets.find(x=>x.slug===k))||l[0]};
const shut='<button class="shut" data-unpeek aria-label="Close">'+ic('shut')+'</button>';
const dl=(r)=>`<dl class="rows">${r.filter(x=>x[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const pagesOf=x=>{const l=[...new Set(noCJK(x.pagelist.map(p=>p.label)))].slice(0,8);return l.length?esc2(l.map((s,i)=>i?low(s):s).join(', ')):''};
const worksFor=x=>esc2(x.ind.map((i,n)=>n?low(IL[i]||''):IL[i]).filter(Boolean).join(', '));
function peekHTML(){const w=where(),x=peekCur();if(!x||S.sec==='graphic')return'';
 if(x.p){const p=x.p,n=['Main','Second','Text','Accent','Background','Lines'];return`${shut}<div class="big pl6">${p.c.map((c,i)=>`<button data-copytext="${c}" style="background:${c};color:${onc(c)}" aria-label="Copy ${n[i]} ${uc(c)}"><span>${n[i]}</span><span>${uc(c)}</span></button>`).join('')}</div><div class="pb"><h2>${esc2(p.name)}</h2><p>${esc2((DATA.pcats.find(c=>c.id===p.cat)||{}).name||'')}. Press a colour to copy it.</p><div class="acts"><button class="b w" data-palcopy="${x.i}">Copy all six as CSS</button><button class="b o" data-palbrand="${x.i}">Use for ${esc2(activeProject().name)}</button></div></div>`}
 if(w==='asset'){const svg=x.format==='svg',B=pbrand(),cs=[...new Set([...(B?[B.c1,B.c2]:['#b9342a','#f0c443']),'#17191b','#ffffff',S.acol].map(c=>c.toLowerCase()))].slice(0,5),full=['texture','background'].includes(x.cat),pg=T_('cafe-bakery')||DATA.templates[0];
  return`${shut}<div class="big as" id="abig" style="background:${abgOf()};color:${S.acol}"><div id="apreview" class="${full?'full':''}">${svg?(x.svg||''):`<img src="${aurl(x)}" alt="">`}</div></div><div class="pb"><h2>${esc2(nm(x))}</h2><p>${svg?'Stays sharp at any size.':`${x.format.toUpperCase()}, ${x.w} × ${x.h} px`}</p>${svg?`<h3>Colour</h3><div class="cs5" role="group" aria-label="Colour">${cs.map(c=>`<button data-aset="${c}" style="background:${c}" aria-label="${uc(c)}" aria-pressed="${c===S.acol}"></button>`).join('')}</div><label class="t anyc">Pick another colour<input type="color" data-acolor value="${S.acol}"></label>`:''}
  <h3>On a real page</h3><div class="onp">${shot(pg)}<div class="${full?'full':''}" style="color:${S.acol}">${svg?mask(x):`<img src="${aurl(x)}" alt="">`}</div></div>${svg?`<label class="rng sz"><span>Picture size<output id="v-asize">${S.asize} px wide</output></span><input type="range" data-asize min="80" max="2000" step="20" value="${S.asize}" style="--p:${pct(S.asize,80,2000)}%"></label>`:''}
  <div class="acts">${svg?`<button class="b w" data-pkcopy="asset:${x.slug}:asvg">Copy the SVG</button><button class="b o" data-pkpng="${x.slug}">Download PNG</button>`:`<button class="b w" data-pkdl="${x.slug}">Download ${x.format.toUpperCase()}</button>`}${pick('asset',x.slug,'o to')}</div><p class="lks">${svg?`<button class="t" data-pkdl="${x.slug}">Download SVG</button>`:''}<button class="t" data-pkcopy="asset:${x.slug}:ause">Copy for AI</button></p></div>`}
 const t=st('template',x);return`${shut}<div class="big long" ${brand().on?`data-frame="template:${x.slug}" data-touch`:`tabindex="0" role="region" aria-label="${esc(nm(x))}, whole page"`}>${brand().on?'':x.pi?`<img src="${thumb(x,'-full')}" alt="" decoding="async" width="1200" height="${longH(x)}" data-jpg="${jpg(x)}">`:shot(x,1)}</div><div class="pb"><h2>${esc2(nm(x))}</h2><p>${esc2(line(x))}.</p>${tplStrip(x)}<div class="fnts"><p><span style="${specFont(t.head)}">${esc2(t.head)}</span><small>Headings</small></p><p><span style="${specFont(t.body)}">${esc2(t.body)}</span><small>Text</small></p></div>${dl([['Pages',pagesOf(x)],['Works for',worksFor(x)]])}<div class="acts"><a class="b w" href="#/template/${x.slug}">Open and customise</a>${pick('template',x.slug,'o to')}</div></div>`}
async function fillPeek(){if(where()!=='asset')return;const x=peekCur();if(!x||x.format!=='svg'||x.svg!==undefined)return;try{await loadA(x)}catch(e){return}if(peekCur()===x&&$('#apreview'))$('#apreview').innerHTML=x.svg}
function drawPeek(){const c=peekCur(),p=$('#peek'),f=$('#feat');if(p){p.innerHTML=peekHTML();p.scrollTop=0;p.hidden=!p.innerHTML;$$('.card').forEach(a=>{const on=isWide()&&!!c&&!!$(`[data-peek="${c.slug}"]`,a);a.classList.toggle('on',on)});$$('button[data-peek]').forEach(b=>b.setAttribute('aria-pressed',isWide()&&!!c&&b.dataset.peek===c.slug));fillPeek()}else if(f)$('#results').innerHTML=partsGrid()}
function closePeek(){const c=peekCur();document.body.classList.remove('peeking');const b=c&&$(`[data-peek="${c.slug}"]`);if(b)b.focus({preventScroll:true})}

/* ---------- the workspace: one website, effect, transition or graphic ---------- */
const cur=()=>S.route&&items(S.route.kind).find(x=>x.slug===S.route.slug);
const DEVS=[['desktop','Computer'],['tablet','Tablet'],['mobile','Phone']];
const UNIT={radius:' px',ptdur:' ms',dur:' ms',scale:'%',speed:'%'};
const pct=(v,a,b)=>Math.round((v-a)/(b-a)*1000)/10;
const range=(k,n,t,min,max,step=1)=>`<label class="rng"><span>${n}<output id="v-${k}">${t[k]}${UNIT[k]||'%'}</output></span><input type="range" data-r="${k}" min="${min}" max="${max}" step="${step}" value="${t[k]}" style="--p:${pct(t[k],min,max)}%"></label>`;
function dimRow(key,n,t){const u=t[key+'U'],r=key==='w'?(u==='px'?[900,1800,10]:[50,100,1]):(u==='px'?[24,240,2]:[50,160,1]);
 return`<div class="rng"><span>${n}<span class="un" role="group" aria-label="${n}, unit"><output id="v-${key}">${t[key]}</output>${['px','%'].map(a=>`<button data-unit="${key}:${a}" aria-pressed="${u===a}">${a}</button>`).join('')}</span></span><input type="range" aria-label="${n}" data-dim="${key}" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${t[key]}" style="--p:${pct(t[key],r[0],r[1])}%"></div>`}
const swatches=(t,ks)=>`<div class="sws">${ks.map(k=>`<label><input type="color" data-k="${k}" value="${t[k]}"><span>${LAB[k]||'Flash'}</span></label>`).join('')}</div>`;
const codes=(t,ks)=>`<details data-fold="color" ${S.open.color?'open':''}><summary>Colour codes</summary>${ks.map(k=>`<label class="crow"><span>${LAB[k]||'Flash'}</span><input type="text" data-t="${k}" value="${uc(t[k])}" maxlength="7" spellcheck="false" autocomplete="off"></label>`).join('')}</details>`;
function palPicker(){const l=S.pcat==='one'?DATA.pcats.map(c=>PAL.find(p=>p.p.cat===c.id)).filter(Boolean):PAL.filter(p=>p.p.cat===S.pcat);
 return`<details data-fold="pal" ${S.open.pal?'open':''}><summary>Ready-made palettes</summary>${choice('data-pcat','Kind of palette',[['one','One of each kind'],...DATA.pcats.map(c=>[c.id,c.name])],S.pcat,'ty')}<div class="pal">${l.map(p=>`<button data-pal="${p.i}" title="${esc(p.name)}" aria-label="${esc(p.name)}">${[0,1,3,4].map(i=>`<i style="background:${p.p.c[i]}"></i>`).join('')}</button>`).join('')}</div></details>`}
const fontSel=(t,d,k,n)=>{const l=[...new Set([t[k],d[k],...FONTS])];return`<label class="fs"><span class="fn" style="${specFont(t[k])}">${esc2(t[k])}</span><small>${n}</small>${ic('down')}<select data-font="${k}" aria-label="${n} font">${l.map(f=>`<option ${f===t[k]?'selected':''}>${esc2(f)}</option>`).join('')}</select></label>`};
const okLine=()=>`<p class="okl" id="warn" role="status">${ic('check')}<span>Text is easy to read here</span></p>`;
const sec=(id,h,body,extra='')=>`<section class="cs" data-sec="${id}"><div class="ch"><h2>${h}</h2>${extra}</div>${body}</section>`;
const ptOpts=()=>[['none','No transition'],...DATA.transitions.map(t=>[t.slug,(TGN[t.group]||t.group)+': '+nm(t)])];
const ptBox=(x,t)=>`<div class="mvp"><h2>Move between pages</h2>${choice('data-pt','Page transition',ptOpts(),t.pt,'pj')}${t.pt==='none'?'':range('ptdur','Time',t,200,1500,50)+'<button class="t" data-ptplay>Play it</button>'}</div>`;
const exp=(h,p,b)=>`<div class="exp"><h3>${h}</h3><p>${p}</p>${b}</div>`;
const codeBox=(id,n)=>`<details data-fold="code-${id}" ${S.open['code-'+id]?'open':''}><summary>${n}</summary><button class="b" data-copyfn="${id}">Copy</button><pre class="code" data-code="${id}" tabindex="0"></pre></details>`;
const reset=`<div class="acts"><button class="b" data-reset>Back to the original</button></div>`;
function styleTab(kind,x){const t=st(kind,x);
 if(kind==='template'&&x.format==='documents')return sec('colour','Colours','<p>This one came in as finished pages. Its colours and fonts are written inside the pages and cannot be changed here.</p>');
 const useB=pbrand()?'<button class="t" data-usebrand>Use client colours</button>':'<a class="t" href="#/saved">Add client colours</a>',D=kind==='template'||kind==='graphic'?x.fonts:DFX;
 const ks=kind==='transition'?['primary','accent','color','surface','text']:['primary','secondary','accent','surface','border','text'];
 const fonts=sec('font','Fonts',fontSel(t,D,'head','Headings')+fontSel(t,D,'body','Text'));
 const colours=sec('colour','Colours',swatches(t,ks)+(kind==='transition'?'':okLine())+palPicker()+codes(t,ks),useB);
 if(kind==='template')return colours+fonts+sec('layout','Layout',dimRow('w','Page width',t)+dimRow('pad','Space between sections',t)+range('radius','Corners',t,0,32)+range('scale','Text size',t,70,140)+`<div class="acts"><button class="b" data-reset>Back to the original</button></div><button class="t" data-orig aria-pressed="false">Compare with the original</button>${(x.live||[]).length?`<label class="chk"><input type="checkbox" data-live ${S.live?'checked':''}><span>Play scroll movement in this preview. It is not part of the download.</span></label>`:''}`)+`<section class="cs tk" data-sec="layout"><p>Take it as</p><p class="lks"><button class="t" data-dl="zip-html">HTML</button><button class="t" data-dl="zip-php">PHP</button><button class="t" data-dl="zip-el">Elementor</button><button class="t" data-aicopy="template:${x.slug}">AI brief</button></p></section>`;
 if(kind==='graphic')return colours+fonts+`<section class="cs" data-sec="layout">${reset}</section>`;
 if(kind==='effect')return colours+fonts+sec('layout','Size and speed',range('scale','Text size',t,70,140)+range('radius','Corners',t,0,40)+range('speed','Speed',t,25,250)+reset+'<p class="dim">These colours and fonts stay on while you look at other effects.</p>');
 return sec('layout','Movement',range('dur','Time',t,200,1800,50)+`<label class="fs"><span class="fn">${(PT_EASE.find(e=>e[0]===t.ease)||PT_EASE[0])[1]}</span><small>Pace</small>${ic('down')}<select data-ease aria-label="Pace">${PT_EASE.map(([v,n])=>`<option value="${v}" ${t.ease===v?'selected':''}>${n}</option>`).join('')}</select></label><div class="acts"><button class="b" data-ptplay>Play it</button></div>`)+colours+fonts+`<section class="cs" data-sec="layout">${reset}</section>`}
function outTab(kind,x){const B=(t,a,c='')=>`<button class="b ${c}" ${a}>${t}</button>`;
 if(kind==='effect')return sec('out','Take it with you',exp('Let AI add it','Paste the brief into Claude Code or Codex, and say where it should go.',B('Copy for AI',`data-aicopy="effect:${x.slug}"`,'w'))+exp('Paste it yourself','Put the code where you want it. In Elementor, use the HTML widget.',B('Copy code','data-copyfn="snip"'))+codeBox('snip','See the code')+codeBox('vars','Only the colours and fonts'));
 if(kind==='transition')return sec('out','Take it with you',exp('Let AI add it','Paste the brief into Claude Code or Codex.',B('Copy for AI',`data-aicopy="transition:${x.slug}"`,'w'))+exp('Paste it yourself','Add it to the CSS that every page shares. Firefox changes page without the movement; nothing breaks.',B('Copy CSS','data-copyfn="ptcss"'))+codeBox('ptcss','See the CSS')+codeBox('ptuse','How to use it on each kind of site'));
 if(kind==='graphic')return sec('out','Take it with you',exp('Let AI make a new one','It follows the recipe of this graphic with your own words.',B('Copy for AI','data-copyfn="gprompt"','w'))+exp('Make it in Canva','For a Claude that is connected to Canva.',B('Copy the brief','data-copyfn="gcanva"'))+exp('HTML',`${x.size.w} × ${x.size.h} px. Open it and take a screenshot.`,B('Download HTML','data-dl="g-html"'))+codeBox('grecipe','The recipe'));
 const r=x.review||{},doc=x.format==='documents',ai=exp('AI brief','Claude Code or Codex builds it the way you have set it here.',B('Copy the brief',`data-aicopy="template:${x.slug}"`,'w'));
 const near=DATA.templates.filter(y=>y!==x).map(y=>[y,(whoOf(y)===whoOf(x)?4:0)+(y.styles[0]===x.styles[0]?2:0)+(y.types[0]===x.types[0]?1:0)]).filter(q=>q[1]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(q=>q[0]);
 return sec('out','Take it with you',ai+(doc?exp('HTML','All pages, as they came in.',B('Download HTML','data-dl="zip-raw"'))+exp('Only this page','The page you are looking at.',B('Copy HTML','data-copyfn="rawpage"')):exp('PHP','For Hostinger. Every page shares one header and one footer.',B('Download PHP','data-dl="zip-php"'))+exp('HTML','For any other web space. Unzip it and open index.html.',B('Download HTML','data-dl="zip-html"'))+exp('Elementor','For WordPress. A reference pack to rebuild from. It cannot be imported directly.',B('Download the pack','data-dl="zip-el"'))
 +`<details data-fold="one" ${S.open.one?'open':''}><summary>Only this page</summary><div class="two">${B('Copy HTML','data-copyfn="page"')}${B('Download HTML','data-dl="page-html"')}${B('Copy PHP','data-copyfn="php"')}${B('Download PHP','data-dl="page-php"')}</div>${B('Copy for an Elementor HTML widget','data-copyfn="widget"')}</details>${codeBox('css','Colours and fonts as CSS')}${codeBox('tok','Colours and fonts as JSON')}${codeBox('prompt','Elementor instructions')}<details data-fold="json" ${S.open.json?'open':''}><summary>The whole site as JSON</summary>${B('Download JSON','data-dl="json-site"')}</details>`)
 +`<details data-fold="todo" ${S.open.todo?'open':''}><summary>What is still to do</summary><p class="dim">Names, words, prices and photos are examples.${r.placeholders?' Some photo spots are still empty.':''} Forms, bookings, payments and logins are pictures until you connect a service. Photos and fonts need an internet connection.</p></details><details data-fold="lic" ${S.open.lic?'open':''}><summary>May I use it for a client?</summary><p class="dim">${x.license==='库内自有'?'Yes. The layout and code were made for this library.':'Check the licence of this design first: '+esc2(noCJK([x.license||'']).join('')||'see its notes')+'.'}${r.remote_images?' Its photos come from outside and each has its own licence. The source is noted on the page.':''}</p></details>`)
 +(near.length?sec('out','More like this',`<div class="near">${near.map(t=>`<a href="#/template/${t.slug}">${shot(t)}<span>${esc2(nm(t))}</span></a>`).join('')}</div>`):'')}
/* page groups are the template's own names, in the order the template lists them; the first page always leads */
const pageGroups=x=>{const g=new Map();x.pagelist.forEach(p=>{const k=p.group||'Pages';if(!g.has(k))g.set(k,[]);g.get(k).push(p)});const o=k=>g.get(k).some(p=>p.slug==='home')?0:k==='Utility'?9:k==='Special'?8:1;return[...g.keys()].sort((a,b)=>o(a)-o(b)).map(k=>[{Main:'Main pages',Proof:'Work and reviews',Content:'Reading',Special:'Special pages',Utility:'Other pages'}[k]||k,g.get(k)])};
function sideHTML(){const{kind}=S.route,x=cur(),out=S.tab==='out',tabs=[['colour','Colours'],['font','Fonts'],['layout',kind==='transition'?'Movement':kind==='effect'?'Size':'Layout'],...(kind==='template'?[['pages','Pages']]:[])];
 if(!tabs.some(t=>t[0]===S.msec))S.msec='colour';
 return`<aside class="side ${out?'out':'sty'}" data-m="${S.msec}" aria-label="${out?'Take it with you':'Colours, fonts and layout'}"><div class="mt">${tabs.map(([k,n])=>`<button data-msec="${k}" aria-pressed="${!out&&S.msec===k}">${n}</button>`).join('')}</div>${out?'<button class="t bk" data-tab="style">'+ic('back')+'Back to colours and fonts</button>'+outTab(kind,x):styleTab(kind,x)+(kind==='template'?`<section class="cs" data-sec="pages">${pagesHTML(x)}</section>`:'')}</aside>`}
const pagesHTML=x=>`<nav class="plist" aria-label="Pages of this website">${pageGroups(x).map(([n,l])=>`<h2>${esc2(n)}</h2>${l.map(p=>`<button data-page="${p.slug}" ${p.slug===S.page?'aria-current="true"':''}>${esc2(p.label)}</button>`).join('')}`).join('')}</nav>${ptBox(x,st('template',x))}`;
const LISTN={template:['Websites','#/?s=template'],effect:['Parts','#/?s=effect'],transition:['Page transitions','#/?s=transition'],graphic:['Assets','#/?s=graphic']};
function viewerView(){const x=cur(),{kind}=S.route,T=kind==='template';
 if(!x)return shell('',`<div class="none gone"><h1 class="say">This one is no longer in the library</h1><p>It was too close to another design, so it was taken out.</p><a class="b k" href="${LISTN[kind]?LISTN[kind][1]:'#/?s=asset'}">See what is here now</a></div>`);
 const arr=items(kind),i=arr.indexOf(x),pv=arr[(i-1+arr.length)%arr.length],nx=arr[(i+1)%arr.length],bk=/^#\/$|^$/.test(S.back||'')?LISTN[kind][1]:S.back,bn=/^#\/saved/.test(bk)?'My projects':/^#\/parts|s=effect/.test(bk)?'Parts':/s=transition/.test(bk)?'Page transitions':/s=asset|s=graphic/.test(bk)?'Assets':/^#\/guide/.test(bk)?'Guide':'Websites';
 return`<div class="ws ${T?'':'nop'}"><header class="wt"><a class="mk1" href="#/" aria-label="Design Library, home">${MARK}</a><a class="bk" href="${esc(bk)}">${ic('back')}<span>${bn}</span></a><h1>${esc2(nm(x))}</h1><span class="pn"><a href="#/${kind}/${pv.slug}" aria-label="Previous: ${esc(nm(pv))}">${ic('back')}</a><a href="#/${kind}/${nx.slug}" aria-label="Next: ${esc(nm(nx))}">${ic('next')}</a></span>
 ${kind==='graphic'?'':`<div class="devs" role="group" aria-label="Screen size">${DEVS.map(([k,n])=>`<button data-dev="${k}" aria-pressed="${S.dev===k}" aria-label="${n}" title="${n}">${ic(k)}</button>`).join('')}</div>`}${T?'<button class="t" data-full>Full screen</button>':''}<span class="end">${pick(kind,x.slug)}<button class="b lt" data-tab="out" aria-pressed="${S.tab==='out'}">Take it with you</button></span></header>
 ${T?`<div class="pgs">${pagesHTML(x)}</div>`:''}<main class="stw" id="main"><div class="stage ${kind==='graphic'?'poster':S.dev}" id="stage">${T?`<div class="wait">${shot(x,1)}</div>`:''}</div></main>${sideHTML()}<button class="b lt mtake" data-tab="${S.tab==='out'?'style':'out'}">${S.tab==='out'?'Back to colours and fonts':'Take it with you'}</button></div>`}
const failHTML='<div class="fail"><p>This did not load. Check the connection and try again.</p><button class="b lt" data-retry>Try again</button></div>';
async function fillStage(){const x=cur(),s=$('#stage'),r=S.route;if(!x||!s)return;const{kind}=r;
 try{await loadItem(kind,x)}catch(e){if(S.route===r&&$('#stage'))$('#stage').innerHTML=failHTML;return}
 if(S.route!==r||!$('#stage'))return;
 const f=makeFrame(kind,x);f.id='pv';f.title='Preview of '+nm(x);if(kind==='graphic')f.dataset.fonts=gcols(x).head+'|'+gcols(x).body;$('#stage').append(f);fit();f.addEventListener('load',()=>{const w=$('.wait');if(w)w.remove()},{once:true});fillCode()}
const refreshSide=()=>{const o=$('.side');if(!o)return;const y=o.scrollTop;o.outerHTML=sideHTML();const n=$('.side');n.scrollTop=y;const p=$('.pgs');if(p)p.innerHTML=pagesHTML(cur());const m=$('.mtake');if(m){m.dataset.tab=S.tab==='out'?'style':'out';m.textContent=S.tab==='out'?'Back to colours and fonts':'Take it with you'}const b=$('.wt [data-tab]');if(b)b.setAttribute('aria-pressed',S.tab==='out');warnCheck();fillCode()};
function warnCheck(){const w=$('#warn');if(!w||!S.route)return;const t=st(S.route.kind,cur()),ok=ratio(t.text,t.surface)>=4.5;w.classList.toggle('bad',!ok);w.innerHTML=ic(ok?'check':'shut')+`<span>${ok?'Text is easy to read here':'Text and background are too close to read'}</span>`}
async function fillCode(){const x=cur();if(!x)return;const open=$$('details[open] pre[data-code]');if(!open.length)return;await loadItem(S.route.kind,x).catch(()=>{});open.forEach(p=>p.textContent=EXPT[p.dataset.code](x))}
function fit(){const s=$('#stage'),f=$('#pv');if(!s||!f||!S.route)return;const{kind}=S.route;
 if(kind==='graphic'){const x=cur(),k=Math.min(1,(s.clientWidth-48)/x.size.w,(s.clientHeight-48)/x.size.h);f.style.cssText=`width:${x.size.w}px;height:${x.size.h}px;transform:scale(${k});transform-origin:0 0;position:absolute;left:${(s.clientWidth-x.size.w*k)/2}px;top:${(s.clientHeight-x.size.h*k)/2}px`;return}
 const W=S.dev==='tablet'?820:S.dev==='desktop'&&kind==='template'?1440:0,k=W&&innerWidth>999?Math.min(1,s.clientWidth/W):1;f.style.cssText=k<1?`width:${W}px;max-width:none;height:${s.clientHeight/k}px;transform:scale(${k});transform-origin:0 0;position:absolute;left:0;top:0`:''}

/* ---------- My projects ---------- */
const clientHash=(slug='',n=activeProject().name,p=savedEntries().filter(e=>e.k==='template'&&e.x).map(e=>e.s),B=brand())=>'#/client'+(slug?'/'+slug:'')+'?'+new URLSearchParams({n,p:p.join(','),...(B.on?{b:B.name,c1:B.c1,c2:B.c2}:{})});
const KINDN={effect:'Effect',transition:'Page transition',graphic:'Graphic',asset:'Graphic',part:'Part'};
const partCard=e=>{const x=e.x,h=e.k==='part'?partTo(x.t,x.k):`#/${e.k}/${e.s}`,pic=e.k==='part'?partImg(x.t,x.k,1):e.k==='effect'?fxPic(x):e.k==='transition'?trPic(x):e.k==='asset'?mask(x):'';return`<li><a href="${h}"><span class="pp ${e.k==='asset'?'as':''}">${pic}</span><strong>${esc2(nm(x))}</strong></a><button class="t" data-fav="${esc(e.key)}">Remove</button></li>`};
function projectView(){const p=activeProject(),E=savedEntries(),T=E.filter(e=>e.k==='template'&&e.x),O=E.filter(e=>e.k!=='template'&&e.x),gone=E.filter(e=>!e.x),notes=p.itemNotes||{},B=p.brand,on=!!B&&B.on,pad=Math.max(0,3-T.length),fill=pad?`<td class="add" ${pad>1?`colspan="${pad}"`:''}></td>`:'';
 const row=(n,f,c='')=>`<tr class="${c}"><th scope="row">${n}</th>${T.map(e=>`<td>${f(e)}</td>`).join('')}${fill}</tr>`;
 const table=T.length?`<div class="cw" tabindex="0" role="region" aria-label="Shortlist, side by side"><table class="cmp" style="--n:${Math.max(3,T.length)}"><thead><tr><td></td>${T.map(e=>`<th scope="col"><a class="pic" href="#/template/${e.s}" ${on?`data-frame="template:${e.s}"`:''} aria-label="Open ${esc(nm(e.x))}">${on?'':shot(e.x)}</a></th>`).join('')}${pad?`<td class="add" ${pad>1?`colspan="${pad}"`:''}><a href="#/?s=template">Add ${T.length===1?'one or two more':'one more'} to compare</a></td>`:''}</tr><tr class="nms"><td></td>${T.map(e=>`<td><a href="#/template/${e.s}">${esc2(nm(e.x))}</a><button class="t" data-fav="${e.key}" aria-label="Remove ${esc(nm(e.x))}">Remove</button></td>`).join('')}${fill}</tr></thead><tbody>
 ${row('Feel',e=>feelOf(e.x))}${row('Headings',e=>{const h=st('template',e.x).head;return`<span class="hf1" style="${specFont(h)}">${esc2(h)}</span>`})}${row('Colours',e=>tplStrip(e.x))}${row('Comes with',e=>pagesOf(e.x))}${row('My note',e=>`<textarea data-itemnote="${esc(e.key)}" maxlength="600" rows="2" aria-label="My note about ${esc(nm(e.x))}" placeholder="What they like, what to change">${esc2(notes[e.key]||'')}</textarea>`)}${row('Client’s choice',e=>`<button class="b ${p.chosen===e.s?'w':'o'}" data-pchoose="${e.s}" aria-pressed="${p.chosen===e.s}">${p.chosen===e.s?'Chosen':'Choose'}</button>`)}</tbody></table></div>`
 :`<div class="cw empty"><div class="es"><p>Nothing saved yet.</p><a class="b lt" href="#/?s=template">Find a website</a></div></div>`;
 const nb=S.newp?`<form id="pnew" class="npf"><label for="pnn">Name of the client or website</label><input type="text" id="pnn" name="n" maxlength="80" required autocomplete="off"><button class="b k">Create</button><button type="button" class="t" data-newp>Cancel</button></form>`:'';
 return shell('projects',`<div class="ph"><h1 class="say xl">${choice('data-project-select','Project',PROJECTS.projects.map(x=>[x.id,x.name]),p.id)}</h1><button class="t end" data-newp aria-expanded="${!!S.newp}">New project</button></div>${nb}<section class="sl"><div class="slh"><h2>Shortlist</h2>${T.length?'<a class="t" href="#/?s=template">Add a website</a>':''}</div>${table}</section>
 <section class="pfp"><h2>Parts for this project</h2>${O.length?`<ul>${O.map(partCard).join('')}</ul>`:'<p>A price list, a form or a graphic you save will be kept here. <a class="t" href="#/parts/price">Look at parts</a></p>'}${gone.length?`<h3>No longer in the library</h3><ul class="gone">${gone.map(e=>`<li><span>${esc2(e.s)}</span><button class="t" data-fav="${esc(e.key)}">Remove</button></li>`).join('')}</ul>`:''}</section>`,
 `<aside class="cp" aria-label="The client"><form id="brand" class="cs"><h2>Their brand</h2><div class="br"><label><input type="color" name="c1" value="${B?B.c1:NOBRAND.c1}"><span>Main</span></label><label><input type="color" name="c2" value="${B?B.c2:NOBRAND.c2}"><span>Second</span></label></div><label class="fl">Client’s name<input type="text" name="bname" value="${esc(B?B.name:'')}" maxlength="40" autocomplete="off" placeholder="${esc(p.name)}"></label><div class="lg">${B&&B.logo?`<img src="${B.logo}" alt="Client’s logo">`:''}<label class="t">${B&&B.logo?'Change logo':'Add a logo'}<input type="file" name="logo" accept="image/*"></label>${B&&B.logo?'<button type="button" class="t" data-logooff>Remove logo</button>':''}</div>${on?'<button type="button" class="b o" data-brandoff>Show the original colours</button>':'<button class="b o" data-brandon>Try these colours on the shortlist</button>'}</form>
 <section class="cs"><h2><label for="pnotes">What they want</label></h2><textarea id="pnotes" data-project-notes maxlength="4000" rows="5" placeholder="Who the client is, what the website must do, and what they already have">${esc2(p.notes)}</textarea></section>
 <section class="cs"><h2>What the client sees</h2>${T.length?`<div class="cpv"><strong>${esc2(p.name)}</strong><p>Which one feels like you?</p>${T.slice(0,3).map(e=>`<a href="${esc(clientHash(e.s))}">${shot(e.x)}<span>${esc2(nm(e.x))}</span></a>`).join('')}</div><div class="acts"><button class="b w" data-share>Copy client link</button><button class="b o" data-brief>Copy brief for AI</button></div><p class="lks"><a class="t" href="${esc(clientHash())}">Open the client page</a></p>`:`<p>Save two or three websites and you get one link to send.</p>${O.length?'<div class="acts"><button class="b o" data-brief>Copy brief for AI</button></div>':''}`}</section>
 <section class="cs"><label class="fl">Project name<input type="text" id="pname" value="${esc(p.name)}" maxlength="80" autocomplete="off"></label><p>Projects stay in this browser. Keep a backup if you change computers.</p><p class="lks col"><button class="t" data-project-export>Download backup</button><button class="t" data-project-import>Restore a backup</button>${FAV.length?`<button class="t" data-savedclear>${S.clearing?'Press again to empty it':'Empty this project'}</button>`:''}</p><input type="file" id="project-import" accept="application/json,.json" hidden></section></aside>`)}

/* ---------- the page a client opens ---------- */
function parseClient(h){const[path,qs='']=h.slice(2).split('?'),u=new URLSearchParams(qs),hex=c=>/^#[0-9a-f]{6}$/i.test(c||''),on=hex(u.get('c1'))&&hex(u.get('c2'));
 S.client={slug:path.split('/')[1]||'',name:(u.get('n')||'').slice(0,80),picks:[...new Set((u.get('p')||'').split(','))].map(T_).filter(Boolean).slice(0,24)};
 CB=on?{on:true,name:(u.get('b')||'').slice(0,40),c1:u.get('c1'),c2:u.get('c2'),logo:''}:{on:false,name:'',c1:'',c2:'',logo:''};CSTORE={}}
const cHash=s=>clientHash(s,S.client.name,S.client.picks.map(t=>t.slug),CB);
const chooseBtn=t=>`<button class="b ch1 ${S.chosen===t.slug?'on':'lt'}" data-choose="${t.slug}" aria-pressed="${S.chosen===t.slug}">${S.chosen===t.slug?'You chose this':'Choose this'}</button>`;
const allN=()=>{const n=S.client.picks.length;return'All '+(['','','two','three','four','five','six','seven','eight','nine'][n]||'designs')};
function chosenBar(){const t=S.client.picks.find(x=>x.slug===S.chosen);if(!t)return'';const m=`${S.client.name?S.client.name+': ':''}I choose the ${nm(t)} design.`;return`<div class="chosen" role="status"><div><h2>You chose ${esc2(nm(t))}.</h2><p>Send it back, or we won’t know.</p></div><button class="b" data-copytext="${esc(m)}">Copy the message</button><a class="b lt" href="https://wa.me/?text=${encodeURIComponent(m)}" target="_blank" rel="noopener">Send on WhatsApp</a></div>`}
function clientView(){const{name,picks,slug}=S.client,t=slug&&picks.find(x=>x.slug===slug),v=CB.on?`style="--cc:${CB.c2};--co:${onc(CB.c2)}"`:'';
 if(t){const nx=picks[(picks.indexOf(t)+1)%picks.length];return`<div class="cview" ${v}><header class="cbar"><a class="bk" href="${esc(cHash(''))}">${ic('back')}<span>${picks.length>1?allN():'Back'}</span></a><nav aria-label="Designs">${picks.slice(0,6).map(x=>`<a href="${esc(cHash(x.slug))}" ${x===t?'aria-current="page"':''}>${esc2(nm(x))}</a>`).join('')}</nav><h1>${esc2(nm(t))}</h1><span class="cb1">${chooseBtn(t)}</span></header><main class="stage desktop plain" id="stage"><div class="wait">${shot(t,1)}</div></main><aside>${t.pi&&!CB.on?`<h2>On a phone</h2><img src="${thumb(t,'-m')}" alt="" width="300" height="600">`:''}<p>${esc2(line(t))}.</p><p>The words, photos and prices are examples.</p></aside><div class="cbot">${chooseBtn(t)}${picks.length>1?`<a class="t" href="${esc(cHash(nx.slug))}">Next: ${esc2(nm(nx))}</a>`:''}</div><div id="chosen">${chosenBar()}</div></div>`}
 const rows=[];for(let i=0;i<picks.length;i+=3)rows.push(picks.slice(i,i+3));
 return`<div class="client" ${v}><header><p class="cn"><strong>${esc2(CB.name||name||'Your new website')}</strong>${CB.on?strip([CB.c1,CB.c2]):''}</p><h1>Which one feels like you?</h1><p>Look inside each one and scroll through it. Then choose the one you like most.</p></header><main id="main">${picks.length?'':'<p class="nop1">There are no designs in this link. Please ask the person who sent it.</p>'}${rows.map(r=>`<section class="shelf n${r.length}">${r.map(x=>`<article><a class="bd" href="${esc(cHash(x.slug))}" ${CB.on?`data-frame="template:${x.slug}"`:''} aria-label="Look inside ${esc(nm(x))}">${CB.on?'':shot(x,1)}</a><h2>${esc2(nm(x))}</h2><div class="two"><a class="b" href="${esc(cHash(x.slug))}">Look inside</a>${chooseBtn(x)}</div></article>`).join('')}</section>`).join('')}</main><div id="chosen">${chosenBar()}</div><footer><p>These are examples. Your own words, photos and prices go in later.</p><p>${COPY()}</p></footer></div>`}
async function fillClient(){const t=S.client.picks.find(x=>x.slug===S.client.slug),h=location.hash;if(!t)return;S.page='home';
 try{await loadT(t)}catch(e){if($('#stage'))$('#stage').innerHTML=failHTML;return}
 if(location.hash!==h)return;const f=makeFrame('template',t);f.title=nm(t);f.id='cv';$('#stage').append(f);fitClient();f.addEventListener('load',()=>{const w=$('.wait');if(w)w.remove()},{once:true})}
function fitClient(){const s=$('#stage'),f=$('#cv');if(!s||!f)return;const k=innerWidth>999?Math.min(1,s.clientWidth/1440):1;f.style.cssText=k<1?`width:1440px;height:${s.clientHeight/k}px;transform:scale(${k});transform-origin:0 0`:''}

/* ---------- guide ---------- */
const guideView=()=>shell('guide',`<div class="guide">${DATA.guide.replace(/\{\{img:([\w-]+)\}\}/g,(_,n)=>IMG(n))}</div>`);

/* ---------- live frames ---------- */
function makeFrame(kind,x,home){const f=document.createElement('iframe');f.dataset.live=kind+':'+x.slug;
 f.srcdoc=kind==='template'?previewDoc(x,home?'home':S.page,!!home):kind==='graphic'?gdoc(x,gcols(x)):kind==='transition'&&home?x.demoAuto:x.demo;return f}
function sendTo(f){const[k,s]=(f.dataset.live||'').split(':'),x=k&&items(k).find(a=>a.slug===s),w=f.contentWindow;if(!x||!w||k==='graphic')return;
 w.postMessage(S.orig&&f.id==='pv'?origPayload(x):payload(k,x),'*');if(k==='template'){const b=S.orig&&f.id==='pv'?{on:false}:brand();w.postMessage({type:'p-brand',name:b.on?b.name:'',logo:b.on?b.logo:''},'*')}}
function push(){const x=cur();if(!x)return;warnCheck();if(S.route.kind==='graphic'){gapply();return}const f=$('#pv');if(f)sendTo(f);fillCode()}
const io=new IntersectionObserver(es=>es.forEach(async e=>{const p=e.target;p.seen=e.isIntersecting;const f0=$('iframe',p);
 if(!e.isIntersecting){if(f0)f0.remove();return}if(f0)return;
 const[k,s]=p.dataset.frame.split(':'),x=items(k).find(a=>a.slug===s);if(!x)return;try{await loadItem(k,x)}catch(err){return}
 if(!p.seen||!p.isConnected||$('iframe',p))return;const still='still'in p.dataset,f=still?document.createElement('iframe'):makeFrame(k,x,true),W=+(p.dataset.w||(k==='graphic'?x.size.w:1440));f.title='Preview of '+nm(x);if(still){f.srcdoc=stillDoc(x);f.addEventListener('load',()=>halfway(f))}if(still||k==='template'||k==='graphic')f.tabIndex=-1;
 const sc=k==='graphic'?Math.min(p.clientWidth/x.size.w,p.clientHeight/x.size.h):p.clientWidth/W;f.style.cssText=`width:${W}px;height:${k==='graphic'?x.size.h:p.clientHeight/sc}px;transform:scale(${sc})`;p.append(f)}),{rootMargin:'200px'});
const wire=()=>{io.disconnect();$$('[data-frame]').forEach(p=>io.observe(p))};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
/* a browser that cannot read AVIF gets the small JPG */
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;const j=i.dataset.jpg;if(j){delete i.dataset.jpg;i.src=j}},true);
document.addEventListener('mouseover',e=>{const c=e.target.closest&&e.target.closest('.pc');if(c&&!c.contains(e.relatedTarget)){const s=$('[data-still]',c);if(s)playStill(s)}});

/* ---------- loading ---------- */
const getJSON=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const once=(x,go)=>x.loading||(x.loading=go().finally(()=>{x.loading=null}));
const loadT=x=>x.pages?Promise.resolve(x):once(x,()=>getJSON(`api/website/templates/${x.pg}/${x.slug}/${x.slug}.json`).then(j=>{x.nav=j.nav||'';x.foot=j.foot||'';x.pages=j.pages;return x}));
const loadE=x=>x.slim?once(x,()=>getJSON(`api/website/fx/${x.eg}/${x.cat}/${x.slug}.json`).then(j=>{Object.assign(x,j);x.slim=false;return x})):Promise.resolve(x);
const loadA=x=>x.format==='svg'&&x.svg===undefined?once(x,()=>fetch(aurl(x)).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(t=>{x.svg=t.replace(/<svg /,'<svg style="width:100%;height:100%" ');return x})):Promise.resolve(x);
const loadItem=(k,x)=>k==='template'?loadT(x):k==='effect'?loadE(x):k==='asset'?loadA(x):Promise.resolve(x);

/* ---------- render ---------- */
let last='',lastParts=false;const POS={};
const partsy=()=>!S.client&&!S.route&&!S.saved&&!S.guide&&!S.home&&(S.parts||S.sec==='effect'||S.sec==='transition');
function render(keep){const h=location.hash||'#/',y=scrollY,af=document.activeElement&&document.activeElement.getAttribute&&document.activeElement.getAttribute('href');parse();acolInit();
 const py=partsy(),V=S.client?clientView:S.route?viewerView:S.guide?guideView:S.saved?projectView:py?partsView:S.sec==='asset'||S.sec==='graphic'?(S.home?homeView:assetView):S.home?homeView:findView,same=py&&lastParts&&last!==h;
 if(!S.route&&!S.client)S.back=h;
 $('#app').innerHTML=V();document.body.className=S.client?'is-client':S.route&&cur()?'is-work':V===homeView?'is-home':'is-in';
 const x=S.route&&cur(),h1=$('h1');document.title=(S.client?(S.client.name||'Design choices'):x?nm(x)+' · Design Library':S.saved?activeProject().name+' · Design Library':S.guide?'Guide · Design Library':py?'Parts · Design Library':V===assetView?'Assets · Design Library':V===findView?'Websites · Design Library':'Design Library');
 if($('#peek'))drawPeek();wire();if(x)fillStage();else if(S.client&&S.client.slug)fillClient();warnCheck();
 if(V===homeView)startWall()
 if(same&&af){const a=$(`#main [href="${CSS.escape?af.replace(/"/g,'\\"'):af}"]`);if(a)a.focus({preventScroll:true})}
 else if(!keep&&last&&h1&&last!==h){h1.tabIndex=-1;h1.focus({preventScroll:true})}
 if(x&&S.route.kind==='template')seen(x);if(S.want){S.want=false;if(!isWide())openPeek()}
 if(same&&innerWidth<1000){const a=$('.what');if(a)scrollTo(0,a.getBoundingClientRect().top+scrollY-12)}else scrollTo(0,keep||same?y:(POS[h]||0));lastParts=py;last=h}
function relist(){const r=$('#results');if(!r)return;if(partsy()){r.innerHTML=partsGrid();wire();const n=$('#fcount');if(n)n.textContent=countText();if(!S.parts)syncList();return}
 r.innerHTML=resultsHTML();const a=document.activeElement,at=a&&a!==document.body&&[...a.attributes].find(t=>/^data-/.test(t.name)),f=$('#filt'),s=$('#say');if(f)f.innerHTML=filtHTML();if(s)s.innerHTML=where()==='asset'?sayAsset():sayWeb();
 if(at&&!a.isConnected){const e=$(`#main [${at.name}="${at.value}"]`);if(e)e.focus({preventScroll:true})}
 const n=$('#fcount');if(n)n.textContent=countText();drawPeek();wire();syncList()}
function openPeek(){document.body.classList.add('peeking');const b=$('[data-unpeek]');if(b)b.focus({preventScroll:true})}
addEventListener('hashchange',()=>{S.orig=false;S.clearing=false;S.newp=false;render()});
addEventListener('scroll',()=>{if(last===(location.hash||'#/')&&!S.route)POS[last]=scrollY},{passive:true});
let wide0=innerWidth>=1180;
addEventListener('resize',()=>{if(wall)wall.layout();fit();fitClient();if(isWide()!==wide0){wide0=isWide();document.body.classList.remove('peeking');if($('#peek'))drawPeek()}});
const setHash=()=>{try{history.replaceState(null,'','#/'+S.route.kind+'/'+S.route.slug+(S.page&&S.page!=='home'?'/'+S.page:''));last=location.hash}catch(e){}};
function gotoPage(p,own){const x=cur();S.page=p;setHash();$$('.plist [data-page]').forEach(b=>b.dataset.page===p?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));const f=$('#pv');if(f){if(x.format==='documents')f.srcdoc=rawDoc(x,p);else if(!own)f.contentWindow.postMessage({type:'dl-goto',page:p},'*')}fillCode()}

/* ---------- briefs for AI ---------- */
const KORDER=['template','part','effect','transition','graphic','asset'];
function pickLine(k,x){const q=v=>'"'+v+'"';
 if(k==='part')return`- Only the ${PARTN[x.k]} of ${q(x.t.name)}: get_template(${q(x.t.slug)}), page ${q(x.t.sp[x.k]||'home')}. Take that section, not the whole site`;
 if(k==='template'){const t=C[x.slug];
  if(x.format==='documents')return`- Website ${q(x.name)}: export_site(slug=${q(x.slug)}, dest_dir="<project folder>", ext="php")  # finished pages from outside; colours and fonts cannot be set with parameters`;
  if(!t)return`- Website ${q(x.name)}: export_site(slug=${q(x.slug)}, dest_dir="<project folder>", ext="php")  # the original look`;
  const a=[`slug=${q(x.slug)}`,'dest_dir="<project folder>"','ext="php"',...KEYS.map(c=>`${c}=${q(t[c])}`),`heading_font=${q(t.head)}`,`body_font=${q(t.body)}`,`text_scale=${+(t.scale/100).toFixed(2)}`,`radius_px=${t.radius}`,`section_padding=${q(t.pad+t.padU)}`,`content_width=${q(t.w+t.wU)}`];
  if(t.pt!=='none')a.push(`page_transition=${q(t.pt)}`,`transition_ms=${t.ptdur}`);
  return`- Website ${q(x.name)}: export_site(${a.join(', ')})`}
 if(k==='effect'){const t=C.fx;return`- Effect ${q(x.name)}: get_effect(${q(x.slug)})`+(t?`  # my settings: ${KEYS.map(c=>c+' '+t[c]).join(', ')}; fonts ${t.head} / ${t.body}; radius ${t.radius}px; text ${t.scale}%; speed ${t.speed}%`:'')}
 if(k==='transition'){const t=C.pt;return`- Page transition ${q(x.name)}: get_transition(${q(x.slug)})`+(t?`  # my settings: ${t.dur}ms, easing ${t.ease}, flash colour ${t.color}`:'')}
 if(k==='graphic'){const t=GST[x.slug];return`- Graphic ${q(x.name)} (${x.type} ${x.size.w}x${x.size.h}): get_graphic(${q(x.slug)}, format="doc") first, then export_graphic(slug=${q(x.slug)}, dest_dir="<project folder>"`+(t?`, ${KEYS.map(c=>`${c}=${q(t[c])}`).join(', ')}, heading_font=${q(t.head)}, body_font=${q(t.body)}`:'')+`)`+(t?'':'  # the original look')}
 return`- Graphic ${q(x.name)} (${x.cat}): get_asset(${q(x.slug)}${x.format==='svg'?', color='+q(S.acol):''}), or export_asset(${q(x.slug)}, dest_dir="<project folder>")`}
const AIRULES=`Please follow these:
1. Read the design notes before you start: get_template(slug, format="doc") or get_graphic(slug, format="doc"). Keep to the layout traits and to the list of things to avoid.
2. Pass the colours and fonts in with the parameters above. Do not change hex codes one by one after the export.
3. All words and photos in the design are examples. Replace them with my real content. Where a photo is missing, write "Image needed" and give me the list at the end.
4. Chinese text needs a suitable fallback font, and Chinese headings are never italic.
5. When you finish, tell me which files changed and what you checked. Do not publish anything without my approval.`;
const MCPNOTE='Use the design-library MCP if it is connected. If not, read library/catalog.json and the TEMPLATE.md, EFFECT.md or DESIGN.md of each item.';
const brandLine=()=>{const B=brand();return B.on?`Client brand: ${B.name||'(name not filled in yet)'}, main colour ${B.c1}, second colour ${B.c2}${B.logo?'. I will send the logo separately':''}.\n`:''};
function briefAll(){const E=savedEntries().filter(e=>e.x),p=activeProject(),n=p.itemNotes||{},ch=p.chosen&&T_(p.chosen);return`Project: ${p.name}\nWhat to build: ${p.notes||'(fill this in: who the client is and what the website must do)'}\n${brandLine()}${ch?`The client chose: ${ch.name}\n`:''}\nI picked these from Design Library. ${MCPNOTE}\n\n${KORDER.flatMap(k=>E.filter(e=>e.k===k)).map(e=>pickLine(e.k,e.x)+(n[e.key]?`\n  My note: ${n[e.key].replace(/\n+/g,' ')}`:'')).join('\n')}\n\n${AIRULES}\n\nProject folder (full path): <fill in>\n`}
const PASTE='Copied. Paste it into Claude Code or Codex',NOLOAD='This did not load. Please try again';
async function aiCopy(k,s){const x=items(k).find(a=>a.slug===s);if(!x)return;
 if(k==='template'){copy(`Build a website from the Design Library template "${x.name}". ${MCPNOTE}\n${brandLine()}\n${pickLine(k,x)}\n\n${AIRULES}\n\nProject folder (full path): <fill in>\n`,PASTE);return}
 try{await loadItem(k,x)}catch(e){toast(NOLOAD);return}
 copy(k==='effect'?`Add the effect "${x.name}" to my website: <write which page and where>.\nUse the colour and font variables the website already has, replace the example words with the website's own content, and keep the reduced-motion setting.\n\n${fxSnippet(x)}`:`Add the page transition "${x.name}" to my website, in the CSS that every page shares.\n\n${ptSnippet(x)}\n\n${ptUse(x)}`,PASTE)}

/* ---------- events ---------- */
function setDim(key,unit){const x=cur(),t=st('template',x),base=px(x.tok.pad,88);
 if(key==='w')t.w=unit==='%'?Math.max(50,Math.min(100,Math.round(t.w/REFW*100))):Math.max(900,Math.min(1800,Math.round(t.w*REFW/1000)*10));
 else t.pad=unit==='%'?Math.max(50,Math.min(160,Math.round(t.pad/base*100))):Math.max(24,Math.min(240,Math.round(t.pad/100*base)));
 t[key+'U']=unit}
const clearF=()=>{S.f={type:[],ind:[],sty:[],col:[]};S.grp=[];S.q='';S.sort=S.sort==='seen'?'':S.sort;const q=$('#q');if(q)q.value='';$$('[data-sort]').forEach(s=>{s.value=S.sort;face(s)})};
const noq=()=>{S.q='';const q=$('#q');if(q)q.value=''};
/* the words in front of a select follow what was chosen */
const face=s=>{const p=s.closest('.pick'),t=p&&$('span',p);if(t)t.textContent=s.options[s.selectedIndex].text};
const useProject=id=>{PROJECTS.active=id;FAV=activeProject().items;S.clearing=false;C=Object.fromEntries(Object.entries(C).filter(([k])=>k==='fx'||k==='pt'));saveProjects();render(1);if($('#pv')&&S.route)push()};
document.addEventListener('click',e=>{const c=s=>e.target.closest&&e.target.closest(s);let el;
 if(c('.scrim')){closePeek();return}
 if(el=c('[data-hold]')){holdWall(el);return}
 if(el=c('[data-menu]')){const on=el.getAttribute('aria-expanded')!=='true';el.setAttribute('aria-expanded',on);el.textContent=on?'Close':'Menu';$('.htop').classList.toggle('open',on);return}
 if(c('[data-find]')){$('#gs').classList.toggle('show');$('#q').focus();return}
 if(c('[data-unq]')){noq();if(partsy())render(1);else relist();return}
 if(el=c('[data-hue]')){const v=el.dataset.hue;S.f.col=S.f.col.includes(v)?[]:[v];relist();return}
 if(c('[data-newp]')){S.newp=!S.newp;render(1);const i=$(S.newp?'#pnn':'[data-newp]');if(i)i.focus({preventScroll:true});return}
 if(c('[data-brandoff]')){const p=activeProject();setBrand({...p.brand,on:false});render(1);toast('Back to the original colours');return}
 if(c('[data-brandon]')){saveBrandForm(true);return}
 if(c('[data-logooff]')){setBrand({...activeProject().brand,logo:''});render(1);return}
 if(el=c('[data-unf]')){const[k,v]=el.dataset.unf.split(':');if(k==='g')S.grp=S.grp.filter(a=>a!==v);else S.f[k]=S.f[k].filter(a=>a!==v);relist();return}
 if(c('[data-fclear]')){clearF();relist();return}
 if(el=c('[data-suggest]')){const[k,v]=el.dataset.suggest.split(':');clearF();S.f[k]=[v];relist();return}
 if(el=c('[data-psec]')){const k=el.dataset.psec,q=encodeURIComponent(S.q.trim());if(k==='p'){S.parts=true;S.part='hero';relist2()}else go(`#/?s=${k}&q=${q}`);return}
 if(el=c('[data-peek]')){const v=el.dataset.peek,w=where();if(w==='template'){if(!isWide()||e.ctrlKey||e.metaKey||e.shiftKey)return;const now=peekCur();if(now&&now.slug===v)return;e.preventDefault()}
  S.pk[peekKey()]=v;if(w==='asset'&&/^pal-/.test(v))S.pk.asset=v;drawPeek();wire();if($('#feat')){const f=$('#feat');f.scrollIntoView({block:'nearest',behavior:calm.matches?'auto':'smooth'});const b=$('.fb .b',f);if(b)b.focus({preventScroll:true})}else if(!isWide())openPeek();return}
 if(c('[data-unpeek]')){closePeek();return}
 if(el=c('button[data-acat]')){noq();S.sec='asset';S.ac=el.dataset.acat;S.pk.asset='';relist();return}
 if(el=c('[data-aset]')){setA(el.dataset.aset);relist();return}
 if(el=c('[data-palcopy]')){const p=DATA.palettes[+el.dataset.palcopy];copy(`:root{\n${KEYS.map((k,i)=>`  --${k}: ${p.c[i]};`).join('\n')}\n}`);return}
 if(el=c('[data-palbrand]')){const p=DATA.palettes[+el.dataset.palbrand],B=pbrand()||NOBRAND;setBrand({...B,on:true,c1:p.c[0].toLowerCase(),c2:p.c[3].toLowerCase()});S.acolFor='';acolInit();relist();$('.work').innerHTML=workHTML();toast(`${activeProject().name} now uses ${p.name}`);return}
 if(el=c('[data-pkcopy]')){const[k,s,f]=el.dataset.pkcopy.split(':'),x=items(k).find(a=>a.slug===s);loadItem(k,x).then(()=>copy(f==='part'?partHTML(x):EXPT[f](x)),()=>toast(NOLOAD));return}
 if(el=c('[data-pkdl]')){const x=DATA.assets.find(a=>a.slug===el.dataset.pkdl);loadA(x).then(()=>doDownload('a-file',x),()=>toast(NOLOAD));return}
 if(el=c('[data-pkpng]')){pngOf(DATA.assets.find(a=>a.slug===el.dataset.pkpng)).catch(()=>toast('The PNG did not work. Try the SVG'));return}
 if(el=c('[data-jump]')){$$('[data-jump]').forEach(b=>b===el?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('#'+el.dataset.jump).scrollIntoView({behavior:calm.matches?'auto':'smooth'});return}
 if(el=c('[data-fav]')){const v=el.dataset.fav,i=v.indexOf(':'),k=v.slice(0,i),s=v.slice(i+1),on=toggleFav(k,s);if(!on&&activeProject().chosen===s&&k==='template'){delete activeProject().chosen;saveProjects()}
  if(S.saved&&!S.route)render(1);else{$$(`[data-fav="${v}"]`).forEach(b=>b.outerHTML=pick(k,s,b.dataset.cls||''));const n=$(`[data-fav="${v}"]`);if(n)n.focus({preventScroll:true});const w=$('.work');if(w)w.innerHTML=workHTML()}
  toast(on?`Saved to ${activeProject().name}`:'Removed');return}
 if(el=c('[data-aicopy]')){const[k,s]=el.dataset.aicopy.split(':');aiCopy(k,s);return}
 if(el=c('[data-copytext]')){copy(el.dataset.copytext);return}
 if(c('[data-share]')){copy(location.href.split('#')[0]+clientHash(),brand().logo?'Link copied. The logo does not fit in a link, so the client sees the name':'Link copied. You can send it to the client');return}
 if(c('[data-brief]')){copy(briefAll(),PASTE);return}
 if(el=c('[data-pchoose]')){const p=activeProject(),v=el.dataset.pchoose;if(p.chosen===v)delete p.chosen;else p.chosen=v;saveProjects();render(1);const b=$(`[data-pchoose="${v}"]`);if(b)b.focus({preventScroll:true});return}
 if(el=c('[data-choose]')){const v=el.dataset.choose;S.chosen=S.chosen===v?'':v;$$('[data-choose]').forEach(b=>{b.outerHTML=chooseBtn({slug:b.dataset.choose})});$('#chosen').innerHTML=chosenBar();const n=$$(`[data-choose="${v}"]`).find(b=>b.offsetParent);if(n)n.focus({preventScroll:true});return}
 if(c('[data-project-export]')){saveProjects();download('design-library-projects.json',JSON.stringify(PROJECTS,null,2),'application/json');return}
 if(c('[data-project-import]')){$('#project-import').click();return}
 if(c('[data-savedclear]')){if(!S.clearing){S.clearing=true;render(1);const b=$('[data-savedclear]');if(b)b.focus({preventScroll:true});return}S.clearing=false;FAV=[];activeProject().itemNotes={};delete activeProject().chosen;saveProjects();render(1);toast('Emptied. Your other projects were not touched');return}
 if(c('[data-retry]')){render(1);return}
 if(!S.route)return;
 if(el=c('[data-dev]')){S.dev=el.dataset.dev;$('#stage').className='stage '+S.dev;fit();$$('[data-dev]').forEach(b=>b.setAttribute('aria-pressed',b===el));return}
 if(el=c('[data-tab]')){const v=el.dataset.tab;S.tab=v==='out'&&S.tab==='out'?'style':v;refreshSide();$('.side').scrollTop=0;const n=$$('[data-tab]').find(b=>b.offsetParent);if(n)n.focus({preventScroll:true});return}
 if(el=c('[data-msec]')){S.msec=el.dataset.msec;S.tab='style';refreshSide();$('.side').scrollTop=0;$(`[data-msec="${S.msec}"]`).focus({preventScroll:true});return}
 if(el=c('[data-page]')){gotoPage(el.dataset.page);return}
 if(c('[data-full]')){openFull();return}
 if(c('[data-ptplay]')){playPT();return}
 if(c('[data-usebrand]')){const B=pbrand(),t=st(S.route.kind,cur());t.primary=B.c1;t.accent=B.c2;if(S.route.kind==='transition')t.color=B.c2;S.orig=false;push();refreshSide();return}
 if(el=c('[data-orig]')){S.orig=!S.orig;el.setAttribute('aria-pressed',S.orig);el.textContent=S.orig?'Back to my version':'Compare with the original';push();return}
 if(el=c('[data-pal]')){const p=DATA.palettes[+el.dataset.pal],t=st(S.route.kind,cur());KEYS.forEach((k,i)=>t[k]=p.c[i].toLowerCase());if(S.route.kind==='transition')t.color=t.accent;S.orig=false;push();refreshSide();return}
 if(el=c('[data-unit]')){const[k,u]=el.dataset.unit.split(':');if(st('template',cur())[k+'U']!==u){setDim(k,u);refreshSide();push()}return}
 if(c('[data-reset]')){const k=S.route.kind,x=cur();S.orig=false;if(k==='effect')delete C.fx;else if(k==='transition')delete C.pt;else if(k==='graphic')delete GST[x.slug];else C[x.slug]=rawSt(x);push();refreshSide();return}
 if(el=c('[data-dl]')){const x=cur(),w=el.dataset.dl;loadItem(S.route.kind,x).then(()=>doDownload(w),()=>toast(NOLOAD));return}
 if(el=c('[data-copyfn]')){const x=cur(),k=el.dataset.copyfn;loadItem(S.route.kind,x).then(()=>copy(EXPT[k](x)),()=>toast(NOLOAD));return}
});
/* searching parts moves between website sections, effects and transitions without a new address for the first */
function relist2(){const q=S.q;const h=location.hash;history.replaceState(null,'','#/parts/'+S.part);render(1);S.q=q;$('#app').innerHTML=partsView();wire();if(h!==location.hash)last=location.hash}
function playPT(){const k=S.route.kind,x=cur(),t=st(k,x),f=$('#pv');if(!f)return;if(k==='template'&&t.pt==='none'){toast('Choose a page transition first');return}f.contentWindow.postMessage({type:'dl-pt-demo',ms:k==='template'?t.ptdur:t.dur},'*')}
/* the whole site in its own tab: same preview document, without the panels */
async function openFull(){const x=cur(),w=open('','_blank');if(!w){toast('The browser blocked the new tab. Allow pop-ups for this site');return}
 try{await loadT(x)}catch(e){w.close();toast(NOLOAD);return}
 const u=URL.createObjectURL(new Blob([previewDoc(x,S.page,false)],{type:'text/html'}));w.location=u;setTimeout(()=>URL.revokeObjectURL(u),60000)}
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.fold;if(k){S.open[k]=e.target.open;if(e.target.open)fillCode()}},true);
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(t.type==='range')t.style.setProperty('--p',pct(+t.value,+t.min,+t.max)+'%');
 if(t.id==='q'){if(!e.isComposing)search(t.value);return}
 if(d.projectNotes!==undefined){activeProject().notes=t.value.slice(0,4000);saveProjects();return}
 if(d.itemnote){const p=activeProject(),n=p.itemNotes||(p.itemNotes={});if(t.value.trim())n[d.itemnote]=t.value.slice(0,600);else delete n[d.itemnote];saveProjects();return}
 if(d.asize!==undefined){S.asize=+t.value;$('#v-asize').textContent=t.value+' px wide';return}
 if(d.acolor!==undefined&&t.type==='color'){setA(t.value);const g=$('.tray');if(g){g.style.setProperty('--ac',S.acol);g.style.setProperty('--ab',lum(S.acol)>.6?'#202326':'#fff')}const b=$('#abig');if(b){b.style.color=S.acol;b.style.background=abgOf()}const o=$('.onp>div');if(o)o.style.color=S.acol;return}
 if(!S.route||!cur())return;const k=S.route.kind,v=st(k,cur());
 const same=(key,val)=>$$(`[data-k=${key}],[data-t=${key}]`).forEach(i=>{if(i!==t)i.value=i.type==='text'?uc(val):val});
 if(d.k){v[d.k]=t.value;same(d.k,t.value)}
 else if(d.t){if(!/^#[0-9a-fA-F]{6}$/.test(t.value))return;v[d.t]=t.value.toLowerCase();same(d.t,t.value.toLowerCase())}
 else if(d.r){v[d.r]=+t.value;$('#v-'+d.r).textContent=t.value+(UNIT[d.r]||'%')}
 else if(d.dim){v[d.dim]=+t.value;$('#v-'+d.dim).textContent=t.value}
 else return;S.orig=false;push()});
document.addEventListener('compositionend',e=>{if(e.target.id==='q')search(e.target.value)});
function search(v){const had=!!S.q.trim();S.q=v;if(partsy()&&had!==!!v.trim()){const i=$('#q'),a=i.selectionStart;$('#app').innerHTML=partsView();wire();const n=$('#q');n.focus();try{n.setSelectionRange(a,a)}catch(e){}if(!S.parts)syncList()}else{if(partsy()){const h=$('.ah h2');if(v.trim())h.textContent=`“${v.trim()}”`}relist()}}
/* the client's brand saves as it is changed */
async function saveBrandForm(on){const f=$('#brand'),E=f.elements,file=E.logo.files[0],B=pbrand();let logo=B?B.logo:'';
 if(file){try{logo=await shrinkLogo(file)}catch(err){toast('That logo could not be opened. Try another picture');return}}
 setBrand({on:on||!B||B.on,name:E.bname.value.trim(),c1:E.c1.value,c2:E.c2.value,logo});S.acolFor='';render(1);if(on)toast('The shortlist now wears the client’s colours')}
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(t.tagName==='SELECT')face(t);
 if(t.closest&&t.closest('#brand')){saveBrandForm(false);return}
 if(d.ask){const v=t.value==='any'?[]:[t.value];if(d.ask==='who')S.grp=v;else if(d.ask==='feel')S.f.sty=v;else S.f.type=v;relist();return}
 if(d.sort!==undefined){S.sort=t.value;relist();return}
 if(d.acat!==undefined){noq();S.sec='asset';S.ac=t.value;S.pk.asset='';relist();return}
 if(d.acolor!==undefined){setA(t.value);relist();return}
 if(d.pcatv!==undefined){S.pcat=t.value;relist();return}
 if(d.pwho!==undefined){S.pwho=t.value;relist();return}
 if(d.projectSelect!==undefined){useProject(t.value);return}
 if(t.id==='pname'){activeProject().name=t.value.trim().slice(0,80)||'Untitled project';saveProjects();render(1);return}
 if(t.id==='project-import'){importProjects(t);return}
 if(!S.route)return;
 if(d.pcat!==undefined){S.pcat=t.value;refreshSide();return}
 if(d.font){st(S.route.kind,cur())[d.font]=t.value;S.orig=false;push();refreshSide();return}
 if(d.pt!==undefined){st('template',cur()).pt=t.value;push();refreshSide();if(t.value!=='none')setTimeout(playPT,250);return}
 if(d.ease!==undefined){st('transition',cur()).ease=t.value;push();refreshSide();setTimeout(playPT,200);return}
 if(d.live!==undefined){S.live=t.checked;$('#pv').srcdoc=previewDoc(cur(),S.page,false)}});
document.addEventListener('submit',e=>{const f=e.target;e.preventDefault();if(f.id==='gs'){$('#q').blur();return}
 if(f.id==='pnew'){const n=f.elements.n.value.trim();if(!n)return;if(PROJECTS.projects.length>=30){toast('There is room for 30 projects');return}const p={id:'p-'+Date.now(),name:n.slice(0,80),items:[],notes:''};PROJECTS.projects.push(p);S.newp=false;useProject(p.id);toast(`Now working on ${p.name}`)}});
/* keep the logo small enough for browser storage and backups */
const shrinkLogo=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const w=i.naturalWidth||400,h=i.naturalHeight||160;for(const k of[1,.6,.35]){const s=Math.min(1,400/w,160/h)*k,c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/png');if(d.length<200000){URL.revokeObjectURL(u);ok(d);return}}no()};i.onerror=no;i.src=u});
async function importProjects(input){const file=input.files&&input.files[0];if(!file)return;try{if(file.size>8000000)throw 0;PROJECTS=DLState.merge(PROJECTS,JSON.parse(await file.text()),Date.now());FAV=activeProject().items;saveProjects();render(1);toast('Restored. The projects you had are still here')}catch(err){toast('This backup could not be read. Use a file that was downloaded here')}finally{input.value=''}}
addEventListener('message',e=>{const d=e.data;if(!d||typeof d!=='object')return;const f=$$('iframe[data-live]').find(i=>i.contentWindow===e.source);if(!f)return;
 if(d.type==='dl-ready')sendTo(f);
 if(d.type==='dl-page'&&f.id==='pv'&&S.route&&cur().pagelist.some(p=>p.slug===d.page))gotoPage(d.page,true)});
addEventListener('keydown',e=>{if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;const a=document.activeElement,typing=/INPUT|TEXTAREA|SELECT/.test(a.tagName),qb=$('#q');
 if(e.key==='/'&&!typing&&qb){e.preventDefault();$('#gs').classList.add('show');qb.focus()}
 else if(e.key==='Escape'&&document.body.classList.contains('peeking'))closePeek()
 else if(e.key==='Escape'&&S.route&&!typing)go(($('.bk')||{}).hash||S.back||'#/')
 else if(S.route&&cur()&&!typing&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&!a.closest('[tabindex="0"]')){const l=items(S.route.kind),i=l.indexOf(cur());go('#/'+S.route.kind+'/'+l[(i+(e.key==='ArrowRight'?1:-1)+l.length)%l.length].slug)}});
render();
