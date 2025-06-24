import React from 'react';
import { Link } from 'react-router-dom';

const HarmonizedCategories = () => {
  const categories = [
    { 
      name: "Kalanjali Sarees", 
      id: "kalanjali-sarees",
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Brocade Sarees", 
      id: "brocade-sarees",
      image: "https://images.unsplash.com/photo-1520004434532-668416a08753?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Skirt Sarees", 
      id: "skirt-sarees",
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Kadiyalu Sarees", 
      id: "kadiyalu-sarees",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Soft Silk Sarees", 
      id: "soft-silk-sarees",
      image: "https://images.unsplash.com/photo-1561526116-e2460f4d40a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Line Butta Sarees", 
      id: "line-butta-sarees",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Half Mix Sarees", 
      id: "half-mix-sarees",
      image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Full Mix Sarees", 
      id: "full-mix-sarees",
      image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Plain Butta Sarees", 
      id: "plain-butta-sarees",
      image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    { 
      name: "Pure Silk Sarees", 
      id: "pure-silk-sarees",
      image: "https://images.unsplash.com/photo-1561526116-e2460f4d40a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <div className="py-12 sm:py-16 bg-white border-y border-[#F5E6C8]/50">
      {/* Section Header - Matched to other sections */}
      <div className="text-center mb-8 sm:mb-12 px-4">
        <h2 className="text-3xl sm:text-3xl font-bold text-[#3A2E32] font-playfair mb-2">
          <span className="text-[#D4AF37] hidden sm:inline">✧ </span> 
          Our Collections
          <span className="text-[#D4AF37] hidden sm:inline"> ✧</span>
        </h2>
        <p className="text-[#8E6C42] text-sm sm:text-base">
          Explore our exquisite collections
        </p>
      </div>
      
      {/* Horizontal Scrollable Cards */}
      <div className="relative px-4">
        <div className="flex overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide">
          <div className="flex space-x-5">
            {categories.map((category) => (
              <Link 
                to={`/categories#${category.id}`}
                state={{ fromHome: true }}
                key={category.id}
                className="group relative flex-shrink-0 w-64 h-80 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 z-20 p-4 w-full">
                  <h3 className="text-white text-xl font-medium tracking-wide group-hover:text-[#D4AF37] transition-colors duration-300">
                    {category.name}
                  </h3>
                  <div className="w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-16 mt-1"></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* View All Button - Consistent with other CTAs */}
      <div className="text-center mt-10 sm:mt-12 px-4">
        <Link
          to="/categories"
          className="inline-block px-6 py-3 bg-[#F5E6C8] hover:bg-[#D4AF37] text-[#5A4A3A] 
                   hover:text-white rounded-full text-base font-medium transition-colors 
                   duration-300 shadow-sm hover:shadow-md"
        >
          View All Collections
        </Link>
      </div>
    </div>
  );
};

export default HarmonizedCategories;