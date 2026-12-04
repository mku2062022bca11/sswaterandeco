import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { waterServiceAreas } from './data/waterServiceAreas';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProductsCataloguePage = lazy(() => import('./pages/ProductsCataloguePage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const CateringRequirementsPage = lazy(() => import('./pages/CateringRequirementsPage'));
const EventManagementPage = lazy(() => import('./pages/EventManagementPage'));
const EventServiceDetailPage = lazy(() => import('./pages/EventServiceDetailPage'));
const ServiceAreasPage = lazy(() => import('./pages/ServiceAreasPage'));
const WaterDeliveryAreaPage = lazy(() => import('./pages/WaterDeliveryAreaPage'));
const EcoAllIndiaPage = lazy(() => import('./pages/EcoAllIndiaPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsConditionsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsConditionsPage }))
);

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-obsidian text-xs uppercase tracking-[0.14em] text-ink-mutedLight">
      Loading page...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about/" element={<AboutPage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Products */}
            <Route path="/products/" element={<ProductsCataloguePage />} />
            <Route path="/products" element={<ProductsCataloguePage />} />
            <Route path="/products/:categorySlug/" element={<CategoryPage />} />
            <Route path="/products/:categorySlug" element={<CategoryPage />} />
            <Route path="/products/:categorySlug/:productSlug/" element={<ProductDetailPage />} />
            <Route path="/products/:categorySlug/:productSlug" element={<ProductDetailPage />} />

            {/* Catering Requirements */}
            <Route path="/catering-event-requirements/" element={<CateringRequirementsPage />} />
            <Route path="/catering-event-requirements" element={<CateringRequirementsPage />} />

            {/* Events */}
            <Route path="/event-management/" element={<EventManagementPage />} />
            <Route path="/event-management" element={<EventManagementPage />} />
            <Route path="/event-management/:eventSlug/" element={<EventServiceDetailPage />} />
            <Route path="/event-management/:eventSlug" element={<EventServiceDetailPage />} />

            {/* Service Areas */}
            <Route path="/service-areas/" element={<ServiceAreasPage />} />
            <Route path="/service-areas" element={<ServiceAreasPage />} />
            {waterServiceAreas.map((area) => (
              <React.Fragment key={area.slug}>
                <Route
                  path={area.route}
                  element={<WaterDeliveryAreaPage areaSlug={area.slug} />}
                />
                <Route
                  path={area.route.replace(/\/$/, '')}
                  element={<WaterDeliveryAreaPage areaSlug={area.slug} />}
                />
              </React.Fragment>
            ))}
            <Route path="/eco-products-all-india/" element={<EcoAllIndiaPage />} />
            <Route path="/eco-products-all-india" element={<EcoAllIndiaPage />} />

            {/* Gallery, Contact, Legal */}
            <Route path="/gallery/" element={<GalleryPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact/" element={<ContactPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions/" element={<TermsConditionsPage />} />
            <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
