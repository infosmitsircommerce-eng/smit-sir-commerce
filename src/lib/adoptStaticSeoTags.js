// Keep crawlable static metadata until React mounts, then let Helmet replace it.
// Unrelated viewport, verification, advertising and theme tags keep their owners.
const managedNames = new Set([
  'description', 'robots', 'googlebot', 'bingbot', 'application-name', 'keywords',
  'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image',
  'twitter:image:alt',
]);
const managedProperties = new Set([
  'og:type', 'og:site_name', 'og:locale', 'og:title', 'og:description', 'og:url',
  'og:image', 'og:image:width', 'og:image:height', 'og:image:alt',
  'article:published_time', 'article:modified_time',
]);

export function adoptStaticSeoTags(doc = document) {
  for (const tag of doc.head.querySelectorAll('meta')) {
    const name = (tag.getAttribute('name') || '').toLowerCase();
    const property = (tag.getAttribute('property') || '').toLowerCase();
    if (managedNames.has(name) || managedProperties.has(property)) {
      tag.setAttribute('data-rh', 'true');
    }
  }
  for (const tag of doc.head.querySelectorAll('link[rel="canonical"]')) {
    tag.setAttribute('data-rh', 'true');
  }
}
