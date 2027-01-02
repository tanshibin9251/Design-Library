export default async({ok,e,go,ck,tx,eq,set,sl,W})=>{
 await go('breads');await e("localStorage.removeItem('cafe-bakery-order')");await go('breads');await eq('start','[data-cb-total]','RM 31');
 await ck('[data-cb-lines] [data-d="1"]',0,200);await eq('one more','[data-cb-total]','RM 53');
 await ck('[name=bread][value="Pastry box"]',0,200);await eq('added','[data-cb-total]','RM 79');
 await ck('[name=time][value="11 am"]',0,200);await eq('time','[data-cb-when]','Tomorrow, 11 am');
 await set('[name=who]','Aina');await set('[name=phone]','0120000000');await ck('[data-cb-order] [type=submit]');await eq('said','[data-cb-said]',/^Thank you/);
 await go('home');ok('bag count kept',await e("document.querySelector('[data-cb-bag]').textContent")==='4');
}
