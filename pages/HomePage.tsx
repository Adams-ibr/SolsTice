// FIX: Using a namespace import for React to solve JSX intrinsic element type errors.
import * as React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICES, STATS } from '../constants';
import AnimatedPage from '../components/AnimatedPage';
import AnimatedSection from '../components/AnimatedSection';
import CallToAction from '../components/CallToAction';
import SectionTitle from '../components/SectionTitle';
import PriceListingSlider from '../components/PriceListingSlider';


const HomePage: React.FC = () => {
  return (
    <AnimatedPage>
      {/* Hero Section */}
      <motion.section className="relative h-screen flex items-center justify-center text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img 
            src="https://picsum.photos/seed/farm-hero/1920/1080" 
            alt="Lush agricultural field at sunrise" 
            className="absolute inset-0 w-full h-full object-cover" 
            initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Connecting Opportunities. Delivering Excellence.
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Solstice Universal Links Ltd is a Nigerian company working across trading, procurement, agriculture, infrastructure, energy, logistics and property.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/products" className="bg-brand-gold text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-600 transition-transform transform hover:scale-105">
              Explore Our Scope
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <PriceListingSlider />


      {/* Featured Products */}
      <AnimatedSection className="py-20 bg-brand-light dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <SectionTitle>Current Products</SectionTitle>
          <p className="mx-auto max-w-2xl text-center text-gray-600 dark:text-gray-300">Hibiscus, tigernut, cashew, groundnut, sesame, soybeans, tamarind, wheat, orange peels, cassia tora, dried split ginger and more.</p>
          <div className="text-center mt-12">
            <Link to="/products" className="text-brand-gold font-semibold hover:underline text-lg">
              View Product Range &rarr;
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-4">
          <SectionTitle>Our Services</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {SERVICES.map(service => (
              <motion.div key={service.id} className="p-6" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: service.id * 0.08 }} whileHover={{ y: -4 }}>
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-brand-green dark:text-gray-100 mb-2">{service.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Stats Section */}
      <section className="bg-brand-green text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat, index) => (
               <div key={index}>
                  <p className="text-4xl font-bold text-brand-gold">{stat.value}</p>
                  <p className="mt-2 text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CallToAction />
    </AnimatedPage>
  );
};

export default HomePage;
