// 脚本放在页头，等内容载入才跑
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// 换成真的店时改这里：名字、每 100 克多少钱、今天每一条几公斤（网页里的价钱要一起改）
const FISH=[['東星斑',24,[1.2,.9,1.5]],['老虎斑',12.5,[1.5,1.2,1.8]],['紅雞',8.8,[1.25,1.25,1,.9]],['龍占',5.8,[1.1,.8]],['芝麻斑',11,[.7,.6,.8]],['杉斑',15.8,[1.3]],['紅哥里',9.2,[.9,1,.8,1.1]],['細鱗',6.4,[.8,.7,1]]];
const PART={head:['魚頭',.34],belly:['魚腩',.4444],bone:['魚骨',.132],tail:['魚尾',.16]};
const EXTRA={'prawn-l':['大頭蝦大隻一隻',40.5],'prawn-m':['大頭蝦中隻一隻',27],'prawn-s':['大頭蝦小隻一隻',16.2],bunga:['花蟹半公斤',39],nipah:['青蟹一公斤',98],lala:['啦啦一公斤',22],kerang:['血蚶一公斤',16],kupang:['青口一公斤',14],ambal:['竹蚌一公斤',26],sotong:['蘇東半公斤',31]};
const MENU=[{fish:0,w:0,way:'four',people:4,items:[['薑蔥啦啦一公斤',22],['炒青菜',18]]},{fish:1,w:0,way:'curry',people:6,items:[['甘香青蟹一公斤',98],['上湯啦啦一公斤',22],['炒青菜',18]]},{fish:2,w:0,qty:2,way:'two',people:10,items:[['黑椒青蟹兩公斤',196],['大頭蝦生麵，中隻五隻',135],['鹹蛋蘇東半公斤',31],['炒青菜兩盤',36]]}];
const WAY={parts:'只要幾個部位',four:'頭、腩、骨、尾分開煮',two:'分兩樣煮',steam:'整條清蒸',curry:'整條煮咖哩',later:'怎麼煮，到了再說'};
const NEED={four:1,two:.8},RICE=2,CLOSED=3,HOLD=15; // 分四样要一公斤以上；白饭一碗两块；3 是星期三；迟到留十五分钟
const TIMES=['6.00','6.30','7.00','7.30','8.00','8.30'],SEAT={jetty:'坐碼頭邊',house:'坐屋裡',cool:'坐冷氣房'};
const NUM='零一二三四五六七八九十'.split(''),n2=n=>n<11?NUM[n]:n<20?'十'+NUM[n-10]:NUM[n/10|0]+'十'+(n%10?NUM[n%10]:''),two=n=>n===2?'兩':n2(n),WD='日一二三四五六',rm=n=>n.toFixed(2);
const press=(b,on)=>b.setAttribute('aria-pressed',!!on),put=(n,t)=>$$(`[data-el="${n}"]`).forEach(x=>x.textContent=t);

// 选择会记在访客自己的浏览器，换页还在；名字和电话不记
let k={};try{k=JSON.parse(localStorage['wf-slip']||'{}')||{}}catch{}
const inn=(v,l,d)=>l.includes(v)?v:d,saved=FISH[k.fish]!==undefined;
const S={fish:saved?k.fish:0,w:0,qty:k.qty===2?2:1,way:inn(k.way,Object.keys(WAY),'four'),parts:Array.isArray(k.parts)?k.parts.filter(p=>PART[p]):[],people:inn(k.people,[2,3,4,5,6,8,10],4),time:inn(k.time,TIMES,'7.00'),seat:inn(k.seat,Object.keys(SEAT),'jetty'),add:Array.isArray(k.add)?k.add.filter(a=>EXTRA[a]):[],menu:MENU[k.menu]?k.menu:-1,iso:k.iso};
S.w=FISH[S.fish][2][k.w]?k.w:0;
const now=new Date(Date.now()+288e5),days=[];for(let i=now.getUTCHours()>=17?1:0;days.length<7;i++)days.push(new Date(now.getTime()+i*864e5));
const iso=d=>d.toISOString().slice(0,10);if(!days.some(d=>iso(d)===S.iso&&d.getUTCDay()!==CLOSED))S.iso=iso(days.find(d=>d.getUTCDay()===6));
$$('[data-el=days]').forEach(B=>{B.textContent='';days.forEach(d=>{const w=d.getUTCDay(),b=document.createElement('button'),s=document.createElement('small');b.type='button';b.className='wf-chip';s.textContent=w===CLOSED?WD[w]+'，休息':'星期'+WD[w];b.append(s,d.getUTCDate());b.disabled=w===CLOSED;b.dataset.set='iso:'+iso(d);B.append(b)})});

const kg=()=>FISH[S.fish][2][S.w],whole=()=>kg()*10*FISH[S.fish][1];
// 示范：今天的鱼不够重就不能分那么多样
const fix=()=>{const w=kg()*S.qty;if(S.way!=='parts')S.parts=[];else if(!S.parts.length)S.way='four';if(NEED[S.way]>w)S.way=w>=NEED.two?'two':'steam';if(S.seat==='cool'&&S.people<6)S.seat='jetty'};
const lines=()=>{const [name]=FISH[S.fish],L=[];
 if(S.way==='parts')S.parts.forEach(p=>L.push([name+PART[p][0],Math.round(whole()*PART[p][1]),()=>{S.parts=S.parts.filter(x=>x!==p)}]));
 else{L.push([S.qty===2?`${name}兩條，一共 ${kg()*2} 公斤`:`${name}一條，${kg()} 公斤`,whole()*S.qty]);L.push([WAY[S.way],0])}
 if(MENU[S.menu])MENU[S.menu].items.forEach(i=>L.push([...i,0]));
 S.add.forEach(a=>L.push([...EXTRA[a],()=>{S.add=S.add.filter(x=>x!==a)}]));
 L.push([`白飯${two(S.people)}碗`,S.people*RICE]);return L};
const clock=(t,m=0)=>{let [h,x]=t.split('.').map(Number);x+=m;return n2(h)+'點'+(x===30?'半':x?n2(x)+'分':'')};
const draw=()=>{fix();
 $$('[data-set]').forEach(b=>{const [a,v]=b.dataset.set.split(':');press(b,String(S[a])===v)});
 $$('[data-one]').forEach(x=>{const own=x.closest('.wf-hero')&&!$(`.wf-hero [data-one="${S.fish}"]`);x.hidden=own?x.dataset.one!=='0':+x.dataset.one!==S.fish});
 $$('[data-el=weights]').forEach(B=>{B.textContent='';FISH[S.fish][2].forEach((w,i)=>{const b=document.createElement('button');b.type='button';b.className='wf-chip';b.dataset.set='w:'+i;b.textContent=w+' 公斤';press(b,i===S.w);B.append(b)})});
 $$('[data-set^="way:"]').forEach(b=>{const v=b.dataset.set.slice(4);if(v==='parts')b.hidden=S.way!=='parts';b.disabled=NEED[v]>kg()*S.qty});
 $$('[data-set="seat:cool"]').forEach(b=>b.disabled=S.people<6);
 $$('[data-part]').forEach(b=>press(b,S.way==='parts'&&S.parts.includes(b.dataset.part)));
 $$('[data-add]').forEach(b=>{const on=S.add.includes(b.dataset.add);press(b,on);b.textContent=on?'已經加進留魚單':'加進留魚單'});
 $$('[data-set-menu]').forEach(b=>{const on=+b.dataset.setMenu===S.menu;press(b,on);b.textContent=on?'已經放進留魚單':'照這桌留'});
 const L=lines(),sum=L.reduce((s,l)=>s+l[1],0),d=new Date(S.iso+'T00:00:00Z');
 $$('[data-el=lines]').forEach(U=>{U.textContent='';L.forEach(([t,p,off])=>{const li=document.createElement('li'),a=document.createElement('span'),b=document.createElement(p?'b':'small');a.textContent=t;b.textContent=p?rm(p):'不另外收費';if(off){const x=document.createElement('button');x.type='button';x.textContent='不要';x.setAttribute('aria-label','不要'+t);x.onclick=()=>{off();draw();const c=U.closest('[data-slip]');c.tabIndex=-1;c.focus({preventScroll:true})};a.append(x)}li.append(a,b);U.append(li)})});
 put('total','RM '+rm(sum));
 $$('[data-el=when]').forEach(p=>{p.textContent='';p.append(`${n2(d.getUTCMonth()+1)}月${n2(d.getUTCDate())}日，星期${WD[d.getUTCDay()]}，晚上${clock(S.time)}。`,document.createElement('br'),`${two(S.people)}個人，${SEAT[S.seat]}。`)});
 put('hold',`到店才付錢。魚幫你留到${clock(S.time,HOLD)}，晚到請先打電話。`);
 const ps=S.way==='parts';$$('[data-el=sel]').forEach(p=>{p.classList.toggle('wf-on',ps);p.textContent=ps?`選了${S.parts.map(x=>PART[x][0]).join('、')}，一共 RM ${S.parts.reduce((s,x)=>s+Math.round(whole()*PART[x][1]),0)}。`:''});
 $$('[data-keep]').forEach(a=>a.textContent=ps?'留這幾個部位':'留這條魚給我');put('sent','');
 try{localStorage['wf-slip']=JSON.stringify(S)}catch{}};

document.addEventListener('click',e=>{const b=e.target.closest('[data-set],[data-part],[data-add],[data-set-menu],[data-way]');if(!b||b.disabled)return;const D=b.dataset;
 if(D.set){const i=D.set.indexOf(':'),a=D.set.slice(0,i),v=D.set.slice(i+1);if(a==='fish'){S.fish=+v;S.w=0;S.qty=1;S.parts=[];S.menu=-1;S.way='four'}else if(a==='w'){S.w=+v;S.qty=1}else if(a==='people')S.people=+v;else S[a]=v;if(a==='people'&&S.menu>=0)S.menu=-1,S.qty=1}
 else if(D.part){const p=D.part;S.menu=-1;S.qty=1;S.parts=S.parts.includes(p)?S.parts.filter(x=>x!==p):Object.keys(PART).filter(x=>x===p||S.parts.includes(x));S.way=S.parts.length?'parts':'four'}
 else if(D.add)S.add=S.add.includes(D.add)?S.add.filter(x=>x!==D.add):[...S.add,D.add];
 else if(D.setMenu){const i=+D.setMenu,m=MENU[i];Object.assign(S,{fish:m.fish,w:m.w,qty:m.qty||1,way:m.way,people:m.people,parts:[],add:[],menu:i})}
 else{S.way=D.way;S.parts=[]}
 const wasW=D.set&&D.set.startsWith('w:')&&b.closest('[data-el=weights]');draw();
 if(wasW)$(`[data-el=weights] [data-set="${D.set}"]`)?.focus();
 if(D.setMenu)b.closest('main,.wf')?.querySelector('[data-slip]').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
// 「今天的魚」没选过时先看龍占，跟页面原来写的一样
draw();if(!saved){$$('.wf-det [data-one]').forEach(x=>x.hidden=x.dataset.one!=='3');$$('.wf-bar [data-set]').forEach(b=>press(b,b.dataset.set==='fish:3'));$$('.wf-det a.wf-btn').forEach((a,i)=>a.addEventListener('click',()=>{if(S.fish!==i){S.fish=i;S.w=0;draw()}}));}
$$('[data-book]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const miss=['name','phone'].map(n=>f.elements[n]).find(x=>!x.value.trim());if(miss){put('sent',miss.name==='name'?'還沒寫名字。':'還沒寫電話。');miss.focus();return}put('sent','這是示範網站，資料沒有寄出去。真的網站會在這裡把留魚單交給店家。')}));

// 蒸几分钟：一公斤八分钟，每多两百克加一分钟
$$('[data-st]').forEach(b=>b.addEventListener('click',()=>{const m=Math.round(8+(b.dataset.st*1000-1000)/200);$$('[data-st]').forEach(x=>press(x,x===b));$$('[data-el=tl]').forEach(t=>{t.style.setProperty('--m',m);const T=$('.wf-ticks',t);T.textContent='';for(let i=0;i<m+2;i++){const x=document.createElement('i');x.style.setProperty('--t',i);T.append(x)}});put('m',m);put('m1',m+1)}));
// 从哪里来
const from=o=>{$$('[data-from]').forEach(b=>press(b,b.dataset.from===o));$$('[data-how]').forEach(x=>x.hidden=x.dataset.how!==o);$$('.wf-map [data-o]').forEach(x=>x.classList.toggle('wf-on',x.dataset.o===o))};
$$('[data-from]').forEach(b=>b.addEventListener('click',()=>from(b.dataset.from)));if($('[data-from]'))from('tp');

// 导航标出现在这一页（库的预览把所有页放在同一个文件里）
const here=()=>{const m=$('main.on[data-page]'),s=m?m.dataset.page:(location.pathname.split('/').pop()||'index').replace(/\.\w+$/,'');$$('[data-go]').forEach(a=>a.dataset.go===s?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))};here();
const mains=$$('main[data-page]');if(mains.length)new MutationObserver(here).observe(mains[0].parentNode,{subtree:true,attributes:true,attributeFilter:['class']});
const menu=$('.wf-menu');if(menu){addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;$('summary',menu).focus()}});$$('a',menu).forEach(a=>a.addEventListener('click',()=>menu.open=false))}
});
