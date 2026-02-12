"use client";

import { useState } from "react";
import { Edit2, Search } from "lucide-react";

type Props = {
  language: "ar" | "en";
  onLanguageChange: (lang: "ar" | "en") => void;
};

type Employee = {
  name: string;
  email: string;
  phone: string;
  requests: number;
  position: string;
  manager: string;
  active: boolean;
  image: string;
};

export default function Employees({ language }: Props) {
  const translations = {
    ar: {
      title: "الموظفين ( 150 )",
      search: "بحث",
      accountStatus: "حالة الحساب",
      all: "الكل",
      name: "الاسم",
      directManager: "المدير المباشر",
      position: "الوظيفة",
      submittedRequests: "الطلبات المقدمة",
      phoneNumber: "رقم التليفون",
      email: "البريد الإلكتروني",
      accountState: "حالة الحساب",
      operations: "العمليات",
      active: "مفعل",
      inactive: "معطل",
      noResults: "لا توجد نتائج",
      tryChangingFilters: "جرب تغيير الفلاتر أو البحث",
    },
    en: {
      title: "Employees ( 150 )",
      search: "Search",
      accountStatus: "Account Status",
      all: "All",
      name: "Name",
      directManager: "Direct Manager",
      position: "Position",
      submittedRequests: "Submitted Requests",
      phoneNumber: "Phone Number",
      email: "Email",
      accountState: "Account State",
      operations: "Operations",
      active: "Active",
      inactive: "Inactive",
      noResults: "No results found",
      tryChangingFilters: "Try changing filters or search",
    },
  };

  const t = translations[language];

  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "inactive"
  >("all");
  const [employees] = useState<Employee[]>([
    {
      name: "Michael Scott",
      email: "marshall@yahoo.com",
      phone: "01112456536",
      requests: 3,
      position: "مندوب",
      manager: "Michael Scott",
      active: true,
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Dwight Schrute",
      email: "dwight@yahoo.com",
      phone: "01112456536",
      requests: 2,
      position: "مدير عام",
      manager: "Dwight Schrute",
      active: false,
      image: "https://i.pravatar.cc/150?img=13",
    },
    {
      name: "Jim Halpert",
      email: "miles@mail.com",
      phone: "01112456536",
      requests: 3,
      position: "محاسب",
      manager: "Jim Halpert",
      active: true,
      image: "https://i.pravatar.cc/150?img=14",
    },
    {
      name: "Pam Beesly",
      email: "barber@gmail.com",
      phone: "01112456536",
      requests: 3,
      position: "مهندس",
      manager: "Pam Beesly",
      active: false,
      image: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Stanley Hudson",
      email: "gamble@outlook.com",
      phone: "01112456536",
      requests: 2,
      position: "مهندس فني",
      manager: "Stanley Hudson",
      active: true,
      image: "https://i.pravatar.cc/150?img=15",
    },
    {
      name: "Kevin Malone",
      email: "castaneda@mail.com",
      phone: "01112456536",
      requests: 1,
      position: "مبرمج",
      manager: "Kevin Malone",
      active: true,
      image: "https://i.pravatar.cc/150?img=8",
    },
    {
      name: "Angela Martin",
      email: "ryan@mail.com",
      phone: "01112456536",
      requests: 3,
      position: "مدير الحسابات",
      manager: "Angela Martin",
      active: false,
      image: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "Phyllis Vance",
      email: "hendricks@yahoo.com",
      phone: "01112456536",
      requests: 3,
      position: "مدير المشتريات",
      manager: "Phyllis Vance",
      active: true,
      image: "https://i.pravatar.cc/150?img=10",
    },
    {
      name: "Meredith Palmer",
      email: "kelly@mail.com",
      phone: "01112456536",
      requests: 3,
      position: "رئيس قسم",
      manager: "Meredith Palmer",
      active: false,
      image: "https://i.pravatar.cc/150?img=11",
    },
  ]);

  // Filter logic
  const filteredEmployees = employees.filter((emp) => {
    // Search filter
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.phone.includes(searchTerm) ||
      emp.position.toLowerCase().includes(searchTerm.toLowerCase());

    // Status filter
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && emp.active) ||
      (statusFilter === "inactive" && !emp.active);

    return matchesSearch && matchesStatus;
  });

  return (
    <div
      className="min-h-screen bg-gray-50"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <div className="flex flex-col lg:flex-row">
        <div className="flex-1 p-4 md:p-6 lg:p-8">
          {/* Search and Filter Section */}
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
                  <option value="all">{t.accountStatus}</option>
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
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Table Header */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2
                className={`text-lg font-bold text-gray-800 ${
                  language === "ar" ? "text-right" : "text-left"
                }`}
              >
                {language === "ar"
                  ? `الموظفين ( ${filteredEmployees.length} )`
                  : `Employees ( ${filteredEmployees.length} )`}
              </h2>
            </div>

            <div className="p-4 md:p-6">
              {filteredEmployees.length > 0 ? (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-[#A5C9FF]">
                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.name}
                          </th>
                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.directManager}
                          </th>
                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.position}
                          </th>
                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.submittedRequests}
                          </th>
                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.phoneNumber}
                          </th>
                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.email}
                          </th>
                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.accountState}
                          </th>

                          <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">
                            {t.operations}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredEmployees.map((emp, index) => (
                          <tr
                            key={index}
                            className={`border-b border-gray-100 hover:bg-gray-50 transition ${
                              index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                            }`}
                          >
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={emp.image}
                                  alt={emp.name}
                                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                                />
                                <span className="text-sm font-medium text-gray-800">
                                  {emp.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={emp.image}
                                  alt={emp.name}
                                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                                />
                                <span className="text-sm font-medium text-gray-800">
                                  {emp.name}
                                </span>
                              </div>
                            </td>

                            {/* Position */}
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {emp.position}
                            </td>

                            <td className="px-4 py-4 text-sm text-gray-700 text-center">
                              {emp.requests}
                            </td>
                            {/* Phone */}
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {emp.phone}
                            </td>
                            {/* Email */}
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {emp.email}
                            </td>

                            {/* Account Status Button */}
                            <td className="px-4 py-4">
                              <button
                                className={`px-5 py-1.5 rounded-md text-white text-sm font-medium transition min-w-20 ${
                                  emp.active
                                    ? "bg-green-500 hover:bg-green-600"
                                    : "bg-[#FE497B] hover:bg-[#FE497B]/90"
                                }`}
                              >
                                {emp.active ? t.active : t.inactive}
                              </button>
                            </td>

                            <td className="px-4 py-4 flex justify-center items-center gap-2">
                              <div className="flex items-center gap-2">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                               
                                    className="sr-only peer"
                                  />
                                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                </label>
                              </div>
                            <button className=" p-4 hover:bg-pink-50 rounded-lg transition flex items-center justify-center mx-auto">
                              <Edit2 className="w-5 h-5 text-blue-600" />
                            </button>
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
                </>
              ) : (
                /* Empty State */
                <div className="py-16 text-center">
                  <svg
                    className="w-16 h-16 text-gray-300 mx-auto mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <p className="text-gray-500 text-lg font-medium">
                    {t.noResults}
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    {t.tryChangingFilters}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
