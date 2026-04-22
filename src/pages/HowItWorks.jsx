import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Calendar, Shield, CreditCard, Star, CheckCircle, Clock, Users } from 'lucide-react';
import Button from '../components/Button';

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Browse & Search",
      description: "Find the perfect item for your needs from our extensive collection",
      details: [
        "Search by category, location, or keywords",
        "Filter by price, rating, and availability",
        "Compare multiple options side by side"
      ]
    },
    {
      icon: Calendar,
      title: "Book Online",
      description: "Reserve your item with our simple and secure booking process",
      details: [
        "Select your rental dates and duration",
        "Provide delivery details and preferences",
        "Confirm booking with instant confirmation"
      ]
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "Pay safely with our encrypted payment system",
      details: [
        "Multiple payment options available",
        "Secure payment gateway protection",
        "Refund policy for cancellations"
      ]
    },
    {
      icon: Star,
      title: "Enjoy & Review",
      description: "Use your rented item and share your experience",
      details: [
        "Item delivered to your location",
        "24/7 support during rental period",
        "Rate and review after completion"
      ]
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Insurance Coverage",
      description: "All rentals are covered by comprehensive insurance"
    },
    {
      icon: Users,
      title: "Verified Owners",
      description: "Every owner is verified for your safety and security"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your needs"
    },
    {
      icon: CreditCard,
      title: "Flexible Payments",
      description: "Multiple payment options with secure processing"
    }
  ];

  const faqs = [
    {
      question: "How do I know the item quality is good?",
      answer: "All items are inspected by our team and owners are verified. You can also check ratings and reviews from previous renters."
    },
    {
      question: "What if the item gets damaged during rental?",
      answer: "All rentals include insurance coverage. Minor wear and tear is expected, but significant damage is covered by our protection plan."
    },
    {
      question: "Can I cancel my booking?",
      answer: "Yes, you can cancel up to 24 hours before the rental start time for a full refund. Cancellations within 24 hours may incur a small fee."
    },
    {
      question: "How does delivery work?",
      answer: "Owners can deliver items to your location, or you can pick them up. Delivery options and costs are shown during booking."
    },
    {
      question: "Is my payment information secure?",
      answer: "Yes, we use industry-standard encryption and never store your payment details. All transactions are processed securely."
    },
    {
      question: "What if I need the item longer than expected?",
      answer: "You can request an extension through our app. If the item is available, the owner can approve the extended rental period."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How <span className="text-gradient">RentHub</span> Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Renting anything has never been easier. Our simple 4-step process ensures you get what you need,
            when you need it, with complete peace of mind.
          </p>
        </motion.div>

        {/* Steps Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-purple-200"></div>
                )}
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Why Choose RentHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100"
              >
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4 shadow-md">
                  <benefit.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Renting?</h2>
            <p className="text-xl mb-6">Join thousands of satisfied customers who trust RentHub</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/rentals">
                <Button className="bg-white text-blue-600 hover:bg-gray-100">
                  Browse Rentals
                </Button>
              </Link>
              <Link to="/add-listing">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  List Your Item
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HowItWorks;
