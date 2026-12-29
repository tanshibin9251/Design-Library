/* Hap Lok Lau: the film on the first page, the waiter, the slip, the light boxes and the call sheet.
   D = dishes (Chinese, English, HK$), SETS = the four posters, TEAS = teas, TEA = tea per person.
   The slip and the chosen room stay in this browser. The booking form is a demonstration: nothing is sent. */
(function(){
 'use strict';
 var D={"hargow":["蝦餃","Prawn dumplings",42],"siumai":["燒賣","Siu mai",38],"bao":["叉燒包","Char siu buns",36],"cheung":["腸粉","Rice noodle rolls",40],"turnip":["蘿蔔糕","Turnip cake, fried",34],"feet":["豉汁鳳爪","Chicken feet, black bean",38],"ribs":["排骨","Spare ribs",38],"lotus":["糯米雞","Sticky rice in lotus leaf",46],"custard":["流沙包","Salted egg custard buns",38],"goose":["燒鵝","Roast goose, half",260],"charsiu":["叉燒","Char siu",118],"siuyuk":["燒腩仔","Crispy pork belly",128],"poached":["白切雞","Poached chicken, half",148],"legrice":["油雞髀飯","Soy chicken leg on rice",72],"double":["雙拼飯","Two roasts on rice",78],"hofun":["乾炒牛河","Beef and flat noodles",98],"squid":["椒鹽魷魚","Salt and pepper squid",108],"gulo":["咕嚕肉","Sweet and sour pork",108],"peas":["蒜蓉炒豆苗","Pea shoots, garlic",98],"clams":["豉椒炒蜆","Clams, black bean and chilli",118],"sausage":["臘味煲仔飯","Cured sausage and duck",128],"chickpot":["滑雞冬菇煲仔飯","Chicken and mushroom",118],"seapot":["海鮮煲仔飯","Squid, prawn and spring onion",138],"redbean":["紅豆沙","Red bean soup",32],"sesame":["芝麻糊","Black sesame soup",34],"mango":["楊枝甘露","Mango, pomelo and sago",42]},SETS={"two":[2,{"charsiu":1,"peas":1,"chickpot":1,"redbean":2}],"four":[4,{"goose":1,"hofun":1,"gulo":1,"peas":1,"mango":4}],"six":[6,{"goose":2,"squid":1,"clams":1,"peas":2,"seapot":2,"redbean":6}],"ten":[10,{"goose":2,"siuyuk":2,"poached":2,"squid":2,"clams":2,"peas":2,"hofun":2,"sausage":2,"mango":10}]},TEAS={"puer":["普洱","Pu’er"],"tik":["鐵觀音","Iron Goddess oolong"],"jas":["香片","Jasmine"],"guk":["菊花","Chrysanthemum"]},TEA=18;
 var d=document,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mem={};
 function one(s,h){return (h||d).querySelector(s)}function all(s,h){return [].slice.call((h||d).querySelectorAll(s))}
 function get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}}
 function put(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
 function seen(e){return e&&e.offsetParent!==null||e&&e.getClientRects().length>0}
 function pair(z,e){return '<b lang="zh-Hant">'+z.split('，').map(function(x,i,a){return '<span class="hl-cl">'+x+(i<a.length-1?'，':'')+'</span>'}).join('')+'</b><i>'+e+'</i>'}
 function money(n){return n.toLocaleString('en-US')}
 function onsize(el,f){if(window.ResizeObserver)new ResizeObserver(f).observe(el);else addEventListener('resize',f)}
 function onscroll(el,f){var t=0;addEventListener('scroll',function(){if(!t&&seen(el)){t=1;requestAnimationFrame(function(){t=0;f()})}},{passive:true});onsize(el,f);f()}
 /* ---- the slip: n = people, d = dishes, tea, from = the line the waiter opens with */
 var S=get('hl-slip')||{n:2,d:{},tea:'puer'};
 function has(){return Object.keys(S.d).length>0}
 function sum(){return Object.keys(S.d).reduce(function(a,k){return a+D[k][2]*S.d[k]},0)}
 function save(){put('hl-slip',S);draw()}
 function qty(k,v){if(v>0)S.d[k]=Math.min(20,v);else delete S.d[k];save()}
 function draw(){
  var c=Object.keys(S.d).reduce(function(a,k){return a+S.d[k]},0);
  all('[data-hl-count]').forEach(function(e){e.hidden=!c;one('[data-n]',e).textContent=c});
  all('[data-hl-add]').forEach(function(b){var q=S.d[b.getAttribute('data-hl-add')]||0;b.classList.toggle('on',q>0);one('[data-q]',b).textContent=q?'×'+q:''});
  all('[data-hl-slip]').forEach(function(h){var ed=h.getAttribute('data-hl-slip')==='edit',f=d.activeElement&&h.contains(d.activeElement)?d.activeElement.getAttribute('data-f'):'';
   if(!ed)h.hidden=!has();
   var t='<div class="h"><b lang="zh-Hant">合樂樓</b><span lang="zh-Hant">落單紙</span></div>';
   if(ed)t+='<ul><li><div><b lang="zh-Hant">人數</b><small>People</small></div>'+step('n',S.n,'person')+'<span></span></li></ul>';
   t+=has()?'<ul>'+Object.keys(S.d).map(function(k){var x=D[k];return '<li><div><b lang="zh-Hant">'+x[0]+'</b><small>'+x[1]+'</small></div>'+(ed?step(k,S.d[k],x[1]):'<span class="q"><span>×'+S.d[k]+'</span></span>')+'<span>'+money(x[2]*S.d[k])+'</span></li>'}).join('')+'</ul>':'<p class="m">Nothing on the slip yet. Add a dish below, or start the order again.</p>';
   t+='<div class="t"><span style="text-align:left"><span lang="zh-Hant">'+TEAS[S.tea][0]+'</span> '+TEAS[S.tea][1]+' tea for '+S.n+'</span><span>'+money(TEA*S.n)+'</span></div><div class="t s"><span lang="zh-Hant" style="text-align:left">埋單</span><span>HK$ '+money(sum()+TEA*S.n)+'</span></div><div class="t"><span style="text-align:left">Each, more or less</span><span>'+money(Math.round((sum()+TEA*S.n)/S.n))+'</span></div>';
   h.innerHTML=t;if(f){var b=one('[data-f="'+f+'"]',h);if(b)b.focus()}});
  if(room)room()}
 function step(k,v,n){return '<span class="q"><button type="button" data-f="-'+k+'" data-d="-1" data-k="'+k+'" aria-label="One less, '+n+'">−</button><span>'+v+'</span><button type="button" data-f="+'+k+'" data-d="1" data-k="'+k+'" aria-label="One more, '+n+'">+</button></span>'}
 var room=null,open=null;
 d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-hl-add],[data-hl-slip] button,[data-hl-set],[data-hl-room],[data-hl-copy]');if(!b)return;
  if(b.hasAttribute('data-hl-add')){var k=b.getAttribute('data-hl-add');S.from='';qty(k,(S.d[k]||0)+1)}
  else if(b.hasAttribute('data-k')){var j=b.getAttribute('data-k'),v=+b.getAttribute('data-d');if(j==='n'){S.n=Math.max(1,Math.min(14,S.n+v));save()}else qty(j,(S.d[j]||0)+v)}
  else if(b.hasAttribute('data-hl-set')){var s=SETS[b.getAttribute('data-hl-set')];S={n:s[0],d:JSON.parse(JSON.stringify(s[1])),tea:'puer',from:'set'};save();if(open)open()}
  else if(b.hasAttribute('data-hl-room'))put('hl-room',b.getAttribute('data-hl-room')),draw();
  else{var t=b.getAttribute('data-hl-copy'),ok=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy the address'},2500)},no=function(){var x=d.createElement('textarea');x.value=t;d.body.appendChild(x);x.select();try{d.execCommand('copy');ok()}catch(z){}x.remove()};if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,no);else no()}});
 /* ---- contents: Escape closes it */
 function toc(){var t=one('.hl-toc');if(t)d.addEventListener('keydown',function(e){if(e.key==='Escape'&&t.open){t.open=false;one('summary',t).focus()}})}
 /* ---- the film: one screen, the scroll cuts from shot to shot */
 function film(){var f=one('[data-hl-film]');if(!f)return;
  var g=one('.hl-grain',f),c=d.createElement('canvas'),x,q,i;c.width=c.height=220;x=c.getContext('2d');q=x.createImageData(220,220);for(i=0;i<q.data.length;i+=4){q.data[i]=q.data[i+1]=q.data[i+2]=Math.random()*255;q.data[i+3]=255}x.putImageData(q,0,0);g.style.backgroundImage='url('+c.toDataURL()+')';
  var H=all('.hl-shot',f),W=H.map(function(s){return +(s.getAttribute('data-w')||1)}),T=W.reduce(function(a,b){return a+b},0),now=-1;if(calm)return;f.classList.add('live');f.style.height='calc('+T*92+'vh + 100vh)';
  function cut(){var r=f.getBoundingClientRect(),h=innerHeight;if(!r.height)return;var k=Math.max(0,Math.min(.9999,-r.top/(r.height-h)))*T,i=0;while(k>=W[i]){k-=W[i];i++}var p=k/W[i],s=H[i];
   if(i!==now){H.forEach(function(e,j){e.classList.toggle('on',j===i)});now=i}
   if(i===0)s.style.setProperty('--p',Math.max(0,Math.min(1,(p-.25)/.6)));
   var L=all('.hl-sub',s),n=Math.min(L.length-1,Math.floor(p*L.length));L.forEach(function(e,j){e.classList.toggle('on',j===n)});
   if(!calm)s.style.setProperty('--z',(1.015+p*(+s.getAttribute('data-z')||.07)).toFixed(4))}
  onscroll(f,cut);addEventListener('resize',cut);
  /* step printing: the taxi moves in held, smeared frames */
  var cv=one('canvas',f),im=one('.hl-open img',f);if(!cv||calm)return;var y=cv.getContext('2d'),n=0;
  function run(){if(now!==0||d.hidden||!cv.clientWidth||!im.complete||!im.naturalWidth)return;var w=cv.width=Math.min(1600,cv.clientWidth),h=cv.height=Math.round(w*cv.clientHeight/cv.clientWidth)||1,z=Math.max(w/im.naturalWidth,h/im.naturalHeight)*1.22,iw=im.naturalWidth*z,ih=im.naturalHeight*z,fx=innerWidth<701?.5:.86;n++;
   var base=(w-iw)*fx+w*.045*((n%26)/26-.5)*1.2;y.globalAlpha=1;y.drawImage(im,base,(h-ih)*.5,iw,ih);for(var e=1;e<5;e++){y.globalAlpha=.34/e;y.drawImage(im,base+w*.014*e*(1+.4*Math.sin(n*1.7)),(h-ih)*.5+Math.sin(n*2.3+e)*1.5,iw,ih)}}
  if(im.complete)run();else im.addEventListener('load',run);setInterval(run,125)}
 /* ---- menu: the still follows the section */
 function menu(){var P=one('[data-hl-pic]');if(!P)return;P.classList.add('js');var R=all('[data-hl-s]');function show(n){all('img',P).forEach(function(m){m.classList.toggle('on',m.getAttribute('data-n')===n)})}
  function mid(){var y=innerHeight*(innerWidth<701?.62:.5),b=R[0];R.forEach(function(e){var r=e.firstElementChild.getBoundingClientRect();if(r.height&&r.top<y)b=e});show(b.getAttribute('data-hl-s'))}onscroll(R[0].parentNode,mid)}
 /* ---- the waiter */
 var Q={
  n:function(){return ['hand','幾位？','How many of you?',[1,2,3,4,5,6,8,10].map(function(n){return [n,'',function(s){s.n=n;return 'when'},'num']})]},
  when:function(s){return ['tables',s.n===1?'一個人，坐窗邊吧。':'喝茶，還是吃飯？',s.n===1?'Just you? Take the window. Dim sum, or dinner?':'Dim sum, or dinner?',[['喝茶','Dim sum, until four',function(){return 'dim'}],['吃飯','Dinner, from half past five',function(){return 'roast'}]]]},
  dim:function(s){return ['steamers','蒸籠到了，要什麼？','The baskets are here. Take as many as you like.',['hargow','siumai','feet','cheung','lotus','custard'],'green',Math.ceil(s.n/3)]},
  roast:function(s){return ['geese','燒鵝還剩三隻，先留半隻？','Three geese left. Shall I put some aside?',[['燒鵝','Goose, '+(s.n>3?'a whole one':'half'),function(s){s.d.goose=s.n>3?2:1;return 'wok'}],['叉燒','Char siu',function(s){s.d.charsiu=Math.ceil(s.n/4);return 'wok'}],['白切雞','Poached chicken, half',function(s){s.d.poached=Math.ceil(s.n/5);return 'wok'}],['不要燒味','No roast tonight',function(){return 'wok'}]]]},
  wok:function(s){return ['wok','熱的呢？','And from the wok? Take as many as you like.',['hofun','gulo','squid','clams'],'green',Math.ceil(s.n/5)]},
  green:function(s){return ['profile','沒有青菜，你媽會知道的。','No greens? Your mother will hear about it.',[['好，炒豆苗','Fine. Pea shoots, garlic',function(s){s.d.peas=Math.ceil(s.n/5);return s.w}],['真的不要','Let her',function(s){s.g=1;return s.w}]]]},
  rice:function(s){return ['claypot',s.g?'好，我不說。飯呢？':'煲仔飯要等，現在落單？',s.g?'Then I will say nothing. What about rice?':'Claypot rice takes 25 minutes. Shall I send it in now?',[['臘味','Cured sausage and duck',pot('sausage')],['滑雞冬菇','Chicken and mushroom',pot('chickpot')],['海鮮','Squid and prawn',pot('seapot')],['不要飯','No rice',function(){return 'tea'}]]]},
  tea:function(){return ['teapot','喝什麼茶？','Which tea?',Object.keys(TEAS).map(function(k){return [TEAS[k][0],TEAS[k][1],function(s){s.tea=k;return 'end'}]})]}};
 function pot(k){return function(s){s.d[k]=Math.ceil(s.n/4);return 'tea'}}
 function waiter(){var h=one('[data-hl-talk]'),end=one('[data-hl-end]');if(!h)return;var A=one('[data-as]',h),line=one('[data-line]',h),back=one('[data-back]',h),B=[],s,cur;
  function ask(k,quiet){cur=k;var q=Q[k](s),multi=typeof q[3][0]==='string';h.classList.toggle('first',k==='n');one('h1',h).hidden=k!=='n';
   all('[data-k]',h).forEach(function(e){e.classList.toggle('on',e.getAttribute('data-k')===q[0])});line.innerHTML=pair(q[1],q[2]);back.hidden=!B.length;A.innerHTML='';
   function btn(z,e,f,c){var b=d.createElement('button');b.type='button';if(c)b.className=c;b.innerHTML='<b lang="zh-Hant">'+z+'</b>'+(e?'<span>'+e+'</span>':'');b.onclick=function(){f(b)};A.appendChild(b);return b}
   function next(f){return function(){var o=JSON.stringify(s);var to=f(s);B.push([cur,o]);if(to==='end')done();else ask(to)}}
   if(multi){q[3].forEach(function(id){var b=btn(D[id][0].replace('豉汁',''),D[id][1]+', '+D[id][2],function(b){if(s.d[id])delete s.d[id];else s.d[id]=q[5];b.setAttribute('aria-pressed',!!s.d[id])});b.setAttribute('aria-pressed',!!s.d[id])});btn('就這些','That will do',next(function(s){s.w=k==='dim'?'tea':'rice';return q[4]}),'done')}
   else q[3].forEach(function(o){btn(o[0],o[1],next(o[2]),o[3])});
   if(!quiet)line.focus({preventScroll:true})}
  function start(quiet){s={n:2,d:{},tea:'puer'};B=[];h.hidden=false;end.hidden=true;ask('n',quiet)}
  function done(){S={n:s.n,d:s.d,tea:s.tea,from:'talk'};save();open();scrollTo(0,0)}
  open=function(){var L={talk:['我重複一次。','Let me read that back.'],set:['這桌，廚房很熟。','The kitchen knows this one by heart.']}[S.from]||['剛才點的，還在。','What you ordered is still here.'];h.hidden=true;end.hidden=false;one('[data-l1]',end).textContent=L[0];one('[data-l2]',end).textContent=L[1]};
  back.onclick=function(){var b=B.pop();if(b){s=JSON.parse(b[1]);ask(b[0])}};
  one('[data-hl-again]').onclick=function(){S={n:2,d:{},tea:'puer'};save();start();scrollTo(0,0)};
  one('[data-hl-more]').onchange=function(){if(this.value){qty(this.value,(S.d[this.value]||0)+1);this.value=''}};
  var was=has();if(was)open();else start(1);
  /* a dish added on the menu page brings the slip back */
  var old=draw;draw=function(){old();if(has()&&!seen(h)&&!seen(end)&&end.hidden)open()}}
 /* ---- light boxes */
 function boxes(){var h=one('[data-hl-boxes]');if(!h)return;var r=one('input',h),o=one('output',h);function tm(v){v=v%24;return Math.floor(v)+':'+(v%1?'30':'00')}
  function lit(){var v=+r.value;o.textContent=tm(v);r.setAttribute('aria-valuetext',tm(v));all('article',h).forEach(function(b){var a=+b.getAttribute('data-a'),z=+b.getAttribute('data-z'),on=v>=a&&v<z;b.classList.toggle('off',!on);one('[data-st]',b).textContent=on?'Ready now, gone by '+tm(z):v<a?'Not ready until '+tm(a):'Gone since about '+tm(z)})}
  try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Hong_Kong',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).split(':'),t=+p[0]%24+(+p[1]>=30?.5:0);if(t<1)t+=24;if(t>=11)r.value=t}catch(e){}
  r.addEventListener('input',lit);lit()}
 /* ---- the call sheet */
 function sheet(){var f=one('[data-hl-form]');if(!f)return;var w=one('[data-w]',f),E=f.elements,t=new Date();function iso(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)}
  E.date.min=iso(t);t.setDate(t.getDate()+1);if(t.getDay()===2)t.setDate(t.getDate()+1);E.date.value=iso(t);
  function check(){var n=+E.people.value,r=E.room.value,x=E.date.value?new Date(E.date.value+'T12:00'):null,h=E.time.value.split(':'),v=(+h[0]||24)+h[1]/60,m=[],b=0;
   if(x&&x.getDay()===2){m.push('We are closed on Tuesdays. Any other day.');b=1}
   if(r==='red'&&(n<8||n>14)){m.push('The Red room is for 8 to 14.');b=2}if(r==='moon'&&(n<4||n>8)){m.push('The Moon room is for 4 to 8.');b=2}if(r==='hall'&&n>10){m.push('For more than ten, take the Red room.');b=2}
   if(v>=16&&v<17.5)m.push('Between four and half past five there is only tea and roast on rice.');
   if(S.d.goose&&v<17)m.push('There is goose on your slip, and the goose is not ready before five.');
   if(v>=16&&['hargow','siumai','bao','cheung','turnip','feet','ribs','lotus','custard'].some(function(k){return S.d[k]}))m.push('There is dim sum on your slip, and it stops at four.');
   E.date.setCustomValidity(b===1?m[0]:'');E.people.setCustomValidity(b===2?m[m.length-1]:'');w.hidden=!m.length;w.textContent=m.join(' ')}
  var last='';room=function(){var r=get('hl-room'),k=r+'|'+S.n+'|'+has();if(k!==last){last=k;if(r)E.room.value=r;if(has())E.people.value=Math.min(14,S.n)}check()};
  f.addEventListener('input',check);f.addEventListener('change',check);room()}
 /* ---- 1968 opens out into now */
 function wide(){var h=one('[data-hl-wide]');if(!h)return;var b=h.firstElementChild;if(calm){b.style.setProperty('--k',1);return}onscroll(h,function(){var r=h.getBoundingClientRect();if(!r.height)return;var k=Math.max(0,Math.min(1,(-r.top/(r.height-innerHeight)-.08)/.62));b.style.setProperty('--k',(k*k*(3-2*k)).toFixed(4))})}
 /* ---- four minutes on foot */
 function walk(){var h=one('[data-hl-walk]');if(!h)return;var o=one('[data-tc]',h),L=all('li',h);function z(n){return ('0'+Math.floor(n)).slice(-2)}
  onscroll(h,function(){var y=innerHeight*.5,P=L.map(function(e){var r=one('figure',e).getBoundingClientRect();return [r.top+r.height/2,+e.getAttribute('data-t')]}),t=0;y=Math.min(y,P[0][0]+pageYOffset);if(P[0][0]<y){t=P[P.length-1][1];for(var i=0;i<P.length-1;i++)if(P[i][0]<y&&P[i+1][0]>=y){t=P[i][1]+(P[i+1][1]-P[i][1])*(y-P[i][0])/(P[i+1][0]-P[i][0]);break}}o.textContent='00:'+z(t/60)+':'+z(t%60)+':'+z(t%1*25)})}
 function start(){toc();film();menu();waiter();boxes();sheet();wide();walk();draw()}
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
})();
