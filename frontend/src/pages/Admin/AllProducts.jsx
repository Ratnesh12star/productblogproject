import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/products"
      );

      setProducts(data?.data || data || []);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/products/${id}`
      );

      setProducts((prev) =>
        prev.filter(
          (product) => product._id !== id
        )
      );

      alert("Product Deleted Successfully ✅");

    } catch (error) {
      console.log(error);
      alert("Failed To Delete Product ❌");
    }
  };

  return (
    <div className="p-6 md:p-8">

      <div className="flex items-center justify-between mb-8">

        <h1 className="text-3xl font-bold">
          All Products
        </h1>

        <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-medium">
          Total Products : {products.length}
        </span>

      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-10"
                  >
                    Loading Products...
                  </td>
                </tr>
              ) : products.length > 0 ? (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    </td>

                    <td className="p-4 font-semibold">
                      {product.title}
                    </td>

                    <td className="p-4 font-bold text-blue-600">
                      ₹{product.price}
                    </td>

                    <td className="p-4">
                      {product.createdAt
                        ? new Date(
                            product.createdAt
                          ).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() =>
                            navigate(
                              `/update-product/${product._id}`
                            )
                          }
                          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg"
                        >
                          <FaEdit />
                        </button>

                        <button
                          onClick={() =>
                            deleteProduct(product._id)
                          }
                          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
                        >
                          <FaTrash />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-10 text-gray-500"
                  >
                    No Products Found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AllProducts;