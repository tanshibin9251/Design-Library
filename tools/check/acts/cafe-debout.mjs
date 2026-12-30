export default async({ok,e,go,ck,tx,set,eq,sl,W})=>{
 const place=()=>e("document.documentElement.dataset.place"),sum='[data-bk] [data-el=sum]';
 await go('home');ok('starts in the salle',await place()==='salle',await place());
 await eq('tray price','.cd-trays .cd-rm','RM 26');
 await ck('.cd-place[data-set=comptoir]');ok('counter',await place()==='comptoir');await eq('no trays at the counter','.cd-trays .cd-rm','Seated only');await eq('counter not booked',sum,/^The counter is never booked/);
 ok('walk in shown',await e("!document.querySelector('[data-el=walk]').hidden&&document.querySelector('[data-el=keep]').hidden"));
 await ck('.cd-place[data-set=terrasse]');await eq('terrace price','.cd-trays .cd-rm','RM 30');
 ok('one place pressed',await e("document.querySelectorAll('.cd-places [aria-pressed=true]').length")===1);
 await ck('.cd-pick',2);ok('pastry photo follows',await e("[...document.querySelectorAll('.cd-show img')].findIndex(i=>i.classList.contains('cd-on'))")===2);
 await ck('[data-el=days] button',2);await ck('[data-t=terrasse] .cd-chip',2);await ck('[data-el=more]');await eq('home booking',sum,/, 11\.00, a table for three on the terrasse$/);
 const home=await tx(sum);
 await go('book');const here=await tx(sum);ok('booking carried over',here.startsWith(home.split(', a table')[0])&&/for three on the terrasse/.test(here),[home,here]);
 ok('needs a table first',await e("document.querySelector('[data-bk=page] [data-el=keep]').disabled"));
 ok('three do not fit at two',await e("[...document.querySelectorAll('.cd-tb')].every(b=>!/too small/.test(b.textContent)||b.disabled)"));
 await ck('[data-el=less]');await ck('.cd-tb:not(:disabled)');await eq('table chosen',sum,/, table \d+ for two on the terrasse\.$/);
 await ck('[data-bk=page] [data-set=salle]');ok('changes room',await place()==='salle');if(!await e("!!document.querySelector('.cd-tb:not(:disabled)')"))await ck('[data-t=salle] .cd-chip',4);
 await ck('.cd-tb:not(:disabled)');await set('[name=name]','Aina');await set('[name=phone]','012');await ck('[data-bk=page] [data-el=keep]');await eq('says it is a sample','[data-bk=page] [data-el=sent]',/^This is a sample page/);
 await go('breakfast');await eq('own tray','[data-el=tray-rm]','RM 26');await e("document.querySelector('[name=beside][data-n=\"A soft egg\"]').click()");await sl(80);await eq('egg added','[data-el=tray-rm]','RM 32');await eq('egg named','[data-el=tray-sum]','Allongé, croissant and a soft egg');
 await ck('.cd-swap [data-set=terrasse]');await eq('terrace tray','[data-el=tray-rm]','RM 36');
 await go('menu');ok('place kept on the card',await place()==='terrasse');await ck('.cd-chooser [data-set=comptoir]');ok('column pressed',await e("[...document.querySelectorAll('thead [data-set=comptoir]')].every(b=>b.getAttribute('aria-pressed')==='true')"));
 ok('current page marked',await e("(document.querySelector('.cd-rail [aria-current]')||{}).textContent")==='The card');
 await go('find');await e("document.querySelector('.cd-faq details').open=true");ok('answer opens',await e("document.querySelector('.cd-faq details p').offsetHeight")>0);ok('one day marked',await e("document.querySelectorAll('.cd-now').length")===1);
 if(W<=1080){await go('house');await e("document.querySelector('.cd-small summary').click()");await sl(200);ok('phone menu opens',await e("document.querySelector('.cd-small nav').getBoundingClientRect().height")>200)}
};
