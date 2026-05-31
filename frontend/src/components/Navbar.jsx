import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [wishlistCount, setWishlistCount] =
    useState(0);

  useEffect(() => {
    const wishlist =
      JSON.parse(
        localStorage.getItem("wishlist")
      ) || [];

    setWishlistCount(wishlist.length);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      <nav className="backdrop-blur-xl bg-white/80 border-b border-gray-200 shadow-sm">

        <div className="max-w-7xl mx-auto px-6">

          <div className="h-20 flex justify-between items-center">

            {/* Logo */}

            <Link
              to="/"
              className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
            >
              ProductBlog
            </Link>

            {/* Desktop Menu */}

            <div className="hidden md:flex items-center gap-8 font-medium">

              <Link
                to="/"
                className="hover:text-blue-600 transition"
              >
                Home
              </Link>

              <Link
                to="/products"
                className="hover:text-blue-600 transition"
              >
                Products
              </Link>

              <Link
                to="/blogs"
                className="hover:text-blue-600 transition"
              >
                Blogs
              </Link>

              <Link
                to="/wishlist"
                className="relative"
              >
                <FaHeart
                  size={22}
                  className="text-red-500"
                />

                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>

            </div>

            {/* Mobile Button */}

            <button
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              className="md:hidden text-2xl"
            >
              {menuOpen ? (
                <FaTimes />
              ) : (
                <FaBars />
              )}
            </button>

          </div>

        </div>

      </nav>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="md:hidden mx-4 mt-2 backdrop-blur-xl bg-white/90 rounded-2xl shadow-xl border border-gray-200">

          <div className="flex flex-col p-5 gap-5 font-medium">

            <Link
              to="/"
              onClick={() =>
                setMenuOpen(false)
              }
              className="hover:text-blue-600"
            >
              Home
            </Link>

            <Link
              to="/products"
              onClick={() =>
                setMenuOpen(false)
              }
              className="hover:text-blue-600"
            >
              Products
            </Link>

            <Link
              to="/blogs"
              onClick={() =>
                setMenuOpen(false)
              }
              className="hover:text-blue-600"
            >
              Blogs
            </Link>

            <Link
              to="/wishlist"
              onClick={() =>
                setMenuOpen(false)
              }
              className="flex items-center gap-2 text-red-500"
            >
              <FaHeart />
              Wishlist
            </Link>

          </div>

        </div>

      )}

    </header>
  );
};

export default Navbar;