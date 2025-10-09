import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null); // null = loading, true/false = auth state

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Call backend endpoint to check session
        await axios.get("http://localhost:8080/api/auth/check", {
          withCredentials: true,
        });
        setIsAuth(true); // logged in
      } catch (err) {
        setIsAuth(false); // not logged in
      }
    };

    checkAuth();
  }, []);

  if (isAuth === null) return <div>Loading...</div>; // optional: loading state
  return isAuth ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
