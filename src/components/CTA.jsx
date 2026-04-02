import React from 'react';
import { ChevronRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-8">
          GoodBye! Tata! See Ya!
        </h2>
        <button className="bg-green-500 text-white px-8 py-3 rounded-md hover:bg-green-600 transition inline-flex items-center">
          Get a Demo <ChevronRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    </section>
  );
};

export default CTA;
