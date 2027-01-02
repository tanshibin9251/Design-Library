// 脚本放在页头，等内容载入才跑。所有东西只留在访客自己的浏览器，不寄出。
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const KEY='kissa-showa-lang';
const set=v=>{document.documentElement.dataset.km=v;$$('[data-km-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kmLang===v));save(KEY,v)};
$$('[data-km-lang]').forEach(b=>b.addEventListener('click',()=>set(b.dataset.kmLang)));
set(load(KEY,'ja'));
$$('.km-n a,.km-mb a').filter(a=>a.pathname===location.pathname).forEach(a=>a.setAttribute('aria-current','page'));
});
