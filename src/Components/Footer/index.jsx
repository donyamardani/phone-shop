import React from "react";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Brand / About */}
        <div>
          <h3 className="text-gray-900 text-xl font-bold mb-4">Mobile Store</h3>
          <p className="text-sm leading-7 text-gray-600">
            Your trusted destination for the latest smartphones, accessories, and
            unbeatable deals from top brands like Apple, Samsung, Xiaomi, and more.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/" className="hover:text-black transition">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-black transition">
                Products
              </a>
            </li>
            <li>
              <a href="/discounts" className="hover:text-black transition">
                Discounts
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-black transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-black transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Categories</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/category/apple" className="hover:text-black transition">
                Apple Phones
              </a>
            </li>
            <li>
              <a href="/category/samsung" className="hover:text-black transition">
                Samsung Phones
              </a>
            </li>
            <li>
              <a href="/category/xiaomi" className="hover:text-black transition">
                Xiaomi Phones
              </a>
            </li>
            <li>
              <a href="/category/accessories" className="hover:text-black transition">
                Accessories
              </a>
            </li>
            <li>
              <a href="/category/new-arrivals" className="hover:text-black transition">
                New Arrivals
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Contact Us</h3>

          <p className="text-sm text-gray-600 mb-2">Phone: +1 234 567 890</p>
          <p className="text-sm text-gray-600 mb-4">Email: support@mobilestore.com</p>
          <p className="text-sm text-gray-600 mb-6">
            Mon - Sat: 9:00 AM - 8:00 PM
          </p>

          <div className="flex items-center gap-4 text-xl">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-pink-500 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://telegram.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-500 transition"
            >
              <FaTelegramPlane />
            </a>

            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-500 transition"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        © 2026 Mobile Store. All rights reserved.
      </div>
    </footer>
  );
}
