import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Community', href: '#community' },
    { name: 'Blog', href: '#blog' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Globe className="w-8 h-8 text-green-500" />
            <span className="ml-2 text-xl font-bold bg-linear-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
              Nexcent
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, color: '#10B981' }}
                className="text-gray-600 hover:text-green-500 transition-colors font-medium"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: '0 10px 20px rgba(16, 185, 129, 0.3)',
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-linear-to-r from-green-500 to-emerald-600 text-white px-6 py-2.5 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
            >
              Register Now
            </motion.button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map(link => (
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ x: 10, color: '#10B981' }}
                className="block px-3 py-2 text-gray-600 hover:text-green-500 transition"
              >
                {link.name}
              </motion.a>
            ))}
            <button className="w-full mt-4 bg-green-500 text-white px-6 py-2 rounded-md">
              Register Now
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
