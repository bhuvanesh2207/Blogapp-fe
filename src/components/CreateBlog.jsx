import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import "../styles/CreateBlog.css";

function CreateBlog() {
  const [blog, setBlog] = useState({
    title: "",
    subtitle: "",
    content: "",
    image: "",
    authorName: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/blogs/create",
        blog,
        { withCredentials: true }
      );
      alert(response.data);
      setBlog({
        title: "",
        subtitle: "",
        content: "",
        image: "",
        authorName: "",
      });
    } catch (error) {
      console.error("Error creating blog:", error);
      alert("Failed to create blog");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <div className="create-blog-container">
          <h2>Create New Blog Post</h2>
          <form onSubmit={handleSubmit} className="blog-form">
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
              {isLoading ? "Creating Blog..." : "Create Blog Post"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateBlog;
