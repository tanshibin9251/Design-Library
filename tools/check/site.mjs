import fs from 'fs';import path from 'path';import {spawnSync} from 'child_process';import os from 'os';import {fileURLToPath} from 'url';import {launch,sl} from './chrome.mjs';import {servePhp,PUB} from './serve.mjs';
// node tools/check/site.mjs              全站操作测试，六段分两批跑
// node tools/check/site.mjs old          只跑一段：old make brand small small2 fx
const PARTS=['old','make','brand','small','small2','fx'];if(!process.argv[2]){const {spawn}=await import('child_process');let worst=0;const one=p=>new Promise(r=>{const c=spawn(process.execPath,[fileURLToPath(import.meta.url),p]);let o='';c.stdout.on('data',d=>o+=d);c.stderr.on('data',d=>o+=d);c.on('close',k=>{const f=o.split('\n').filter(l=>/^FAIL/.test(l));console.log(o.trim().split('\n').pop()+(f.length?'\n'+f.join('\n'):''));if(k||f.length||!/失败 0/.test(o))worst=1;r()})});await Promise.all(PARTS.slice(0,3).map(one));await Promise.all(PARTS.slice(3).map(one));process.exit(worst)}
const srv=await servePhp(PUB),COUNT=JSON.parse(fs.readFileSync(PUB+'/api/catalog.json','utf8')).counts.template;
const part=process.argv[2],U=srv.url,port=9720+['old','make','brand','small','fx','small2'].indexOf(part),dir=path.join(os.tmpdir(),'dl-check-'+part);fs.rmSync(dir,{recursive:true,force:true});
const b=await launch(port,dir),t=await b.tab();let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'  ok ':'FAIL ',n,v?'':x)};
const size=async(w,h)=>t.c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<800});
const go=async(h,ms=900)=>{await t.c('Page.navigate',{url:U+'?r='+Math.random()+h});await sl(ms)};
const hash=async(h,ms=500)=>{await t.ev(`location.hash=${JSON.stringify(h)}`);await sl(ms)};
const until=async(e,ms=9000)=>{const t0=Date.now();let v;while(Date.now()-t0<ms){v=await t.ev(e);if(v&&!String(v).startsWith('ERR'))return v;await sl(120)}return v};
const click=s=>t.ev(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e)return 'none';e.click();return 1})()`);
const set=(s,v,ev='input')=>t.ev(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e)return 'none';e.value=${JSON.stringify(v)};e.dispatchEvent(new Event('${ev}',{bubbles:true}));return 1})()`);
const fr=e=>t.ev(`(()=>{const f=document.querySelector('#pv');if(!f)return null;const d=f.contentDocument,w=f.contentWindow;return (${e})})()`);
const count=s=>t.ev(`document.querySelectorAll(${JSON.stringify(s)}).length`);
fs.mkdirSync(dir,{recursive:true});process.chdir(dir);
await size(1440,900);
if(part==='old'){
 await go('#/');
 await t.ev(`localStorage.clear();localStorage.setItem('theme','dark');localStorage.setItem('dl_projects_v1',JSON.stringify({version:1,active:'p2',projects:[{id:'default',name:'My first project',items:['template:fine-dining'],notes:'a'},{id:'p2',name:'Old client',items:['template:cafe-bakery','template:calm-spa','effect:divider-wave','asset:frame-arch','transition:'+DL_DATA.transitions[0].slug],notes:'Bring the real logo'}]}))`);
 await go('#/saved');ok('旧项目还在',await t.ev(`document.querySelector('h1').innerText`)==='Old client');ok('旧备注还在',await t.ev(`document.querySelector('[data-project-notes]').value`)==='Bring the real logo');
 ok('项目数量',await count('.ctx [data-projgo]')===2);ok('模板候选',await count('.cmp article')===1);ok('已移除的有列出',/calm-spa/.test(await t.ev(`document.querySelector('#main').innerText`)));
 ok('旧的深色设定没有作用',await t.ev(`localStorage.dl_theme='dark'`)&&await t.ev(`getComputedStyle(document.body).backgroundColor`)==='rgb(245, 245, 241)');
 await go('#/?s=template&sty=darkluxury,dark');ok('旧风格链接',await t.ev(`document.querySelector('[data-facet="sty:dark"]').checked`)===true);const n=await count('#results article');ok('旧风格结果 '+n,n>0&&n<=COUNT);
 await go('#/?s=template&ind=restaurant&q=cafe');ok('旧行业加搜索',await count('#results article')>0&&await count('[data-unf]')===1);
 await click('[data-unf]');ok('取消筛选',await count('[data-unf]')===0);await go('#/?sty=warm');ok('更旧的筛选链接也进列表',await count('.tc')>0&&await count('.tc')<=COUNT);
 await go('#/?s=effect&ec=dividers');ok('旧分隔线分类转到页面装饰',await t.ev(`document.querySelector('[data-ecat=decor]').getAttribute('aria-current')`)==='true');
 await go('#/effect/divider-curve',1500);ok('旧分隔线链接转去合并的那个',await t.ev(`location.hash`)==='#/effect/decor-divider-sampler'&&!!await until(`document.querySelector('#pv')&&1`));
 await go('#/template/calm-spa');ok('已删模板有说明',/已经不在库里/.test(await t.ev(`document.querySelector('h1').innerText`)));
 await go('#/compare');ok('旧比较页转到项目',await count('.pjh')===1);
 await go('#/?s=transition&tg=Soft');ok('旧转场链接',await count('.pc')>0);
 await go('#/?s=asset&ac=frame');ok('旧素材链接',await count('.pc')>0);
 await go('#/?s=graphic');ok('平面设计空的时候不报错',await count('main')===1);
 await go('#/template/cafe-bakery/keeping',1500);ok('旧的分页链接',await until(`(()=>{const f=document.querySelector('#pv');const m=f&&f.contentDocument.querySelector('main.on');return m&&m.dataset.page==='keeping'})()`));
 // search
 await go('#/?s=template');for(const[q,min]of[['咖啡',3],['装修',3],['日式',3],['coffee',3],['大字排版',1],['宠物',1]]){await set('#q',q);await sl(150);const n=await count('#results article');ok(`搜索「${q}」${n} 套`,n>=min)}
 ok('搜索后光标不丢',await t.ev(`(document.querySelector('#q').focus(),document.querySelector('#q').value='按钮',document.querySelector('#q').dispatchEvent(new Event('input',{bubbles:true})),document.activeElement.id)`)==='q');ok('别处也有的提示',await count('.alsoin a')>0);
 await set('#q','zzzz');ok('找不到时有出路',await count('.none [data-fclear]')===1);await click('.none [data-fclear]');ok('取消后全部回来',await count('#results article')===COUNT);
 await click('[data-facet="g:pet"]');await sl(200);const pets=await count('#results article');ok('行业筛选 '+pets,pets>0&&pets<20&&/g=pet/.test(await t.ev('location.hash')));
 // recommendations, every combination
 await go('#/');const r=await t.ev(`(()=>{const w=[...document.querySelector('[data-ask=who]').options].map(o=>o.value),f=[...document.querySelector('[data-ask=feel]').options].map(o=>o.value),out=[];for(const a of w)for(const b of f){for(const[k,v]of[['who',a],['feel',b]]){const e=document.querySelector('[data-ask='+k+']');e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}out.push(document.querySelectorAll('#recs article').length)}return JSON.stringify([out.length,Math.min(...out),Math.max(...out)])})()`);ok('推荐每个组合都有结果 '+r,JSON.parse(r)[1]>=2);
 // back keeps place
 await go('#/');await t.ev(`scrollTo(0,1000)`);await sl(200);await hash('#/template/fine-dining',900);await t.ev('history.back()');await sl(700);ok('返回时停在原位',Math.abs(await t.ev('scrollY')-1000)<60,await t.ev('scrollY'));
 ok('没有深色按钮',await count('[data-theme-toggle]')===0);
}
if(part==='make'){
 const dl=process.cwd()+'/dl';fs.rmSync(dl,{recursive:true,force:true});fs.mkdirSync(dl);await t.c('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:dl.replace(/\//g,'\\')});
 await go('#/template/restaurant-warm');await until(`document.querySelector('#pv')&&document.querySelector('#pv').contentDocument.querySelector('main.on')&&1`);await sl(500);
 await click('[data-tab=style]');await sl(150);await set('[data-k=primary]','#0a5c36');ok('换主色马上看到',await until(`getComputedStyle(document.querySelector('#pv').contentDocument.documentElement).getPropertyValue('--c-primary').trim()==='#0a5c36'`));
 await click('[data-orig]');await sl(200);ok('看原本的样子',await fr(`getComputedStyle(d.documentElement).getPropertyValue('--c-primary').trim().toLowerCase()`)!=='#0a5c36');await click('[data-orig]');await sl(200);ok('回到调好的样子',await fr(`getComputedStyle(d.documentElement).getPropertyValue('--c-primary').trim()`)==='#0a5c36');
 await set('[data-font=head]','Oswald','change');await sl(200);ok('换字体',/Oswald/.test(await fr(`getComputedStyle(d.documentElement).getPropertyValue('--f-head')`)));
 await set('[data-r=scale]','120');await set('[data-dim=w]','1500');await sl(200);ok('宽度',await fr(`getComputedStyle(d.documentElement).getPropertyValue('--w').trim()`)==='1500px');
 await click('[data-unit="w:%"]');await sl(200);ok('宽度换百分比',/%$/.test(await fr(`getComputedStyle(d.documentElement).getPropertyValue('--w').trim()`)));await click('[data-unit="w:px"]');
 await set('[data-t=surface]','#112233');await sl(150);ok('字看不清楚会提醒',await t.ev(`!document.querySelector('#warn').hidden`));await set('[data-t=surface]','#fff8ec');ok('提醒会消失',await t.ev(`document.querySelector('#warn').hidden`));
 await set('[data-pt]',await t.ev(`document.querySelector('[data-pt]').options[2].value`),'change');await sl(400);ok('换页动画有套上',(await fr(`d.getElementById('ptcss').textContent.length`))>50);
 await set('[data-pagesel]','contact','change');await sl(900);ok('换页',await fr(`d.querySelector('main.on').dataset.page`)==='contact'&&/\/contact$/.test(await t.ev('location.hash')));
 for(const d of['tablet','mobile','desktop']){await click(`[data-dev=${d}]`);await sl(200);const w=await fr(`w.innerWidth`);ok('预览宽度 '+d+' '+w,w===({tablet:820,mobile:390,desktop:1440})[d])}
 await click('[data-tab=info]');ok('资料',await count('.pal5 button')===6&&await count('.plist button')>5);await click('[data-tab=out]');
 await t.ev(`navigator.clipboard.writeText=x=>(window.__c=x,Promise.resolve())`);
 await click('[data-aicopy]');await sl(150);const ai=await t.ev('window.__c');ok('给 AI 的说明带到设定',/#0a5c36/.test(ai)&&/Oswald/.test(ai)&&/restaurant-warm/.test(ai)&&/export_site/.test(ai));
 for(const k of['page','php','widget','css','tok','prompt']){await t.ev('window.__c=""');await click(`[data-copyfn=${k}]`);await sl(120);const c=await t.ev('window.__c');ok('复制 '+k+' '+(c||'').length,(c||'').length>200&&!/undefined/.test((c||'').slice(0,4000)))}
 await t.ev(`document.querySelector('[data-fold=code-css]').open=true`);await sl(300);ok('可以看到代码',(await t.ev(`document.querySelector('[data-code=css]').textContent.length`))>300);
 for(const k of['zip-html','zip-php','zip-el','json-site','page-html','page-php']){await click(`[data-dl=${k}]`);await sl(700)}
 await sl(1200);const f=fs.readdirSync(dl);console.log('     下载到：',f.join(', '));ok('6 个文件都下载到',f.filter(x=>!x.startsWith('downloads.htm')).length===6);
 for(const z of f.filter(x=>x.endsWith('.zip'))){const o=path.join(dl,z.replace('.zip',''));fs.mkdirSync(o);const r=spawnSync('C:/Windows/System32/tar.exe',['-xf',path.join(dl,z),'-C',o]);const css=['assets/css/tokens.css','tokens.css'].map(p=>path.join(o,p)).find(fs.existsSync);ok('解压 '+z,r.status===0&&/#0a5c36/.test(fs.readFileSync(css,'utf8')))}
 const php=path.join(dl,'restaurant-warm-php-site');let e=0,m=0;for(const p of fs.readdirSync(php).filter(x=>x.endsWith('.php'))){m++;const r=spawnSync('php',[p],{cwd:php,encoding:'utf8'});if(r.status||/Warning|Fatal|Parse/.test(r.stdout+r.stderr)||!/<\/html>/.test(r.stdout))e++}ok(`PHP 网站 ${m} 页都能执行`,m>5&&!e,e);
 const htm=fs.readFileSync(path.join(dl,'restaurant-warm-html-site/index.html'),'utf8');ok('下载里没有预览专用脚本',!/p-brand|dl-set/.test(htm));
 ok('重设',await click('[data-tab=style]')===1&&await click('[data-reset]')===1&&await t.ev(`document.querySelector('[data-k=primary]').value`)!=='#0a5c36');
 await t.ev(`document.activeElement.blur();document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))`);await sl(700);ok('方向键下一套',!/restaurant-warm/.test(await t.ev('location.hash')));await t.ev(`document.activeElement.blur();document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`);await sl(500);ok('Esc 回上一个列表',await count('.vg')===0);
}
if(part==='brand'){
 await go('#/');await t.ev('localStorage.clear()');await go('#/');await click('[data-panel]');
 await t.ev(`(()=>{const f=document.querySelector('#brand');f.elements.bname.value='Kedai <b>Ah Seng</b>';f.elements.c1.value='#0b4f6c';f.elements.c2.value='#e07a1f';const c=document.createElement('canvas');c.width=900;c.height=300;const x=c.getContext('2d');x.fillStyle='#0b4f6c';x.fillRect(0,0,900,300);return new Promise(r=>c.toBlob(b=>{const d=new DataTransfer();d.items.add(new File([b],'l.png',{type:'image/png'}));f.elements.logo.files=d.files;f.requestSubmit();r(1)}))})()`);await sl(600);
 ok('品牌按钮显示名称且不当成代码',await t.ev(`document.querySelector('.brandbtn').innerText.trim()`)==='Kedai <b>Ah Seng</b>');
 ok('卡片变成真的页面',await until(`document.querySelectorAll('#recs iframe').length>=2`));ok('卡片换了颜色',await until(`(()=>{const f=document.querySelector('#recs iframe');return getComputedStyle(f.contentDocument.documentElement).getPropertyValue('--c-primary').trim()==='#0b4f6c'})()`));
 ok('卡片换了 Logo',await until(`!![...document.querySelectorAll('#recs iframe')].find(f=>f.contentDocument.querySelector('a img[src^="data:image/png"]'))`));
 ok('Logo 有缩小',await t.ev(`(()=>{const i=new Image();i.src=JSON.parse(localStorage.dl_projects_v1).projects[0].brand.logo;return i.decode().then(()=>i.naturalWidth)})()`)<=400);
 for(let i=0;i<3;i++){await t.ev(`document.querySelectorAll('#recs [data-rec]')[${i}].click()`);await sl(150);await click('#recs [data-fav]')}ok('项目数字',(await t.ev(`document.querySelector('.rail b').innerText`))==='3');
 await hash('#/saved',900);ok('候选并排',await count('.cmp article')===3&&await count('.bcard img')===1);
 await set('[data-itemnote]','喜欢它的菜单');await t.ev(`navigator.clipboard.writeText=x=>(window.__c=x,Promise.resolve())`);await click('[data-share]');await sl(100);const link=await t.ev('window.__c');ok('客户链接',/#\/client\?/.test(link)&&!/data%3Aimage|喜欢/.test(decodeURIComponent(link)));
 await click('[data-brief]');await sl(100);const br=await t.ev('window.__c');ok('说明带到备注和品牌',/喜欢它的菜单/.test(br)&&/#0b4f6c/.test(br));
 await t.c('Page.navigate',{url:'about:blank'});await t.c('Page.navigate',{url:link});await sl(1200);
 ok('客户页没有后台导航',await count('.top')===0&&await count('.client article')===3);ok('客户页看不到备注',!/喜欢它的菜单/.test(await t.ev('document.body.innerText')));
 ok('客户页有品牌颜色',await until(`(()=>{const f=document.querySelector('.client iframe');return f&&getComputedStyle(f.contentDocument.documentElement).getPropertyValue('--c-primary').trim()==='#0b4f6c'})()`));
 await click('[data-choose]');ok('选择后有回传方式',await t.ev(`document.querySelector('.chosen a').href`).then(h=>/^https:\/\/wa\.me\/\?text=/.test(h)));
 await click('.client .duo');await sl(900);ok('客户能看整个网站',await until(`document.querySelector('.cview iframe')&&document.querySelector('.cview iframe').contentDocument.querySelector('main.on')&&1`));await sl(500);
 const s=await t.c('Page.captureScreenshot',{format:'png'});if(s.data)fs.writeFileSync('shot-client.png',Buffer.from(s.data,'base64'));
 await click('.cbar a');await sl(400);ok('回到全部设计',await count('.client article')===3);
 await go('#/client?n=%3Cimg%20src%3Dx%20onerror%3Dwindow.__x%3D1%3E&p=fine-dining,bad,../x&b=%3Cscript%3E&c1=red&c2=%23123456');ok('乱改的链接不会执行代码',await count('.client article')===1&&!await t.ev('window.__x'));
 // projects: brand stays with its project, backup and restore
 await go('#/saved');await t.ev(`(()=>{const f=document.querySelector('#pnew');f.elements.n.value='第二个客户';f.requestSubmit()})()`);await sl(400);ok('新项目不会带到上一个客户的品牌',await t.ev(`document.querySelector('.brandbtn').innerText.trim()`)==='套上客户品牌');
 const first=await t.ev(`JSON.parse(localStorage.dl_projects_v1).projects[0].id`);await click(`[data-projgo="${first}"]`);await sl(400);ok('换回去品牌还在',/Ah Seng/.test(await t.ev(`document.querySelector('.brandbtn').innerText`)));
 const back=await t.ev(`localStorage.dl_projects_v1`);await t.ev(`(()=>{localStorage.clear()})()`);await go('#/saved');await t.ev(`(()=>{const d=new DataTransfer();d.items.add(new File([${JSON.stringify(back)}],'b.json',{type:'application/json'}));const i=document.querySelector('#project-import');i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))})()`);await sl(500);
 const st=JSON.parse(await t.ev(`localStorage.dl_projects_v1`));ok('备份恢复：项目、备注、品牌都在',st.projects.length===3&&st.projects.some(p=>p.brand&&p.brand.logo&&p.itemNotes));
 const im=st.projects.find(p=>p.brand&&p.items.length===3);await click(`[data-projgo="${im.id}"]`);await sl(300);await click('[data-savedclear]');ok('清空要按两次',await count('.cmp article')===3);await click('[data-savedclear]');await sl(200);ok('清空只动这个项目',await count('.cmp article')===0&&JSON.parse(await t.ev(`localStorage.dl_projects_v1`)).projects.length===3);
}
if(part.startsWith('small')){
 const V=part==='small'?[[390,844]]:[[768,1024]];await go('#/');await t.ev(`localStorage.setItem('dl_projects_v1',JSON.stringify({version:1,active:'d',projects:[{id:'d',name:'Kedai Kopi',items:['template:cafe-bakery','template:kissa-showa','template:fine-dining','effect:decor-divider-sampler'],notes:''}]}))`);
 for(const[w,h]of V){await size(w,h);for(const[n,u,js]of[['首页','#/'],['区块','#/parts/faq'],['效果','#/?s=effect&ec=cards'],['素材','#/?s=asset'],['项目','#/saved',`document.querySelectorAll('details').forEach(d=>d.open=true)`],['模板','#/template/wedding-photo',`document.querySelectorAll('details').forEach(d=>d.open=true)`],['导出','#/template/pet-boutique',`(document.querySelector('[data-tab=out]').click(),document.querySelectorAll('details').forEach(d=>d.open=true))`],['单个效果','#/effect/decor-divider-sampler',`document.querySelectorAll('details').forEach(d=>d.open=true)`],['换页动画','#/transition/'+await t.ev('DL_DATA.transitions[0].slug')],['单个素材','#/asset/frame-arch'],['使用说明','#/guide'],['客户','#/client?n=Kedai&p=cafe-bakery,kissa-showa']]){
   await go(u,1100);if(js)await t.ev(js);if(u==='#/')await click('[data-panel]');await sl(300);
   const r=JSON.parse(await t.ev(`JSON.stringify({o:document.documentElement.scrollWidth-innerWidth,s:[...document.querySelectorAll('button,select,input:not([type=file]):not([type=checkbox]),summary,nav a,.t,.foot a,.nr,.pc,.tb>.b')].filter(e=>e.offsetParent&&!e.closest('.vh')&&getComputedStyle(e).visibility!=='hidden').map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.height>0&&(r.height<43.5||r.width<43.5)&&!e.closest('h3')).map(([e,r])=>(e.className||e.tagName)+' '+(e.innerText||e.name||'').slice(0,12)+' '+Math.round(r.width)+'x'+Math.round(r.height)).slice(0,5)})`));
   ok(`${w} ${n} 不会横向超出`,r.o<=0,r.o);ok(`${w} ${n} 按钮够大`,!r.s.length,r.s.join(' | '))}
  await go('#/');ok(`${w} 第一张卡片位置`,await t.ev(`document.querySelector('#recs .duo').getBoundingClientRect().top`)<300)}
}
if(part==='fx'){
 // every effect and transition must load its own preview without script errors
 await go('#/?s=effect');const L=JSON.parse(await t.ev(`JSON.stringify([...DL_DATA.effects.map(e=>'effect/'+e.slug),...DL_DATA.transitions.map(e=>'transition/'+e.slug)])`)),T=[t,await b.tab(),await b.tab()];const q=[...L],err=[];
 await Promise.all(T.map(async a=>{await a.c('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});await a.c('Page.navigate',{url:U+'?x='+Math.random()+'#/guide'});await sl(900);a.logs.length=0;let s;while(s=q.shift()){await a.ev(`location.hash='#/${s}'`);let v;for(let i=0;i<40&&!v;i++){await sl(60);v=await a.ev(`(()=>{const f=document.querySelector('#pv');return location.hash==='#/${s}'&&f&&f.dataset.live==='${s.replace('/',':')}'&&f.contentDocument.readyState==='complete'&&f.contentDocument.body.innerHTML.length>200})()`)}if(v!==true)err.push(s+' 没出现');if(a.logs.length)err.push(s+' '+a.logs.splice(0).join().slice(0,120))}}));
 ok(`${L.length} 个效果和换页动画都能打开`,!err.length,err.slice(0,8).join(' | '));
 await go('#/effect/decor-divider-sampler',1500);await t.ev(`navigator.clipboard.writeText=x=>(window.__c=x,Promise.resolve())`);ok('波浪会动',await fr(`getComputedStyle(d.querySelector('.wv svg')).animationName`)==='fxdvs');await click('[data-tab=out]');await click('[data-aicopy]');await sl(300);ok('复制给 AI 有整段代码',/<style>/.test(await t.ev('window.__c'))&&/fxdvs/.test(await t.ev('window.__c')));
}
ok('没有脚本错误',!t.logs.length,t.logs.join(' | ').slice(0,600));console.log(part,'失败',bad);b.kill();srv.close();process.exit(bad?1:0);
