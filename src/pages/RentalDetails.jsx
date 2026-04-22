import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Star, Phone, Mail, Calendar, Shield, Clock, Users } from 'lucide-react';
import { getAllRentals } from '../utils/localStorage';
import Button from '../components/Button';

const RentalDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rental, setRental] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const allRentals = getAllRentals();
    const foundRental = allRentals.find(r => r.id === parseInt(id));
    
    if (foundRental) {
      setRental(foundRental);
    } else {
      navigate('/rentals');
    }
    setLoading(false);
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-96 bg-gray-300 rounded-lg mb-8"></div>
            <div className="h-8 bg-gray-300 rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-8"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!rental) {
    return null;
  }

  const features = [
    { icon: Shield, text: 'Insurance Included' },
    { icon: Clock, text: '24/7 Support' },
    { icon: Users, text: 'Verified Owner' },
  ];

  const specifications = [
    { label: 'Category', value: rental.category },
    { label: 'Location', value: rental.location },
    { label: 'Daily Rate', value: `¥${rental.price}` },
    { label: 'Rating', value: `${rental.rating} / 5.0` },
    { label: 'Availability', value: 'Available' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link to="/rentals">
            <Button variant="ghost" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Rentals
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg mb-8"
            >
              <div className="relative">
                <img
                  src={rental.image}
                  alt={rental.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-800">{rental.category}</span>
                </div>
              </div>
            </motion.div>

            {/* Title and Price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg mb-8"
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{rental.title}</h1>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">{rental.location}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-medium text-gray-700">{rental.rating}</span>
                    <span className="text-gray-500">(24 reviews)</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <span className="text-3xl font-bold text-gray-900">¥{rental.price}</span>
                  <span className="text-gray-600">/day</span>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">
                {rental.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-lg mb-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">Features & Benefits</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="bg-blue-100 rounded-lg p-2">
                      <feature.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">{feature.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Specifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">{spec.label}</span>
                    <span className="font-medium text-gray-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-lg sticky top-24"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Book This Item</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Daily Rate</span>
                  <span className="font-medium">¥{rental.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Security Deposit</span>
                  <span className="font-medium">¥{rental.price * 2}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold">Total (1 day)</span>
                    <span className="text-lg font-bold text-blue-600">¥{rental.price}</span>
                  </div>
                </div>
              </div>

              <Link to={`/booking/${rental.id}`}>
                <Button className="w-full" size="lg">
                  Book Now
                </Button>
              </Link>

              <p className="text-xs text-gray-500 text-center mt-4">
                No payment required until confirmation
              </p>
            </motion.div>

            {/* Owner Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg mt-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Owner Information</h3>
              
              <div className="flex items-center mb-4">
                <img
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt="Owner"
                  className="w-12 h-12 rounded-full mr-3"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">John Doe</h4>
                  <p className="text-sm text-gray-600">Verified Owner</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">john.doe@email.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{rental.location}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Response Time</span>
                  <span className="font-medium text-green-600">Within 1 hour</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-gray-600">Member Since</span>
                  <span className="font-medium">Jan 2023</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentalDetails;
