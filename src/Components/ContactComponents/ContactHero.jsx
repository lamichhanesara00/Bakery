import React from "react";
import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section
      className="relative w-full min-h-screen bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: "url('/Screenshot 2025-08-07 122523.png')" }} // ✅ rename & place in /public/images/
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 text-white"
      >
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-lg">
          Let’s Bake Something Special Together 🍰
        </h1>
        <p className="text-lg md:text-xl max-w-2xl drop-shadow-sm">
          Whether you have a question about a custom order, want to reserve a cake,
          or simply want to say hello — we’d love to hear from you!
        </p>
      </motion.div>
    </section>
  );
}
