import { BREEDS } from '@/content/breeds';

export const SITE_URL = 'https://cridergpt.com';
export interface PublicPage { path: string; title: string; description: string; type?: string; render?: 'client' }
export const publicPages: PublicPage[] = [
  { path: '/', title: 'CriderGPT — Official AI Assistant App by Jessie Crider', description: 'AI assistance for farming, welding and FFA. Explore calculators, livestock tools, our company timeline and the technology behind CriderGPT.' },
  { path: '/info', title: 'CriderGPT — Make room for your next idea', description: 'Explore CriderGPT, an independent AI platform founded by Jessie Crider. Turn questions into ideas, code, and practical next steps.' },
  { path: '/our-story', title: 'CriderGPT Timeline | From the First Build to Today', description: "Explore CriderGPT's journey from June 2025, with documented milestones, founder investment, infrastructure and ongoing engineering development." },
  { path: '/universal-compute-engine', title: 'CriderGPT Universal Compute Engine | Engineering Milestone', description: 'Explore CriderGPT’s Vulkan-based computing milestone: AMD RX 580 adapter training, a hybrid CPU/GPU architecture and future development objectives.', type: 'article' },
  { path: '/servers', title: 'CriderGPT Servers | Inside Our Infrastructure', description: "See original photos of Jessie Crider's CriderGPT servers, computing equipment and cabinet. Explore the physical infrastructure behind CriderGPT." },
  { path: '/breeds', title: 'Livestock Breed Encyclopedia | CriderGPT', description: 'Explore cattle, sheep, swine, goat and poultry breed profiles, origins, weights and FFA show tips in the CriderGPT livestock encyclopedia.' },
  ...BREEDS.map(b => ({ path: `/breeds/${b.slug}`, title: `${b.name} ${b.species} — Breed Profile | CriderGPT`, description: `Learn about ${b.name} ${b.species.toLowerCase()}: origins, mature weights, temperament, primary uses and FFA show ring tips.`, type: 'article' })),
  { path: '/snapchat-lens', title: 'Vibe Check Bot — CriderGPT Snapchat Lens', description: 'Explore the Vibe Check Bot Snapchat Lens by CriderGPT, an AI-powered personality quiz filter. View the Snapcode and try the lens.' },
  { path: '/privacy', title: 'Privacy Policy — CriderGPT', description: 'Read how CriderGPT handles account data, privacy choices, advertising measurement and account deletion. Learn how to manage your cookie preferences.' },
  { path: '/delete-account', title: 'Delete Your CriderGPT Account | CriderGPT', description: 'Learn how to request deletion of your CriderGPT account and associated data, including account settings and the contact options available.' },
  { path: '/tts-policy', title: 'Text-to-Speech Policy | CriderGPT', description: 'Read the CriderGPT text-to-speech policy, including voice selection, permitted use, privacy and controls for generated speech.' },
  { path: '/user-agreement', title: 'User Agreement | CriderGPT', description: 'Read the CriderGPT user agreement covering account responsibilities, AI usage, content, payments, subscriptions and terms of service.' },
  { path: '/recipes', title: 'CriderGPT Recipe Generator — Food & Craft', description: 'Generate food recipes and hands-on craft project plans with CriderGPT. Quick, clear, and farm-tested.' },
  { path: '/rdr2-guide', title: 'RDR2 Guide — Crafting, Tutorials & PC Mods | CriderGPT', description: 'Explore Red Dead Redemption 2 crafting recipes, cooking, hunting and PC modding tutorials in the CriderGPT guide.' },
  { path: '/store', title: 'CriderGPT Store — Smart Livestock Tags', description: 'Explore CriderGPT Smart Livestock Tags and the official store. View current product availability and prices before ordering.', render: 'client' },
  { path: '/custom-filters', title: 'Custom Snapchat Filters | CriderGPT', description: 'Explore custom Snapchat filters and lenses from CriderGPT. View current offers and request a filter for your project or event.', render: 'client' },
  { path: '/guides', title: 'FFA & Livestock Guides | CriderGPT', description: 'Browse published CriderGPT guides about FFA, livestock and practical projects. Open a guide to read its full content.', render: 'client' },
];
export const publicPageFor = (path: string) => publicPages.find(p => p.path === (path.replace(/\/$/, '') || '/'));
export const organizationSchema = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE_URL}/#organization`,
  name: 'CriderGPT', url: SITE_URL, logo: `${SITE_URL}/cridergpt-logo-horizontal.png`,
  founder: { '@type': 'Person', name: 'Jessie Crider' },
};
export const websiteSchema = {
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`,
  name: 'CriderGPT', url: SITE_URL, publisher: { '@id': `${SITE_URL}/#organization` },
};
