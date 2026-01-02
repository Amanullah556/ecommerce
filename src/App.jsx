import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ClothesSection from "./components/ClothesCard";
import BlogsSection from "./components/BlogsSection";
import ReviewsSection from "./components/Reviews";
import ContactUs from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="scroll-smooth">
      <Navbar />

      {/* Sections with IDs */}
      <section id="home" className="pt-20 min-h-screen bg-gray-100">
        <Hero />
      </section>

      <section id="clothes" className="pt-20 min-h-screen bg-gray-200">
        <ClothesSection />
      </section>

      {/* <section id="blogs" className="pt-20 min-h-screen bg-gray-300">
        <h1 className="text-center text-3xl pt-10">Blogs Section</h1>
      </section> */}
      <BlogsSection/>

      {/* <section id="review" className="pt-20 min-h-screen bg-gray-400">
        <h1 className="text-center text-3xl pt-10">Review Section</h1>
      </section> */}
      <ReviewsSection />

      {/* <section id="contact" className="pt-20 min-h-screen bg-gray-500">
        <h1 className="text-center text-3xl pt-10">Contact Us Section</h1>
      </section> */}
      <ContactUs />
      <Footer />
    </div>
  );
}

export default App;
