import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaShoppingBag,
  FaBlog,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">

      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div>

            <span className="inline-block px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/20 text-blue-300 text-sm font-medium mb-6">
              🚀 Product & Blog Platform
            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">

              Explore
              <span className="text-blue-400">
                {" "}Premium Products
              </span>

              <br />

              Read Amazing Blogs

            </h1>

            <p className="text-gray-300 text-lg leading-8 mb-10 max-w-xl">

              Discover trending products, latest technology,
              useful blogs and save your favorite items with a
              beautiful user experience.

            </p>

            <div className="flex flex-wrap gap-4">

              <Link
                to="/products"
                className="flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold transition-all duration-300"
              >
                <FaShoppingBag />
                Explore Products
              </Link>

              <Link
                to="/blogs"
                className="flex items-center gap-3 px-8 py-4 bg-white/10 border border-white/20 backdrop-blur-xl rounded-xl text-white hover:bg-white/20 transition-all duration-300"
              >
                <FaBlog />
                Read Blogs
                <FaArrowRight />
              </Link>

            </div>

          </div>

          {/* Right Side */}

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
              alt="Hero"
              className="w-full h-[550px] object-cover rounded-[30px] shadow-2xl hover:scale-105 duration-500"
            />

            {/* Floating Card */}

            <div className="absolute -top-5 -left-5 backdrop-blur-xl bg-white/10 border border-white/20 p-5 rounded-2xl shadow-xl">

              <h3 className="text-3xl font-bold text-white">
                1000+
              </h3>

              <p className="text-gray-300">
                Products
              </p>

            </div>

            <div className="absolute -bottom-5 -right-5 backdrop-blur-xl bg-white/10 border border-white/20 p-5 rounded-2xl shadow-xl">

              <h3 className="text-3xl font-bold text-white">
                500+
              </h3>

              <p className="text-gray-300">
                Blogs
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;