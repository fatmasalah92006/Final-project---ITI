import { createContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // user of cartify
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("cartify_user");
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      console.error("Error parsing user from localStorage:", err);
      return null;
    }
  });
  // login 
  const login = (userData) => {
    setUser(userData);
    try {
      localStorage.setItem("cartify_user", JSON.stringify(userData));
      if (userData.token) localStorage.setItem("cartify_token", userData.token);
    } catch (err) {
      console.error("Error saving user to localStorage:", err);
    }
  };
  //logot
  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("cartify_user");
      localStorage.removeItem("cartify_token");
    } catch (err) {
      console.error("Error clearing localStorage:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;