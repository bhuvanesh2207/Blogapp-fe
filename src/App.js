import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import './styles/Global.css';

import Login from "./components/Login";
import Signup from "./components/SignUp";
import GetAllBlogs from "./components/GetAllBlogs";
import CreateBlog from "./components/CreateBlog";
import UpdateBlog from "./components/UpdateBlog";
import DeleteBlog from "./components/DeleteBlog";
import GetBlogById from "./components/GetBlogById";
import MyBlogs from "./components/MyBlogs";
import ProtectedRoute from "./components/ProtectedRoute";
import ChatWidget from "./components/ChatWidget";

function App() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<ProtectedRoute><GetAllBlogs /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/blogs" element={<ProtectedRoute><GetAllBlogs /></ProtectedRoute>} />
        <Route path="/blogs/create" element={<ProtectedRoute><CreateBlog /></ProtectedRoute>} />
        <Route path="/blogs/update" element={<ProtectedRoute><UpdateBlog /></ProtectedRoute>} />
        <Route path="/blogs/delete" element={<ProtectedRoute><DeleteBlog /></ProtectedRoute>} />
        <Route path="/blogs/:id" element={<ProtectedRoute><GetBlogById /></ProtectedRoute>} />
        <Route path="/myblogs" element={<ProtectedRoute><MyBlogs /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* ChatWidget renders always, internally hides on login/signup */}
      <ChatWidget hideOnRoutes={["/login", "/signup"]} currentRoute={location.pathname} />
    </>
  );
}

export default App;
