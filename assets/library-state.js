/* Small, independently checked data helpers; no DOM or network access. */
(function(root){
 'use strict';
 const kinds=new Set(['template','effect','transition','graphic','asset','part']);
 const validItem=x=>typeof x==='string'&&x.length<=180&&/^[a-z]+:[a-z0-9-]+$/.test(x)&&kinds.has(x.split(':')[0]);
 const cleanItems=xs=>[...new Set(xs.filter(validItem))];
 /* optional since 2026-12: notes per item, the client's brand and the design the client chose. Older backups have none of them. */
 const cleanNotes=n=>{const o={};if(n&&typeof n==='object'&&!Array.isArray(n))Object.keys(n).slice(0,1000).forEach(k=>{if(validItem(k)&&typeof n[k]==='string'&&n[k].trim())o[k]=n[k].slice(0,600)});return o};
 const hex=c=>typeof c==='string'&&/^#[0-9a-fA-F]{6}$/.test(c);
 const cleanBrand=b=>b&&typeof b==='object'&&hex(b.c1)&&hex(b.c2)?{on:b.on===true,name:typeof b.name==='string'?b.name.slice(0,40):'',c1:b.c1,c2:b.c2,logo:typeof b.logo==='string'&&b.logo.length<=200000&&/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(b.logo)?b.logo:''}:null;
 function validate(value){
  if(!value||value.version!==1||!Array.isArray(value.projects)||!value.projects.length||value.projects.length>30)throw Error('Expected a Design Library backup with 1–30 projects.');
  const ids=new Set();
  const projects=value.projects.map(p=>{
   if(!p||typeof p.id!=='string'||!/^[a-zA-Z0-9_-]{1,90}$/.test(p.id)||ids.has(p.id)||typeof p.name!=='string'||!p.name.trim()||p.name.length>80||!Array.isArray(p.items)||p.items.length>1000||p.items.some(x=>!validItem(x))||typeof p.notes!=='string'||p.notes.length>4000)throw Error('Invalid project names, notes or item IDs.');
   ids.add(p.id);const out={id:p.id,name:p.name.trim(),items:cleanItems(p.items),notes:p.notes},n=cleanNotes(p.itemNotes),b=cleanBrand(p.brand);
   if(Object.keys(n).length)out.itemNotes=n;if(b)out.brand=b;if(typeof p.chosen==='string'&&out.items.includes('template:'+p.chosen))out.chosen=p.chosen;return out;
  });
  if(!ids.has(value.active))throw Error('The active project is missing.');
  return{version:1,active:value.active,projects};
 }
 function migrate(raw,legacy){
  try{return validate(JSON.parse(raw))}catch(e){return{version:1,active:'default',projects:[{id:'default',name:'My first project',items:cleanItems(Array.isArray(legacy)?legacy:[]),notes:''}]}}
 }
 function merge(current,incoming,stamp){
  const base=validate(current),added=validate(incoming);
  const fingerprint=p=>JSON.stringify([p.name,p.notes,[...p.items].sort(),Object.entries(p.itemNotes||{}).sort(),p.brand||null,p.chosen||null]);
  const existing=new Set(base.projects.map(fingerprint));
  const fresh=added.projects.filter(p=>{const key=fingerprint(p);if(existing.has(key))return false;existing.add(key);return true});
  if(base.projects.length+fresh.length>30)throw Error('A maximum of 30 projects can be stored.');
  const ids=new Set(base.projects.map(p=>p.id));
  fresh.forEach((p,i)=>{let id='import-'+stamp+'-'+i;while(ids.has(id))id+='x';ids.add(id);base.projects.push({...p,id,items:[...p.items]})});
  return base;
 }
 const api={validate,migrate,merge};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else root.DLState=api;
})(typeof window==='undefined'?globalThis:window);
