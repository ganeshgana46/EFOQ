// src/pages/About.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutPage from '../components/AboutPage';
import PhoneStickyButton from '../components/PhoneStickyButton';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AboutPage />
      </main>
      <Footer />
      <PhoneStickyButton />
    </div>
  );
};

export default About;
 // This line is crucial