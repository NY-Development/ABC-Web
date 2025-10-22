import React from 'react';
import { X } from 'lucide-react';

const PolicyModal = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  // Prevents the modal from closing when clicking inside the content area
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div 
      className="fixed inset-0 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 transition-opacity duration-300"
      onClick={onClose} // Close modal when clicking the backdrop
    >
      
      {/* Modal Content Container */}
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-hide transform transition-all duration-300 scale-100 opacity-100"
        onClick={handleContentClick}
      >
        
        {/* Header */}
        <div className="sticky top-0 bg-orange-600 text-white p-6 rounded-t-xl flex justify-between items-center shadow-md">
          <h2 className="text-2xl font-bold">ABC Platform Privacy Policy</h2>
          <button 
            onClick={onClose} 
            className="text-white hover:text-gray-900 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-80 bg-opacity-10"
            aria-label="Close Privacy Modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body Content (Privacy Policy Details) */}
        <div className="p-8 space-y-6 text-gray-700">
          
          <h3 className="text-lg font-bold text-gray-900">Privacy Policy for Adama Bakery & Cake (ABC) Online Ordering & Management System</h3>
          <p className="text-sm text-gray-500 italic">
            <strong className="font-semibold text-gray-900">Effective Date:</strong> October 22, 2025
          </p>

          {/* Section 1 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">1. Introduction</h3>
            <p>
              Adama Bakery & Cake (<strong className="font-semibold text-gray-900">“ABC”</strong>, <strong className="font-semibold text-gray-900">“we”</strong>, <strong className="font-semibold text-gray-900">“our”</strong>, or <strong className="font-semibold text-gray-900">“us”</strong>) values your privacy.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you use our Online Ordering & Management System (the <strong className="font-semibold text-gray-900">“Platform”</strong>) available via web and mobile browsers.
            </p>
            <p>
              By using the Platform, you agree to the practices described in this policy. If you disagree, please do not use our services.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">2. Information We Collect</h3>
            <p>We collect the following categories of data:</p>
            
            <h4 className="font-semibold text-gray-800">2.1. Information You Provide Directly</h4>
            <ul className="list-disc list-inside space-y-1 pl-4">
              <li><strong className="font-semibold text-gray-900">Account Information:</strong> name, email, phone number, password, profile image.</li>
              <li><strong className="font-semibold text-gray-900">Owner Information:</strong> business name, address, location map, trading license, and branch details.</li>
              <li><strong className="font-semibold text-gray-900">Order Information:</strong> product selections, customizations (size, shape, message, pickup date), and order history.</li>
              <li><strong className="font-semibold text-gray-900">Payment Details:</strong> transaction reference, amount paid, and Chapa payment status (we do not store card details).</li>
              <li><strong className="font-semibold text-gray-900">Communication Data:</strong> messages sent via the contact form or direct communication between customers and bakery owners.</li>
            </ul>

            <h4 className="font-semibold text-gray-800 pt-2">2.2. Automatically Collected Information</h4>
            <ul className="list-disc list-inside space-y-1 pl-4">
              <li>Device information (browser type, device model, operating system).</li>
              <li>IP address and approximate location.</li>
              <li>Usage data such as pages visited, actions taken, and timestamps.</li>
              <li>Cookies and session identifiers to maintain login sessions and improve user experience.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">3. How We Use Your Information</h3>
            <p>We use your information to:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Create and manage your account.</li>
              <li>Process and track orders and payments.</li>
              <li>Notify you about order status, acceptance, readiness, or delays.</li>
              <li>Enable secure communication between customers and bakery owners.</li>
              <li>Detect and prevent fraudulent activity or unauthorized access.</li>
              <li>Improve our services and website performance.</li>
              <li>Comply with legal and financial obligations (e.g., transaction reporting).</li>
              <li>Manage platform commissions and accounting records.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">4. How We Share Your Information</h3>
            <p>We do not sell your data. However, we may share limited information in the following cases:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>With <strong className="font-semibold text-gray-900">Bakery Owners:</strong> Customer order details and contact info are shared only to fulfill orders.</li>
              <li>With <strong className="font-semibold text-gray-900">Payment Gateway (Chapa):</strong> To process and verify payments.</li>
              <li>With <strong className="font-semibold text-gray-900">Service Providers:</strong> For cloud hosting, notifications, or analytics.</li>
              <li>With <strong className="font-semibold text-gray-900">Authorities:</strong> When legally required (fraud investigation, legal request, or court order).</li>
              <li>With <strong className="font-semibold text-gray-900">Admins:</strong> To monitor activity, validate product deletion requests, or resolve disputes.</li>
              <li>All third parties are bound by confidentiality and security agreements.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">5. Payment Information</h3>
            <p>All online payments are processed securely via <strong className="font-semibold text-gray-900">Chapa</strong>, our payment gateway partner.</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>We <strong className="font-semibold text-gray-900">never store or access your credit/debit card</strong> or mobile wallet information.</li>
              <li>Chapa handles all financial data according to <strong className="font-semibold text-gray-900">PCI-DSS standards</strong>.</li>
              <li>Upon successful payment, our system records only the transaction ID, amount, and status.</li>
            </ul>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">6. Cookies and Tracking</h3>
            <p>We use cookies and similar technologies to:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Keep you signed in.</li>
              <li>Personalize your experience.</li>
              <li>Track performance metrics (e.g., order success rate).</li>
              <li>You can control or delete cookies through your browser settings, though some site features may stop working properly if disabled.</li>
            </ul>
          </div>
          
          {/* Section 7 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">7. Data Security</h3>
            <p>We apply industry-standard security measures including:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li><strong className="font-semibold text-gray-900">Encryption (HTTPS)</strong> for all communications.</li>
              <li><strong className="font-semibold text-gray-900">JWT-based authentication</strong> for user sessions.</li>
              <li>Secure database storage on <strong className="font-semibold text-gray-900">MongoDB Atlas</strong>.</li>
              <li>Regular backups and restricted admin access.</li>
              <li>While we take all reasonable steps, no digital platform can guarantee 100% security. Users are responsible for safeguarding their passwords and login credentials.</li>
            </ul>
          </div>

          {/* Section 8 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">8. Data Retention</h3>
            <p>
              We retain your personal data for as long as your account is active or as required by law.
            </p>
            <p>
              You may request deletion of your account and associated data by contacting our support team. Once deleted, certain transactional records may remain for legal or accounting purposes.
            </p>
          </div>

          {/* Section 9 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">9. Your Rights</h3>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Access and review your personal data.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of your account and personal data.</li>
              <li>Withdraw consent for data processing (where applicable).</li>
              <li>File a complaint if you believe your data rights have been violated.</li>
              <li>To exercise these rights, email us at <strong className="font-semibold text-gray-900">privacy@abc-bakery.com</strong>.</li>
            </ul>
          </div>
          
          {/* Section 10 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">10. Children’s Privacy</h3>
            <p>
              Our services are not intended for individuals <strong className="font-semibold text-gray-900">under 13</strong>. We do not knowingly collect personal data from children. If discovered, such accounts will be deleted immediately.
            </p>
          </div>
          
          {/* Section 11 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">11. Third-Party Links</h3>
            <p>
              The Platform may contain links to external websites or services. We are not responsible for the privacy practices or content of those third parties.
            </p>
          </div>

          {/* Section 12 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">12. Updates to This Policy</h3>
            <p>
              We may revise this Privacy Policy periodically. Any updates will be posted on our website with a new <strong className="font-semibold text-gray-900">“Effective Date.”</strong> Users are encouraged to review it regularly.
            </p>
          </div>

          {/* Section 13 */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-2 border-orange-100">13. Contact Us</h3>
            <p>For any privacy or data protection inquiries, contact us via:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li><strong className="font-semibold text-gray-900">📧 privacy@abc-bakery.com</strong></li>
              <li><strong className="font-semibold text-gray-900">📍 Adama, Ethiopia</strong></li>
              <li><strong className="font-semibold text-gray-900">☎️ +251973626204</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolicyModal;