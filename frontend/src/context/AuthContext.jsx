import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "ushr_auth";

const AuthContext = createContext(null);

function loadInitialAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through
  }
  return null;
}

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(loadInitialAuth);

  useEffect(() => {
    if (admin) localStorage.setItem(STORAGE_KEY, JSON.stringify(admin));
    else localStorage.removeItem(STORAGE_KEY);
  }, [admin]);

  function login(email) {
    const name = email.split("@")[0].replace(/[._]/g, " ") || "Admin";
    const initials = name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join("");
    setAdmin({
      email,
      name: name.replace(/\b\w/g, (c) => c.toUpperCase()),
      initials: initials || "A",
    });
  }

  function logout() {
    setAdmin(null);
  }

  return (
    <AuthContext.Provider value={{ admin, isLoggedIn: !!admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
