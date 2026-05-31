import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AllBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/blogs"
      );

      setBlogs(data?.data || data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/blogs/${id}`
      );

      setBlogs((prev) =>
        prev.filter((blog) => blog._id !== id)
      );

      alert("Blog Deleted Successfully ✅");

    } catch (error) {
      console.log(error);
      alert("Failed To Delete Blog ❌");
    }
  };

  return (
    <div className="p-6 md:p-8">

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">
          All Blogs
        </h1>

        <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-medium">
          Total Blogs : {blogs.length}
        </span>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Author</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-10"
                  >
                    Loading Blogs...
                  </td>
                </tr>
              ) : blogs.length > 0 ? (
                blogs.map((blog) => (
                  <tr
                    key={blog._id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    </td>

                    <td className="p-4 font-semibold">
                      {blog.title}
                    </td>

                    <td className="p-4">
                      {blog.author}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${blog.status === "Published"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                          }`}
                      >
                        {blog.status || "Draft"}
                      </span>
                    </td>

                    <td className="p-4">
                      {blog.createdAt
                        ? new Date(
                          blog.createdAt
                        ).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() =>
                            navigate(`/admin/update-blog/${blog._id}`)
                          }
                          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg"
                        >
                          <FaEdit />
                        </button>

                        <button
                          onClick={() =>
                            deleteBlog(blog._id)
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
                    colSpan="6"
                    className="text-center py-10 text-gray-500"
                  >
                    No Blogs Found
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

export default AllBlogs;