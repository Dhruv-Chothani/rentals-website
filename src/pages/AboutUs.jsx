import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Users, 
  TrendingUp, 
  Shield, 
  Clock, 
  MapPin, 
  CheckCircle, 
  ArrowRight,
  Target,
  Award,
  Heart,
  Building
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Button from '../components/Button';

const AboutUs = () => {
  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Active Users",
      description: "Trusted by thousands across India"
    },
    {
      icon: TrendingUp,
      value: "5,000+",
      label: "Rentals Completed",
      description: "Successful rentals and counting"
    },
    {
      icon: MapPin,
      value: "20+",
      label: "Cities",
      description: "Available in major cities nationwide"
    },
    {
      icon: Shield,
      value: "99.9%",
      label: "Safety Rate",
      description: "Secure and verified transactions"
    }
  ];

  const team = [
    {
      name: "Rahul Sharma",
      role: "CEO & Co-Founder",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: "Former product manager at a Fortune 500 company, Rahul saw the need for affordable access to high-quality items. Founded RentHub in 2022 with a vision to democratize ownership.",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Priya Patel",
      role: "CTO & Co-Founder",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      bio: "Tech visionary with 12+ years in building scalable platforms. Priya leads our engineering team in creating the most user-friendly rental experience.",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Amit Kumar",
      role: "Head of Operations",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      bio: "Operations expert with experience in logistics and customer service. Amit ensures smooth operations and exceptional user experiences.",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Neha Singh",
      role: "Head of Marketing",
      image: "https://randomuser.me/api/portraits/women/46.jpg",
      bio: "Marketing strategist who helped scale multiple startups. Nehja leads our growth initiatives and community building efforts.",
      linkedin: "#",
      twitter: "#"
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust First",
      description: "We believe trust is the foundation of any marketplace. Every user and transaction is verified and protected."
    },
    {
      icon: Heart,
      title: "Empathy Driven",
      description: "We understand the real needs of our users and design solutions that make their lives better."
    },
    {
      icon: Target,
      title: "Mission Focused",
      description: "We're driven by our mission to make high-quality items accessible to everyone, regardless of budget."
    },
    {
      icon: Award,
      title: "Excellence Always",
      description: "We strive for excellence in everything we do, from our platform to our customer service."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <PageHeader
        title="About RentHub"
        subtitle="Your trusted platform for renting anything, anytime"
        description="Affordable, reliable, and convenient rentals that fit your lifestyle and budget."
        backgroundImage="https://images.unsplash.com/photo-1560472454-9231f793d5b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        showBreadcrumb
        breadcrumbItems={[
          { name: 'Home', href: '/' },
          { name: 'About Us' }
        ]}
      />

      {/* Problem & Solution */}
      <Section background="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              The Problem We're Solving
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                In today's economy, owning everything you need is expensive and wasteful. 
                High-quality items like cameras, tools, electronics, and vehicles cost thousands 
                of rupees but are used only occasionally.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Traditional ownership leads to:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">×</span>
                  <span className="text-gray-600">High upfront costs</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">×</span>
                  <span className="text-gray-600">Maintenance and storage hassles</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">×</span>
                  <span className="text-gray-600">Environmental waste from underutilization</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">×</span>
                  <span className="text-gray-600">Limited access to quality items</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
              Our Solution
            </h3>
            <p className="text-gray-600 mb-4">
              RentHub makes renting as easy as ordering food online. We connect owners of 
              quality items with people who need them temporarily.
            </p>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-semibold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Affordable Access</h4>
                  <p className="text-gray-600">Get premium items at a fraction of ownership cost</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-semibold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Zero Hassles</h4>
                  <p className="text-gray-600">No maintenance, storage, or long-term commitment</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-semibold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Eco-Friendly</h4>
                  <p className="text-gray-600">Reduce waste by maximizing item utilization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by Thousands Across India
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our growing community of users and owners makes RentHub the most trusted rental platform
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="font-semibold text-gray-800 mb-1">{stat.label}</div>
              <p className="text-sm text-gray-600">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose RentHub?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're not just another rental platform. We're building a community based on trust and shared values.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600 text-sm">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Meet Our Leadership Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our team brings together expertise from technology, operations, and customer service
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="aspect-square relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm opacity-90">{member.role}</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                <div className="flex space-x-3">
                  <a href={member.linkedin} className="text-blue-600 hover:text-blue-700">
                    <Building className="w-5 h-5" />
                  </a>
                  <a href={member.twitter} className="text-blue-400 hover:text-blue-500">
                    <Users className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="gradient">
        <div className="text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Renting?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of users who are saving money and reducing waste through smart rentals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/rentals">
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                Browse Rentals
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/add-listing">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                List Your Item
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default AboutUs;
