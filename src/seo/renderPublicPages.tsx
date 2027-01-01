// Build-time only. Do not import this module from the browser application.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { Routes, Route, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { PublicRouteSEO } from './PublicRouteSEO';
import { publicPages } from './publicRoutes';
import Info from '@/pages/Info';
import ProductTimeline from '@/pages/ProductTimeline';
import UniversalComputeEngine from '@/pages/UniversalComputeEngine';
import Servers from '@/pages/Servers';
import BreedIndex from '@/pages/BreedIndex';
import BreedDetail from '@/pages/BreedDetail';
import SnapchatLensPage from '@/pages/SnapchatLensPage';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import DeleteAccountInfo from '@/pages/DeleteAccountInfo';
import TTSPolicyPage from '@/pages/TTSPolicyPage';
import UserAgreement from '@/pages/UserAgreement';
import Recipes from '@/pages/Recipes';
import { RDR2GuidePanel } from '@/components/panels/RDR2GuidePanel';
import { GuestWelcomeHero } from '@/components/GuestWelcomeHero';
import { Footer } from '@/components/Footer';

function PublicHome() {
  return <div className="min-h-screen bg-background text-foreground"><main>
    <GuestWelcomeHero onSuggestionClick={() => {}} messagesRemaining={5} />
    <nav aria-label="Explore CriderGPT" className="container flex flex-wrap justify-center gap-6 py-8">
      <Link to="/info">About CriderGPT</Link><Link to="/our-story">Our Timeline</Link>
      <Link to="/universal-compute-engine">Universal Compute Engine</Link><Link to="/servers">Our Servers</Link><Link to="/breeds">Livestock Breed Encyclopedia</Link>
    </nav>
  </main><Footer /></div>;
}
export const publicSitemapPaths = publicPages.map(page => page.path);
export function renderPublicPages() {
  HelmetProvider.canUseDOM = false;
  return publicPages.filter(page => page.render !== 'client').map(page => {
    const context: any = {};
    const body = renderToString(<HelmetProvider context={context}><StaticRouter location={page.path}>
      <Routes>
        <Route path="/" element={<PublicHome />} />
        <Route path="/info" element={<Info />} />
        <Route path="/our-story" element={<ProductTimeline />} />
        <Route path="/universal-compute-engine" element={<UniversalComputeEngine />} />
        <Route path="/servers" element={<Servers />} />
        <Route path="/breeds" element={<BreedIndex />} />
        <Route path="/breeds/:slug" element={<BreedDetail />} />
        <Route path="/snapchat-lens" element={<SnapchatLensPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/delete-account" element={<DeleteAccountInfo />} />
        <Route path="/tts-policy" element={<TTSPolicyPage />} />
        <Route path="/user-agreement" element={<UserAgreement />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/rdr2-guide" element={<RDR2GuidePanel />} />
      </Routes><PublicRouteSEO />
    </StaticRouter></HelmetProvider>);
    if (!/<h1\b/.test(body)) throw new Error(`Public page has no H1: ${page.path}`);
    const helmet = context.helmet;
    return { path: page.path, body, head: [helmet.title, helmet.meta, helmet.link, helmet.script].map(v => v.toString()).join('\n') };
  });
}
