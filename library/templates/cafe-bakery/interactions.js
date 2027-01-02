// 脚本放在页头，等内容载入才跑。所有东西只留在访客自己的浏览器，不寄出。
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const KEY='cafe-bakery-order';
const f=$('[data-cb-order]');
const count=()=>Object.values(load(KEY,{})).reduce((a,b)=>a+b,0);
const badge=()=>$$('[data-cb-bag]').forEach(b=>b.textContent=count());
const cur=$$('.cb-n a').find(a=>a.pathname===location.pathname&&!a.hash);cur&&cur.setAttribute('aria-current','page');
if(f){
 let bag=load(KEY,null);const boxes=$$('[name=bread]',f);
 if(!bag){bag={};boxes.filter(b=>b.checked).forEach(b=>bag[b.value]=1)}else boxes.forEach(b=>b.checked=!!bag[b.value]);
 const draw=()=>{
  const ul=$('[data-cb-lines]',f);ul.textContent='';let total=0;
  for(const b of boxes){const n=bag[b.value];if(!n)continue;const p=n*+b.dataset.price;total+=p;
   const li=document.createElement('li');li.innerHTML='<span></span><span class="cb-q"><button type="button" data-d="-1">−</button><b></b><button type="button" data-d="1">+</button></span><b></b>';
   li.children[0].textContent=b.value;li.querySelector('.cb-q b').textContent=n;li.lastChild.textContent='RM '+p;
   $$('button',li).forEach(q=>{q.setAttribute('aria-label',(q.dataset.d>0?'One more ':'One fewer ')+b.value);q.onclick=()=>{bag[b.value]=Math.max(0,Math.min(12,n+ +q.dataset.d));if(!bag[b.value]){delete bag[b.value];b.checked=false}draw()}});ul.append(li)}
  const li=document.createElement('li');li.innerHTML='<span></span><b data-cb-total></b>';li.firstChild.textContent=total?'Total':'Pick a bread to start';li.lastChild.textContent='RM '+total;ul.append(li);
  $('[data-cb-when]',f).textContent='Tomorrow, '+$('[name=time]:checked',f).value;save(KEY,bag);badge()};
 f.addEventListener('change',e=>{if(e.target.name==='bread'){if(e.target.checked)bag[e.target.value]=1;else delete bag[e.target.value]}$('[data-cb-said]',f).textContent='';draw()});
 f.addEventListener('submit',e=>{e.preventDefault();$('[data-cb-said]',f).textContent=Object.keys(bag).length?'Thank you. In a real shop we would now message you to confirm.':'Your order is empty. Pick a bread first.'});
 draw()}
badge();
});
