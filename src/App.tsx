import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import InteractiveCursor from './components/InteractiveCursor';
import Home from './pages/Home';

const Agency = lazy(() => import('./pages/Agency'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const SeoServices = lazy(() => import('./pages/SeoServices'));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#F37021] border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <InteractiveCursor />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<PageFallback />}>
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
                element={
                  <ServiceDetail forcedSlug="social-media-management" />
                }
              />
              <Route path="/services/seo" element={<SeoServices />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
