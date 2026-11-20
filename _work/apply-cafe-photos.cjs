const fs = require('fs');
const path = require('path');
const dir = 'library/templates/cafe-bakery';
const manifestPath = path.join(dir, 'images.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const dimensions = {morning:[3235,4852],bread:[3761,3761],croissant:[3000,4000],pastries:[2768,1848],coffee:[5333,4000],interior:[3024,4032],baking:[4004,6000],cake:[4000,5000]};
for (const image of manifest.images) [image.original_width,image.original_height] = dimensions[image.id];
fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\n');
const images = Object.fromEntries(manifest.images.map(x=>[x.id,x]));
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function photo(id, cls='', w=1440,h=1440,hero=false,decorative=false){
 const x=images[id];
 return `<figure class="cb-photo ${cls}"${decorative?' aria-hidden="true"':''}><span class="cb-photo-fallback" aria-hidden="true">${esc(x.alt)} · photo unavailable</span><img src="${x.url}?auto=format&amp;fit=crop&amp;w=${w}&amp;h=${h}&amp;q=82" width="${w}" height="${h}" alt="${decorative?'':esc(x.alt)}" ${hero?'fetchpriority="high"':'loading="lazy"'} decoding="async" onerror="this.hidden=true;this.previousElementSibling.removeAttribute('aria-hidden')"></figure>`;
}
const read = name => fs.readFileSync(path.join(dir,name),'utf8');
const write = (name,s) => fs.writeFileSync(path.join(dir,name),s+'\n');
let home=read('pages/home.html');
if(home.includes('cb-photo-hero')) throw Error('Photo edition already applied');
const hero = `<section class="cb-hero cb-photo-hero"><div class="cb-hero-copy"><span class="eyebrow">Bangsar · Your morning, made slowly</span><h1>Bread worth <em>waking up</em> for.</h1><p>Slow-fermented sourdough, buttery croissants and a very good reason to take your time.</p><div class="cb-actions"><a class="cb-btn" href="{{p:order}}">Order ahead</a><a class="cb-btn o" href="{{p:menu}}">See the menu</a></div><div class="cb-hero-note"><span>01 / Freshly baked</span><p>A little flour. A little patience.<br>Something good, every morning.</p></div></div><div class="cb-hero-visual">${photo('morning','cb-hero-image',1920,2400,true)}<span class="cb-photo-stamp">Baked early.<br>Gone by noon.</span><div class="cb-board cb-hero-board"><h3>Today at the counter</h3><ul><li><span>Country sourdough</span><b>RM 16</b></li><li><span>Butter croissant</span><b>RM 7.5</b></li><li><span>Flat white</span><b>RM 11</b></li></ul><a href="{{p:bakes}}">See today’s bakes →</a></div></div></section>`;
home=hero+home.slice(home.indexOf('</section>')+'</section>'.length);
home=home.replaceAll('Kaya bun','Morning pastries').replace('Pandan jam, brown butter','A fresh selection from the counter');
const story=`<section class="cb-sec"><div class="in cb-story-row">${photo('baking','cb-story-image',1920,1440)}<div class="cb-story-copy"><span class="eyebrow">A slower kind of good</span><h2>More time.<br>Better bread.</h2><p>Good bread begins long before the doors open. Flour, water and a little patience — that’s the rhythm we like.</p><a class="cb-text-link" href="{{p:story}}">A little about us ↗</a><small>Illustrative craft photography.</small></div></div></section>`;
const last=home.lastIndexOf('<section class="sec dark">');
home=home.slice(0,last)+story+`<section class="cb-photo-cta">${photo('pastries','cb-cta-background',2400,1600,false,true)}<div class="cb-cta-paper"><span class="eyebrow">Your morning, on your time</span><h2>Good things.<br>No queue.</h2><p>Choose your favourites and explore a pick-up request.</p><a class="cb-btn" href="{{p:order}}">Plan your pick-up ↗</a></div></section>`;
const lookup={'Sourdough':'bread','Country sourdough':'bread','Croissant':'croissant','Butter croissant':'croissant','Morning pastries':'pastries','Flat white':'coffee','Cardamom knot':'pastries','Sesame baguette':'bread','Breakfast box':'morning','Meeting platter':'pastries','Bread subscription':'bread','Custom cake':'cake','Bakers (缺图)':'baking'};
function replacePhotos(s){return s.replace(/<div class="ph soft" data-l="([^"]*)"[^>]*><\/div>/g,(full,label)=>lookup[label]?photo(lookup[label],label==='Bakers (缺图)'?'cb-story-image':'',1440,label==='Bakers (缺图)'?1080:1440):full)}
write('pages/home.html',replacePhotos(home));
for(const name of ['bakes','catering','story']){
 let s=read('pages/'+name+'.html');
 s=replacePhotos(s);
 if(name==='bakes')s=s.replaceAll('Cardamom knot','Morning pastries').replaceAll('Sesame baguette','Sourdough slices');
 if(name==='catering')s=s.replace('<div class="in">','<div class="in"><p class="cb-demo-note">Package photographs are illustrative serving ideas. Replace them with your own menu photography before launch.</p>');
 if(name==='story')s=s.replace('Replace with your story.','This is a sample café story: a small neighbourhood bakehouse, slow mornings and bread made with patience. Replace it with your own people, process and photographs.');
 write('pages/'+name+'.html',s);
}
let menu=read('pages/menu.html');
menu=menu.replace('<div class="in">',`<div class="in"><div class="cb-photo-pair">${photo('morning','',1920,1440)}${photo('coffee','',1920,1440)}</div>`);
write('pages/menu.html',menu);
let visit=read('pages/visit.html');
visit=visit.replace('<div class="in split">',`<div class="in"><div class="cb-story-row">${photo('interior','cb-story-image',1920,1440)}<div><h2>Come for coffee.<br>Stay for the morning.</h2><p class="cb-demo-note">Café atmosphere reference, not a photograph of this address. Contact details are sample data; add your real location and map before launch.</p></div></div></div></section><section class="cb-sec"><div class="in split">`);
write('pages/visit.html',visit);
write('pages/order.html',`<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="{{p:home}}">Home</a><span>/</span><b>Order ahead</b></div><h1>Your morning, ready to go.</h1></div></section><section class="cb-sec"><div class="in cb-order-layout"><div>${photo('pastries','cb-wide-photo',2160,1440)}<h2>A little planning.<br>A very good morning.</h2><p>Choose your favourites and a sample pick-up slot.</p><p class="cb-demo-note">Interactive demo only. No order is sent, no payment is collected and no pick-up is reserved.</p></div><form class="cb-order-demo"><label class="fld"><span>Your name</span><input name="customer" autocomplete="name" required maxlength="100"></label><label class="fld"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label><label class="fld"><span>What would you like?</span><textarea name="items" rows="4" required maxlength="1000" placeholder="2 croissants, 1 country sourdough"></textarea></label><fieldset><legend>Sample pick-up time</legend><div class="cb-slot">${['7:30','8:30','10:00','12:30','15:00'].map((t,i)=>`<label><input type="radio" name="slot" value="${t}"${i===0?' checked':''}><span>${t}</span></label>`).join('')}</div></fieldset><button class="cb-btn" type="submit">Preview pick-up request</button><output role="status" aria-live="polite"></output></form></div></section><script>(function(){var f=document.querySelector('.cb-order-demo');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();if(!f.reportValidity())return;f.querySelector('output').textContent='Demo request prepared for '+f.elements.customer.value.trim()+' at '+f.elements.slot.value+'. Nothing has been sent or reserved.'})})();</script>`);
let nav=read('nav.html');
const marker='</style>';
const css=fs.readFileSync('_work/cafe-photo-edition.css','utf8');
nav=nav.replace(marker,()=>css+'\n'+marker);
const links=[['home','Home'],['menu','Food & coffee'],['bakes','Today’s bakes'],['order','Order ahead'],['catering','Catering'],['story','Our story'],['visit','Find us'],['faq','FAQ']];
const mobile=`<details class="cb-mobile-nav"><summary>Menu</summary><nav aria-label="Café navigation">${links.map(([slug,label])=>`<a href="{{p:${slug}}}">${esc(label)}</a>`).join('')}</nav></details>`;
nav=nav.replace('</div></header>',()=>mobile+'</div></header>');
write('nav.html',nav);
let footer=read('footer.html');
const credit=`<details class="cb-credits"><summary>Illustrative photography &amp; credits</summary><p>Stock images illustrate the layout, not the actual café, staff or exact products. Photos remain hosted remotely and need an internet connection. Replace with your own photography for a real business.</p><ul>${manifest.images.map(x=>`<li><a href="${x.source}" target="_blank" rel="noopener noreferrer">${esc(x.author)}</a></li>`).join('')}</ul><p>Free collection photographs used under the <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash License</a>. No original photo files are included in downloads.</p></details>`;
footer=footer.replace('<div class="copy">',()=>credit+'<div class="copy">');
write('footer.html',footer);
console.log('Updated cafe-bakery: 7 content pages, shared styling/navigation/credits, and verified source metadata.');
