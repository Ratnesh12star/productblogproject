import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
  });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://localhost:5000/products/${id}`
      );

      const data = res.data?.data || res.data;

      setProduct({
        title: data?.title || "",
        description: data?.description || "",
        price: data?.price || "",
        image: data?.image || "",
      });
    } catch (error) {
      console.log("Fetch Product Error:", error);
      alert("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      await axios.put(
        `http://localhost:5000/products/${id}`,
        {
          ...product,
          price: Number(product.price),
        }
      );

      alert("Product Updated Successfully ✅");

      navigate("/admin/all-products");
    } catch (error) {
      console.log("Update Product Error:", error);
      alert("Update Failed ❌");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="h-16 w-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1600')",
      }}
    >
      <div className="w-full max-w-3xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Update Product
        </h1>

        <form
          onSubmit={handleUpdate}
          className="space-y-5"
        >
          <input
            type="text"
            name="title"
            value={product.title}
            onChange={handleChange}
            placeholder="Product Title"
            className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none"
            required
          />

          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none"
            required
          />

          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Price"
            className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none"
            required
          />

          <textarea
            rows="5"
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-4 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none"
            required
          />

          <button
            type="submit"
            disabled={updating}
            className="w-full py-4 rounded-xl text-white font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-[1.02] transition"
          >
            {updating
              ? "Updating Product..."
              : "Update Product"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default UpdateProduct;