import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import "../styles/BlogCards.css";

function GetAllBlogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/blogs/all",
          { withCredentials: true }
        );

        // Sort blogs by timestamp descending (newest first)
        const sortedBlogs = response.data.sort(
          (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        );

        setBlogs(sortedBlogs);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        alert("Failed to fetch blogs");
      }
    };

    fetchBlogs();
  }, []);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()} ${String(
      date.getHours()
    ).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <h2>All Blog Posts</h2>
        <div className="blogs-container">
          {blogs.length > 0 ? (
            blogs.map((blog) => (
              <div key={blog.id} className="blog-card">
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
                  <span className="blog-author">By {blog.authorName}</span>
                  <span className="blog-timestamp">
                    {formatDate(blog.timestamp)}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="blog-card text-center">
              <p>No blogs found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GetAllBlogs;
