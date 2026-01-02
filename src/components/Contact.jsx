import React from "react";

const ContactUs = () => {
  return (
    <section id="contact" className="bg-[#f9f7f3] py-16 px-6">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-4xl font-bold text-brown-800 mb-8 text-center">
          Contact Us
        </h2>

        <form className="bg-white p-10 rounded-3xl shadow-lg space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 px-5 py-4 rounded-xl focus:outline-none focus:border-orange-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 px-5 py-4 rounded-xl focus:outline-none focus:border-orange-500"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border border-gray-300 px-5 py-4 rounded-xl focus:outline-none focus:border-orange-500"
          ></textarea>

          {/* ✅ Button width kam aur center */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-orange-500 text-white py-4 px-16 rounded-xl font-semibold hover:bg-orange-600 transition"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
