"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  language: "ar" | "en";
};

export default function Sidebar({ language }: Props) {
  const pathname = usePathname();

  const translations = {
    ar: {
      home: "الصفحة الرئيسية",
      addEmployee: "إضافة موظف جديد",
      employees: "الموظفين",
      allForms: "كل النماذج",
      submittedForms: "النماذج المقدمة",
    },
    en: {
      home: "Home Page",
      addEmployee: "Add New Employee",
      employees: "Employees",
      allForms: "All Forms",
      submittedForms: "Submitted Forms",
    },
  };

  const t = translations[language];

  const menuItems = [
    { label: t.home, icon: "🏠", href: "/dashboard" },
    { label: t.addEmployee, icon: "👤", href: "/dashboard/add-employee" },
    { label: t.employees, icon: "👥", href: "/dashboard/employees" },
    { label: t.allForms, icon: "📄", href: "/dashboard/all-forms" },
    { label: t.submittedForms, icon: "📋", href: "/dashboard/submitted-forms" },
  ];

  return (
    <aside className="w-full lg:w-64 xl:w-80 bg-white lg:min-h-screen p-4 md:p-6 border-b lg:border-b-0 lg:border-l border-gray-200">
      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={index}
              href={item.href}
              dir="rtl"
              className={`w-full flex flex-row-reverse items-center justify-end gap-2  px-3 md:px-4 py-2 md:py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-[#7764E4] font-medium bg-blue-50"
                  : "text-[#455571] hover:bg-gray-50"
              }`}
            >
              <span className="font-medium text-sm md:text-base">
                {item.label}
              </span>
              <span className="text-xl md:text-2xl">{item.icon}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
