import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Placeholder Pages - We will implement these next
import Home from './pages/Home';
import Buy from './pages/Buy';
import Sell from './pages/Sell';
import Rates from './pages/Rates';
import Contact from './pages/Contact';
import Area from './pages/Area';
import Colony from './pages/Colony';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <main style={{ flex: '1' }}>
            <Routes>
              {/* Level 1: Pillars */}
              <Route path="/" element={<Home />} />
              <Route path="/:type-for-sale-ujjain" element={<Buy />} /> {/* Matches house-for-sale-ujjain, plot-for-sale-ujjain */}
              <Route path="/sell-property-ujjain" element={<Sell />} />
              <Route path="/ujjain-property-rates" element={<Rates />} />
              <Route path="/contact" element={<Contact />} />

              {/* Level 2: Area Silos */}
              <Route path="/areas/:slug" element={<Area />} />

              {/* Level 3: Colony Silos */}
              <Route path="/colonies/:slug" element={<Colony />} />

              {/* Fallback */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
