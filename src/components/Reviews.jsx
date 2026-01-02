// ReviewsSection.jsx
import React from "react";
import { FaStar } from "react-icons/fa";

// images from assets
import ayesha from "../assets/ayesha.jpg";
import ali from "../assets/ali.jpg";
import sara from "../assets/sara.jpg";
import usman from "../assets/usman.jpg";

const reviews = [
  {
    id: 1,
    name: "Ayesha Khan",
    comment: "Amazing quality! The fabric feels premium and fits perfectly.",
    rating: 5,
    image: ayesha,
  },
  {
    id: 2,
    name: "Ali Raza",
    comment: "Fast delivery and the T-shirt looks even better in real life.",
    rating: 4,
    image: ali,
  },
  {
    id: 3,
    name: "Sara Ahmed",
    comment: "Great designs! I love the color options available.",
    rating: 5,
    image: sara,
  },
  {
    id: 4,
    name: "Usman Tariq",
    comment: "Good quality but slightly smaller than expected. Overall satisfied.",
    rating: 4,
    image: usman,
  },
];

const ReviewsSection = () => {
  return (
    <section id="review" className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        <h2 className="text-3xl font-bold mb-10 text-gray-800">
          What Our Customers Say
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition duration-300"
            >
              {/* IMAGE */}
              <img
                src={review.image}
                alt={review.name}
                className="w-20 h-20 mx-auto rounded-full object-cover border-4 border-gray-200 mb-4"
              />

              {/* NAME */}
              <h3 className="font-semibold text-lg text-gray-800">
                {review.name}
              </h3>

              {/* STARS */}
              <div className="flex justify-center text-yellow-400 my-2">
                {[...Array(review.rating)].map((_, index) => (
                  <FaStar key={index} size={14} />
                ))}
              </div>

              {/* COMMENT */}
              <p className="text-gray-600 text-sm">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
