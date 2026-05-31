import React from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaArrowUp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

      {/* Blur Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        {/* Top Section */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

          {/* Logo */}
          <div>

            <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-4">
              ProductBlog
            </h2>

            <p className="text-gray-400 leading-7">
              Discover premium products, explore informative blogs,
              save your favourites and enjoy a modern digital experience.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="h-11 w-11 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-pink-600 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-blue-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-blue-700 transition"
              >
                <FaFacebook />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-bold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link
                  to="/"
                  className="hover:text-blue-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="hover:text-blue-400 transition"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/blogs"
                  className="hover:text-blue-400 transition"
                >
                  Blogs
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="hover:text-blue-400 transition"
                >
                  Wishlist
                </Link>
              </li>

            </ul>

          </div>

          {/* Categories */}
          <div>

            <h3 className="text-xl font-bold mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>Electronics</li>
              <li>Technology</li>
              <li>Programming</li>
              <li>AI & ML</li>
              <li>Web Development</li>
            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-bold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-400">

              <p>
                📧 support@productblog.com
              </p>

              <p>
                📞 +91 9876543210
              </p>

              <p>
                📍 Lucknow, Uttar Pradesh, India
              </p>

            </div>

            {/* Newsletter */}
            <div className="mt-6">

              <input
                type="email"
                placeholder="Enter Email"
                className="w-full p-3 rounded-xl bg-white/10 border border-white/20 outline-none"
              />

              <button className="mt-3 w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition">
                Subscribe
              </button>

            </div>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-center">
            © 2026 ProductBlog. All Rights Reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="h-12 w-12 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center shadow-lg"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;