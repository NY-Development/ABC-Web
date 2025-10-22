import React, { useState } from 'react';
import { Mail, Phone, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'react-hot-toast'; // Assuming toast is available for notifications

// Data for the FAQ section
const faqData = [
  {
    id: 1,
    question: "How do I place a custom cake order?",
    answer: "Browse products from any verified bakery, select the item, and use the customization options (size, color, message, pickup date) directly on the product page. Once customized, proceed to secure pre-payment via Chapa.",
    category: "Customer Support"
  },
  {
    id: 2,
    question: "How is the platform commission handled?",
    answer: "A fixed percentage platform commission is automatically deducted from the customer's pre-payment via the integrated Chapa gateway. The remaining amount is securely transferred to the Bakery Owner upon order confirmation.",
    category: "Payment & Finance"
  },
  {
    id: 3,
    question: "I am a Bakery Owner, how do I register?",
    answer: "Navigate to the registration page and select the 'I am a Bakery Owner' role. You will be prompted to submit your business details for admin approval before you can upload products.",
    category: "Owner Support"
  },
  {
    id: 4,
    question: "What happens if I need to cancel my order?",
    answer: "Cancellation policies depend on the bakery and order status. If the order is not yet accepted, you may cancel directly. If accepted, you must contact the owner or support immediately. Refunds are processed according to our policy.",
    category: "Customer Support"
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log('Contact Data Submitted:', formData);
    toast.success("Message received! We'll be in touch soon.");
    setFormData({ name: '', email: '', message: '' });
  };
  
  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">How Can We Help?</h1>
        <p className="text-xl text-gray-600">Get assistance, submit feedback, or find answers to common questions about ordering and platform management.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Form Section */}
        <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-2xl border-t-4 border-orange-600">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-3">Send Us A Message</h2>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Name Input */}
            <div>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name" 
                required 
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700 placeholder-gray-500 transition"
              />
            </div>
            
            {/* Email Input */}
            <div>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email Address" 
                required 
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700 placeholder-gray-500 transition"
              />
            </div>
            
            {/* Message Textarea */}
            <div>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we assist you today?"
                required
                rows="5"
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700 placeholder-gray-500 transition resize-none"
              />
            </div>
            
            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full py-3 rounded-xl bg-orange-600 text-white text-lg font-bold transition-colors shadow-md hover:bg-orange-700"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info (Quick Reference) */}
          <div className="mt-8 pt-6 border-t border-gray-100 space-y-3">
            <h3 className="text-xl font-semibold text-gray-800">Direct Contact</h3>
            <div className="flex items-center text-gray-600 space-x-3">
              <Phone size={20} className="text-orange-600" />
              <span>+251 987 654 321 (Support Hotline)</span>
            </div>
            <div className="flex items-center text-gray-600 space-x-3">
              <Mail size={20} className="text-orange-600" />
              <span>support@adamabc.et</span>
            </div>
            <div className="flex items-center text-gray-600 space-x-3">
              <MapPin size={20} className="text-orange-600" />
              <span>Adama, Oromia, Ethiopia</span>
            </div>
          </div>
        </div>
        
        {/* FAQs Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {faqData.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-800 hover:bg-gray-50 transition duration-150"
                  onClick={() => toggleFaq(item.id)}
                >
                  <span>{item.question}</span>
                  {openFaq === item.id ? (
                    <ChevronUp size={20} className="text-orange-600" />
                  ) : (
                    <ChevronDown size={20} className="text-orange-600" />
                  )}
                </button>
                
                {/* Answer Content - Conditionally rendered for a simple accordion effect */}
                {openFaq === item.id && (
                  <div className="p-5 border-t border-gray-100">
                    <p className="text-gray-600">{item.answer}</p>
                    <span className="mt-2 inline-block text-sm font-medium text-orange-600 px-3 py-1 bg-orange-50 rounded-full">{item.category}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;