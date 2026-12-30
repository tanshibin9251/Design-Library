// 脚本放在页头，等内容载入才跑
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// 换成真的店时改这里
const PRICE=420,CLOSED=1,HOLIDAY=['01-01'],SES=['18:30','21:00'],LAST=20.5; // 星期一休息；元旦休息；当天晚上八点半以后就从下一天开始
const START_OFF=[4]; // 示范：第一次打开时先帮客人点掉车海老。真的店请改成 []
const NAME=['縞鯵','小肌','赤身','中トロ','車海老','雲丹','穴子'];
const SWAP={egg:['玉子','蛋裡加了山藥，烤得像蛋糕。放涼了才切'],octopus:['章魚','先揉過再慢慢煮，還是有一點彈'],clam:['煮蛤','煮好了泡在湯汁裡，再刷一點甜醬汁'],mushroom:['香菇','整朵烤過才握，菇的汁都還在'],anago:['穴子','煮軟的海鰻，比原來那一貫多上一次']};
const PREFER=['octopus','clam','anago','mushroom','egg','egg','mushroom'],SPARE=['egg','octopus','clam','mushroom'];
// 忌口：要换掉哪几贯、醤油要不要改成盐、能不能吃蛋
const DIET={ebi:{off:[4]},uni:{off:[5]},gluten:{salt:1},alcohol:{salt:1},egg:{noegg:1},raw:{off:[0,1,2,3,5]}};
// 示范空位：从今天算起每一个营业日，「18:30｜21:00」，数字是第几个位子（从 0 开始）
const FREE='|45,|,|6,1|,|016,2|456,06|,|,|,5|,0125|3456,124|056,0123|56,|1,|,45|6,0123456|012356,01456|0123456,2345|01234,6|01,|45,012|56,0123456|0123456,0123456|0123456,0123456|123456,0156|234,34|06,012356|0123456'.split(',').map(x=>x.split('|').map(y=>[...y].map(Number)));
const CN='零一二三四五六七'.split(''),WD='日一二三四五六',cnt=n=>n===2?'兩':CN[n],pad=n=>String(n).padStart(2,'0'),press=(b,on)=>b.setAttribute('aria-pressed',!!on),put=(n,t)=>$$(`[data-el="${n}"]`).forEach(x=>x.textContent=t);

// 日子用马来西亚时间算
const now=new Date(Date.now()+288e5),hour=now.getUTCHours()+now.getUTCMinutes()/60,iso=d=>d.toISOString().slice(0,10),day0=Date.parse(iso(now)),D=864e5;
const shut=d=>d.getUTCDay()===CLOSED||HOLIDAY.includes(iso(d).slice(5)),OPEN={};let nth=0;
for(let i=hour>=LAST?1:0;i<60;i++){const d=new Date(day0+i*D);if(!shut(d))OPEN[iso(d)]=FREE[nth++%FREE.length]}
const days=Object.keys(OPEN),has=k=>OPEN[k].some(v=>v.length),first=days.find(has);

// 选择会记在访客自己的浏览器，换页还在；名字和电话不记
let k={};try{k=JSON.parse(localStorage['sv-slip']||'{}')||{}}catch{}
const nums=(v,d)=>Array.isArray(v)?[...new Set(v)].filter(n=>Number.isInteger(n)&&n>=0&&n<7).sort():d;
const S={iso:OPEN[k.iso]&&has(k.iso)?k.iso:first,ses:k.ses===0?0:1,seats:nums(k.seats,[]),off:nums(k.off,START_OFF),diet:Array.isArray(k.diet)?k.diet.filter(d=>DIET[d]):[],last:Number.isInteger(k.last)?k.last:4,open:3};
const free=()=>OPEN[S.iso][S.ses];
const settle=()=>{if(!free().length)S.ses=1-S.ses;S.seats=S.seats.filter(s=>free().includes(s))};
const pair=()=>{const f=free();S.seats=(f.map((s,i)=>f[i+1]===s+1?[s,s+1]:0).find(Boolean)||f.slice(0,2))};
settle();if(!S.seats.length&&!k.iso)pair();

const flag=x=>S.diet.some(d=>DIET[d][x]),fromDiet=()=>S.diet.flatMap(d=>DIET[d].off||[]),off=()=>[...new Set([...S.off,...fromDiet()])].sort();
const swaps=()=>{const gone=off(),used=[],M={};gone.forEach(i=>{const ok=s=>!used.includes(s)&&!(s==='egg'&&flag('noegg'))&&!(s==='anago'&&gone.includes(6));const s=ok(PREFER[i])?PREFER[i]:SPARE.find(ok)||'mushroom';used.push(s);M[i]=s});return M};
const dname=key=>{const d=new Date(key+'T00:00Z');return {d,md:`${d.getUTCMonth()+1}月${d.getUTCDate()}日`,w:'星期'+WD[d.getUTCDay()],today:+d===day0}};
const note=t=>put('swapnote',t);

const calendar=()=>{const mon=day0-((new Date(day0).getUTCDay()+6)%7)*D;return Array.from({length:35},(_,i)=>{const d=new Date(mon+i*D),key=iso(d),v=OPEN[key],n=d.getUTCDate(),m=d.getUTCMonth()+1,head=`<b${!i||n===1?' class="sv-mn"':''}>${!i||n===1?m+'月':''}${n}</b>`;
 if(!v||!has(key))return `<button type="button" class="sv-day" disabled aria-label="${m}月${n}日，${v?'滿了':+d<day0||!shut(d)?'過了':'休息'}">${head}${v?bars(v):`<small>${+d<day0||!shut(d)?'過了':'休息'}</small>`}</button>`;
 return `<button type="button" class="sv-day" data-iso="${key}" aria-pressed="${key===S.iso}" aria-label="${m}月${n}日，星期${WD[d.getUTCDay()]}，${SES.map((s,j)=>s+(v[j].length?`還有${cnt(v[j].length)}個位`:'滿了')).join('，')}">${head}${bars(v)}</button>`}).join('')};
const bars=v=>v.map(r=>`<span>${NAME.map((_,s)=>`<i class="${r.includes(s)?'sv-t sv-t'+(s+1):'sv-no'}"></i>`).join('')}</span>`).join('');

const draw=()=>{const f=free(),x=dname(S.iso),M=swaps(),gone=Object.keys(M).map(Number),n=S.seats.length,when=x.today?'今晚':x.w;
 $$('[data-el=cal]').forEach(c=>c.innerHTML=calendar());
 $$('[data-el=days]').forEach(c=>{c.innerHTML=days.slice(0,6).map(q=>{const y=dname(q);return `<button type="button" class="sv-chip" data-iso="${q}" aria-pressed="${q===S.iso}"${has(q)?'':' disabled'}><b>${y.d.getUTCDate()}</b><small>${has(q)?y.w:'滿了'}</small></button>`}).join('')});
 $$('[data-ses]').forEach(b=>{const j=+b.dataset.ses,v=OPEN[S.iso][j];b.textContent=SES[j]+(v.length?`，剩${cnt(v.length)}個`:'，坐滿了');b.disabled=!v.length;press(b,j===S.ses)});
 $$('[data-seat]').forEach(b=>{const s=+b.dataset.seat,ok=f.includes(s);b.disabled=!ok;press(b,S.seats.includes(s));$('i',b).className=ok?'sv-t sv-t'+(s+1):'';b.setAttribute('aria-label',`第${CN[s+1]}個位子${ok?'':'，有人了'}`)});
 $$('[data-el=mini]').forEach(c=>[...c.children].forEach((i,s)=>i.className=f.includes(s)?'sv-t sv-t'+(s+1):'sv-no'));
 const o=OPEN[S.iso][1-S.ses].length;
 put('left',`${x.today?'今晚':x.md+' '+x.w} ${SES[S.ses]} 還有${cnt(f.length)}個位`);put('other',`亮著的是空位，${SES[1-S.ses]} 那場${o?`還有${cnt(o)}個`:'坐滿了'}。`);put('cta',n?`訂這${cnt(n)}個位`:'去選位子');put('sit',`${n?`選${cnt(n)}個位`:'選好位子'}，`);put('sit2',`${when}就可以坐下來。`);
 put('date',`${x.md}，${x.w}`);put('time',SES[S.ses]+' 那一場');put('seats',n?S.seats.map(s=>'第'+CN[s+1]).join('、')+`個，${cnt(n)}個位`:'還沒選');put('math',n?`RM ${PRICE} × ${n}`:'一位 RM '+PRICE);put('total','RM '+(n*PRICE).toLocaleString('en'));put('keep',n?`留這${cnt(n)}個位`:'先選位子');
 const L=[...gone.map(i=>`${NAME[i]}，換成${SWAP[M[i]][0]}`),...flag('salt')?['醬油改成鹽']:[],...flag('noegg')?['不能吃蛋']:[]];$$('[data-el=off]').forEach(c=>{c.textContent='';(L.length?L:['都可以吃']).forEach((t,i)=>{if(i)c.append(document.createElement('br'));c.append(t)})});
 $$('[data-off]').forEach(b=>{const i=+b.dataset.off;press(b,M[i]);const u=$('.sv-in .sv-up',b);if(u&&M[i])u.textContent=SWAP[M[i]][0]});
 put('gone',gone.length?`你點掉了${gone.length>3?cnt(gone.length)+'貫':gone.map(i=>NAME[i]).join('、')}`:'七貫都吃');$$('[data-back]').forEach(b=>b.hidden=!L.length);
 const p=gone.includes(S.last)?S.last:gone[0],sw=p===undefined?'egg':M[p],shown=p??4;
 $$('[data-el=lost]').forEach(c=>{c.classList.toggle('sv-stay',p===undefined);$('.sv-t',c).className='sv-t sv-t'+(shown+1);$('.sv-up',c).textContent=NAME[shown].replace('ー','')});
 $$('[data-photo]').forEach(i=>i.hidden=i.dataset.photo!==sw);put('swh',p===undefined?'可以換玉子':'換成'+SWAP[sw][0]);put('swp',SWAP[sw][1]+(p===undefined?'。點掉哪一貫，這裡就換成別的。':`，一樣排在第${CN[p+1]}貫。`));
 $$('[data-was]').forEach(q=>{const i=+q.dataset.was;q.hidden=!M[i];if(M[i])q.textContent=`你點掉了這一貫，換成${SWAP[M[i]][0]}。`});
 $$('[data-diet]').forEach(b=>press(b,S.diet.includes(b.dataset.diet)));put('dietsay',L.length?'單上已經寫好：'+L.join('；')+'。':'到了才想起來也可以說，只是不一定有東西換。');
 try{localStorage['sv-slip']=JSON.stringify({iso:S.iso,ses:S.ses,seats:S.seats,off:S.off,diet:S.diet,last:S.last})}catch{}};

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;note('');
 if(d.f!==undefined)return fan(+d.f);
 if(d.iso){const n=S.seats.length||2;S.iso=d.iso;settle();const v=free();if(S.seats.length<n)S.seats=n===2?(pair(),S.seats):v.slice(0,n);draw();return $$(`[data-iso="${d.iso}"]`).find(q=>q.offsetParent)?.focus()}
 if(d.ses!==undefined){const n=S.seats.length||2;S.ses=+d.ses;S.seats=free().slice(0,n);if(n===2)pair();return draw()}
 if(d.seat!==undefined){const s=+d.seat;S.seats=S.seats.includes(s)?S.seats.filter(q=>q!==s):[...S.seats,s].sort();return draw()}
 const keep={off:S.off,diet:S.diet,last:S.last};
 if(d.off!==undefined){const i=+d.off;if(off().includes(i)){const D2=S.diet.filter(q=>(DIET[q].off||[]).includes(i));S.off=[...new Set([...S.off,...D2.flatMap(q=>DIET[q].off)])].filter(q=>q!==i);S.diet=S.diet.filter(q=>!D2.includes(q))}else{S.off=[...S.off,i];S.last=i}}
 else if(d.diet){const w=S.diet.includes(d.diet),o=DIET[d.diet].off||[];S.diet=w?S.diet.filter(q=>q!==d.diet):[...S.diet,d.diet];if(w)S.off=S.off.filter(q=>!o.includes(q));else if(o.length)S.last=o[0]}
 else if(d.back!==undefined){S.off=[];S.diet=[]}else return;
 if(off().length>5){Object.assign(S,keep);return note('最多換五貫。再多的話，請先打電話和師傅商量。')}
 draw()});

// 首页：点一条颜色，打开那一贯
const fan=i=>$$('.sv-fan').forEach(F=>$$('.sv-f',F).forEach((x,j)=>{x.classList.toggle('sv-on',j===i);$('button',x).setAttribute('aria-expanded',j===i)}));
$$('.sv-fan').forEach(F=>{const fit=()=>F.style.setProperty('--open',F.clientWidth*3.73/9.73+'px');fit();addEventListener('resize',fit)});

// 十二个月：框住现在这个月
const mo=now.getUTCMonth();$$('.sv-year').forEach(y=>{y.style.setProperty('--mo',mo);$$('.sv-mo span',y).forEach((s,i)=>s.classList.toggle('sv-now',i===mo+1))});

$$('[data-book]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!S.seats.length)return put('sent','還沒選位子。');const miss=['name','phone'].map(n=>f.elements[n]).find(x=>!x.value.trim());if(miss){put('sent',miss.name==='name'?'還沒寫名字。':'還沒寫電話。');miss.focus();return}put('sent','這是示範網站，資料沒有寄出去。真的網站會在這裡把單子交給店家。')}));
draw();

// 门口那盏灯上的店名：照片里灯在哪里（横、直，占照片几成），照片被裁多少就跟着移
const LAMP=[.267,.33];
const lamp=()=>$$('[data-lamp]').forEach(b=>{const i=$('img',b.parentNode),W=i.clientWidth,H=i.clientHeight;if(!i.naturalWidth||!W)return;const z=Math.max(W/i.naturalWidth,H/i.naturalHeight),w=i.naturalWidth*z,h=i.naturalHeight*z;b.style.left=(W-w)/2+w*LAMP[0]+'px';b.style.top=(H-h)/2+h*LAMP[1]+'px';b.style.fontSize=w*.036+'px'});
$$('[data-lamp]').forEach(b=>{const i=$('img',b.parentNode);i.addEventListener('load',lamp);new ResizeObserver(lamp).observe(b.parentNode)});lamp();

// 导航标出现在这一页（库的预览把所有页放在同一个文件里）
const here=()=>{const m=$('main.on[data-page]'),s=m?m.dataset.page:(location.pathname.split('/').pop()||'index').replace(/\.\w+$/,'');$$('[data-go]').forEach(a=>a.dataset.go===s?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))};here();
const mains=$$('main[data-page]');if(mains.length)new MutationObserver(here).observe(mains[0].parentNode,{subtree:true,attributes:true,attributeFilter:['class']});
const menu=$('.sv-menu');if(menu){addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;$('summary',menu).focus()}});$$('a',menu).forEach(a=>a.addEventListener('click',()=>menu.open=false))}
});
