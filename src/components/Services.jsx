import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, Users2 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Membership Organizations',
      description:
        'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore animi ipsam exercitationem. Qui deleniti eos exercitationem',
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'National Associations',
      description:
        'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore animi ipsam exercitationem. Qui deleniti eos exercitationem',
    },
    {
      icon: <Users2 className="w-8 h-8" />,
      title: 'Clubs And Groups',
      description:
        'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore animi ipsam exercitationem. Qui deleniti eos exercitationem',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Manage your entire community <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-500 to-emerald-600">
              in a single system
            </span>
          </h2>
          <p className="text-gray-600 text-lg">Who is Nextcent suitable for?</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              className="bg-linear-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-green-200 transition-all duration-300 group"
            >
              <motion.div
                className="mb-6 w-16 h-16 bg-linear-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform"
                whileHover={{ rotate: 5 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
