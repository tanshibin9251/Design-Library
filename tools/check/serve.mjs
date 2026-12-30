// 小型本机服务器，只给检查用。只开在 127.0.0.1，点开头的文件夹（.vscode 之类）一律不给看。
import http from 'http';import {spawn} from 'child_process';import fs from 'fs';import os from 'os';import path from 'path';import {fileURLToPath} from 'url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),PUB=process.argv.includes('--local')?path.join(process.env.LOCALAPPDATA||os.tmpdir(),'design-library-local'):path.join(ROOT,'public_html');
const T={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',svg:'image/svg+xml',webp:'image/webp',avif:'image/avif',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2',zip:'application/zip'};
export const serve=(dir,port=0)=>new Promise(ok=>{const s=http.createServer((q,r)=>{let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch{u='/x'}const f=path.normalize(path.join(dir,u.endsWith('/')?u+'index.html':u));
 if(!f.startsWith(path.normalize(dir))||/[\\/]\./.test(f.slice(dir.length))||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end('404')}
 r.writeHead(200,{'Content-Type':T[f.split('.').pop()]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r)});
 s.listen(port,'127.0.0.1',()=>ok({url:`http://127.0.0.1:${s.address().port}/`,close:()=>s.close()}))});
// 网站本身的首页是 PHP，所以用 php 开
export const servePhp=async(dir,port=9000+Math.floor(Math.random()*290))=>{const c=spawn('php',['-S','127.0.0.1:'+port,'-t',dir,path.join(ROOT,'tools/check/router.php')],{stdio:'ignore'});let dead='';c.on('error',e=>dead=e.message);c.on('exit',()=>dead||='php 停了，可能端口已经有人用');
 for(let i=0;i<40&&!dead;i++){await new Promise(r=>setTimeout(r,100));try{await fetch(`http://127.0.0.1:${port}/robots.txt`);break}catch{}}
 if(dead)throw new Error('开不了 php：'+dead);process.on('exit',()=>c.kill());return{url:`http://127.0.0.1:${port}/`,close:()=>c.kill()}};
// 单独运行：node tools/check/serve.mjs   开本地预览 http://127.0.0.1:8095/；加 --local 开本地版（先跑 build.py --local）
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log((await servePhp(PUB,+process.argv.slice(2).find(x=>+x)||8095)).url);
