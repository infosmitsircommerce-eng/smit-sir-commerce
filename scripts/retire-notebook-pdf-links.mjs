import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { retiredNotebookPdfs, retiredNotebookPaths } from '../src/data/retiredNotebookPdfs.js';
import { freeNotesLibrary } from '../src/data/notesLibrary.js';
import assert from 'node:assert/strict';
const root = new URL('../dist/',import.meta.url).pathname;
const notice = '/notebook-updates';
const containsRetired = value => {
  if (typeof value !== 'string') return false;
  let clean=value;
  try {clean=decodeURIComponent(value)} catch {}
  return [...retiredNotebookPaths].some(path=>clean.includes(path));
};
function removeMedia(value) {
  if (Array.isArray(value)) return value.filter(x=>!containsRetired(x?.contentUrl)&&!containsRetired(x?.url)).map(removeMedia);
  if (value && typeof value==='object') {
    const next={};
    for (const [key,item] of Object.entries(value)) {
      if (key==='associatedMedia' && containsRetired(item?.contentUrl)) continue;
      if (containsRetired(item)) continue;
      next[key]=removeMedia(item);
    }
    return next;
  }
  return value;
}
let files=0, links=0;
async function walk(dir) {
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const path=join(dir,entry.name);
    if(entry.isDirectory()){await walk(path); continue;}
    if(!entry.name.endsWith('.html')) continue;
    let before=await readFile(path,'utf8'), text=before;
    text=text.replace(/<a\b([^>]*?\bhref=(["'])(.*?)\2[^>]*?)>([\s\S]*?)<\/a>/gi,(full,attrs,q,url,body)=>{
      if(!containsRetired(url) && url!==notice)return full;
      links++; return '<a href="'+notice+'" class="notebook-update-link">New notebook edition in preparation</a>';
    });
    text=text.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,(full,json)=>{
      if(!containsRetired(json))return full;
      try{return '<script type="application/ld+json">'+JSON.stringify(removeMedia(JSON.parse(json)))+'</script>'}catch{return full;}
    });
    if(text!==before){await writeFile(path,text);files++;}
  }
}
await walk(root);
const data = await readFile(join(root,'study-material.html'),'utf8');
for(const r of retiredNotebookPdfs) {
  assert(!data.includes(r.pdf),'Retired path in library: '+r.pdf);
  try{await stat(join(root,r.pdf));assert.fail('Retired PDF still in deployment: '+r.pdf)}catch(e){if(e.code!=='ENOENT')throw e;}
}
assert(freeNotesLibrary.every(item=>!retiredNotebookPaths.has(item.pdf)),'Retired PDF in free library');
console.log('Notebook retirement: '+retiredNotebookPdfs.length+' archived; '+files+' static pages and '+links+' links corrected.');
