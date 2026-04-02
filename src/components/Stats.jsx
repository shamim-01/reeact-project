import React from 'react';
import { motion } from 'framer-motion';
import { Users, Users2, Calendar, CreditCard, TrendingUp } from 'lucide-react';

const Stats = () => {
  const stats = [
    {
      icon: <Users className="w-6 h-6" />,
      number: 2245341,
      label: 'Members',
      suffix: '+',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: <Users2 className="w-6 h-6" />,
      number: 46328,
      label: 'Clubs',
      suffix: '+',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      number: 845341,
      label: 'Event Booking',
      suffix: '+',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      number: 1926436,
      label: 'Payments',
      suffix: '+',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  const formatNumber = num => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  };

  return (
    <section className="py-16 bg-gray-50" id="community">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Helping a local{' '}
            <span className="text-green-600">business reinvent itself</span>
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            We reached here with our hard work and dedication
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
              className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center ${stat.color}`}
                >
                  {stat.icon}
                </div>
              </div>

              <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
                {formatNumber(stat.number)}
                {stat.suffix}
              </div>

              <div className="text-gray-500 text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Growth Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-green-700 text-sm font-medium">
              Growing at 127% year over year
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
