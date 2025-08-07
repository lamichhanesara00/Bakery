import React from "react";
import {
  Facebook,
  Instagram,
  Youtube,
  X,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#009e91] text-white pt-20 pb-12 px-6 md:px-16 overflow-hidden">
      {/* Top Curved Wave */}
      <div className="absolute top-0 left-0 w-full">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-32 md:h-40"
          preserveAspectRatio="none"
        >
          <path
            fill="#f6f0ef"
            d="M0,64L60,80C120,96,240,128,360,138.7C480,149,600,139,720,122.7C840,107,960,85,1080,101.3C1200,117,1320,171,1380,197.3L1440,224L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About */}
        <div>
          <h2 className="text-3xl font-[Pacifico] mb-4">BakeHouse</h2>
          <p className="text-sm text-white/90 leading-relaxed">
            We started our journey in 1995 with one mission – to serve freshly baked happiness.
            Every pastry, loaf, and cookie is handmade with love, tradition, and a sprinkle of joy.
          </p>
        </div>

        {/* Discover */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Discover</h3>
          <ul className="space-y-2 text-sm text-white/90">
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Recipes</a></li>
            <li><a href="#" className="hover:underline">Shop</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Follow Me */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <ul className="space-y-3 text-sm text-white/90">
            <li className="flex items-center gap-2">
              <Instagram size={18} /> <a href="#" className="hover:underline">Instagram</a>
            </li>
            <li className="flex items-center gap-2">
              <Youtube size={18} /> <a href="#" className="hover:underline">YouTube</a>
            </li>
            <li className="flex items-center gap-2">
              <X size={18} /> <a href="#" className="hover:underline">Twitter / X</a>
            </li>
            <li className="flex items-center gap-2">
              <Facebook size={18} /> <a href="#" className="hover:underline">Facebook</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="relative z-10 mt-12 text-center text-sm text-white/70">
        © {new Date().getFullYear()} BakeHouse. All rights reserved.
      </div>
    </footer>
  );
}
