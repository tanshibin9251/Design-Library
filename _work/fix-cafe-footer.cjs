const fs = require('fs');
const folder = 'library/templates/cafe-bakery/';
const old = fs.readFileSync(folder+'footer.html','utf8');
const start = old.indexOf('<details class="cb-credits">');
const end = old.indexOf('</details>',start)+'</details>'.length;
if(start<0)throw new Error('Missing photo credits');
const credits=old.slice(start,end);
fs.writeFileSync(folder+'footer.html',`<footer class="cb-foot">
  <div class="cb-footer-inner">
    <div class="cb-footer-grid">
      <div class="cb-footer-brand">
        <a class="cb-footer-logo" href="{{p:home}}" aria-label="Crumb and Co, home"><span aria-hidden="true">C</span>Crumb &amp; Co</a>
        <p class="cb-footer-message">A good morning.<br>A little slower.</p>
        <p class="cb-footer-description">Sourdough, buttery croissants<br>and a proper cup of coffee.</p>
        <p class="cb-footer-address">12 Jalan Telawi, Bangsar<br>Sample café location</p>
      </div>
      <nav class="cb-footer-nav" aria-label="Café links">
        <h2>At the café</h2>
        <ul>
          <li><a href="{{p:menu}}">Food &amp; coffee</a></li>
          <li><a href="{{p:bakes}}">Today’s bakes</a></li>
          <li><a href="{{p:order}}">Order ahead</a></li>
          <li><a href="{{p:catering}}">Catering</a></li>
        </ul>
      </nav>
      <nav class="cb-footer-nav" aria-label="Visit links">
        <h2>Come say hello</h2>
        <ul>
          <li><a href="{{p:story}}">Our story</a></li>
          <li><a href="{{p:visit}}">Find us</a></li>
          <li><a href="{{p:faq}}">Questions &amp; answers</a></li>
        </ul>
      </nav>
    </div>
    <div class="cb-footer-bottom"><p>© 2026 Crumb &amp; Co. <span>Template demo.</span></p><a href="{{p:privacy}}">Privacy policy</a></div>
    ${credits}
  </div>
</footer>
`);
const css=`
/* Footer: explicit grid and text colors; independent of shared .foot styles. */
.cb-foot{background:var(--c-primary);color:var(--on-primary);padding:0;border-top:1px solid color-mix(in srgb,var(--on-primary) 16%,transparent)}
.cb-footer-inner{max-width:var(--w);margin:0 auto;padding:clamp(40px,5vw,72px) 24px 18px;box-sizing:border-box}
.cb-footer-grid{display:grid;grid-template-columns:minmax(0,1.8fr) repeat(2,minmax(0,1fr));gap:clamp(28px,5vw,80px);align-items:start;padding-bottom:40px}
.cb-footer-brand{max-width:360px;min-width:0}.cb-footer-logo{display:inline-flex;align-items:center;gap:10px;color:var(--on-primary);font:400 30px/1.15 var(--f-head);text-decoration:none;min-height:44px}
.cb-footer-logo>span{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:50%;background:var(--c-accent);color:var(--on-accent);font:400 18px var(--f-head);rotate:-8deg}
.cb-foot .cb-footer-message{font:400 25px/1.3 var(--f-head);color:var(--on-primary);margin:22px 0 12px;letter-spacing:-.02em}
.cb-foot .cb-footer-description,.cb-foot .cb-footer-address{font:400 15px/1.7 var(--f-body);color:var(--on-primary);margin:0;opacity:.85}.cb-foot .cb-footer-address{margin-top:16px;font-size:13px;opacity:.72}
.cb-foot .cb-footer-nav h2{font:600 12px/1.4 var(--f-body);letter-spacing:.14em;text-transform:uppercase;color:var(--on-primary);margin:12px 0 20px}
.cb-foot .cb-footer-nav ul{display:grid;gap:0;list-style:none;margin:0;padding:0}.cb-foot .cb-footer-nav li{list-style:none;margin:0;padding:0}
.cb-foot .cb-footer-nav a{display:inline-flex;align-items:center;min-height:44px;color:var(--on-primary);font:400 16px/1.5 var(--f-body);text-decoration:none;text-underline-offset:5px}
.cb-foot .cb-footer-nav a:hover,.cb-foot .cb-footer-bottom>a:hover{text-decoration:underline}.cb-foot a:focus-visible,.cb-foot summary:focus-visible{outline:2px solid var(--on-primary);outline-offset:4px;border-radius:3px}
.cb-footer-bottom{display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px dashed color-mix(in srgb,var(--on-primary) 35%,transparent);padding:15px 0 0}
.cb-foot .cb-footer-bottom p{font:400 12px/1.7 var(--f-body);margin:0;color:var(--on-primary)}.cb-footer-bottom p>span{opacity:.7}.cb-footer-bottom>a{display:inline-flex;align-items:center;min-height:44px;color:var(--on-primary);font:400 13px var(--f-body);text-decoration:none}
.cb-foot .cb-credits{margin:0;padding:0;border:0;color:var(--on-primary);font-size:12px}.cb-foot .cb-credits summary{padding:6px 0;min-height:44px;box-sizing:border-box;align-content:center;opacity:.75}.cb-foot .cb-credits p{color:var(--on-primary);margin:10px 0;max-width:85ch}.cb-foot .cb-credits ul{list-style:none;padding:0;gap:4px 20px}.cb-foot .cb-credits li{list-style:none}.cb-foot .cb-credits a{display:inline-flex;align-items:center;min-height:44px}
@media(max-width:800px){.cb-footer-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 24px;padding-bottom:28px}.cb-footer-brand{grid-column:1/-1;max-width:none}.cb-foot .cb-footer-message{margin-top:18px;font-size:24px}.cb-foot .cb-footer-nav h2{margin:0 0 12px}.cb-footer-inner{padding:40px 20px 12px}.cb-footer-logo{font-size:28px}.cb-foot .cb-footer-nav a{font-size:15px}.cb-footer-bottom{flex-wrap:wrap;gap:2px 16px}.cb-footer-bottom p{flex:1 1 200px}}
`;
let nav=fs.readFileSync(folder+'nav.html','utf8');
if(nav.includes('/* Footer: explicit grid'))throw new Error('Footer CSS already applied');
nav=nav.replace('</style>',()=>css+'</style>');
fs.writeFileSync(folder+'nav.html',nav);
console.log('Footer updated; photo credits preserved.');
