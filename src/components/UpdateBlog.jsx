import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import "../styles/CreateBlog.css";

function UpdateBlog() {
  const location = useLocation();
  const navigate = useNavigate();
  const blogData = location.state?.blog;
  const [blog, setBlog] = useState({
    title: "",
    subtitle: "",
    content: "",
    image: "",
    id: null,
    authorName: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!blogData) {
      alert("No blog selected for update");
      navigate("/myblogs");
    } else {
      setBlog(blogData);
    }
  }, [blogData, navigate]);

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await axios.put(
        `http://localhost:8080/api/blogs/update/${blog.id}`,
        blog,
        { withCredentials: true }
      );
      alert("Blog updated successfully");
      navigate("/myblogs");
    } catch (error) {
      console.error("Error updating blog:", error);
      alert("Failed to update blog");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <div className="create-blog-container">
          <h2>Update Blog Post</h2>
          <form onSubmit={handleUpdate} className="blog-form">
            <div className="form-group">
              <label htmlFor="title">Blog Title</label>
              <input
                id="title"
                name="title"
                placeholder="Enter blog title"
                value={blog.title}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subtitle">Subtitle</label>
              <input
                id="subtitle"
                name="subtitle"
                placeholder="Enter subtitle (optional)"
                value={blog.subtitle}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="content">Content</label>
              <textarea
                id="content"
                name="content"
                placeholder="Write your blog content here..."
                value={blog.content}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="image">Image URL</label>
              <input
                id="image"
                name="image"
                placeholder="Enter image URL (optional)"
                value={blog.image}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="authorName">Author Name</label>
              <input
                id="authorName"
                name="authorName"
                placeholder="Enter author name"
                value={blog.authorName}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              className={`submit-btn ${isLoading ? "loading" : ""}`}
              disabled={isLoading}
            >
              {isLoading ? "Updating Blog..." : "Update Blog Post"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UpdateBlog;
