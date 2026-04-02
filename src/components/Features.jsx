import React from 'react';
import { ChevronRight } from 'lucide-react';
import pic4 from '../images/pic4.jpg';
import pic5 from '../images/pic5.jpg';

const Features = () => {
  return (
    <>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img src={pic4} alt="Pixelgrade" className="rounded-lg" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                The unseen of spending three years at Pixelgrade
              </h2>
              <p className="text-gray-600 mb-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde
                sint enim temporibus ducimus impedit sed dolorem nihil tempore,
                neque tempora! Veniam esse incidunt sint sapiente culpa, vitae
                ea corrupti velit tempore aspernatur placeat obcaecati sed!
              </p>
              <button className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img src={pic5} alt="Footer Design" className="rounded-lg" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                How to design your site footer like we did
              </h2>
              <p className="text-gray-600 mb-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde
                sint enim temporibus ducimus impedit sed dolorem nihil tempore,
                neque tempora! Veniam esse incidunt sint sapiente culpa, vitae
                ea corrupti velit tempore aspernatur placeat obcaecati sed!
              </p>
              <button className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
