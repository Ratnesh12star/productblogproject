import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaThLarge,
  FaPlusCircle,
  FaBoxOpen,
  FaBlog,
} from "react-icons/fa";

const AdminSidebar = () => {
  const { pathname } = useLocation();

  const menus = [
    {
      name: "Dashboard",
      icon: <FaThLarge />,
      path: "/admin",
    },
    {
      name: "Add Product",
      icon: <FaPlusCircle />,
      path: "/admin/add-product",
    },
    {
      name: "All Products",
      icon: <FaBoxOpen />,
      path: "/admin/all-products",
    },
    {
      name: "Add Blog",
      icon: <FaPlusCircle />,
      path: "/admin/add-blog",
    },
    {
      name: "All Blogs",
      icon: <FaBlog />,
      path: "/admin/all-blogs",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-slate-950 border-r border-white/10 p-6">

      <h1 className="text-3xl font-bold text-white mb-10">
        Admin Panel
      </h1>

      <div className="space-y-3">

        {menus.map((menu) => (
          <Link
            key={menu.path}
            to={menu.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              pathname === menu.path
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-white/10"
            }`}
          >
            {menu.icon}
            {menu.name}
          </Link>
        ))}

      </div>

    </aside>
  );
};

export default AdminSidebar;