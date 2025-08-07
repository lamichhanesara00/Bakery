import React, { useState } from "react";
import { Mail, Phone, User, MessageCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }; // ✅ FIXED semicolon here

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message submitted successfully!");
  };

  return (
    <>
      {/* Contact Form Section */}
      <section className="bg-[#fefaf6] py-16 px-6 md:px-20">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-3xl p-10 space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-brown-800">
            Contact Us
          </h2>
          <p className="text-center text-gray-600 text-lg">
            We'd love to hear from you! Fill out the form below and we'll get back to you as soon as we can.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="flex items-center gap-3 border-b border-gray-300 py-2">
              <User className="text-brown-600" />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full focus:outline-none bg-transparent"
                required
              />
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 border-b border-gray-300 py-2">
              <Mail className="text-brown-600" />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full focus:outline-none bg-transparent"
                required
              />
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 border-b border-gray-300 py-2">
              <Phone className="text-brown-600" />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full focus:outline-none bg-transparent"
                required
              />
            </div>

            {/* Message */}
            <div className="flex items-start gap-3 border-b border-gray-300 py-2">
              <MessageCircle className="text-brown-600 mt-1" />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full focus:outline-none bg-transparent resize-none"
                rows={4}
                required
              />
            </div>

            {/* Submit */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-[#d97706] hover:bg-[#b45309] transition-colors text-white px-6 py-3 rounded-full font-medium text-lg"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="w-full h-[400px] md:h-[500px]">
        <iframe
          title="BakeHouse Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.367510410997!2d85.31232951506143!3d27.70523553143905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19089ec6b281%3A0x6b2f7a3b49b4d66e!2sThamel%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1663320000000!5m2!1sen!2snp"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        ></iframe>
      </section>
    </>
  );
}
