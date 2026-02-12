import { CheckCircle, } from "lucide-react";



export default function FormDetails( ) {
  return (
    <div className="min-h-screen bg-gray-100 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
       

        <div className="space-y-6">
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold mb-4">
              مراجعة النموذج
            </h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">مقدم النموذج</span>
                <span className="font-semibold">Mohammed Yosry</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">كود الموظف</span>
                <span>1345</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">الوظيفة</span>
                <span>رئيس قسم</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-pink-600 font-bold mb-4">
              مرفقات
            </h3>

            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((file) => (
                <div
                  key={file}
                  className="bg-gray-100 h-20 rounded-lg flex items-center justify-center text-gray-400 text-xs"
                >
                  صورة مرفقة {file}
                </div>
              ))}
            </div>

            <button className="w-full mt-6 border-2 border-pink-500 text-pink-600 py-2 rounded-lg hover:bg-pink-50 transition">
              إيقاف الطلب
            </button>
          </div>
        </div>

         <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            
            <div className="flex justify-between items-start border-b pb-4 mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  طلب شراء
                </h2>
                <p className="text-sm text-gray-500">
                  حالة الطلب : <span className="text-orange-500 font-semibold">يتم المراجعة</span>
                </p>
              </div>

              <span className="text-gray-500">05/09/2022</span>
            </div>

         <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
             

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">اسم الإدارة :</span>
                <span className="mr-2 font-semibold text-pink-600">المشتريات</span>
              </div>

              <div>
                <span className="text-gray-500">اسم المشروع :</span>
                <span className="mr-2 font-semibold text-pink-600">مدير القسم</span>
              </div>

              <div>
                <span className="text-gray-500">رقم الطلب :</span>
                <span className="mr-2 font-semibold text-pink-600">
                 5454541
                </span>
              </div>

              <div>
                <span className="text-gray-500">نوع المواد :</span>
                <span className="mr-2 font-semibold text-pink-600">
                  أدوات مكتبية
                </span>
              </div>

              <div>
                <span className="text-gray-500">مدة تنفيذ الطلب :</span>
                <span className="mr-2 font-semibold text-pink-600">
                  مدير القسم
                </span>
              </div>
            </div>
              <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-green-600">
                <span>مدير القسم</span>
                <CheckCircle size={18} />
              </div>

              <div className="flex items-center gap-2 text-gray-400">
                <span>مدير الإدارة</span>
                <CheckCircle size={18} />
              </div>

              <div className="flex items-center gap-2 text-gray-400">
                <span>مدير العام</span>
                <CheckCircle size={18} />
              </div>
            </div>
         </div>

            <div className="mt-6 border-t pt-4">
              <h3 className="font-semibold text-gray-700 mb-2">
                سبب الرفض
              </h3>
              <p className="text-gray-500 text-sm">
                تم رفض طلبك بسبب عدم وجود ميزانية للشراء
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-pink-600 mb-4">
              التعليقات
            </h3>

            <div className="space-y-6 pb-6 mb-3">
              <div className="flex justify-between items-center ">
                <h4 className="font-semibold text-gray-800">
                    Mohammed Ahmed
                </h4>
                <p className="text-gray-400 text-sm mb-1">8/9/2021</p>
              </div>
                <p className="text-gray-500 text-sm mt-2">
Cras gravida bibendum dolor eu varius. Morbi fermentum velit nisl, eget vehicula lorem sodales eget. Donec quis volutpat orci. Sed ipsum felis .                </p>
              </div>

              <hr />

              <div className="space-y-6 pb-6 mt-3">
         <div className="flex justify-between items-center ">
                <h4 className="font-semibold text-gray-800">
                    Mohammed Ali
                </h4>
                <p className="text-gray-400 text-sm mb-1">8/9/2021</p>
              </div>
                <p className="text-gray-500 text-sm mt-2">
Cras gravida bibendum dolor eu varius. Morbi fermentum velit nisl, eget vehicula lorem sodales eget. Donec quis volutpat orci. Sed ipsum felis .                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

  );
}
