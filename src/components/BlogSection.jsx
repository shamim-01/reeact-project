import React from 'react';
import BlogCard from './BlogCard';
import pic1 from '../images/pic1.jpg';
import pic2 from '../images/pic2.jpg';
import pic3 from '../images/pic3.jpg';

const BlogSection = () => {
  const blogPosts = [
    {
      image: pic1,
      title: 'Marketing Streamlined Safeguarding Processes with OneRen',
      category: 'Marketing',
    },
    {
      image: pic2,
      title: 'Marketing Streamlined Safeguarding Processes with OneRen',
      category: 'Marketing',
    },
    {
      image: pic3,
      title: 'Marketing Streamlined Safeguarding Processes with OneRen',
      category: 'Marketing',
    },
  ];

  return (
    <section className="py-16 bg-white" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">
            Caring is the new marketing
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
            similique mollitia veritatis quia asperiores nam aut nulla suscipit
            laudantium saepe nesciunt sunt deserunt aliquid delectus atque, qui,
            repudiandae recusandae. Explicabo minus rem repellendus sit fuga.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogCard key={index} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
