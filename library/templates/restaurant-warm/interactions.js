/* Kopi & Kaya: how you take your kopi, what goes on the plate, who is cooking now, and the order slip. Everything stays in this browser; nothing is sent. */
(function(){
 'use strict';
 var KEY='kk-order-v1',CAT=[["Nasi lemak ayam", "nasi", 12.2], ["Nasi lemak bungkus", "nasi", 3.5], ["Toast and teh", "kopi", 6.8], ["Curry mee", "mee", 9.5], ["Teh tarik", "kopi", 2.6], ["Beef noodles", "mee", 10.5], ["Fish ball soup", "mee", 8.5], ["Cendol", "cendol", 5.5], ["Char kway teow", "ckt", 9.8], ["Shredded chicken rice", "ayam", 8.5], ["Chee cheong fun", "mee", 5.5], ["Roti canai and curry", "roti", 3.8], ["Curry puff", "kuih", 2.0], ["Kuih, box of six", "kuih", 7.2], ["Kopi peng", "kopi", 2.8], ["Kopi O peng", "kopi", 2.4], ["Teh peng", "kopi", 2.8], ["Crispy chicken rice", "ayam", 10.9], ["Mee siam", "mee", 7.5]],DES=["Coconut rice, fried chicken, half an egg, peanuts, ikan bilis, cucumber and sambal.", "The small one, wrapped in banana leaf and brown paper. Rice, sambal, ikan bilis.", "Four pieces of charcoal toast with kaya and cold butter, and a cup of teh.", "Prawns, bean sprouts, tofu puffs and a spoon of sambal, in coconut curry.", "Tea with condensed milk, pulled between two jugs until it foams.", "Slices, tendon and beef balls in a clear, dark soup boiled overnight.", "Eight fish balls, made here before the shop opens. Noodles are extra.", "Shaved ice, pandan noodles, red beans, coconut milk and palm sugar.", "Flat noodles fried over charcoal with prawns, egg, chives and bean sprouts.", "Rice cooked in stock, poached chicken pulled by hand, crackers and chilli.", "Steamed rice rolls with sweet sauce, sesame and a tub of chilli.", "Two pieces off the griddle with a bowl of potato and chicken curry.", "Potato, chicken and curry leaf. The edge is pleated by hand.", "Six pieces, whichever came out best that morning.", "Kopi with condensed milk over ice.", "Black, sweet, over ice.", "Tea with condensed milk over ice.", "A boneless leg fried to order, garlic rice, cucumber and chilli sauce.", "Thin rice noodles fried with tamarind and dried prawns. Lime on the side."],calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,H={"kopi": [6.5, 17.5, "Kopi and toast"], "nasi": [6.5, 11, "Nasi lemak"], "roti": [6.5, 12, "Roti canai"], "kuih": [7, 12.5, "Kuih by the door"], "mee": [8, 14.5, "Noodles"], "ayam": [10.5, 15, "Chicken rice"], "ckt": [11, 16, "Char kway teow"], "cendol": [12, 17.5, "Cendol"]};
 function all(s,r){return [].slice.call((r||document).querySelectorAll(s))}
 function one(s,r){return (r||document).querySelector(s)}
 function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
 function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
 function rm(n){return 'RM '+n.toFixed(2)}
 function press(L,on){L.forEach(function(b){b.setAttribute('aria-pressed',b===on)})}
 function go(p){var a=document.createElement('a');a.href=p;document.body.append(a);a.click();a.remove()}
 /* the shop runs on Ipoh time, wherever the visitor is */
 function ipoh(){var d=new Date();try{return new Date(d.toLocaleString('en-US',{timeZone:'Asia/Kuala_Lumpur'}))}catch(e){return d}}
 function clock(h){var m=Math.round(h%1*60);h=Math.floor(h);if(h===12&&!m)return 'noon';return ((h+11)%12+1)+(m?'.'+('0'+m).slice(-2):'')+(h<12?' am':' pm')}
 function hour(){var d=ipoh();return {day:d.getDay(),h:d.getHours()+d.getMinutes()/60}}
 function cooking(){var t=hour();return t.day===1?[]:Object.keys(H).filter(function(k){return t.h>=H[k][0]&&t.h<H[k][1]})}
 function status(){var t=hour();if(t.day!==1&&t.h>=6.5&&t.h<17.5)return 'Open now, until 5.30 pm.';if(t.day!==1&&t.h<6.5)return 'Closed now. The shutter goes up at 6.30 am.';return t.day===0?'Closed now. Open again on Tuesday at 6.30 am.':'Closed now. Open again tomorrow at 6.30 am.'}

 /* order slip */
 function order(){return get(KEY,[])}
 function count(L){return L.reduce(function(a,x){return a+x.q},0)}
 function total(L){return L.reduce(function(a,x){return a+x.q*x.p},0)}
 function save(L){put(KEY,L);document.dispatchEvent(new Event('kk-order'))}
 function add(x,q){var L=order(),y=L.filter(function(l){return l.n===x.n&&(l.t||'')===(x.t||'')})[0];if(y)y.q=Math.min(99,y.q+(q||1));else L.push({i:x.i,n:x.n,t:x.t||'',p:x.p,q:q||1,s:x.s||(CAT[x.i]&&CAT[x.i][1])||'kopi'});save(L)}
 function item(i){var c=CAT[i];return {i:String(i),n:c[0],p:c[2]}}
 function said(b,t){var o=b.dataset.t||(b.dataset.t=b.innerHTML);b.textContent=t||'Added to your order';clearTimeout(b._t);b._t=setTimeout(function(){b.innerHTML=o},1500)}

 function start(){
  if(!one('[data-dl-template="restaurant-warm"]'))return;
  all('[data-kk-menu]').forEach(function(m){m.addEventListener('click',function(e){if(e.target.closest('a'))m.open=false});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;one('summary',m).focus()}});if(window.matchMedia)matchMedia('(min-width:1141px)').addEventListener('change',function(e){if(e.matches)m.open=false})});
  /* which page are we on: works in the preview and in the exported files */
  function mark(){var on=one('main.on'),p=on?on.getAttribute('data-page'):(location.pathname.split('/').pop().replace(/[.](html|php)$/,'')||'index');all('.kk-hd nav a,.kk-hd [data-kk-basket]').forEach(function(a){var h=(a.getAttribute('href')||'').replace(/^#[/]/,'').replace(/[.](html|php)$/,'');if(h===p)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  mark();all('main[data-page]').forEach(function(m){new MutationObserver(mark).observe(m,{attributes:true,attributeFilter:['class']})});
  function badge(){var n=count(order());all('[data-kk-basket] b').forEach(function(b){b.textContent=n;b.hidden=!n});all('[data-kk-basket]').forEach(function(a){a.setAttribute('aria-label',n?'Your order, '+n+(n===1?' item':' items'):'Your order, empty')})}
  badge();document.addEventListener('kk-order',badge);window.addEventListener('storage',function(e){if(e.key===KEY)document.dispatchEvent(new Event('kk-order'))});

  /* anything with data-kk-add goes on the slip; data-kk-item remembers which dish the dish page should show */
  document.addEventListener('click',function(e){var a=e.target.closest('[data-kk-add]');if(a){if(a.tagName==='A'){add(item(+a.dataset.kkAdd));return}var x=a.dataset.kkAdd===''?{i:'',n:a.dataset.n,p:+a.dataset.p,s:((a.closest('[id^="m-"]')||{}).id||'m-kopi').slice(2)}:item(+a.dataset.kkAdd);add(x);said(a,a.dataset.said);return}
   var s=e.target.closest('[data-kk-item]');if(s){put('kk-dish',+s.dataset.kkItem);document.dispatchEvent(new Event('kk-dish'))}},true);

  /* open or closed, and the line on the timetable */
  function tick(){var t=hour(),c=cooking(),s=status();all('[data-kk-open]').forEach(function(p){p.textContent=s});
   all('[data-kk-now]').forEach(function(p){p.textContent=c.length?'Cooking right now: '+c.map(function(k){return H[k][2].toLowerCase()}).join(', ').replace(/, ([^,]*)$/,' and $1')+'.':s+' Each stall keeps its own hours, and an empty pot is the end of it for the day.'});
   all('[data-kk-line]').forEach(function(l){var on=t.day!==1&&t.h>=6.5&&t.h<=17.5;l.hidden=!on;l.style.setProperty('--n',t.h);l.classList.toggle('r',t.h>16)});
   all('[data-kk-stall]').forEach(function(e){e.classList.toggle('now',c.indexOf(e.dataset.kkStall)>-1)})}
  tick();setInterval(tick,30000);

  /* how do you take it */
  var BR={"Kopi": "#8d5a33", "Kopi C": "#a56d40", "Kopi O": "#1c0c06", "Teh": "#c8854a", "Teh C": "#d39a60", "Teh O": "#a3400f", "Cham": "#7a4727", "Cham C": "#92603a", "Cham O": "#35150a"},WHAT={Kopi:'Coffee',Teh:'Tea',Cham:'Half coffee, half tea'};
  all('[data-kk-kopi]').forEach(function(g){
   function v(k){return one('input[data-k="'+k+'"]:checked',g).value}
   function up(){var d=v('d'),m=v('m'),s=v('s'),t=v('t'),i=v('i'),n=[d,m,t,s,i].filter(Boolean).join(' '),b=BR[d+(m?' '+m:'')];
    one('[data-say]',g).textContent=n;var p={'':2.2,C:2.4,O:1.8}[m]+(d==='Cham'?.3:0)+(t==='kaw'?.3:0)+(i?.6:0);g._x={i:i?(m==='O'?'15':d==='Teh'?'16':'14'):'cup',n:n,p:Math.round(p*100)/100};
    var y=m==='C'?' with evaporated milk':m==='O'?' without milk':' with condensed milk',z=s==='kosong'?(m?' and no sugar':', no extra sugar. Condensed milk is still sweet'):s?', less sweet':(m?' and sugar':', sweet from the milk');
    one('[data-mean]',g).textContent=WHAT[d]+(i?' over ice':'')+y+z+(t==='kaw'?'. Brewed double strength.':t?'. Let down with hot water.':'.');
    one('[data-price]',g).textContent=rm(g._x.p);g.classList.toggle('peng',!!i);
    var c=one('.kk-cup',g),q=one('.kk-glass',g),k=t==='kaw'?'22%':'0%';c.classList.toggle('o',m==='O');c.style.setProperty('--brew',t==='cair'?'color-mix(in srgb,'+b+',#d9a566 26%)':'color-mix(in srgb,'+b+',#140803 '+k+')');q.style.setProperty('--brew',m==='O'?'color-mix(in srgb,'+b+',#7a4a30 34%)':d==='Teh'?'#ffe9cf':d==='Cham'?'#e9cdb4':'#fff')}
   g.addEventListener('change',up);one('[data-kk-add-kopi]',g).addEventListener('click',function(){add(g._x);said(this,g._x.n+' added')});up()});

  /* noodle bowls: same table, another bowl */
  all('[data-kk-bowls]').forEach(function(s){var B=all('.tx button',s),P=all('.im img',s);P.forEach(function(p){p.loading='eager'});B.forEach(function(b,i){b.addEventListener('click',function(){press(B,b);P.forEach(function(p,j){p.classList.toggle('on',i===j)})})})});

  /* build a plate of nasi lemak */
  all('[data-kk-plate]').forEach(function(s){var I=all('input',s);function up(){var p=4.5,o=[];I.forEach(function(i){var l=one('[data-l="'+i.value+'"]',s);l.classList.toggle('off',!i.checked);if(i.checked)p+=+i.dataset.p;else o.push(i.value)});p=Math.round(p*100)/100;one('[data-price]',s).textContent=rm(p);var c=I.filter(function(i){return i.checked}).map(function(i){return i.value});s._x={i:'0',n:c.indexOf('chicken')>-1?'Nasi lemak ayam':'Nasi lemak',p:p,s:'nasi',t:o.filter(function(k){return k!=='chicken'}).map(function(k){return 'no '+(k==='ikan'?'ikan bilis':k)}).join(', ')}}s.addEventListener('change',up);one('[data-kk-add-plate]',s).addEventListener('click',function(){add(s._x);said(this)});up()});

  /* shop filter */
  all('[data-kk-filter]').forEach(function(f){var B=all('button',f),L=all('[data-kk-list] li');B.forEach(function(b){b.addEventListener('click',function(){press(B,b);L.forEach(function(l){l.hidden=b.dataset.g!=='*'&&l.dataset.g!==b.dataset.g})})})});
  /* stall tabs on the menu: jump inside the page without touching the address */
  all('[data-kk-jump]').forEach(function(n){n.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}})});

  /* one dish */
  var OPT={nasi:['Sambal',['On the rice',''],['Apart','sambal apart'],['None','no sambal']],mee:['Noodles',['Yellow mee',''],['Bihun','bihun'],['Kway teow','kway teow'],['Half and half','half mee, half bihun']],ayam:['Chilli',['On the side',''],['Extra','extra chilli'],['None','no chilli']],ckt:['How hot',['As it comes',''],['Extra chilli','extra chilli'],['No chilli','no chilli']],cendol:['Palm sugar',['As it comes',''],['Less','less palm sugar'],['Apart','palm sugar apart']],kopi:['Sweetness',['As it comes',''],['Kurang manis','kurang manis'],['Kosong','kosong']],roti:['Gravy',['Dhal and curry',''],['Dhal only','dhal only']],kuih:['Box',['Paper',''],['My own tiffin','own tiffin']]};
  var TAB={kopi:'var(--c-secondary)',nasi:'var(--kk-yolk)',roti:'var(--c-surface)',kuih:'var(--kk-pink)',mee:'#c4dbe8',ayam:'var(--kk-orange)',ckt:'#f0644c',cendol:'var(--kk-mint)'};
  var ALG={nasi:'Contains peanuts, fish and egg. Cooked near prawns.',mee:'Contains wheat, fish and prawns. The stock is beef or chicken.',ayam:'Contains soy, sesame and wheat.',ckt:'Contains prawns, egg, soy and wheat.',cendol:'Contains coconut. Made near peanuts and sweetcorn.',kopi:'Contains milk, except anything with O in its name.',roti:'Contains wheat, milk and egg.',kuih:'Contains coconut, wheat, egg and milk. Peanuts in the ang ku on some days.'};
  var TRV={nasi:'Holds for an hour in its paper. Chicken goes in a separate bag so it stays crisp.',mee:'Soup and noodles are packed apart. Heat the soup again if you are more than twenty minutes away.',ayam:'Rice, chicken and chilli in three packs. Fine for an hour.',ckt:'Eat it within fifteen minutes, in the car if you have to.',cendol:'The ice comes in its own bag. About fifteen minutes in a car.',kopi:'Hot drinks in a paper cup with a lid. Iced ones in a bag with a string, if you ask.',roti:'Wrapped in paper, gravy in a bag. Warm it in a dry pan.',kuih:'Good until the evening. Do not put it in the fridge.'};
  all('[data-kk-dish]').forEach(function(s){var q=1,i=0;function g(a){return one('['+a+']',s)}
   function show(){i=+get('kk-dish',0);if(!CAT[i])i=0;var c=CAT[i],k=c[1],h=H[k],o=OPT[k],m=s.closest('main')||document;q=1;all('.im [data-i]',s).forEach(function(d){d.hidden=+d.dataset.i!==i});g('data-n').textContent=c[0];g('data-d').textContent=DES[i];g('data-hr').textContent=h[2]+', '+clock(h[0])+' to '+clock(h[1]);s.style.setProperty('--tb',TAB[k]);
    var kurang=i===10||i===18||i===12?0:1;g('data-ch').innerHTML='';if(kurang){var f=document.createElement('fieldset');f.className='kk-op';f.innerHTML='<legend></legend><div></div>';f.firstChild.textContent=o[0];o.slice(1).forEach(function(x,j){var l=document.createElement('label');l.innerHTML='<input type="radio" name="pd-ch"><span></span>';l.firstChild.value=x[1];l.firstChild.checked=!j;l.lastChild.textContent=x[0];f.lastChild.append(l)});g('data-ch').append(f)}
    one('[data-al]',m).textContent=ALG[k];one('[data-tr]',m).textContent=TRV[k];one('[data-pk]',m).textContent='Between '+clock(h[0])+' and '+clock(h[1])+', Tuesday to Sunday. Pay at the kopi counter.';num()}
   function num(){one('[data-q] span',s).textContent=q;g('data-price').textContent=rm(CAT[i][2]*q)}
   all('[data-q] button',s).forEach(function(b,j){b.addEventListener('click',function(){q=Math.max(1,Math.min(30,q+(j?1:-1)));num()})});
   g('data-add').addEventListener('click',function(){var x=item(i),c=one('input:checked',s);x.t=c?c.value:'';add(x,q);said(this)});
   document.addEventListener('kk-dish',function(){show();if(document.querySelector('main.on')===s.closest('main')&&s.closest('main'))s.scrollIntoView({block:'start'});else if(!document.querySelector('main[data-page]'))s.scrollIntoView({block:'start'})});show()});

  /* next open days, for the table and the pick-up */
  var WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MO=['January','February','March','April','May','June','July','August','September','October','November','December'],NUM=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'];
  function days(n,today){var o=[],d=ipoh(),t=hour();d.setHours(12,0,0,0);if(today&&t.day!==1&&t.h<17)o.push(['Today',0]);var i=0;while(o.length<n){i++;var e=new Date(d);e.setDate(d.getDate()+i);if(e.getDay()!==1)o.push([(i===1?'Tomorrow, ':'')+WD[e.getDay()]+' '+e.getDate()+' '+MO[e.getMonth()],i])}return o}
  function fill(s,L){s.innerHTML='';L.forEach(function(x){var o=document.createElement('option');o.textContent=x[0];o.value=x[1];s.append(o)})}

  /* a table for so many: one plate each */
  all('[data-kk-table]').forEach(function(s){var m=s.closest('main'),n=8,P=all('.rv-t>i',s),R=all('input',s),T=one('.rv-t',s),D=one('[data-day]',m),C=one('[data-time]',m),COL={blue:['#ffc22e','#2b140c'],marble:['#f4b9c4','#2b140c'],red:['#8fc1de','#2b140c'],mat:['#b9dfc6','#2b140c']},NM={blue:'the blue table by the door',marble:'the marble table under the fan',red:'the red table by the cendol',mat:'the long table at the back'};
   fill(D,days(10));var L=[];for(var h=7;h<=16.5;h+=.5)L.push([clock(h),h]);fill(C,L);C.value='9.5';
   function up(){var r=R.filter(function(x){return x.checked})[0];if(+r.dataset.s<n){r=R.filter(function(x){return +x.dataset.s>=n})[0];r.checked=true}
    R.forEach(function(x){x.closest('label').classList.toggle('no',+x.dataset.s<n)});P.forEach(function(p,i){p.hidden=i>=n});T.style.setProperty('--c',Math.max(2,Math.ceil(n/2)));T.style.setProperty('--m',n<5?2:3);var b=one('span',r.closest('label')).style.backgroundImage;T.style.backgroundImage=b||'none';s.style.setProperty('--tb',COL[r.value][0]);s.style.setProperty('--tc',COL[r.value][1]);
    one('[data-n]',s).textContent=n;var h=+C.value;one('[data-sum]',m).textContent=(n===1?'One person':NUM[n]+' people')+' at '+NM[r.value]+', '+D.options[D.selectedIndex].text.replace('Tomorrow, ','')+', '+clock(h)+'.';
    one('[data-cook]',m).textContent=Object.keys(H).filter(function(k){return h>=H[k][0]&&h<H[k][1]}).map(function(k,i){var t=H[k][2];return i?t.toLowerCase():t}).join(', ').replace(/, ([^,]*)$/,' and $1')+'.'}
   one('[data-less]',s).addEventListener('click',function(){n=Math.max(1,n-1);up()});one('[data-more]',s).addEventListener('click',function(){n=Math.min(12,n+1);up()});
   R.forEach(function(r){r.addEventListener('change',function(){if(+r.dataset.s<n)n=+r.dataset.s;up()})});D.addEventListener('change',up);C.addEventListener('change',up);up()});

  /* catering sums */
  all('[data-kk-cater]').forEach(function(s){var R=one('input[type=range]',s),m=s.closest('main');function money(n){return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
   function up(){var n=+R.value,w=one('input[type=radio]:checked',s).value,t=0;one('[data-n]',s).textContent=n;all('.ct-l li',s).forEach(function(l){var on=l.dataset.w.indexOf(w)>-1;l.hidden=!on;if(!on)return;var q=l.dataset.q,c=q==='c'?Math.ceil(n/100):q==='k'?n*(w==='t'?3:1):n*q,p=c*l.dataset.p;t+=p;one('[data-c]',l).textContent=c;one('[data-l]',l).textContent=money(p)});one('[data-total]',s).textContent='RM '+money(t);one('[data-head]',s).textContent=rm(t/n)+' a head, delivery included';var f=one('[data-people]',m);if(f)f.value=n}
   s.addEventListener('input',up);up()});

  /* kopi cards */
  all('[data-kk-card]').forEach(function(s){var c=one('[data-c]',s),W=one('[data-name]',s);function v(n){return one('input[name="'+n+'"]:checked',s)}
   function up(){var n=v('kc-n'),k=v('kc-p').value;one('[data-n]',c).textContent=n.value;c.style.setProperty('--ink',v('kc-i').value);all('.kk-pr',c).forEach(function(p){p.hidden=p.dataset.p!==k});one('[data-who]',c).textContent=W.value||W.placeholder;var b=one('[data-b]',s),q=+n.value;if(b.children.length!==q){b.innerHTML='';for(var i=1;i<=q;i++){var e=document.createElement('i');e.textContent=i;b.append(e)}b.style.setProperty('--c',q===50?17:10)}one('[data-add]',s).textContent='Add the card, '+rm(+n.dataset.p)}
   s.addEventListener('input',up);one('[data-add]',s).addEventListener('click',function(){var n=v('kc-n');add({i:'card',n:'Kopi card, '+n.value+' cups',t:W.value.trim(),p:+n.dataset.p,s:'kopi'});said(this);clearTimeout(this._t);var b=this;this._t=setTimeout(function(){up()},1500)});up()});

  /* the slip: which stalls are on it, and when they all cook */
  function stalls(L){var o=[];L.forEach(function(x){var k=x.s||(CAT[x.i]&&CAT[x.i][1])||'kopi';if(o.indexOf(k)<0)o.push(k)});return o}
  function win(K){var a=6.5,b=17.5;K.forEach(function(k){a=Math.max(a,H[k][0]);b=Math.min(b,H[k][1])});return [a,b]}
  function sayWin(K){var w=win(K);if(!K.length)return '';if(w[0]<w[1])return K.length>1?'Everything on it is cooking between '+clock(w[0])+' and '+clock(w[1])+'.':'Any time between '+clock(w[0])+' and '+clock(w[1])+'.';var e=K.slice().sort(function(x,y){return H[x][1]-H[y][1]})[0],l=K.slice().sort(function(x,y){return H[y][0]-H[x][0]})[0];return 'No single time suits all of it. '+H[e][2]+' stops at '+clock(H[e][1])+' and '+H[l][2].toLowerCase()+' starts at '+clock(H[l][0])+'. Come after '+clock(H[l][0])+' and we will keep the rest warm for you.'}
  function line(x,k){var L=order();L.forEach(function(l,i){if(l.n===x.n&&(l.t||'')===(x.t||''))l.q=k?Math.min(99,l.q+k):0});save(L.filter(function(l){return l.q>0}))}
  all('[data-kk-cart]').forEach(function(s){function up(){var L=order(),K=stalls(L),u=one('[data-list]',s);one('[data-empty]',s).hidden=!!L.length;one('[data-full]',s).hidden=!L.length;u.innerHTML='';
    L.forEach(function(x){var l=document.createElement('li'),t=one('[data-kk-pic="'+(x.i||{kopi:'cup',nasi:0,roti:11,kuih:13,mee:3,ayam:9,ckt:8,cendol:7}[x.s])+'"]',s);l.innerHTML='<div class="pc"></div><div><b></b><small></small></div><div class="kk-qty"><button type="button">−</button><span></span><button type="button">+</button></div><em></em>';if(t)l.firstChild.append(t.content.cloneNode(true));one('b',l).textContent=x.n;one('small',l).textContent=(x.t?x.t+', ':'')+x.p.toFixed(2)+(x.q>1?' each':'');one('.kk-qty span',l).textContent=x.q;one('em',l).textContent=(x.p*x.q).toFixed(2);var B=all('button',l);B[0].setAttribute('aria-label',(x.q>1?'One less ':'Remove ')+x.n);B[1].setAttribute('aria-label','One more '+x.n);B[0].addEventListener('click',function(){line(x,-1)});B[1].addEventListener('click',function(){line(x,1)});u.append(l)});
    var n=count(L);one('[data-count]',s).textContent=n+(n===1?' item':' items');one('[data-total]',s).textContent=rm(total(L));one('[data-win]',s).textContent=sayWin(K);var g=one('[data-stalls]',s);g.innerHTML='';K.forEach(function(k){var l=document.createElement('li');l.innerHTML='<b></b><span></span>';l.firstChild.textContent=H[k][2];l.lastChild.textContent=clock(H[k][0])+' to '+clock(H[k][1]);g.append(l)})}
   document.addEventListener('kk-order',up);up()});
  all('[data-kk-pick]').forEach(function(s){var D=one('[data-day]',s),G=one('[data-slots]',s);fill(D,days(7,true));
   function slots(){var K=stalls(order()),w=win(K);if(w[0]>=w[1])w=[w[0],17.5];var step=w[1]-w[0]>5?.5:.25,from=Math.ceil(Math.max(w[0]+.25,D.value==='0'?hour().h+.35:0)/step)*step,keep=one('input:checked',G);keep=keep&&keep.value;G.innerHTML='';for(var h=from,i=0;h<=w[1]-.25+.001;h+=step,i++){var l=document.createElement('label');l.innerHTML='<input type="radio" name="slot" required><span></span>';l.firstChild.value=h;l.firstChild.checked=keep?+keep===h:false;l.lastChild.textContent=clock(h);G.append(l)}if(!i){D.selectedIndex<D.options.length-1&&D.value==='0'?(D.selectedIndex++,slots()):G.textContent='No time left on this day.'}}
   function up(){var L=order(),u=one('[data-list]',s);u.innerHTML='';if(!L.length){u.innerHTML='<li><span>Nothing yet</span></li>'}L.forEach(function(x){var l=document.createElement('li');l.innerHTML='<span></span><span></span>';l.firstChild.textContent=x.q+' × '+x.n+(x.t?', '+x.t:'');l.lastChild.textContent=(x.p*x.q).toFixed(2);u.append(l)});one('[data-total]',s).textContent=rm(total(L));one('[data-win]',s).textContent=(L.length?sayWin(stalls(L))+' ':'')+'Tell us whose name to call out.';slots()}
   D.addEventListener('change',slots);document.addEventListener('kk-order',up);up()});

  /* stories: the post page shows whichever one was opened */
  document.addEventListener('click',function(e){var a=e.target.closest('[data-kk-story]');if(a){put('kk-story',+a.dataset.kkStory);document.dispatchEvent(new Event('kk-story'))}},true);
  all('[data-kk-read]').forEach(function(s){function up(e){var i=+get('kk-story',0),A=all('article',s);if(!A[i])i=0;A.forEach(function(a){a.hidden=+a.dataset.i!==i});all('.po-n li',s).forEach(function(l){l.hidden=+l.dataset.i===i});if(e&&s.offsetParent)window.scrollTo(0,0)}document.addEventListener('kk-story',up);up()});
  /* today in the opening hours, and the time in Ipoh */
  all('[data-kk-week] tr').forEach(function(r){r.classList.toggle('on',+r.dataset.d===hour().day)});
  all('[data-kk-clock]').forEach(function(c){var h=hour().h;c.textContent='It is '+clock(Math.floor(h*60)/60)+' there now.'});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
