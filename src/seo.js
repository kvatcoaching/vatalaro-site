import { useHead } from '@unhead/vue';

export const SITE = 'https://vatalarocoaching.com';
export const SHARE_IMAGE = `${SITE}/images/headshot.jpg`;

// Call this once at the top of each page to set its search-engine title,
// description, canonical link, and social-sharing tags.
export function usePageHead({ title, description, path, jsonLd }) {
  const url = `${SITE}${path}`;
  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Vatalaro Coaching' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: SHARE_IMAGE },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: SHARE_IMAGE },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: jsonLd
      ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) }]
      : [],
  });
}
