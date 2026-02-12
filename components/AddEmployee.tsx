"use client";
import Image from "next/image";
import { useState } from "react";


type Props = {
  language: "ar" | "en";
  onLanguageChange: (lang: "ar" | "en") => void;
};

export default function AddEmployee({ language }: Props) {
  const [imagePreview, setImagePreview] = useState<string>("");

  const translations = {
    ar: {
      title: "إضافة موظف جديد",
      addImage: "أضف صورة",
      employeeName: "اسم الموظف",
      nationalId: "الرقم المدني",
      position: "الوظيفة",
      directManager: "المدير المباشر",
      phoneNumber: "رقم الهاتف",
      nationality: "الجنسية",
      address: "العنوان",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      allowEmployeeToUseApp: "السماح للموظف باستخدام التطبيق",
      save: "حفظ",
    },
    en: {
      title: "Add New Employee",
      addImage: "Add Image",
      employeeName: "Employee Name",
      nationalId: "National ID",
      position: "Position",
      directManager: "Direct Manager",
      phoneNumber: "Phone Number",
      nationality: "Nationality",
      address: "Address",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      allowEmployeeToUseApp: "Allow employee to use the app",
      save: "Save",
    },
  };

  const t = translations[language];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 " dir={`rtl`}>
  
        <div className="flex-1 p-4 md:p-6 lg:p-8 ">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl p-6 md:p-8 shadow-sm">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              {t.title}
            </h1>

            <form className="space-y-6">
      <div className="flex gap-3 items-start justify-between mb-8 w-full">
            

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-[80%]">
                <input
                  type="text"
                  placeholder={t.employeeName}
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />
                <input
                  type="text"
                  placeholder={t.nationalId}
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />
      <div className="relative w-full">
  <select
    className="w-full appearance-none bg-white border border-pink-200 rounded-full px-6 py-3 pl-10 focus:outline-none focus:border-pink-500 transition text-gray-600"
  >
    <option>{t.position}</option>
  </select>

  {/* Arrow Icon */}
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
<div className="relative w-full">
  <select
    className="w-full appearance-none bg-white border border-pink-200 rounded-full px-6 py-3 pl-10 focus:outline-none focus:border-pink-500 transition text-gray-600"
  >
    <option>{t.directManager}</option>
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

                <input
                  type="tel"
                  placeholder={t.phoneNumber}
                  dir="rtl"
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />
               
                <input
                  type="text"
                  placeholder={t.address}
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />

                <input
                  type="text"
                  placeholder={t.nationality}
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />
                <input
                  type="email"
                  placeholder={t.email}
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />
                <input
                  type="password"
                  placeholder={t.password}
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />
                <input
                  type="password"
                  placeholder={t.confirmPassword}
                  className="w-full px-6 py-3 border border-pink-200 rounded-full focus:outline-none focus:border-pink-500 transition"
                />
              </div>
              
              {/* Image Upload */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center justify-center w-32 h-32 md:w-40 md:h-40 border-2 border-pink-300 rounded-xl cursor-pointer hover:border-pink-500 transition bg-pink-50"
                  >
                    {imagePreview ? (
                      <Image
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <>
                        <svg className="w-12 h-12 text-pink-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-pink-600 font-semibold text-sm">{t.addImage}</span>
                      </>
                    )}
                  </label>
                </div>
              </div>

      </div>
              {/* Checkbox */}
              <div className="flex items-center justify-start gap-3 mt-6">
                
                <input
                  type="checkbox"
                  className="w-5 h-5 accent-pink-600 cursor-pointer"
                />
                <label className="text-gray-700 font-medium">{t.allowEmployeeToUseApp}</label>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center mt-8">
                <button
                  type="submit"
                  className="bg-[#AE0A6F] text-white px-32 py-3 rounded-sm font-semibold hover:bg-pink-700 transition shadow-lg"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
    </div>
  );
}