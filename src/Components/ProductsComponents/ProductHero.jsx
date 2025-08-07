import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Cake,
  Croissant,
  Donut,
  Sandwich,
  Cookie,
} from "lucide-react";

// Product List with category tags
const products = [
  {
    id: 1,
    name: "Chocolate Cake",
    image: "/Ultimate Chocolate.jpeg",
    price: "Rs. 350",
    category: "Cakes",
  },
  {
    id: 2,
    name: "Strawberry Cake",
    image: "/images/Staweberry.jpeg",
    price: "Rs. 400",
    category: "Cakes",
  },
  {
    id: 3,
    name: "Chocolate Donut",
    image: "/images/Choclatecake.jpeg",
    price: "Rs. 120",
    category: "Donuts",
  },
  {
    id: 4,
    name: "Croissant",
    image: "/images/Croissant.jpeg",
    price: "Rs. 150",
    category: "Pastries",
  },
  {
    id: 5,
    name: "Sourdough Bread",
    image: "/Easy Dairy Free Bread Recipes .jpeg",
    price: "Rs. 250",
    category: "Breads",
  },
  {
    id: 6,
    name: "Choco Chip Cookie",
    image: "/Easy Chocolate Chip Cookies Recipe.jpeg",
    price: "Rs. 80",
    category: "Cookies",
  },
];

// Category List
const categories = [
  { name: "All", icon: "🍽️" },
  { name: "Cakes", icon: <Cake className="w-6 h-6" /> },
  { name: "Pastries", icon: <Croissant className="w-6 h-6" /> },
  { name: "Donuts", icon: <Donut className="w-6 h-6" /> },
  { name: "Breads", icon: <Sandwich className="w-6 h-6" /> },
  { name: "Cookies", icon: <Cookie className="w-6 h-6" /> },
];

export default function ProductHero() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full min-h-[80vh] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/medium-shot-woman-working-bakery.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 flex flex-col items-center justify-center text-white text-center px-6 min-h-[80vh]"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-lg">
            Freshly Baked Goodness 🍞🍩
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mb-6 drop-shadow-md">
            Discover our handcrafted breads, delicate pastries, and sweet treats — made daily with love and the finest ingredients.
          </p>
          <Link
            to="/products"
            className="bg-[#f59e0b] hover:bg-[#d97706] transition-colors px-6 py-3 text-lg rounded-full font-medium shadow-md"
          >
            Shop Now
          </Link>
        </motion.div>
      </section>

      {/* Category + Products Section */}
      <section className="py-16 px-6 md:px-20 bg-[#fffaf0]">
        <div className="max-w-7xl mx-auto">

          {/* Category Filter */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#4b2e2e]">
            Browse by Category 🍰
          </h2>

          <div className="flex flex-wrap justify-center gap-6 mb-16">
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className={`flex flex-col items-center bg-white px-6 py-4 rounded-xl shadow hover:shadow-lg cursor-pointer transition 
                ${
                  selectedCategory === category.name
                    ? "bg-[#fef3c7] border border-[#f59e0b]"
                    : "hover:bg-[#fef3c7]"
                }`}
              >
                <div className="text-[#d97706] mb-2">{category.icon}</div>
                <span className="font-medium text-[#4b2e2e]">{category.name}</span>
              </motion.button>
            ))}
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#4b2e2e]">
            {selectedCategory === "All"
              ? "Featured Products 🧁"
              : `Showing: ${selectedCategory}`}
          </h2>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {filteredProducts.length === 0 ? (
              <p className="text-center text-lg text-gray-600 col-span-3">
                No products found in this category.
              </p>
            ) : (
              filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-60 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-[#3b3b3b]">
                      {product.name}
                    </h3>
                    <p className="text-[#f59e0b] font-medium mb-4">{product.price}</p>
                    <Link
                      to={`/products/${product.id}`}
                      className="inline-flex items-center gap-2 bg-[#4b2e2e] text-white px-4 py-2 rounded-full hover:bg-[#2f1e1e] transition-colors"
                    >
                      <ShoppingBag size={18} /> View Product
                    </Link>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
