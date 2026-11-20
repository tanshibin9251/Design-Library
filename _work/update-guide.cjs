const fs=require('fs');
const file='build/build.py';let s=fs.readFileSync(file,'utf8');
const a=s.indexOf('def guide_html(cat):'),b=s.indexOf('PV_HASH =',a);
if(a<0||b<0)throw Error('Missing guide block');
s=s.slice(0,a)+`def guide_html(cat):
    counts = cat["counts"]
    summary = " · ".join(f"{counts.get(kind, 0)} {name}" for kind, name in
                         (("template", "templates"), ("effect", "effects"),
                          ("transition", "transitions"), ("graphic", "designs"),
                          ("asset", "assets")))
    return read(SRC / "guide.html").replace("{{COUNTS}}", summary)
`+s.slice(b);
fs.writeFileSync(file,s);
let c=fs.readFileSync('build/catalog.py','utf8');
c=c.replace(/license="[^"]*", format=x\["format"\]/,()=>`license=x["license"], format=x["format"]`);
c=c.replace(/license="[^"]*", tokens=dict\(colors=g\["colors"\]/,()=>`license=g["license"], tokens=dict(colors=g["colors"]`);
fs.writeFileSync('build/catalog.py',c);
let app=fs.readFileSync('build/src/app.js','utf8');
app=app.replace(`ss=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}`,`ss=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}}`);
app=app.replace(`ss('dl_projects_v1',JSON.stringify(PROJECTS));ss('dl_favs',JSON.stringify(FAV))`,`const stored=ss('dl_projects_v1',JSON.stringify(PROJECTS));ss('dl_favs',JSON.stringify(FAV));if(!stored)toast('Browser storage unavailable. Back up your projects before closing.')`);
app=app.replace(`alt="">\`;\nfunction card`,`alt="" onerror="this.style.display='none';this.parentElement.classList.add('preview-missing')">\`;\nfunction card`);
fs.writeFileSync('build/src/app.js',app);
console.log('Guide rewritten; actual licence metadata preserved.');
