"use client";

import StatCard from "./layout/StatCard";

type Props = {
  language: "ar" | "en";
  onLanguageChange: (lang: "ar" | "en") => void;
};

export default function Dashboard({ language }: Props) {
  const translations = {
    ar: {
      toDate: "إلى تاريخ",
      fromDate: "من تاريخ",
      totalRejected: "إجمالي النماذج المرفوضة",
      totalUnderReview: "إجمالي النماذج تحت المراجعة",
      totalApproved: "إجمالي النماذج الموافق عليها",
      totalSubmitted: "إجمالي النماذج المقدمة",
      monthly: "شهرا",
      statsTitle: "إحصائيات النماذج المقدمة",
      purchaseForms: "النماذج شراء",
      advanceForms: "النماذج سلفة",
      absenceForms: "النماذج اذن غياب",
      leaveForms: "النماذج إجازة",
    },
    en: {
      toDate: "To Date",
      fromDate: "From Date",
      totalRejected: "Total Rejected Forms",
      totalUnderReview: "Total Under Review",
      totalApproved: "Total Approved Forms",
      totalSubmitted: "Total Submitted Forms",
      monthly: "monthly",
      statsTitle: "Submitted Forms Statistics",
      purchaseForms: "Purchase Forms",
      advanceForms: "Advance Forms",
      absenceForms: "Absence Forms",
      leaveForms: "Leave Forms",
    },
  };

  const t = translations[language];

  const stats = [
    {
      title: t.totalSubmitted,
      value: "2,345",
      color: "bg-[#11CDEF]",
    },
    {
      title: t.totalApproved,
      value: "123,456",
      color: "bg-[#24E48C]",
    },
    {
      title: t.totalUnderReview,
      value: "123,456",
      color: "bg-[#FEB969]",
    },
    {
      title: t.totalRejected,
      value: "123,456",
      color: "bg-[#FE497B]",
    },
  ];

  const chartData = [
    { height: 45, color: "#5DD3C6", label: "النماذج شراء" }, 
    { height: 20, color: "#FFD93D", label: "النماذج سلفة" }, 
    { height: 28, color: "#5DADE2", label: "النماذج اذن غياب" }, 
    { height: 8, color: "#FF6B9D", label: "النماذج إجازة" }, 
    { height: 42, color: "#5DADE2", label: "النماذج شراء" }, 
    { height: 20, color: "#FF9F5A", label: "النماذج سلفة" }, 
    { height: 27, color: "#E76BF3", label: "النماذج اذن غياب" }, 
    { height: 8, color: "#6FE8E8", label: "النماذج إجازة" }, 
  ];

  const legendItems = [
    { label: "النماذج شراء", color: "#5DD3C6" },
    { label: "النماذج سلفة", color: "#FFD93D" },
    { label: "النماذج اذن غياب", color: "#5DADE2" },
    { label: "النماذج إجازة", color: "#FF6B9D" },
    { label: "النماذج شراء", color: "#5DADE2" },
    { label: "النماذج سلفة", color: "#FF9F5A" },
    { label: "النماذج اذن غياب", color: "#E76BF3" },
    { label: "النماذج إجازة", color: "#6FE8E8" },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="flex flex-col lg:flex-row">
        <div className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6 md:mb-8 justify-start">
            <div className="relative w-full 2xl:w-[15%] md:w-[25%] flex justify-between gap-1 items-center">
              <select className="w-full appearance-none bg-white border border-pink-200 rounded-full px-6 py-3 pr-10 text-[#290657] min-w-50 cursor-pointer hover:border-pink-300 transition">
                <option>{t.fromDate}</option>
              </select>
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-500 pointer-events-none"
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
            <div className="relative w-full 2xl:w-[15%] md:w-[25%] flex justify-between gap-1 items-center">
              <select className="w-full appearance-none bg-white border border-pink-200 rounded-full px-6 py-3 pr-10 text-[#290657] min-w-50 cursor-pointer hover:border-pink-300 transition">
                <option>{t.toDate}</option>
              </select>
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-500 pointer-events-none"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                title={stat.title}
                value={stat.value}
                color={stat.color}
                monthly={t.monthly}
                language={language}
              />
            ))}
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-[#707070]">
              <h2 className="text-lg font-bold text-[#2C3E50] text-right">
                إحصائيات النماذج المقدمة
              </h2>
            </div>

            <div className="p-6">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="w-full lg:w-56 space-y-3 order-1">
                  {legendItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-start gap-3"
                    >
                      <div
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-[#010E3F] font-bold  text-base ">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex-1 order-2 p-8">
<div className="relative pl-12" style={{ height: '450px' }}>
                    <div 
                      className="absolute left-0 top-0 bottom-0  w-2 rounded-full"
                      style={{
                        background: 'linear-gradient(to bottom, #C2185B 0%, #D81B60 50%, #E91E63 100%)'
                      }}
                    ></div>

<div className="absolute left-0 -translate-x-full pr-1 top-0 flex flex-col justify-between h-full text-xs font-bold text-[#2C3E50]">
                      <span>100 %</span>
                      <span>90 %</span>
                      <span>40 %</span>
                      <span>30 %</span>
                      <span>20 %</span>
                      <span>10 %</span>
                      <span>0 %</span>
                    </div>

                    <div 
                      className="absolute bottom-0 left-0 right-0 h-2 rounded-full"
                      style={{
                        background: 'linear-gradient(to right, #C2185B 0%, #D81B60 50%, #E91E63 100%)'
                      }}
                    ></div>

                    <div className="absolute inset-0 flex items-end justify-around px-3 pb-2 gap-2">
                      {chartData.map((bar, index) => (
                        <div
                          key={index}
                          className="relative flex-1 rounded-t-md transition-all duration-300 hover:opacity-80 cursor-pointer shadow-sm"
                          style={{
                            height: `${bar.height}%`,
                            backgroundColor: bar.color,
                            maxWidth: '70px',
                          }}
                          title={`${bar.label}: ${bar.height}%`}
                        >
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-gray-600 opacity-0 hover:opacity-100 transition-opacity">
                            {bar.height}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}