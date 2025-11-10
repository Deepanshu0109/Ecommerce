// src/auth/AuthProvider.jsx
import React, { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // user object (id, email, role...)
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      // 🧠 Decode user ID and set basic user info
      try {
        const payload = JSON.parse(atob(savedToken.split(".")[1]));
        // payload.id matches what you signed in backend
        setUser({ _id: payload.id });
      } catch (err) {
        console.warn("Invalid token", err);
        localStorage.removeItem("token");
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/api/auth/login", { email, password });
    const { token, _id, name, email: userEmail } = res.data;

    // Create a proper user object manually since backend doesn’t send "user"
    const userObj = { _id, name, email: userEmail };

    localStorage.setItem("token", token);
    setToken(token);
    setUser(userObj);

    return res;
  };

  const register = async (payload) => {
    setLoading(true);
    const res = await api.post("/api/auth/register", payload);
    setLoading(false);
    return res;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
