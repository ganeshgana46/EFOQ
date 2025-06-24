import React, { useState, useEffect } from "react";
import axios from "axios";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    inquiryType: "general",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isWholesaleInquiry, setIsWholesaleInquiry] = useState(false);

  useEffect(() => {
    // This will only run on the client side
    setIsWholesaleInquiry(window.location.search.includes("inquiry=wholesale"));

    // If it's a wholesale inquiry, update the form data
    if (window.location.search.includes("inquiry=wholesale")) {
      setFormData((prev) => ({
        ...prev,
        inquiryType: "wholesale",
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post("https://api.web3forms.com/submit", {
        access_key: "fac31c7c-74a0-4c85-a4ae-5f3c98bff72e",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        business: formData.business,
        inquiryType: formData.inquiryType,
        message: formData.message,
        subject: `New ${formData.inquiryType} Inquiry from ${formData.name}`,
        from_name: "SareeSouq Website",
      });

      if (response.data.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          business: "",
          inquiryType: isWholesaleInquiry ? "wholesale" : "general",
          message: "",
        });
      } else {
        throw new Error(response.data.message || "Submission failed");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Hero Section */}
      <div className="relative h-64 bg-[#3A2E32] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/images/contact-bg.jpg')] bg-cover opacity-20"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl font-bold text-[#F5E6C8] font-playfair mb-2">
            {isWholesaleInquiry ? "Wholesale Inquiry" : "Contact Us"}
          </h1>
          <p className="text-xl text-[#D4AF37]">We'd love to hear from you</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Contact Info */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16">
          {/* Call Us */}
          <a
            href="tel:+919876543210"
            className="bg-white p-4 md:p-6 rounded-lg shadow-md text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-[#F9F5F0] group"
            onClick={(e) => {
              if (
                !/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                  navigator.userAgent
                )
              ) {
                e.preventDefault();
                alert(
                  "Please call from a mobile device or copy the number: +91 98765 43210"
                );
              }
            }}
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-4 group-hover:bg-[#D4AF37]/20 transition-colors">
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37] group-hover:text-[#C9A227]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="text-sm md:text-xl font-bold text-[#3A2E32] mb-1 md:mb-2 group-hover:text-[#2A1E22]">
              Call Us
            </h3>
            <p className="text-xs md:text-base text-[#5A4A3A] group-hover:text-[#D4AF37]">
              +91 98765 43210
            </p>
          </a>

          {/* Email Us */}
          <a
            href="mailto:info@sareesouq.com"
            className="bg-white p-4 md:p-6 rounded-lg shadow-md text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-[#F9F5F0] group"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-4 group-hover:bg-[#D4AF37]/20 transition-colors">
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37] group-hover:text-[#C9A227]"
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
            </div>
            <h3 className="text-sm md:text-xl font-bold text-[#3A2E32] mb-1 md:mb-2 group-hover:text-[#2A1E22]">
              Email Us
            </h3>
            <p className="text-xs md:text-base text-[#5A4A3A] group-hover:text-[#D4AF37]">
              info@sareesouq.com
            </p>
          </a>

          {/* WhatsApp Message */}
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-4 md:p-6 rounded-lg shadow-md text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-[#F9F5F0] group"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-4 group-hover:bg-[#D4AF37]/20 transition-colors">
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37] group-hover:text-[#C9A227]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <h3 className="text-sm md:text-xl font-bold text-[#3A2E32] mb-1 md:mb-2 group-hover:text-[#2A1E22]">
              WhatsApp
            </h3>
            <p className="text-xs md:text-base text-[#5A4A3A] group-hover:text-[#D4AF37]">
              Chat with us
            </p>
          </a>
        </div>

        {/* Form Section with Heading */}
        <div className="bg-white rounded-xl shadow-md p-8 md:p-12 mt-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#D4AF37] mb-10 text-center">
            {isWholesaleInquiry ? "Wholesale Inquiry Form" : "Send Us a Message"}
          </h2>
          
          {submitStatus === "success" ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#3A2E32] mb-2">
                Thank You!
              </h3>
              <p className="text-[#5A4A3A] mb-6">
                Your message has been sent successfully.
              </p>
              <button
                onClick={() => setSubmitStatus(null)}
                className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white rounded-full transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input type="checkbox" name="botcheck" className="hidden" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[#3A2E32] font-medium mb-2"
                  >
                    Full Name*
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-[#D4AF37]/50 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[#3A2E32] font-medium mb-2"
                  >
                    Email*
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-[#D4AF37]/50 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[#3A2E32] font-medium mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-[#D4AF37]/50 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="business"
                    className="block text-[#3A2E32] font-medium mb-2"
                  >
                    {isWholesaleInquiry ? "Business Name*" : "Business Name"}
                  </label>
                  <input
                    type="text"
                    id="business"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-[#D4AF37]/50 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                    required={isWholesaleInquiry}
                  />
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="inquiryType"
                    className="block text-[#3A2E32] font-medium mb-2"
                  >
                    Inquiry Type*
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-[#D4AF37]/50 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="wholesale">Wholesale Inquiry</option>
                    <option value="custom">Custom Order</option>
                    <option value="support">Customer Support</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-[#3A2E32] font-medium mb-2"
                  >
                    Message*
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-[#D4AF37]/50 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                    required
                  ></textarea>
                </div>
              </div>

              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
                  There was an error submitting your form. Please try again.
                </div>
              )}

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-w-[250px] px-8 py-3 bg-[#D4AF37] hover:bg-[#C9A227] text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;