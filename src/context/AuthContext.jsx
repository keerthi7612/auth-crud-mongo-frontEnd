import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedInUser");
    if (loggedIn) {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const foundUser = users.find((u) => u.email === loggedIn);
      if (foundUser) {
        setUser(foundUser);
      }
    }
  }, []);

  const login = (email) => {
    localStorage.setItem("loggedInUser", email);
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find((u) => u.email === email);
    setUser(foundUser);
  };

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
