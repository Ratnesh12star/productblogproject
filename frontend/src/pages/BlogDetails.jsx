import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import {
  FaCalendarAlt,
  FaUser,
  FaHeart,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const BlogDetails = () => {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getSingleBlog = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://localhost:5000/blogs/${id}`
      );

      setBlog(res.data?.data || null);

    } catch (error) {
      console.log(error);
      setError("Blog Not Found ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSingleBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="h-16 w-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-500 text-2xl">
        {error}
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-500 text-2xl">
        No Blog Found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      {/* Banner */}
      <div className="relative w-full h-[500px] overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute bottom-10 left-10 text-white">
          <h1 className="text-4xl md:text-6xl font-bold">
            {blog.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-6 py-16">

        <div className="flex flex-wrap gap-6 text-gray-500 mb-8">

          <div className="flex items-center gap-2">
            <FaUser />
            <span>{blog.author}</span>
          </div>

          <div className="flex items-center gap-2">
            <FaCalendarAlt />
            <span>
              {blog.createdAt
                ? new Date(blog.createdAt).toLocaleDateString()
                : "-"}
            </span>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-sm ${
              blog.status === "Published"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {blog.status || "Draft"}
          </span>

        </div>

        <p className="text-lg text-gray-700 leading-9">
          {blog.description}
        </p>

        <button className="mt-10 flex items-center gap-3 bg-red-500 text-white px-8 py-4 rounded-xl hover:bg-red-600">
          <FaHeart />
          Save Blog
        </button>

      </section>

      <Footer />
    </>
  );
};

export default BlogDetails;