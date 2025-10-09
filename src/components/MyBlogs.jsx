import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/BlogCards.css";

function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/blogs/myblogs",
        { withCredentials: true }
      );

      const sortedBlogs = response.data.sort(
        (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
      );
      setBlogs(sortedBlogs);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await axios.delete(`http://localhost:8080/api/blogs/delete/${id}`, {
          withCredentials: true,
        });
        alert("Blog deleted successfully");

        // Remove deleted blog from state
        setBlogs(blogs.filter((blog) => blog.id !== id));
      } catch (error) {
        console.error("Error deleting blog:", error);
        alert("Failed to delete blog");
      }
    }
  };

  const handleUpdate = (blog) => {
    navigate("/blogs/update", { state: { blog } });
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <h2>My Blogs</h2>
        <div className="blogs-container">
          {blogs.length === 0 ? (
            <div className="blog-card text-center">
              <p>No blogs found. Create your first blog post!</p>
            </div>
          ) : (
            blogs.map((blog) => (
              <div key={blog.id} className="blog-card">
                <h3>ID: {blog.id}</h3>
                <div className="blog-header">
                  <h3 className="blog-title">{blog.title}</h3>
                  {blog.subtitle && (
                    <p className="blog-subtitle">{blog.subtitle}</p>
                  )}
                </div>
                <div className="blog-content">
                  <p>{blog.content}</p>
                </div>
                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="blog-image"
                  />
                )}
                <div className="blog-meta">
                  <span className="blog-timestamp">
                    Created: {new Date(blog.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <div className="blog-actions">
                  <button
                    onClick={() => handleUpdate(blog)}
                    className="action-btn secondary"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog.id)}
                    className="action-btn danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default MyBlogs;
