// 脚本放在页头，等内容载入才跑
(run=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run())(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],out=(n,t)=>$$(`[data-o="${n}"]`).forEach(x=>{if(x.textContent!==t)x.textContent=t}),show=(n,on)=>$$(`[data-o="${n}"]`).forEach(x=>x.hidden=!on);
// 换成真的旅店时改这里
const DINNER=310,CLOSED=[1,2],MAX=6; // 一位晚餐的价钱；休息日，1 是星期一；网上最多订几位
const ROOMS={mill:['The Mill',860],rook:['The Rookery',740],bell:['The Bell',790],kitchen:['The Kitchen',620],attic:['The Attic',680]};
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return h};
const full=iso=>{const w=dow(iso);return w===5||w===6?hash(iso)%5<2:hash(iso)%9===0}; // 示范：哪几晚客满。上线前换成真的订位资料
const taken=(iso,r)=>!!r&&hash(iso+r)%5===0; // 示范：哪一间已经有人

const DAY='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '),MON='January February March April May June July August September October November December'.split(' '),NUM='no one two three four five six seven eight nine ten eleven twelve'.split(' ');
const at=iso=>new Date(iso+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10),dow=i=>at(i).getUTCDay(),plus=(i,n)=>iso(new Date(+at(i)+n*864e5)),today=iso(new Date(Date.now()+288e5)); // 马来西亚时间
const long=i=>{const d=at(i);return`${DAY[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`},rm=n=>'RM '+n.toLocaleString('en-MY'),cap=s=>s[0].toUpperCase()+s.slice(1),ppl=n=>n===1?'one person':NUM[n]+' people';
const nextMonth=(y=>y[1]===12?`${y[0]+1}-01`:`${y[0]}-${String(y[1]+1).padStart(2,'0')}`)(today.slice(0,7).split('-').map(Number)),inReach=i=>i>today&&i.slice(0,7)<=nextMonth;
const open=i=>inReach(i)&&!CLOSED.includes(dow(i))&&!full(i),nights=[];for(let i=plus(today,1);inReach(i);i=plus(i,1))if(open(i))nights.push(i);

// 选的晚上、人数、房间和不吃的会记在访客自己的浏览器，换页还在；名字和电话不记
let kept={};try{kept=JSON.parse(localStorage['auberge-noir']||'{}')||{}}catch{}
const first=r=>nights.find(i=>dow(i)===5&&i>=plus(today,5)&&!taken(i,r))||nights.find(i=>!taken(i,r))||nights[0];
const S={room:kept.room===''||ROOMS[kept.room]?kept.room:'mill',n:kept.n>=1&&kept.n<=MAX?kept.n:2,diet:Array.isArray(kept.diet)?kept.diet.filter(x=>$(`[data-diet="${x}"]`)||/^(meat|fish|dairy|gluten|nuts|alcohol)$/.test(x)):[],night:''};
S.night=open(kept.night||'')?kept.night:first(S.room);if(taken(S.night,S.room))S.room='';
let last=S.room||'mill',month=S.night.slice(0,7),gone='';
const save=()=>{try{localStorage['auberge-noir']=JSON.stringify(S)}catch{}},bill=r=>S.n*DINNER+(r?ROOMS[r][1]:0);
const setRoom=r=>{gone='';S.room=r;if(r){last=r;if(taken(S.night,r)){S.night=first(r);month=S.night.slice(0,7)}}draw()};
const setNight=i=>{gone='';S.night=i;month=i.slice(0,7);if(taken(i,S.room)){gone=S.room;S.room=''}draw()};

// 首页上下两条订位栏：同一份选择
const bars=$$('[data-bar]');
const fill=(sel,list,v)=>{const key=JSON.stringify(list);if(sel.dataset.key!==key){sel.dataset.key=key;sel.replaceChildren(...list.map(([a,b])=>new Option(b,a)))}sel.value=v};
bars.forEach(b=>b.addEventListener('change',e=>{const k=e.target.dataset.s,v=e.target.value;if(k==='night')setNight(v);if(k==='n'){S.n=+v;draw()}if(k==='what')setRoom(v)}));
const stay=()=>S.room||(taken(S.night,last)?Object.keys(ROOMS).find(r=>!taken(S.night,r))||'':last);

// 订位页的月历
const cal=$('[data-cal]');
function drawCal(){
 if(!cal)return;const focus=cal.contains(document.activeElement)&&document.activeElement.dataset.night,mon=m=>MON[+m.slice(5)-1],box=document.createElement('div'),top=document.createElement('div'),grid=document.createElement('div');
 top.className='an-mon';[today.slice(0,7),nextMonth].forEach(m=>{const b=document.createElement('button');b.type='button';b.dataset.month=m;b.textContent=mon(m)+' '+m.slice(0,4);b.setAttribute('aria-pressed',m===month);top.append(b)});
 grid.className='an-cal';['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(t=>{const s=document.createElement('span');s.textContent=t;grid.append(s)});
 for(let i=month+'-01',k=0;i.startsWith(month);i=plus(i,1),k++){const b=document.createElement('button'),s=document.createElement('small'),you=i===S.night,word=you?'You':i<=today?'Past':CLOSED.includes(dow(i))?'Closed':full(i)?'Full':'Free';
  b.type='button';b.dataset.night=i;b.textContent=+i.slice(8);s.textContent=word;b.append(s);b.disabled=!open(i);b.setAttribute('aria-pressed',you);b.setAttribute('aria-label',`${long(i)}, ${you?'your night':word.toLowerCase()}`);if(!k)b.style.gridColumnStart=(dow(i)+6)%7+1;grid.append(b)}
 box.append(top,grid);cal.replaceChildren(box);if(focus)$(`[data-night="${focus}"]`,cal)?.focus()}
cal?.addEventListener('click',e=>{const m=e.target.closest('[data-month]'),n=e.target.closest('[data-night]');if(m){month=m.dataset.month;drawCal();$(`[data-month="${month}"]`,cal).focus()}else if(n)setNight(n.dataset.night)});
const radios=$$('[name=room]'),food=$('[name=food]');
radios.forEach(r=>r.addEventListener('change',()=>setRoom(r.value)));
$$('[data-step]').forEach(b=>b.addEventListener('click',()=>{S.n=Math.min(MAX,Math.max(1,S.n+ +b.dataset.step));draw()}));
$$('[data-room]').forEach(a=>{if(a.matches('a'))a.addEventListener('click',()=>setRoom(a.dataset.room))});

function note(){const a=[];if(gone)a.push(`${ROOMS[gone][0]} is taken that night. Pick another, or come for dinner.`);if(S.room&&S.n>2)a.push('One room sleeps two of you. We’ll ring about the others.');const f=food?.value.trim();if(f)a.push(`We’ll tell the kitchen: ${f.replace(/[.\s]+$/,'')}.`);out('note',a.join(' '));show('note',a.length)}
function draw(){
 const r=S.room,w=long(S.night),list=nights.slice(0,16);if(!list.includes(S.night)){list.push(S.night);list.sort()}const alt=stay();
 bars.forEach(b=>{fill($('[data-s=night]',b),list.map(i=>[i,long(i)]),S.night);fill($('[data-s=n]',b),[1,2,3,4,5,6].map(n=>[n,cap(ppl(n))]),S.n);fill($('[data-s=what]',b),[...(alt?[[alt,`Dinner and a room, ${rm(bill(alt))}`]]:[]),['',`Dinner only, ${rm(bill(''))}`]],r)});
 out('night',w);out('people',ppl(S.n));out('what',`${r?'Dinner and a room':'Dinner only'}, ${rm(bill(r))}`);out('n',String(S.n));out('for','Dinner for '+NUM[S.n]);out('dinner',rm(S.n*DINNER));out('total',rm(bill(r)));
 if(r){out('room',ROOMS[r][0]+', one night');out('roomrm',rm(ROOMS[r][1]))}show('roomrow',r);show('incrow',r);
 const c=plus(S.night,-3);out('cancel',c>today?`Cancel free until ${long(c)}.`:'It is too close to cancel free.');out('sent','');
 radios.forEach(x=>{const no=taken(S.night,x.value),b=x.closest('label').querySelector('[data-rm]');x.checked=x.value===r;x.disabled=no;if(b)b.textContent=no?'Taken':'RM '+b.dataset.rm});
 $$('[data-step]').forEach(b=>b.disabled=b.dataset.step<0?S.n<=1:S.n>=MAX);drawCal();note();save()}
if(food){if(S.diet.length)food.value='No '+S.diet.join(', no ');food.addEventListener('input',note)}
const need=(names,at,msg,done)=>{const miss=names.map(n=>$(`[name=${n}]`)).filter(x=>{const bad=!x.value.trim();x.toggleAttribute('aria-invalid',false);if(bad)x.setAttribute('aria-invalid','true');return bad});if(miss.length){out(at,msg);miss[0].focus()}else out(at,done())};
$('[data-keep]')?.addEventListener('click',()=>need(['name','phone'],'sent','We need your name and a phone number first.',()=>`This is a sample page, so nothing was sent. On the real one, ${long(S.night)} would now be yours.`));
$('[data-ask]')?.addEventListener('click',()=>need(['date','tel'],'asked','Tell us which night, and a phone number to ring you on.',()=>'This is a sample page, so nothing was sent. On the real one, Marta would have your question now.'));
$$('.an-f[name]').forEach(x=>x.addEventListener('input',()=>x.removeAttribute('aria-invalid')));

// 房间的声音。波形是从每段录音量出来的
const src=$('[data-sounds]'),WAVE={kitchen:[10,9,9,71,10,9,9,9,9,10,9,44,19,9,9,9,9,10,9,45,12,9,9,9,9,9,31,14,9,9,9,10,9,9,56,14,9,9,9,9,10,9,17,9,9,10,10,22],mill:[46,51,48,49,65,56,62,57,52,52,58,39,51,49,58,47,72,50,44,68,49,57,38,63,53,50,49,52,60,41,41,49,51,67,58,92,70,50,55,71,38,37,51,44,52,49,44,59],rook:[3,14,38,33,68,42,74,33,70,59,42,72,88,47,46,75,56,52,50,30,43,44,34,61,69,41,43,82,51,33,46,31,44,48,41,60,39,60,44,29,43,48,39,43,27,53,65,41],attic:[53,54,49,54,56,58,61,64,70,61,71,72,70,73,60,66,56,62,62,57,69,71,70,70,67,64,53,55,64,52,47,48,45,39,38,36,37,40,47,46,42,41,45,44,42,37,34,32],bell:[57,58,55,67,50,75,62,57,49,47,62,42,72,54,87,46,67,53,74,34,76,40,99,47,54,42,63,52,51,46,72,53,49,52,73,44,45,64,67,54,41,65,62,84,46,61,65,54]};
const masks={};for(const k in WAVE){const top=Math.max(...WAVE[k]),low=Math.min(...WAVE[k]);masks[k]=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 192 26' preserveAspectRatio='none'>${WAVE[k].map((v,i)=>{const h=4+22*(v-low*.8)/(top-low*.8);return`<rect x='${i*4}' y='${((26-h)/2).toFixed(1)}' width='2' height='${h.toFixed(1)}'/>`}).join('')}</svg>`)}") 0 0/100% 100% no-repeat`}
const wave=(w,k)=>{w.dataset.wave=k;w.style.webkitMask=masks[k];w.style.mask=masks[k]};$$('[data-wave]').forEach(w=>wave(w,w.dataset.wave));
let sound=null,on='',fade=0;
const tick=()=>{if(!sound)return;const len=Number.isFinite(sound.duration)&&sound.duration>0?sound.duration:24,p=sound.currentTime%len/len*100; // 有些服务器不给长度，就当 24 秒
 $$('[data-wave]').forEach(w=>w.style.setProperty('--p',(w.dataset.wave===sound.room?p:0).toFixed(2)+'%'))};
const mark=()=>{$$('[data-play]').forEach(b=>{const k=b.dataset.play,y=k===on;b.setAttribute('aria-pressed',y);b.setAttribute('aria-label',`${y?'Stop':'Play'} the sound of ${ROOMS[k][0]}`)});tick()};
const stop=()=>{clearInterval(fade);sound?.pause();on='';mark()};
const play=k=>{if(!src)return;clearInterval(fade);if(sound?.room!==k){sound?.pause();sound=new Audio(src.getAttribute('data-'+k));sound.room=k;sound.loop=true;sound.addEventListener('timeupdate',tick)}
 const s=sound;s.volume=0;on=k;mark();let v=0;fade=setInterval(()=>{v=Math.min(1,v+.08);s.volume=v;if(v===1)clearInterval(fade)},50);s.play().catch(()=>{if(sound===s&&on===k)stop()})};
$$('[data-play]').forEach(b=>b.addEventListener('click',()=>on===b.dataset.play?stop():play(b.dataset.play)));
const picks=$$('[data-pick]');picks.forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.pick,st=$('[data-stage]');picks.forEach(x=>x.setAttribute('aria-pressed',x===b));$$('img',st).forEach(i=>i.classList.toggle('an-on',i.dataset.room===k));$('[data-play]',st).dataset.play=k;wave($('[data-wave]',st),k);out('heard',b.dataset.say);on===k?stop():play(k)}));

// 菜单：不吃什么，那道菜当场换
const courses=$$('.an-course li').map(li=>({li,h:$('h3',li),p:$('p',li),g:$('b',li),name:$('h3',li).textContent,desc:$('p',li).textContent,glass:$('b',li).textContent}));
function drawDiet(){
 let n=0;courses.forEach(c=>{const d=c.li.dataset,hit=(d.no||'').split(' ').some(x=>x&&S.diet.includes(x)),was=c.li.dataset.hit==='1';if(hit)n++;
  if(hit!==was){c.li.dataset.hit=hit?1:0;if(hit){const s=document.createElement('s'),e=document.createElement('em');s.textContent=c.name;e.textContent=d.alt;c.h.replaceChildren(s,' ',e)}else c.h.textContent=c.name;c.p.textContent=hit?d.altd:c.desc}
  c.g.textContent=S.diet.includes('alcohol')&&d.soft?d.soft:c.glass});
 $$('[data-diet]').forEach(b=>b.setAttribute('aria-pressed',S.diet.includes(b.dataset.diet)));
 const f=S.diet.filter(x=>x!=='alcohol'),a=[];if(n)a.push(`${cap(NUM[n])} ${n>1?'courses change':'course changes'}.`);else if(f.length)a.push(`There ${f[0]==='nuts'&&f.length===1?'are no nuts':'is none of that'} in tonight’s dinner, so nothing changes.`);if(S.diet.includes('alcohol'))a.push('The glasses are all without alcohol.');if(S.diet.length)a.push('We’ll remember this when you book.');out('diet',a.join(' '))}
$$('[data-diet]').forEach(b=>b.addEventListener('click',()=>{const d=b.dataset.diet;S.diet=S.diet.includes(d)?S.diet.filter(x=>x!==d):[...S.diet,d];if(food)food.value=S.diet.length?'No '+S.diet.join(', no '):'';drawDiet();note();save()}));
{let d=today;while(CLOSED.includes(dow(d)))d=plus(d,1);out('dayname',DAY[dow(d)])}

// 文章分类：首页点的分类带到文章页
const list=$$('.an-grid li');
const filter=k=>{let n=0;list.forEach(li=>{li.hidden=!!k&&li.dataset.c!==k;n+=!li.hidden});$('.an-grid')?.classList.toggle('an-cut',!!k);$$('[data-show]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.show===k));out('shown',`${cap(NUM[n]||'no')} articles`)};
$$('[data-show]').forEach(b=>b.addEventListener('click',()=>filter(b.dataset.show)));
$$('a[data-cat]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage['auberge-cat']=a.dataset.cat}catch{}if(list.length)filter(a.dataset.cat)}));
if(list.length){let c='';try{c=sessionStorage['auberge-cat']||'';delete sessionStorage['auberge-cat']}catch{}if($(`[data-show="${c}"]`)&&c)filter(c)}

// 包厢的十二张椅子。名字不存
const seats=$$('[data-seat]'),who=$('[data-f=who]'),diet=$('[data-f=diet]');
if(seats.length){const P=seats.map(b=>({who:b.textContent==='Free'?'':b.textContent,diet:''}));P[1].diet='Fish';P[3].diet='Meat';let cur=1;
 const WHERE=['By the window, where the post came in.','Far from the fire, near the bread.','In the middle, so nobody misses a story.','Close to the fire, next to the good talker.','Warm side. First to get the bread.','Head of the table, back to the fire.','By the window, with the best view of the gate.','Far from the fire, near the bread.','In the middle, opposite the speeches.','Close to the fire.','Warm side. Last to leave, usually.','Head of the table, back to the window.'];
 const eats=p=>{const d=p.diet.toLowerCase(),a=[];if(!p.who&&!d)return'Nobody here yet.';if(/fish|seafood|trout/.test(d))a.push('celeriac when the trout comes round');if(/meat|lamb|vegetarian|vegan/.test(d))a.push('stuffed cabbage while the others have lamb');if(/dairy|milk|butter|lactose|vegan/.test(d))a.push('mushrooms without the butter');if(/gluten|wheat|bread/.test(d))a.push('potato bread at seven');return a.length?`Will have ${a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0]}.`:d&&!/^(nothing|none|no)$/.test(d)?'We’ll ring you about that one.':'Eats everything.'};
 const paint=()=>{seats.forEach((b,i)=>{const p=P[i],t=p.who||'Free';if(b.textContent!==t)b.textContent=t;b.classList.toggle('an-sat',!!p.who);b.setAttribute('aria-pressed',i===cur);b.setAttribute('aria-label',`Chair ${NUM[i+1]}, ${p.who||'free'}${p.who&&p.diet?', doesn’t eat '+p.diet:''}`)});const n=P.filter(p=>p.who).length,f=12-n;out('chair','Chair '+NUM[cur+1]);out('eats',`${eats(P[cur])} ${WHERE[cur]}`);$('[data-empty]').disabled=!P[cur].who&&!P[cur].diet;
  out('seats',n===12?'All twelve seated. The price is the same for eight or twelve.':n<8?`${cap(NUM[n])} seated. The room is for eight to twelve.`:`${cap(NUM[n])} seated, ${NUM[f]} ${f>1?'chairs':'chair'} free. The price is the same for eight or twelve.`)};
 const pick=i=>{cur=i;who.value=P[i].who;diet.value=P[i].diet;paint()};
 seats.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));who.addEventListener('input',()=>{P[cur].who=who.value.trim();paint()});diet.addEventListener('input',()=>{P[cur].diet=diet.value.trim();paint()});
 $('[data-empty]').addEventListener('click',()=>{P[cur]={who:'',diet:''};pick(cur);who.focus()});pick(1)}

// 导航标出现在这一页（库的预览把所有页放在同一个文件里）；换页时声音停下
let page;const here=()=>{const m=$('main.on[data-page]'),s=m?m.dataset.page:(location.pathname.split('/').pop()||'index').replace(/\.\w+$/,'');if(s===page)return;page=s;if(on)stop();$$('.an-top [data-go]').forEach(a=>a.dataset.go===($('.an-en',m||document)?'journal':s)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))};here();
const mains=$$('main[data-page]');if(mains.length)new MutationObserver(here).observe(mains[0].parentNode,{subtree:true,attributes:true,attributeFilter:['class']});addEventListener('pagehide',()=>{if(on)stop()});
const menu=$('.an-mob');if(menu){addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;$('summary',menu).focus()}});$$('a',menu).forEach(a=>a.addEventListener('click',()=>menu.open=false));menu.addEventListener('toggle',()=>$('summary',menu).textContent=menu.open?'Close':'Menu')}
draw();drawDiet();
});
