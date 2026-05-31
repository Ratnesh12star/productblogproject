import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBlogs = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/blogs"
      );

      setBlogs(
        Array.isArray(res.data?.data)
          ? res.data.data
          : []
      );

    } catch (error) {
      console.log("Blog Fetch Error:", error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="px-5 py-2 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/20">
            Latest Articles
          </span>

          <h1 className="text-5xl md:text-7xl font-bold text-white mt-6 mb-6">
            Explore Our Blogs
          </h1>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Read trending articles, technology updates,
            coding tutorials and useful content.
          </p>

        </div>
      </section>

      {/* Blogs */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-16 w-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-gray-700 mb-3">
                No Blogs Found
              </h2>

              <p className="text-gray-500">
                Blogs will appear here after adding from admin panel.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {blogs.map((blog) => (
                <BlogCard
                  key={blog._id}
                  blog={blog}
                />
              ))}

            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Blogs;