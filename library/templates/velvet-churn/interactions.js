// 脚本放在页头，等内容载入才跑。所有东西只留在访客自己的浏览器，不寄出。
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const KEY='velvet-churn-box';
$$('.vc-n a').filter(a=>a.pathname===location.pathname&&!a.hash).forEach(a=>a.setAttribute('aria-current','page'));
const f=$('[data-vc-box]');if(!f)return;
const size=()=>$('[name=size]:checked',f),fl=$$('[name=flavour]',f),WORD={1:'Pick one flavour',3:'Pick three flavours',6:'Pick up to six flavours'};
const saved=load(KEY,null);
if(saved){$$('[name=size]',f).forEach(r=>r.checked=r.value===saved.size)}
let picked=saved?saved.picked:fl.filter(c=>c.checked).map(c=>c.value);
const draw=()=>{const s=size(),n=+s.dataset.n;picked=picked.slice(-n);fl.forEach(c=>c.checked=picked.includes(c.value));
 $('[data-vc-pick]',f).textContent=WORD[n];$('[data-vc-name]',f).textContent=s.value;
 const ul=$('[data-vc-lines]',f);ul.textContent='';const line=(a,b)=>{const li=document.createElement('li');li.innerHTML='<span></span><b></b>';li.firstChild.textContent=a;li.lastChild.textContent=b;ul.append(li)};
 // 口味少过瓶数时，平均分
 picked.forEach((v,i)=>line(v,Math.floor(n/picked.length)+(i<n%picked.length?1:0)));
 if(!picked.length)line('No flavour yet','–');line('Total','RM '+s.dataset.price);save(KEY,{size:s.value,picked})};
f.addEventListener('change',e=>{if(e.target.name==='flavour'){picked=picked.filter(v=>v!==e.target.value);if(e.target.checked)picked.push(e.target.value)}$('[data-vc-said]',f).textContent='';draw()});
f.addEventListener('submit',e=>{e.preventDefault();$('[data-vc-said]',f).textContent=picked.length?'Thank you. In a real shop your box would now be waiting at '+$('[name=shop]:checked',f).value+'.':'Pick at least one flavour first.'});
draw();
});
