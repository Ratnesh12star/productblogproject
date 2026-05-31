import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

import { FaSearch } from "react-icons/fa";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] =
    useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const getProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/products"
      );

      const data =
        res.data?.data || res.data || [];

      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      console.log(err);

      setError(
        "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  useEffect(() => {
    const result = products.filter(
      (item) =>
        item.title
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

    setFilteredProducts(result);
  }, [search, products]);

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-28">

        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Explore Products
          </h1>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Discover premium products
            with modern design and
            quality experience.
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto mt-10">

            <div className="flex items-center gap-3 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-5 py-4">

              <FaSearch className="text-white" />

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full bg-transparent outline-none text-white placeholder-gray-300"
              />

            </div>

          </div>

        </div>

      </section>

      {/* PRODUCTS */}
      <section className="bg-slate-50 py-20">

        <div className="max-w-7xl mx-auto px-6">

          {error && (
            <div className="text-center text-red-500 text-lg mb-10">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">

              <div className="h-16 w-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              <div className="flex justify-between items-center mb-10">

                <h2 className="text-3xl font-bold">
                  Products
                </h2>

                <span className="text-gray-500">
                  {filteredProducts.length} Products
                </span>

              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                {filteredProducts.map(
                  (product) => (
                    <ProductCard
                      key={
                        product._id
                      }
                      product={
                        product
                      }
                    />
                  )
                )}

              </div>
            </>
          ) : (
            <div className="text-center py-20">

              <h2 className="text-4xl font-bold text-gray-700 mb-3">
                No Products Found
              </h2>

              <p className="text-gray-500">
                Try searching with a
                different keyword.
              </p>

            </div>
          )}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Product;