import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, 
  ChevronRight, 
  Calendar, 
  CreditCard, 
  User, 
  Shield, 
  Phone, 
  Mail, 
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  HelpCircle,
  FileText,
  Users,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Button from '../components/Button';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const categories = [
    { id: 'all', name: 'All Categories', icon: HelpCircle },
    { id: 'booking', name: 'Booking', icon: Calendar },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'account', name: 'Account', icon: 'User' }
  ];

  const faqs = {
    booking: [
      {
        question: "How do I book an item on RentHub?",
        answer: "Booking is simple! Browse items, select your dates, and book instantly. You'll receive confirmation via email and can track your booking in your dashboard.",
        category: "booking"
      },
      {
        question: "Can I cancel my booking?",
        answer: "Yes! You can cancel up to 24 hours before the rental start time for a full refund. Cancellations within 24 hours may incur a small fee.",
        category: "booking"
      },
      {
        question: "What if the item I rented is damaged?",
        answer: "All rentals include insurance coverage. Report any damage immediately, and we'll handle the insurance claim process.",
        category: "booking"
      },
      {
        question: "How do I extend my rental period?",
        answer: "You can request an extension through your dashboard. If the item is available, the owner can approve the extended period.",
        category: "booking"
      },
      {
        question: "Is delivery available?",
        answer: "Yes! Many owners offer delivery services. You can see delivery options and costs during the booking process.",
        category: "booking"
      }
    ],
    payments: [
      {
        question: "What payment methods are accepted?",
        answer: "We accept credit cards, debit cards, UPI, net banking, and digital wallets. All payments are processed securely.",
        category: "payments"
      },
      {
        question: "Is my payment information secure?",
        answer: "Yes, we use industry-standard encryption and never store your payment details. All transactions are processed through secure payment gateways.",
        category: "payments"
      },
      {
        question: "Do I pay when I book or when I receive the item?",
        answer: "Payment is required at the time of booking to confirm your reservation. This ensures the item is reserved for you.",
        category: "payments"
      },
      {
        question: "What about security deposits?",
        answer: "Some high-value items may require a security deposit, which is refundable when you return the item in good condition.",
        category: "payments"
      },
      {
        question: "Can I get a refund?",
        answer: "Refunds are available according to our cancellation policy. Full refunds for cancellations 24+ hours before start time.",
        category: "payments"
      }
    ],
    account: [
      {
        question: "How do I create an account?",
        answer: "Click 'Sign Up' and fill in your details. You'll need to verify your email and phone number to complete registration.",
        category: "account"
      },
      {
        question: "Is my personal information safe?",
        answer: "Absolutely! We use bank-level security to protect your data. We never share your information with third parties without consent.",
        category: "account"
      },
      {
        question: "How do I update my profile?",
        answer: "Go to your dashboard and click 'Edit Profile'. You can update your personal information, preferences, and settings.",
        category: "account"
      },
      {
        question: "Can I delete my account?",
        answer: "Yes, you can delete your account from your dashboard. All your data will be permanently removed within 30 days.",
        category: "account"
      },
      {
        question: "How do I reset my password?",
        answer: "Click 'Forgot Password' on the login page. We'll send you instructions to reset it via email.",
        category: "account"
      }
    ]
  };

  const filteredFAQs = selectedCategory === 'all' 
    ? Object.values(faqs).flat()
    : faqs[selectedCategory] || [];

  const filteredAndSearchedFAQs = filteredFAQs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <PageHeader
        title="Help Center"
        subtitle="Find Answers to Common Questions"
        description="Get instant answers to your questions about booking, payments, account management, and more."
        backgroundImage="https://images.unsplash.com/photo-1552628014-0c58b3f0b051?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        showBreadcrumb
        breadcrumbItems={[
          { name: 'Home', href: '/' },
          { name: 'Help Center' }
        ]}
      />

      {/* Search */}
      <Section>
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help topics..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </Section>

      {/* Categories */}
      <Section background="gray">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <category.icon className="w-5 h-5 mr-2" />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ Results */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {searchQuery ? `Search Results (${filteredAndSearchedFAQs.length})` : 'Frequently Asked Questions'}
            </h2>
            <p className="text-gray-600">
              {searchQuery 
                ? `Results for "${searchQuery}"` 
                : 'Find quick answers to common questions about RentHub'
              }
            </p>
          </div>

          <div className="space-y-4">
            {filteredAndSearchedFAQs.length === 0 ? (
              <div className="text-center py-12">
                <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600 mb-4">
                  Try searching with different keywords or browse our categories above.
                </p>
                <Button onClick={() => setSearchQuery('')}>
                  Clear Search
                </Button>
              </div>
            ) : (
              filteredAndSearchedFAQs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-semibold text-sm">
                            {faq.category.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          expandedFAQ === index ? 'rotate-90' : ''
                        }`}
                      />
                    </div>
                  </button>
                  
                  {expandedFAQ === index && (
                    <div className="px-6 pb-6 border-t border-gray-200">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </div>
        </div>
      </Section>

      {/* Popular Topics */}
      <Section background="gray">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Popular Topics
          </h2>
          <p className="text-gray-600">
            Quick access to the most searched help topics
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-lg transition-shadow">
            <Calendar className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Booking Process</h3>
            <p className="text-gray-600 text-sm mb-4">
              Learn how to book items, modify bookings, and understand our rental policies.
            </p>
            <Button variant="outline" size="sm" onClick={() => setSelectedCategory('booking')}>
              View Booking FAQs
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-lg transition-shadow">
            <CreditCard className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Methods</h3>
            <p className="text-gray-600 text-sm mb-4">
              Information about payment options, security, refunds, and billing.
            </p>
            <Button variant="outline" size="sm" onClick={() => setSelectedCategory('payments')}>
              View Payment FAQs
            </Button>
          </div>
          
          <div className="white rounded-xl p-6 shadow-lg hover:shadow-lg transition-shadow">
            <User className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Account Help</h3>
            <p className="text-gray-600 text-sm mb-4">
              Account setup, profile management, privacy settings, and troubleshooting.
            </p>
            <Button variant="outline" size="sm" onClick={() => setSelectedCategory('account')}>
              View Account FAQs
            </Button>
          </div>
        </div>
      </Section>

      {/* Contact Support */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Still Need Help?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Our support team is here to help you 24/7 through multiple channels.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Call Us</h3>
            <p className="text-gray-600 mb-4">+91 98765 43210</p>
            <p className="text-sm text-gray-500">Available 24/7</p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
            <p className="text-gray-600 mb-4">support@renthub.com</p>
            <p className="text-sm text-gray-500">Response within 24 hours</p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Live Chat</h3>
            <p className="text-gray-600 mb-4">Chat with our team</p>
            <p className="text-sm text-gray-500">Available 9 AM - 9 PM</p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="gradient">
        <div className="text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Didn't Find Your Answer?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our support team is ready to help you with any questions you might have.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              <Mail className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
            <Link to="/rentals">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Browse Rentals
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default HelpCenter;
