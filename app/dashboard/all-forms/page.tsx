"use client";
import AllForms from "@/components/AllForms";
import { useState } from "react";


const Page = () => {
    const [language, setLanguage] = useState<"ar" | "en">("ar");
  
  return (
    <div>
      <AllForms language={language} onLanguageChange={(newLanguage) => setLanguage(newLanguage)} />
      </div>
  )
}

export default Page