import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("user") || "null")
  );

  function register(name, email, password) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((u) => u.email === email)) {
      return false;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    return true;
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) return false;

    const loggedUser = {
      name: found.name,
      email: found.email
    };

    setUser(loggedUser);
    localStorage.setItem("user", JSON.stringify(loggedUser));

    return true;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
