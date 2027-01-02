// The built shell can have a quick-access panel after the React root. Preserve
// that sibling and the rest of the document when replacing existing route HTML.
export function replacePrerenderedRoot(html, body) {
  const root = /<div id="root">[\s\S]*?<\/div>(?=\s*(?:<section id="app-startup-mask"|<\/body>))/;
  if (!root.test(html)) throw new Error('Cannot locate the React root in the built HTML shell.');
  return html.replace(root, () => `<div id="root">${body}</div>`);
}
