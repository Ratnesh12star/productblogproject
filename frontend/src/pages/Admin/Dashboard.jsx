import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBoxOpen,
  FaBlog,
  FaChartLine,
} from "react-icons/fa";

import AdminSidebar from "../../components/AdminSidebar";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productRes, blogRes] = await Promise.all([
        axios.get("http://localhost:5000/products"),
        axios.get("http://localhost:5000/blogs"),
      ]);

      setProducts(productRes.data?.data || []);
      setBlogs(blogRes.data?.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Total Products",
      count: products.length,
      icon: <FaBoxOpen />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Total Blogs",
      count: blogs.length,
      icon: <FaBlog />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Growth",
      count: "100%",
      icon: <FaChartLine />,
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="flex bg-slate-950 min-h-screen">

      <AdminSidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold text-white mb-10">
          Dashboard Overview
        </h1>

        {loading ? (
          <div className="text-center text-white py-20">
            Loading...
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-8">

              {cards.map((card, index) => (
                <div
                  key={index}
                  className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${card.color} flex items-center justify-center text-white text-2xl mb-5`}
                  >
                    {card.icon}
                  </div>

                  <h3 className="text-gray-300 text-lg">
                    {card.title}
                  </h3>

                  <h2 className="text-5xl font-bold text-white mt-3">
                    {card.count}
                  </h2>
                </div>
              ))}

            </div>

            <div className="mt-10 backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-white mb-6">
                Platform Summary
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-white/5 rounded-2xl p-6">
                  <h3 className="text-gray-400">
                    Products Available
                  </h3>

                  <p className="text-4xl font-bold text-blue-400 mt-2">
                    {products.length}
                  </p>
                </div>

                <div className="bg-white/5 rounded-2xl p-6">
                  <h3 className="text-gray-400">
                    Blogs Published
                  </h3>

                  <p className="text-4xl font-bold text-purple-400 mt-2">
                    {blogs.length}
                  </p>
                </div>

              </div>

            </div>
          </>
        )}

      </div>

    </div>
  );
};

export default Dashboard;