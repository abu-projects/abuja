import { abs } from '../seo/site.mjs';

export const searchDiscovery = {
  endpoint: abs('/.well-known/search?q={query}'),
  instructions: 'Search Abuja’s public German and English pages by keyword or question. Results link to the matching content and are returned in Markdown.',
  method: 'GET',
  documentation: 'https://developers.cloudflare.com/ai-search/how-to/search-for-agents/',
};
