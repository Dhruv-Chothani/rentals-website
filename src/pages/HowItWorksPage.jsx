import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, 
  ArrowRight, 
  Calendar, 
  Shield, 
  CreditCard, 
  Star, 
  CheckCircle, 
  PlusCircle, 
  Users, 
  TrendingUp,
  Clock,
  MapPin,
  Award
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Button from '../components/Button';

const HowItWorksPage = () => {
  const renterSteps = [
    {
      icon: Search,
      title: "Search Items",
      description: "Browse through thousands of items across categories like electronics, vehicles, furniture, and more.",
      details: [
        "Use filters to narrow down your search",
        "Compare prices and read reviews",
        "Check availability and location",
        "View detailed photos and specifications"
      ]
    },
    {
      icon: ArrowRight,
      title: "Compare Prices",
      description: "Find the best deal by comparing prices, conditions, and reviews from multiple owners.",
      details: [
        "Side-by-side price comparison",
        "Filter by price range and features",
        "Read authentic user reviews",
        "Check owner ratings and response time"
      ]
    },
    {
      icon: Calendar,
      title: "Book Instantly",
      description: "Reserve your item with our simple booking process. No paperwork, no waiting, instant confirmation.",
      details: [
        "Select your rental dates",
        "Choose delivery or pickup option",
        "Pay securely online",
        "Get instant booking confirmation"
      ]
    },
    {
      icon: Star,
      title: "Enjoy Rental",
      description: "Use your rented item for the duration you need. Return it in the same condition when done.",
      details: [
        "Item delivered to your location",
        "24/7 customer support",
        "Insurance coverage included",
        "Rate and review your experience"
      ]
    }
  ];

  const ownerSteps = [
    {
      icon: PlusCircle,
      title: "List Your Item",
      description: "Add your item to our platform in minutes. Upload photos, set your price, and write a description.",
      details: [
        "Take clear photos from multiple angles",
        "Write detailed description and specifications",
        "Set competitive pricing",
        "Choose availability calendar"
      ]
    },
    {
      icon: TrendingUp,
      title: "Set Your Price",
      description: "You control the pricing. Set competitive rates to attract more renters and maximize your earnings.",
      details: [
        "Research market rates",
        "Set daily, weekly, or monthly rates",
        "Offer discounts for longer rentals",
        "Adjust pricing based on demand"
      ]
    },
    {
      icon: Users,
      title: "Get Bookings",
      description: "Receive booking requests from verified renters. Accept or decline based on your availability.",
      details: [
        "Review renter profiles and ratings",
        "Communicate through our messaging",
        "Confirm booking details",
        "Schedule delivery or pickup"
      ]
    },
    {
      icon: Award,
      title: "Earn Money",
      description: "Get paid automatically after successful rentals. Build your reputation and increase your earnings.",
      details: [
        "Secure payment processing",
        "Automatic payouts to your bank",
        "Build your rating and reviews",
        "Track earnings and analytics"
      ]
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Insurance Protection",
      description: "All rentals include comprehensive insurance coverage for peace of mind."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Our customer support team is always here to help you with any questions or issues."
    },
    {
      icon: CreditCard,
      title: "Secure Payments",
      description: "All transactions are processed securely with industry-standard encryption."
    },
    {
      icon: MapPin,
      title: "Wide Network",
      description: "Available in 20+ cities with thousands of items to choose from."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <PageHeader
        title="How RentHub Works"
        subtitle="Simple, Safe, and Affordable Rentals"
        description="Whether you're looking to rent or list items, our platform makes the process seamless and secure."
        backgroundImage="https://images.unsplash.com/photo-1556742049-0daed4cc6b87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        showBreadcrumb
        breadcrumbItems={[
          { name: 'Home', href: '/' },
          { name: 'How It Works' }
        ]}
      />

      {/* For Renters */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            For Renters: Get What You Need, When You Need It
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Renting with RentHub is as easy as ordering food online. Follow these simple steps:
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {renterSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {index < renterSteps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-purple-200"></div>
              )}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                  </div>
                </div>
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
      </Section>

      {/* For Owners */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            For Owners: Turn Your Items into Income
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Make money from items you already own. It's free to list, and you control the pricing.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ownerSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {index < ownerSteps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-green-200 to-blue-200"></div>
              )}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center mr-4">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                  </div>
                </div>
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
      </Section>

      {/* Benefits */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose RentHub?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to making renting safe, affordable, and convenient for everyone.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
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
      </Section>

      {/* Success Stories */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from our users about how RentHub has made their lives better
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center mb-4">
              <img
                src="https://randomuser.me/api/portraits/men/35.jpg"
                alt="User"
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h4 className="font-semibold text-gray-900">Rahul M.</h4>
                <p className="text-sm text-gray-600">Frequent Renter</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              "I needed a professional camera for a weekend photoshoot. Instead of spending 50,000 rupees, I rented one for just 2,000. RentHub saved me money and hassle!"
            </p>
            <div className="flex items-center text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center mb-4">
              <img
                src="https://randomuser.me/api/portraits/women/38.jpg"
                alt="User"
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h4 className="font-semibold text-gray-900">Priya S.</h4>
                <p className="text-sm text-gray-600">Item Owner</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              "I listed my DSLR camera on RentHub and earned 15,000 rupees in just 3 months. My camera was sitting idle, now it's making money!"
            </p>
            <div className="flex items-center text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center mb-4">
              <img
                src="https://randomuser.me/api/portraits/men/42.jpg"
                alt="User"
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h4 className="font-semibold text-gray-900">Amit K.</h4>
                <p className="text-sm text-gray-600">Business Owner</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              "RentHub provided the perfect solution for our startup. We rented expensive equipment instead of buying, saving us lakhs of rupees."
            </p>
            <div className="flex items-center text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are saving money and reducing waste through smart rentals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/rentals">
              <Button>
                Browse Rentals
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/add-listing">
              <Button variant="outline">
                List Your Item
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default HowItWorksPage;
