// src/pages/Contact.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactPage from '../components/ContactPage';
import PhoneStickyButton from '../components/PhoneStickyButton';

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <ContactPage />
      <Footer />
      <PhoneStickyButton />
      {/* Other sections... */}
    </div>
  );
};

export default Contact; // Must include this line