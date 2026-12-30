// 脚本放在页头，等内容载入才跑
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,el=(r,n)=>$(`[data-el="${n}"]`,r);
// 换成真的店时改这里
const PLACES=['comptoir','salle','terrasse'],WHERE={salle:'in the salle',terrasse:'on the terrasse'},ESPRESSO=[9,13,16];
const TIMES={salle:['8.00','9.30','11.00','13.30','15.00','16.30'],terrasse:['8.00','9.30','11.00','15.00']};
const SEATS={salle:[2,2,2,2,4,4,2,2,4,2,6],terrasse:[2,2,4,2,4,2]}; // 每张桌子坐几个人，第一个是 1 号桌
const OPEN=7.5,CLOSE=18,CLOSED=1; // 马来西亚时间；1 是星期一
const DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MON='January February March April May June July August September October November December'.split(' ');
const NUM=['','one','two','three','four','five','six'];
const kl=()=>new Date(Date.now()+288e5),hour=t=>{const[a,b]=t.split('.');return +a+b/60},press=(b,on)=>b.setAttribute('aria-pressed',on);
const now=kl(),h=now.getUTCHours()+now.getUTCMinutes()/60,wd=now.getUTCDay();

// 选择会记在访客自己的浏览器，换页还在；名字和电话不记
let kept={};try{kept=JSON.parse(localStorage['cd-debout']||'{}')||{}}catch{}
const S={place:PLACES.includes(kept.place)?kept.place:'salle',people:kept.people>=1&&kept.people<=6?kept.people:2,time:kept.time??'11.00',day:0,table:0};
const days=[];for(let i=h>=16.5?1:0;days.length<6;i++){const d=new Date(now.getTime()+i*864e5);if(d.getUTCDay()!==CLOSED)days.push({d,iso:d.toISOString().slice(0,10),today:i===0})}
S.day=days.findIndex(x=>x.iso===kept.iso);if(S.day<0)S.day=Math.max(0,days.findIndex(x=>x.d.getUTCDay()===6));
const save=()=>{try{localStorage['cd-debout']=JSON.stringify({place:S.place,people:S.people,time:S.time,iso:days[S.day].iso})}catch{}};
const gone=t=>days[S.day].today&&hour(t)<=h;
$$('[data-open]').forEach(o=>o.textContent=wd===CLOSED?'Closed today, open tomorrow at 7.30':h<OPEN?'Open today from 7.30':h<CLOSE?'Open today until six':wd===0?'Closed now, open on Tuesday at 7.30':'Closed now, open tomorrow at 7.30');

// 订位：首页的小订位和订位页共用一份选择。订位页没有吧台，选了吧台就当店内
const books=$$('[data-bk]'),spot=b=>b.dataset.bk==='page'&&S.place==='comptoir'?'salle':S.place;
const chip=(txt,fn)=>{const b=document.createElement('button');b.type='button';b.className='cd-chip';b.textContent=txt;b.onclick=fn;return b};
books.forEach(B=>{
 days.forEach((x,i)=>el(B,'days').append(chip(DAY[x.d.getUTCDay()].slice(0,3)+' '+x.d.getUTCDate(),()=>{S.day=i;draw()})));
 $$('.cd-times',B).forEach(g=>TIMES[g.dataset.t].forEach(t=>g.append(chip(t,()=>{S.time=t;setPlace(g.dataset.t)}))));
 el(B,'less').onclick=()=>{S.people--;draw()};el(B,'more').onclick=()=>{S.people++;draw()};
 const f=el(B,'form');if(f)f.onsubmit=e=>{e.preventDefault();el(B,'sent').textContent='This is a sample page, so nothing has been sent. On the real site your table would go to the café here.'};
});
// 示范用：哪几张桌子已经有人，由日期和时间算出来，同一格每次都一样
const taken=(i,p)=>{let n=0;for(const c of days[S.day].iso+S.time+p+i)n=(n*31+c.charCodeAt(0))%9973;return n%4===0};
function draw(){
 books.forEach(B=>{
  const p=spot(B),x=days[S.day].d,name=DAY[x.getUTCDay()],bar=p==='comptoir';
  if(S.time&&(gone(S.time)||(!bar&&!TIMES[p].includes(S.time))))S.time='';
  B.dataset.in=p;
  $$('[data-el=days] button',B).forEach((b,i)=>press(b,i===S.day));
  $$('.cd-times',B).forEach(g=>$$('button',g).forEach(b=>{b.disabled=gone(b.textContent);press(b,g.dataset.t===p&&b.textContent===S.time)}));
  el(B,'n').textContent=S.people+(S.people===1?' person':' people');el(B,'less').disabled=S.people===1;el(B,'more').disabled=S.people===6;
  const when=`${name} ${x.getUTCDate()} ${MON[x.getUTCMonth()]}, ${S.time}`,sent=el(B,'sent');if(sent)sent.textContent='';
  if(B.dataset.bk==='page'){$$('.cd-chooser [data-set]',B).forEach(b=>press(b,b.dataset.set===p));tables(B,p,when);return}
  el(B,'title').textContent='Keep a chair for '+(days[S.day].today?'today':name);
  el(B,'sum').textContent=bar?'The counter is never booked. Walk in when we are open.':S.time?`${when}, a table for ${NUM[S.people]} ${WHERE[p]}`:`Choose a time ${WHERE[p]}`;
  el(B,'keep').hidden=bar||!S.time;el(B,'walk').hidden=!bar;
 });
 save();
}
function tables(B,p,when){
 const box=el(B,'tables'),list=SEATS[p],free=i=>S.time&&list[i]>=S.people&&!taken(i,p);
 if(S.table&&!free(S.table-1))S.table=0;
 const focus=box.contains(document.activeElement)?$$('.cd-tb',box).indexOf(document.activeElement):-1;
 box.replaceChildren(...list.map((n,i)=>{const b=document.createElement('button'),busy=S.time&&taken(i,p),small=n<S.people;b.type='button';b.className='cd-tb';b.disabled=!free(i);press(b,S.table===i+1);
  b.innerHTML=`<b>Table ${i+1}</b><span class="cd-s">${busy?'taken':small?'too small':'seats '+n}</span>`;b.onclick=()=>{S.table=i+1;draw()};return b}));
 if(focus>=0&&!box.children[focus].disabled)box.children[focus].focus();
 el(B,'tab-note').textContent=!S.time?'Choose a time first.':list.some((_,i)=>free(i))?(p==='salle'?'Tables 1 and 2 are in the window.':'Every chair faces the street.'):'Nothing is free for that many people. Try another time or place.';
 el(B,'sum').textContent=!S.time?'Choose a time '+WHERE[p]+'.':`${when}, ${S.table?`table ${S.table}`:'a table'} for ${NUM[S.people]} ${WHERE[p]}.`+(S.table?'':' Now choose the table.');
 el(B,'keep').disabled=!S.table;
}
function setPlace(p,say){
 S.place=p;const k=PLACES.indexOf(p);root.dataset.place=p;
 $$('[data-set]').forEach(b=>press(b,b.dataset.set===p));
 $$('[data-p]').forEach(e=>{const v=+e.dataset.p.split(',')[k];e.textContent=v?'RM '+v:'Seated only';const li=e.closest('.cd-trays li:not(.cd-aside)');if(li)li.classList.toggle('cd-off',!v)});
 if(say)$$('[data-say]').forEach(e=>e.textContent=`Prices are now for the ${p}. Espresso RM ${ESPRESSO[k]}.`);
 trays();draw();
}
// 自己配一盘
const forms=$$('[data-tray]');
function trays(){forms.forEach(form=>{
 const k=PLACES.indexOf(S.place),c=$$('input:checked',form),bar=!k,val=v=>+v.split(',')[k||1],low=s=>s[0].toLowerCase()+s.slice(1);
 $$('[data-o]',form).forEach(e=>e.textContent=val(e.dataset.o));
 const names=c.filter(i=>val(i.value)).map((i,n)=>n?low(i.dataset.n):i.dataset.n);
 el(form,'tray-sum').textContent=names.length>1?names.slice(0,-1).join(', ')+' and '+names.at(-1):names[0];
 el(form,'tray-rm').textContent=bar?'–':'RM '+c.reduce((a,i)=>a+val(i.value),0);
 el(form,'tray-note').textContent=bar?'The counter has no room for trays. Take a seat to see the price.':(k===1?'In the salle':'On the terrasse')+', water included.';
})}
forms.forEach(f=>{f.oninput=trays;f.onsubmit=e=>e.preventDefault()});
$$('[data-set]').forEach(b=>b.onclick=()=>setPlace(b.dataset.set,true));

$$('.cd-pastry').forEach(P=>{const picks=$$('.cd-pick',P),shots=$$('.cd-show img',P);
 const look=i=>{picks.forEach((b,j)=>press(b,i===j));shots.forEach((m,j)=>{m.classList.toggle('cd-on',i===j);i===j?m.removeAttribute('aria-hidden'):m.setAttribute('aria-hidden','true')})};
 picks.forEach((b,i)=>{b.onclick=()=>look(i);b.onpointerenter=e=>{if(e.pointerType==='mouse')look(i)}})});
$$(`.cd-hours [data-d="${wd}"]`).forEach(t=>t.classList.add('cd-now'));

// 导航标出现在这一页（库的预览把所有页放在同一个文件里）
const here=()=>{const m=$('main.on[data-page]'),s=m?m.dataset.page:(location.pathname.split('/').pop()||'index').replace(/\.\w+$/,'');$$('.cd-rail [data-go]').forEach(a=>a.dataset.go===s?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))};here();
const mains=$$('main[data-page]');if(mains.length)new MutationObserver(here).observe(mains[0].parentNode,{subtree:true,attributes:true,attributeFilter:['class']});
const menu=$('.cd-small');if(menu){addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;$('summary',menu).focus()}});$$('a',menu).forEach(a=>a.addEventListener('click',()=>menu.open=false))}
setPlace(S.place);
});
