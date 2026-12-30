export default async({ok,e,go,ck,tx,set,eq,W})=>{
 const total='[data-slip] [data-el=total]',on=s=>e(`!!document.querySelector('${s}')&&!document.querySelector('${s}').hidden`);
 await go('home');await e("localStorage.removeItem('wf-slip')");await go('fish');await go('home');
 ok('starts with one fish',await e("[...document.querySelectorAll('.wf-hero [data-one]')].filter(x=>!x.hidden).length")===1);
 await eq('default total',total,'RM 296.00');
 await ck('.wf-strip [data-set="fish:2"]');ok('hero follows',await on('.wf-hero [data-one="2"]'));await eq('snapper total',total,'RM 118.00');
 await ck('.wf-strip [data-set="fish:0"]');await ck('.wf-hero [data-one="0"] [data-part=head]');await eq('one part','.wf-hero [data-one="0"] [data-el=sel]','選了魚頭，一共 RM 98。');await eq('part total',total,'RM 106.00');
 await ck('.wf-hero [data-one="0"] [data-part=tail]');await eq('two parts',total,'RM 152.00');
 await go('book');await eq('parts carried over',total,'RM 152.00');ok('parts chip shown',await on('[data-book] [data-set="way:parts"]'));
 await go('fish');await ck('.wf-bar [data-set="fish:3"]');ok('detail follows',await on('.wf-det [data-one="3"]'));await ck('.wf-det [data-one="3"] [data-set="w:1"]');
 ok('one weight pressed',await e("document.querySelectorAll('.wf-det [data-one=\"3\"] .wf-kg [aria-pressed=true]').length")===1);
 await go('book');await eq('small fish total',total,'RM 54.40');ok('four ways need a kilo',await e("document.querySelector('[data-book] [data-set=\"way:four\"]').disabled"));
 ok('cool room needs six',await e("document.querySelector('[data-set=\"seat:cool\"]').disabled"));await ck('[data-book] [data-set="people:6"]');ok('cool room opens',!await e("document.querySelector('[data-set=\"seat:cool\"]').disabled"));
 ok('seven days, one closed',await e("(d=>d.length===7&&d.filter(b=>b.disabled).length===1)([...document.querySelectorAll('[data-book] [data-el=days] button')])"));
 await ck('[data-book] [data-set="time:8.30"]');await eq('held for fifteen minutes','[data-slip] [data-el=hold]',/八點四十五分/);
 await go('shell');await ck('[data-add=lala]');await eq('added','[data-add=lala]','已經加進留魚單');await go('book');await eq('clams on the slip',total,'RM 80.40');
 await ck('[data-el=lines] button');await eq('clams off',total,'RM 58.40');
 for(const [i,t] of [[0,'RM 336.00'],[1,'RM 337.50'],[2,'RM 638.00']]){await ck(`[data-set-menu="${i}"]`);await eq('table '+(i+1),total,t)}
 await ck('[data-book] [type=submit]');await eq('asks for a name','[data-el=sent]','還沒寫名字。');await set('[name=name]','Mei');await set('[name=phone]','012');await ck('[data-book] [type=submit]');await eq('says it is a sample','[data-el=sent]',/^這是示範網站/);
 ok('name not kept',!/Mei|012/.test(await e("localStorage['wf-slip']")));
 await go('cook');await ck('[data-st="1.4"]');await eq('ten minutes','[data-el=m]','10');await eq('then oil','[data-el=m1]','11');
 await go('visit');await ck('[data-from=pen]');ok('route follows',await e("document.querySelectorAll('.wf-map path.wf-on').length===1&&document.querySelector('.wf-map path.wf-on').dataset.o==='pen'"));ok('directions follow',await on('[data-how=pen]'));
 ok('current page marked',await e("(document.querySelector('.wf-nav [aria-current]')||{}).textContent")==='怎麼來');
 if(W<=1023){await e("document.querySelector('.wf-menu summary').click()");ok('phone menu opens',await e("document.querySelector('.wf-menu nav').getBoundingClientRect().height")>200)}
};
