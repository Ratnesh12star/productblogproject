import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaTrash, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(items);
  }, []);

  const removeItem = (id) => {
    const updatedWishlist = wishlist.filter(
      (item) => item._id !== id
    );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-950 via-red-950 to-slate-900 relative overflow-hidden">

        <div className="absolute top-10 left-10 h-72 w-72 bg-red-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 h-72 w-72 bg-pink-500/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white mb-6">
            <FaHeart className="text-red-400" />
            My Wishlist
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Favorite Products
          </h1>

          <p className="text-gray-300 text-lg">
            All your saved products in one beautiful place.
          </p>

        </div>

      </section>

      {/* Wishlist Products */}
      <section className="bg-slate-950 py-20">

        <div className="max-w-7xl mx-auto px-6">

          {wishlist.length === 0 ? (

            <div className="text-center py-20">

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 max-w-xl mx-auto">

                <FaHeart className="text-6xl text-red-500 mx-auto mb-6" />

                <h2 className="text-4xl font-bold text-white mb-4">
                  Wishlist Empty
                </h2>

                <p className="text-gray-400 mb-8">
                  Start adding your favourite products.
                </p>

                <Link
                  to="/products"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition"
                >
                  Explore Products
                </Link>

              </div>

            </div>

          ) : (

            <>
              <div className="flex justify-between items-center mb-10">

                <h2 className="text-3xl font-bold text-white">
                  Saved Products
                </h2>

                <span className="text-gray-400">
                  {wishlist.length} Items
                </span>

              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                {wishlist.map((item) => (

                  <div
                    key={item._id}
                    className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300"
                  >

                    <div className="overflow-hidden">

                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                      />

                    </div>

                    <div className="p-6">

                      <h2 className="text-xl font-bold text-white mb-3 line-clamp-1">
                        {item.title}
                      </h2>

                      <p className="text-3xl font-bold text-blue-400 mb-6">
                        ₹{item.price}
                      </p>

                      <button
                        onClick={() =>
                          removeItem(item._id)
                        }
                        className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-3 transition"
                      >
                        <FaTrash />
                        Remove
                      </button>

                    </div>

                  </div>

                ))}

              </div>
            </>
          )}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Wishlist;