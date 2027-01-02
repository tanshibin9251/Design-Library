export default async({ok,e,go,ck,eq,set,sl,W})=>{
 await go('takehome');await e("localStorage.removeItem('velvet-churn-box')");await go('takehome');
 const n=()=>e("document.querySelectorAll('[name=flavour]:checked').length");
 ok('three picked',await n()===3);await ck('[name=flavour][value="Dark chocolate"]',0,200);ok('still three',await n()===3);
 await ck('[name=size][value="One pint"]',0,200);ok('one only',await n()===1);await eq('name','[data-vc-name]','One pint');
 ok('price',await e("document.querySelector('[data-vc-lines]').lastChild.textContent")==='TotalRM 38');
 await set('[name=who]','Aina');await set('[name=phone]','0120000000');await ck('[data-vc-box] [type=submit]');await eq('said','[data-vc-said]',/^Thank you/);
}
