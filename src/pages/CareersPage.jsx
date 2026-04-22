import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  Users, 
  Target, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar, 
  Heart, 
  Award, 
  TrendingUp,
  Coffee,
  Zap,
  Shield,
  Gift,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Button from '../components/Button';

const CareersPage = () => {
  const openings = [
    {
      title: "Frontend Developer",
      department: "Engineering",
      location: "Mumbai, Maharashtra",
      type: "Full-time",
      experience: "2-4 years",
      remote: "Hybrid",
      description: "We're looking for a talented Frontend Developer to join our engineering team and help build amazing user experiences.",
      requirements: [
        "Expert in React, TypeScript, and modern CSS frameworks",
        "Experience with state management (Redux, Zustand, etc.)",
        "Strong understanding of responsive design and cross-browser compatibility",
        "Experience with RESTful APIs and modern development tools",
        "Passion for creating intuitive and beautiful user interfaces",
        "Knowledge of testing frameworks and best practices"
      ],
      responsibilities: [
        "Develop and maintain our web application using React and TypeScript",
        "Collaborate with design and backend teams to implement new features",
        "Optimize applications for maximum speed and scalability",
        "Write clean, maintainable, and well-documented code",
        "Participate in code reviews and architectural decisions",
        "Stay up-to-date with emerging frontend technologies"
      ]
    },
    {
      title: "Customer Support Executive",
      department: "Customer Experience",
      location: "Bangalore, Karnataka",
      type: "Full-time",
      experience: "1-3 years",
      remote: "In-office",
      description: "Join our customer support team to ensure our users have the best experience using RentHub.",
      requirements: [
        "Excellent communication and interpersonal skills",
        "Experience in customer service or customer support",
        "Strong problem-solving and conflict resolution abilities",
        "Ability to work in a fast-paced startup environment",
        "Empathy and patience when dealing with customer issues",
        "Proficiency in using CRM and support tools"
      ],
      responsibilities: [
        "Respond to customer inquiries via phone, email, and chat",
        "Help users navigate our platform and resolve issues",
        "Collaborate with other teams to improve customer experience",
        "Document customer feedback and suggest product improvements",
        "Maintain accurate records of customer interactions",
        "Contribute to our knowledge base and help documentation"
      ]
    },
    {
      title: "Operations Manager",
      department: "Operations",
      location: "Pune, Maharashtra",
      type: "Full-time",
      experience: "3-5 years",
      remote: "Hybrid",
      description: "Lead our operations team to ensure smooth day-to-day operations and excellent user experience.",
      requirements: [
        "Experience in operations management or related field",
        "Strong analytical and problem-solving skills",
        "Excellent communication and leadership abilities",
        "Experience with process optimization and automation",
        "Understanding of logistics and supply chain management",
        "Data-driven approach to decision making"
      ],
      responsibilities: [
        "Oversee day-to-day operations and customer support",
        "Develop and implement operational processes and procedures",
        "Monitor key performance indicators and operational metrics",
        "Lead and mentor the operations team",
        "Collaborate with other departments to improve processes",
        "Ensure compliance with company policies and regulations"
      ]
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance for you and your family, mental health support, and wellness programs.",
      features: ["Medical insurance", "Dental coverage", "Mental health support", "Gym membership", "Wellness programs"]
    },
    {
      icon: Calendar,
      title: "Flexible Work",
      description: "Work-life balance with flexible hours, remote work options, and generous time off.",
      features: ["Flexible hours", "Remote/hybrid options", "25 days PTO", "Paid sick leave", "Parental leave"]
    },
    {
      icon: Award,
      title: "Growth & Development",
      description: "Invest in your professional growth with learning opportunities and career advancement.",
      features: ["Learning budget", "Conference sponsorship", "Online courses", "Career path planning", "Mentorship program"]
    },
    {
      icon: Users,
      title: "Team Culture",
      description: "Join a collaborative and inclusive team where your voice matters and ideas are valued.",
      features: ["Team events", "Open communication", "Inclusive environment", "Regular socials", "Team building"]
    },
    {
      icon: Shield,
      title: "Financial Security",
      description: "Competitive compensation and financial planning benefits to secure your future.",
      features: ["Competitive salary", "ESOP options", "Performance bonuses", "Retirement planning", "Financial advisory"]
    },
    {
      icon: Coffee,
      title: "Office Perks",
      description: "Enjoy a comfortable work environment with great amenities and daily perks.",
      features: ["Free meals", "Snacks and beverages", "Modern office", "Game room", "Commuter allowance"]
    }
  ];

  const cultureValues = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We're passionate about creating a sustainable sharing economy and making quality items accessible to everyone."
    },
    {
      icon: Users,
      title: "Customer-Centric",
      description: "Our users are at the heart of everything we do. We listen, learn, and build for their needs."
    },
    {
      icon: TrendingUp,
      title: "Growth-Oriented",
      description: "We believe in continuous learning and personal growth. We invest in our people and help them achieve their career goals."
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "We encourage creative thinking and new ideas. Innovation drives our product and company growth."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <PageHeader
        title="Careers at RentHub"
        subtitle="Join Our Team and Build the Future of Rentals"
        description="We're looking for passionate individuals who want to make a difference and grow with us."
        backgroundImage="https://images.unsplash.com/photo-1521791134862-795e371c0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        showBreadcrumb
        breadcrumbItems={[
          { name: 'Home', href: '/' },
          { name: 'Careers' }
        ]}
      />

      {/* Why Join Us */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Join RentHub?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're not just building a company, we're building a community. Join us in our mission to democratize ownership.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cultureValues.map((value, index) => (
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

      {/* Benefits */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Benefits & Perks
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We take care of our team with comprehensive benefits and a great work environment.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 mb-3">{benefit.description}</p>
                  <div className="space-y-1">
                    {benefit.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Open Positions */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Open Positions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're always looking for talented people to join our team. Check out our current openings.
          </p>
        </div>
        
        <div className="space-y-6">
          {openings.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {job.type}
                        </span>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                          {job.location}
                        </span>
                        <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                          {job.experience}
                        </span>
                        {job.remote && (
                          <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                            {job.remote}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{job.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                      <ul className="space-y-1">
                        {job.requirements.map((req, reqIndex) => (
                          <li key={reqIndex} className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Responsibilities:</h4>
                      <ul className="space-y-1">
                        {job.responsibilities.map((resp, respIndex) => (
                          <li key={respIndex} className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="lg:ml-6">
                    <Button className="w-full lg:w-auto" onClick={() => window.open(`mailto:careers@renthub.com?subject=Application for ${job.title}`)}>
                      Apply Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Life at RentHub */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Life at RentHub
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're building a team that's passionate, innovative, and fun to work with.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Work-Life Balance</h3>
            <p className="text-gray-600">We believe in working hard and playing hard. Flexible schedules and remote options help you maintain balance.</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation Time</h3>
            <p className="text-gray-600">Regular hackathons, innovation days, and opportunities to work on passion projects.</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Coffee className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Team Bonding</h3>
            <p className="text-gray-600">Monthly team events, offsites, and regular social activities to keep the team connected.</p>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Don't See the Right Fit?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always looking for talented people. Send us your resume and we'll keep you in mind for future openings.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600">careers@renthub.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600">+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600">Mumbai, India</span>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default CareersPage;
