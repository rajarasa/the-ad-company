import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import * as HelmetAsync from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Agency from './pages/Agency';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import SeoServices from './pages/SeoServices';

const HelmetProvider =
  HelmetAsync.HelmetProvider ??
  (HelmetAsync as unknown as { default: typeof HelmetAsync }).default
    .HelmetProvider;

export interface RenderedRoute {
  html: string;
  title: string;
  meta: string;
  link: string;
}

export function render(url: string): RenderedRoute {
  const helmetContext: { helmet?: HelmetAsync.HelmetServerState } = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/agency" element={<Agency />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/services/videography"
                element={<ServiceDetail forcedSlug="videography" />}
              />
              <Route
                path="/services/photography"
                element={<ServiceDetail forcedSlug="photography" />}
              />
              <Route
                path="/services/ai-video-creation"
                element={<ServiceDetail forcedSlug="ai-video-creation" />}
              />
              <Route
                path="/services/social-media-management"
                element={<ServiceDetail forcedSlug="social-media-management" />}
              />
              <Route path="/services/seo" element={<SeoServices />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;
  return {
    html,
    title: helmet ? helmet.title.toString() : '',
    meta: helmet ? helmet.meta.toString() : '',
    link: helmet ? helmet.link.toString() : '',
  };
}
