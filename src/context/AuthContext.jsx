import { createContext } from "react";
import { useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const userData = {
      id: Date.now(),
      email,
      name: email.split("@")[0],
      avatar: `https://i.pravatar.cc/150?u=${email}`,
    };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));

    return Promise.resolve(userData);
  };

  const register = (email, password, name) => {
    const userData = {
      id: Date.now(),
      email,
      name: name || email.split("@")[0],
      avatar: `https://i.pravatar.cc/150?u=${email}`,
    };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    return Promise.resolve(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
