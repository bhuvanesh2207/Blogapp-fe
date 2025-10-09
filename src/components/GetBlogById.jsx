import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import "../styles/CreateBlog.css";
import "../styles/BlogDisplay.css"; // New CSS file for blog display

function GetBlogById() {
  const [id, setId] = useState("");
  const [blog, setBlog] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFetch = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8080/api/blogs/${id}`,
        { withCredentials: true }
      );
      setBlog(response.data);
    } catch (error) {
      console.error("Error fetching blog:", error);
      alert("Failed to fetch blog");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <div className="create-blog-container">
          <h2>Get Blog By ID</h2>
          <form onSubmit={handleFetch} className="blog-form">
            <div className="form-group">
              <label htmlFor="blogId">Blog ID</label>
              <input
                id="blogId"
                placeholder="Enter Blog ID"
                value={id}
                onChange={(e) => setId(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              className={`submit-btn ${isLoading ? "loading" : ""}`}
              disabled={isLoading}
            >
              {isLoading ? "Fetching Blog..." : "Fetch Blog"}
            </button>
          </form>

          {blog && (
            <div className="blog-display-container">
              <div className="blog-display">
                <div className="blog-header">
                  <h3 className="blog-title">{blog.title}</h3>
                </div>

                {blog.subtitle && (
                  <div className="blog-subtitle-container">
                    <h4 className="blog-subtitle">{blog.subtitle}</h4>
                  </div>
                )}

                <div className="blog-content-container">
                  <p className="blog-content">{blog.content}</p>
                </div>

                {blog.image && (
                  <div className="blog-image-container">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="blog-image"
                    />
                  </div>
                )}

                <div className="blog-meta">
                  <span className="blog-author">Author: {blog.authorName}</span>

                  {blog.timestamp && (
                    <span className="blog-timestamp">
                      Posted:{" "}
                      {new Date(blog.timestamp).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GetBlogById;
