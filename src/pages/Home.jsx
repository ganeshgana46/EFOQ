// src/pages/Home.jsx
import Navbar from '../components/Navbar';
import ScrollingCategories from '../components/ScrollingCategories';
import HeroSection from '../components/HeroSection';
import FeaturedCategories from '../components/FeaturedCategories';
import MiniAbout from '../components/MiniAbout';
import RetailerCTA from '../components/RetailerCTA';
import Footer from '../components/Footer';
import PhoneStickyButton from '../components/PhoneStickyButton';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ScrollingCategories />
      <FeaturedCategories />
      <MiniAbout />
      <RetailerCTA />
      <Footer />
      <PhoneStickyButton />

      {/* Other sections... */}
    </div>
  );
};

export default Home;