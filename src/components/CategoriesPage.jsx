import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { AdvancedImage, lazyload, placeholder } from "@cloudinary/react";
import { Cloudinary } from "@cloudinary/url-gen";
import { fill } from "@cloudinary/url-gen/actions/resize";

// Initialize Cloudinary
const cld = new Cloudinary({
  cloud: {
    cloudName: "dysw79el3",
  },
});

const DEFAULT_ITEMS_PER_PAGE = 20;
const ITEMS_PER_PAGE_OPTIONS = [20, 40, 60, 80];

const CategoriesPage = () => {
  const { categoryId } = useParams();
  const [filters, setFilters] = useState({
    types: [],
    priceRange: [0, 5000],
    searchQuery: "",
  });
  const [tempFilters, setTempFilters] = useState({
    types: [],
    priceRange: [0, 5000],
  });
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSticky, setIsSticky] = useState(false);
  const [sliderValue, setSliderValue] = useState(5000);
  const [tempSliderValue, setTempSliderValue] = useState(5000);
  const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_ITEMS_PER_PAGE);

  // Saree types for filters
  const sareeTypes = [
    "Kadiyalu",
    "Kuttu",
    "Brocade",
    "Soft Silk",
    "Tissue",
    "Line Butta",
    "Half Mix",
    "Full Mix",
    "Plain Butta",
    "Thiga Butta",
  ];

  // Sample saree data with full Cloudinary URLs
  const sarees = [
    {
      id: "Brocade-1",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750933528/brocade1.1_lqovtd.png"
      //stock: 5,
    },
    {
      id: "Brocade-2",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750933568/brocade1.8_czqs1i.png"
      //stock: 5,
    },
    {
      id: "Brocade-3",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750933650/brocade1.3_qggi2h.png"
      //stock: 5,
    },
    {
      id: "Brocade-4",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750933803/brocade1.2_esw8pj.png"
      //stock: 5,
    },
    {
      id: "Brocade-5",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750933952/brocade1.4_lezzq9.png"
      //stock: 5,
    },
    {
      id: "Brocade-6",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934127/brocade1.5_ipaip8.png"
      //stock: 5,
    },
    {
      id: "Brocade-7",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934228/brocade1.6_iwubr9.png"
      //stock: 5,
    },
    {
      id: "Brocade-8",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934326/brocade1.7_w8dzay.png"
      //stock: 5,
    },
    {
      id: "Brocade-9",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934415/brocade1.9_rte8r5.png"
      //stock: 5,
    },
    {
      id: "Brocade-10",
      name: "Brocade saree",
      type: "Brocade",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934523/brocade1.10_ku0kid.png"
      //stock: 5,
    },
    {
      id: "Butta-1",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934710/Butta7_me4kuh.png"
      //stock: 5,
    },
    {
      id: "Butta-2",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934807/Butta6_l9fs2e.png"
      //stock: 5,
    },
    {
      id: "Butta-3",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750934919/Butta5_hu92tv.png"
      //stock: 5,
    },
    {
      id: "Butta-4",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935010/Butta8_k97mvu.png"
      //stock: 5,
    },
    {
      id: "Butta-5",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935075/Butta4_nl7kgl.png"
      //stock: 5,
    },
    {
      id: "Butta-6",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935183/Butta2_sqrmpe.png"
      //stock: 5,
    },
    {
      id: "Butta-7",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935284/Butta3_oiaxv7.png"
      //stock: 5,
    },
    {
      id: "Butta-8",
      name: "Butta saree",
      type: "Butta",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935413/Butta1_gsb71y.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-1",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935579/Kadiyalu1_swsccr.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-2",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935736/Kadiyalu3_uj7xuq.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-3",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1750935795/Kaiyalu2_jqvzbp.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-4",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751003967/Kadiyalu4_qrlvj5.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-5",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751004129/Kadiyalu5_ulkpyv.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-6",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751004267/Kadiyalu6_slr3vi.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-7",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751004476/Kadiyalu7_ka8npp.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-8",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751005874/Kadiyalu10_mzggiw.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-9",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751006289/Kadiyalu8_majnsw.png"
      //stock: 5,
    },
    {
      id: "Kadiyalu-10",
      name: "Kadiyalu saree",
      type: "kadiyalu",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751006450/Kadiyalu9_b9zmnd.png"
      //stock: 5,
    },
    {
      id: "Tissue-1",
      name: "Tissue saree",
      type: "Tissue",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Elegant tissue saree with golden zari work",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751006605/Tissue2_nx5jxt.png"
      //stock: 5,
    },
    {
      id: "Tissue-2",
      name: "Tissue saree",
      type: "Tissue",
      price: 3499,
      originalPrice: 4999,
      discount: 30,
      description: "Lightweight tissue saree with floral prints",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1751006585/Tissue1_jp9cbh.png"
      //stock: 5,
    },
    {
      id: "Tissue-3",
      name: "Tissue saree",
      type: "Tissue",
      price: 3999,
      originalPrice: 4999,
      discount: 20,
      description: "Traditional tissue saree with temple border",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 10,
    },
    {
      id: "kadiyalu-2",
      name: "Traditional Kadiyalu",
      type: "Kadiyalu",
      price: 3500,
      description: "Authentic temple border design with pure silk",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 15,
    },
    {
      id: "brocade-1",
      name: "Golden Brocade Saree",
      type: "Brocade",
      price: 4500,
      originalPrice: 6000,
      discount: 25,
      description: "Heavy brocade work with golden zari",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 8,
    },
    {
      id: "soft-silk-1",
      name: "Soft Silk Floral",
      type: "Soft Silk",
      price: 2800,
      description: "Lightweight soft silk with floral prints",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 20,
    },
    {
      id: "soft-silk-1",
      name: "Soft Silk Floral",
      type: "Kuttu",
      price: 2800,
      description: "Lightweight soft silk with floral prints",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 20,
    },
    {
      id: "line-butta-1",
      name: "Line Butta Design",
      type: "Line Butta",
      price: 3200,
      description: "Elegant line butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 12,
    },
    {
      id: "half-mix-1",
      name: "Half Mix Silk Cotton",
      type: "Half Mix",
      price: 2500,
      description: "Comfortable half silk half cotton blend",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 18,
    },
    {
      id: "full-mix-1",
      name: "Full Mix Designer",
      type: "Full Mix",
      price: 3800,
      originalPrice: 4500,
      discount: 15,
      description: "Contemporary design with mixed fabrics",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 7,
    },
    {
      id: "plain-butta-1",
      name: "Plain Butta Border",
      type: "Plain Butta",
      price: 2900,
      description: "Subtle butta design on plain body",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 10,
    },
    {
      id: "thiga-butta-1",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-2",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-3",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-4",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-5",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-6",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-7",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-8",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-9",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-10",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-11",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-12",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-13",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
    {
      id: "thiga-butta-14",
      name: "Thiga Butta Special",
      type: "Thiga Butta",
      price: 4100,
      description: "Traditional thiga butta pattern throughout",
      image: "https://res.cloudinary.com/dysw79el3/image/upload/v1710869116/kalanjali_wyxcbz.jpg",
      stock: 4,
    },
  ];

  // Filter sarees based on active filters
  const filteredSarees = sarees.filter((saree) => {
    const typeMatch =
      filters.types.length === 0 || filters.types.includes(saree.type);
    const priceMatch =
      saree.price >= filters.priceRange[0] &&
      saree.price <= filters.priceRange[1];
    const searchMatch =
      saree.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      saree.description
        .toLowerCase()
        .includes(filters.searchQuery.toLowerCase());
    return typeMatch && priceMatch && searchMatch;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredSarees.length / itemsPerPage);
  const paginatedSarees = filteredSarees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle filter changes
  const handleTypeToggle = (type) => {
    setTempFilters((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
  };

  // Handle items per page change
  const handleItemsPerPageChange = (e) => {
    const newItemsPerPage = parseInt(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  // Smooth price range handling
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        priceRange: [0, sliderValue],
      }));
    }, 50);
    return () => clearTimeout(timer);
  }, [sliderValue]);

  const handlePriceInputChange = (e) => {
    setTempSliderValue(parseInt(e.target.value));
  };

  const handleQuickPriceSelect = (max) => {
    setTempSliderValue(max);
  };

  const handleSearch = (e) => {
    setFilters((prev) => ({
      ...prev,
      searchQuery: e.target.value,
    }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      types: [],
      priceRange: [0, 5000],
      searchQuery: "",
    });
    setTempFilters({
      types: [],
      priceRange: [0, 5000],
    });
    setSliderValue(5000);
    setTempSliderValue(5000);
    setCurrentPage(1);
    setItemsPerPage(DEFAULT_ITEMS_PER_PAGE);
  };

  // Apply filters from mobile popup
  const applyFilters = () => {
    setFilters((prev) => ({
      ...prev,
      types: tempFilters.types,
      priceRange: [0, tempSliderValue],
    }));
    setSliderValue(tempSliderValue);
    setCurrentPage(1);
    setIsMobileFiltersOpen(false);
  };

  // Make filters sticky on scroll
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 200) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset temp filters when mobile filters open
  useEffect(() => {
    if (isMobileFiltersOpen) {
      setTempFilters({
        types: filters.types,
        priceRange: filters.priceRange,
      });
      setTempSliderValue(filters.priceRange[1]);
    }
  }, [isMobileFiltersOpen]);

  // Prevent body scroll when mobile filters are open
  useEffect(() => {
    if (isMobileFiltersOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileFiltersOpen]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-[#3A2E32] text-white py-16 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4 font-playfair">
          Explore Our <span className="text-amber-300">Sample</span> Saree Collection
        </h1>
        <p className="text-xl text-[#D4AF37] max-w-2xl mx-auto">
          Discover traditional craftsmanship with modern elegance
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search sarees by name or description..."
              value={filters.searchQuery}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
            />
            <div className="absolute left-3 top-2.5 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 relative">
          {/* Filters Sidebar - Desktop */}
          <div
            className={`hidden lg:block lg:w-64 flex-shrink-0 ${
              isSticky ? "lg:sticky lg:top-30 lg:self-start" : ""
            }`}
          >
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Filters</h3>
                <button
                  onClick={resetFilters}
                  className="text-sm text-[#D4AF37] hover:underline"
                >
                  Reset All
                </button>
              </div>

              {/* Saree Types Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Saree Types</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {sareeTypes.map((type) => (
                    <label
                      key={type}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.types.includes(type)}
                        onChange={() => {
                          setFilters((prev) => ({
                            ...prev,
                            types: prev.types.includes(type)
                              ? prev.types.filter((t) => t !== type)
                              : [...prev.types, type],
                          }));
                          setCurrentPage(1);
                        }}
                        className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Price Range</h4>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>₹0</span>
                    <span className="font-medium text-blue-600">
                      ₹{sliderValue.toLocaleString()}
                    </span>
                  </div>
                  <div className="px-2">
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={sliderValue}
                      onChange={(e) => setSliderValue(parseInt(e.target.value))}
                      className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => {
                        setSliderValue(1000);
                        setCurrentPage(1);
                      }}
                      className={`text-xs py-1 px-2 rounded transition ${
                        sliderValue === 1000
                          ? "bg-blue-600 text-white"
                          : "bg-blue-100 hover:bg-blue-200"
                      }`}
                    >
                      Under ₹1k
                    </button>
                    <button
                      onClick={() => {
                        setSliderValue(3000);
                        setCurrentPage(1);
                      }}
                      className={`text-xs py-1 px-2 rounded transition ${
                        sliderValue === 3000
                          ? "bg-blue-600 text-white"
                          : "bg-blue-100 hover:bg-blue-200"
                      }`}
                    >
                      ₹1k-3k
                    </button>
                    <button
                      onClick={() => {
                        setSliderValue(5000);
                        setCurrentPage(1);
                      }}
                      className={`text-xs py-1 px-2 rounded transition ${
                        sliderValue === 5000
                          ? "bg-blue-600 text-white"
                          : "bg-blue-100 hover:bg-blue-200"
                      }`}
                    >
                      ₹3k-5k
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Filter Popup */}
          {isMobileFiltersOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div
                className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
                onClick={() => setIsMobileFiltersOpen(false)}
                aria-hidden="true"
              ></div>

              <div className="inline-block align-bottom bg-white rounded-t-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full relative">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Filters</h3>
                    <button
                      onClick={() => setIsMobileFiltersOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-6 max-h-[60vh] overflow-y-auto">
                    <div>
                      <h4 className="font-medium mb-3">Saree Types</h4>
                      <div className="space-y-2">
                        {sareeTypes.map((type) => (
                          <label
                            key={type}
                            className="flex items-center space-x-2 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={tempFilters.types.includes(type)}
                              onChange={() => handleTypeToggle(type)}
                              className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                            />
                            <span>{type}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Price Range</h4>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>₹0</span>
                          <span className="font-medium text-blue-600">
                            ₹{tempSliderValue.toLocaleString()}
                          </span>
                        </div>
                        <div className="px-2">
                          <input
                            type="range"
                            min="0"
                            max="5000"
                            step="100"
                            value={tempSliderValue}
                            onChange={handlePriceInputChange}
                            className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() => handleQuickPriceSelect(1000)}
                            className={`text-xs py-1 px-2 rounded transition ${
                              tempSliderValue === 1000
                                ? "bg-blue-600 text-white"
                                : "bg-blue-100 hover:bg-blue-200"
                            }`}
                          >
                            Under ₹1k
                          </button>
                          <button
                            onClick={() => handleQuickPriceSelect(3000)}
                            className={`text-xs py-1 px-2 rounded transition ${
                              tempSliderValue === 3000
                                ? "bg-blue-600 text-white"
                                : "bg-blue-100 hover:bg-blue-200"
                            }`}
                          >
                            ₹1k-3k
                          </button>
                          <button
                            onClick={() => handleQuickPriceSelect(5000)}
                            className={`text-xs py-1 px-2 rounded transition ${
                              tempSliderValue === 5000
                                ? "bg-blue-600 text-white"
                                : "bg-blue-100 hover:bg-blue-200"
                            }`}
                          >
                            ₹3k-5k
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    onClick={applyFilters}
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#D4AF37] text-base font-medium text-white hover:bg-[#C4A030] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Apply Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTempFilters({
                        types: [],
                        priceRange: [0, 5000],
                      });
                      setTempSliderValue(5000);
                    }}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Saree Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center">
                <button
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden mr-4 p-2 bg-[#3A2E32] text-white rounded-lg flex items-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                    />
                  </svg>
                  Filters
                </button>

                <h3 className="text-lg font-semibold">
                  {filteredSarees.length} Sarees
                </h3>
              </div>

              <div className="flex items-center space-x-4">
                {totalPages > 1 && (
                  <div className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages}
                  </div>
                )}

                <div className="flex items-center">
                  <label
                    htmlFor="itemsPerPage"
                    className="text-sm text-gray-600 mr-2"
                  >
                    Items per page:
                  </label>
                  <select
                    id="itemsPerPage"
                    value={itemsPerPage}
                    onChange={handleItemsPerPageChange}
                    className="border rounded px-2 py-1 text-sm"
                  >
                    {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {filteredSarees.length === 0 ? (
              <div className="bg-white p-8 rounded-xl text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto text-gray-400 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h4 className="text-lg font-medium mb-2">
                  No sarees match your filters
                </h4>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C4A030] transition"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {paginatedSarees.map((saree) => (
                    <div
                      key={`${saree.id}-${Math.random()}`}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow hover:translate-y-[-4px]"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={saree.image}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          alt={saree.name}
                          loading="lazy"
                        />
                        {saree.stock < 10 && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            Hurry! Only {saree.stock} left
                          </div>
                        )}
                      </div>

                      <div className="p-4">
                        <h3 className="font-bold text-md text-gray-800 mb-1 line-clamp-1">
                          {saree.name}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                          {saree.description}
                        </p>
                        <div className="mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-lg text-[#D4AF37]">
                              ₹{saree.price.toLocaleString()}
                            </span>
                            {saree.originalPrice && (
                              <span className="text-xs text-gray-400 line-through">
                                ₹{saree.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {saree.type}
                          </span>
                          {saree.discount && (
                            <span className="text-xs text-green-600">
                              {saree.discount}% OFF
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="mt-8 flex justify-center">
                    <nav className="flex items-center space-x-2">
                      <button
                        onClick={() =>
                          setCurrentPage((prev) => Math.max(prev - 1, 1))
                        }
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded border disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>

                      {Array.from(
                        { length: Math.min(5, totalPages) },
                        (_, i) => {
                          let pageNum;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = currentPage - 2 + i;
                          }

                          return (
                            <button
                              key={pageNum}
                              onClick={() => setCurrentPage(pageNum)}
                              className={`px-3 py-1 rounded ${
                                currentPage === pageNum
                                  ? "bg-[#D4AF37] text-white"
                                  : "border"
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        }
                      )}

                      <button
                        onClick={() =>
                          setCurrentPage((prev) =>
                            Math.min(prev + 1, totalPages)
                          )
                        }
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 rounded border disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </nav>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;