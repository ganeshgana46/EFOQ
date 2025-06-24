// src/pages/Wholesale_hub.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WholesaleHubPage from '../components/WholesaleHubPage';
import PhoneStickyButton from '../components/PhoneStickyButton';

const WholesaleHub = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WholesaleHubPage />
      <Footer />
      <PhoneStickyButton />

      {/* Other sections... */}
    </div>
  );
};

export default WholesaleHub; // Must include this line