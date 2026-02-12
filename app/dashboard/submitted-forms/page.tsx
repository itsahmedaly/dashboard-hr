"use client";

import SubmittedForms from "@/components/SubmittedForms";
import { useState } from "react";


const Page = () => {
    const [language, setLanguage] = useState<"ar" | "en">("ar");
  
  return (
    <div>
      <SubmittedForms language={language} onLanguageChange={(newLanguage) => setLanguage(newLanguage)} />
      </div>
  )
}

export default Page