/* Hap Lok Lau: one table shared by every page. Preview and exported files use the same code. Nothing is sent. */
(function(){
 'use strict';
 var U='https://images.unsplash.com/photo-',D=[{"id":"cucumber","en":"Smashed cucumber","zh":"拍黄瓜","c":"cold","rm":14,"p":"1788537330018-5bdc6ae1ff4c","r":"76,1068,1539,1552","k":0.86},{"id":"soup","en":"Sweetcorn and prawn soup","zh":"玉米虾仁羹","c":"soup","rm":32,"p":"1707013533606-62919aa3aa29","r":"1724,270,978,953"},{"id":"greens","en":"Garlic pea shoots","zh":"蒜蓉豆苗","c":"greens","rm":22,"p":"1780375578105-e4c938ce2c38","r":"580,1766,890,728","k":0.97},{"id":"celery","en":"Celery with roast pork","zh":"芹菜炒烧肉","c":"greens","rm":24,"p":"1780375578105-e4c938ce2c38","r":"2406,1989,822,728","k":0.95},{"id":"mapo","en":"Mapo tofu","zh":"麻婆豆腐","c":"fish","rm":22,"p":"1788537330018-5bdc6ae1ff4c","r":"1603,210,2302,2277","hot":1},{"id":"fish","en":"Sweet and sour fish","zh":"糖醋鱼片","c":"fish","rm":38,"p":"1537516803400-bf9d09ae3d2f","r":"6,1603,3841,3409"},{"id":"fishhead","en":"Chopped chilli fish head","zh":"剁椒鱼头","c":"fish","rm":58,"p":"1561282664-b780e60a3e7f","r":"1454,480,4728,4374","k":1.06,"hot":1},{"id":"pepperpork","en":"Twice-cooked pork","zh":"回锅肉","c":"wok","rm":28,"p":"1780375578105-e4c938ce2c38","r":"40,1267,876,674","k":0.96,"hot":1},{"id":"braised","en":"Black bean pork belly","zh":"豆豉红烧肉","c":"wok","rm":34,"p":"1780375578105-e4c938ce2c38","r":"1422,1908,998,836","k":0.97},{"id":"saltpork","en":"Sweet and sour pork","zh":"糖醋里脊","c":"wok","rm":28,"p":"1780375578105-e4c938ce2c38","r":"195,654,795,566","k":0.96},{"id":"chilli","en":"Chilli chicken","zh":"辣子鸡","c":"wok","rm":30,"p":"1704409043347-fb32f0b6bdcb","r":"2846,0,1559,1315","k":0.95,"hot":1,"cool":1},{"id":"duck","en":"Roast duck and char siu rice","zh":"烧鸭叉烧饭","c":"roast","rm":24,"p":"1785899578127-f3883106c735","r":"293,0,2833,2711","k":0.98,"one":1},{"id":"chicken","en":"Two-chicken rice","zh":"双拼鸡饭","c":"roast","rm":22,"p":"1785899578127-f3883106c735","r":"1451,2738,2820,2929","k":0.98,"one":1},{"id":"jade","en":"Jade dumplings","zh":"翡翠饺","c":"basket","rm":18,"p":"1707013533606-62919aa3aa29","r":"545,721,1191,1153","k":0.94,"one":1},{"id":"crystal","en":"Four-colour dumplings","zh":"四喜蒸饺","c":"basket","rm":18,"p":"1707013533606-62919aa3aa29","r":"1680,1329,990,1041","k":0.9,"one":1},{"id":"buns","en":"Soup dumplings","zh":"小笼包","c":"basket","rm":20,"p":"1704409043347-fb32f0b6bdcb","r":"1982,1446,1784,1784","k":0.95,"one":1,"cool":1},{"id":"noodles","en":"Wok-fried flat noodles","zh":"干炒河粉","c":"noodles","rm":20,"p":"1704409043347-fb32f0b6bdcb","r":"3888,2320,1690,1615","k":0.96,"cool":1},{"id":"tarts","en":"Egg tarts","zh":"葡式蛋挞","c":"sweet","rm":15,"p":"1637273483570-10e72651892e","r":"202,1418,3021,3021","k":0.86,"one":1}],SETS={"2":["greens","fish","mapo"],"4":["greens","fish","buns","braised","cucumber"],"6":["greens","fish","jade","saltpork","soup","cucumber","fishhead"],"8":["greens","fish","buns","braised","cucumber","mapo","jade","soup"],"10":["greens","fish","jade","braised","cucumber","mapo","buns","celery","saltpork","fishhead"]},KEY='hl-table-v1',S={n:6,ids:SETS[6].slice()},MAX=10;
 var by={};D.forEach(function(d){by[d.id]=d});
 var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 function load(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&v.n>=1&&v.n<=12&&Array.isArray(v.ids)){S.n=v.n|0;S.ids=v.ids.filter(function(x,i,a){return by[x]&&a.indexOf(x)===i}).slice(0,MAX)}}catch(e){}}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
 function size(){return S.n<=4?['small',1]:S.n<=7?['medium',1.5]:['large',2]}
 function cost(d){return Math.round(d.rm*(d.one?1:size()[1]))}
 function sum(){return S.ids.reduce(function(a,x){return a+cost(by[x])},0)}
 function pic(d,w){return '<img'+(d.cool?' class="cool"':'')+' src="'+U+d.p+'?rect='+d.r+'&w='+w+'&h='+w+'&fit=scale&auto=format&q=75" alt="" draggable="false">'}
 /* plates keep clear of each other: the ring shrinks its plates as it fills up */
 function place(n){var c=n>6?1:0,m=n-c,s=Math.sin(Math.PI/Math.max(m,2)),d=Math.min(24,58*s/(1+s)),R=n===1?0:29.2-d/2,o=[];for(var i=0;i<m;i++)o.push([360/m*i,R,d*.97]);if(c)o.push([0,0,Math.min(22,2*(R-d/2)*.95)]);return o}
 function draw(el,fresh){
  var seats=el.querySelector('.tb-s'),box=el.querySelector('.tb-d'),h='';
  if(seats.childElementCount!==S.n){for(var i=0;i<S.n;i++)h+='<i style="--t:'+(360/S.n*i).toFixed(1)+'deg;animation-delay:'+i*25+'ms"></i>';seats.innerHTML=h}
  var P=place(S.ids.length),old={};[].forEach.call(box.children,function(c){old[c.dataset.id]=c});
  S.ids.forEach(function(id,i){var d=by[id],p=old[id];delete old[id];if(!p){p=document.createElement('span');p.className='pl'+(fresh?'':' new');p.dataset.id=id;p.innerHTML='<span>'+d.zh+pic(d,320)+'</span>';box.appendChild(p)}
   p.style.setProperty('--t',P[i][0].toFixed(1)+'deg');p.style.setProperty('--r',P[i][1].toFixed(2));p.style.setProperty('--s',(P[i][2]*(d.k||1)).toFixed(2))});
  for(var k in old)old[k].remove();
  el.setAttribute('aria-label','Round table for '+S.n+', seen from above, with '+S.ids.map(function(x){return by[x].en}).join(', ')+'. Left and right arrow keys turn it.');
 }
 function advice(){
  var n=S.n,c=S.ids.length,D2=S.ids.map(function(x){return by[x]}),hot=D2.filter(function(d){return d.hot}).length,has=function(k){return D2.some(function(d){return d.c===k})},a=[];
  if(!c)return ['The table is empty. Start with something green and something to share.'];
  if(c>=MAX)a.push('Ten plates is all the turntable holds.');
  if(c<Math.min(n,8)){var m=Math.min(n,8)-c;a.push('For '+n+(n===1?' person':' people')+' we would add '+(m===1?'one more dish.':m+' more dishes.'))}
  else if(c>n+3)a.push('That is a lot of food for '+n+'. We can pack what is left.');
  if(!has('greens'))a.push('Nothing green yet.');
  if(hot>2)a.push(hot+' of these are spicy.');
  if(n>=8&&!has('soup'))a.push('Big tables usually start with soup.');
  if(!a.length)a.push('Good table. Enough to share, not too much to carry home.');return a}
 function render(fresh){
  var q=function(s){return [].slice.call(document.querySelectorAll(s))},t=sum(),sz=size()[0];
  q('[data-hl-table]').forEach(function(e){draw(e,fresh)});
  q('[data-hl-list]').forEach(function(e){var edit=e.dataset.hlList==='edit';e.innerHTML=S.ids.length?S.ids.map(function(x){var d=by[x];return '<li><span class="hl-pt">'+pic(d,100)+'</span><b>'+d.en+'<span class="hl-zh" lang="zh">'+d.zh+'</span></b><em>RM '+cost(d)+'</em>'+(edit?'<button type="button" data-hl-off="'+x+'" aria-label="Take off '+d.en+'">Take off</button>':'')+'</li>'}).join(''):'<li>No dishes yet.</li>'});
  q('[data-hl-total]').forEach(function(e){e.textContent='RM '+t});
  q('[data-hl-each]').forEach(function(e){e.textContent=S.ids.length?'About RM '+Math.round(t/S.n)+' each, '+sz+' plates':''});
  q('[data-hl-n]').forEach(function(e){e.textContent=S.n});q('[data-hl-count]').forEach(function(e){e.textContent=S.ids.length+(S.ids.length===1?' dish':' dishes')});
  q('[data-hl-people]').forEach(function(e){if(document.activeElement!==e)e.value=S.n});
  q('[data-hl-size]').forEach(function(e){e.checked=+e.value===S.n});
  q('[data-hl-say]').forEach(function(e){var h=advice().map(function(x){return '<li>'+x+'</li>'}).join('');if(e.innerHTML!==h)e.innerHTML=h});
  q('[data-hl-add]').forEach(function(e){var on=S.ids.indexOf(e.dataset.hlAdd)>=0;e.setAttribute('aria-pressed',on);e.querySelector('span').textContent=on?'On the table':'Add'});
  q('[data-hl-step]').forEach(function(e){e.disabled=e.dataset.hlStep<0?S.n<=1:S.n>=12});
 }
 function set(f){f();save();render()}
 function toggle(id){var i=S.ids.indexOf(id);if(i>=0)S.ids.splice(i,1);else if(S.ids.length<MAX)S.ids.push(id)}
 /* turn the table by hand */
 function spin(el){
  var a=0,v=0,last=null,raf=0,at=0;
  function put(){el.style.setProperty('--a',a.toFixed(2)+'deg')}
  function ang(e){var r=el.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
  function run(){raf=0;if(last!==null)return;a+=v;v*=.955;put();if(Math.abs(v)>.03)raf=requestAnimationFrame(run)}
  function kick(x){v=x;if(calm){a+=x*18;v=0;put();return}if(!raf)raf=requestAnimationFrame(run)}
  el.addEventListener('pointerdown',function(e){if(e.button)return;last=ang(e);at=e.timeStamp;v=0;el.setPointerCapture(e.pointerId);el.classList.add('drag')});
  el.addEventListener('pointermove',function(e){if(last===null)return;var n=ang(e),d=n-last;if(d>180)d-=360;if(d<-180)d+=360;a+=d;v=v*.5+d/Math.max(6,e.timeStamp-at)*16*.5;last=n;at=e.timeStamp;put()});
  function up(){if(last===null)return;last=null;el.classList.remove('drag');v=Math.max(-14,Math.min(14,v));if(calm)v=0;else kick(v)}
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();kick(e.key==='ArrowRight'?2.2:-2.2)}});
  /* one small turn when it first comes into view, so people see that it moves */
  if(!calm&&window.IntersectionObserver){var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){o.disconnect();kick(2.6)}},{threshold:.4});o.observe(el)}
 }
 /* the menu opens like a book; "Show as a list" gives the plain pages */
 function book(B){
  var W=B.closest('[data-hl-book]'),nav=W.querySelector('.bk-n'),P=[].slice.call(B.children),one=null,at=0,leaf=[],tabs=[],flat=false,lt=W.querySelector('[data-hl-flat]');
  P.forEach(function(p,i){if(!p.dataset.tab)return;var b=document.createElement('button');b.type='button';b.textContent=p.dataset.tab;b.onclick=function(){go(one?i:Math.ceil(i/2))};nav.insertBefore(b,lt);tabs.push([b,i])});
  function clear(){leaf.forEach(function(l){while(l.firstChild)B.appendChild(l.firstChild)});leaf.forEach(function(l){l.remove()});leaf=[];P.forEach(function(p){B.appendChild(p);p.classList.remove('bk');p.inert=false;p.removeAttribute('aria-hidden')})}
  function build(){if(flat||!W.clientWidth)return;var o=W.clientWidth<980;if(o===one&&leaf.length)return;var pg=one===null?0:one?at:Math.max(0,at*2-1);one=o;clear();W.classList.add('bk-on');W.classList.toggle('bk-one',o);
   for(var i=0;i<P.length;i+=o?1:2){var f=document.createElement('div');f.className='bk-f';f.appendChild(P[i]);if(!o){P[i+1].classList.add('bk');f.appendChild(P[i+1])}B.appendChild(f);leaf.push(f);(function(n){f.addEventListener('click',function(e){if(e.target.closest('button,a'))return;go(at>n?n:n+1)})})(leaf.length-1)}
   at=o?pg:Math.ceil(pg/2);paint(at)}
  function paint(prev){var n=leaf.length;leaf.forEach(function(l,i){var t=i<at,mv=i>=Math.min(prev,at)&&i<Math.max(prev,at);l.classList.toggle('t',t);l.style.zIndex=mv?n*2-Math.abs(i-(at>prev?prev:prev-1)):t?i+1:n-i;clearTimeout(l.z);if(mv)l.z=setTimeout(function(){l.style.zIndex=t?i+1:n-i},1000)});
   B.classList.toggle('shut',!one&&at===0);B.classList.toggle('end',!one&&at===n);
   P.forEach(function(p,i){var see=one?i===at:i===at*2||i===at*2-1;p.inert=!see;p.setAttribute('aria-hidden',!see)});
   var c=0;tabs.forEach(function(t,k){if(t[1]<=(one?at:at*2))c=k});tabs.forEach(function(t,k){if(k===c)t[0].setAttribute('aria-current','true');else t[0].removeAttribute('aria-current')})}
  function go(n){n=Math.max(0,Math.min(one?P.length-1:P.length/2,n));if(n===at)return;var p=at;at=n;paint(p)}
  lt.addEventListener('click',function(){flat=!flat;lt.textContent=flat?'Show as a book':'Show as a list';if(flat){clear();W.classList.remove('bk-on','bk-one');B.classList.remove('shut','end')}else{at=0;one=null;build()}tabs.forEach(function(t){t[0].hidden=flat})});
  W.addEventListener('keydown',function(e){if(flat||e.target.closest('input,select'))return;if(e.key==='ArrowRight'){go(at+1);e.preventDefault()}if(e.key==='ArrowLeft'){go(at-1);e.preventDefault()}});
  if(window.ResizeObserver)new ResizeObserver(build).observe(W);else addEventListener('resize',build);build();
 }
 function open(){var d=new Date(),h=d.getHours()+d.getMinutes()/60,tue=d.getDay()===2,o=!tue&&(h>=11&&h<15||h>=17.5&&h<22.5);[].forEach.call(document.querySelectorAll('[data-hl-open]'),function(e){e.textContent=tue?'Closed on Tuesdays':o?(h<15?'Open until 3:00 pm':'Open until 10:30 pm'):h<11?'Opens at 11:00 am':h<17.5?'Opens again at 5:30 pm':'Closed for tonight'})}
 function start(){
  /* a plate without its photo shows the Chinese name instead of a broken picture */
  function gone(i){if(i.closest&&i.closest('.pl,.hl-pt'))i.remove()}
  document.addEventListener('error',function(e){if(e.target.tagName==='IMG')gone(e.target)},true);[].forEach.call(document.images,function(i){if(i.complete&&i.src&&!i.naturalWidth&&i.loading!=='lazy')gone(i)});
  load();render(true);open();
  [].forEach.call(document.querySelectorAll('[data-hl-table]'),spin);[].forEach.call(document.querySelectorAll('.bk-b'),book);
  document.addEventListener('click',function(e){var t;
   if(t=e.target.closest('[data-hl-add]'))set(function(){toggle(t.dataset.hlAdd)});
   else if(t=e.target.closest('[data-hl-off]')){var L=t.closest('[data-hl-list]');set(function(){toggle(t.dataset.hlOff)});var b=L.querySelector('button');if(b)b.focus()}
   else if(t=e.target.closest('[data-hl-step]'))set(function(){S.n=Math.max(1,Math.min(12,S.n+ +t.dataset.hlStep))});
   else if(t=e.target.closest('[data-hl-set]'))set(function(){S.n=+t.dataset.hlSet;S.ids=SETS[S.n].slice()});
   else if(t=e.target.closest('[data-hl-clear]'))set(function(){S.ids=[]});
   else if(t=e.target.closest('[data-hl-cat]')){var k=t.dataset.hlCat,W=t.closest('[data-hl-shelf]');[].forEach.call(W.querySelectorAll('[data-hl-cat]'),function(b){b.setAttribute('aria-pressed',b===t)});[].forEach.call(W.querySelectorAll('[data-c]'),function(c){c.hidden=k!=='all'&&c.dataset.c!==k})}
   var m=document.querySelector('.hl-m[open]');if(m&&(!e.target.closest('.hl-m')||e.target.closest('.hl-m a')))m.open=false});
  document.addEventListener('change',function(e){if(e.target.matches('[data-hl-size]'))set(function(){S.n=+e.target.value;S.ids=SETS[S.n].slice()});else if(e.target.matches('[data-hl-people]'))set(function(){S.n=Math.max(1,Math.min(12,Math.round(+e.target.value)||1));e.target.value=S.n})});
  document.addEventListener('keydown',function(e){var m=document.querySelector('.hl-m[open]');if(e.key==='Escape'&&m){m.open=false;m.querySelector('summary').focus()}});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
