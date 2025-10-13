import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const usernameRef = useRef(null); // <-- new ref

  useEffect(() => {
    usernameRef.current?.focus(); // Auto-focus on mount
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Signup failed");
      }

      const data = await response.json();
      setMessage(data.message || "Signup successful!");
      setFormData({ username: "", email: "", password: "" });

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return null;
    if (password.length < 6) return { text: "Weak", class: "strength-weak" };
    if (password.length < 8)
      return { text: "Medium", class: "strength-medium" };
    return { text: "Strong", class: "strength-strong" };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="auth-container">
      <div className="auth-form-container">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join our community and start writing</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <input
              ref={usernameRef} // <-- attach ref here
              type="text"
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
            {passwordStrength && (
              <div className={`password-strength ${passwordStrength.class}`}>
                Password Strength: {passwordStrength.text}
              </div>
            )}
          </div>

          <button
            type="submit"
            className={`auth-btn ${isLoading ? "loading" : ""}`}
            disabled={isLoading}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <p className="auth-text" style={{ marginTop: "1.5rem" }}>
          Already have an account?{" "}
          <span
            className="auth-link"
            onClick={() => !isLoading && navigate("/login")}
            style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
