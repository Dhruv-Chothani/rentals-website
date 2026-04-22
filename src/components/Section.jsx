import { motion } from 'framer-motion';
import { cn } from '../utils/helpers';

const Section = ({ 
  children, 
  className = '', 
  background = 'white',
  padding = 'py-16',
  container = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
}) => {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-50',
    purple: 'bg-purple-50',
    dark: 'bg-gray-900',
    gradient: 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
  };

  return (
    <section className={cn(backgrounds[background], padding)}>
      <div className={container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={className}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default Section;
