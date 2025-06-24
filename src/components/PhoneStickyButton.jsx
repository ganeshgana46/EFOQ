import React from "react";
import { FaPhone } from "react-icons/fa";

const PhoneStickyButton = () => {
  const phoneNumber = "+919876543210"; // Replace with your actual phone number

  const handleCallClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">  
      {/* Phone Button */}
      <div className="relative group">
        <div 
          className="bg-yellow-400 text-white rounded-full p-4 shadow-lg hover:bg-green-700 transition-all cursor-pointer animate-bounce"
          onClick={handleCallClick}
          style={{ animationDelay: "0.2s" }}
        >
          <FaPhone size={24} />
        </div>
        <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-3 px-3 py-1 bg-green-700 text-white text-sm rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Call Us
          <div className="absolute left-full top-1/2 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-4 border-l-blue-600 transform -translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default PhoneStickyButton