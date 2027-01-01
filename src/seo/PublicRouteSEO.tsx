import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { organizationSchema, publicPageFor, SITE_URL, websiteSchema } from './publicRoutes';
import { seoConfig } from '@/config/seo';

export function PublicRouteSEO() {
  const { pathname } = useLocation();
  const page = publicPageFor(pathname);
  if (!page) {
    const publicTool = Object.prototype.hasOwnProperty.call(seoConfig, pathname.slice(1)) || /^\/guides\/[a-z0-9-]+$/.test(pathname);
    const privateRoute = /^\/(?:auth|account|manage-account|profile|payment|admin|devhub|api|success|cancel|unsubscribe|link-pc|pc-feed|u|tag|livestockID)(?:\/|$)/.test(pathname);
    return <Helmet><meta name="robots" content={publicTool && !privateRoute ? 'index,follow' : 'noindex,follow'} /></Helmet>;
  }
  const url = `${SITE_URL}${page.path}`;
  const schema = { '@context': 'https://schema.org', '@type': page.type === 'article' ? 'Article' : 'WebPage', name: page.title, headline: page.title, description: page.description, url, isPartOf: { '@id': `${SITE_URL}/#website` }, ...(page.type === 'article' ? { author: { '@type': 'Person', name: 'Jessie Crider' }, publisher: { '@id': `${SITE_URL}/#organization` } } : {}) };
  return <Helmet>
    <title>{page.title}</title>
    <meta name="description" content={page.description} />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <link rel="canonical" href={url} />
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:url" content={url} />
    <meta property="og:type" content={page.type || 'website'} />
    <meta name="twitter:title" content={page.title} />
    <meta name="twitter:description" content={page.description} />
    <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': [organizationSchema, websiteSchema, schema] })}</script>
  </Helmet>;
}
