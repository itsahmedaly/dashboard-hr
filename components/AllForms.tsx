"use client";
import { Search } from "lucide-react";
import { useState } from "react";

type Props = {
  language: "ar" | "en";
  onLanguageChange: (lang: "ar" | "en") => void;
};

export default function AllForms({ language }: Props) {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState<
      "all" | "active" | "inactive"
    >("all");

  const translations = {
    ar: {
      title: "كل النماذج ( 150 )",
      search: "بحث",
      formStatus: "حالة النموذج",
      name: "الاسم",
      numberOfApprovals: "عدد الموافقات",
      totalSubmittedRequests: "إجمالي الطلبات المقدمة",
      formStatus2: "حالة النموذج",
      operations: "العمليات",
      active: "مفعل",
      inactive: "معطل",
      purchaseRequest: "طلب شراء",
    },
    en: {
      title: "All Forms ( 150 )",
      search: "Search",
      formStatus: "Form Status",
      name: "Name",
      numberOfApprovals: "Number of Approvals",
      totalSubmittedRequests: "Total Submitted Requests",
      formStatus2: "Form Status",
      operations: "Operations",
      active: "Active",
      inactive: "Inactive",
      purchaseRequest: "Purchase Request",
    },
  };

  const t = translations[language];

  const forms = [
    { name: "طلب شراء", approvals: 3, requests: 5050, active: true },
    { name: "طلب شراء", approvals: 2, requests: 4213, active: false },
    { name: "طلب شراء", approvals: 3, requests: 23154, active: true },
    { name: "طلب شراء", approvals: 3, requests: 2143, active: false },
    { name: "طلب شراء", approvals: 2, requests: 3654, active: true },
    { name: "طلب شراء", approvals: 1, requests: 43564, active: true },
    { name: "طلب شراء", approvals: 3, requests: 345, active: false },
    { name: "طلب شراء", approvals: 3, requests: 23453, active: true },
    { name: "طلب شراء", approvals: 3, requests: 2453, active: false },
  ];



  return (
    <div className="min-h-screen bg-gray-50" dir={language === "ar" ? "rtl" : "ltr"}>

      
      <div className="flex flex-col lg:flex-row">

        
        <div className="flex-1 p-4 md:p-6 lg:p-8">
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

              {/* Status Filter Dropdown */}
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
                  <option value="active">{t.active}</option>
                  <option value="inactive">{t.inactive}</option>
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

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 md:p-6">
              <h2 className={`text-xl md:text-2xl font-bold text-gray-800 mb-6 ${language === "ar" ? "text-right" : "text-left"}`}>
                {t.title}
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700">{t.name}</th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700">{t.numberOfApprovals}</th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700">{t.totalSubmittedRequests}</th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700">{t.formStatus2}</th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700">{t.operations}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {forms.map((form, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition">
                        <td className="px-6 flex justify-center items-center mx-auto py-5 font-medium text-gray-800">{form.name}</td>
                        <td className="px-6 py-5 text-center text-gray-700">{form.approvals}</td>
                        <td className="px-6 py-5 text-center text-gray-700">{form.requests}</td>
                        <td className="px-6 py-5">
                          <span className={`px-6 w-fit flex justify-center items-center mx-auto py-2 rounded-sm text-white text-sm font-medium ${form.active ? "bg-green-500" : "bg-[#FE497B]"}`}>
                            {form.active ? t.active : t.inactive}
                          </span>
                        </td>
                        <td className="px-6 py-5  flex justify-center items-center mx-auto">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={form.active} className="sr-only peer" readOnly />
                            <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-500"></div>
                          </label>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2 mt-6">
                    <button className="w-10 h-10 rounded-full bg-pink-500 text-white font-medium hover:bg-pink-600 transition shadow-sm">
                      1
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white text-gray-600 border border-gray-300 font-medium hover:bg-gray-50 transition">
                      2
                    </button>
                  </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}