import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Agency from './pages/Agency';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import SeoServices from './pages/SeoServices';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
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
    </BrowserRouter>
  );
}
