import { MetadataRoute } from 'next';

const ALLOW = ['/', '/builder', '/ats-scanner', '/templates', '/guides', '/guides/*', '/about', '/login', '/register', '/privacy', '/terms', '/contact'];
const DISALLOW = ['/app', '/api/*'];

/** Search and AI crawlers that are welcome on the public pages. Named explicitly so the intent is clear. */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot-Extended',
  'bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: ALLOW, disallow: DISALLOW },
      // A named group replaces the "*" group for that crawler, so the private paths are repeated.
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: ALLOW, disallow: DISALLOW })),
    ],
    sitemap: 'https://rateyourcv.com/sitemap.xml',
  };
}
