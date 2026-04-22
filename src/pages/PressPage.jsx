import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Newspaper, 
  Calendar, 
  Download, 
  Mail, 
  ExternalLink, 
  Award, 
  TrendingUp,
  Globe,
  CheckCircle,
  Quote,
  Star,
  ArrowRight
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Button from '../components/Button';

const PressPage = () => {
  const mediaMentions = [
    {
      publication: "TechCrunch",
      title: "RentHub is transforming the rental economy in India",
      date: "March 15, 2024",
      excerpt: "This Mumbai-based startup is making quality items accessible to everyone through its innovative rental platform.",
      category: "Technology",
      url: "https://techcrunch.com/2024/03/renthub-transforming-rental-economy-india",
      image: "https://images.unsplash.com/photo-1611166456368-1b9f3c8c8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      publication: "Economic Times",
      title: "Top startup to watch in 2025: RentHub leads the rental revolution",
      date: "January 8, 2024",
      excerpt: "RentHub's innovative approach to the sharing economy positions it as one of the most promising startups to watch this year.",
      category: "Business",
      url: "https://economictimes.indiatimes.com/2024/01/startups-to-watch-2025-renthub",
      image: "https://images.unsplash.com/photo-1507000445778-a1a7149715c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      publication: "YourStory",
      title: "How RentHub is helping people save money while reducing waste",
      date: "December 20, 2023",
      excerpt: "Users are saving thousands of rupees monthly by renting instead of buying, contributing to a more sustainable economy.",
      category: "Success Story",
      url: "https://yourstory.com/2023/12/renthub-saving-money-reducing-waste",
      image: "https://images.unsplash.com/photo-1573497013522-e1d2ae6f3f2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      publication: "Inc42 India",
      title: "RentHub raises $2M seed round to expand rental platform",
      date: "November 10, 2023",
      excerpt: "The Mumbai-based rental platform has raised $2 million in seed funding to expand its reach and enhance technology.",
      category: "Funding",
      url: "https://inc42.com/2023/11/renthub-raises-2m-seed-round",
      image: "https://images.unsplash.com/photo-1552628014-0c58b3f0b051?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      publication: "Business Standard",
      title: "The sharing economy: How RentHub is changing ownership models",
      date: "October 5, 2023",
      excerpt: "RentHub's platform is challenging traditional ownership models and creating new economic opportunities for item owners.",
      category: "Analysis",
      url: "https://business-standard.in/economy/sharing-economy-renthub-changing-ownership",
      image: "https://images.unsplash.com/photo-1560472454-9231f793d5b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      publication: "Times of India",
      title: "RentHub: Making quality rentals affordable for everyone",
      date: "September 15, 2023",
      excerpt: "This Mumbai startup is democratizing access to high-quality items through its user-friendly rental platform.",
      category: "Technology",
      url: "https://timesofindia.indiatimes.com/tech/tech-news/renthub-quality-rentals-affordable",
      image: "https://images.unsplash.com/photo-1556656792-5da769c1b9a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const awards = [
    {
      name: "Startup of the Year 2024",
      organization: "TechCrunch India",
      description: "Recognized for innovation in the rental space"
    },
    {
      name: "Most Promising Startup 2024",
      organization: "Economic Times",
      description: "Selected as one of the top 10 startups to watch"
    },
    {
      name: "Best Social Impact Startup 2023",
      organization: "YourStory",
      description: "Awarded for positive environmental impact"
    },
    {
      name: "Rising Star in Tech 2023",
      organization: "Inc42 India",
      description: "Recognized for rapid growth and innovation"
    }
  ];

  const stats = [
    {
      number: "50K+",
      label: "Active Users"
    },
    {
      number: "10K+",
      label: "Listings"
    },
    {
      number: "20+",
      label: "Cities"
    },
    {
      number: "5000+",
      label: "Rentals Completed"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <PageHeader
        title="Press & Media"
        subtitle="RentHub in the News"
        description="Stay updated with our latest media coverage, awards, and company milestones."
        backgroundImage="https://images.unsplash.com/photo-1506766187832-b5e48f7f6bb8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        showBreadcrumb
        breadcrumbItems={[
          { name: 'Home', href: '/' },
          { name: 'Press' }
        ]}
      />

      {/* Stats */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            RentHub by the Numbers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our growth and impact in the rental economy
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Media Mentions */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Media Mentions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what leading publications are saying about RentHub
          </p>
        </div>
        
        <div className="space-y-6">
          {mediaMentions.map((mention, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col md:flex-row gap-6 p-6">
                <div className="md:w-48 h-32 flex-shrink-0">
                  <img
                    src={mention.image}
                    alt={mention.publication}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-sm text-blue-600 font-medium">{mention.publication}</span>
                      <span className="text-sm text-gray-500"> · {mention.date}</span>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                      {mention.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{mention.title}</h3>
                  <p className="text-gray-600 mb-4">{mention.excerpt}</p>
                  <a
                    href={mention.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Awards */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Awards & Recognition
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Recognition for our innovation and impact in the rental space
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{award.name}</h3>
                  <p className="text-sm text-gray-600">{award.organization}</p>
                </div>
              </div>
              <p className="text-gray-600">{award.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Brand Assets */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Brand Assets
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Download our official logos and brand guidelines for media use
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">RH</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Logo</h3>
            <p className="text-gray-600 text-sm mb-4">Primary logo in PNG format</p>
            <Button variant="outline" className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download PNG
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">RentHub</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Logo Text</h3>
            <p className="text-gray-600 text-sm mb-4">Text-based logo</p>
            <Button variant="outline" className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download SVG
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">RH</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Icon</h3>
            <p className="text-gray-600 text-sm mb-4">App icon</p>
            <Button variant="outline" className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download ICO
            </Button>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Brand Guidelines</h3>
          <p className="text-gray-600 mb-4">
            Our brand guidelines ensure consistent use of RentHub's visual identity across all media.
          </p>
          <Button variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Download Guidelines
          </Button>
        </div>
      </Section>

      {/* Press Contact */}
      <Section>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Press Contact
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            For media inquiries, interviews, or partnership opportunities
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-8">
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600">press@renthub.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600">+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600">www.renthub.com</span>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="gradient">
        <div className="text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Want to Cover RentHub?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We'd love to share our story with your audience. Contact us for interviews, features, or partnerships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              <Mail className="w-4 h-4 mr-2" />
              Contact Press Team
            </Button>
            <Link to="/careers">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Users className="w-4 h-4 mr-2" />
                Join Our Team
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default PressPage;
