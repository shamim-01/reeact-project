import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, TrendingUp, Users } from 'lucide-react';

const Clients = () => {
  const clients = [
    {
      name: 'Google',
      logo: 'G',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Microsoft',
      logo: 'M',
      color: 'text-cyan-600',
      bg: 'bg-cyan-50',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      name: 'Amazon',
      logo: 'A',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      gradient: 'from-orange-500 to-amber-500',
    },
    {
      name: 'Netflix',
      logo: 'N',
      color: 'text-red-600',
      bg: 'bg-red-50',
      gradient: 'from-red-500 to-rose-500',
    },
    {
      name: 'Spotify',
      logo: 'S',
      color: 'text-green-600',
      bg: 'bg-green-50',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Slack',
      logo: 'S',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Zoom',
      logo: 'Z',
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      gradient: 'from-blue-400 to-indigo-500',
    },
  ];

  const stats = [
    {
      icon: Star,
      value: '500+',
      label: 'Fortune Clients',
      color: 'text-yellow-500',
      bg: 'bg-yellow-100',
    },
    {
      icon: TrendingUp,
      value: '98%',
      label: 'Satisfaction Rate',
      color: 'text-blue-500',
      bg: 'bg-blue-100',
    },
    {
      icon: Award,
      value: '8+ Years',
      label: 'Experience',
      color: 'text-purple-500',
      bg: 'bg-purple-100',
    },
  ];

  return (
    <section
      className="py-20 bg-linear-to-b from-white via-gray-50 to-white"
      id="clients"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Better Design */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-linear-to-r from-green-100 to-emerald-100 text-green-700 px-5 py-2.5 rounded-full mb-5 text-sm font-semibold border border-green-200"
            whileHover={{ scale: 1.05 }}
          >
            <Award className="w-4 h-4" />
            Trusted by Industry Leaders
          </motion.div>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-500 to-emerald-600">
              Clients
            </span>
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-base md:text-lg">
            We have been working with some Fortune 500+ clients
          </p>

          {/* Decorative Line */}
          <div className="w-20 h-1 bg-linear-to-r from-green-500 to-emerald-600 mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* Clients Grid with Enhanced Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-5">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group bg-white rounded-2xl p-5 text-center cursor-pointer border border-gray-100 hover:border-transparent hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300"
            >
              <div
                className={`w-16 h-16 bg-linear-to-br ${client.gradient} rounded-xl flex items-center justify-center mx-auto mb-3 text-white font-bold text-2xl shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300`}
              >
                {client.logo}
              </div>
              <span className="text-sm font-semibold text-gray-700 group-hover:text-green-600 transition-colors">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Stats Section */}
        <motion.div
          className="mt-16 bg-linear-to-r from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-6 md:p-8 border border-green-100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center gap-3 p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
              >
                <div
                  className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center`}
                >
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;
