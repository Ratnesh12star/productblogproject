import React, { useState } from "react";
import axios from "axios";
import { FaBlog } from "react-icons/fa";

const AddBlog = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    author: "",
    status: "Draft",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/blogs",
        formData
      );

      alert(
        res.data?.message ||
          "Blog Added Successfully ✅"
      );

      setFormData({
        title: "",
        description: "",
        image: "",
        author: "",
        status: "Draft",
      });

    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message ||
          "Failed to add blog ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden flex items-center justify-center p-6">

      {/* Blur Effects */}
      <div className="absolute top-20 left-20 h-72 w-72 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 right-20 h-72 w-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="w-full max-w-4xl relative z-10">

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8 md:p-12">

          {/* Header */}
          <div className="text-center mb-10">

            <div className="h-20 w-20 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center mb-5">
              <FaBlog className="text-white text-4xl" />
            </div>

            <h1 className="text-4xl font-bold text-white">
              Add New Blog
            </h1>

            <p className="text-gray-400 mt-3">
              Create and publish your blog
            </p>

          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Blog Title"
              required
              className="w-full p-4 rounded-2xl bg-white/10 text-white placeholder-gray-400 border border-white/10 outline-none focus:border-blue-500"
            />

            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Author Name"
              required
              className="w-full p-4 rounded-2xl bg-white/10 text-white placeholder-gray-400 border border-white/10 outline-none focus:border-blue-500"
            />

            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Image URL"
              required
              className="w-full p-4 rounded-2xl bg-white/10 text-white placeholder-gray-400 border border-white/10 outline-none focus:border-blue-500"
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full p-4 rounded-2xl bg-slate-900 text-white border border-white/10 outline-none focus:border-blue-500"
            >
              <option value="Draft">
                Draft
              </option>

              <option value="Published">
                Published
              </option>
            </select>

            <textarea
              rows="6"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Blog Description"
              required
              className="w-full p-4 rounded-2xl bg-white/10 text-white placeholder-gray-400 border border-white/10 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {loading
                ? "Publishing..."
                : "Publish Blog 🚀"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default AddBlog;