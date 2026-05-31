import { BrowserRouter, Routes, Route } from "react-router-dom";

// User Pages
import Home from "./pages/Home";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";
import Wishlist from "./pages/Wishlist";

// Admin Pages
import Dashboard from "./pages/Admin/Dashboard";
import AddProduct from "./pages/Admin/AddProduct";
import AllProducts from "./pages/Admin/AllProducts";
import AddBlog from "./pages/Admin/AddBlog";
import AllBlogs from "./pages/Admin/AllBlogs";
import UpdateProduct from "./pages/UpdateProduct";
import UpdateBlog from "./pages/UpdateBlog";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* USER ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/add-product" element={<AddProduct />} />
        <Route path="/admin/all-products" element={<AllProducts />} />
        <Route path="/admin/add-blog" element={<AddBlog />} />
        <Route path="/admin/all-blogs" element={<AllBlogs />} />

        {/* UPDATE ROUTES */}
        <Route
          path="/update-product/:id"
          element={<UpdateProduct />}
        />

        <Route
          path="/admin/update-blog/:id"
          element={<UpdateBlog />}
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
              <h1 className="text-8xl font-bold text-red-500">
                404
              </h1>

              <p className="text-gray-400 text-xl mt-4">
                Page Not Found
              </p>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;