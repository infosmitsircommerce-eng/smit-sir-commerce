import { readFile, writeFile } from 'node:fs/promises';
import { revisionTools } from '../src/data/revisionTools.js';

// Keep the static entry points consistent with the interactive React routes.
for (const page of ['book-demo', 'study-material']) {
  for (const suffix of ['.html','/index.html']) {
    const file = new URL('../dist/' + page + suffix, import.meta.url);
    let html;
    try { html = await readFile(file,'utf8'); } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    if (page === 'book-demo') {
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
          const links = tools.map(([url,label])=>'<a href="'+url+'">'+label+'</a>');
          html = html.replace(heading, heading+'<p data-revision="'+subject+'">Check your working with '+links.join(' or ')+'.</p>');
        }
      }
    }
    await writeFile(file,html);
  }
}
