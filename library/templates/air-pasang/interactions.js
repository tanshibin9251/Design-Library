/* Air Pasang: the wall of prices that opens into a scale, the slip, the ruler, the price board, the crab, the tide, the boss's table and the wharf plan.
   F = seafood (name, RM per 100 g, length of one kilo in cm, smallest and largest weight in 100 g), COOK = cooking and its charge, R = dishes that are not weighed.
   The slip stays in this browser. The forms are demonstrations: nothing is sent. */
(function(){
 'use strict';
 var F={"siakap":{"n":"金目鱸","p":6.8,"cm":43,"min":4,"max":30,"t":"fish"},"harimau":{"n":"龍虎斑","p":12.5,"cm":39,"min":5,"max":30,"t":"fish"},"merah":{"n":"紅雞","p":8.8,"cm":41,"min":5,"max":30,"t":"fish"},"tenggiri":{"n":"馬鮫","p":5.9,"cm":55,"min":8,"max":40,"t":"fish"},"kerapu":{"n":"石斑","p":14,"cm":39,"min":5,"max":30,"t":"fish"},"ketam":{"n":"肉蟹","p":9.8,"cm":0,"min":4,"max":30,"t":"crab"},"udang":{"n":"明蝦","p":8.5,"cm":0,"min":2,"max":20,"t":"prawn"},"sotong":{"n":"蘇東","p":6.2,"cm":0,"min":2,"max":20,"t":"cut"},"lala":{"n":"蛤蜊","p":2.4,"cm":0,"min":3,"max":20,"t":"cut"}},
 COOK=[["清蒸",0],["油炸",0],["三味",6],["甘香",8],["咖哩",10]],
 R=[["炒番薯葉","峇拉煎，火很大",14],["蒸水蛋","滑，給小孩拌飯",9],["福建炒","黑的，豬油渣不能少",12],["魚頭豆腐","湯熬到白",18],["炸蘇東圈","配自己做的辣椒醬",22],["白飯","任添",2],["酸柑水","少甜也可以",5],["椰子","冰過，整粒開",8]];
 var d=document,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mem={};
 function one(s,h){return (h||d).querySelector(s)}function all(s,h){return [].slice.call((h||d).querySelectorAll(s))}
 function get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}}
 function put(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
 function near(a,b,c){return Math.max(a,Math.min(b,c))}
 function press(L,b){L.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
 function cnum(n){return n<=10?['','一','兩','三','四','五','六','七','八','九','十'][n]:n}
 /* the boss composes a table: fixed things first, then as many kinds of seafood as the money allows, then bigger pieces */
 function boss(n,b,no){
  var P=function(k){return F[k].p},t=n*b,fix=[{r:no.hot?3:0,q:Math.ceil(n/5)}];if(no.kid)fix.push({r:1,q:Math.ceil(n/5)});fix.push({r:5,q:n});
  var fx=fix.reduce(function(a,x){return a+R[x.r][2]*x.q},0),L=[{k:b>=80?'harimau':'siakap',c:0,w:1.3}];
  if(!no.crab&&b>=50)L.push({k:'ketam',c:no.hot?0:3,w:1.6});if(!no.shell&&n>2)L.push({k:'udang',c:0,w:.7});L.push({k:'sotong',c:1,w:.6});if(n>4)L.push({k:'tenggiri',c:no.hot?1:4,w:1.1});if(!no.shell)L.push({k:'lala',c:0,w:1});
  var cost=function(l,s){return l.reduce(function(a,x){return a+Math.max(F[x.k].min,Math.floor(x.w*n*s))*P(x.k)+COOK[x.c][1]},0)},m=L.length;while(m>1&&cost(L.slice(0,m),.75)>t-fx)m--;
  var U=L.slice(0,m),s=1.6;while(s>.3&&cost(U,s)>t-fx)s-=.02;
  var out=U.map(function(x){return {k:x.k,c:x.c,g:Math.max(F[x.k].min,Math.floor(x.w*n*s))}}).concat(fix);
  return {l:out,t:out.reduce(function(a,x){return a+price(x)},0)}}
 function price(x){return x.k?x.g*F[x.k].p+COOK[x.c][1]:R[x.r][2]*x.q}
 function money(v){return 'RM '+v.toFixed(2).replace(/\.00$/,'')}
 function column(x,i){return '<li style="--i:'+i+'"><b>'+(x.k?COOK[x.c][0]+F[x.k].n:R[x.r][0])+'</b><span>'+(x.k?(x.g/10).toFixed(1)+' <i>公斤</i>':'×'+x.q)+'<br>'+price(x).toFixed(2).replace(/\.00$/,'').replace(/(\..+)$/,'<s>$1</s>')+'</span></li>'}
 function says(n,b,v){var left=n*b-v;return left<0?'這個預算真的很緊，最少也要這樣。'+(b<50?'每人加十塊，就可以多一樣。':''):v<n*b*.7?'你說 '+money(n*b)+'，其實這樣就吃飽了，每人 '+money(Math.round(v/n*100)/100)+'。不用花完。':'你說 '+money(n*b)+'，用了這樣，每人 '+money(Math.round(v/n*100)/100)+'。剩下的買椰子。'}

 /* ---- the slip: l = lines ({k fish, g x100 g, c cooking} or {r side dish, q}), n = people */
 var S=get('ap-slip');if(!S||!S.l)S={l:[],n:2};S.l=S.l.filter(function(x){return x.k?F[x.k]&&COOK[x.c]&&x.g>0:R[x.r]&&x.q>0});
 function save(){put('ap-slip',S);draw()}
 function name(x){return x.k?F[x.k].n+' '+(x.g/10).toFixed(1)+' 公斤，'+COOK[x.c][0]:R[x.r][0]+(x.q>1?' ×'+x.q:'')}
 function draw(){
  var t=S.l.reduce(function(a,x){return a+price(x)},0);
  all('[data-ap-n]').forEach(function(e){e.textContent=S.l.length;e.parentNode.setAttribute('aria-label','你的單，'+S.l.length+' 樣')});
  all('[data-ap-lines]').forEach(function(u){if(!u.hasAttribute('data-e'))u.setAttribute('data-e',u.innerHTML);u.innerHTML=S.l.length?S.l.map(function(x,i){return '<li><span>'+name(x)+'</span><span>'+money(price(x))+'</span><button type="button" data-ap-x="'+i+'" aria-label="劃掉 '+name(x)+'">✕</button></li>'}).join(''):u.getAttribute('data-e')});
  all('[data-ap-total]').forEach(function(e){e.textContent=money(t)});all('[data-ap-people]').forEach(function(e){e.textContent=S.n});all('[data-ap-share]').forEach(function(e){e.textContent=money(Math.ceil(t/S.n*100)/100)});
  all('[data-ap-rice]').forEach(function(b){var i=+b.getAttribute('data-ap-rice'),x=S.l.filter(function(l){return !l.k&&l.r===i})[0],e=one('[data-in]',b);b.setAttribute('aria-pressed',!!x);if(e){e.hidden=!x&&e.closest('.ap-add')!==null;e.textContent=x?' 寫了 '+x.q+' 份':''}})}
 function side(i,q){var x=S.l.filter(function(l){return !l.k&&l.r===i})[0];if(x)x.q=Math.min(30,x.q+q);else S.l.push({r:i,q:q})}
 /* ---- the wall: a strip opens into a scale */
 var openOn=null;
 function wall(){var w=one('[data-ap-wall]');if(!w)return;var L=all('[data-ap-fish]',w);
  function show(e){L.forEach(function(x){var on=x===e,f=one('.face',x);if(f.tagName!=='BUTTON')return;x.classList.toggle('on',on);f.setAttribute('aria-expanded',on);f.tabIndex=on?-1:0;if(on)all('.pic img',x).forEach(function(i){i.loading='eager'})});
   if(e){one('input',e).focus({preventScroll:true});if(innerWidth<=1000)setTimeout(function(){var y=e.getBoundingClientRect().top+scrollY-64;scrollTo({top:y,behavior:calm?'auto':'smooth'})},400)}}
  L.forEach(function(e){var k=e.getAttribute('data-ap-fish'),f=F[k],r=one('input',e);if(!r)return;var g=+r.value,c=+one('.cook [aria-pressed=true]',e).getAttribute('data-c');
   function set(v){g=near(f.min,f.max,v);r.value=g;var kg=g/10,eat=Math.max(1,Math.round(g*100/(f.t==='fish'?330:f.t==='crab'?500:220)));
    one('[data-kg]',e).textContent=kg.toFixed(1)+' kg';one('[data-pay]',e).innerHTML='<i>RM</i>'+(g*f.p+COOK[c][1]).toFixed(2);one('.pic',e).style.setProperty('--z',(.5+.5*Math.cbrt(g/f.max)).toFixed(3));
    one('[data-est]',e).textContent='大約 '+(f.cm?Math.round(f.cm*Math.cbrt(kg))+' 公分長，夠 ':f.t==='crab'?Math.max(1,Math.round(g/4))+' 隻，夠 ':f.t==='prawn'?Math.round(g*100/45)+' 隻，夠 ':'夠 ')+eat+' 個人分'}
   e._set=set;set(g);one('.face',e).onclick=function(){show(e)};one('.x',e).onclick=function(){show(null);one('.face',e).focus()};r.oninput=function(){set(+r.value)};
   all('[data-d]',e).forEach(function(b){b.onclick=function(){set(g+ +b.getAttribute('data-d'))}});all('[data-c]',e).forEach(function(b){b.onclick=function(){c=+b.getAttribute('data-c');press(all('[data-c]',e),b);set(g)}});
   one('[data-put]',e).onclick=function(){S.l.push({k:k,g:g,c:c});save();show(null);one('.face',e).focus({preventScroll:true})}});
  d.addEventListener('keydown',function(v){if(v.key==='Escape'&&one('.on',w)){var e=one('.on',w);show(null);one('.face',e).focus({preventScroll:true})}});
  openOn=function(k,g){var e=one('[data-ap-fish="'+k+'"]',w);if(!e||!e._set)return;if(g)e._set(g);show(e)};
  if(window.IntersectionObserver)new IntersectionObserver(function(q){var p=get('ap-weigh');if(p&&q[q.length-1].isIntersecting){put('ap-weigh',null);setTimeout(function(){openOn(p)},350)}}).observe(w)}
 /* ---- the ruler on the first page: the fish stays, the centimetres change */
 function long(){var h=one('[data-ap-long]');if(!h)return;var r=one('input',h),v=one('.rule svg',h),im=one('.fish>img',h);
  function go(){var g=+r.value,cm=F.tenggiri.cm*Math.cbrt(g/10),w=im.clientWidth,H=v.parentNode.clientHeight,x0=im.getBoundingClientRect().left-h.getBoundingClientRect().left,end=h.clientWidth-x0,p='',t='',i,x;if(!w)return;
   one('[data-cm]',h).textContent=Math.round(cm)+' cm';one('[data-t]',h).textContent=(g/10).toFixed(1)+' 公斤分'+cnum(Math.max(1,Math.round(g/3.3)))+'個人';
   for(i=0;(x=i/cm*w)<=end;i++){p+='M'+x.toFixed(1)+' 0V'+(H*(i%10?i%5?.24:.4:.56)).toFixed(1);if(i%10===0&&i&&x<end-40)t+='<text x="'+(x+5).toFixed(1)+'" y="'+(H*.88).toFixed(1)+'" font-size="'+(H*.44).toFixed(1)+'">'+i+'</text>'}
   v.style.left=x0+'px';v.style.width=end+'px';v.innerHTML='<path d="'+p+'" stroke="#14110f" stroke-width="2" fill="none"/><path d="M'+w+' 0V'+H+'" stroke="#d5122b" stroke-width="5"/><g fill="#14110f" font-family="Dela Gothic One">'+t+'</g>'}
  r.oninput=go;if(window.ResizeObserver)new ResizeObserver(go).observe(h);else addEventListener('resize',go);im.addEventListener('load',go);go();
  one('[data-ap-take]',h).onclick=function(){scrollTo({top:0,behavior:calm?'auto':'smooth'});openOn&&openOn('tenggiri',+r.value)}}
 /* ---- the price board */
 function board(){var h=one('[data-ap-board]');if(!h)return;var u=one('.ap-rows',h),K=all('[data-k]',h),s=one('[data-sort]',h);
  K.forEach(function(b){b.onclick=function(){press(K,b);var k=b.getAttribute('data-k');all('[data-ap-row]',h).forEach(function(r){var no=k!==''&&r.getAttribute('data-f').indexOf(k)<0;r.classList.toggle('no',no)})}});
  s.onclick=function(){var on=s.getAttribute('aria-pressed')!=='true';s.setAttribute('aria-pressed',on);var L=all('[data-ap-row]',u),P=L.map(function(e){return e.getBoundingClientRect().top}),a=on?'data-p':'data-o';L.slice().sort(function(x,y){return x.getAttribute(a)-y.getAttribute(a)}).forEach(function(e){u.appendChild(e)});
   if(!calm)L.forEach(function(e,i){var y=P[i]-e.getBoundingClientRect().top;if(y&&e.animate)e.animate([{transform:'translateY('+y+'px)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'})})}}
 /* ---- steaming minutes: 9 for a kilo, thicker fish take longer but not in proportion */
 function steam(){var h=one('[data-ap-steam]');if(!h)return;var r=one('input',h);r.oninput=function(){var g=+r.value;one('[data-min]',h).innerHTML=Math.round(9*Math.pow(g/10,.6))+'<small>分鐘</small>';one('[data-t]',h).textContent=(g===10?'一':(g/10).toFixed(1)+' ')+'公斤的魚'}}
 /* ---- taking the crab apart */
 function crab(){var h=one('[data-ap-crab]');if(!h)return;var B=all('.cb button',h),L=all('ol li',h),c=one('.cb',h),n=-1;
  function go(i){n=i;B.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});if(i<0){c.style.transform='';c.style.setProperty('--s',1);return}
   L.forEach(function(l,j){l.classList.toggle('on',j===i)});var b=B[i],s=+b.getAttribute('data-s');c.style.setProperty('--s',s);c.style.transform='translate('+((50-b.getAttribute('data-x'))*s*.8).toFixed(1)+'%,'+((50-b.getAttribute('data-y'))*s*.8).toFixed(1)+'%) scale('+s+')'}
  B.forEach(function(b,i){b.onclick=function(){go(i)}});one('[data-next]',h).onclick=function(){go((n+1)%B.length)};one('[data-whole]',h).onclick=function(){go(-1)}}
 function week(){all('[data-ap-week]').forEach(function(h){var L=all('.dy',h);L.forEach(function(y){one('button',y).onclick=function(){L.forEach(function(x){x.classList.toggle('on',x===y);one('button',x).setAttribute('aria-expanded',x===y)})}})})}
 /* ---- let the boss compose */
 function feast(){var h=one('[data-ap-feast]');if(!h)return;var n=6,b=70,no={},now;
  function go(){now=boss(n,b,no);one('[data-ppl]',h).textContent=n;one('[data-bud]',h).textContent=b;one('[data-ap-table]').innerHTML=now.l.map(column).join('');one('[data-ap-tt]').textContent=money(now.t);one('[data-ap-ts]').textContent=says(n,b,now.t)}
  all('[data-n]',h).forEach(function(e){e.onclick=function(){n=near(2,30,n+ +e.getAttribute('data-n'));go()}});all('[data-b]',h).forEach(function(e){e.onclick=function(){b=near(30,200,b+ +e.getAttribute('data-b'));go()}});
  all('[data-o]',h).forEach(function(e){e.onclick=function(){var k=e.getAttribute('data-o');no[k]=!no[k];e.setAttribute('aria-pressed',!!no[k]);go()}});
  var t=one('[data-ap-takeall]');t.onclick=function(){if(!now)go();now.l.forEach(function(x){if(x.k)S.l.push({k:x.k,g:x.g,c:x.c});else side(x.r,x.q)});S.n=n;save();t.textContent='寫好了，共 '+S.l.length+' 樣';setTimeout(function(){t.textContent='整桌寫上單'},2600)}}
 /* ---- tables on the wharf */
 function seat(){var h=one('[data-ap-seat]');if(!h)return;var T=all('.tb',h),s=one('[name=table]',h),p=one('[name=people]',h),q=one('[name=date]',h),w=one('[data-w]',h),w0=w.innerHTML;
  function go(){var n=+p.value||1,v=s.value,t=T.filter(function(e){return e.getAttribute('data-t')===v})[0],m='';T.forEach(function(e){e.setAttribute('aria-pressed',e===t);e.classList.toggle('sm',+e.getAttribute('data-s')<n)});
   if(q.value&&new Date(q.value+'T12:00').getDay()===3)m='星期三休息，換一天。';else if(t&&+t.getAttribute('data-s')<n)m=v+' 號桌只坐 '+t.getAttribute('data-s')+' 個人，換一張大的。';else if(n>12)m='超過十二個人要併桌，桌子我們來排。';else if(t)m=t.getAttribute('aria-label').replace(/，/g,'，')+'。';
   if(m)w.textContent=m;else w.innerHTML=w0;h._bad=/休息|只坐/.test(m)}
  T.forEach(function(e){var f=function(){s.value=s.value===e.getAttribute('data-t')?'':e.getAttribute('data-t');go()};e.addEventListener('click',f);e.addEventListener('keydown',function(v){if(v.key==='Enter'||v.key===' '){v.preventDefault();f()}})});[s,p,q].forEach(function(e){e.addEventListener('input',go);e.addEventListener('change',go)});
  var x=new Date();x=new Date(x-x.getTimezoneOffset()*6e4);q.min=x.toISOString().slice(0,10)}
 function road(){var h=one('[data-ap-road]');if(!h)return;var W=JSON.parse(h.getAttribute('data-ap-road')),B=all('[data-c]',h);B.forEach(function(b){b.onclick=function(){var x=W[b.getAttribute('data-c')];press(B,b);one('[data-km]').textContent=x[0];one('[data-tm]').textContent=x[1];one('[data-way]',h).innerHTML=x[2].map(function(t){return '<li>'+t+'</li>'}).join('')}})}
 function forms(){all('[data-ap-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();e.stopPropagation();var s=one('[data-said]',f),h=f.closest('[data-ap-seat]');s.hidden=false;s.textContent=h&&h._bad?one('[data-w]',h).textContent:f.getAttribute('data-ap-form')+'（這是示範表單，沒有寄出任何資料。）'})})}
 d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ap-rice],[data-ap-x],[data-ap-ppl],[data-ap-weigh]');if(!b)return;
  if(b.hasAttribute('data-ap-rice')){side(+b.getAttribute('data-ap-rice'),1);save()}
  else if(b.hasAttribute('data-ap-x')){var i=+b.getAttribute('data-ap-x'),x=S.l[i],u=b.closest('[data-ap-lines]');if(x&&!x.k&&x.q>1)x.q--;else S.l.splice(i,1);save();var n=all('[data-ap-x]',u);if(n.length)n[Math.min(i,n.length-1)].focus({preventScroll:true})}
  else if(b.hasAttribute('data-ap-ppl')){S.n=near(1,30,S.n+ +b.getAttribute('data-ap-ppl'));save()}
  else put('ap-weigh',b.getAttribute('data-ap-weigh'))});
 function start(){draw();wall();long();board();steam();crab();week();feast();seat();road();forms();if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){dispatchEvent(new Event('resize'))});
  var m=one('.ap-all');if(m){d.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;one('summary',m).focus()}});m.addEventListener('click',function(e){if(e.target.closest('a'))m.open=false});matchMedia('(min-width:1181px)').addEventListener('change',function(){m.open=false})}
  function mark(){var on=one('main.on'),p=on?on.getAttribute('data-page'):(location.pathname.split('/').pop().replace(/[.](html|php)$/,'')||'index');all('.ap-rail a').forEach(function(a){var h=(a.getAttribute('href')||'').replace(/^#[/]/,'').replace(/[.](html|php)$/,'');if(h===p)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  mark();all('main[data-page]').forEach(function(x){new MutationObserver(mark).observe(x,{attributes:true,attributeFilter:['class']})})}
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
})();
