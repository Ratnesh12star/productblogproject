import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

import {
  FaRocket,
  FaShieldAlt,
  FaBolt,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaRocket className="text-5xl text-cyan-400 mx-auto mb-5" />,
      title: "Fast Performance",
      desc: "Lightning fast experience powered by modern technologies.",
    },
    {
      icon: <FaShieldAlt className="text-5xl text-green-400 mx-auto mb-5" />,
      title: "Secure Platform",
      desc: "Your data remains protected with secure architecture.",
    },
    {
      icon: <FaBolt className="text-5xl text-yellow-400 mx-auto mb-5" />,
      title: "Easy Access",
      desc: "Simple and clean user experience across all devices.",
    },
    {
      icon: <FaUsers className="text-5xl text-purple-400 mx-auto mb-5" />,
      title: "Community",
      desc: "Thousands of users trust our platform every day.",
    },
  ];

  return (
    <>
      <Navbar />
      <Hero />

      {/* STATS SECTION */}

      <section className="bg-black py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-4 gap-8">

            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold text-blue-400">
                10K+
              </h2>
              <p className="text-gray-400 mt-3">
                Active Users
              </p>
            </div>

            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold text-green-400">
                5K+
              </h2>
              <p className="text-gray-400 mt-3">
                Products
              </p>
            </div>

            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold text-purple-400">
                2K+
              </h2>
              <p className="text-gray-400 mt-3">
                Blogs
              </p>
            </div>

            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold text-yellow-400">
                99%
              </h2>
              <p className="text-gray-400 mt-3">
                Satisfaction
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="relative py-28 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 overflow-hidden">

        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          <div className="text-center mb-20">

            <span className="px-5 py-2 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/20">
              Why Choose Us
            </span>

            <h2 className="text-5xl md:text-6xl font-bold text-white mt-6 mb-5">
              Premium Experience
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Everything you need to discover products,
              explore blogs and enjoy a modern digital experience.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {features.map((item, index) => (
              <div
                key={index}
                className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 text-center hover:-translate-y-3 hover:border-blue-500/50 transition-all duration-500"
              >
                {item.icon}

                <h3 className="text-white text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-300">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* TRUST SECTION */}

      <section className="bg-black py-20 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-white text-4xl font-bold mb-10">
            Trusted By Thousands
          </h2>

          <div className="flex flex-wrap justify-center gap-10 text-gray-500 text-2xl font-bold">

            <span>Google</span>
            <span>Microsoft</span>
            <span>Amazon</span>
            <span>Meta</span>
            <span>Netflix</span>

          </div>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="bg-black py-28 px-6">

        <div className="max-w-5xl mx-auto">

          <div className="backdrop-blur-2xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 rounded-[40px] p-12 md:p-16 text-center">

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Ready To Explore?
            </h2>

            <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
              Browse premium products, read amazing blogs
              and experience a beautifully crafted platform.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="inline-flex items-center gap-3 px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-lg font-semibold transition"
            >
              Explore Products
              <FaArrowRight />
            </button>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Home;