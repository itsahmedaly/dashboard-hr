"use client";
import AddEmployee from "@/components/AddEmployee"
import { useState } from "react";


const Page = () => {
    const [language, setLanguage] = useState<"ar" | "en">("ar");
  
  return (
    <div>
      <AddEmployee language={language} onLanguageChange={(newLanguage) => setLanguage(newLanguage)} />
      </div>
  )
}

export default Page