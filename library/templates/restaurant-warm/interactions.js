// 脚本放在页头，等内容载入才跑
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],out=(n,t)=>$$(`[data-o="${n}"]`).forEach(x=>{if(x.textContent!==t)x.textContent=t});
// 换成真的店时改这里
const OPEN=6.5,CLOSE=16,CLOSED=[1]; // 几点开、几点关（16 是下午四点）；休息日，1 是星期一
const PRICE={kopi:2.6,teh:2.6,cham:2.8},MILK={'':0,c:.2,o:-.4},KOSONG=-.2,ICE=.4; // 黑咖啡不加糖少两角；加奶的不减
const FULL=[['6','10.00'],['0','9.00'],['0','10.00']]; // 示范：星期几的哪个时间客满。上线前换成真的订位资料
const MON='January February March April May June July August September October November December'.split(' '),DAY='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');

// 马来西亚时间
const now=new Date(Date.now()+288e5),hour=now.getUTCHours()+now.getUTCMinutes()/60,wd=now.getUTCDay(),shut=d=>CLOSED.includes(d%7);
let next=1;while(shut(wd+next))next++;
const soon=next===1?'tomorrow':'on '+DAY[(wd+next)%7];
out('open',!shut(wd)&&hour<OPEN?'Opens today at 6.30 am':!shut(wd)&&hour<CLOSE?'Open today until 4 pm':shut(wd)?`Closed today, open ${soon}`:`Closed now, open ${soon}`);
$$('[data-d]').forEach(r=>{if(r.dataset.d.includes(wd))r.dataset.today=''});
const meal=hour<11?'breakfast':hour<15?'lunch':'drinks';$$('[data-jump]').forEach(a=>{if(a.dataset.jump===meal)a.dataset.now='';a.addEventListener('click',e=>{const to=$('#m-'+a.dataset.jump);if(!to)return;e.preventDefault();$$('[data-jump]').forEach(b=>b===a?b.dataset.now='':delete b.dataset.now);to.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})});

// 选的咖啡和点的单记在访客自己的浏览器；订位的名字和电话不记
let kept={};try{kept=JSON.parse(localStorage['ban-hock']||'{}')||{}}catch{}
const slip=(Array.isArray(kept.slip)?kept.slip:[]).filter(l=>l&&typeof l.say==='string'&&l.rm>0&&l.n>0&&l.n<100);
const save=()=>{try{localStorage['ban-hock']=JSON.stringify({kopi:kept.kopi,slip})}catch{}},rm=n=>'RM '+n.toFixed(2);
const make=$('[data-make]'),pick=n=>$(`[name="k-${n}"]:checked`,make).value,KEYS=['drink','milk','sugar','ice'];
const order=()=>{const d=pick('drink'),m=pick('milk'),s=pick('sugar'),i=pick('ice');
 const say=[d[0].toUpperCase()+d.slice(1),m.toUpperCase(),s,i].filter(Boolean).join(' ');
 const milk={'':'Condensed milk',c:'Evaporated milk',o:'No milk'}[m],sugar={'':m===''?'':'sugar as usual','siew tai':'less sugar',kosong:m===''?'no extra sugar':'no sugar'}[s];
 const what=[milk,sugar,i?'over ice':'hot'].filter(Boolean).join(', ')+'.'+(s==='kosong'&&m===''?' The milk itself is still sweet.':'');
 const rmv=Math.round((PRICE[d]+MILK[m]+(s==='kosong'&&m==='o'?KOSONG:0)+(i?ICE:0))*100)/100;
 return{say,what,rm:rmv,glass:i?(m==='o'?2:d==='kopi'?0:4):(d==='teh'&&m!=='o'?3:1)}};
function draw(){if(!make)return;const o=order();out('say',o.say);out('what',o.what);out('rm',rm(o.rm));$$('[data-glass]',make).forEach((g,i)=>g.hidden=i!==o.glass);kept.kopi=KEYS.map(pick).join()}
function setKopi(str){if(!make)return;const v=String(str||'').split(',');KEYS.forEach((k,i)=>{const r=$$(`[name="k-${k}"]`,make).find(r=>r.value===(v[i]||''));if(r)r.checked=true});draw()}
function drawSlip(){const box=$('[data-slip]');if(!box)return;const was=document.activeElement?.dataset?.q,ul=$('[data-lines]',box);ul.replaceChildren(...slip.map((l,i)=>{const li=document.createElement('li'),t=document.createElement('span'),q=document.createElement('div'),b=document.createElement('b'),n=document.createElement('span');t.className='bh-en';t.textContent=l.say;q.className='bh-qty';n.textContent=l.n;b.textContent=rm(l.rm*l.n);
 const key=(s,d,w)=>{const k=document.createElement('button');k.type='button';k.textContent=s;k.dataset.q=i+w;k.setAttribute('aria-label',`${w} ${l.say}`);k.onclick=()=>{l.n=Math.min(99,l.n+d);if(l.n<1)slip.splice(i,1);save();drawSlip()};return k};q.append(key('−',-1,'One less'),n,key('+',1,'One more'));li.append(t,q,b);return li}));
 box.hidden=!slip.length;out('sum',rm(slip.reduce((a,l)=>a+l.rm*l.n,0)));if(was)($(`[data-q="${was}"]`,box)||$('[data-q]',box)||$('[data-add]'))?.focus()}
if(make){if(kept.kopi)setKopi(kept.kopi);else draw();make.addEventListener('change',()=>{draw();save()});
 $('[data-add]').addEventListener('click',()=>{const o=order(),l=slip.find(l=>l.say===o.say);if(l)l.n=Math.min(99,l.n+1);else slip.push({say:o.say,rm:o.rm,n:1});save();drawSlip();const b=$('[data-add]');b.textContent='Added. One more?';clearTimeout(b.t);b.t=setTimeout(()=>b.textContent='Add to my order',1800)});drawSlip()}
// 首页和剪报里的咖啡牌：点了就带着这一杯去咖啡页
document.addEventListener('click',e=>{const a=e.target.closest('[data-kopi]');if(a){kept.kopi=a.dataset.kopi;save();setKopi(a.dataset.kopi)}},true);

// 手机首页先放四张，按了才全部出来
const all=$('[data-all]');if(all){const wall=$('#bh-wall');wall.dataset.less='';all.hidden=false;all.addEventListener('click',()=>{delete wall.dataset.less;all.hidden=true;const h=$$('h3',wall)[4];h.tabIndex=-1;h.focus({preventScroll:true})})}

// 剪报分类
const sort=$('[data-sort]');if(sort){sort.hidden=false;sort.addEventListener('click',e=>{const b=e.target.closest('[data-show]');if(!b)return;const k=b.dataset.show,w=$('.bh-board2');$$('[data-show]',sort).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-cat]',w).forEach(c=>c.hidden=!!k&&c.dataset.cat!==k);k?w.dataset.only=k:delete w.dataset.only})}

// 订位
const form=$('[data-book]');if(form){const box=$('[data-days]',form),later=$('[data-week]',form),S={week:0,day:''},iso=d=>d.toISOString().slice(0,10),day=n=>new Date(+now+n*864e5);
 const days=()=>Array.from({length:7},(_,i)=>day(1+S.week*7+i));
 const drawDays=()=>{const D=days();if(!D.some(d=>iso(d)===S.day))S.day=iso(D.find(d=>d.getUTCDay()===6));const ms=[...new Set(D.map(d=>MON[d.getUTCMonth()]))];out('month',`Which day, ${ms.join(' or ')} ${D[6].getUTCFullYear()}`);
  box.replaceChildren(...D.map(d=>{const l=document.createElement('label'),r=document.createElement('input'),s=document.createElement('small'),b=document.createElement('span');r.type='radio';r.name='day';r.value=iso(d);r.checked=iso(d)===S.day;r.disabled=shut(d.getUTCDay());r.setAttribute('aria-label',`${DAY[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}${r.disabled?', closed':''}`);s.textContent=DAY[d.getUTCDay()].slice(0,3);b.className='bh-en';b.textContent=d.getUTCDate();l.append(r,s,b);return l}));later.textContent=S.week?'Earlier days':'Later days';times()};
 const times=()=>{const w=String(new Date(S.day+'T00:00:00Z').getUTCDay());const T=$$('[name=time]',form);T.forEach(t=>{t.disabled=FULL.some(([a,b])=>a===w&&b===t.value);t.disabled?t.setAttribute('aria-label',t.value+', full'):t.removeAttribute('aria-label')});if(!T.some(t=>t.checked&&!t.disabled))T.find(t=>!t.disabled).checked=true};
 const few=()=>$$('[data-o=few]',form).forEach(x=>x.hidden=+form.people.value>3),sent=$('[data-o=sent]',form);
 later.hidden=false;later.addEventListener('click',()=>{S.week=+!S.week;S.day='';drawDays()});form.addEventListener('change',e=>{if(e.target.name==='day'){S.day=e.target.value;times()}few();sent.hidden=true});
 form.addEventListener('submit',e=>{e.preventDefault();const miss=['name','phone'].find(k=>!form[k].value.trim()),d=new Date(S.day+'T00:00:00Z');sent.hidden=false;if(miss){sent.textContent=miss==='name'?'Whose name should we write on the table?':'We need a phone number, so we can ring you back.';form[miss].focus();return}
  sent.textContent=`${DAY[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}, ${form.time.value}, ${form.people.value} people, ${form.seat.value.toLowerCase()}. This is a sample page, so nothing was sent. Ring 05 000 0000 to keep the table.`});
 drawDays();few()}

// 现在在哪一页；库的预览换页不会重新载入，所以点了再看一次
let page;const here=()=>{const m=$('main.on[data-page]'),s=m?m.dataset.page:(location.pathname.split('/').pop()||'index').replace(/\.\w+$/,'');if(s===page)return;page=s;const mob=$('.bh-mob');if(mob)mob.open=false;$$('.bh-top [data-go]').forEach(a=>a.dataset.go===($('.bh-page',m||document)?'notes':s)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))};here();
const mains=$$('main[data-page]');if(mains.length){const ob=new MutationObserver(here);mains.forEach(m=>ob.observe(m,{attributes:true,attributeFilter:['class']}))}
document.addEventListener('keydown',e=>{const m=$('.bh-mob[open]');if(e.key==='Escape'&&m){m.open=false;$('summary',m).focus()}});document.addEventListener('click',e=>{const m=$('.bh-mob[open]');if(m&&!m.contains(e.target))m.open=false});
});
