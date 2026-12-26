import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { retiredNotebookPdfs, retiredNotebookPaths } from '../src/data/retiredNotebookPdfs.js';
import { seoHubs, seoMaterials, getHubPresentation, getMaterialPresentation, hasPublishedPdf } from '../src/data/seoMaterials.js';
import { freeNotesLibrary } from '../src/data/notesLibrary.js';
import assert from 'node:assert/strict';
const root = new URL('../dist/',import.meta.url).pathname;
const notice = '/notebook-updates';
const presentationByRoute = new Map([
  ...seoMaterials.filter(item => !hasPublishedPdf(item)).map(item => [item.seo_path, getMaterialPresentation(item)]),
  ...seoHubs.filter(hub => !getHubPresentation(hub).hasPdfs).map(hub => [hub.path, getHubPresentation(hub)]),
]);
const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
function applyAvailabilityCopy(html, presentation) {
  const title = `${presentation.title} | Smit Sir Commerce`;
  let next = html.replace(/<title>.*?<\/title>/is, `<title>${escapeHtml(title)}</title>`);
  next = next.replace(/(<h1\b[^>]*>).*?<\/h1>/is, (_, opening) => `${opening}${escapeHtml(presentation.heading || presentation.title)}</h1>`);
  for (const [attribute, key, value] of [
    ['name', 'description', presentation.description],
    ['property', 'og:title', title],
    ['property', 'og:description', presentation.description],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', presentation.description],
  ]) {
    const pattern = new RegExp(`<meta\\s+${attribute}=["']${key}["'][^>]*>`, 'i');
    next = next.replace(pattern, `<meta ${attribute}="${key}" content="${escapeHtml(value)}">`);
  }
  // Later legacy CTR scripts can restore this retired-file promise after prerendering.
  next = next.replace(/<p\b[^>]*data-gsc-intent="controlling-search-intent"[^>]*>[\s\S]*?<\/p>/i, '<p data-gsc-intent="controlling-search-intent">Read the free Controlling chapter guide, process table and case-study clues below. The downloadable PDF notebook is in preparation.</p>');
  return next;
}
function alignResourceSchema(value, route, presentation) {
  if (Array.isArray(value)) return value.map(item => alignResourceSchema(item, route, presentation));
  if (!value || typeof value !== 'object') return value;
  const next = Object.fromEntries(Object.entries(value).map(([key, item]) => [key, alignResourceSchema(item, route, presentation)]));
  if (['LearningResource', 'CollectionPage'].includes(next['@type']) && next.url === `https://www.smitsircommerce.in${route}`) {
    next.name = presentation.title;
    next.description = presentation.description;
  }
  return next;
}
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
    const route = '/' + relative(root, path).replaceAll('\\', '/').replace(/\/index\.html$/, '').replace(/\.html$/, '');
    const presentation = presentationByRoute.get(route);
    if (presentation) text = applyAvailabilityCopy(text, presentation);
    text=text.replace(/<a\b([^>]*?\bhref=(["'])(.*?)\2[^>]*?)>([\s\S]*?)<\/a>/gi,(full,attrs,q,url,body)=>{
      if(!containsRetired(url) && url!==notice)return full;
      links++; return '<a href="'+notice+'" class="notebook-update-link">New notebook edition in preparation</a>';
    });
    text=text.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,(full,json)=>{
      if(!containsRetired(json) && !presentation)return full;
      try {
        let schema = removeMedia(JSON.parse(json));
        if (presentation) schema = alignResourceSchema(schema, route, presentation);
        return '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<', '\\u003c')+'</script>';
      } catch {return full;}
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
