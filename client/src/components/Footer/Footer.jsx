// Footer.jsx
import React from "react";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">H2A Cosmetics</h2>
          <p className="text-gray-400">
            Luxury cosmetics & perfumes curated for beauty enthusiasts. Quality
            products that inspire confidence and elegance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="/shop/home"
                className="hover:text-white transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/shop/listing"
                className="hover:text-white transition-colors"
              >
                Shop
              </a>
            </li>
            <li>
              <a
                href="/shop/account"
                className="hover:text-white transition-colors"
              >
                Account
              </a>
            </li>
            <li>
              <a
                href="/shop/checkout"
                className="hover:text-white transition-colors"
              >
                Checkout
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Email: support@h2acosmetics.com</li>
            <li>Phone: +92 300 1234567</li>
            <li>Address: 123 Beauty St, Lahore, Pakistan</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://www.instagram.com/h2acosmeticsandperfumegallery/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a
              href="https://youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <FaYoutube className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} H2A Cosmetics & Perfume Gallery. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
