import React, { useState } from "react";
import axios from "axios";
import { FaBoxOpen } from "react-icons/fa";

const AddProduct = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    image: "",
    price: "",
    description: "",
  });

  const handleChange = ({ target }) => {
    setFormData((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,
        price: Number(formData.price),
      };

      const { data } = await axios.post(
        "http://localhost:5000/products",
        payload
      );

      alert(
        data?.message || "Product Added Successfully ✅"
      );

      setFormData({
        title: "",
        image: "",
        price: "",
        description: "",
      });

    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message ||
        "Error Adding Product ❌"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-5 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 w-full max-w-4xl">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12">

          <div className="text-center mb-10">
            <FaBoxOpen className="text-5xl text-white mx-auto mb-4" />

            <h1 className="text-4xl font-bold text-white">
              Add New Product
            </h1>

            <p className="text-gray-200 mt-2">
              Create and manage products easily
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input
              type="text"
              name="title"
              placeholder="Product Name"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none"
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none"
            />

            <input
              type="number"
              name="price"
              placeholder="Product Price"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none"
            />

            <textarea
              rows="5"
              name="description"
              placeholder="Product Description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none resize-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold text-lg hover:scale-[1.02] transition disabled:opacity-50"
            >
              {loading
                ? "Adding Product..."
                : "Add Product 🚀"}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default AddProduct;