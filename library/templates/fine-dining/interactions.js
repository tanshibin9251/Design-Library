/* Auberge Noir: lamps, plates, glasses and the booking sentence. Everything runs in the page; nothing is sent. */
(function(){
 'use strict';
 var KEY='an-booking-v1',calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 function all(s,r){return [].slice.call((r||document).querySelectorAll(s))}
 function read(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
 function write(o){var v=read();for(var k in o)v[k]=o[k];try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}return v}
 var DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
 function key(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
 function date(k){var p=k.split('-');return new Date(+p[0],p[1]-1,+p[2])}
 function say(d){return DAY[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]}
 function open(d){return [0,4,5,6].indexOf(d.getDay())>-1}
 function next(n){var o=[],d=new Date();d.setHours(0,0,0,0);while(o.length<n){d.setDate(d.getDate()+1);if(open(d))o.push(new Date(d))}return o}
 /* same evening always has the same tables taken, so the plan does not jump about */
 function taken(k,id){var h=7,s=id+k+id;for(var i=0;i<s.length;i++)h=(h*131+s.charCodeAt(i)*17)%9973;return h*7919%9973%100<34}
 function press(list,on){list.forEach(function(b){b.setAttribute('aria-pressed',b===on)})}

 function start(){
  if(!document.querySelector('[data-dl-template="fine-dining"]'))return;
  /* phone menu */
  all('[data-an-menu]').forEach(function(m){m.addEventListener('click',function(e){if(e.target.closest('a'))m.open=false});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});if(window.matchMedia)matchMedia('(min-width:1121px)').addEventListener('change',function(e){if(e.matches)m.open=false})});
  /* which page are we on: works in the preview and in the exported files */
  function mark(){var on=document.querySelector('main.on'),p=on?on.getAttribute('data-page'):(location.pathname.split('/').pop().replace(/[.](html|php)$/,'')||'index');all('.an-hd nav a').forEach(function(a){var h=(a.getAttribute('href')||'').replace(/^#[/]/,'').replace(/[.](html|php)$/,'');if(h===p)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  mark();all('main[data-page]').forEach(function(m){new MutationObserver(mark).observe(m,{attributes:true,attributeFilter:['class']})});

  /* the booking sentence on the home page */
  all('[data-an-days]').forEach(function(s){var L=next(8),v=read().day;s.innerHTML='';L.forEach(function(d,i){var o=document.createElement('option');o.value=key(d);o.textContent=say(d);if(v?v===o.value:d.getDay()===5&&!s.dataset.s){o.selected=true;s.dataset.s=1}s.append(o)})});
  all('[data-an-quick]').forEach(function(f){var v=read();if(v.party)f.party.selectedIndex=Math.max(0,Math.min(5,v.party-1));f.addEventListener('submit',function(e){e.preventDefault();write({party:f.party.selectedIndex+1,day:f.day.value,table:''});document.dispatchEvent(new Event('an-booking'));var a=document.createElement('a');a.href=f.getAttribute('data-an-to');f.append(a);a.click();a.remove()})});

  /* garden: one engraving per row */
  all('[data-an-garden]').forEach(function(u){var B=all('button',u),P=all('.ag-p img',u.closest('section'));B.forEach(function(b,i){function go(){press(B,b);P.forEach(function(p,j){p.classList.toggle('on',i===j)})}b.addEventListener('click',go);b.addEventListener('mouseenter',function(){if(window.innerWidth>860)go()})})});

  /* nine glasses */
  all('[data-an-wine]').forEach(function(s){var B=all('.aw-g button',s),P=all('.aw-p img',s),n=s.querySelector('[data-n]'),w=s.querySelector('[data-w]');P.forEach(function(p){p.loading='eager'});B.forEach(function(b,i){b.addEventListener('click',function(){press(B,b);P.forEach(function(p,j){p.classList.toggle('on',i===j)});n.textContent=b.dataset.n;w.textContent=b.dataset.w});b.addEventListener('keydown',function(e){var t=e.key==='ArrowRight'?B[i+1]:e.key==='ArrowLeft'?B[i-1]:0;if(t){e.preventDefault();t.focus();t.click()}})})});

  /* menus: tabs, and the plate that follows the line you are reading */
  all('[data-an-menus]').forEach(function(s){
   var B=all('[role=tab]',s),C=all('.mn-c',s),P=all('.mn-p img',s),L=all('.mn-c li',s);
   function lay(li){if(!li||li.classList.contains('on'))return;L.forEach(function(x){x.classList.toggle('on',x===li)});P.forEach(function(p,i){p.classList.toggle('on',i===+li.dataset.i)})}
   function tab(i,keep){B.forEach(function(b,j){b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});C.forEach(function(c,j){c.hidden=i!==j});lay(C[i].querySelector('li'));if(keep){var y=s.querySelector('.mn-h').getBoundingClientRect().top;if(y<0)window.scrollBy({top:y,behavior:'instant'})}}
   B.forEach(function(b,i){b.addEventListener('click',function(){tab(i,1)});b.addEventListener('keydown',function(e){var t=e.key==='ArrowRight'?B[(i+1)%B.length]:e.key==='ArrowLeft'?B[(i+B.length-1)%B.length]:0;if(t){e.preventDefault();t.focus();t.click()}})});
   L.forEach(function(li){li.addEventListener('mouseenter',function(){lay(li)})});
   var wait=0;window.addEventListener('scroll',function(){if(wait||!s.offsetParent&&!s.offsetHeight)return;wait=1;requestAnimationFrame(function(){wait=0;var m=innerHeight*.46,best=null,d=1e9;L.forEach(function(li){var r=li.getBoundingClientRect();if(!r.height)return;var k=Math.abs((r.top+r.bottom)/2-m);if(k<d){d=k;best=li}});if(best&&d<innerHeight*.4)lay(best)})},{passive:true});
   tab(0);
  });

  /* wine: nine photographs of one table */
  all('[data-an-strip]').forEach(function(s){var B=all('button',s);all('img',s).forEach(function(p){p.loading='eager'});B.forEach(function(b){b.addEventListener('click',function(){press(B,b)});b.addEventListener('mouseenter',function(){if(innerWidth>820)press(B,b)});b.addEventListener('focus',function(){if(innerWidth>820)press(B,b)})})});
  all('[data-an-bottles]').forEach(function(f){var B=all('button',f),R=all('.wb tr',f.closest('section'));B.forEach(function(b){b.addEventListener('click',function(){press(B,b);var k=b.textContent;R.forEach(function(r){r.hidden=k!=='All'&&r.dataset.k!==k})})})});

  /* the table plan: a lamp for every table that is still free */
  all('[data-an-plan]').forEach(function(s){
   var N=['','one','two','three','four','five','six','seven','eight','nine'],p=s.querySelector('[name=party]'),d=s.querySelector('[name=day]'),m=s.querySelector('[name=menu]'),T=all('.rv-b',s),root=s.parentNode,say=root.querySelector('[data-an-say]'),why=root.querySelector('[data-an-why]');
   function draw(id){
    var n=p.selectedIndex+1,pick=null;
    T.forEach(function(b){var seats=+b.dataset.s,full=taken(d.value,b.dataset.t),small=seats<n;b.disabled=full||small;b.querySelector('span').textContent=full?'Taken':small?'Too small':'Seats '+N[seats];if(!b.disabled&&b.dataset.t===String(id))pick=b});
    if(!pick){var free=T.filter(function(b){return !b.disabled}).sort(function(a,b){return a.dataset.s-b.dataset.s});pick=free[0]||null}
    T.forEach(function(b){b.setAttribute('aria-pressed',b===pick);b.setAttribute('aria-label','Table '+N[b.dataset.t]+', '+b.querySelector('span').textContent.toLowerCase())});
    if(pick){pick.querySelector('span').textContent='Table '+N[pick.dataset.t];say.textContent='Table '+N[pick.dataset.t]+', for '+N[n]+(n>1?' people':' person')+', on '+say2(d.value)+' at half past seven'+(m.selectedIndex?', with the garden dinner':'')+'.';why.textContent=pick.dataset.say}
    else{say.textContent='Nothing is free for '+N[n]+' on '+say2(d.value)+'.';why.textContent='Try another evening, or leave your number and we will ring if somebody cancels.'}
    write({party:n,day:d.value,table:pick?pick.dataset.t:''})}
   function say2(k){return /^\d/.test(k)?say3(date(k)):k}
   function say3(x){return DAY[x.getDay()]+' '+x.getDate()+' '+MON[x.getMonth()]}
   function load(){var v=read();if(v.party)p.selectedIndex=Math.max(0,Math.min(5,v.party-1));if(v.day)all('option',d).forEach(function(o){if(o.value===v.day)o.selected=true});draw(v.table)}
   T.forEach(function(b){b.addEventListener('click',function(){draw(b.dataset.t)})});[p,d,m].forEach(function(e){e.addEventListener('change',function(){draw(read().table)})});document.addEventListener('an-booking',load);load();
  });

  /* the dimmer */
  all('[data-an-dimmer]').forEach(function(s){var r=s.querySelector('input'),p=s.querySelector('.an-f');r.addEventListener('input',function(){var v=+r.value;p.style.setProperty('--b',v/100);r.setAttribute('aria-valuetext',v<45?'Almost out':v<85?'After the cheese':v<125?'As we leave it at half past seven':'For looking for a lost earring')})});

  /* one evening, photo by photo */
  all('[data-an-gallery]').forEach(function(g){var B=all('button',g),d=g.parentNode.querySelector('dialog'),im=d.querySelector('img'),p=d.querySelector('p'),at=0;if(!d.showModal)return;
   function show(i){at=(i+B.length)%B.length;var s=B[at].querySelector('img');im.src=s.src;im.alt=s.alt;p.textContent=B[at].querySelector('i').textContent+'  '+s.alt}
   B.forEach(function(b,i){b.addEventListener('click',function(){show(i);d.showModal()})});all('[data-g]',d).forEach(function(b){b.addEventListener('click',function(){show(at+ +b.dataset.g)})});
   d.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});d.addEventListener('click',function(e){if(e.target===im)show(at+1)});d.addEventListener('close',function(){B[at].focus()})});

  /* journal entries and jars: one page, several contents, chosen by the link you came from */
  function pick(g){all('[data-an-items='+g+']').forEach(function(s){var id;try{id=sessionStorage.getItem('an-'+g)}catch(e){}var L=all('[data-an-show]',s),hit=L.filter(function(x){return x.dataset.anShow===id})[0];if(hit)L.forEach(function(x){x.hidden=x!==hit})})}
  ['post','product'].forEach(pick);
  document.addEventListener('click',function(e){var a=e.target.closest('[data-an-item]');if(!a)return;var g=/product/.test(a.getAttribute('href')||'')?'product':'post';try{sessionStorage.setItem('an-'+g,a.dataset.anItem)}catch(x){return}pick(g);if(a.closest('[data-an-items]'))window.scrollTo(0,0)});

  /* gift card, drawn while you choose */
  all('[data-an-gift]').forEach(function(s){var c=s.querySelector('.gc'),P=all('.gc .ik',s),f=s.querySelector('[data-f]'),g=s.querySelector('[data-g]');
   function draw(){var w=s.querySelector('[name=what]:checked');s.querySelector('[data-t]').textContent=w.value;s.querySelector('.price').textContent='RM '+w.dataset.rm;s.querySelector('[data-name]').textContent='Gift card, '+w.value.replace(/^Dinner/,'dinner');
    all('[name=pic]',s).forEach(function(r,i){P[i].classList.toggle('on',r.checked)});var pp=s.querySelector('[name=paper]:checked').value;c.style.setProperty('--p',pp);c.classList.toggle('dk',pp==='#b4234f');s.querySelector('[data-w]').textContent='For '+(f.value.trim()||'Aunt Lin')+', from '+(g.value.trim()||'all of us')}
   s.addEventListener('input',draw);s.addEventListener('change',draw)});

  /* put the printed label beside each line of the basket */
  all('[data-an-labels]').forEach(function(box){var c=box.parentNode.querySelector('.cart'),T=all('[data-n]',box);
   function fill(){all('.crow',c).forEach(function(r){var d=r.firstElementChild,n=(r.querySelector('h3')||{}).textContent||'';if(!d||d.firstChild)return;var t=T.filter(function(x){return n.indexOf(x.dataset.n)===0})[0];if(t){var k=t.firstElementChild.cloneNode(true);k.setAttribute('aria-hidden','true');all('img',k).forEach(function(i){i.loading='eager'});d.append(k)}})}
   fill();new MutationObserver(fill).observe(c,{childList:true})});

  /* the lamp on the page for the closed weeks */
  all('[data-an-lamp]').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Switch it off again':'Switch the lamp on'})});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
