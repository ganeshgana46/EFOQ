import React from 'react';
import { Link } from 'react-router-dom';
import ReturnsPolicyPage from '../components/ReturnsPolicyPage';
import Navbar from '../components/Navbar';
import PhoneStickyButton from '../components/PhoneStickyButton';

const ReturnsPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <ReturnsPolicyPage />
      </main>
      <PhoneStickyButton />
    </div>
  );
};

export default ReturnsPolicy;