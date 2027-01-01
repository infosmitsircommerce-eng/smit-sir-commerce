import { readFile, writeFile } from 'node:fs/promises';
import { localTuitionService } from '../src/data/localTuitionService.js';
import { revisionTools, workedChecks } from '../src/data/revisionTools.js';

// Keep the static entry points consistent with the interactive React routes.
for (const page of ['book-demo', 'study-material', 'admissions-2027-28', 'commerce-coaching-mehsana']) {
  for (const suffix of ['.html','/index.html']) {
    const file = new URL('../dist/' + page + suffix, import.meta.url);
    let html;
    try { html = await readFile(file,'utf8'); } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    if (page === 'admissions-2027-28' || page === 'commerce-coaching-mehsana') {
      const profile = localTuitionService.profileUrl;
      const href = profile.replaceAll('&','&amp;');
      html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (script,raw)=>{
        if (!raw.includes('#organization')) return script;
        const data = JSON.parse(raw);
        const entity = data['@graph']?.find(node => node['@id']?.endsWith('/#organization'));
        if (!entity) return script;
        entity.hasMap = profile;
        return script.replace(raw, JSON.stringify(data).replaceAll('<','\\u003c'));
      });
      if (page === 'admissions-2027-28') {
        html = html.replaceAll('Enquire about offline Class 11 and 12 Commerce tuition in Mehsana for 2027–28. Economics and Business Studies with Smit Sir. Request a free demo and discuss batch availability.', 'Request a free Class 11 or 12 Commerce demo for 2027–28. Ask Smit Sir about Economics and Business Studies at home in Mehsana or online.')
          .replace(/<h1>Commerce made simple[^<]*<\/h1><p>Offline tuition[^<]*<\/p>/,'<h1>Commerce tuition in Mehsana</h1><p>Request a free Class 11 or 12 demo for 2027–28. Bring a question or a test paper for Economics or Business Studies. Confirm timing and location before travelling. <a href="'+href+'">View our Google Maps profile</a>.</p>');
      }
    } else if (page === 'book-demo') {
      const title = 'Free Commerce Demo Class in Mehsana | Class 11 &amp; 12';
      const description = 'Request a free Class 11 or 12 Commerce demo in Mehsana. Choose a difficult topic or bring a test for paper analysis. Ask about home or online tuition.';
      html = html.replace(/<title>[^<]*<\/title>/i, '<title>'+title+'</title>')
        .replace(/(<meta (?:property|name)="(?:og:|twitter:)?(title|description)" content=")[^"]*/gi,
          (_,prefix,key) => prefix + (key === 'title' ? title : description))
        .replace(/<h1>Free Commerce Paper Analysis[^<]*<\/h1>\s*<p>Already enrolled[^<]*<\/p>/,
          '<h1>Free Commerce demo class in Mehsana</h1><p>'+description+'</p>');
    } else {
      for (const [subject, tools] of Object.entries(revisionTools)) {
        const heading = '<h3>'+subject+'</h3>';
        if (html.includes(heading) && !html.includes('data-revision="'+subject+'"')) {
          const examples = tools.map(([url,label],i)=>{
            const [title, example] = workedChecks[subject][i];
            return '<details open><summary>'+title+'</summary><p>'+example+' <a href="'+url+'">'+label+'</a></p></details>';
          });
          html = html.replace(heading, heading+'<aside data-revision="'+subject+'">'+examples.join('')+'</aside>');
        }
      }
    }
    await writeFile(file,html);
  }
}
