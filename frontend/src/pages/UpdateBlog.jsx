import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { FaBlog } from "react-icons/fa";

const UpdateBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [blog, setBlog] = useState({
    title: "",
    description: "",
    author: "",
    image: "",
  });

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/blogs/${id}`
      );

      const data = res.data?.data || res.data;

      setBlog({
        title: data.title || "",
        description: data.description || "",
        author: data.author || "",
        image: data.image || "",
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setBlog({
      ...blog,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      await axios.put(
        `http://localhost:5000/blogs/${id}`,
        blog
      );

      alert("Blog Updated Successfully ✅");

      navigate("/admin/all-blogs");
    } catch (error) {
      console.log(error);
      alert("Update Failed ❌");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-950">
        <div className="h-16 w-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-4xl">

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12">

          <div className="text-center mb-8">

            <FaBlog className="text-5xl text-white mx-auto mb-4" />

            <h1 className="text-4xl font-bold text-white">
              Update Blog
            </h1>

            <p className="text-gray-300 mt-2">
              Edit your blog information
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <input
              type="text"
              name="title"
              value={blog.title}
              onChange={handleChange}
              placeholder="Blog Title"
              className="w-full p-4 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none"
              required
            />

            <input
              type="text"
              name="author"
              value={blog.author}
              onChange={handleChange}
              placeholder="Author Name"
              className="w-full p-4 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none"
              required
            />

            <input
              type="text"
              name="image"
              value={blog.image}
              onChange={handleChange}
              placeholder="Image URL"
              className="w-full p-4 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none"
            />

            <textarea
              rows="6"
              name="description"
              value={blog.description}
              onChange={handleChange}
              placeholder="Blog Description"
              className="w-full p-4 rounded-xl bg-white/20 text-white border border-white/20 placeholder-gray-300 outline-none"
              required
            />

            <button
              type="submit"
              disabled={updating}
              className="w-full py-4 rounded-xl text-white font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 transition-all duration-300"
            >
              {updating
                ? "Updating..."
                : "Update Blog 🚀"}
            </button>

          </form>

        </div>

      </div>
    </div>
  );
};

export default UpdateBlog;