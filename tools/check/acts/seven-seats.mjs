export default async({ok,e,go,ck,tx,set,eq,W})=>{
 const slip=k=>`[data-slip] [data-el=${k}]`,n=s=>e(`document.querySelectorAll('${s}').length`),pressed=s=>e(`document.querySelector('${s}').getAttribute('aria-pressed')==='true'`);
 await go('home');await e("localStorage.removeItem('sv-slip')");await go('book');await go('home');
 // 首页：打开一贯
 ok('one piece open',await n('.sv-fan .sv-on')===1);await ck('.sv-fan button[data-f="0"]');ok('opens the first piece',await e("document.querySelector('.sv-f[data-f=\"0\"]').classList.contains('sv-on')&&getComputedStyle(document.querySelector('.sv-f[data-f=\"0\"] figure')).display!=='none'"));
 // 点掉不能吃的
 const was=await pressed('.sv-cant [data-off="4"]');if(!was)await ck('.sv-cant [data-off="4"]');await eq('prawn becomes egg',slip('off'),'車海老，換成玉子');
 await ck('.sv-cant [data-off="0"]');await eq('two swaps',slip('off'),/縞鯵，換成章魚.*車海老，換成玉子/s);ok('photo follows',await e("[...document.querySelectorAll('.sv-swap [data-photo]')].filter(x=>!x.hidden).map(x=>x.dataset.photo).join()")==='octopus');
 await ck('.sv-cant [data-back]');await eq('all seven back',slip('off'),'都可以吃');
 // 日子、场次、位子
 ok('six days',await n('.sv-days button')===6);const day=await e("[...document.querySelectorAll('.sv-days button:not(:disabled)')].pop().dataset.iso");await ck(`.sv-days [data-iso="${day}"]`);ok('day pressed',await pressed(`.sv-days [data-iso="${day}"]`));
 ok('no Monday',await e("[...document.querySelectorAll('.sv-days button')].every(b=>new Date(b.dataset.iso+'T00:00Z').getUTCDay()!==1)"));
 const p=()=>n('.sv-home .sv-sit [aria-pressed=true]'),a=await p();ok('seats picked for you',a>0);await eq('total matches seats',slip('total'),'RM '+(a*420).toLocaleString('en'));
 await ck('.sv-home .sv-sit [aria-pressed=true]');await eq('one seat less',slip('total'),'RM '+((a-1)*420).toLocaleString('en'));
 ok('taken seats closed',await e("[...document.querySelectorAll('.sv-home .sv-sit button')].every(b=>b.disabled===!b.querySelector('i').className)"));
 // 忌口页
 await go('cannot-eat');await ck('[data-diet=raw]');await eq('five swaps written','[data-el=dietsay]',/赤身，換成穴子/);await ck('[data-diet=egg]');await eq('egg respected','[data-el=dietsay]',/不能吃蛋/);ok('no egg swap',!/換成玉子/.test(await tx('[data-el=dietsay]')));
 await go('book');await eq('carried to the slip',slip('off'),/縞鯵，換成章魚/);await ck('.sv-bp [data-off="4"]');await eq('sixth asks to call','.sv-bp [data-el=swapnote]',/先打電話/);
 await go('cannot-eat');await ck('[data-diet=raw]');await ck('[data-diet=egg]');await ck('[data-diet=gluten]');await go('book');await eq('salt note',slip('off'),'醬油改成鹽');
 // 日历
 ok('five weeks',await n('.sv-day')===35);const last=await e("[...document.querySelectorAll('.sv-day[data-iso]')].pop().dataset.iso");await ck(`.sv-day[data-iso="${last}"]`);await eq('date follows',slip('date'),new RegExp(`^${+last.slice(5,7)}月${+last.slice(8)}日`));
 ok('one day pressed',await n('.sv-day[aria-pressed=true]')===1);
 await ck('[data-book] [type=submit]');await eq('asks for a name','[data-el=sent]','還沒寫名字。');await set('[name=name]','Mei');await set('[name=phone]','012');await ck('[data-book] [type=submit]');await eq('says it is a sample','[data-el=sent]',/^這是示範網站/);
 ok('name not kept',!/Mei|012"/.test(await e("localStorage['sv-slip']")));
 await go('tonight');ok('this month framed',await e("document.querySelector('.sv-mo .sv-now')===document.querySelectorAll('.sv-mo span')[new Date(Date.now()+288e5).getUTCMonth()+1]"));
 ok('current page marked',await e("(document.querySelector('.sv-nav [aria-current]')||{}).textContent")==='今晚七貫');
 if(W<=1023){await e("document.querySelector('.sv-menu summary').click()");ok('phone menu opens',await e("document.querySelector('.sv-menu nav').getBoundingClientRect().height")>200)}
};
