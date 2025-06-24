import React from "react";
import { Link } from "react-router-dom";

const FeaturedCategories = () => {
  const categories = [
    {
      name: "Kalanjali",
      id: "kalanjali-sarees",
      description: "Lightweight with delicate zari borders",
      image: "/images/collection-img.jpg",
      badge: "Best Seller",
    },
    {
      name: "Soft Silk",
      id: "soft-silk-sarees",
      description: "Buttery soft with subtle sheen",
      image: "/images/collection-img.jpg",
      badge: "Best Seller",
    },
    {
      name: "Kadiyalu",
      id: "kadiyalu-sarees",
      description: "Traditional temple border designs",
      image: "/images/collection-img.jpg",
      badge: "Best Seller",
    },
    {
      name: "Pure Silk",
      id: "pure-silk-sarees",
      description: "Luxurious 100% pure silk",
      image: "/images/collection-img.jpg",
      badge: "Trending Always",
    },
    {
      name: "Brocade",
      id: "brocade-sarees",
      description: "Rich woven patterns with gold threads",
      image: "/images/collection-img.jpg",
      badge: "New Arrival",
    },
    {
      name: "Line Butta",
      id: "line-butta-sarees",
      description: "Elegant linear motifs throughout",
      image: "/images/collection-img.jpg",
      badge: "Popular",
    },
  ];

  return (
    <div className="py-8 sm:py-12 bg-white">
      {/* Header with better sizing */}
      <div className="text-center mb-6 sm:mb-10 px-4">
        <h2 className="text-3xl sm:text-3xl font-bold text-[#3A2E32] font-playfair mb-2">
          <span className="text-[#D4AF37] hidden sm:inline">✧</span> Trending Collections{" "}
          <span className="text-[#D4AF37] hidden sm:inline">✧</span>
        </h2>
        <p className="text-[#8E6C42] text-base sm:text-base">
          Handpicked sarees for all occasions
        </p>
      </div>

      {/* Horizontal Scrollable Container */}
      <div className="relative px-4">
        <div className="flex overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide">
          <div className="flex space-x-4 sm:space-x-5">
            {categories.map((category, index) => (
              <Link
                to={`/categories#${category.id}`}
                key={index}
                className="group flex-shrink-0 w-64 sm:w-72 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Image Container */}
                <div className="aspect-[3/4] w-full overflow-hidden relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {/* Badge */}
                  {category.badge && (
                    <span className="absolute top-3 right-3 bg-white/90 text-[#D4AF37] px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                      {category.badge}
                    </span>
                  )}
                </div>

                {/* Text Content */}
                <div className="p-4 bg-white">
                  <h3 className="font-bold text-[#3A2E32] text-lg mb-1 line-clamp-1">
                    {category.name}
                  </h3>
                  <p className="text-[#5A4A3A] text-sm line-clamp-2">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* View All Button - Better sizing */}
      <div className="text-center mt-8 sm:mt-12 px-4">
        <Link
          to="/categories"
          className="inline-block px-6 py-3 sm:px-8 sm:py-3 bg-[#F5E6C8] hover:bg-[#D4AF37] text-[#5A4A3A] hover:text-white rounded-full text-base sm:text-base font-medium transition-colors duration-300 shadow-sm hover:shadow-md"
        >
          View All Collections
        </Link>
      </div>
    </div>
  );
};

export default FeaturedCategories;