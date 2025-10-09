import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function DeleteBlog() {
  const [id, setId] = useState("");

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.delete(
        `http://localhost:8080/api/blogs/delete/${id}`,
        { withCredentials: true }
      );
      alert(response.data);
      setId("");
    } catch (error) {
      console.error("Error deleting blog:", error);
      alert("Failed to delete blog");
    }
  };

  return (
    <div>
      <Navbar />
      <h2>Delete Blog</h2>
      <form onSubmit={handleDelete}>
        <input
          placeholder="Blog ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />
        <button type="submit">Delete</button>
      </form>
    </div>
  );
}

export default DeleteBlog;
