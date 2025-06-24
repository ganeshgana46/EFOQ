import React from "react";
import { Link } from "react-router-dom";

const WholesaleHub = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Hero Section */}
      <div className="relative h-80 bg-[#3A2E32] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/images/wholesale-bg.jpg')] bg-cover opacity-20"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-[#F5E6C8] font-playfair mb-4">
            Wholesale Hub
          </h1>
          <p className="text-xl text-[#D4AF37] max-w-2xl mx-auto">
            Premium sarees for retailers at competitive prices
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Note Section */}
        <div className="bg-[#F5E6C8] border-l-4 border-[#D4AF37] p-6 mb-12 rounded-r-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0 text-2xl mr-4 text-[#D4AF37]">💁‍♀️</div>
            <div>
              <h3 className="text-xl font-bold text-[#3A2E32] mb-2">
                Personal Sample Viewing Available
              </h3>
              <p className="text-[#5A4A3A]">
                If you'd like to see our saree collection, we offer both
                in-person visits and live video showcases. Experience the
                quality and craftsmanship up close before placing your wholesale
                order.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Bulk Discounts",
              desc: "Special pricing for orders over 50 pieces",
              icon: "💰",
            },
            {
              title: "Referral Program",
              desc: "Earn 10% for every customer you refer",
              icon: "🎁",
            },
            {
              title: "Quality Guarantee",
              desc: "Each saree goes through strict quality checks",
              icon: "✅",
            },
            {
              title: "Affordable Pricing",
              desc: "Best quality at competitive wholesale rates",
              icon: "💵",
            },
            {
              title: "Dropshipping",
              desc: "All orders are personally delivered by us across South India",
              icon: "🚚",
            },
            {
              title: "Wide Variety",
              desc: "Choose from hundreds of handpicked saree designs",
              icon: "🧵", // Spool of thread (symbolic for sarees/handloom)
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-[#D4AF37]"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-[#3A2E32] mb-2">
                {item.title}
              </h3>
              <p className="text-[#5A4A3A]">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-xl p-12 shadow-md mb-16">
          <h2 className="text-3xl font-bold text-center text-[#3A2E32] mb-12 font-playfair">
            <span className="text-[#D4AF37]">✦</span> Our Wholesale Process{" "}
            <span className="text-[#D4AF37]">✦</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1. Contact Us",
                desc: "Reach out via phone, WhatsApp, or email to begin",
              },
              {
                step: "2. See Samples",
                desc: "Personal showcase — in person or online",
              },
              {
                step: "3. Place Order",
                desc: "Confirm your selection and quantities",
              },
              {
                step: "4. Fast Delivery",
                desc: "Get your order delivered across South India",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="font-medium text-[#3A2E32] mb-2">{item.step}</h3>
                <p className="text-[#5A4A3A] text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3A2E32] mb-6 font-playfair">
            <span className="text-[#D4AF37]"></span> Ready to Partner With Us?{" "}
            <span className="text-[#D4AF37]"></span>
          </h2>
          <p className="text-xl text-[#8E6C42] mb-8 max-w-3xl mx-auto">
            Get exclusive prices and premium collections for your store
          </p>

          <div className="flex flex-row flex-wrap justify-center gap-4 sm:gap-6">
            {/* WhatsApp Button - Original Green */}
            <a
              href="https://wa.me/YOUR_PHONE_NUMBER"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 sm:px-8 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 flex-1 sm:flex-none min-w-[200px] whitespace-nowrap"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>

            {/* Contact Button - Gold Version */}
            <Link
              to="/contact"
              className="px-6 py-3 sm:px-8 bg-[#D4AF37] hover:bg-[#C9A227] text-[#3A2E32] font-bold rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 flex-1 sm:flex-none min-w-[200px] whitespace-nowrap"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Contact Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WholesaleHub;
