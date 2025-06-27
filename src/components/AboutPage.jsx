import React from "react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-64 bg-[#3A2E32] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/images/saree-pattern-bg.jpg')] opacity-20 bg-cover bg-center"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#F5E6C8] font-playfair mb-2">
            Elegant Polyester Sarees
          </h1>
          <p className="text-base sm:text-lg text-[#D4AF37] max-w-2xl mx-auto">
            Modern weaving technology meets timeless designs
          </p>
        </div>
      </div>

      {/* Company Introduction */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 md:py-16">
        <div className="bg-[#F9F5ED] rounded-xl p-6 md:p-8 lg:p-10 mb-14 md:mb-16 border border-[#C4A45E]/30">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3A2E32] mb-6 font-playfair text-center">
            <span className="text-[#C4A45E]">✧</span> Welcome to EFOQ{" "}
            <span className="text-[#C4A45E]">✧</span>
          </h2>

          <p className="text-base sm:text-lg text-[#5A4A3A] mb-6 leading-relaxed">
            A passionate startup sourcing company dedicated to bringing the best
            of Indian sarees directly from skilled weavers and trusted
            manufacturers to retail shops and business owners across South
            India.
          </p>

          <p className="text-base sm:text-lg text-[#5A4A3A] mb-8 leading-relaxed">
            With over{" "}
            <span className="font-bold text-[#C4A45E]">25+ years</span> of
            experience in identifying trending designs and colors that customers
            love, we specialize in offering high-quality computer design sarees
            at competitive wholesale prices.
          </p>

          {/* Why Choose Us Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-8">
            {[
              {
                icon: "💼",
                text: "Startup with a Vision - bridging weavers and businesses",
              },
              {
                icon: "🧵",
                text: "20+ Trusted Manufacturers under our organization",
              },
              { icon: "🤝", text: "30+ Strong Manufacturer Connections" },
              {
                icon: "🎨",
                text: "Design Expertise - perfect blend of tradition and trend",
              },
              {
                icon: "🛍️",
                text: "Wholesale Only - catering exclusively to businesses",
              },
              { icon: "📦", text: "Free Delivery across South India" },
              {
                icon: "🧺",
                text: "10+ Saree Categories from casual to bridal",
              },
              { icon: "💰", text: "Affordable to Premium (₹999 to ₹12,999)" },
              { icon: "🪡", text: "Pure Handloom Available upon request" },
              {
                icon: "🏡",
                text: "Regional Specialties from Muddireddypalli, Dharmavaram, Chintamani, and Gadwal",
              },
              {
                icon: "⚙️",
                text: "Powerloom Specialists - quality and affordability",
              },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <span className="text-2xl text-[#C4A45E] flex-shrink-0 mt-1">
                  {item.icon}
                </span>
                <p className="text-base text-[#5A4A3A] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white p-5 md:p-6 rounded-lg border-l-4 border-[#C4A45E]">
            <p className="italic text-base text-[#5A4A3A] text-center font-medium">
              "Our mission is to empower shops and businesses by giving them
              access to the finest sarees — sourced with care and delivered with
              trust."
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#3A2E32] mb-8 md:mb-10 font-playfair">
            <span className="text-[#C4A45E]">✦</span> Why Power Loom?{" "}
            <span className="text-[#C4A45E]">✦</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Consistent Quality",
                desc: "Computer powerlooms ensure uniform weave and perfect patterns — every time",
                icon: "⚙️",
              },
              {
                title: "Affordable Luxury",
                desc: "Bridal sarees made with computer powerlooms — elegant and affordable",
                icon: "💎",
              },
              {
                title: "Fast & Clean Production",
                desc: "Automated weaving ensures faster delivery with lasting quality and design",
                icon: "🧵",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#F9F5ED] p-6 md:p-8 rounded-lg text-center border-t-4 border-[#C4A45E]"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg md:text-xl font-bold text-[#3A2E32] mb-3">
                  {item.title}
                </h3>
                <p className="text-base text-[#5A4A3A]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Power Loom Advantage Section */}
        <div className="flex flex-col md:flex-row gap-6 lg:gap-8 xl:gap-10 items-center mb-16 lg:mb-20">
          <div className="w-full md:w-1/2">
            <div className="rounded-lg shadow-xl overflow-hidden h-64 md:h-140">
              <img
                src="/images/PowerLoom1.jpg"
                alt="Power loom technology"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#3A2E32] mb-4 md:mb-5 font-playfair">
              <span className="text-[#C4A45E]">✧</span> Our Computer Powerloom
              Advantage
            </h2>
            <p className="text-base text-[#5A4A3A] mb-4 leading-relaxed">
              Since 2005, we've mastered the art of blending traditional Indian
              textile heritage with advanced computer powerloom technology. Our
              computerized looms ensure high-speed production, design
              flexibility, and unmatched consistency — all while preserving the
              soul of traditional saree craftsmanship.
            </p>
            <p className="text-base text-[#5A4A3A] mb-4 leading-relaxed">
              Our modern computer powerlooms deliver:
            </p>
            <ul className="text-base text-[#5A4A3A] mb-5 leading-relaxed list-disc pl-5 space-y-2">
              <li>High Precision</li>
              <li>Consistent Quality</li>
              <li>Design Accuracy</li>
              <li>Durability & Strength</li>
            </ul>
            <div className="bg-[#F9F5ED] p-4 md:p-5 rounded-lg border-l-4 border-[#C4A45E]">
              <p className="italic text-base text-[#5A4A3A]">
                "Computer powerlooms enable us to craft beautiful, intricate
                designs at affordable prices — all while preserving the elegance
                of traditional Indian saree styles."
              </p>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-8 lg:mb-12 px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#3A2E32] mb-3 md:mb-4 font-playfair">
              <span className="text-[#C4A45E]">✧</span> Manufacturing Process{" "}
              <span className="text-[#C4A45E]">✧</span>
            </h2>
            <p className="text-base md:text-lg text-[#5A4A3A] max-w-3xl mx-auto">
              From Raw Thread to Finished Elegance
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto px-4 md:px-6">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 h-full w-0.5 bg-[#C4A45E]/30 transform -translate-x-1/2"></div>

            {[
              {
                step: 1,
                title: "Kora Warp Preparation",
                description:
                  "We begin with high-quality polyester threads (called Kora) which are used as the base for weaving. This strong foundation ensures durability and smooth texture.",
                icon: "🧵",
              },
              {
                step: 2,
                title: "Color Application",
                description:
                  "These threads are sent to dyeing factories, where vibrant and lasting colors are applied using industry-grade techniques.",
                icon: "🎨",
              },
              {
                step: 3,
                title: "Doli Processing",
                description:
                  "After coloring, the threads go through Doli, a process that cleans, aligns, and rolls the threads neatly for weaving.",
                icon: "🌀",
              },
              {
                step: 4,
                title: "Computer Powerloom Weaving",
                description:
                  "The prepared rolls are fed into computer powerloom machines, which weave the fabric with precision, speed, and design accuracy.",
                icon: "⚙️",
              },
              {
                step: 5,
                title: "Docomo Polish",
                description:
                  "The woven sarees are treated with Docomo Polish to add a smooth finish and enhance the shine of the fabric.",
                icon: "✨",
              },
              {
                step: 6,
                title: "Doon Polish",
                description:
                  "Finally, Doon Polish is applied to give the saree a refined texture and a premium, ready-to-sell look.",
                icon: "🌟",
              },
              {
                step: 7,
                title: "Final Quality Check & Folding",
                description:
                  "Each saree is hand-checked for defects in color, weave, and finish. We use a 12-point inspection system to ensure only perfect sarees are packed. Sarees are folded carefully and packed.",
                icon: "✅",
              },
            ].map((process, index) => (
              <div key={index} className="relative mb-8 md:mb-12">
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 bg-[#C4A45E] rounded-full transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-white font-bold z-10">
                  {process.step}
                </div>

                {/* Process card */}
                <div
                  className={`relative md:w-1/2 ${
                    index % 2 === 0
                      ? "md:ml-auto md:pl-8"
                      : "md:mr-auto md:pr-8 md:text-right"
                  }`}
                >
                  <div className="bg-[#F9F5ED] p-5 md:p-6 rounded-lg border-l-4 md:border-l-0 md:border-r-4 border-[#C4A45E] shadow-sm">
                    <div className="flex items-center md:justify-end">
                      {index % 2 === 0 && (
                        <span className="text-3xl mr-3 text-[#C4A45E]">
                          {process.icon}
                        </span>
                      )}
                      <h3 className="text-xl font-bold text-[#3A2E32] font-playfair">
                        {process.title}
                      </h3>
                      {index % 2 !== 0 && (
                        <span className="text-3xl ml-3 text-[#C4A45E]">
                          {process.icon}
                        </span>
                      )}
                    </div>
                    <p className="text-[#5A4A3A] mt-2">{process.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-[#F9F5ED] rounded-xl p-6 md:p-10 text-center border border-[#C4A45E]/30">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3A2E32] mb-3 md:mb-4 font-playfair">
            Experience Modern Saree Craftsmanship
          </h2>
          <p className="text-lg text-[#5A4A3A] mb-6 md:mb-8 max-w-2xl mx-auto">
            Discover our collection of precision-crafted computer power loom
            sarees
          </p>
          <div className="flex flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <a
              href="/categories"
              className="px-5 py-2.5 sm:px-8 sm:py-3 bg-[#C4A45E] hover:bg-[#B3954E] text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
            >
              Power Loom Colllection
            </a>
            <a
              href="/contact"
              className="px-5 py-2.5 sm:px-8 sm:py-3 border border-[#C4A45E] text-[#3A2E32] hover:bg-[#C4A45E]/10 font-medium rounded-full transition-colors text-sm sm:text-base"
            >
              Wholesale Inquiries
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
