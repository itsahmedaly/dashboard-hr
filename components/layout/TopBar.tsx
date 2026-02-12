type Props = {
  language: "ar" | "en";
  onLanguageChange: (lang: "ar" | "en") => void;
};

export default function TopBar({ language, onLanguageChange }: Props) {
  return (
    <header className="bg-[#AE0A6F] text-white px-4 md:px-6 py-3 md:py-4 flex items-center justify-between"> 
      <div className=" items-center gap-2 md:gap-4 hidden lg:flex">
        <button className="p-1 md:p-2 hover:bg-pink-700 rounded transition">
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <span className="text-sm md:text-lg font-semibold hidden sm:inline">
          {language === "ar" ? "القائمة" : "Menu"}
        </span>
      </div>

      <div className=" flex justify-center md:justify-between  gap-4 items-center w-full md:w-[12%] ">
        <div className="flex items-center gap-2 md:gap-4">
          {/* Language Toggle */}
          <button
            onClick={() => onLanguageChange(language === "ar" ? "en" : "ar")}
            className="px-2 md:px-3 py-1 md:py-2 bg-pink-700 hover:bg-pink-800 rounded transition text-xs md:text-sm font-medium"
          >
            {language === "ar" ? "EN" : "ع"}
          </button>

          {/* Admin Dropdown */}
          <div className="flex items-center gap-1 md:gap-2 cursor-pointer hover:bg-pink-700 px-2 md:px-3 py-1 md:py-2 rounded transition">
            <span className="font-semibold text-sm md:text-base">Admin</span>
            <svg
              className="w-3 h-3 md:w-4 md:h-4"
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
        <div className="text-base md:text-xl font-bold">Logo</div>
      </div>
    </header>
  );
}
