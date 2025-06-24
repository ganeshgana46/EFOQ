// src/pages/Categories.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoriesPage from '../components/CategoriesPage';
import PhoneStickyButton from '../components/PhoneStickyButton';

const Categories = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <CategoriesPage />
      <Footer />
      <PhoneStickyButton />

      {/* Other sections... */}
    </div>
  );
};

export default Categories; // Must include this line