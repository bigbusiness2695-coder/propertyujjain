import React, { useEffect, Suspense, lazy } from 'react';

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppWidget from './components/WhatsAppWidget';
import PageTransition from './components/PageTransition';
import { trackPageView } from './utils/analytics';

// Loading Spinner for Code Splitting Transition
const Loader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--background)' }}>
    <div style={{ width: '40px', height: '40px', border: '3px solid rgba(212,175,55,0.2)', borderTop: '3px solid var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
  </div>
);

// ── Lazy Loaded Core Pages ──
const Home = lazy(() => import('./pages/Home'));
const Sell = lazy(() => import('./pages/Sell'));
const Rates = lazy(() => import('./pages/Rates'));
const Contact = lazy(() => import('./pages/Contact'));
const Area = lazy(() => import('./pages/Area'));
const AreaRates = lazy(() => import('./pages/AreaRates'));
const ColoniesHub = lazy(() => import('./pages/ColoniesHub'));
const ColonyPage = lazy(() => import('./pages/ColonyPage'));
const PremiumColonies = lazy(() => import('./pages/ColonyCategoryPages').then(module => ({ default: module.PremiumColonies })));
const GrowingColonies = lazy(() => import('./pages/ColonyCategoryPages').then(module => ({ default: module.GrowingColonies })));
const TirupatiColonies = lazy(() => import('./pages/ColonyCategoryPages').then(module => ({ default: module.TirupatiColonies })));
const NewTownshipColonies = lazy(() => import('./pages/ColonyCategoryPages').then(module => ({ default: module.NewTownshipColonies })));

// ── Lazy Loaded Property for Sale ──
const PropertyForSale = lazy(() => import('./pages/PropertyForSale'));
const PlotForSale = lazy(() => import('./pages/PlotForSale'));
const HouseForSale = lazy(() => import('./pages/HouseForSale'));
const FlatForSale = lazy(() => import('./pages/FlatForSale'));
const CommercialProperty = lazy(() => import('./pages/CommercialProperty'));

// ── Lazy Loaded Colonisers ──
const ColonisersHub = lazy(() => import('./pages/ColonisersHub'));
const ColoniserDetail = lazy(() => import('./pages/ColoniserDetail'));
const TopColonisers = lazy(() => import('./pages/ColoniserPages').then(module => ({ default: module.TopColonisers })));
const TownshipProjects = lazy(() => import('./pages/ColoniserPages').then(module => ({ default: module.TownshipProjects })));
const NewProjects = lazy(() => import('./pages/ColoniserPages').then(module => ({ default: module.NewProjects })));
const RERAProjects = lazy(() => import('./pages/ColoniserPages').then(module => ({ default: module.RERAProjects })));

// ── Lazy Loaded Seller Pages ──
const SellPlot = lazy(() => import('./pages/SellPages').then(module => ({ default: module.SellPlot })));
const SellHouse = lazy(() => import('./pages/SellPages').then(module => ({ default: module.SellHouse })));
const SellCommercial = lazy(() => import('./pages/SellPages').then(module => ({ default: module.SellCommercial })));
const PostRequirement = lazy(() => import('./pages/PostRequirement'));

// ── Lazy Loaded Dealer Pages ──
const PropertyDealers = lazy(() => import('./pages/PropertyDealers'));
const RealEstateAgents = lazy(() => import('./pages/DealerPages').then(module => ({ default: module.RealEstateAgents })));
const BestBroker = lazy(() => import('./pages/DealerPages').then(module => ({ default: module.BestBroker })));

// ── Lazy Loaded Construction & Services ──
const ConstructionServices = lazy(() => import('./pages/ConstructionServices'));
const HouseConstruction = lazy(() => import('./pages/ServicePages').then(module => ({ default: module.HouseConstruction })));
const BuildingContractors = lazy(() => import('./pages/ServicePages').then(module => ({ default: module.BuildingContractors })));
const Architects = lazy(() => import('./pages/ServicePages').then(module => ({ default: module.Architects })));
const InteriorDesigners = lazy(() => import('./pages/ServicePages').then(module => ({ default: module.InteriorDesigners })));

// ── Lazy Loaded Rates & Market Intelligence ──
const PlotRates = lazy(() => import('./pages/PlotRates'));
const HouseRates = lazy(() => import('./pages/HouseRates'));
const FlatRates = lazy(() => import('./pages/FlatRates'));
const PriceTrend = lazy(() => import('./pages/PriceTrend'));
const MarketReport = lazy(() => import('./pages/MarketReport'));
const InvestmentGuide = lazy(() => import('./pages/InvestmentGuide'));
const PricePrediction = lazy(() => import('./pages/PricePrediction'));
const BestAreas = lazy(() => import('./pages/BestAreas'));

// ── Lazy Loaded Programmatic SEO (type × area combos) ──
const PlotsByArea = lazy(() => import('./pages/PropertyByTypeArea').then(m => ({ default: (props) => React.createElement(m.default, { ...props, propertyType: 'plot' }) })));
const HousesByArea = lazy(() => import('./pages/PropertyByTypeArea').then(m => ({ default: (props) => React.createElement(m.default, { ...props, propertyType: 'house' }) })));
const FlatsByArea = lazy(() => import('./pages/PropertyByTypeArea').then(m => ({ default: (props) => React.createElement(m.default, { ...props, propertyType: 'flat' }) })));
const CommercialByArea = lazy(() => import('./pages/PropertyByTypeArea').then(m => ({ default: (props) => React.createElement(m.default, { ...props, propertyType: 'commercial' }) })));

// ── Lazy Loaded Utilities & Legal ──
const PropertyChecklist = lazy(() => import('./pages/PropertyChecklist'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));

// Track SPA page views for GA4
function GAPageTracker() {
  const location = useLocation();
  useEffect(() => {
    trackPageView(location.pathname + location.search, document.title);
  }, [location]);
  return null;
}

// Route Animator strictly to wrap routes so we can pass useLocation to AnimatePresence
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* ── Cluster 1: Core Money Pillars ─────────────────── */}
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/property-for-sale-ujjain" element={<PageTransition><PropertyForSale /></PageTransition>} />
        <Route path="/plot-for-sale-ujjain" element={<PageTransition><PlotForSale /></PageTransition>} />
        <Route path="/house-for-sale-ujjain" element={<PageTransition><HouseForSale /></PageTransition>} />
        <Route path="/flat-for-sale-ujjain" element={<PageTransition><FlatForSale /></PageTransition>} />
        <Route path="/commercial-property-ujjain" element={<PageTransition><CommercialProperty /></PageTransition>} />

        {/* ── Cluster 2: Area Authority (dynamic) ─────────────── */}
        <Route path="/areas/:slug" element={<PageTransition><Area /></PageTransition>} />
        <Route path="/areas/:slug/rates" element={<PageTransition><AreaRates /></PageTransition>} />

        {/* ── Cluster 2b: Programmatic SEO — type × area ──────── */}
        <Route path="/plots-in/:areaSlug" element={<PageTransition><PlotsByArea /></PageTransition>} />
        <Route path="/houses-in/:areaSlug" element={<PageTransition><HousesByArea /></PageTransition>} />
        <Route path="/flats-in/:areaSlug" element={<PageTransition><FlatsByArea /></PageTransition>} />
        <Route path="/commercial-property-in/:areaSlug" element={<PageTransition><CommercialByArea /></PageTransition>} />

        {/* ── Colony System — 3-layer ─────────────────────── */}
        <Route path="/colonies-in-ujjain" element={<PageTransition><ColoniesHub /></PageTransition>} />
        <Route path="/colonies/:slug" element={<PageTransition><ColonyPage /></PageTransition>} />
        <Route path="/premium-colonies-in-ujjain" element={<PageTransition><PremiumColonies /></PageTransition>} />
        <Route path="/growing-colonies-in-ujjain" element={<PageTransition><GrowingColonies /></PageTransition>} />
        <Route path="/tirupati-colonies-in-ujjain" element={<PageTransition><TirupatiColonies /></PageTransition>} />
        <Route path="/new-township-colonies-in-ujjain" element={<PageTransition><NewTownshipColonies /></PageTransition>} />

        {/* ── Cluster 3: Property Rates ─────────────────────── */}
        <Route path="/ujjain-property-rates" element={<PageTransition><Rates /></PageTransition>} />
        <Route path="/ujjain-plot-rates" element={<PageTransition><PlotRates /></PageTransition>} />
        <Route path="/ujjain-house-rates" element={<PageTransition><HouseRates /></PageTransition>} />
        <Route path="/ujjain-flat-rates" element={<PageTransition><FlatRates /></PageTransition>} />
        <Route path="/property-price-trend-ujjain-2020-2026" element={<PageTransition><PriceTrend /></PageTransition>} />

        {/* ── Cluster 4: Colonisers & Developers ─────────────── */}
        <Route path="/colonisers-in-ujjain" element={<PageTransition><ColonisersHub /></PageTransition>} />
        <Route path="/colonisers/:slug" element={<PageTransition><ColoniserDetail /></PageTransition>} />
        <Route path="/top-colonisers-in-ujjain" element={<PageTransition><TopColonisers /></PageTransition>} />
        <Route path="/township-projects-in-ujjain" element={<PageTransition><TownshipProjects /></PageTransition>} />
        <Route path="/new-projects-in-ujjain" element={<PageTransition><NewProjects /></PageTransition>} />
        <Route path="/rera-approved-projects-in-ujjain" element={<PageTransition><RERAProjects /></PageTransition>} />

        {/* ── Cluster 5: Seller Pages ───────────────────────── */}
        <Route path="/sell-property-ujjain" element={<PageTransition><Sell /></PageTransition>} />
        <Route path="/sell-plot-in-ujjain" element={<PageTransition><SellPlot /></PageTransition>} />
        <Route path="/sell-house-in-ujjain" element={<PageTransition><SellHouse /></PageTransition>} />
        <Route path="/sell-commercial-property-in-ujjain" element={<PageTransition><SellCommercial /></PageTransition>} />
        <Route path="/post-property-requirement-ujjain" element={<PageTransition><PostRequirement /></PageTransition>} />

        {/* ── Cluster 6: Dealer Directory ───────────────────── */}
        <Route path="/property-dealers-ujjain" element={<PageTransition><PropertyDealers /></PageTransition>} />
        <Route path="/real-estate-agents-in-ujjain" element={<PageTransition><RealEstateAgents /></PageTransition>} />
        <Route path="/best-property-broker-in-ujjain" element={<PageTransition><BestBroker /></PageTransition>} />

        {/* ── Cluster 7: Construction & Services ────────────── */}
        <Route path="/construction-services-ujjain" element={<PageTransition><ConstructionServices /></PageTransition>} />
        <Route path="/house-construction-in-ujjain" element={<PageTransition><HouseConstruction /></PageTransition>} />
        <Route path="/building-contractors-in-ujjain" element={<PageTransition><BuildingContractors /></PageTransition>} />
        <Route path="/architects-in-ujjain" element={<PageTransition><Architects /></PageTransition>} />
        <Route path="/interior-designers-in-ujjain" element={<PageTransition><InteriorDesigners /></PageTransition>} />

        {/* ── Cluster 8: Investment & Market Intelligence ───── */}
        <Route path="/ujjain-real-estate-market-report-2026" element={<PageTransition><MarketReport /></PageTransition>} />
        <Route path="/is-ujjain-good-for-property-investment" element={<PageTransition><InvestmentGuide /></PageTransition>} />
        <Route path="/ujjain-property-price-prediction-2030" element={<PageTransition><PricePrediction /></PageTransition>} />
        <Route path="/best-areas-to-invest-in-ujjain" element={<PageTransition><BestAreas /></PageTransition>} />

        {/* ── Resources ─────────────────────────────────────── */}
        <Route path="/property-verification-checklist-ujjain" element={<PageTransition><PropertyChecklist /></PageTransition>} />

        {/* ── Legal & Trust ─────────────────────────────────── */}
        <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
        <Route path="/terms" element={<PageTransition><TermsConditions /></PageTransition>} />
        <Route path="/disclaimer" element={<PageTransition><Disclaimer /></PageTransition>} />

        {/* ── Market Intelligence Blog ──────────────────────── */}
        <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
        <Route path="/blog/:slug" element={<PageTransition><BlogPost /></PageTransition>} />

        {/* ── Utility ───────────────────────────────────────── */}
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="*" element={<PageTransition><Home /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <GAPageTracker />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <main style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
            <Suspense fallback={<Loader />}>
              <AnimatedRoutes />
            </Suspense>
          </main>
          <Footer />
          <WhatsAppWidget />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
