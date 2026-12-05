import { createContext, useContext, useState } from "react";
import { apiRequest } from "../utils/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("communityhub_user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(false);

  async function register(userData) {
    setLoading(true);

    try {
      return await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
      });
    } finally {
      setLoading(false);
    }
  }

  async function login(credentials) {
    setLoading(true);

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });

      localStorage.setItem("communityhub_token", data.token);
      localStorage.setItem("communityhub_user", JSON.stringify(data.user));

      setUser(data.user);

      return data;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("communityhub_token");
    localStorage.removeItem("communityhub_user");

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
  user,
  loading,
  isAuthenticated: Boolean(user),
  register,
  login,
  logout,
}}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}