import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  const getProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/products/${id}`
      );

      setProduct(res.data?.data || res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = () => {
    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(
      (item) => item._id === product._id
    );

    if (exists) {
      wishlist = wishlist.filter(
        (item) => item._id !== product._id
      );

      setLiked(false);
    } else {
      wishlist.push(product);
      setLiked(true);
    }

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;

    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(
      (item) => item._id === product._id
    );

    setLiked(!!exists);
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-950">
        <div className="h-16 w-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-500 text-xl">
        Product Not Found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 min-h-screen py-32 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Product Image */}

            <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">

              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[550px] object-cover"
              />

            </div>

            {/* Product Info */}

            <div>

              <div className="flex items-center gap-1 text-yellow-400 mb-5">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

                <span className="text-gray-300 ml-2">
                  5.0 Rating
                </span>

              </div>

              <h1 className="text-5xl font-bold text-white mb-6">
                {product.title}
              </h1>

              <p className="text-gray-300 text-lg leading-8 mb-8">
                {product.description}
              </p>

              <h2 className="text-5xl font-bold text-blue-400 mb-10">
                ₹{product.price}
              </h2>

              <div className="flex flex-wrap gap-4">

                <button className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl transition">

                  <FaShoppingCart />
                  Buy Now

                </button>

                <button
                  onClick={toggleWishlist}
                  className={`flex items-center gap-3 px-8 py-4 rounded-xl text-white transition ${
                    liked
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-red-500 hover:bg-red-600"
                  }`}
                >
                  <FaHeart />
                  {liked
                    ? "Remove Wishlist"
                    : "Add Wishlist"}
                </button>

              </div>

              {/* Product Meta */}

              <div className="mt-10 backdrop-blur-xl bg-white/10 border border-white/10 rounded-2xl p-6 text-gray-300 space-y-3">

                <p>
                  <span className="font-semibold text-white">
                    Product ID:
                  </span>{" "}
                  {product._id}
                </p>

                <p>
                  <span className="font-semibold text-white">
                    Added On:
                  </span>{" "}
                  {product.createdAt
                    ? new Date(
                        product.createdAt
                      ).toLocaleDateString()
                    : "-"}
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default ProductDetails;