import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, TrendingUp } from 'lucide-react';

import heroImage from '../images/React.png';

const Hero = () => {
  return (
    <section
      className="bg-linear-to-b from-gray-50 to-white py-16 lg:py-24"
      id="home"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid with Reduced Gap */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* 📝 Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full mb-4 text-xs font-medium">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              New Course Available
            </div>

            {/* Heading - Compact */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Lessons and Insights{' '}
              <span className="text-green-600">from 8 years</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 text-base sm:text-lg text-gray-600">
              where to grow your business as a photographer:{' '}
              <span className="font-semibold text-gray-800">
                site or social media?
              </span>
            </p>

            {/* Buttons - Compact */}
            <div className="mt-6 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2 text-sm"
              >
                Register Now
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <button className="px-6 py-3 rounded-lg font-medium text-gray-700 border border-gray-200 hover:border-green-400 hover:text-green-600 transition-colors flex items-center gap-2 text-sm">
                <Play className="w-4 h-4 fill-green-500 text-green-500" />
                Watch Demo
              </button>
            </div>

            {/* Trust Badges - Compact */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-1.5">
                {['A', 'B', 'C'].map((letter, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <div className="text-xs text-gray-600">
                <span className="text-yellow-400">★★★★★</span>{' '}
                <span className="font-semibold text-gray-800">4.9/5</span>
              </div>
            </div>
          </motion.div>

          {/* 🖼️ Right Image - Compact */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Main Image */}
            <motion.img
              src={heroImage}
              alt="Hero"
              className="rounded-xl w-full max-w-sm lg:max-w-md border border-gray-100"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Growth Badge - Compact */}
            <motion.div
              className="absolute -top-2 -right-2 bg-green-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <TrendingUp className="w-3 h-3" />
              <span className="text-xs font-bold">+127%</span>
            </motion.div>

            {/* Bottom Card - Compact */}
            <motion.div
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-4 py-2.5 rounded-lg flex items-center gap-2.5 border border-gray-100"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
                <span className="text-lg">📈</span>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 leading-none">Growth</p>
                <p className="text-sm font-bold text-green-600 leading-none">
                  +127%
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
