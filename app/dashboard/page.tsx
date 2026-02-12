"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Login from "@/components/login";
import Dashboard from "@/components/dashboard";


export default function DashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      const isAuth = localStorage.getItem("isAuthenticated");
      const userData = localStorage.getItem("user");

      if (isAuth === "true" && userData) {
        setIsAuthenticated(true);
      } else {
        // Redirect to login if not authenticated
        router.push("/");
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [router]);

  const handleLanguageChange = (lang: "ar" | "en") => {
    setLanguage(lang);
  };

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <svg
            className="animate-spin h-12 w-12 text-pink-600 mx-auto mb-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p className="text-gray-600">جاري التحميل... / Loading...</p>
        </div>
      </div>
    );
  }

  // Show dashboard only if authenticated
  if (!isAuthenticated) {
    return <Login />;
  }

  return <Dashboard language={language} onLanguageChange={handleLanguageChange} />;
}