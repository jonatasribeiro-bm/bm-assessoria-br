import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import SegmentDetailPage from './pages/SegmentDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DiagnosticoPage from './pages/DiagnosticoPage';
import PrivacidadePage from './pages/PrivacidadePage';
import NotFoundPage from './pages/NotFoundPage';
import { contact, products, whatsappUrl } from './data/site';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function AppShell() {
  const { pathname, search } = useLocation();
  const params = new URLSearchParams(search);
  const isAdMode = params.get('anuncio') === '1';
  const utmSource = params.get('utm_source')?.trim();

  const isDiagnostico = pathname === '/diagnostico';
  const isProductDetail = pathname.startsWith('/produtos/');

  let adCtaHref: string | undefined;
  if (isAdMode) {
    const slug = isProductDetail ? pathname.replace('/produtos/', '').split('/')[0] : '';
    const product = products.find((item) => item.slug === slug);
    if (product) {
      const baseMsg = `Olá! Quero saber mais sobre o ${product.name}.`;
      const msg = utmSource ? `${baseMsg} (origem: ${utmSource})` : baseMsg;
      adCtaHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    } else if (utmSource) {
      const msg = `Olá! Vim pelo site e quero falar com a BM Assessoria. (origem: ${utmSource})`;
      adCtaHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    } else {
      adCtaHref = whatsappUrl;
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#20262C] text-white">
        <Navbar minimal={isDiagnostico || isAdMode} adCtaHref={adCtaHref} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/metodo" element={<Navigate to="/" replace />} />
            <Route path="/servicos" element={<ServicesPage />} />
            <Route
              path="/servicos/google-meu-negocio"
              element={<Navigate to="/servicos/google" replace />}
            />
            <Route
              path="/servicos/conteudo-e-edicao-de-video"
              element={<Navigate to="/servicos/conteudo-e-video" replace />}
            />
            <Route
              path="/servicos/time-de-vendas"
              element={<Navigate to="/servicos/time-de-vendas-e-social-selling" replace />}
            />
            <Route path="/servicos/:slug" element={<ServiceDetailPage />} />
            <Route path="/planos" element={<Navigate to="/produtos" replace />} />
            <Route path="/produtos" element={<ProductsPage />} />
            <Route path="/produtos/:slug" element={<ProductPage />} />
            <Route path="/segmentos/:slug" element={<SegmentDetailPage />} />
            <Route path="/cases" element={<Navigate to="/" replace />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/contato" element={<ContactPage />} />
            <Route path="/diagnostico" element={<DiagnosticoPage />} />
            <Route path="/privacidade" element={<PrivacidadePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer minimal={isDiagnostico || isAdMode} />
        {!isDiagnostico && <FloatingWhatsApp hideOnMobile={isProductDetail} />}
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
