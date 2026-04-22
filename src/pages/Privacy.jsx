import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Database, Lock, Users, Globe, Mail } from 'lucide-react';
import Button from '../components/Button';

const Privacy = () => {
  const lastUpdated = "April 22, 2024";

  const sections = [
    {
      title: "Information We Collect",
      icon: Database,
      content: {
        "Personal Information": [
          "Name, email address, phone number",
          "Delivery address and location data",
          "Payment information (processed securely)",
          "Profile information and preferences"
        ],
        "Usage Information": [
          "Pages visited and time spent on our platform",
          "Search queries and rental preferences",
          "Device information and browser type",
          "IP address and general location"
        ],
        "Communications": [
          "Email correspondence with our team",
          "Customer support interactions",
          "Reviews and feedback provided"
        ]
      }
    },
    {
      title: "How We Use Your Information",
      icon: Users,
      content: {
        "Service Provision": [
          "Process rental bookings and payments",
          "Connect owners with renters",
          "Provide customer support",
          "Send booking confirmations and updates"
        ],
        "Platform Improvement": [
          "Analyze usage patterns to improve our service",
          "Develop new features and functionality",
          "Optimize user experience",
          "Prevent fraud and abuse"
        ],
        "Communication": [
          "Send important service notifications",
          "Respond to customer inquiries",
          "Share relevant updates and promotions",
          "Conduct surveys for feedback"
        ]
      }
    },
    {
      title: "Information Sharing",
      icon: Globe,
      content: {
        "With Other Users": [
          "Your profile information is visible to other users",
          "Reviews and ratings are publicly displayed",
          "Contact information shared for confirmed bookings"
        ],
        "Service Providers": [
          "Payment processors for transaction processing",
          "Delivery services for item transportation",
          "Insurance providers for coverage",
          "Analytics providers for service improvement"
        ],
        "Legal Requirements": [
          "When required by law or legal process",
          "To protect our rights and property",
          "To protect user safety",
          "To prevent fraud or illegal activity"
        ]
      }
    },
    {
      title: "Data Security",
      icon: Lock,
      content: {
        "Security Measures": [
          "SSL encryption for all data transmission",
          "Secure payment processing with PCI compliance",
          "Regular security audits and testing",
          "Employee access controls and training"
        ],
        "Data Protection": [
          "Limited access to personal information",
          "Secure storage of sensitive data",
          "Regular backups and disaster recovery",
          "Data retention policies"
        ]
      }
    },
    {
      title: "Your Rights and Choices",
      icon: Eye,
      content: {
        "Access and Correction": [
          "View your personal information",
          "Update or correct inaccurate data",
          "Download your data",
          "Delete your account and data"
        ],
        "Communication Preferences": [
          "Opt-out of marketing emails",
          "Manage notification preferences",
          "Unsubscribe from newsletters",
          "Control contact visibility"
        ],
        "Privacy Controls": [
          "Adjust profile visibility settings",
          "Control review and rating display",
          "Manage booking history visibility",
          "Set data sharing preferences"
        ]
      }
    },
    {
      title: "Cookies and Tracking",
      icon: Globe,
      content: {
        "Essential Cookies": [
          "Required for basic site functionality",
          "Maintain user sessions",
          "Remember login preferences",
          "Process payments securely"
        ],
        "Analytics Cookies": [
          "Track website usage and performance",
          "Analyze user behavior patterns",
          "Improve user experience",
          "Generate anonymous statistics"
        ],
        "Marketing Cookies": [
          "Personalize content and ads",
          "Track marketing campaign effectiveness",
          "Retargeting for relevant offers",
          "Social media integration"
        ]
      }
    },
    {
      title: "Data Retention",
      icon: Database,
      content: {
        "Retention Periods": [
          "Account information: Until account deletion",
          "Booking data: 7 years for legal compliance",
          "Payment records: 7 years for tax purposes",
          "Support tickets: 2 years for service improvement"
        ],
        "Deletion Process": [
          "Personal data removed upon account deletion",
          "Anonymized data kept for analytics",
          "Legal requirements may extend retention",
          "Right to request early deletion"
        ]
      }
    },
    {
      title: "Children's Privacy",
      icon: Shield,
      content: {
        "Age Requirements": [
          "Service is not intended for children under 18",
          "Parents must monitor usage by minors",
          "No collection of data from children",
          "Immediate removal of child data if discovered"
        ]
      }
    },
    {
      title: "International Data Transfers",
      icon: Globe,
      content: {
        "Cross-Border Data": [
          "Data may be transferred internationally",
          "Adequate protection measures in place",
          "Compliance with data transfer regulations",
          "Standard contractual clauses where required"
        ]
      }
    },
    {
      title: "Changes to This Policy",
      icon: Calendar,
      content: {
        "Policy Updates": [
          "We may update this privacy policy periodically",
          "Significant changes will be notified via email",
          "Continued use implies acceptance of changes",
          "Last updated date always displayed"
        ]
      }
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
            Privacy <span className="text-gradient">Policy</span>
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
          <div className="flex items-start space-x-3">
            <Shield className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Our Commitment to Privacy</h2>
              <p className="text-gray-600">
                At RentHub, we take your privacy seriously. This policy explains how we collect, 
                use, and protect your personal information when you use our rental platform.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Privacy Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{section.title}</h3>
                </div>
                
                {typeof section.content === 'object' ? (
                  <div className="space-y-6">
                    {Object.entries(section.content).map(([category, items]) => (
                      <div key={category}>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">{category}</h4>
                        <ul className="space-y-2">
                          {items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start space-x-2">
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 leading-relaxed">{section.content}</p>
                )}
              </div>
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
          <h2 className="text-2xl font-bold mb-4">Privacy Questions?</h2>
          <p className="text-lg mb-6">
            If you have questions about this privacy policy or how we handle your data, please contact us.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p>privacy@renthub.com</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Response Time</h3>
              <p>Within 48 hours</p>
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

export default Privacy;
