"use client";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [language, setLanguage] = useState<"ar" | "en">("ar");

  return (
    <>
      <TopBar
        language={language}
        onLanguageChange={(lang) => setLanguage(lang)}
      />
      <div className="flex flex-col lg:flex-row">
        <Sidebar language={language}  />
        <div dir="rtl" className="w-full">
            {children}
        </div>
      </div>
    </>
  );
}
