import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import ClientDetail from './pages/ClientDetail';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import GetOffer from './pages/GetOffer';
import ClaimOffer from './pages/ClaimOffer';
import FinalReminder from './pages/FinalReminder';
import Unsubscribe from './pages/Unsubscribe';
import { FloatingWhatsApp } from 'react-floating-whatsapp';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there is no hash, scroll to top
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      // If there is a hash (e.g. #pricing), try to find the element and scroll
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-wrapper">
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:name" element={<ServiceDetail />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/clients/:name" element={<ClientDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/get-offer/:prospectId?" element={<GetOffer />} />
            <Route path="/claim-offer/:prospectId?" element={<ClaimOffer />} />
            <Route path="/final-reminder/:prospectId?" element={<FinalReminder />} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />
            <Route path="*" element={<div style={{ textAlign: 'center', padding: '200px 20px' }}><h1 style={{ color: '#fff' }}>404 — Page Not Found</h1></div>} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp 
          phoneNumber="919871712192" 
          accountName="Affiguru Support"
          avatar="/affiguru%20logo.png"
          statusMessage="Typically replies within 1 hour"
          chatMessage="Hello there! 🤝 How can we help you today?"
          allowEsc
          allowClickAway
          notification
          notificationSound
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
