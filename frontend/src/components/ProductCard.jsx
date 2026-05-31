import React, { useEffect, useState } from "react";
import {
  FaHeart,
  FaRegHeart,
  FaShoppingCart,
  FaEye,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(
      (item) => item._id === product._id
    );

    setLiked(!!exists);
  }, [product]);

  const handleWishlist = () => {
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

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">

      <div className="relative overflow-hidden">

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-cover hover:scale-105 transition duration-500"
        />

        <button
          onClick={handleWishlist}
          className="absolute top-4 right-4 bg-white p-3 rounded-full shadow"
        >
          {liked ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart />
          )}
        </button>

      </div>

      <div className="p-5">

        <h2 className="text-xl font-bold mb-2">
          {product.title}
        </h2>

        <p className="text-gray-500 line-clamp-2 mb-4">
          {product.description}
        </p>

        <h3 className="text-3xl font-bold text-blue-600 mb-5">
          ₹{product.price}
        </h3>

        <div className="flex gap-3">

          <Link
            to={`/product/${product._id}`}
            className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl"
          >
            <FaEye />
            View
          </Link>

          <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl">
            <FaShoppingCart />
            Buy Now
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;