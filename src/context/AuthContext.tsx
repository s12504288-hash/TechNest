import { createContext, useContext, useState } from "react";

type User = {
  name: string;
  email: string;
};

type AuthType = {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(
    () => JSON.parse(localStorage.getItem("user") || "null")
  );

  function register(name: string, email: string, password: string) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((u: any) => u.email === email)) {
      return false;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    return true;
  }

  function login(email: string, password: string) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const found = users.find(
      (u: any) => u.email === email && u.password === password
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
