import { useMutation } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/auth.ts";

export const AuthContext = createContext({
  user: null as any,
  loading: true,
  login: (userData: any) => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false); // Done loading localStorage
  }, []);

  const mutation = useMutation({
    mutationFn: async (data) => {
      const d = await api.login(data);
      return d.data;
    },
    onSuccess: (data) => {
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      window.location.href = "/";
    },
    onError: (error) => {
      console.log("🚀 ~ AuthProvider ~ error:", error);
    },
  });

  const login = (userData: any) => {
    mutation.mutate(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  return context;
}
