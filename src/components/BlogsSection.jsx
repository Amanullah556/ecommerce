import React from "react";

import blog1Image from "../assets/blog1.png";
import blog2Image from "../assets/blog2.png";
import blog3Image from "../assets/blog3.png";
import blog4Image from "../assets/blogs4.png";

const blogsData = [
  {
    id: 1,
    title: "Summer Fashion Trends 2026",
    description:
      "Discover the latest summer fashion trends and how to style them effortlessly.",
    image: blog1Image,
  },
  {
    id: 2,
    title: "Top 10 Wardrobe Essentials",
    description:
      "Build a versatile wardrobe with these 10 must-have clothing items.",
    image: blog2Image,
  },
  {
    id: 3,
    title: "Eco-Friendly Fabrics You Should Know",
    description:
      "Learn about sustainable fabrics that are both stylish and eco-conscious.",
    image: blog3Image,
  },
  {
    id: 4,
    title: "How to Accessorize Like a Pro",
    description:
      "Tips and tricks to elevate any outfit with the perfect accessories.",
    image: blog4Image,
  },
];

const BlogsSection = () => {
  return (
    <section id="blogs" className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Latest Blogs</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogsData.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
              />

              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>

                <p className="text-gray-600 mb-4 flex-grow">{blog.description}</p>

                <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors w-max mx-auto">
                  Click Me
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogsSection;
