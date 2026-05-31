import React, { useState } from "react";
import {
  FaHeart,
  FaRegHeart,
  FaUser,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const [liked, setLiked] = useState(false);

  const formattedDate = blog?.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  return (
    <div className="group relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/80 border border-white/30 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">

      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={
            blog?.image ||
            "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200"
          }
          alt={blog?.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

        {/* Wishlist */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/90 backdrop-blur-lg flex items-center justify-center shadow-lg"
        >
          {liked ? (
            <FaHeart className="text-red-500 text-lg" />
          ) : (
            <FaRegHeart className="text-slate-700 text-lg" />
          )}
        </button>

        {/* Status */}
        {blog?.status && (
          <div className="absolute bottom-4 left-4">

            <span
              className={`px-4 py-1 rounded-full text-xs font-semibold ${
                blog.status === "Published"
                  ? "bg-green-500 text-white"
                  : "bg-yellow-500 text-white"
              }`}
            >
              {blog.status}
            </span>

          </div>
        )}

      </div>

      {/* Content */}
      <div className="p-6">

        {/* Author & Date */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">

          <div className="flex items-center gap-2">
            <FaUser className="text-blue-500" />
            <span>{blog?.author || "Unknown"}</span>
          </div>

          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-blue-500" />
            <span>{formattedDate}</span>
          </div>

        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-slate-800 mb-3 line-clamp-2">
          {blog?.title}
        </h2>

        {/* Description */}
        <p className="text-gray-600 line-clamp-3 leading-7 mb-6">
          {blog?.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-3">

          <Link
            to={`/blog/${blog?._id}`}
            className="flex-1 text-center py-3 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition"
          >
            View
          </Link>

          <Link
            to={`/blog/${blog?._id}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:scale-105 transition"
          >
            Read More
            <FaArrowRight />
          </Link>

        </div>

      </div>

    </div>
  );
};

export default BlogCard;