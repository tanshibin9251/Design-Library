// 给每套模板拍高清图：电脑封面、手机画面、整页长图（卡片悬停时滚动看整页）和区块图（「区块」页用）。
// 用法（先 py -X utf8 build/build.py 生成 public_html/）：
//   node tools/gen_page_images.mjs                 只补还没有图的模板
//   node tools/gen_page_images.mjs --only a,b      重拍指定模板
//   加 --local                                     用本地版网站（build.py --local）来拍，给 local_only 的模板用
//   node tools/gen_page_images.mjs --force         全部重拍（约几分钟）
// 输出（都是 AVIF，每张不超过 300KB）：library/previews/pages/<大组>/<slug>.avif（1200×750 封面）、<slug>-m.avif（手机）、
//   <slug>-full.avif（整页）、<slug>--<区块>.avif，以及索引 library/previews/pages.json。之后再 build 一次。
// 需要：Node 22+、本机 Chrome 或 Edge、Python 和 Pillow 11.3+（压 AVIF 用，见 tools/encode_page_images.py）。
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {createHash} from 'node:crypto';
import {spawn,spawnSync} from 'node:child_process';import {fileURLToPath,pathToFileURL} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),PUB=path.join(process.argv.includes('--local')?path.join(process.env.LOCALAPPDATA||os.tmpdir(),'design-library-local'):path.join(ROOT,'public_html'),'api/website/templates'),OUT=path.join(ROOT,'library/previews/pages'),IDX=path.join(ROOT,'library/previews/pages.json');
const args=process.argv.slice(2),force=args.includes('--force'),only=(args[args.indexOf('--only')+1]||'').split(',').filter(Boolean),useOnly=args.includes('--only');
const chrome=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>fs.existsSync(p));
if(!chrome){console.error('× 找不到 Chrome / Edge');process.exit(1)}
if(!fs.existsSync(PUB)){console.error('× 先运行 py -X utf8 build/build.py');process.exit(1)}
const index=fs.existsSync(IDX)?JSON.parse(fs.readFileSync(IDX,'utf8')):{};
const SECTIONS={price:['pricing','packages','rates','fees','membership','tickets','investment','plans','tuition','courses','menu'],faq:['faq'],contact:['contact','enquire','book','booking','visit','reservations','book-call','reserve'],team:['team','therapists','stylists','teachers','tutors','faculty','practitioners','speakers','mentors','agents','sensei']};
const PX=1200,SC=PX/1440;
const jobs=fs.readdirSync(PUB).flatMap(g=>fs.readdirSync(path.join(PUB,g)).map(slug=>({g,slug}))).filter(j=>useOnly?only.includes(j.slug):force||!index[j.slug]);
if(!jobs.length){console.log('没有需要拍的模板');process.exit(0)}
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'dl-pages-')),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const tar=process.platform==='win32'?'C:/Windows/System32/tar.exe':'tar';
async function launch(n){
 const port=9470+n,pr=spawn(chrome,['--headless=new','--disable-gpu','--hide-scrollbars','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--disable-background-timer-throttling','--allow-file-access-from-files','--remote-debugging-port='+port,'--user-data-dir='+path.join(tmp,'profile'+n),'about:blank'],{stdio:'ignore'});
 for(let i=0;i<60;i++){try{await fetch(`http://127.0.0.1:${port}/json`);break}catch{await sleep(200)}}
 const tab=async()=>{const t=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json(),ws=new WebSocket(t.webSocketDebuggerUrl),wait={};let id=0;await new Promise(r=>ws.onopen=r);
  ws.onmessage=m=>{const d=JSON.parse(m.data);if(wait[d.id]){wait[d.id](d.result||{});delete wait[d.id]}};
  const cmd=(method,params={})=>new Promise(r=>{const k=++id;wait[k]=r;ws.send(JSON.stringify({id:k,method,params}));setTimeout(()=>{if(wait[k]){delete wait[k];console.warn('超时',method);r({})}},15000)});
  await cmd('Page.enable');await cmd('Runtime.enable');
  await cmd('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  return{cmd,ev:async e=>(await cmd('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true})).result?.value}};
 return{tab,kill:()=>pr.kill()}}
const DESK={width:1440,height:900,deviceScaleFactor:1,mobile:false},PHONE={width:390,height:780,deviceScaleFactor:1,mobile:true};
const READY=`(async()=>{await Promise.race([Promise.all([document.fonts.ready,...[...document.images].filter(i=>i.offsetParent).map(i=>(i.loading='eager',i.decode().catch(()=>0)))]),new Promise(r=>setTimeout(r,11000))]);return 1})()`;
// 跳过每页开头的大标题，直接从真正的内容开始截
const BODY=`(()=>{const M=document.querySelector('main');if(!M)return null;const a=M.getBoundingClientRect(),h1=M.querySelector('h1');let top=a.top+scrollY;if(h1){let e=h1;while(e.parentElement!==M&&e.parentElement.getBoundingClientRect().height<520&&e.parentElement.getBoundingClientRect().height<a.height*.6)e=e.parentElement;top=e.getBoundingClientRect().bottom+scrollY;const nx=e.nextElementSibling;if(nx)top=Math.min(top,Math.max(e.getBoundingClientRect().top+h1.getBoundingClientRect().height,nx.getBoundingClientRect().top-24)+scrollY)}return JSON.stringify([top,a.bottom+scrollY-top])})()`;
const queue=[...jobs],meta={};let done=0;
async function worker(t){let j;while(j=queue.shift()){
 const dir=path.join(tmp,j.slug),zdir=path.join(tmp,'zip',j.slug);fs.mkdirSync(dir,{recursive:true});fs.mkdirSync(zdir,{recursive:true});
 const ex=spawnSync(process.platform==='win32'?'py':'python3',['-X','utf8',path.join(ROOT,'tools/check/export_local.py'),j.slug,zdir],{encoding:'utf8'});if(ex.status){console.error('× 导出失败',j.slug,ex.stderr);continue}
 const zip=['-html-site.zip','-site.zip'].map(e=>path.join(zdir,j.slug+e)).find(f=>fs.existsSync(f));
 if(spawnSync(tar,['-xf',zip,'-C',dir]).status){console.error('× 解压失败',j.slug);continue}
 const png=path.join(tmp,'png',j.slug);fs.mkdirSync(png,{recursive:true});const o={g:j.g,h:0,sec:{},pg:{}};let ok=true;
 const go=async p=>{await t.cmd('Page.navigate',{url:pathToFileURL(path.join(dir,p+'.html')).href});await sleep(500);await t.ev(READY)};
 // 贴在画面底部的横条拍长图时会落在图中间，先藏起来（封面和手机画面不藏）
 const bars=()=>t.ev(`[...document.querySelectorAll('body *')].forEach(e=>{if(getComputedStyle(e).position!=='fixed')return;const r=e.getBoundingClientRect();if(r.height&&r.height<160&&r.top>innerHeight/2)e.style.visibility='hidden'})`);
 const shot=async(name,y,h,w=1440,scale=SC)=>{const r=await t.cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y,width:w,height:h,scale}});if(!r.data){ok=false;return 0}const b=Buffer.from(r.data,'base64');fs.writeFileSync(path.join(png,name+'.png'),b);return b.length};
 // 封面太小表示还没画出来（正常的封面 PNG 至少 40KB），等一下再拍
 for(let k=0;k<4;k++){await go('index');await sleep(k*900);const bad=await t.ev(`[...document.images].filter(i=>i.offsetParent&&!i.naturalWidth).length`);if(await shot('cover',0,900)>30000&&!bad)break;if(k===3){ok=false;console.warn('封面空白或有图片没载入',j.slug,bad)}}
 await bars();o.h=Math.min(await t.ev(`Math.ceil(document.documentElement.scrollHeight)`),5200);for(let y=0,k=0;y<o.h;y+=1200,k++)await shot('full-'+k,y,Math.min(1200,o.h-y));
 const f=await t.ev(`(()=>{const f=[...document.querySelectorAll('footer')].filter(e=>e.offsetParent).pop();if(!f)return null;const r=f.getBoundingClientRect();return JSON.stringify([r.top+scrollY,r.height])})()`);
 if(f){const[y,h]=JSON.parse(f);if(h>80){o.sec.footer=Math.min(Math.round(h),1000);await shot('sec-footer',y,o.sec.footer)}}
 await t.cmd('Emulation.setDeviceMetricsOverride',PHONE);await sleep(400);await t.ev(`scrollTo(0,0);document.querySelectorAll('[style*="visibility: hidden"]').forEach(e=>{if(getComputedStyle(e).position==='fixed')e.style.visibility=''})`);await sleep(150);await shot('phone',0,780,390,300/390);await t.cmd('Emulation.setDeviceMetricsOverride',DESK);
 for(const[k,L]of Object.entries(SECTIONS)){const p=L.find(s=>fs.existsSync(path.join(dir,s+'.html')));if(!p)continue;await go(p);await bars();const r=await t.ev(BODY);if(!r)continue;const[y,h]=JSON.parse(r);if(h>260){o.sec[k]=Math.min(Math.round(h),1000);o.pg[k]=p;await shot('sec-'+k,y,o.sec[k])}}
 if(ok){meta[j.slug]=o;console.log(++done+'/'+jobs.length,j.slug)}else console.error('× 没拍完整，保留旧图',j.slug)}}
const N=Math.min(4,jobs.length),B=await Promise.all([...Array(N).keys()].map(launch));
await Promise.all(B.map(async b=>worker(await b.tab())));
B.forEach(b=>b.kill());
fs.writeFileSync(path.join(tmp,'meta.json'),JSON.stringify(meta));console.log('压缩中……');
const py=process.platform==='win32'?['py',['-X','utf8']]:['python3',[]],enc=spawnSync(py[0],[...py[1],path.join(ROOT,'tools/encode_page_images.py'),tmp,OUT,IDX],{stdio:'inherit'});
await sleep(800);try{fs.rmSync(tmp,{recursive:true,force:true,maxRetries:5})}catch{}
console.log('完成',done,'套');process.exit(done===jobs.length&&enc.status===0?0:1);
