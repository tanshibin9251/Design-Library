import {spawn} from 'child_process';
export const sl=ms=>new Promise(r=>setTimeout(r,ms));
export async function launch(P,dir){const pr=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required','--mute-audio','--remote-debugging-port='+P,'--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
 for(let i=0;i<60;i++){try{await fetch(`http://127.0.0.1:${P}/json`);break}catch{await sl(200)}}
 const tab=async()=>{const t=await(await fetch(`http://127.0.0.1:${P}/json/new?about:blank`,{method:'PUT'})).json();
  const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const w={},logs=[];
  ws.onmessage=m=>{const d=JSON.parse(m.data);if(w[d.id]){w[d.id](d.result||d);delete w[d.id]}else if(d.method==='Runtime.exceptionThrown')logs.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text)};
  const c=(method,params={})=>new Promise(r=>{const k=++id;w[k]=r;ws.send(JSON.stringify({id:k,method,params}));setTimeout(()=>{if(w[k]){delete w[k];logs.push('TIMEOUT '+method);r({})}},40000)});
  const ev=async e=>{const r=await c('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});return r.exceptionDetails?'ERR '+r.exceptionDetails.exception?.description:r.result?.value};
  await c('Page.enable');await c('Runtime.enable');return{c,ev,logs,close:()=>ws.close()}};
 return{tab,kill:()=>pr.kill()}}
