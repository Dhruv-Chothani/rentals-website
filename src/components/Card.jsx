import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Star, Heart } from 'lucide-react';
import Button from './Button';

const Card = ({ 
  item, 
  variant = 'rental',
  showFavorite = true,
  className = '',
  ...props 
}) => {
  const CardContent = () => (
    <motion.div
      className={`card-premium overflow-hidden ${className}`}
      whileHover={{ y: -4 }}
      {...props}
    >
      <div className="relative">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-48 object-cover"
        />
        {showFavorite && (
          <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
            <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
          </button>
        )}
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <span className="text-xs font-semibold text-gray-800">{item.category}</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
          {item.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{item.location}</span>
          </div>
          
          {item.rating && (
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">{item.rating}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">¥{item.price}</span>
            <span className="text-sm text-gray-600 ml-1">/day</span>
          </div>
          
          {variant === 'rental' ? (
            <Link to={`/rental/${item.id}`}>
              <Button size="sm">View Details</Button>
            </Link>
          ) : (
            <Button size="sm">Book Now</Button>
          )}
        </div>
      </div>
    </motion.div>
  );

  if (variant === 'rental') {
    return <CardContent />;
  }

  return <Link to={`/rental/${item.id}`}><CardContent /></Link>;
};

export default Card;
