"use client";
import Employees from "@/components/Employees"
import { useState } from "react";


const Page = () => {
    const [language, setLanguage] = useState<"ar" | "en">("ar");
  
  return (
    <div>
      <Employees language={language} onLanguageChange={(newLanguage) => setLanguage(newLanguage)} />
      </div>
  )
}

export default Page