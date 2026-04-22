import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import Button from './Button';

const PageHeader = ({ 
  title, 
  subtitle, 
  description, 
  backgroundImage = null,
  showBackButton = true,
  showBreadcrumb = false,
  breadcrumbItems = []
}) => {
  return (
    <div className={`relative overflow-hidden ${backgroundImage ? 'min-h-96' : 'min-h-64'}`}>
      {/* Background Image or Gradient */}
      {backgroundImage ? (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-purple-900/90"></div>
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        {showBreadcrumb && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-white/80 text-sm mb-6"
          >
            <Link to="/" className="hover:text-white transition-colors">
              <Home className="w-4 h-4" />
            </Link>
            {breadcrumbItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <span>/</span>
                {item.href ? (
                  <Link to={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                ) : (
                  <span className="text-white">{item.name}</span>
                )}
              </div>
            ))}
          </motion.div>
        )}

        {/* Back Button */}
        {showBackButton && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Link to="/">
              <Button variant="ghost" className="text-white hover:bg-white/20 border-white/30">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </motion.div>
        )}

        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {title}
          </h1>
          
          {subtitle && (
            <h2 className="text-2xl md:text-3xl text-white/90 mb-4">
              {subtitle}
            </h2>
          )}
          
          {description && (
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PageHeader;
