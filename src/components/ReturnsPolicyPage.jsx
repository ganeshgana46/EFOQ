import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa'; // Importing home icon from react-icons

const ReturnsPolicyPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-[#5A4A3A] mb-8">Returns & Refund Policy</h1>
      
      <div className="bg-[#F8E8C9] p-6 rounded-lg border border-[#E6D3A3] mb-8">
        <h2 className="text-xl font-semibold text-[#C4A45E] mb-4">Important Notice</h2>
        <p className="text-[#5A4A3A] font-medium">
          All sales are final. We do not accept returns or offer refunds except as required by law.
        </p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#C4A45E] mb-4">Our Policy</h2>
        <p className="text-[#5A4A3A] mb-4">
          Due to the handmade/handcrafted nature of our powerloom products:
        </p>
        <ul className="list-disc pl-6 text-[#5A4A3A] space-y-2">
          <li><strong>No returns</strong> are accepted for change of mind or incorrect selection</li>
          <li><strong>No refunds</strong> will be issued except where required by consumer law</li>
          <li>All items are quality checked before dispatch</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#C4A45E] mb-4">Damaged or Defective Items</h2>
        <p className="text-[#5A4A3A] mb-4">
          In the rare case of receiving a damaged or defective item:
        </p>
        <ul className="list-disc pl-6 text-[#5A4A3A] space-y-2">
          <li>You must notify us within 48 hours of delivery</li>
          <li>Provide clear photographs of the damage/defect</li>
          <li>We may offer replacement (if available) or store credit at our discretion</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#C4A45E] mb-4">Order Cancellations</h2>
        <p className="text-[#5A4A3A] mb-4">
          Order cancellations may be possible if requested before shipment:
        </p>
        <ul className="list-disc pl-6 text-[#5A4A3A] space-y-2">
          <li>Contact us immediately if you need to cancel</li>
          <li>We cannot guarantee cancellation if processing has begun</li>
          <li>No cancellation possible for custom or made-to-order items</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#C4A45E] mb-4">Contact Us</h2>
        <p className="text-[#5A4A3A]">
          For any questions about our return policy, please contact us at <Link to="/contact" className="text-[#C4A45E] hover:underline">our contact page</Link>.
        </p>
      </section>

      <div className="mt-12 flex justify-start">
        <Link 
          to="/" 
          className="flex items-center gap-2 bg-[#C4A45E] hover:bg-[#5A4A3A] text-white font-medium py-2 px-6 rounded transition duration-300"
        >
          <FaHome className="text-lg" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ReturnsPolicyPage;