import React from "react";

// Import your local images
import clothes1 from "../assets/clothes1.png";
import clothes2 from "../assets/clothes2.png";
import clothes3 from "../assets/clothes3.png";
import clothes4 from "../assets/clothes4.png";
import clothes5 from "../assets/clothes5.png";
import clothes6 from "../assets/clothes6.png";
import clothes7 from "../assets/clothes7.png";
import clothes8 from "../assets/clothes8.png";

const clothesData = [
  { id: 1, title: "Red T-Shirt", price: "$25", image: clothes1 },
  { id: 2, title: "Blue Jeans", price: "$40", image: clothes2 },
  { id: 3, title: "Green Jacket", price: "$60", image: clothes3 },
  { id: 4, title: "Black Hoodie", price: "$50", image: clothes4 },
  { id: 5, title: "White Shirt", price: "$30", image: clothes5 },
  { id: 6, title: "Yellow Dress", price: "$70", image: clothes6 },
  { id: 7, title: "Grey Pants", price: "$35", image: clothes7 },
  { id: 8, title: "Pink Skirt", price: "$45", image: clothes8 },
];

const ClothesSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8 text-center">Our Clothes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {clothesData.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-94 object-fit "
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-orange-500 font-bold">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClothesSection;
