import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle,
  AlertTriangle,
  Eye,
  Lock,
  UserCheck,
  Clock,
  Star,
  Award,
  Heart,
  Download
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Button from '../components/Button';

const SafetyPage = () => {
  const safetyGuidelines = [
    {
      title: "User Verification",
      icon: UserCheck,
      description: "All users must verify their identity before listing or renting items.",
      tips: [
        "Upload a valid government ID proof",
        "Verify your email address",
        "Add a profile photo",
        "Complete your profile information"
      ],
      whyImportant: "Verified users build trust in platform and ensure a safe community."
    },
    {
      title: "Secure Communication",
      icon: Lock,
      description: "Keep all communication within our platform until booking is confirmed.",
      tips: [
        "Use our messaging system for all communications",
        "Never share personal contact details publicly",
        "Report suspicious behavior immediately",
        "Keep conversations professional and respectful"
      ],
      whyImportant: "Protects user privacy and prevents unwanted contact."
    },
    {
      title: "Safe Payments",
      icon: Shield,
      description: "All transactions are processed through secure payment gateways.",
      tips: [
        "Never share payment details",
        "Use our secure payment system only",
        "Report unauthorized charges",
        "Check your transaction history"
      ],
      whyImportant: "Ensures financial security and prevents fraud."
    },
    {
      title: "Meeting Safety",
      icon: MapPin,
      description: "If meeting in person, choose public locations and stay safe.",
      tips: [
        "Meet in public places like cafes or co-working spaces",
        "Tell someone your plans and location",
        "Bring a friend for high-value items",
        "Trust your instincts"
      ],
      whyImportant: "Personal safety is your responsibility."
    },
    {
      title: "Item Inspection",
      icon: Eye,
      description: "Thoroughly inspect items before accepting delivery or pickup.",
      tips: [
        "Check photos match the actual item",
        "Test functionality before accepting",
        "Document any existing damage",
        "Report discrepancies immediately"
      ],
      whyImportant: "Prevents disputes and ensures quality."
    },
    {
      title: "Return Process",
      icon: Clock,
      description: "Follow proper return procedures to ensure smooth returns.",
      tips: [
        "Return on time and in good condition",
        "Clean the item properly",
        "Document return with photos",
        "Confirm receipt of return"
      ],
      whyImportant: "Ensures items are properly returned and available for others."
    }
  ];

  const policies = [
    {
      title: "Insurance Coverage",
      description: "All rentals include comprehensive insurance coverage for:",
      coverage: [
        "Accidental damage during rental period",
        "Theft or loss (with police report)",
        "Personal injury liability",
        "Coverage limits and deductibles apply",
        "Intentional damage is not covered"
      ]
    },
    {
      title: "Prohibited Items",
      description: "The following items cannot be listed on RentHub:",
      prohibited: [
        "Illegal items and substances",
        "Weapons and ammunition",
        "Stolen or counterfeit goods",
        "Hazardous materials",
        "Adult content",
        "Perishable items without proper documentation"
      ]
    },
    {
      title: "User Responsibilities",
      description: "Users must:",
      responsibilities: [
        "Provide accurate item descriptions",
        "Maintain items in good condition",
        "Honor confirmed bookings",
        "Report issues promptly",
        "Follow community guidelines"
      ]
    },
    {
      title: "Platform Policies",
      description: "We have zero tolerance for:",
      policies: [
        "Fraudulent activities",
        "Harassment or abuse",
        "Discriminatory behavior",
        "Violations of laws"
      ]
    }
  ];

  const emergencyContacts = [
    {
      type: "Police",
      number: "100",
      description: "For emergencies, criminal activities, or safety threats"
    },
    {
      type: "Customer Support",
      number: "+91 98765 43210",
      description: "For account issues, disputes, or general help"
    },
    {
      type: "Legal",
      number: "+91 87654 32109",
      description: "For legal inquiries or policy questions"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <PageHeader
        title="Safety Guidelines"
        subtitle="Your Safety is Our Priority"
        description="Learn how to stay safe while using RentHub. We've implemented multiple safety measures to protect our community."
        backgroundImage="https://images.unsplash.com/photo-1558627682-1d8f7C1c0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        showBreadcrumb
        breadcrumbItems={[
          { name: 'Home', href: '/' },
          { name: 'Safety' }
        ]}
      />

      {/* Safety Overview */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Safety at RentHub
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We take safety seriously and have implemented comprehensive measures to ensure a secure rental experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Verified Users</h3>
            <p className="text-gray-600">All users are identity verified</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Platform</h3>
            <p className="text-gray-600">Encrypted communications</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Watch</h3>
            <p className="text-gray-600">24/7 monitoring</p>
          </div>
        </div>
      </Section>

      {/* Safety Guidelines */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Safety Guidelines
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Follow these guidelines to ensure a safe rental experience for everyone.
          </p>
        </div>
        
        <div className="space-y-8">
          {safetyGuidelines.map((guideline, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <guideline.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{guideline.title}</h3>
                  <p className="text-gray-600">{guideline.description}</p>
                </div>
              </div>
              
              <div className="mt-4">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Tips:</h4>
                <ul className="space-y-2">
                  {guideline.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  <span className="font-medium text-orange-800">Why this is important:</span>
                </div>
                <p className="text-orange-800">{guideline.whyImportant}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Platform Policies */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Platform Policies
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Clear policies that ensure a safe and fair environment for all users.
          </p>
        </div>
        
        <div className="space-y-8">
          {policies.map((policy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">{policy.title}</h3>
              <p className="text-gray-600 mb-4">{policy.description}</p>
              <ul className="space-y-2">
                {(policy.coverage || policy.prohibited || policy.responsibilities || policy.policies).map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Emergency Contacts */}
      <Section background="red-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Emergency Contacts
          </h2>
          <p className="text-xl text-white max-w-2xl mx-auto">
            If you need immediate assistance, here are the right contacts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {emergencyContacts.map((contact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
            >
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{contact.type}</h3>
              <p className="text-gray-900">{contact.number}</p>
              <p className="text-gray-600">{contact.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Safety Resources */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Safety Resources
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Educational resources to help you stay safe while using RentHub.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Safety Guide</h3>
            <p className="text-gray-600 text-sm">
              Complete guide to staying safe on our platform
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Download PDF
              <Download className="w-4 h-4 mr-2" />
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Emergency Guide</h3>
            <p className="text-gray-600 text-sm">
              What to do in emergency situations
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Download PDF
              <Download className="w-4 h-4 mr-2" />
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Guidelines</h3>
            <p className="text-gray-600 text-sm">
              Community standards and best practices
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Download PDF
              <Download className="w-4 h-4 mr-2" />
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Reporting Guide</h3>
            <p className="text-gray-600 text-sm">
              How to report issues and get help
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Download PDF
              <Download className="w-4 h-4 mr-2" />
            </Button>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Stay Safe, Rent Smart
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Remember, your safety is important. Follow these guidelines and trust your instincts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/rentals">
              <Button>
                Browse Rentals
              </Button>
            </Link>
            <Link to="/help">
              <Button variant="outline">
                Safety Center
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default SafetyPage;
