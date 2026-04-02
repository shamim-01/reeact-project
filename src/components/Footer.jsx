import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Mail,
  Heart,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
} from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: <Twitter className="w-5 h-5" />, href: '#' },
    { icon: <Facebook className="w-5 h-5" />, href: '#' },
    { icon: <Instagram className="w-5 h-5" />, href: '#' },
    { icon: <Linkedin className="w-5 h-5" />, href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-4">
              <Globe className="w-8 h-8 text-green-500" />
              <span className="ml-2 text-xl font-bold">Nexcent</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Copyright © 2026 shamim UI.
              <br />
              All rights reserved
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-bold mb-4 text-lg">Company</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                'About Us',
                'Blog',
                'Contact Us',
                'Pricing',
                'Testimonials',
              ].map(item => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: '#10B981' }}
                    className="hover:text-white transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-bold mb-4 text-lg">Support</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                'Help Center',
                'Terms of Service',
                'Legal',
                'Privacy Policy',
                'Status',
              ].map(item => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: '#10B981' }}
                    className="hover:text-white transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-bold mb-4 text-lg">Stay up to date</h3>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-gray-800 text-white px-4 py-3 rounded-l-lg flex-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 border border-gray-700"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-linear-to-r from-green-500 to-emerald-600 px-4 py-3 rounded-r-lg hover:shadow-lg transition-all"
              >
                <Mail className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="flex items-center justify-center gap-2">
            Made With by
            <span className="text-green-500 font-medium">shamim Alam</span> |
            Used this Design by react and tailwindcss
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
