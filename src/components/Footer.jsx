import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, Camera, Share2, Building, Users, Shield } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'How It Works', path: '/how-it-works' },
      { name: 'Careers', path: '/careers' },
      { name: 'Press', path: '/press' },
    ],
    support: [
      { name: 'Help Center', path: '/help' },
      { name: 'Safety Guidelines', path: '/safety' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
    categories: [
      { name: 'Cars', path: '/rentals?category=Cars' },
      { name: 'Bikes', path: '/rentals?category=Bikes' },
      { name: 'Electronics', path: '/rentals?category=Electronics' },
      { name: 'Furniture', path: '/rentals?category=Furniture' },
    ],
  };

  const socialLinks = [
    { icon: MessageCircle, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Camera, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Share2, href: 'https://twitter.com', label: 'Twitter' },
  ];

  const contactInfo = {
    email: 'support@renthub.com',
    phone: '+91 98765 43210',
    phone2: '+91 87654 32109',
    address: '123 Business Park, Andheri East, Mumbai, Maharashtra 400069',
    address2: '456 Tech Hub, Baner, Pune, Maharashtra 411045',
    workingHours: 'Mon-Sat: 9:00 AM - 8:00 PM, Sun: 10:00 AM - 6:00 PM'
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              RentMe
            </h3>
            <p className="text-gray-400">
              Your trusted platform for renting anything, anytime. Affordable, reliable, and convenient.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-gray-300 block">{contactInfo.email}</span>
                    <span className="text-gray-500 text-sm">24/7 Email Support</span>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-gray-300 block">{contactInfo.phone}</span>
                    <span className="text-gray-300 block">{contactInfo.phone2}</span>
                    <span className="text-gray-500 text-sm">{contactInfo.workingHours}</span>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-gray-300 block">{contactInfo.address}</span>
                    <span className="text-gray-300 block">{contactInfo.address2}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links & Features */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Why Choose RentHub</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300 text-sm">Insured Rentals</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-300 text-sm">Verified Owners</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Building className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-300 text-sm">Wide Network</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-700">
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 text-gray-400 hover:text-white" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8 pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400">&copy; 2024 RentMe. All rights reserved.</p>
              <div className="flex space-x-6 text-sm">
                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">Terms</Link>
                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy</Link>
                <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
