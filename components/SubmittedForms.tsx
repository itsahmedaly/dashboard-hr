"use client";
import { Search } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

type Props = {
  language: "ar" | "en";
  onLanguageChange: (lang: "ar" | "en") => void;
};

export default function SubmittedForms({ language,  }: Props) {
      const [searchTerm, setSearchTerm] = useState("");
      const [statusFilter, setStatusFilter] = useState<
        "all" | "active" | "inactive"
      >("all");
      
  const translations = {
    ar: {
      search: "بحث",
      formStatus: "حالة النموذج",
      purchaseRequest: "طلب شراء",
      requestStatus: "حالة الطلب",
      approved: "موافق",
      rejected: "مرفوض",
      underReview: "يتم المراجعة",
      generalManager: "مدير العام",
      departmentManager: "مدير الإدارة",
      sectionManager: "مدير القسم",
    },
    en: {
      search: "Search",
      formStatus: "Form Status",
      purchaseRequest: "Purchase Request",
      requestStatus: "Request Status",
      approved: "Approved",
      rejected: "Rejected",
      underReview: "Under Review",
      generalManager: "General Manager",
      departmentManager: "Department Manager",
      sectionManager: "Section Manager",
    },
  };

  const t = translations[language];

  const forms = [
    { id:1, date: "05/09/2022", title: "طلب شراء", status: "موافق", statusColor: "text-green-500" },
    { id:2, date: "05/09/2022", title: "طلب شراء", status: "مرفوض", statusColor: "text-pink-500" },
    { id:3, date: "05/09/2022", title: "طلب شراء", status: "يتم المراجعة", statusColor: "text-orange-500" },
    { id:4, date: "05/09/2022", title: "طلب شراء", status: "مرفوض", statusColor: "text-pink-500" },
    { id:5, date: "05/09/2022", title: "طلب شراء", status: "يتم المراجعة", statusColor: "text-orange-500" },
    { id:6, date: "05/09/2022", title: "طلب شراء", status: "موافق", statusColor: "text-green-500" },
    { id:7, date: "05/09/2022", title: "طلب شراء", status: "مرفوض", statusColor: "text-pink-500" },
    { id:8, date: "05/09/2022", title: "طلب شراء", status: "يتم المراجعة", statusColor: "text-orange-500" },
    { id:9, date: "05/09/2022", title: "طلب شراء", status: "موافق", statusColor: "text-green-500" },
    { id:10, date: "05/09/2022", title: "طلب شراء", status: "مرفوض", statusColor: "text-pink-500" },
    { id:11, date: "05/09/2022", title: "طلب شراء", status: "يتم المراجعة", statusColor: "text-orange-500" },
    { id:12, date: "05/09/2022", title: "طلب شراء", status: "موافق", statusColor: "text-green-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir={language === "ar" ? "rtl" : "ltr"}>
      
      
      <div className="flex flex-col lg:flex-row">
      
        
        <div className="flex-1 p-4 md:p-6 lg:p-8">
          {/* Search Bar */}
       <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-start">
              {/* Search Input */}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder={t.search}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-6 py-3 pr-12 border-2 border-pink-200 rounded-full  focus:outline-none focus:border-pink-400 transition placeholder:text-gray-400"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400 pointer-events-none" />
              </div>

              <div className="relative w-full md:w-64">
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(
                      e.target.value as "all" | "active" | "inactive",
                    )
                  }
                  className="w-full appearance-none px-6 py-3 pr-10 border-2 border-pink-200 rounded-full text-center cursor-pointer focus:outline-none focus:border-pink-400 transition text-gray-700"
                >
                  <option value="all">{t.formStatus}</option>
                </select>
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400 pointer-events-none"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {forms.map((form) => (
                <Link key={form.id} href={`/dashboard/submitted-forms/${form.id}`} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-gray-800">{form.title}</h3>
                  <span className="text-sm text-gray-500">{form.date}</span>
                </div>
                
                <div className="mb-4">
                  <span className={`font-semibold ${form.statusColor}`}>
                    {t.requestStatus} : {form.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span className="text-green-500 font-medium">{t.sectionManager}</span>
                    <span>{t.departmentManager}</span>
                    <span>{t.generalManager}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}