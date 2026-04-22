import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, Shield, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import Button from '../components/Button';

const Terms = () => {
  const lastUpdated = "April 22, 2024";

  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `By accessing and using RentHub, you accept and agree to be bound by the terms and provision of this agreement. 
      If you do not agree to abide by the above, please do not use this service.`
    },
    {
      title: "2. Description of Service",
      content: `RentHub is a platform that connects owners of items with people who need to rent them temporarily. 
      We facilitate the rental process but do not own the items listed on our platform.`
    },
    {
      title: "3. User Registration",
      content: `To use certain features of our service, you must register for an account. You agree to:
      - Provide accurate, current, and complete information
      - Maintain and update your information
      - Maintain the security of your password
      - Accept responsibility for all activities under your account`
    },
    {
      title: "4. Owner Responsibilities",
      content: `As an item owner, you agree to:
      - Provide accurate descriptions and images of your items
      - Ensure items are in good working condition
      - Deliver items as promised
      - Respond to booking requests promptly
      - Honor confirmed bookings`
    },
    {
      title: "5. Renter Responsibilities",
      content: `As a renter, you agree to:
      - Use items responsibly and for their intended purpose
      - Return items in the same condition as received
      - Pay rental fees on time
      - Respect the owner's property
      - Report any issues immediately`
    },
    {
      title: "6. Payment Terms",
      content: `All payments are processed securely through our platform. Rental fees are:
      - Paid in advance before the rental period
      - Non-refundable unless cancellation policy applies
      - Subject to additional charges for damages or late returns
      - Protected by our payment processing security`
    },
    {
      title: "7. Cancellation Policy",
      content: `Cancellations are allowed under the following conditions:
      - Full refund for cancellations 24+ hours before start time
      - 50% refund for cancellations within 24 hours
      - No refund for no-shows or same-day cancellations
      - Extenuating circumstances may be considered case by case`
    },
    {
      title: "8. Insurance and Liability",
      content: `RentHub provides insurance coverage for:
      - Accidental damage during rental period
      - Theft or loss (with police report)
      - Personal injury liability
      - Coverage limits and deductibles apply
      - Intentional damage is not covered`
    },
    {
      title: "9. Prohibited Uses",
      content: `Users may not use RentHub to:
      - List illegal or prohibited items
      - Engage in fraudulent activities
      - Violate applicable laws or regulations
      - Infringe on intellectual property rights
      - Harass, abuse, or harm other users`
    },
    {
      title: "10. Privacy Policy",
      content: `Your privacy is important to us. Our Privacy Policy explains:
      - What information we collect
      - How we use your information
      - Who we share your information with
      - Your rights regarding your data
      - How we protect your information`
    },
    {
      title: "11. Dispute Resolution",
      content: `In case of disputes:
      - Contact our support team first
      - We'll mediate between parties
      - If unresolved, arbitration may be required
      - Legal action is a last resort
      - All disputes governed by laws of Maharashtra, India`
    },
    {
      title: "12. Service Availability",
      content: `RentHub strives for high availability but:
      - Service may be temporarily unavailable
      - We are not liable for service interruptions
      - We'll notify users of planned maintenance
      - Emergency downtime may occur without notice`
    },
    {
      title: "13. Intellectual Property",
      content: `All content on RentHub is protected by:
      - Copyright laws and international treaties
      - Trademark laws of various jurisdictions
      - Other intellectual property rights
      - You may not use our content without permission`
    },
    {
      title: "14. Termination",
      content: `We may terminate your account if you:
      - Violate these terms of service
      - Engage in fraudulent activities
      - Harm other users or the platform
      - Fail to pay outstanding fees
      - You may also terminate your account at any time`
    },
    {
      title: "15. Limitation of Liability",
      content: `RentHub's liability is limited to:
      - The amount paid for the specific rental
      - Direct damages only
      - We are not liable for indirect or consequential damages
      - Some jurisdictions don't allow limitation of liability`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link to="/">
            <Button variant="ghost" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Terms of <span className="text-gradient">Service</span>
          </h1>
          <p className="text-lg text-gray-600">
            Last updated: {lastUpdated}
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-8 shadow-lg mb-8"
        >
          <div className="flex items-start space-x-3 mb-4">
            <AlertCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Important Notice</h2>
              <p className="text-gray-600">
                Please read these terms of service carefully before using RentHub. 
                By using our service, you agree to be bound by these terms.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{section.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white mt-8"
        >
          <h2 className="text-2xl font-bold mb-4">Questions About Our Terms?</h2>
          <p className="text-lg mb-6">
            If you have any questions about these terms of service, please don't hesitate to contact us.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p>legal@renthub.com</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Office Hours</h3>
              <p>Mon-Fri: 9AM-6PM IST</p>
            </div>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8 text-gray-600"
        >
          <p>&copy; 2024 RentHub. All rights reserved.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
