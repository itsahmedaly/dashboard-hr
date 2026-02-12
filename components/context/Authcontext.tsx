"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

interface User {
  email: string;
  isAuthenticated: boolean;
  loginTime: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check authentication on mount
    const checkAuth = () => {
      const userData = localStorage.getItem("user");
      const isAuth = localStorage.getItem("isAuthenticated");

      if (userData && isAuth === "true") {
        setUser(JSON.parse(userData));
      } else if (pathname !== "/" && pathname !== "/login") {
        // Redirect to login if trying to access protected route
        router.push("/");
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [pathname, router]);

  const login = (email: string) => {
    const userData: User = {
      email,
      isAuthenticated: true,
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("isAuthenticated", "true");
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    setUser(null);
    router.push("/");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}