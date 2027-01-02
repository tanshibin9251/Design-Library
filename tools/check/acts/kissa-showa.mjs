export default async({ok,e,go,ck,sl,W})=>{
 await go('home');await e("localStorage.removeItem('kissa-showa-lang')");await go('home');
 const shown=()=>e("getComputedStyle(document.querySelector('main h2 .km-j')).display!=='none'");
 ok('japanese first',await shown());await ck('[data-km-lang=en]',0,300);ok('english headings',!(await shown()));
 await go('menu');ok('kept',await e("document.documentElement.dataset.km")==='en');await ck('[data-km-lang=ja]',0,300);ok('back',await e("document.documentElement.dataset.km")==='ja');
}
