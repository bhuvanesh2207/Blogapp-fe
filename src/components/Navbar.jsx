import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/auth/logout",
        {},
        {
          withCredentials: true,
        }
      );
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const isActiveLink = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-links">
          <Link to="/blogs" className={isActiveLink("/blogs")}>
            All Blogs
          </Link>
          <Link to="/blogs/create" className={isActiveLink("/blogs/create")}>
            Create Blog
          </Link>
          <Link to="/myblogs" className={isActiveLink("/myblogs")}>
            My Blogs
          </Link>
          <Link to="/blogs/search" className={isActiveLink("/blogs/search")}>
            Search Blogs
          </Link>
        </div>
        <div className="navbar-actions">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
