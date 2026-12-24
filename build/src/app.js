const DATA=window.DL_DATA;DATA.graphics=DATA.graphics||[];DATA.assets=DATA.assets||[];DATA.acats=DATA.acats||[];DATA.agroups=DATA.agroups||[];DATA.gtypes=DATA.gtypes||[];
/* demo documents are built in the browser from small pieces, so the page data stays light */
const FXREP=(base,pairs)=>pairs.reduce((a,[k,v])=>a.replace(k,()=>v),base);
DATA.effects.forEach(e=>{let d;Object.defineProperty(e,'demo',{get(){return d||(d=FXREP(DATA.fxbase,[['__STAGE__',e.bleed?'bleed':''],['__FXCSS__',e.css],['__FXHTML__',e.html],['__FXJS__',e.js?'<script>'+e.js+'<\/script>':'']]))}})});
DATA.transitions.forEach(t=>{let a,b;Object.defineProperty(t,'demo',{get(){return a||(a=FXREP(DATA.ptbase,[['/*__PTCSS__*/',t.css]]))}});Object.defineProperty(t,'demoAuto',{get(){return b||(b=FXREP(DATA.ptbaseAuto,[['/*__PTCSS__*/',t.css]]))}})});
const KEYS=['primary','secondary','text','accent','surface','border'];
const LAB={primary:'主色',secondary:'副色',text:'正文',accent:'点缀色',surface:'底色',border:'分隔线'};
const FONTS=['Lora','Mulish','Inter','Poppins','Montserrat','Work Sans','Lato','DM Sans','Manrope','Plus Jakarta Sans','Outfit','Playfair Display','Fraunces','Cormorant Garamond','EB Garamond','Newsreader','Merriweather','DM Serif Display','Crimson Pro','Libre Baskerville','Source Sans 3','Source Serif 4','Archivo','Anton','Bebas Neue','Oswald','Space Grotesk','Noto Sans SC','Noto Serif SC'];
const KIND={template:'网站模板',effect:'动态效果',transition:'换页动画',graphic:'平面设计',asset:'素材'};

const LOGO='<svg viewBox="0 0 294 44" aria-hidden="true" focusable="false"><use href="#logo"/></svg>';
const PT_EASE=[['cubic-bezier(.7,0,.2,1)','慢进慢出'],['ease','自然'],['ease-in-out','平均的慢进慢出'],['cubic-bezier(.2,.8,.2,1)','快速出现'],['cubic-bezier(.34,1.56,.64,1)','有一点弹'],['linear','等速']];
const zhOf=l=>l.map(o=>({id:o.id,name:o.zh||o.name,en:o.name}));
const FG=[['type','类型',zhOf(DATA.types),'types'],['ind','行业',zhOf(DATA.inds),'ind'],['sty','风格',zhOf(DATA.styletax),'styles']];
const [TL,IL,YL]=FG.map(g=>Object.fromEntries(g[2].map(o=>[o.id,o.name]))),EN=Object.fromEntries(FG.flatMap(g=>g[2].map(o=>[g[0]+o.id,o.en])));
const DFX={primary:'#1f2a44',secondary:'#4b5675',text:'#1f2328',accent:'#e8590c',surface:'#faf8f5',border:'#e6e0d6',head:'Lora',body:'Mulish',radius:12,scale:100,speed:100};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sg=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},ss=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
const S={live:true,who:sg('dl_ask_who','food'),feel:sg('dl_ask_feel','any'),grp:[],sort:'',home:true,ac:'all',acol:'#18191b',abg:'chk',sec:'template',q:'',f:{type:[],ind:[],sty:[],col:[]},gf:{type:[],sty:[]},ecat:'images',tech:'',tgrp:'',part:'hero',pwho:'',pk:{},route:null,client:null,page:'home',dev:'desktop',tab:'info',pcat:'one',panel:false,open:{},orig:false,back:'#/',chosen:'',clearing:false};
let C={},CSTORE={};
/* ---------- favourites: kept in this browser only ---------- */
let FAV=[];try{FAV=JSON.parse(sg('dl_favs','[]'))}catch(e){}FAV=Array.isArray(FAV)?FAV.filter(s=>typeof s==='string'&&s.includes(':')):[];
let PROJECTS=DLState.migrate(sg('dl_projects_v1',''),FAV);
const activeProject=()=>PROJECTS.projects.find(p=>p.id===PROJECTS.active);
FAV=activeProject().items;
function saveProjects(){activeProject().items=FAV;const stored=ss('dl_projects_v1',JSON.stringify(PROJECTS));ss('dl_favs',JSON.stringify(FAV));if(!stored)toast('浏览器存不下了。先到项目页下载备份，再关掉这一页')}
/* the client's brand belongs to the project; a client link carries its own (CB) */
const NOBRAND={on:false,name:'',c1:'#8a1c3b',c2:'#d98a1f',logo:''};
let CB=null;const brand=()=>CB||activeProject().brand||NOBRAND;
function rebrand(){Object.keys(C).forEach(s=>{const x=DATA.templates.find(t=>t.slug===s);if(!x)return;const B=brand();C[s].primary=B.on?B.c1:x.colors.primary;C[s].accent=B.on?B.c2:x.colors.accent})}
function setBrand(b){activeProject().brand=b;saveProjects();rebrand()}
const isFav=(k,s)=>FAV.includes(k+':'+s);
function toggleFav(k,s){const key=k+':'+s,i=FAV.indexOf(key);i<0?FAV.push(key):FAV.splice(i,1);saveProjects();return i<0}
const items=k=>k==='effect'?DATA.effects:k==='transition'?DATA.transitions:k==='graphic'?DATA.graphics:k==='asset'?DATA.assets:DATA.templates;
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;'),esc2=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2800)}
function copy(t,m){const f=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();toast(ok?m||'已复制':'复制不了，请允许这个网站使用剪贴板')};if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(t).then(()=>toast(m||'已复制'),f);else f()}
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
function download(name,data,type){const b=data instanceof Blob?data:new Blob([data],{type:type||'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('正在下载 '+name)}
/* ---------- exports: template ---------- */
const tokensCSS=x=>{const t=st('template',x);return`/* ${x.name} — design tokens. Edit here, every page updates. */\n@import url('${gfonts(t)}');\n\n${rootCSS(x,true)}\n`};
const styleCSS=x=>DATA.css.replace('main[data-page]{display:none}main[data-page].on{display:block}\n','')+(x&&st('template',x).pt!=='none'?'\n/* page transition: '+st('template',x).pt+' */\n'+ptCSS(st('template',x).pt):'');
const slugName=x=>x.slug;
function readme(x,kind){const n=Object.keys(x.pages).length;return`# ${x.name}\n\nExported from Design Library · ${n} pages · ${kind}\n\n## Structure\n- assets/css/tokens.css  ← colours, fonts, sizes, content width, section spacing\n- assets/css/style.css   ← components and layout (uses the tokens)\n${kind==='PHP'?'- includes/header.php, includes/footer.php  ← shared header and footer\n- *.php  ← one file per page\n':'- *.html  ← one file per page\n'}\n## Customise\nOpen assets/css/tokens.css and change the variables. Pages: ${x.pagelist.map(p=>p.label).join(', ')}.\n\nAll text and images are placeholders — replace them with your own.\n`}
/* photos are fetched only when somebody downloads */
async function imgFiles(x,to){return Promise.all((x.imgs||[]).map(async n=>{const r=await fetch(imgURL(x)+n);if(!r.ok)throw Error(n);return{name:to+n,data:new Uint8Array(await r.arrayBuffer())}}))}
function zipWith(x,name,files,to){if(!(x.imgs||[]).length)return download(name,makeZip(files));toast('正在准备照片');imgFiles(x,to).then(i=>download(name,makeZip([...files,...i])),()=>toast('照片载入不了，请再试一次'))}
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
 S.sec=KIND.hasOwnProperty(sec)?sec:'template';S.q=g('q');S.grp=l('g').filter(v=>WHO.some(w=>w[0]===v&&v!=='any'));S.sort=SORTS.some(o=>o[0]===g('o'))?g('o'):'';
 const sty=[...new Set(l('sty').map(id=>STY_OLD[id]||id))];
 S.f={type:l('type'),ind:l('ind'),sty,col:l('col')};
 if(l('g').includes('shop'))S.f.type.push('ecommerce'); /* 网店 used to sit among the industries */
 S.f.ind=S.f.ind.filter(id=>{if(DATA.templates.some(t=>t.ind.includes(id)))return true;const w=WHO.find(w=>(w[2]||[]).includes(id));if(w&&!S.grp.includes(w[0]))S.grp.push(w[0]);return false});
 FG.forEach(([k,,opts])=>{S.f[k]=S.f[k].filter(id=>opts.some(o=>o.id===id))});
 if(ecat(g('ec'))&&DATA.effects.some(f=>f.cat===g('ec')))S.ecat=g('ec');else if(g('ec')==='dividers')S.ecat='decor';S.tech=['css','js'].includes(g('tech'))?g('tech'):'';
 S.tgrp=DATA.ptgroups.includes(g('tg'))?g('tg'):'';
 S.gf={type:l('gt').filter(id=>GT[id]),sty:l('gs').filter(id=>YL[id])};
 S.ac=g('ac')&&AC[g('ac')]?g('ac'):'all'}
function parse(){let h=location.hash,m=/^#\/(\w+)\/([\w-]+)(?:\/([\w-]+))?/.exec(h);
 if(m&&MOVED[m[1]+'/'+m[2]]){history.replaceState(null,'','#/'+MOVED[m[1]+'/'+m[2]]);h=location.hash;m=/^#\/(\w+)\/([\w-]+)/.exec(h)}
 S.client=null;CB=null;S.home=/^(#\/?)?$/.test(h);S.guide=h==='#/guide';S.saved=h==='#/saved'||h==='#/compare';S.parts=/^#\/parts(\/|$)/.test(h);S.route=null;S.page='home';
 if(/^#\/client([\/?]|$)/.test(h)){parseClient(h);return}
 if(S.parts){const k=h.split('/')[2];S.part=PARTS.some(p=>p[0]===k)?k:'hero';return}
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
const hayOf=x=>{let h=HAY.get(x);if(h===undefined){h=(x.name+' '+(x.zh||'')+' '+(x.line||'')+' '+(x.tag||'')+' '+(x.types?(whoOf(x)||[])[1]||'':'')+' '+(x.cat&&(ecat(x.cat)||AC[x.cat])?(ecat(x.cat)||AC[x.cat]).zh+' ':'')+' '+x.slug+' '+(x.types||[]).map(t=>TL[t]+' '+EN['type'+t]+' '+t).join(' ')+' '+(x.ind||[]).map(t=>IL[t]+' '+EN['ind'+t]+' '+t).join(' ')+' '+(x.styles||[]).map(t=>YL[t]+' '+EN['sty'+t]+' '+t).join(' ')+' '+(x.pagelist||[]).map(p=>p.label).join(' ')+' '+(x.cat||'')+' '+(x.group||'')+' '+(x.type||'')+' '+(x.size?x.size.label:'')+' '+(x.tags||[]).join(' ')).toLowerCase();HAY.set(x,h)}return h};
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
 if(S.sec==='template'){const a=DATA.templates.filter(x=>passes(x,null)),o=S.sort;return o==='pages'?a.sort((x,y)=>y.pagelist.length-x.pagelist.length):o?a.sort((x,y)=>(lum(y.colors.surface)-lum(x.colors.surface))*(o==='light'?1:-1)):a}
 if(S.sec==='effect')return DATA.effects.filter(x=>(q?matchQ(x,q):x.cat===S.ecat)&&(!S.tech||x.tech===S.tech));
 if(S.sec==='graphic')return DATA.graphics.filter(x=>gpasses(x,null));
 if(S.sec==='asset')return DATA.assets.filter(x=>(!q||matchQ(x,q))&&(S.ac==='all'||x.cat===S.ac));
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
EXPT.gcanva=x=>{const t=gcols(x),T=(GT[x.type]||{name:x.type}).name.toLowerCase();return`Use Canva to create a NEW ${T} design in the style of "${x.name}". Do not copy or reuse any existing Canva template; build it from scratch using the recipe below.\n\n## Canvas\nCustom size ${x.size.w} × ${x.size.h} px (${x.size.label}).\n\n## Colors (use exactly these hex values)\nPrimary ${t.primary} · Secondary ${t.secondary} · Text ${t.text} · Accent ${t.accent} · Surface/background ${t.surface} · Border/lines ${t.border}\n\n## Fonts\nHeadings: ${t.head} · Body: ${t.body}. If a font is not available in Canva, pick the closest one and tell me which. For Chinese text use Noto Sans SC or Noto Serif SC, and never italic for Chinese headings.\n\n## Design recipe (layout traits, things to avoid, tone). Follow it closely\n${x.design||x.tag}\n\n## Rules\n- Replace all placeholder text with my content below.\n- Where I give no image, leave a clearly labelled placeholder ("缺图") and list what is missing at the end.\n- Keep text large enough to read at small size.\n- When done, give me the Canva edit link and export a PNG.\n\n## My content\n<headline, supporting text, date/price/CTA, brand name, and any images or logo I upload>`};
EXPT.gprompt=x=>{const t=gcols(x);return`Use the Design Library graphic "${x.name}" (${x.slug}, ${x.type} ${x.size.w}×${x.size.h}) as the reference and design a NEW ${x.type}. Do not copy it.\n\n1. Read its recipe (MCP get_graphic("${x.slug}", format="doc") or library/graphics/${x.slug}/DESIGN.md). Follow the layout traits and the don't list.\n2. Keep the canvas ${x.size.w}×${x.size.h}. Colours and fonts only through CSS variables (current: primary ${t.primary}, secondary ${t.secondary}, text ${t.text}, accent ${t.accent}, surface ${t.surface}, border ${t.border}; fonts ${t.head} / ${t.body}).\n3. Replace all placeholder text with my content. Where I give no image, keep the "缺图" placeholder and tell me.\n4. Chinese text needs Noto Sans SC / Noto Serif SC fallback, and no italic on Chinese headings.\n5. Export a PNG by screenshotting the page at exactly ${x.size.w}×${x.size.h}.\n\nMy brief: <describe the ${x.type} here>`};
const AC=Object.fromEntries((DATA.acats||[]).map(c=>[c.id,c]));
const aurl=x=>'api/graphic/assets/'+x.cat+'/'+x.file;
const acolored=x=>(x.svg||'').replace(/currentColor/g,S.acol);
function aSetColor(v){if(!/^#[0-9a-fA-F]{6}$/.test(v))return;S.acol=v;const p=$('#apreview');if(p)p.style.color=v;$$('[data-acolor]').forEach(e=>{if(e.value!==v)e.value=v});const g=$('.pcs.as');if(g)g.style.setProperty('--ac',v)}
EXPT.asvg=x=>acolored(x);
EXPT.ause=x=>`Asset: ${x.name} (${x.slug}) — ${x.cat}, ${x.format}${x.w?', '+x.w+'×'+x.h:''}\nFile: library/assets/${x.cat}/${x.slug}/${x.file}\nPublic: /api/graphic/assets/${x.cat}/${x.file}\n`+(x.format==='svg'?`Single-colour SVG (fill = currentColor). Inline it and set CSS color: ${S.acol}.\n`:'Raster image: use as a layer (img / background-image).\n')+`Use it as one layer of a larger design. Keep colours on CSS variables where possible.`;

/* ---------- names shown on screen ---------- */
const PROMOTED=['restaurant-warm','renovo-studio','fixit-home','kissa-showa','clay-beauty','blueprint-build'];
/* one site = one industry, one style, one type, so the counts in each group add up to the total. Groups live in library/taxonomy.json; build.py refuses anything else */
const WHO=[['any','客户',null],...DATA.clients.map(c=>[c.id,c.zh,c.industries])];
const FEEL=[['any','都可以',[]],...DATA.styletax.map(s=>[s.id,s.zh,[s.id]])];
const PARTS=[['hero','首屏'],['price','价格和配套'],['faq','常见问题'],['contact','联系和预约'],['team','团队介绍'],['footer','页脚']];
const PGROUPS={Main:'主要页面',Shop:'网店',Proof:'案例和口碑',Content:'文章和问答',Special:'专用页面',Utility:'其他'};
const TGZ={Soft:'柔和',Slide:'滑动',Wipe:'擦过',"3D":'立体',Pattern:'图案',Fx:'特效'};
const inWho=(t,w)=>(w[2]||[]).some(k=>t.ind.includes(k)),whoOf=x=>WHO.slice(1).find(w=>inWho(x,w));
const zhName=x=>x.zh||x.name;
if(!WHO.some(w=>w[0]===S.who))S.who='food';if(!FEEL.some(f=>f[0]===S.feel))S.feel='any';

/* ---------- page frame: header, dark rail, context panel, content. Full width: --rail, --side and --mp in app.css ---------- */
/* pictures: <slug>.avif cover, -m phone, -full whole page, --<part> one section (tools/gen_page_images.mjs) */
const jpg=x=>`previews/website/templates/${x.pg}/${x.slug}.jpg?v=${x.pv}`,longH=x=>Math.round(x.h/1.2);
const thumb=(x,k='')=>x.pi?`previews/website/pages/${x.pg}/${x.slug}${k}.avif?v=${x.pi}`:jpg(x);
/* icons follow the logo: one solid shape standing on the orange shelf bar */
const ICON={home:'<path d="M12 2.6 20.4 9.4V17.6H14.7V12.2H9.3V17.6H3.6V9.4Z"/>',find:'<path fill-rule="evenodd" d="M5.2 2.6H18.8A1.6 1.6 0 0 1 20.4 4.2V17.6H3.6V4.2A1.6 1.6 0 0 1 5.2 2.6ZM6.3 6.4V11.6H12.6V6.4ZM14.8 6.4V8.3H17.7V6.4ZM14.8 9.8V11.6H17.7V9.8ZM6.3 13.4V15.1H17.7V13.4Z"/>',parts:'<path d="M3.6 2.6H20.4V7.6H3.6ZM3.6 9.6H11V17.6H3.6ZM13 9.6H20.4V17.6H13Z"/>',fx:'<path d="M5 2.6 19.6 10.1 5 17.6Z"/>',asset:'<path d="M2.8 17.6 9 6.4 15.2 17.6Z"/><circle cx="16.6" cy="6.9" r="4.3"/>',project:'<path d="M3.6 3.6H10.2L12.2 6.2H20.4V17.6H3.6Z"/>',guide:'<path fill-rule="evenodd" d="M5 2.6H19V17.6H5ZM8 6V7.9H16V6ZM8 10V11.9H13.4V10Z"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><g fill="currentColor">${ICON[k]}</g><rect x="3.6" y="19.6" width="16.8" height="2.8" rx="1.4" fill="var(--ob)"/></svg>`;
const band=byHue0=>`<div class="band" aria-hidden="true">${byHue0.flatMap(r=>r[1]).map(c=>`<i style="background:${c}"></i>`).join('')}</div>`;
const footHTML=()=>`<footer class="foot">${band(byHue)}<div class="ft"><div><span class="logo">${LOGO}</span><p>挑一个设计，换成客户的名称和颜色，再拿去做网站。</p></div>
 <div><h2>按客户的行业找</h2><ul class="c2">${WHO.slice(1).map(w=>`<li><a href="#/?s=template&g=${w[0]}">${w[1]}</a></li>`).join('')}</ul></div>
 <div><h2>只要一个区块</h2><ul>${PARTS.map(([k,n])=>`<li><a href="#/parts/${k}">${n}</a></li>`).join('')}</ul></div>
 <div><h2>加上动态和素材</h2><ul><li><a href="#/?s=effect">动态效果</a></li><li><a href="#/?s=transition">换页动画</a></li>${DATA.agroups.flatMap(g=>DATA.acats.filter(c=>c.group===g&&DATA.assets.some(a=>a.cat===c.id))).slice(0,4).map(c=>`<li><a href="#/?s=asset&ac=${c.id}">${esc2(c.zh||c.name)}</a></li>`).join('')}</ul></div>
 <div><h2>整理给客户</h2><ul><li><a href="#/saved">打开目前的项目</a></li><li><a href="#/?s=template">找更多候选</a></li><li><a href="#/guide">看使用说明</a></li></ul></div></div>
 <p class="fb">© 2026 Design Library · Powered by <a href="https://grownotic.com" target="_blank" rel="noopener">Grownotic</a></p></footer>`;
const projLabel=()=>`${icon('project')}<span>项目</span>${FAV.length?`<b>${FAV.length}</b>`:''}`;
function shell(cur_,body,ctx=''){const B=brand(),live=!!ctx&&(cur_==='find'||cur_==='fx'||cur_==='asset'),ph=live&&cur_==='fx'?['搜索效果','搜索效果，例如 按钮、滚动']:live&&cur_==='asset'?['搜索素材','搜索素材，例如 边框、箭头']:['搜索模板','搜索模板，例如 咖啡、装修、日式'],n=(h,k,t)=>`<a href="${h}" ${cur_===k?'aria-current="page"':''}>${icon(k)}<span>${t}</span></a>`;
 return`<header class="top"><div class="wrap"><a class="logo" href="#/" aria-label="Design Library 首页">${LOGO}</a><form id="gs" role="search"><label class="vh" for="${live?'q':'gq'}">${ph[0]}</label><input type="search" id="${live?'q':'gq'}" name="gq" placeholder="${ph[1]}" value="${live?esc(S.q):''}" autocomplete="off"><kbd aria-hidden="true">/</kbd><button class="b">搜索</button></form><label class="pjs"><span>项目</span><select data-project-select aria-label="换一个项目">${PROJECTS.projects.map(p=>`<option value="${p.id}" ${p.id===PROJECTS.active?'selected':''}>${esc2(p.name)}</option>`).join('')}</select></label><button class="b brandbtn ${B.on?'on':''}" data-panel aria-expanded="${S.panel}" aria-controls="brand">${B.on?`<i class="sw" style="background:${B.c1}"></i><span>${esc2(B.name||'客户品牌')}</span>`:'套上客户品牌'}</button></div></header>
 <form class="brand" id="brand" ${S.panel?'':'hidden'}><div class="wrap"><label>客户名称<input type="text" name="bname" value="${esc(B.name)}" placeholder="例如 Kedai Kopi Ah Seng" maxlength="40" autocomplete="off"></label><label>主色<input type="color" name="c1" value="${B.c1}"></label><label>点缀色<input type="color" name="c2" value="${B.c2}"></label><label>Logo（可以不放）<input type="file" name="logo" accept="image/*"></label><button class="b">套到所有模板</button>${B.on?'<button type="button" class="b" data-brandoff>换回原本的样子</button>':''}<p>套上之后，每一套模板都会换成这个客户的名称和颜色。这份资料跟着项目「${esc2(activeProject().name)}」走，只存在你的浏览器。</p></div></form>
 <div class="frame ${ctx?'has':''}"><nav class="rail" aria-label="主导航">${n('#/','home','首页')}${n('#/?s=template','find','找网站')}${n('#/parts','parts','区块')}${n('#/?s=effect','fx','效果')}${n('#/?s=asset','asset','素材')}<a href="#/saved" data-projlink ${cur_==='project'?'aria-current="page"':''}>${projLabel()}</a><a class="low" href="#/guide" ${S.guide?'aria-current="page"':''}>${icon('guide')}<span>说明</span></a></nav>${ctx}<main id="main">${body}</main></div>${footHTML()}`}
const pick=(k,s)=>{const on=isFav(k,s);return`<button class="b ${on?'on':''}" data-fav="${k}:${s}" aria-pressed="${on}">${on?'已收进项目':'收进项目'}</button>`};
const shot=(x,eager)=>`<img src="${thumb(x)}" alt="" ${eager?'':'loading="lazy"'} decoding="async" width="1200" height="750" data-jpg="${jpg(x)}">`;
/* the real desktop page with the real phone page in front of it, on the template's own colour */
/* the liveliest of the template's own colours, so a near-black brand does not give a grey card */
const chroma=h=>{const n=parseInt(h.slice(1),16),a=[n>>16&255,n>>8&255,n&255];return Math.max(...a)-Math.min(...a)};
const tint=x=>{const c=x.colors;return[c.primary,c.accent,c.secondary].reduce((a,b)=>chroma(b)>chroma(a)+40?b:a)};
/* every template belongs to one colour family: the hue of its liveliest colour */
const HUES=[['red','红色','#c8313a'],['orange','橙色','#e2702a'],['yellow','黄色','#e0ad2b'],['green','绿色','#4c8a4a'],['teal','青色','#1f8a86'],['blue','蓝色','#2f5fc4'],['purple','紫色','#7a4bc2'],['pink','粉色','#d2588f'],['mono','黑白灰','#3a3c40']];
const hsl=h=>{const n=parseInt(h.slice(1),16),[r,g,b]=[n>>16&255,n>>8&255,n&255].map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,H=d?(M===r?(g-b)/d+6:M===g?(b-r)/d+2:(r-g)/d+4)%6*60:0;return[H,d,(M+m)/2]};
const hueOf=c=>{const[H,d]=hsl(c);return d<.13?'mono':H<14||H>=350?'red':H<38?'orange':H<66?'yellow':H<158?'green':H<196?'teal':H<248?'blue':H<292?'purple':'pink'};
DATA.templates.forEach(x=>{x.cols=[hueOf(tint(x))]});FG.push(['col','颜色',HUES.map(h=>({id:h[0],name:h[1],en:h[0]})),'cols']);
const byHue=HUES.map(h=>[h,DATA.templates.filter(x=>x.cols[0]===h[0]).map(tint).sort((a,b)=>hsl(a)[2]-hsl(b)[2])]).filter(r=>r[1].length);
const duo=(x,eager,long,to)=>`<a class="duo" href="${to||'#/template/'+x.slug}" style="--p:${tint(x)}" aria-label="打开 ${esc(zhName(x))}"><span class="d" data-roll="${x.slug}" ${brand().on?`data-frame="template:${x.slug}"`:''}>${long&&x.pi?`<img src="${thumb(x,'-full')}" alt="" decoding="async" width="1200" height="${longH(x)}" data-jpg="${jpg(x)}">`:shot(x,eager)}</span>${brand().on||!x.pi?'':`<span class="m"><img src="${thumb(x,'-m')}" alt="" ${eager?'':'loading="lazy"'} decoding="async" width="300" height="600"></span>`}</a>`;
const strip=x=>`<span class="strip" aria-hidden="true">${['primary','secondary','accent','surface','border'].map(k=>`<i style="background:${x.colors[k]}"></i>`).join('')}</span>`;
const forWho=x=>(whoOf(x)||[])[1]||TL[x.types[0]]||'';
const card=(x,why)=>`<article class="tc">${duo(x)}<div class="tb"><h3><a href="#/template/${x.slug}">${esc2(zhName(x))}</a></h3><p>${why?`<span class="why">${why}</span> `:''}${esc2(x.line||x.tag)}</p><div class="tf">${strip(x)}<span>${x.pagelist.length} 页，适合${forWho(x)}</span></div>${pick('template',x.slug)}</div></article>`;

/* ---------- 首页 ---------- */
const recents=()=>{try{return JSON.parse(sg('dl_recent','[]')).map(s=>DATA.templates.find(t=>t.slug===s)).filter(Boolean)}catch(e){return[]}};
const seen=x=>ss('dl_recent',JSON.stringify([x.slug,...recents().map(t=>t.slug).filter(s=>s!==x.slug)].slice(0,8)));
function recs(){const w=WHO.find(x=>x[0]===S.who),f=FEEL.find(x=>x[0]===S.feel);
 if(S.who==='any'&&S.feel==='any')return PROMOTED.map(s=>DATA.templates.find(t=>t.slug===s)).filter(Boolean).map(t=>[t,'']);
 return DATA.templates.map((t,i)=>{const wi=S.who!=='any'&&inWho(t,w),pos=f[2].map(k=>t.styles.indexOf(k)).filter(p=>p>=0),fe=pos.length>0;return{t,i,wi,fe,s:(wi?4:0)+(fe?3-Math.min(...pos)*.5:0)}}).filter(x=>x.s>0).sort((x,y)=>y.s-x.s||x.i-y.i).slice(0,6)
  .map(x=>[x.t,S.who!=='any'&&S.feel!=='any'?(x.wi&&x.fe?'':x.wi?'行业对，感觉不同。':'感觉对，换掉内容就能用。'):''])}
/* the first answer is laid out large with its facts; the others are one click away */
function specFont(f){const id='ff-'+f.replace(/\W+/g,'-');if(!document.getElementById(id)){const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(f).replace(/%20/g,'+')+'&display=swap&text='+encodeURIComponent([...new Set(f)].join(''));document.head.append(l)}return`font-family:'${esc(f)}',var(--fz)`}
const zhs=(l,tax)=>l.slice(0,3).map(k=>(tax.find(o=>o.id===k)||{}).zh).filter(Boolean).join('、');
const recMore=()=>{const w=WHO.find(x=>x[0]===S.who),f=FEEL.find(x=>x[0]===S.feel),n=DATA.templates.filter(t=>inWho(t,w)).length;return S.who==='any'?`<a class="t" href="#/?s=template${f[2].length?'&sty='+f[2].join(','):''}">${f[2].length?`看全部「${f[1]}」的模板`:'看所有模板'}</a>`:`<a class="t" href="#/?s=template&g=${S.who}">看全部 ${n} 套适合${w[1]}的模板</a>`};
function recsHTML(){const r=recs().slice(0,5),[t,why]=r.find(x=>x[0].slug===S.rec)||r[0],B=brand().on,row=(a,b,s='',c='')=>`<div class="${c}"><dt>${a}</dt><dd ${s}>${b}</dd></div>`,o=st('template',t);
 return`<div class="spec">${duo(t,1,1)}<div class="sp1"><h2><a href="#/template/${t.slug}">${esc2(zhName(t))}</a></h2><small lang="en">${esc2(t.name)}</small><p>${why?`<span class="why">${why}</span> `:''}${esc2(t.line||t.tag)}。</p>
 <div class="sw6" aria-hidden="true">${KEYS.map(k=>`<i style="background:${o[k]}"></i>`).join('')}</div><dl class="ty">${row('标题字体',esc2(t.fonts.head),`class="fs" style="${specFont(t.fonts.head)}"`)}${row('内文字体',esc2(t.fonts.body),`class="fs" style="${specFont(t.fonts.body)}"`)}${row('适合',forWho(t))}${row('页面',`一共 ${t.pagelist.length} 页，电脑和手机都排好了`)}${row('风格',zhs(t.styles,DATA.styletax),'','wd')}${row('类型',zhs(t.types,DATA.types),'','wd')}</dl>
 <div class="go"><a class="b k" href="#/template/${t.slug}">打开来看</a>${pick('template',t.slug)}</div></div>
 <div class="alts" aria-label="其他推荐">${r.map(([x])=>`<article><button data-rec="${x.slug}" aria-pressed="${x===t}"><span class="at" ${B?`data-frame="template:${x.slug}"`:''}>${B?'':shot(x,1)}</span><span><strong>${esc2(zhName(x))}</strong><small>${esc2(x.line||x.tag)}</small></span></button></article>`).join('')}</div></div>`}
const askSel=(k,o)=>`<select data-ask="${k}" aria-label="${k==='who'?'客户行业':'网站感觉'}">${o.map(x=>`<option value="${x[0]}" ${S[k]===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>`;
/* the project you are working on: candidates, and what still has to be filled in */
function projCtx(){const p=activeProject(),T=savedEntries().filter(e=>e.k==='template'&&e.x),B=brand(),todo=[[T.length>1,T.length>1?'挑几套候选的模板':T.length?'再收一两套，让客户比较':'先收几套候选的模板','#/?s=template'],[B.on,'填客户的名称和颜色','panel'],[!!(p.notes||'').trim(),'写下客户想要什么','#/saved']];
 return`<aside class="ctx proj" aria-label="目前的项目"><div class="cp"><h2>${esc2(p.name)}</h2><p>目前在做的项目</p>
 ${T.length?`<ul class="cand">${T.slice(0,4).map(e=>`<li><a href="#/template/${e.s}"><img src="${thumb(e.x)}" alt="" width="1200" height="750"><span>${esc2(zhName(e.x))}</span></a></li>`).join('')}</ul>${T.length>4?`<p>还有 ${T.length-4} 套在项目里</p>`:''}`:''}
 <h3>接下来要做的</h3><ul class="todo">${todo.map(([ok,t,h])=>`<li class="${ok?'ok':''}"><i></i>${ok?`<span>${t}<em class="vh">（做好了）</em></span>`:h==='panel'?`<button data-panel>${t}</button>`:`<a href="${h}">${t}</a>`}</li>`).join('')}</ul>
 <a class="b k" href="#/saved">打开项目</a></div>
 ${PROJECTS.projects.length>1?`<div class="cp sub"><h3>其他项目</h3><ul class="plinks">${PROJECTS.projects.filter(x=>x.id!==p.id).slice(0,5).map(x=>`<li><button data-projgo="${x.id}">${esc2(x.name)}</button></li>`).join('')}</ul></div>`:''}</aside>`}
const PARTPIC={hero:'trailhead-outdoor',price:'green-acre',faq:'retro-diner',contact:'blue-hour',team:'estate-prime',footer:'restaurant-warm'};
function homeView(){const R=recents().slice(0,8),used=new Set(),inds=WHO.slice(1).map(w=>{const l=DATA.templates.filter(t=>inWho(t,w)),t=l.find(t=>!used.has(t.slug))||l[0];if(t)used.add(t.slug);return[w,l.length,t]}).filter(r=>r[2]);
 const fx=['buttons','cards','headlines','hover','counters','lists','nav'].map(c=>DATA.effects.find(f=>f.cat===c&&f.pv)).filter(Boolean).concat(DATA.effects.filter(f=>f.pv)).filter((f,i,a)=>a.findIndex(g=>g.cat===f.cat)===i).slice(0,4);
 const parts=PARTS.map(([k,n])=>{const l=DATA.templates.filter(t=>t.pi&&(k==='hero'||t.sec[k]));return[k,n,l.find(t=>t.slug===PARTPIC[k])||l[0]]});
 return shell('home',`<section class="ask"><div class="askh"><h1>我要帮${askSel('who',WHO)}做网站，感觉要${askSel('feel',FEEL)}。</h1><p id="recmore">${recMore()}</p></div><div id="recs" aria-label="推荐的模板">${recsHTML()}</div></section>
 <div class="dash"><div><section class="pn"><div class="ph"><h2>客户已经有品牌颜色</h2></div><div class="hues">${byHue.map(([h,l])=>`<a href="#/?s=template&col=${h[0]}" style="--n:${l.length}"><span aria-hidden="true">${l.map(c=>`<i style="background:${c}"></i>`).join('')}</span><strong>${h[1]}</strong><small>${l.length} 套</small></a>`).join('')}</div></section>
 <section class="pn"><div class="ph"><h2>只缺一个区块</h2><a class="t" href="#/parts">看所有区块</a></div><div class="pts">${parts.map(([k,n,t])=>`<a href="#/parts/${k}"><span>${k==='hero'?shot(t):partImg(t,k,1)}</span><strong>${n}</strong></a>`).join('')}</div></section></div>
 <div class="r">${projCtx()}<section class="pn"><div class="ph"><h2>加一点动态</h2><a class="t" href="#/?s=effect">看所有效果</a></div><ul class="fxl">${fx.map(f=>`<li><a href="#/effect/${f.slug}"><img src="previews/website/effects/${f.eg}/${f.cat}/${f.slug}.jpg?v=${f.pv}" alt="" loading="lazy" width="640" height="400"><span><strong>${esc2(zhName(f))}</strong><small>${(ecat(f.cat)||{}).zh||''}</small></span></a></li>`).join('')}</ul></section></div></div>
 <section class="pn"><div class="ph"><h2>按客户的行业找</h2><a class="t" href="#/?s=template">看所有模板</a></div><div class="inds">${inds.map(([w,n,t])=>`<a href="#/?s=template&g=${w[0]}"><img src="${thumb(t)}" alt="" loading="lazy" width="1200" height="750"><strong>${w[1]}</strong><small>${n} 套</small></a>`).join('')}</div></section>
 ${R.length?`<section class="pn"><div class="ph"><h2>最近看过</h2></div><div class="recent">${R.map(t=>`<a href="#/template/${t.slug}"><img src="${thumb(t)}" alt="" loading="lazy" width="1200" height="750"><span>${esc2(zhName(t))}</span></a>`).join('')}</div></section>`:''}`)}

/* ---------- 找网站 ---------- */
const SORTS=[['','推荐的在前'],['pages','页面多的在前'],['light','浅色的在前'],['dark','深色的在前']];
const facetRow=(k,id,n,c,on)=>`<label class="fc ${c||on?'':'zero'}"><input type="checkbox" data-facet="${k}:${id}" ${on?'checked':''} ${c||on?'':'disabled'}><span>${esc2(n)}</span><small>${c}</small></label>`;
function facetsHTML(){const cnt=(skip,fn)=>DATA.templates.filter(x=>passes(x,skip)&&fn(x)).length;
 return`<fieldset><legend>颜色</legend><div class="hf">${byHue.map(([h])=>{const n=cnt('col',x=>x.cols[0]===h[0]),on=S.f.col.includes(h[0]);return`<label class="${n||on?'':'zero'}"><input type="checkbox" data-facet="col:${h[0]}" ${on?'checked':''} ${n||on?'':'disabled'}><i style="background:${h[2]}"></i><span>${h[1]}</span></label>`}).join('')}</div></fieldset>
 <fieldset><legend>客户的行业</legend>${WHO.slice(1).map(w=>facetRow('g',w[0],w[1],cnt('g',x=>inWho(x,w)),S.grp.includes(w[0]))).join('')}</fieldset>
 <fieldset><legend>风格</legend>${DATA.styletax.map(y=>facetRow('sty',y.id,y.zh||y.name,cnt('sty',x=>x.styles.includes(y.id)),S.f.sty.includes(y.id))).join('')}</fieldset>
 <fieldset><legend>网站类型</legend>${DATA.types.map(y=>facetRow('type',y.id,y.zh||y.name,cnt('type',x=>x.types.includes(y.id)),S.f.type.includes(y.id))).join('')}</fieldset>`}
const chosenF=()=>[...S.grp.map(id=>['g',id,WHO.find(w=>w[0]===id)[1]]),...S.f.sty.map(id=>['sty',id,YL[id]]),...S.f.type.map(id=>['type',id,TL[id]]),...S.f.ind.map(id=>['ind',id,IL[id]]),...S.f.col.map(id=>['col',id,HUES.find(h=>h[0]===id)[1]])];
function findView(){return shell('find',`${listHead('找网站','筛选',`<label class="srt"><span>排序</span><select class="sel" data-sort>${SORTS.map(([v,n])=>`<option value="${v}" ${S.sort===v?'selected':''}>${n}</option>`).join('')}</select></label>`)}<div id="results">${resultsHTML()}</div>`,listCtx('筛选'))}
function resultsHTML(){
 if(where()!=='template')return listResults();
 const a=list(),q=S.q.trim().toLowerCase(),on=chosenF();
 const more=q?['effect','transition','asset','graphic'].map(k=>[k,items(k).filter(x=>matchQ(x,q)).length]).filter(r=>r[1]):[];
 const near=!a.length&&q?suggestions(q):[];
 return`${on.length||q?`<p class="chips on">${on.map(([k,id,n])=>`<button data-unf="${k}:${id}" aria-label="取消筛选 ${esc(n)}">${esc2(n)}<i></i></button>`).join('')}${q?`<button data-unq aria-label="取消搜索">「${esc2(S.q.trim())}」<i></i></button>`:''}<button class="t" data-fclear>全部清除</button></p>`:''}${a.length?`<div class="cards">${a.map(t=>card(t)).join('')}</div>`:`<div class="pn none"><h2>没有找到合适的模板</h2><p>换个词试试，或者拿掉一两个筛选。</p><p class="chips">${near.map(s=>`<button data-suggest="${s.k}:${s.id}">看看「${s.name}」</button>`).join('')}<button data-fclear>清除所有筛选</button></p></div>`}${more.length?`<p class="alsoin">别的地方也有「${esc2(S.q.trim())}」：${more.map(([k,n])=>`<a class="t" href="#/?s=${k}&q=${encodeURIComponent(S.q.trim())}">${KIND[k]} ${n} 个</a>`).join('')}</p>`:''}`}

/* ---------- list pages: categories on the left, cards in the middle, a closer look on the right ---------- */
const EGZ={'Layout & Sections':'版面','Content':'内容','Interaction':'互动','Commerce & Media':'网店和影片'},AGZ={'Elements':'图形','Texture & Background':'背景和纹理','Photo & Scene':'照片和场景','Brand':'品牌'};
const where=()=>S.parts?'part':S.sec==='effect'||S.sec==='transition'?S.sec:S.sec==='asset'||S.sec==='graphic'?S.sec:'template';
const row=(attr,id,n,c,on)=>`<button class="nr" ${attr}="${id}" ${on?'aria-current="true"':''}><span>${esc2(n)}</span><small>${c}</small></button>`;
const hasPart=(t,k)=>!!t.pi&&(k==='hero'||!!t.sec[k]);
const partList=()=>DATA.templates.filter(t=>hasPart(t,S.part)&&(!S.pwho||inWho(t,WHO.find(w=>w[0]===S.pwho))));
const partTo=(t,k)=>`#/template/${t.slug}${t.sp[k]?'/'+t.sp[k]:''}`,partImg=(t,k,lazy)=>`<img src="${k==='hero'?thumb(t):thumb(t,'--'+k)}" alt="" ${lazy?'loading="lazy"':''} decoding="async" width="1200" height="${k==='hero'?750:Math.round(t.sec[k]/1.2)}">`;
/* the left panel, whatever page you are on */
function ctxInner(){const w=where(),q=S.q.trim();
 if(w==='template')return facetsHTML();
 if(w==='part')return`<h2 class="ch">要找哪一种区块</h2>${PARTS.map(([k,n])=>row('data-part',k,n,DATA.templates.filter(t=>hasPart(t,k)).length,S.part===k)).join('')}<h2 class="ch">只看哪种客户</h2>${row('data-pwho','','所有客户',DATA.templates.filter(t=>hasPart(t,S.part)).length,!S.pwho)}${WHO.slice(1).map(v=>[v,DATA.templates.filter(t=>hasPart(t,S.part)&&inWho(t,v)).length]).filter(r=>r[1]).map(([v,c])=>row('data-pwho',v[0],v[1],c,S.pwho===v[0])).join('')}`;
 if(w==='effect'||w==='transition')return DATA.egroups.map(g=>[g,DATA.ecats.filter(c=>c.group===g&&DATA.effects.some(f=>f.cat===c.id))]).filter(r=>r[1].length).map(([g,cs])=>`<h2 class="ch">${EGZ[g]||g}</h2>${cs.map(c=>row('data-ecat',c.id,c.zh,DATA.effects.filter(f=>f.cat===c.id).length,w==='effect'&&!q&&S.ecat===c.id)).join('')}`).join('')+`<h2 class="ch">换页动画</h2>${row('data-tgrp','','全部',DATA.transitions.length,w==='transition'&&!q&&!S.tgrp)}${DATA.ptgroups.map(g=>row('data-tgrp',g,TGZ[g]||g,DATA.transitions.filter(t=>t.group===g).length,w==='transition'&&!q&&S.tgrp===g)).join('')}`;
 return`<h2 class="ch">先选颜色</h2><div class="acol"><input type="color" data-acolor value="${S.acol}" aria-label="素材的颜色"><input type="text" data-acolor value="${S.acol}" maxlength="7" spellcheck="false" aria-label="色号"></div>${row('data-acat','all','全部素材',DATA.assets.length,w==='asset'&&!q&&S.ac==='all')}${DATA.agroups.map(g=>[g,DATA.acats.filter(c=>c.group===g&&DATA.assets.some(a=>a.cat===c.id))]).filter(r=>r[1].length).map(([g,cs])=>`<h2 class="ch">${AGZ[g]||g}</h2>${cs.map(c=>row('data-acat',c.id,c.zh||c.name,DATA.assets.filter(a=>a.cat===c.id).length,w==='asset'&&!q&&S.ac===c.id)).join('')}`).join('')}${DATA.graphics.length?`<h2 class="ch">平面设计</h2>${row('data-acat','__gr','全部',DATA.graphics.length,w==='graphic')}`:''}`}
const listCtx=(label)=>`<aside class="ctx filt" id="filters" aria-label="${label}"><div class="cp"><div class="fdh"><h2>${label}</h2><button class="t" data-drawer>看结果</button></div><div id="facets">${ctxInner()}</div></div></aside>`;
const listHead=(h,label,extra='')=>`<div class="fh"><h1>${h}</h1><p id="fcount" role="status">${countText()}</p><button class="b fbtn" data-drawer aria-expanded="false" aria-controls="filters">${label}</button>${extra}</div>`;
function countText(){const w=where(),q=S.q.trim();
 if(w==='part'){const n=partList().length;return`${PARTS.find(p=>p[0]===S.part)[1]}，${n} 种做法`}
 const n=list().length;
 if(w==='template')return chosenF().length||q?(n?`有 ${n} 套符合`:'没有符合的'):`一共 ${n} 套，每一套都有电脑和手机版`;
 if(q)return n?`找到 ${n} 个「${q}」`:`没有找到「${q}」`;
 return`${w==='effect'?ecat(S.ecat).zh:w==='transition'?(S.tgrp?'换页动画：'+(TGZ[S.tgrp]||S.tgrp):'换页动画'):w==='graphic'?'平面设计':S.ac==='all'?'全部':(AC[S.ac].zh||AC[S.ac].name)}，${n} 个`}
/* cards that open in the panel beside them */
const peekKey=()=>{const w=where();return w==='part'?'part':w==='asset'?'asset':'fx'};
const peekList=()=>S.parts?partList():list();
const peekCur=()=>{const l=peekList();return l.find(x=>x.slug===S.pk[peekKey()])||l[0]};
const pcard=(x,pic,sub)=>`<button class="pc" data-peek="${x.slug}" aria-pressed="${peekCur()===x}"><span class="pp">${pic}</span><strong>${esc2(zhName(x))}</strong>${sub?`<small>${sub}</small>`:''}</button>`;
const mask=x=>x.format==='svg'?`<i class="mk" style="-webkit-mask-image:url('${aurl(x)}');mask-image:url('${aurl(x)}')"></i>`:`<img src="${aurl(x)}" alt="" loading="lazy" decoding="async">`;
const fxPic=f=>f.pv?`<img src="previews/website/effects/${f.eg}/${f.cat}/${f.slug}.jpg?v=${f.pv}" alt="" loading="lazy" decoding="async" width="640" height="400">`:'';
const TECH={css:'只用 CSS，不用写 JS',js:'主要靠 JS','css+js':'CSS 加一点 JS'};
/* a transition card is its own CSS stopped halfway between two pages; pointing at it plays the movement once */
const trPic=t=>`<span class="tr" data-frame="transition:${t.slug}" data-w="900" data-still></span>`;
const stillDoc=t=>`<!doctype html><html><head><meta charset="utf-8"><style>:root{--pt-dur:${t.dur||600}ms}html,body{margin:0;height:100%;overflow:hidden;background:#d9dcd8;isolation:isolate}.o,.n{position:absolute;inset:0;padding:64px;font:700 128px/1 Lora,Georgia,serif;letter-spacing:-.02em}.o{background:#faf8f4;color:#18191b}.n{background:#18191b;color:#fff}.o i,.n i{position:absolute;left:64px;right:64px;bottom:64px;height:42%;background:#d8d3c6}.n i{background:#e8590c}${t.css.replace(/@view-transition\s*\{[^}]*\}/g,'').replace(/::view-transition-old\(root\)/g,'.o').replace(/::view-transition-new\(root\)/g,'.n').replace(/::view-transition-group\(root\)/g,'.g').replace(/::view-transition(?=\s*\{)/g,'body')}</style></head><body><div class="o">About<i></i></div><div class="n">Contact<i></i></div></body></html>`;
function halfway(f){const d=f.contentDocument;if(!d||!d.getAnimations)return;const a=d.getAnimations(),end=Math.max(0,...a.map(x=>x.effect.getComputedTiming().endTime));a.forEach(x=>{x.pause();x.currentTime=end*.4})}
function playStill(p){const f=$('iframe',p);if(calm.matches||!f||!f.contentDocument)return;const a=f.contentDocument.getAnimations();clearTimeout(p.tm);a.forEach(x=>{x.currentTime=0;x.play()});p.tm=setTimeout(()=>f.isConnected&&halfway(f),Math.max(0,...a.map(x=>x.effect.getComputedTiming().endTime))+700)}
function listResults(){const w=where(),a=peekList(),q=S.q.trim();
 if(w==='graphic')return a.length?`<div class="cards">${a.map(x=>`<article class="tc"><a class="pic poster" href="#/graphic/${x.slug}" data-frame="graphic:${x.slug}" aria-label="打开 ${esc(zhName(x))}"></a><div class="tb"><h3><a href="#/graphic/${x.slug}">${esc2(zhName(x))}</a></h3><p>${x.size.w} × ${x.size.h}</p>${pick('graphic',x.slug)}</div></article>`).join('')}</div>`:none();
 if(!a.length)return none();
 const other=q&&w!=='asset'?(w==='effect'?['transition',DATA.transitions.filter(x=>matchQ(x,q.toLowerCase())).length,'换页动画']:['effect',DATA.effects.filter(x=>matchQ(x,q.toLowerCase())).length,'动态效果']):null;
 return`<div class="pcs ${w==='asset'?'as':''}" style="--ac:${S.acol}">${a.map(x=>w==='part'?pcard(x,partImg(x,S.part,1),forWho(x)):w==='effect'?pcard(x,fxPic(x),q?ecat(x.cat).zh:''):w==='transition'?pcard(x,trPic(x),TGZ[x.group]||x.group):pcard(x,mask(x),''  )).join('')}</div>${other&&other[1]?`<p class="alsoin"><a class="t" href="#/?s=${other[0]}&q=${encodeURIComponent(q)}">${other[2]}也有 ${other[1]} 个「${esc2(q)}」</a></p>`:''}`}
const none=()=>`<div class="pn none"><h2>没有找到「${esc2(S.q.trim())}」</h2><p>换个词试试，或者从${innerWidth>1080?'左边':'「分类」'}挑一个分类。</p><p class="chips"><button data-unq>清除搜索</button></p></div>`;
function peekHTML(){const w=where(),x=w==='graphic'?null:peekCur();if(!x)return'';const k=w==='part'?'template':w,close='<button class="b pclose" data-unpeek>关掉</button>';
 if(w==='part'){const p=S.part;return`<div class="pimg"><a href="${partTo(x,p)}" aria-label="打开这一页">${partImg(x,p)}</a></div><div class="pb"><div class="pt2"><h2>${esc2(zhName(x))}</h2>${close}</div><p>${esc2(x.line||x.tag)}</p><div class="tf">${strip(x)}<span>适合${forWho(x)}</span></div>
  <div class="btns"><a class="b k" href="${partTo(x,p)}">打开这一页</a><button class="b" data-pkcopy="template:${x.slug}:part">复制整页的 HTML</button>${pick('template',x.slug)}</div>
  <h3>同一套网站的其他区块</h3><div class="sib">${PARTS.filter(([a])=>a!==p&&hasPart(x,a)).map(([a,n])=>`<a href="#/parts/${a}">${`<span>${partImg(x,a,1)}</span>`}${n}</a>`).join('')}</div></div>`}
 if(w==='asset'){const svg=x.format==='svg',c=AC[x.cat];return`<div class="pstage as ${S.abg}" id="pstage"><div class="aprev" id="apreview" style="color:${S.acol}">${svg?(x.svg||''):`<img src="${aurl(x)}" alt="">`}</div></div><div class="pb"><div class="pt2"><h2>${esc2(zhName(x))}</h2>${close}</div><p>${c?(c.zh||c.name):x.cat}，${x.format.toUpperCase()}${x.w?`，${x.w} × ${x.h}`:''}</p>
  <div class="seg" role="group" aria-label="预览底色">${[['chk','格子底'],['lt','浅底'],['dk','深底']].map(([a,n])=>`<button data-pbg="${a}" aria-pressed="${S.abg===a}">${n}</button>`).join('')}</div>
  <div class="btns">${svg?`<button class="b k" data-pkcopy="asset:${x.slug}:asvg">复制 SVG</button>`:''}<button class="b ${svg?'':'k'}" data-pkdl="${x.slug}">下载 ${x.format.toUpperCase()}</button><button class="b" data-pkcopy="asset:${x.slug}:ause">复制用法给 AI</button>${pick('asset',x.slug)}</div></div>`}
 const T=k==='transition';return`<div class="pstage" id="pstage" data-frame="${k}:${x.slug}" data-w="760" data-play></div><div class="pb"><div class="pt2"><h2>${esc2(zhName(x))}</h2>${close}</div><p>${T?`换页动画，${TGZ[x.group]||x.group}。Firefox 会直接换页，不会出错。`:`${ecat(x.cat).zh}，${TECH[x.tech]||x.tech}。上面就是真的效果，可以移动鼠标和点击。`}</p>
  <div class="btns"><button class="b k" data-aicopy="${k}:${x.slug}">复制给 AI</button><button class="b" data-pkcopy="${k}:${x.slug}:${T?'ptcss':'snip'}">复制代码</button><a class="b" href="#/${k}/${x.slug}">${T?'换颜色和时间':'换颜色和字体'}</a>${pick(k,x.slug)}</div>
  <details class="fold" data-pkcode="${k}:${x.slug}:${T?'ptcss':'snip'}"><summary>看代码</summary><pre class="code"></pre></details></div>`}
/* svg code is only read when an asset is opened */
async function fillPeek(){if(where()!=='asset')return;const x=peekCur();if(!x||x.format!=='svg'||x.svg!==undefined)return;try{await loadA(x)}catch(e){return}if(peekCur()===x&&$('#apreview'))$('#apreview').innerHTML=x.svg}
function drawPeek(){const p=$('#peek');if(!p)return;p.innerHTML=peekHTML();p.scrollTop=0;p.hidden=!p.innerHTML;const c=peekCur();$$('[data-peek]').forEach(b=>b.setAttribute('aria-pressed',!!c&&b.dataset.peek===c.slug));fillPeek()}
function closePeek(){const c=peekCur();document.body.classList.remove('peeking');const b=c&&$(`[data-peek="${c.slug}"]`);if(b)b.focus({preventScroll:true})}
const listPage=(nav,h,label,drawer)=>shell(nav,`${listHead(h,drawer)}<div class="lp"><div id="results">${listResults()}</div><aside class="peek" id="peek" aria-label="放大看"></aside></div>`,listCtx(label));
const partsView=()=>listPage('parts','区块','区块和客户','换区块');
const fxView=()=>listPage('fx','动态效果','效果的分类','分类');
const assetView=()=>listPage('asset','素材','素材的分类','分类');

/* ---------- 打开一个模板、效果、动画或素材 ---------- */
const cur=()=>S.route&&items(S.route.kind).find(x=>x.slug===S.route.slug);
const backLink=c=>`<a class="${c}" href="${esc(S.back||'#/')}">回到列表</a>`;
const DEVS=[['desktop','电脑'],['tablet','平板'],['mobile','手机']];
const colorPick=(t,ks)=>`<div class="cols">${ks.map(k=>`<label>${LAB[k]}<input type="color" data-k="${k}" value="${t[k]}"></label>`).join('')}</div>`;
const colorRows=(t,ks)=>`<details class="fold" ${S.open.color?'open':''} data-fold="color"><summary>更多颜色和色号</summary>${ks.map(k=>`<div class="crow"><input type="color" data-k="${k}" value="${t[k]}" aria-label="${LAB[k]}"><span>${LAB[k]}</span><input type="text" data-t="${k}" value="${t[k]}" maxlength="7" spellcheck="false" aria-label="${LAB[k]}色号"></div>`).join('')}</details>`;
function palPicker(){const all=DATA.palettes,l=S.pcat==='one'?DATA.pcats.map(c=>all.find(p=>p.cat===c.id)).filter(Boolean):all.filter(p=>p.cat===S.pcat);
 return`<label>现成配色<select class="sel" data-pcat><option value="one" ${S.pcat==='one'?'selected':''}>每一类先看一个</option>${DATA.pcats.map(c=>`<option value="${c.id}" ${S.pcat===c.id?'selected':''}>${c.zh}（${all.filter(p=>p.cat===c.id).length}）</option>`).join('')}</select></label><div class="pal" role="group" aria-label="现成配色">${l.map(p=>`<button data-pal="${all.indexOf(p)}" title="${esc(p.name)}" aria-label="配色 ${esc(p.name)}">${[0,1,3,4].map(i=>`<i style="background:${p.c[i]}"></i>`).join('')}</button>`).join('')}</div>`}
const fopts=(c,def)=>{const l=[...new Set([def,...FONTS])];if(!l.includes(c))l.unshift(c);return l.map(f=>`<option ${f===c?'selected':''}>${f}</option>`).join('')};
const fontPick=(t,d)=>`<div class="cols"><label>标题字体<select class="sel" data-font="head">${fopts(t.head,d.head)}</select></label><label>内文字体<select class="sel" data-font="body">${fopts(t.body,d.body)}</select></label></div>`;
const range=(k,n,t,min,max,step=1)=>`<label class="rng"><span>${n}<output id="v-${k}">${t[k]}${UNIT[k]||'%'}</output></span><input type="range" data-r="${k}" min="${min}" max="${max}" step="${step}" value="${t[k]}"></label>`;
function dimRow(key,n,t){const u=t[key+'U'],r=key==='w'?(u==='px'?[900,1800,10]:[50,100,1]):(u==='px'?[24,240,2]:[50,160,1]);
 return`<div class="rng"><span>${n}<output id="v-${key}">${t[key]}${u}</output></span><div class="dim"><input type="range" aria-label="${n}" data-dim="${key}" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${t[key]}"><span class="seg small" role="group" aria-label="${n}的单位"><button data-unit="${key}:px" aria-pressed="${u==='px'}">px</button><button data-unit="${key}:%" aria-pressed="${u==='%'}">%</button></span></div></div>`}
const ptOpts=c=>`<option value="none">不用换页动画</option>`+DATA.ptgroups.map(g=>`<optgroup label="${TGZ[g]||g}">${DATA.transitions.filter(t=>t.group===g).map(t=>`<option value="${t.slug}" ${c===t.slug?'selected':''}>${zhName(t)}</option>`).join('')}</optgroup>`).join('');
const warnHTML=()=>'<p class="warn" id="warn" hidden>正文和底色太接近，网站上的字会看不清楚。</p>';
const resetBtns=cmp=>`<div class="rowb">${cmp?'<button class="t" data-orig aria-pressed="false">看原本的样子</button>':''}<button class="t" data-reset>换回原本的样式</button></div>`;
const expRow=(h,p,btn,attr,main)=>`<div class="exp"><h3>${h}</h3><p>${p}</p><button class="b ${main?'k':''}" ${attr}>${btn}</button></div>`;
const codeBox=(id,n)=>`<details class="fold" data-fold="code-${id}" ${S.open['code-'+id]?'open':''}><summary>${n}</summary><button class="b" data-copyfn="${id}">复制</button><pre class="code" data-code="${id}"></pre></details>`;

function styleTab(kind,x){const t=st(kind,x);
 if(kind==='template'){if(x.format==='documents')return'<div class="f"><p class="dim2">这一套是从外面收进来的整页文件，颜色和字体写在它自己的 CSS 里，不能在这里换。</p></div>';
  return`<div class="f">${colorPick(t,['primary','accent','surface'])}${warnHTML()}${palPicker()}${fontPick(t,x.fonts)}${colorRows(t,KEYS)}<details class="fold" data-fold="size" ${S.open.size?'open':''}><summary>宽度、间距和字号</summary>${dimRow('w','内容宽度',t)}${dimRow('pad','区块上下的空间',t)}${range('scale','文字大小',t,70,140)}${range('radius','圆角',t,0,32)}</details><details class="fold" data-fold="pt" ${S.open.pt?'open':''}><summary>换页动画</summary><label>动画<select class="sel" data-pt>${ptOpts(t.pt)}</select></label>${range('ptdur','动画时间',t,200,1500,50)}<button class="b" data-ptplay>播放一次</button></details>${resetBtns(true)}</div>`}
 if(kind==='graphic')return`<div class="f">${colorPick(t,['primary','accent','surface'])}${palPicker()}${fontPick(t,x.fonts)}${colorRows(t,KEYS)}${resetBtns()}</div>`;
 const f=`${colorPick(t,['primary','accent','surface'])}${palPicker()}${fontPick(t,DFX)}${colorRows(t,['primary','accent','surface','text'])}`;
 if(kind==='effect')return`<div class="f">${f}${range('scale','文字大小',t,70,140)}${range('radius','圆角',t,0,40)}${range('speed','动画速度',t,25,250)}${resetBtns()}<p class="dim2">这里的颜色和字体会套到每一个效果上，换一次就可以继续逛。</p></div>`;
 return`<div class="f"><button class="b k" data-ptplay>播放一次</button>${range('dur','动画时间',t,200,1800,50)}<label>快慢变化<select class="sel" data-ease>${PT_EASE.map(([v,n])=>`<option value="${v}" ${t.ease===v?'selected':''}>${n}</option>`).join('')}</select></label>${f}<div class="crow"><input type="color" data-k="color" value="${t.color}" aria-label="闪过的颜色"><span>闪过的颜色</span><input type="text" data-t="color" value="${t.color}" maxlength="7" spellcheck="false" aria-label="闪过的颜色色号"></div>${resetBtns()}</div>`}
function infoTab(x){const r=x.review||{};
 return`<div class="f"><dl class="info"><div><dt>特色</dt><dd>${esc2(x.line||x.tag)}。</dd></div><div><dt>还要自己接上的</dt><dd>表单、预约、付款和会员都只是画面示范，要另外接服务才会真的运作。</dd></div><div><dt>要换掉的内容</dt><dd>店名、文字和照片都是示范。${r.placeholders?`里面还有 ${r.placeholders} 个写着「缺图」的位置，等你放照片。`:''}</dd></div><div><dt>授权</dt><dd>${x.license==='库内自有'?'版面和程式是自己做的，可以用在客户的网站。':esc2(x.license||'')}${r.remote_images?'网站照片来自外部图库，各有自己的授权，页面里有写来源。':''}</dd></div><div><dt>有哪些页面</dt></div></dl><div class="pages">${x.pagelist.map(p=>`<button data-page="${p.slug}">${esc2(p.label)}</button>`).join('')}</div></div>`}
function outTab(x){const n=x.pagelist.length,doc=x.format==='documents',ai=expRow('交给 AI 做','复制一段说明，贴给 Claude Code 或 Codex，它会照你调好的样子来做。','复制说明','data-aicopy="template:'+x.slug+'"',1);
 if(doc)return`<div class="f">${ai}${expRow('只要网页文件',`一共 ${n} 页，照原本的样子打包。`,'下载 HTML','data-dl="zip-raw"')}${expRow('只要现在这一页','复制这一页的 HTML。','复制这一页','data-copyfn="rawpage"')}</div>`;
 return`<div class="f">${ai}${expRow('放上 Hostinger','PHP 网站，每一页共用同一份页头和页脚。','下载 PHP','data-dl="zip-php"')}${expRow('只要网页文件',`一共 ${n} 页，每页一个 HTML，解压后就能打开。`,'下载 HTML','data-dl="zip-html"')}${expRow('用 Elementor 重做','里面有颜色、字体和每一页的参考，不能直接导入 Elementor。','下载参考包','data-dl="zip-el"')}
 <details class="fold" data-fold="one" ${S.open.one?'open':''}><summary>只要现在这一页</summary><div class="btns"><button class="b" data-copyfn="page">复制 HTML</button><button class="b" data-dl="page-html">下载 HTML</button><button class="b" data-copyfn="php">复制 PHP</button><button class="b" data-dl="page-php">下载 PHP</button><button class="b" data-copyfn="widget">复制到 Elementor 的 HTML 小工具</button></div></details>
 ${codeBox('css','颜色和字体的 CSS')}${codeBox('tok','颜色和字体的 JSON')}${codeBox('prompt','Elementor 重做说明')}<details class="fold" data-fold="json" ${S.open.json?'open':''}><summary>整个网站的 JSON</summary><button class="b" data-dl="json-site">下载 JSON</button></details>
 <p class="dim2">下载的文件会带上你现在选的颜色和字体。店名、文字和照片还是示范内容，要自己换。照片和字体需要连网才会显示。</p></div>`}
function factsTab(x){const t=st('template',x),r=x.review||{},row=(a,b)=>b?`<div><dt>${a}</dt><dd>${b}</dd></div>`:'';
 return`<div class="f facts"><p class="lead">${esc2(x.line||x.tag)}。</p><div class="pal5">${KEYS.map(k=>`<button data-copytext="${t[k]}" aria-label="复制${LAB[k]} ${t[k]}"><i style="background:${t[k]}"></i><span>${LAB[k]}</span><small>${t[k].toUpperCase()}</small></button>`).join('')}</div>
 <dl class="rows">${row('适合',forWho(x))}${row('风格',x.styles.map(s=>YL[s]).filter(Boolean).join('、'))}${row('类型',x.types.map(s=>TL[s]).filter(Boolean).join('、'))}${row('页面',x.pagelist.length+' 页')}${row('标题字体',esc2(t.head))}${row('内文字体',esc2(t.body))}</dl>
 <div class="go2"><button class="b k" data-tab="out">下载这个网站</button><button class="b" data-tab="style">换颜色和字体</button></div>
 <details class="fold" data-fold="todo" ${S.open.todo?'open':''}><summary>做成真的网站还要做什么</summary><p class="dim2">店名、文字和照片都是示范，要换成客户的。${r.placeholders?`里面有 ${r.placeholders} 个写着「缺图」的位置等你放照片。`:''}表单、预约、付款和会员只是画面，要另外接服务才会运作。</p></details>
 <details class="fold" data-fold="lic" ${S.open.lic?'open':''}><summary>可以用在客户的网站吗</summary><p class="dim2">${x.license==='库内自有'?'可以，版面和程式是自己做的。':esc2(x.license||'')}${r.remote_images?'照片来自外部图库，各有自己的授权，页面里有写来源。':''}</p></details></div>`}
const pageGroups=x=>{const g={};x.pagelist.forEach(p=>(g[p.group]=g[p.group]||[]).push(p));const o=k=>g[k].some(p=>p.slug==='home')?0:PGROUPS[k]?(k==='Utility'?9:2+Object.keys(PGROUPS).indexOf(k)):1;return Object.keys(g).sort((a,b)=>o(a)-o(b)).map(k=>[PGROUPS[k]||k,g[k]])};
function sideHTML(){const{kind}=S.route,x=cur(),T=kind==='template';
 const tabs=T?[['info','资料'],['style','换样式'],['out','下载']]:kind==='graphic'?[['style','换样式'],['info','设计配方'],['out','导出']]:kind==='asset'?[]:[['style','换样式'],['out','拿代码']];
 const tab=tabs.some(t=>t[0]===S.tab)?S.tab:tabs.length?tabs[0][0]:'';
 let body='';
 if(kind==='asset')body=assetPanel(x);
 else if(tab==='style')body=styleTab(kind,x);
 else if(T)body=tab==='info'?factsTab(x):outTab(x);
 else if(kind==='graphic')body=tab==='info'?`<div class="f"><button class="b" data-copyfn="grecipe">复制配方</button><pre class="code tall">${esc2(x.design||'这张还没有写配方。')}</pre></div>`:`<div class="f">${expRow('交给 AI 做','让 Claude Code 照这张的配方，做一张新的。','复制说明','data-copyfn="gprompt"',1)}${expRow('在 Canva 做','贴到接好 Canva 的 Claude，里面有尺寸、颜色和配方。','复制说明','data-copyfn="gcanva"')}${expRow('只要 HTML',`${x.size.w} × ${x.size.h}，打开后截图就是成品。`,'下载 HTML','data-dl="g-html"')}</div>`;
 else if(kind==='effect')body=`<div class="f">${expRow('交给 AI 做','复制说明和整段代码，贴给 Claude Code 或 Codex。','复制给 AI',`data-aicopy="effect:${x.slug}"`,1)}${expRow('自己贴进网页','整段贴到要出现的位置。用 Elementor 就贴进 HTML 小工具。','复制代码','data-copyfn="snip"')}${codeBox('snip','看整段代码')}${codeBox('vars','只看颜色和字体的变量')}</div>`;
 else body=`<div class="f">${expRow('交给 AI 做','复制说明和整段代码，贴给 Claude Code 或 Codex。','复制给 AI',`data-aicopy="transition:${x.slug}"`,1)}${expRow('自己贴进网站','贴到全站共用的 CSS，每次换页就会播放。Firefox 会直接换页，不会出错。','复制 CSS','data-copyfn="ptcss"')}${codeBox('ptcss','看整段 CSS')}${codeBox('ptuse','不同网站的用法')}</div>`;
 return`<aside class="side">${tabs.length?`<div class="tabs3" role="tablist" aria-label="设定">${tabs.map(([k,n])=>`<button role="tab" data-tab="${k}" aria-selected="${tab===k}">${n}</button>`).join('')}</div>`:''}<div class="sb">${body}${T&&tab==='style'&&(x.live||[]).length&&x.format!=='documents'?`<label class="chk"><input type="checkbox" data-live ${S.live?'checked':''}>预览时加上滚动动画（下载的文件不会有）</label>`:''}</div></aside>`}
function assetPanel(x){const svg=x.format==='svg',c=AC[x.cat];
 return`<div class="f">${svg?`<div class="crow"><input type="color" data-acolor value="${S.acol}" aria-label="颜色"><span>颜色</span><input type="text" data-acolor value="${S.acol}" maxlength="7" spellcheck="false" aria-label="色号"></div>`:''}<div class="seg" role="group" aria-label="预览底色">${[['chk','格子底'],['lt','浅底'],['dk','深底']].map(([k,n])=>`<button data-abg="${k}" aria-pressed="${S.abg===k}">${n}</button>`).join('')}</div>${svg?'<button class="b k" data-copyfn="asvg">复制 SVG</button>':''}<button class="b ${svg?'':'k'}" data-dl="a-file">下载 ${x.format.toUpperCase()}</button><button class="b" data-copyfn="ause">复制用法给 AI</button><p class="dim2">${c?(c.zh||c.name):x.cat}${x.w?`，${x.w} × ${x.h}`:''}</p></div>`}
function viewerView(){const x=cur(),{kind}=S.route,T=kind==='template',nav={template:'find',effect:'fx',transition:'fx',asset:'asset',graphic:'asset'}[kind];
 if(!x)return shell('',`<div class="empty"><h1>这一个已经不在库里</h1><p>可能是和别的太像，已经移除了。你可以挑一个相近的来用。</p><a class="b k" href="${kind==='effect'?'#/?s=effect':kind==='asset'?'#/?s=asset':'#/?s=template'}">看现在有哪些</a></div>`);
 const arr=items(kind),i=arr.indexOf(x),pv=arr[(i-1+arr.length)%arr.length],nx=arr[(i+1)%arr.length],G=T?pageGroups(x):[],pl=p=>p.slug===S.page;
 const near=T?DATA.templates.filter(y=>y!==x).map(y=>[y,(whoOf(y)===whoOf(x)?4:0)+(y.styles[0]===x.styles[0]?2:0)+(y.types[0]===x.types[0]?1:0)]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(r=>r[0]):[];
 return shell(nav,`<div class="vh1"><div><p class="crumb"><a href="${esc(S.back||'#/')}">回到列表</a><a href="#/${kind}/${pv.slug}">上一套</a><a href="#/${kind}/${nx.slug}">下一套</a></p><h1>${esc2(zhName(x))}<small lang="en">${esc2(x.name)}</small></h1></div>${pick(kind,x.slug)}</div>
 <div class="vg ${T?'':'nop'}">${T?`<nav class="plist" aria-label="网站里的页面">${G.map(([n,l])=>`<h2>${n}</h2>${l.map(p=>`<button data-page="${p.slug}" ${pl(p)?'aria-current="true"':''}>${esc2(p.label)}</button>`).join('')}`).join('')}</nav>`:''}
 <section class="sv" id="sv" aria-label="预览">${kind==='asset'||kind==='graphic'?'':`<div class="svb"><strong id="pgname">${T?esc2(x.pagelist.find(pl).label):'示范'}</strong>${T?`<select class="sel" data-pagesel aria-label="切换页面">${G.map(([n,l])=>`<optgroup label="${n}">${l.map(p=>`<option value="${p.slug}" ${pl(p)?'selected':''}>${esc2(p.label)}</option>`).join('')}</optgroup>`).join('')}</select>`:''}<div class="seg devs" role="group" aria-label="预览宽度">${DEVS.map(([k,n])=>`<button data-dev="${k}" aria-pressed="${S.dev===k}">${n}</button>`).join('')}</div><button class="b" data-big aria-pressed="false">全屏预览</button></div>`}
 <div class="stage ${kind==='asset'?'asset '+S.abg:kind==='graphic'?'poster':S.dev}" id="stage">${T?`<div class="wait">${shot(x,1)}</div>`:''}</div></section>${sideHTML()}</div>
 ${near.length?`<section class="near"><h2>相近的模板</h2><div class="cards four">${near.map(t=>card(t)).join('')}</div></section>`:''}`)}
function big(on){const v=$('#sv');if(!v)return;v.classList.toggle('big',on);document.body.classList.toggle('lock',on);const b=$('[data-big]');b.textContent=on?'关掉全屏':'全屏预览';b.setAttribute('aria-pressed',on);fit();b.focus({preventScroll:true})}
async function fillStage(){const x=cur(),s=$('#stage'),r=S.route;if(!x||!s)return;const{kind}=r;
 try{await loadItem(kind,x)}catch(e){if(S.route===r&&$('#stage'))$('#stage').innerHTML='<div class="fail"><p>现在载入不了。检查网络，再试一次。</p><button class="b k" data-retry>再试一次</button></div>';return}
 if(S.route!==r||!$('#stage'))return;
 if(kind==='asset'){$('#stage').innerHTML=x.format==='svg'?`<div class="aprev" id="apreview" style="color:${S.acol}">${x.svg||''}</div>`:`<div class="aprev"><img src="${aurl(x)}" alt="${esc(zhName(x))}"></div>`;return}
 const f=makeFrame(kind,x);f.id='pv';f.title=zhName(x)+' 预览';if(kind==='graphic'){f.dataset.fonts=gcols(x).head+'|'+gcols(x).body}$('#stage').append(f);fit();f.addEventListener('load',()=>{const w=$('.wait');if(w)w.remove()},{once:true});fillCode()}
const refreshSide=()=>{const o=$('.side');if(!o)return;const y=o.scrollTop;o.outerHTML=sideHTML();$('.side').scrollTop=y;warnCheck();fillCode()};
function warnCheck(){const w=$('#warn');if(!w||!S.route)return;const t=st(S.route.kind,cur());w.hidden=ratio(t.text,t.surface)>=4.5}
async function fillCode(){const x=cur();if(!x)return;const open=$$('details[open] pre[data-code]');if(!open.length)return;await loadItem(S.route.kind,x).catch(()=>{});open.forEach(p=>p.textContent=EXPT[p.dataset.code](x))}
function fit(){const s=$('#stage'),f=$('#pv');if(!s||!f||!S.route)return;const{kind}=S.route;
 if(kind==='graphic'){const x=cur(),k=Math.min(1,(s.clientWidth-48)/x.size.w,(s.clientHeight-48)/x.size.h);f.style.cssText=`width:${x.size.w}px;height:${x.size.h}px;transform:scale(${k});transform-origin:0 0;position:absolute;left:${(s.clientWidth-x.size.w*k)/2}px;top:${(s.clientHeight-x.size.h*k)/2}px`;return}
 const W=S.dev==='tablet'?820:kind==='template'&&S.dev==='desktop'?1440:0,k=W&&innerWidth>860?Math.min(1,s.clientWidth/W):1;f.style.cssText=k<1?`width:${W}px;max-width:none;height:${s.clientHeight/k}px;transform:scale(${k});transform-origin:0 0;position:absolute;left:0;top:0`:''}

/* ---------- 项目 ---------- */
const savedEntries=()=>FAV.map(key=>{const i=key.indexOf(':'),k=key.slice(0,i),s=key.slice(i+1);return{key,k,s,x:items(k).find(a=>a.slug===s)}});
const clientHash=(slug='',n=activeProject().name,p=savedEntries().filter(e=>e.k==='template'&&e.x).map(e=>e.s),B=brand())=>'#/client'+(slug?'/'+slug:'')+'?'+new URLSearchParams({n,p:p.join(','),...(B.on?{b:B.name,c1:B.c1,c2:B.c2}:{})});
function projectView(){const p=activeProject(),E=savedEntries(),T=E.filter(e=>e.k==='template'&&e.x),O=E.filter(e=>e.k!=='template'&&e.x),gone=E.filter(e=>!e.x),notes=p.itemNotes||{},B=brand();
 const drop=e=>`<button class="t" data-fav="${esc(e.key)}">拿掉</button>`,r=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`;
 return shell('project',`<div class="fh pjh"><h1>${esc2(p.name)}</h1><p>${T.length?`${T.length} 套候选`:'还没有候选'}${O.length?`，另外收了 ${O.length} 个效果和素材`:''}</p>${T.length||O.length?'<button class="b" data-brief>复制说明给 AI</button>':''}${T.length?`<a class="b" href="${esc(clientHash())}">看客户会看到什么</a><button class="b k" data-share>复制给客户的链接</button>`:''}</div>
 ${T.length?`<section class="cards cmp" aria-label="候选模板">${T.map(e=>`<article class="tc">${duo(e.x)}<div class="tb"><h3><a href="#/template/${e.s}">${esc2(zhName(e.x))}</a></h3><p>${esc2(e.x.line||e.x.tag)}</p><dl class="rows">${r('颜色',strip(e.x))}${r('适合',forWho(e.x))}${r('风格',e.x.styles.map(s=>YL[s]).filter(Boolean).join('、'))}${r('页面',e.x.pagelist.length+' 页')}${r('字体',esc2(st('template',e.x).head))}</dl><textarea data-itemnote="${esc(e.key)}" maxlength="600" aria-label="${esc(zhName(e.x))} 的备注" placeholder="喜欢哪里、要改哪里">${esc2(notes[e.key]||'')}</textarea><div class="two2"><a class="b" href="#/template/${e.s}">打开</a>${drop(e)}</div></div></article>`).join('')}${T.length<3?`<a class="addc" href="#/?s=template"><strong>${T.length===1?'再找一两套来比较':'再找一套来比较'}</strong><span>客户通常看两三套就能决定。</span></a>`:''}</section>`:`<div class="empty"><h2>还没有候选模板</h2><p>看到合适的，按「收进项目」，就会出现在这里并排比较。</p><a class="b k" href="#/?s=template">去找网站</a></div>`}
 <div class="two even"><section class="pn"><div class="ph"><h2>客户的品牌</h2><button class="t" data-panel>${B.on?'改名称和颜色':'填名称和颜色'}</button></div>${B.on?`<div class="bcard" style="background:${B.c1};color:${onc(B.c1)}">${B.logo?`<img src="${B.logo}" alt="">`:`<strong>${esc2(B.name||'还没填名称')}</strong>`}<i style="background:${B.c2}"></i></div><p class="dim2">主色 ${B.c1.toUpperCase()}，点缀色 ${B.c2.toUpperCase()}。每一套候选都已经换成这个样子。</p>`:'<p class="dim2">填了之后，每一套候选都会换成客户的名称和颜色，客户比较容易想象自己的网站。</p>'}</section>
 <section class="pn"><div class="ph"><h2>这个网站要做什么</h2></div><div class="f pset"><label>项目名称<input type="text" id="pname" value="${esc(p.name)}" maxlength="80"></label><label>客户的情况和要求<textarea data-project-notes maxlength="4000" rows="4" placeholder="客户是谁、想达到什么、有哪些资料">${esc2(p.notes)}</textarea></label></div></section></div>
 ${O.length?`<section class="pn others"><div class="ph"><h2>也收了这些</h2></div><ul>${O.map(e=>`<li><span>${KIND[e.k]}</span><a href="#/${e.k}/${e.s}">${esc2(zhName(e.x))}</a>${drop(e)}</li>`).join('')}</ul></section>`:''}
 ${gone.length?`<section class="pn others"><div class="ph"><h2>这些已经不在库里</h2></div><ul>${gone.map(e=>`<li><span>${KIND[e.k]||''}</span><code>${esc2(e.s)}</code>${drop(e)}</li>`).join('')}</ul></section>`:''}`,
 `<aside class="ctx" aria-label="所有项目"><div class="cp"><h2 class="ch">所有项目</h2>${PROJECTS.projects.map(x=>row('data-projgo',x.id,x.name,x.items.length,x.id===p.id)).join('')}<form id="pnew"><label for="pnn">开一个新项目</label><input type="text" id="pnn" name="n" maxlength="80" required autocomplete="off" placeholder="客户或网站的名称"><button class="b">新建项目</button></form></div>
 <div class="cp sub"><h2 class="ch">备份</h2><p class="dim2">项目只存在这个浏览器。换电脑或清除浏览记录之前，先下载备份。</p><button class="b" data-project-export>下载备份</button><button class="b" data-project-import>从备份恢复</button><input type="file" id="project-import" accept="application/json,.json" hidden>${FAV.length?`<button class="t" data-savedclear>${S.clearing?'再按一次就清空':'清空这个项目的收藏'}</button>`:''}</div></aside>`)}

/* ---------- 给客户看的页面 ---------- */
function parseClient(h){const[path,qs='']=h.slice(2).split('?'),u=new URLSearchParams(qs),hex=c=>/^#[0-9a-f]{6}$/i.test(c||''),on=hex(u.get('c1'))&&hex(u.get('c2'));
 S.client={slug:path.split('/')[1]||'',name:(u.get('n')||'').slice(0,80),picks:[...new Set((u.get('p')||'').split(','))].map(s=>DATA.templates.find(t=>t.slug===s)).filter(Boolean).slice(0,24)};
 CB=on?{on:true,name:(u.get('b')||'').slice(0,40),c1:u.get('c1'),c2:u.get('c2'),logo:''}:{on:false,name:'',c1:'',c2:'',logo:''};CSTORE={}}
const cHash=s=>clientHash(s,S.client.name,S.client.picks.map(t=>t.slug),CB);
const chooseBtn=t=>`<button class="b ${S.chosen===t.slug?'on':'k'}" data-choose="${t.slug}" aria-pressed="${S.chosen===t.slug}">${S.chosen===t.slug?'你选了这个':'选这个'}</button>`;
function chosenBar(){const t=S.client.picks.find(x=>x.slug===S.chosen);if(!t)return'';const m=`${S.client.name?S.client.name+'：':''}我选了「${zhName(t)}」这个设计。`;return`<div class="chosen" role="status"><p>你选了「${esc2(zhName(t))}」。把它发回去，对方才会知道。</p><a class="b k" href="https://wa.me/?text=${encodeURIComponent(m)}" target="_blank" rel="noopener">用 WhatsApp 发</a><button class="b" data-copytext="${esc(m)}">复制文字</button></div>`}
function clientView(){const{name,picks,slug}=S.client,t=slug&&picks.find(x=>x.slug===slug);
 if(t)return`<div class="cview"><div class="cbar"><a class="t" href="${esc(cHash(''))}">回到全部设计</a><h1>${esc2(zhName(t))}</h1>${chooseBtn(t)}</div><div class="stage desktop plain" id="stage"><div class="wait">${shot(t,1)}</div></div><div id="chosen">${chosenBar()}</div></div>`;
 return`<main class="client" id="main"><div class="head"><h1>${esc2(name||'设计方向')}</h1><p>这些是帮你挑好的设计方向。点图片可以看整个网站，再选一个你最喜欢的。</p></div>${picks.length?'':'<p class="note">这个链接里还没有设计，请跟发给你的人确认。</p>'}<section class="grid ${picks.length%3===0?'three':''}">${picks.map(x=>`<article class="tc">${duo(x,0,0,esc(cHash(x.slug)))}<div class="tb"><h3><a href="${esc(cHash(x.slug))}">${esc2(zhName(x))}</a></h3><p>${esc2(x.line||'')}</p>${chooseBtn(x)}</div></article>`).join('')}</section></main><div id="chosen">${chosenBar()}</div>`}
async function fillClient(){const t=S.client.picks.find(x=>x.slug===S.client.slug),h=location.hash;if(!t)return;S.page='home';
 try{await loadT(t)}catch(e){if($('#stage'))$('#stage').innerHTML='<div class="fail"><p>现在载入不了。检查网络，再试一次。</p><button class="b k" data-retry>再试一次</button></div>';return}
 if(location.hash!==h)return;const f=makeFrame('template',t);f.title=zhName(t);$('#stage').append(f);f.addEventListener('load',()=>{const w=$('.wait');if(w)w.remove()},{once:true})}
function guideView(){const heads=[],html=DATA.guide.replace(/<h2>(.*?)<\/h2>/g,(m,t)=>{heads.push(t);return`<h2 id="g${heads.length}">${t}</h2>`});
 return shell('',`<div class="guide">${html}</div>`,`<aside class="ctx" aria-label="使用说明的目录"><div class="cp"><h2 class="ch">使用说明</h2>${heads.map((t,i)=>`<button class="nr" data-jump="g${i+1}"><span>${t}</span></button>`).join('')}</div></aside>`)}

/* ---------- 预览画面 ---------- */
function makeFrame(kind,x,home){const f=document.createElement('iframe');f.dataset.live=kind+':'+x.slug;
 f.srcdoc=kind==='template'?previewDoc(x,home?'home':S.page,!!home):kind==='graphic'?gdoc(x,gcols(x)):kind==='transition'&&home?x.demoAuto:x.demo;return f}
function sendTo(f){const[k,s]=(f.dataset.live||'').split(':'),x=k&&items(k).find(a=>a.slug===s),w=f.contentWindow;if(!x||!w||k==='graphic')return;
 w.postMessage(S.orig&&f.id==='pv'?origPayload(x):payload(k,x),'*');if(k==='template'){const b=S.orig&&f.id==='pv'?{on:false}:brand();w.postMessage({type:'p-brand',name:b.on?b.name:'',logo:b.on?b.logo:''},'*')}}
function push(){const x=cur();if(!x)return;warnCheck();if(S.route.kind==='graphic'){gapply();return}const f=$('#pv');if(f)sendTo(f);fillCode()}
const io=new IntersectionObserver(es=>es.forEach(async e=>{const p=e.target;p.seen=e.isIntersecting;const f0=$('iframe',p);
 if(!e.isIntersecting){if(f0)f0.remove();return}if(f0)return;
 const[k,s]=p.dataset.frame.split(':'),x=items(k).find(a=>a.slug===s);if(!x)return;try{await loadItem(k,x)}catch(err){return}
 if(!p.seen||!p.isConnected||$('iframe',p))return;const still='still'in p.dataset,f=still?document.createElement('iframe'):makeFrame(k,x,true),W=+(p.dataset.w||(k==='graphic'?x.size.w:1440));f.title=zhName(x)+' 预览';if(still){f.srcdoc=stillDoc(x);f.addEventListener('load',()=>halfway(f))}if(still||k==='template'||k==='graphic')f.tabIndex=-1;
 const sc=k==='graphic'?Math.min(p.clientWidth/x.size.w,p.clientHeight/x.size.h):p.clientWidth/W;f.style.cssText=`width:${W}px;height:${k==='graphic'?x.size.h:p.clientHeight/sc}px;transform:scale(${sc})`;p.append(f)}),{rootMargin:'200px'});
const wire=()=>{io.disconnect();$$('[data-frame]').forEach(p=>io.observe(p))};
const calm=matchMedia('(prefers-reduced-motion:reduce)'),canHover=matchMedia('(hover:hover)');
function roll(p,on){p.on=on;if(calm.matches||!canHover.matches)return;const f=$('iframe',p);if(f){f.contentWindow&&f.contentWindow.postMessage({type:'p-scroll',on},'*');return}
 const slide=i=>{const d=Math.max(0,i.clientHeight-p.clientHeight);i.style.transition=on?`opacity .2s,transform ${Math.max(1.5,d/220)}s linear`:'opacity .2s,transform .5s ease-out';i.style.transform=on?`translateY(-${d}px)`:''};
 let i=$('.full',p);if(i){if(i.classList.contains('ok'))slide(i);return}if(!on)return;
 const x=DATA.templates.find(t=>t.slug===p.dataset.roll);if(!x||!x.pi)return;i=new Image(1200,longH(x));i.className='full';i.alt='';i.src=thumb(x,'-full');p.append(i);i.decode().then(()=>{i.classList.add('ok');if(p.on)requestAnimationFrame(()=>slide(i))}).catch(()=>i.remove())}
/* a browser that cannot read AVIF gets the small JPG */
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;const j=i.dataset.jpg;if(j){delete i.dataset.jpg;i.src=j}else if(i.closest('.m'))i.closest('.m').hidden=true},true);
['mouseover','mouseout'].forEach(n=>document.addEventListener(n,e=>{const p=e.target.closest&&e.target.closest('[data-roll]');if(p&&!p.contains(e.relatedTarget))roll(p,n==='mouseover');const c=n==='mouseover'&&e.target.closest&&e.target.closest('.pc');if(c&&!c.contains(e.relatedTarget)){const s=$('[data-still]',c);if(s)playStill(s)}}));

/* ---------- 载入 ---------- */
const getJSON=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const once=(x,go)=>x.loading||(x.loading=go().finally(()=>{x.loading=null}));
const loadT=x=>x.pages?Promise.resolve(x):once(x,()=>getJSON(`api/website/templates/${x.pg}/${x.slug}/${x.slug}.json`).then(j=>{x.nav=j.nav||'';x.foot=j.foot||'';x.pages=j.pages;return x}));
const loadE=x=>x.slim?once(x,()=>getJSON(`api/website/fx/${x.eg}/${x.cat}/${x.slug}.json`).then(j=>{Object.assign(x,j);x.slim=false;return x})):Promise.resolve(x);
const loadA=x=>x.format==='svg'&&x.svg===undefined?once(x,()=>fetch(aurl(x)).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(t=>{x.svg=t.replace(/<svg /,'<svg style="width:100%;height:100%" ');return x})):Promise.resolve(x);
const loadItem=(k,x)=>k==='template'?loadT(x):k==='effect'?loadE(x):k==='asset'?loadA(x):Promise.resolve(x);

/* ---------- render ---------- */
let last='';const POS={};
function render(keep){const h=location.hash||'#/',y=scrollY;parse();
 const V=S.client?clientView:S.route?viewerView:S.guide?guideView:S.saved?projectView:S.parts?partsView:S.sec==='effect'||S.sec==='transition'?fxView:S.sec==='asset'||S.sec==='graphic'?assetView:S.home?homeView:findView;
 if(!S.route&&!S.client)S.back=h;
 $('#app').innerHTML=V();document.body.classList.toggle('viewing',!!S.route&&!!cur());
 const x=S.route&&cur(),h1=$('h1');document.title=(S.client?(S.client.name||'设计方向'):x?zhName(x)+' · Design Library':S.saved?activeProject().name+' · Design Library':'Design Library');
 
 drawPeek();wire();if(x)fillStage();else if(S.client&&S.client.slug)fillClient();warnCheck();
 if(!keep&&last&&h1&&last!==h){h1.tabIndex=-1;h1.focus({preventScroll:true})}
 document.body.classList.remove('drawer','lock','peeking');if(x&&S.route.kind==='template')seen(x);scrollTo(0,keep?y:(POS[h]||0));last=h}
function relist(){const r=$('#results');if(!r)return;r.innerHTML=resultsHTML();const c=$('#facets');
 if(c){const w=$('#filters .cp'),y=w.scrollTop,a=document.activeElement,at=a&&c.contains(a)&&[...a.attributes].find(t=>/^data-/.test(t.name));if(!at||at.name!=='data-acolor')c.innerHTML=ctxInner();w.scrollTop=y;if(at){const e=$(`[${at.name}="${at.value}"]`,c);if(e)e.focus({preventScroll:true})}}
 const n=$('#fcount');if(n)n.textContent=countText();drawPeek();wire();if(!S.parts)syncList()}
addEventListener('hashchange',()=>{S.orig=false;S.clearing=false;render()});
addEventListener('scroll',()=>{if(last===(location.hash||'#/')&&!S.route)POS[last]=scrollY},{passive:true});
addEventListener('resize',fit);
const setHash=()=>{try{history.replaceState(null,'','#/'+S.route.kind+'/'+S.route.slug+(S.page&&S.page!=='home'?'/'+S.page:''));last=location.hash}catch(e){}};
function gotoPage(p,own){const x=cur();S.page=p;setHash();const s=$('[data-pagesel]');if(s)s.value=p;$$('.plist [data-page]').forEach(b=>b.dataset.page===p?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));const pn=$('#pgname');if(pn)pn.textContent=x.pagelist.find(a=>a.slug===p).label;const f=$('#pv');if(f){if(x.format==='documents')f.srcdoc=rawDoc(x,p);else if(!own)f.contentWindow.postMessage({type:'dl-goto',page:p},'*')}fillCode()}

/* ---------- 复制给 AI ---------- */
const KORDER=['template','effect','transition','graphic','asset'];
function pickLine(k,x){const q=v=>'"'+v+'"';
 if(k==='template'){const t=C[x.slug];
  if(x.format==='documents')return`- 模板 ${q(x.name)}: export_site(slug=${q(x.slug)}, dest_dir="<project folder>", ext="php")  # 外部收进来的整页文件，颜色和字体不能用参数换`;
  if(!t)return`- 模板 ${q(x.name)}: export_site(slug=${q(x.slug)}, dest_dir="<project folder>", ext="php")  # 用模板原本的样子`;
  const a=[`slug=${q(x.slug)}`,'dest_dir="<project folder>"','ext="php"',...KEYS.map(c=>`${c}=${q(t[c])}`),`heading_font=${q(t.head)}`,`body_font=${q(t.body)}`,`text_scale=${+(t.scale/100).toFixed(2)}`,`radius_px=${t.radius}`,`section_padding=${q(t.pad+t.padU)}`,`content_width=${q(t.w+t.wU)}`];
  if(t.pt!=='none')a.push(`page_transition=${q(t.pt)}`,`transition_ms=${t.ptdur}`);
  return`- 模板 ${q(x.name)}: export_site(${a.join(', ')})`}
 if(k==='effect'){const t=C.fx;return`- 动态效果 ${q(x.name)}: get_effect(${q(x.slug)})`+(t?`  # 我调的样子： ${KEYS.map(c=>c+' '+t[c]).join(', ')}; fonts ${t.head} / ${t.body}; radius ${t.radius}px; text ${t.scale}%; speed ${t.speed}%`:'')}
 if(k==='transition'){const t=C.pt;return`- 换页动画 ${q(x.name)}: get_transition(${q(x.slug)})`+(t?`  # 我的设定： ${t.dur}ms, easing ${t.ease}, flash colour ${t.color}`:'')}
 if(k==='graphic'){const t=GST[x.slug];return`- 平面设计 ${q(x.name)} (${x.type} ${x.size.w}x${x.size.h}): get_graphic(${q(x.slug)}, format="doc") first, then export_graphic(slug=${q(x.slug)}, dest_dir="<project folder>"`+(t?`, ${KEYS.map(c=>`${c}=${q(t[c])}`).join(', ')}, heading_font=${q(t.head)}, body_font=${q(t.body)}`:'')+`)`+(t?'':'  # 用配方原本的样子')}
 return`- 素材 ${q(x.name)} (${x.cat}): get_asset(${q(x.slug)}${x.format==='svg'?', color='+q(S.acol):''}), or export_asset(${q(x.slug)}, dest_dir="<project folder>")`}
const AIRULES=`做的时候请注意：
1. 先读设计说明再动手：get_template(slug, format="doc")、get_graphic(slug, format="doc")。里面写的构图特征和「不要」清单都要遵守。
2. 颜色和字体用上面的参数带进去，不要导出后再逐个改色号。
3. 模板里的文字和照片都是示范，请换成我的真实内容。没有照片的地方写「缺图」，最后列给我。
4. 中文字要有合适的后备字体，中文标题不用斜体。
5. 做完告诉我改了哪些文件、检查了什么。没有我的同意不要发布上线。`;
const MCPNOTE='如果有接 design-library MCP 就用它；没有的话，读 library/catalog.json 和每一项的 TEMPLATE.md、EFFECT.md 或 DESIGN.md。';
const brandLine=()=>{const B=brand();return B.on?`客户品牌：${B.name||'（还没填名称）'}，主色 ${B.c1}，点缀色 ${B.c2}${B.logo?'，Logo 我会另外给你':''}。\n`:''};
function briefAll(){const E=savedEntries().filter(e=>e.x),p=activeProject(),n=p.itemNotes||{};return`项目：${p.name}\n要做什么：${p.notes||'（请先补上：客户是谁、想达到什么）'}\n${brandLine()}\n我从 Design Library 挑了这些。${MCPNOTE}\n\n${KORDER.flatMap(k=>E.filter(e=>e.k===k)).map(e=>pickLine(e.k,e.x)+(n[e.key]?`\n  我的备注：${n[e.key].replace(/\n+/g,' ')}`:'')).join('\n')}\n\n${AIRULES}\n\n项目文件夹（完整路径）：<填这里>\n`}
async function aiCopy(k,s){const x=items(k).find(a=>a.slug===s);if(!x)return;
 if(k==='template'){copy(`请用 Design Library 的模板「${zhName(x)}」做一个网站。${MCPNOTE}\n${brandLine()}\n${pickLine(k,x)}\n\n${AIRULES}\n\n项目文件夹（完整路径）：<填这里>\n`,'已复制，可以贴给 Claude Code 或 Codex');return}
 try{await loadItem(k,x)}catch(e){toast('现在载入不了，请再试一次');return}
 copy(k==='effect'?`请把这个动态效果「${zhName(x)}」用在我的网站：<写要放在哪一页、哪个位置>。\n颜色和字体改成网站现有的变量，示范文字换成网站的内容，并保留「减少动态效果」的设定。\n\n${fxSnippet(x)}`:`请把换页动画「${zhName(x)}」加进我的网站，放在全站共用的 CSS 里。\n\n${ptSnippet(x)}\n\n${ptUse(x)}`,'已复制，可以贴给 Claude Code 或 Codex')}

/* ---------- events ---------- */
const UNIT={radius:'px',ptdur:'ms',dur:'ms',scale:'%',speed:'%'};
function setDim(key,unit){const x=cur(),t=st('template',x),base=px(x.tok.pad,88);
 if(key==='w')t.w=unit==='%'?Math.max(50,Math.min(100,Math.round(t.w/REFW*100))):Math.max(900,Math.min(1800,Math.round(t.w*REFW/1000)*10));
 else t.pad=unit==='%'?Math.max(50,Math.min(160,Math.round(t.pad/base*100))):Math.max(24,Math.min(240,Math.round(t.pad/100*base)));
 t[key+'U']=unit}
const clearF=()=>{S.f={type:[],ind:[],sty:[],col:[]};S.grp=[];S.q='';const q=$('#q');if(q)q.value='';};
document.addEventListener('click',e=>{const c=s=>e.target.closest&&e.target.closest(s);let el;
 if(c('.scrim')&&document.body.classList.contains('peeking')){closePeek();return}
 if(c('[data-drawer]')||c('.scrim')){const on=document.body.classList.toggle('drawer');$$('.fbtn').forEach(b=>b.setAttribute('aria-expanded',on));const n=on?$('#filters .fdh .t'):$('.fbtn');if(n)n.focus({preventScroll:true});return}
 if(c('[data-unq]')){S.q='';const q=$('#q');if(q)q.value='';relist();return}
 if(el=c('[data-projgo]')){PROJECTS.active=el.dataset.projgo;FAV=activeProject().items;rebrand();saveProjects();render(1);return}
 if(c('[data-big]')){big(!$('#sv').classList.contains('big'));return}
 if(el=c('[data-panel]')){S.panel=!S.panel;$('#brand').hidden=!S.panel;$('.brandbtn').setAttribute('aria-expanded',S.panel);if(S.panel){$('#brand input').focus();if(innerWidth<=700)$('#brand').scrollIntoView()}return}
 if(c('[data-brandoff]')){setBrand({...brand(),on:false});S.panel=false;render(1);toast('已经换回模板原本的样子');return}
 if(el=c('[data-unf]')){const[k,v]=el.dataset.unf.split(':');if(k==='g')S.grp=S.grp.filter(a=>a!==v);else S.f[k]=S.f[k].filter(a=>a!==v);relist();return}
 if(c('[data-fclear]')){clearF();relist();return}
 if(el=c('[data-suggest]')){const[k,v]=el.dataset.suggest.split(':');clearF();S.f[k]=[v];relist();return}
 if(el=c('[data-rec]')){S.rec=el.dataset.rec;$('#recs').innerHTML=recsHTML();wire();const n=$(`[data-rec="${S.rec}"]`);if(n)n.focus({preventScroll:true});return}
 if(el=c('[data-part]')){go('#/parts/'+el.dataset.part);return}
 if(el=c('[data-pwho]')){S.pwho=el.dataset.pwho;relist();return}
 if(el=c('[data-peek]')){S.pk[peekKey()]=el.dataset.peek;drawPeek();wire();if(innerWidth<=1080){document.body.classList.add('peeking');const b=$('[data-unpeek]');if(b)b.focus({preventScroll:true})}return}
 if(c('[data-unpeek]')){closePeek();return}
 if(el=c('[data-pbg]')){S.abg=el.dataset.pbg;$('#pstage').className='pstage as '+S.abg;$$('[data-pbg]').forEach(b=>b.setAttribute('aria-pressed',b===el));return}
 if(el=c('[data-pkcopy]')){const[k,s,f]=el.dataset.pkcopy.split(':'),x=items(k).find(a=>a.slug===s);loadItem(k,x).then(()=>copy(f==='part'?partHTML(x):EXPT[f](x),'已复制'),()=>toast('现在载入不了，请再试一次'));return}
 if(el=c('[data-pkdl]')){const x=DATA.assets.find(a=>a.slug===el.dataset.pkdl);loadA(x).then(()=>doDownload('a-file',x),()=>toast('现在载入不了，请再试一次'));return}
 if(el=c('[data-jump]')){$('#'+el.dataset.jump).scrollIntoView({behavior:calm.matches?'auto':'smooth'});return}
 const noq=()=>{S.q='';const q=$('#q');if(q)q.value=''};
 if(el=c('[data-ecat]')){noq();S.sec='effect';S.ecat=el.dataset.ecat;S.pk.fx='';relist();return}
 if(el=c('[data-tgrp]')){noq();S.sec='transition';S.tgrp=el.dataset.tgrp;S.pk.fx='';relist();return}
 if(el=c('[data-acat]')){const v=el.dataset.acat;noq();S.sec=v==='__gr'?'graphic':'asset';if(v!=='__gr')S.ac=v;relist();return}
 if(el=c('[data-fav]')){const v=el.dataset.fav,i=v.indexOf(':'),k=v.slice(0,i),s=v.slice(i+1),on=toggleFav(k,s);
  if(S.saved&&!S.route)render(1);else{$$(`[data-fav="${v}"]`).forEach(b=>b.outerHTML=pick(k,s));const n=$(`[data-fav="${v}"]`);if(n)n.focus({preventScroll:true});$$('[data-projlink]').forEach(a=>a.innerHTML=projLabel());const cx=$('.ctx.proj');if(cx)cx.outerHTML=projCtx()}
  toast(on?`已收进「${activeProject().name}」`:'已经拿掉');return}
 if(el=c('[data-aicopy]')){const[k,s]=el.dataset.aicopy.split(':');aiCopy(k,s);return}
 if(el=c('[data-copytext]')){copy(el.dataset.copytext,'已复制');return}
 if(c('[data-share]')){copy(location.href.split('#')[0]+clientHash(),brand().logo?'链接已复制。Logo 放不进链接，客户会看到名称':'链接已复制，可以发给客户');return}
 if(c('[data-brief]')){copy(briefAll(),'已复制，可以贴给 Claude Code 或 Codex');return}
 if(el=c('[data-choose]')){S.chosen=S.chosen===el.dataset.choose?'':el.dataset.choose;$$('[data-choose]').forEach(b=>{b.outerHTML=chooseBtn({slug:b.dataset.choose})});$('#chosen').innerHTML=chosenBar();return}
 if(c('[data-project-export]')){saveProjects();download('design-library-projects.json',JSON.stringify(PROJECTS,null,2),'application/json');return}
 if(c('[data-project-import]')){$('#project-import').click();return}
 if(c('[data-savedclear]')){if(!S.clearing){S.clearing=true;render(1);const b=$('[data-savedclear]');if(b)b.focus({preventScroll:true});return}S.clearing=false;FAV=[];activeProject().itemNotes={};saveProjects();render(1);toast('已经清空，其他项目没有动');return}
 if(c('[data-retry]')){render(1);return}
 if(el=c('[data-gcopy]')){copy($('pre',el.parentElement).innerText,'已复制');return}
 if(!S.route)return;
 if(el=c('[data-dev]')){S.dev=el.dataset.dev;$('#stage').className='stage '+S.dev;fit();$$('[data-dev]').forEach(b=>b.setAttribute('aria-pressed',b===el));return}
 if(el=c('[data-tab]')){S.tab=el.dataset.tab;refreshSide();$(`[data-tab="${S.tab}"]`).focus({preventScroll:true});return}
 if(el=c('[data-page]')){gotoPage(el.dataset.page);if(innerWidth<=860)scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});return}
 if(c('[data-full]')){openFull();return}
 if(c('[data-ptplay]')){playPT();return}
 if(el=c('[data-orig]')){S.orig=!S.orig;el.setAttribute('aria-pressed',S.orig);el.textContent=S.orig?'看我调好的样子':'看原本的样子';push();return}
 if(el=c('[data-pal]')){const p=DATA.palettes[+el.dataset.pal],t=st(S.route.kind,cur());KEYS.forEach((k,i)=>t[k]=p.c[i]);if(S.route.kind==='transition')t.color=p.c[3];S.orig=false;push();refreshSide();return}
 if(el=c('[data-unit]')){const[k,u]=el.dataset.unit.split(':');if(st('template',cur())[k+'U']!==u){setDim(k,u);refreshSide();push()}return}
 if(c('[data-reset]')){const k=S.route.kind,x=cur();S.orig=false;if(k==='effect')delete C.fx;else if(k==='transition')delete C.pt;else if(k==='graphic')delete GST[x.slug];else C[x.slug]=rawSt(x);push();refreshSide();return}
 if(el=c('[data-abg]')){S.abg=el.dataset.abg;$('#stage').className='stage asset '+S.abg;$$('[data-abg]').forEach(b=>b.setAttribute('aria-pressed',b===el));return}
 if(el=c('[data-dl]')){const x=cur(),w=el.dataset.dl;loadItem(S.route.kind,x).then(()=>doDownload(w),()=>toast('现在载入不了，请再试一次'));return}
 if(el=c('[data-copyfn]')){const x=cur(),k=el.dataset.copyfn;loadItem(S.route.kind,x).then(()=>copy(EXPT[k](x),'已复制'),()=>toast('现在载入不了，请再试一次'));return}
});
function playPT(){const k=S.route.kind,x=cur(),t=st(k,x),f=$('#pv');if(!f)return;if(k==='template'&&t.pt==='none'){toast('先选一种换页动画');return}f.contentWindow.postMessage({type:'dl-pt-demo',ms:k==='template'?t.ptdur:t.dur},'*')}
/* the whole site in its own tab: same preview document, without the panel */
async function openFull(){const x=cur(),w=open('','_blank');if(!w){toast('浏览器挡住了新分页，请允许弹出窗口');return}
 try{await loadT(x)}catch(e){w.close();toast('现在载入不了，请再试一次');return}
 const u=URL.createObjectURL(new Blob([previewDoc(x,S.page,false)],{type:'text/html'}));w.location=u;setTimeout(()=>URL.revokeObjectURL(u),60000)}
document.addEventListener('toggle',async e=>{const pk=e.target.dataset&&e.target.dataset.pkcode;if(pk&&e.target.open){const[k,s,f]=pk.split(':'),x=items(k).find(a=>a.slug===s);try{await loadItem(k,x);$('pre',e.target).textContent=EXPT[f](x)}catch(err){}return}
 const k=e.target.dataset&&e.target.dataset.fold;if(k){S.open[k]=e.target.open;if(e.target.open)fillCode()}},true);
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(t.id==='q'){if(!e.isComposing)search(t.value);return}
 if(d.projectNotes!==undefined){activeProject().notes=t.value.slice(0,4000);saveProjects();return}
 if(d.itemnote){const p=activeProject(),n=p.itemNotes||(p.itemNotes={});if(t.value.trim())n[d.itemnote]=t.value.slice(0,600);else delete n[d.itemnote];saveProjects();return}
 if(d.acolor!==undefined){aSetColor(t.value);return}
 if(!S.route)return;const k=S.route.kind,v=st(k,cur());S.orig=false;
 const same=(key,val)=>$$(`[data-k=${key}],[data-t=${key}]`).forEach(i=>{if(i!==t)i.value=val});
 if(d.k){v[d.k]=t.value;same(d.k,t.value)}
 else if(d.t){if(!/^#[0-9a-fA-F]{6}$/.test(t.value))return;v[d.t]=t.value;same(d.t,t.value.toLowerCase())}
 else if(d.r){v[d.r]=+t.value;$('#v-'+d.r).textContent=t.value+(UNIT[d.r]||'%')}
 else if(d.dim){v[d.dim]=+t.value;$('#v-'+d.dim).textContent=t.value+v[d.dim+'U']}
 else return;push()});
document.addEventListener('compositionend',e=>{if(e.target.id==='q')search(e.target.value)});
function search(v){S.q=v;relist()}
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.ask){S[d.ask]=t.value;ss('dl_ask_'+d.ask,t.value);S.rec='';$('#recs').innerHTML=recsHTML();$('#recmore').innerHTML=recMore();wire();return}
 if(d.facet){const[k,v]=d.facet.split(':');if(k==='g')S.grp=t.checked?[...S.grp,v]:S.grp.filter(a=>a!==v);else S.f[k]=t.checked?[...S.f[k],v]:S.f[k].filter(a=>a!==v);relist();return}
 if(d.sort!==undefined){S.sort=t.value;relist();return}
 if(d.projectSelect!==undefined){PROJECTS.active=t.value;FAV=activeProject().items;S.clearing=false;rebrand();saveProjects();render(1);return}
 if(t.id==='pname'){activeProject().name=t.value.trim().slice(0,80)||'未命名项目';saveProjects();render(1);return}
 if(t.id==='project-import'){importProjects(t);return}
 if(!S.route)return;
 if(d.pcat!==undefined){S.pcat=t.value;refreshSide();return}
 if(d.font){st(S.route.kind,cur())[d.font]=t.value;S.orig=false;push();return}
 if(d.pt!==undefined){st('template',cur()).pt=t.value;push();if(t.value!=='none')setTimeout(playPT,250);return}
 if(d.ease!==undefined){st('transition',cur()).ease=t.value;push();setTimeout(playPT,200);return}
 if(d.live!==undefined){S.live=t.checked;$('#pv').srcdoc=previewDoc(cur(),S.page,false);return}
 if(d.pagesel!==undefined)gotoPage(t.value)});
document.addEventListener('submit',async e=>{const f=e.target;e.preventDefault();if(f.id==='gs'){const v=f.elements.gq.value.trim();if($('#q')){S.q=v;relist()}else go('#/?s=template'+(v?'&q='+encodeURIComponent(v):''));return}
 if(f.id==='pnew'){const n=f.elements.n.value.trim();if(!n)return;if(PROJECTS.projects.length>=30){toast('最多放 30 个项目');return}const p={id:'p-'+Date.now(),name:n.slice(0,80),items:[],notes:''};PROJECTS.projects.push(p);PROJECTS.active=p.id;FAV=p.items;rebrand();saveProjects();S.open.pmore=false;render();toast(`已经换到「${p.name}」`);return}
 if(f.id!=='brand')return;const E=f.elements,file=E.logo.files[0];let logo=brand().logo;
 if(file){try{logo=await shrinkLogo(file)}catch(err){toast('这张 Logo 打不开，换一张图试试');return}}
 setBrand({on:true,name:E.bname.value.trim(),c1:E.c1.value,c2:E.c2.value,logo});S.panel=false;render(1);toast('已经套上，往下看每一套的样子')});
/* keep the logo small enough for browser storage and backups */
const shrinkLogo=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const w=i.naturalWidth||400,h=i.naturalHeight||160;for(const k of[1,.6,.35]){const s=Math.min(1,400/w,160/h)*k,c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/png');if(d.length<200000){URL.revokeObjectURL(u);ok(d);return}}no()};i.onerror=no;i.src=u});
async function importProjects(input){const file=input.files&&input.files[0];if(!file)return;try{if(file.size>8000000)throw 0;PROJECTS=DLState.merge(PROJECTS,JSON.parse(await file.text()),Date.now());FAV=activeProject().items;saveProjects();render(1);toast('已经恢复，原有的项目还在')}catch(err){toast('这个备份读不了，请确认是从这里下载的文件')}finally{input.value=''}}
addEventListener('message',e=>{const d=e.data;if(!d||typeof d!=='object')return;const f=$$('iframe[data-live]').find(i=>i.contentWindow===e.source);if(!f)return;
 if(d.type==='dl-ready')sendTo(f);
 if(d.type==='dl-page'&&f.id==='pv'&&S.route&&cur().pagelist.some(p=>p.slug===d.page))gotoPage(d.page,true)});
addEventListener('keydown',e=>{if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
 const qb=$('#q')||$('#gq');if(e.key==='/'&&!typing&&qb){e.preventDefault();qb.focus()}
 else if(e.key==='Escape'&&document.body.classList.contains('drawer'))$('.scrim').click()
 else if(e.key==='Escape'&&document.body.classList.contains('peeking'))closePeek()
 else if(e.key==='Escape'&&$('.sv.big'))big(false)
 else if(e.key==='Escape'&&S.panel&&$('#brand')){S.panel=false;$('#brand').hidden=true;$('[data-panel]').setAttribute('aria-expanded',false);$('[data-panel]').focus()}
 else if(e.key==='Escape'&&S.route&&!typing)go(S.back||'#/')
 else if(S.route&&cur()&&!typing&&document.activeElement.getAttribute('role')!=='tab'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const a=items(S.route.kind),i=a.indexOf(cur());go('#/'+S.route.kind+'/'+a[(i+(e.key==='ArrowRight'?1:-1)+a.length)%a.length].slug)}});
render();
