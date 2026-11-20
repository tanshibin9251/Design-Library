const fs=require('fs');
const file='build/src/app.js';let s=fs.readFileSync(file,'utf8');
function once(old,replacement){if(!s.includes(old))throw Error('Missing anchor: '+old.slice(0,100));s=s.replace(old,()=>replacement)}
function block(start,end,replacement){const a=s.indexOf(start),b=s.indexOf(end,a);if(a<0||b<0)throw Error('Missing block '+start);s=s.slice(0,a)+replacement+'\n'+s.slice(b)}
once("const C={},CACHE={};","S.scope='current';S.filterQueries={};S.filterExpanded={};S.moreTools=false;\nconst C={},CACHE={};");
once("const isFav=(k,s)=>FAV.includes(k+':'+s);",`let PROJECTS=DLState.migrate(sg('dl_projects_v1',''),FAV);
const activeProject=()=>PROJECTS.projects.find(p=>p.id===PROJECTS.active);
FAV=activeProject().items;
function saveProjects(){activeProject().items=FAV;ss('dl_projects_v1',JSON.stringify(PROJECTS));ss('dl_favs',JSON.stringify(FAV))}
const isFav=(k,s)=>FAV.includes(k+':'+s);`);
once("ss('dl_favs',JSON.stringify(FAV));return i<0","saveProjects();return i<0");
once("p.set('s',sec);put('q',S.q.trim());","p.set('s',sec);put('q',S.q.trim());if(S.scope==='all')p.set('scope','all');");
once("ss('dom',S.dom);S.q=g('q');","ss('dom',S.dom);S.q=g('q');S.scope=g('scope')==='all'?'all':'current';");
block('function fgroup(g){','function sideHTML()',`function fgroup(g){const[k,title,opts,field]=g,sel=S.f[k],query=(S.filterQueries[k]||'').toLowerCase();
 const rows=opts.map(o=>({o,total:DATA.templates.filter(x=>x[field].includes(o.id)).length,n:DATA.templates.filter(x=>passes(x,k)&&x[field].includes(o.id)).length})).filter(r=>r.total).sort((a,b)=>b.total-a.total);
 const matches=rows.filter(r=>!query||(r.o.name+' '+r.o.id+' '+(r.o.zh||'')).toLowerCase().includes(query));
 const visible=query||S.filterExpanded[k]?matches:matches.filter((r,i)=>i<7||sel.includes(r.o.id));
 const open=!S.col[k];let h=\`<div class="grp"><button class="tg filter-heading" data-col="\${k}" aria-expanded="\${open}"><span>\${title}\${sel.length?' · '+sel.length:''}</span>\${I(open?'chd':'chr')}</button>\`;
 if(open){if(rows.length>7)h+=\`<input class="filter-search" data-filter-query="\${k}" aria-label="Find \${title}" placeholder="Find \${title.toLowerCase()}…" value="\${esc(S.filterQueries[k]||'')}">\`;
 h+=visible.map(r=>\`<button class="li fl \${sel.includes(r.o.id)?'on':''} \${r.n||sel.includes(r.o.id)?'':'dim'}" data-f="\${k}:\${r.o.id}" aria-pressed="\${sel.includes(r.o.id)}"><i class="ck">\${sel.includes(r.o.id)?I('check'):''}</i><span class="nm">\${r.o.name}</span><span class="n">\${r.n}</span></button>\`).join('');
 if(!matches.length)h+='<p class="filter-none">No matching category</p>';
 if(rows.length>7&&!query)h+=\`<button class="li filter-more" data-filter-more="\${k}">\${S.filterExpanded[k]?'Show fewer':'Show all '+rows.length}</button>\`;}
 return h+'</div>'}
`);
once("if(S.sec==='asset')h+=assetSide();","if(S.scope==='all'&&S.q.trim())return h+'<p class=\"scope-note\">Searching all resources. Choose a category to use its filters.</p>';\n if(S.sec==='asset')h+=assetSide();");
once("const cardW=(x,k)=>`<div class=\"cw\">${card(x,k)}${favBtn(k,x.slug)}</div>`;","const cardW=(x,k)=>`<div class=\"cw\">${card(x,k)}${favBtn(k,x.slug)}${k==='template'?`<div class=\"capabilities\"><span>${x.format==='documents'?'Imported pages':'Customizable'}</span><span>Frontend demo</span>${x.review&&x.review.images?'<span>Images included as references</span>':''}</div>`:''}</div>`;");
once("function listInner(){const a=list();", "function listInner(){if(S.scope==='all'&&S.q.trim())return globalSearchView();const a=list();");
once("['newest','Newest']","['newest','Reverse featured']");
once("l1='Complete multi-page website templates. Open one full screen, click through every page from its menu, recolour and resize it, then copy the code or download the whole site.';l2='完整的多页面网站模板：全屏预览、点菜单浏览所有页面、改色改字体，最后复制代码或打包下载。'","l1='Find a design. Preview it, make it yours, then export.';l2='选设计 → 预览 → 定制 → 导出。'");
once("${tools}${body}`}","${searchTools()}${tools}${body}`}" );
once('<input id="q" placeholder=', '<input id="q" aria-label="Search library" placeholder=');
once("const tabs=kind==='template'?[['style','Customize'],['exp','Export']]", "const tabs=kind==='template'?[['info','Overview'],['style','Customize'],['exp','Export']]");
once("if(S.tab==='style'){","if(S.tab==='info'&&kind==='template')return h+templateOverview(x)+'</div>';\n if(S.tab==='style'){");
once("['prompt','Claude Code prompt']","['prompt','AI build prompt']");
once("h+=`<h5>Code</h5>${dlCard('HTML site'","h+=`<div class=\"export-help\"><h4>Where will you use it?</h4><p><b>HTML</b> — static hosting or a local preview.<br><b>PHP</b> — Hostinger with shared header/footer.<br><b>Elementor reference</b> — rebuild with widgets; cannot be imported as a Kit.<br><b>JSON</b> — portable source for AI tools.</p><p>These are frontend examples. Connect forms, accounts and orders separately. Remote photos and fonts need internet.</p></div><h5>Code</h5>${dlCard('HTML site'");
once('one tokens.css, no dependencies. Open index.html to run it.','shared CSS. Open index.html; external photos and fonts need internet.');
once("dlCard('Elementor kit'","dlCard('Elementor reference'");
once("const stage=S.cmp&&!isP", "const stage=S.cmp&&canCompare()&&!isP");
once('<div class="viewer"><div class="vbar"><button class="btn ghost" data-back>${I(\'chl\')} Back</button><div class="vt"><b>${x.name}</b><span class="zh">${x.zh||\'\'}</span></div>', '<div class="viewer library-viewer ${S.moreTools?\'tools-open\':\'\'}"><div class="vbar"><button class="btn ghost" data-back>${I(\'chl\')} Back</button><div class="vt"><b>${x.name}</b><span class="zh">${x.zh||\'\'}</span></div><button class="btn viewer-more" data-viewer-more aria-expanded="${S.moreTools}">More</button>');
once("${I('cmp')} Compare</button>","${I('cmp')} Compare edits</button>");
once("${themeBtn()}<button class=\"btn\" data-drawer=\"exp\">${isT?'Export':'Code'}", "${themeBtn()}${isT?'<button class=\"btn\" data-drawer=\"info\">Overview</button>':''}<button class=\"btn\" data-drawer=\"exp\">${isT?'Export':'Code'}");
once('Open the site through its web address (the template files are loaded from /api/).</small>', 'Check your connection and try again.</small><br><button class="btn" data-retry>Try again</button>');
once("function savedInner(){const L=", "function savedInner(){const L=");
once("let h=`<div class=\"head\"><div class=\"eyebrow\"><span class=\"tag t-g\">My list", "let h=projectControls()+`<div class=\"head\"><div class=\"eyebrow\"><span class=\"tag t-g\">My list");
once('Tap the heart on any card to keep it here, then hand your picks to Claude Code in one go.', 'Collect designs for one project, add a brief, then copy it to your AI tool.');
once('点卡片上的爱心把候选收在这里；挑好后一键交给 Claude Code。只保存在这个浏览器里。','按项目收藏、写备注，再交给 Claude Code 或 Codex。只保存在此浏览器，可备份恢复。');
once('Copy for Claude Code','Copy AI brief');
once("p?'Copied. Paste it into Claude Code':'Copied'", "p?'Copied. Paste into Claude Code or Codex':'Copied'");
once("return`I picked these from Design Library.", "return`Project: ${activeProject().name}\\nBrief: ${activeProject().notes||'(add your brief)'}\\n\\nI picked these from Design Library.");
once("if(c('[data-theme-toggle]'))",`if(c('[data-retry]')){render();return}
 if(c('[data-viewer-more]')){S.moreTools=!S.moreTools;const view=$('.library-viewer');if(view)view.classList.toggle('tools-open',S.moreTools);const b=$('[data-viewer-more]');if(b)b.setAttribute('aria-expanded',S.moreTools);return}
 if(c('[data-search-clear]')){S.q='';const q=$('#q');if(q){q.value='';q.focus()}relist();return}
 if(el=c('[data-filter-more]')){S.filterExpanded[el.dataset.filterMore]=!S.filterExpanded[el.dataset.filterMore];$('#side').innerHTML=sideHTML();return}
 if(c('[data-project-new]')){const name=prompt('Name this project');if(!name||!name.trim())return;if(PROJECTS.projects.length>=30){toast('Maximum 30 projects');return}const p={id:'p-'+Date.now(),name:name.trim().slice(0,80),items:[],notes:''};PROJECTS.projects.push(p);PROJECTS.active=p.id;FAV=p.items;saveProjects();render();return}
 if(c('[data-project-rename]')){const name=prompt('Project name',activeProject().name);if(name&&name.trim()){activeProject().name=name.trim().slice(0,80);saveProjects();render()}return}
 if(c('[data-project-export]')){saveProjects();download('design-library-projects.json',JSON.stringify(PROJECTS,null,2),'application/json');return}
 if(c('[data-project-import]')){$('#project-import').click();return}
 if(c('[data-theme-toggle]'))`);
once("S.sec=el.dataset.sec;relist();return", "S.sec=el.dataset.sec;S.scope='current';S.dom=['graphic','asset'].includes(S.sec)?'graphic':'website';ss('dom',S.dom);render();return");
once("FAV=[];ss('dl_favs','[]');", "FAV=[];saveProjects();");
once("S.dev=el.dataset.dev;render();return", "S.dev=el.dataset.dev;if(!canCompare())S.cmp=false;render();return");
once("S.cmp=!S.cmp;render();return", "if(!canCompare()){toast('Use desktop preview to compare edits');return}S.cmp=!S.cmp;render();return");
once("if(t.id==='q'){S.q=t.value;relist();return}",`if(t.id==='q'){S.q=t.value;relist();return}
 if(t.dataset.projectNotes!==undefined){activeProject().notes=t.value.slice(0,4000);saveProjects();return}
 if(t.dataset.filterQuery!==undefined){const k=t.dataset.filterQuery,pos=t.selectionStart;S.filterQueries[k]=t.value;$('#side').innerHTML=sideHTML();const input=$('[data-filter-query="'+k+'"]');if(input){input.focus();input.setSelectionRange(pos,pos)}return}`);
once("if(t.dataset.sort!==undefined)",`if(t.dataset.searchScope!==undefined){S.scope=t.value;relist();return}
 if(t.dataset.projectSelect!==undefined){PROJECTS.active=t.value;FAV=activeProject().items;saveProjects();render();return}
 if(t.id==='project-import'){importProjects(t);return}
 if(t.dataset.sort!==undefined)`);
once("addEventListener('resize',()=>{fitThumbs();fitG()});", "addEventListener('resize',()=>{if(S.cmp&&!canCompare()){S.cmp=false;if(S.route)render()}fitThumbs();fitG()});");
const helper=`
/* ---------- search, template capabilities and project collections ---------- */
function canCompare(){return DLState.canCompare(innerWidth,S.dev)}
function searchTools(){return \`<div class="search-tools"><label>Search range <select data-search-scope aria-label="Search range"><option value="current" \${S.scope==='current'?'selected':''}>\${SEC[S.sec][0]}</option><option value="all" \${S.scope==='all'?'selected':''}>All resources · 全库</option></select></label>\${S.q?'<button class="btn" data-search-clear>Clear search</button>':''}<a href="#/guide">How to use · 使用指南 ↗</a></div>\`}
function globalSearchView(){const q=S.q.trim().toLowerCase(),groups=KORDER.map(k=>({k,a:items(k).filter(x=>matchQ(x,q))})),total=groups.reduce((n,g)=>n+g.a.length,0);
 return \`<div class="head"><h1 class="title">Search the library</h1><p class="lede">\${total} matches for “\${esc2(S.q)}” <span class="zh">跨 Website 与 Graphic 搜索</span></p></div>\${searchTools()}\${groups.filter(g=>g.a.length).map(g=>\`<section class="search-group"><div class="search-group-heading"><h2>\${SEC[g.k][0]} <small>\${g.a.length}</small></h2><button class="btn" data-sec="\${g.k}">Browse this category</button></div><div class="grid \${g.k==='asset'?'agrid':''}">\${g.a.map(x=>cardW(x,g.k)).join('')}</div></section>\`).join('')||'<div class="empty">No matches. Try fewer words or another topic.</div>'}\`}
function templateOverview(x){const r=x.review||{},imported=x.format==='documents';return \`<div class="template-overview"><h2>\${esc2(x.name)}</h2><p>\${esc2(x.tag||'')}</p><div class="overview-facts"><div><b>\${x.pagelist.length}</b><span>pages</span></div><div><b>\${imported?'Imported':'Customizable'}</b><span>\${imported?'edit original CSS':'colours · fonts · spacing'}</span></div><div><b>Frontend</b><span>backend not included</span></div></div><h5>Before you use it</h5><ul><li>Replace demo copy, business details and images.</li><li>Connect forms, bookings, accounts and payments to your own service.</li><li>Preview each relevant page on mobile and check the exported files.</li><li>External photos and fonts require internet. Preview Live effects may differ from the exported site.</li></ul><h5>Source inspection</h5><p>\${r.images||0} image references · \${r.placeholders||0} image placeholders · \${r.forms||0} forms. These are structural counts, not a guarantee that functionality has been tested.</p><h5>Licence</h5><p>Code metadata: \${esc2(x.license||'See source documentation')}. External media retain their own terms; check any image credits.</p><h5>Pages</h5><div class="page-index">\${x.pagelist.map(p=>\`<button class="btn" data-overview-page="\${p.slug}">\${esc2(p.label)}</button>\`).join('')}</div><div class="btnrow"><button class="btn dark" data-drawer="style">Customize</button><button class="btn" data-drawer="exp">Choose export</button></div></div>\`}
function projectControls(){const p=activeProject();return \`<section class="project-controls"><div class="project-toolbar"><label>Project <select data-project-select aria-label="Project">\${PROJECTS.projects.map(x=>\`<option value="\${x.id}" \${x.id===p.id?'selected':''}>\${esc2(x.name)} (\${x.items.length})</option>\`).join('')}</select></label><button class="btn" data-project-new>New project</button><button class="btn" data-project-rename>Rename</button><button class="btn" data-project-export>Back up projects</button><button class="btn" data-project-import>Restore backup</button><input type="file" id="project-import" accept="application/json,.json" hidden></div><label class="project-note">Project brief / 项目备注<textarea data-project-notes maxlength="4000" rows="3" placeholder="Goal, audience, brand and what to build…">\${esc2(p.notes)}</textarea></label><p class="project-help">Saved only in this browser. Backups include picks and notes, not current preview customizations. Restore adds projects without replacing existing ones.</p></section>\`}
async function importProjects(input){const file=input.files&&input.files[0];if(!file)return;try{if(file.size>500000)throw Error('Backup must be smaller than 500 KB.');PROJECTS=DLState.merge(PROJECTS,JSON.parse(await file.text()),Date.now());FAV=activeProject().items;saveProjects();render();toast('Projects restored; existing projects kept')}catch(error){toast(error.message||'Invalid backup')}finally{input.value=''}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-overview-page]');if(b&&S.route){const x=cur();if(!x||!x.pagelist.some(p=>p.slug===b.dataset.overviewPage))return;S.drawer=false;go('#/template/'+x.slug+'/'+b.dataset.overviewPage)}});
`;
once('/* ---------- events ---------- */',helper+'\n/* ---------- events ---------- */');
fs.writeFileSync(file,s);
console.log('Updated library application.');
