"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

// Validation schema with Arabic and English support
const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "البريد الإلكتروني مطلوب / Email is required" })
    .email({ message: "البريد الإلكتروني غير صالح / Invalid email address" }),
  password: z
    .string()
    .min(1, { message: "كلمة المرور مطلوبة / Password is required" })
    .min(6, { message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل / Password must be at least 6 characters" }),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string>("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setLoginError("");

    try {
      
      const dummyEmail = "vlaikovstudio@gmail.com";
      const dummyPassword = "123456";

      await new Promise(resolve => setTimeout(resolve, 1000));

      if (data.email === dummyEmail && data.password === dummyPassword) {
        // Store user data in localStorage
        const userData = {
          email: data.email,
          isAuthenticated: true,
          loginTime: new Date().toISOString(),
        };

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("isAuthenticated", "true");

        router.push("/dashboard");
      } else {
        setLoginError("البريد الإلكتروني أو كلمة المرور غير صحيحة / Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("حدث خطأ أثناء تسجيل الدخول / An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#AE0A6F] relative overflow-hidden">
      <div 
        className="absolute rounded-full"
        style={{
          top: '52px',
          left: '41px',
          width: '208px',
          height: '208px',
          background: 'transparent radial-gradient(closest-side at 50% 50%, #FFFFFF00 0%, #FFFFFF20 68%, #FFFFFF42 100%) 0% 0% no-repeat padding-box',
          opacity: 1,
        }}
      ></div>

      <div 
        className="absolute rounded-full"
        style={{
          bottom: '52px',
          right: '41px',
          width: '208px',
          height: '208px',
          background: 'transparent radial-gradient(closest-side at 50% 50%, #FFFFFF00 0%, #FFFFFF20 68%, #FFFFFF42 100%) 0% 0% no-repeat padding-box',
          opacity: 1,
        }}
      ></div>

      <div
        dir="rtl"
        className="relative bg-white rounded-sm shadow-2xl p-6 sm:p-8 w-full max-w-[90%] sm:max-w-lg md:max-w-2xl mx-4"
      >
        <h1 className="text-xl sm:text-2xl font-bold text-[#172B4D] mb-6 sm:mb-8 text-center">
          تسجيل دخول
        </h1>

        {/* Error Message */}
        {loginError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm text-center">
            {loginError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6 flex flex-col items-center justify-center gap-3 w-full">
          {/* Email Field */}
          <div className="text-right w-full md:w-[60%]">
            <label className="block mb-3 text-md font-bold text-[#172B4D]">
              اسم المستخدم
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="vlaikovstudio@gmail.com"
              disabled={isLoading}
              className={`w-full h-11 sm:h-12 px-3 sm:px-4 rounded-lg bg-[#F4F5F7] border-2 transition-colors
                ${errors.email ? "border-red-500" : "border-transparent focus:border-[#b91c7f]"}
                ${isLoading ? "opacity-50 cursor-not-allowed" : ""}
                outline-none text-sm
              `}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="text-right w-full md:w-[60%]">
            <label className="block mb-3 text-md font-bold text-[#172B4D]">
              الرقم السري
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="••••••••••"
                disabled={isLoading}
                className={`w-full h-11 sm:h-12 px-3 sm:px-4 pr-3 rounded-sm bg-[#F4F5F7] border-2 transition-colors
                  ${errors.password ? "border-red-500" : "border-transparent focus:border-[#b91c7f]"}
                  ${isLoading ? "opacity-50 cursor-not-allowed" : ""}
                  outline-none text-sm
                `}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 p-1 disabled:opacity-50"
              >
                {showPassword ? <EyeOff size={18} className="sm:w-5 sm:h-5" /> : <Eye size={18} className="sm:w-5 sm:h-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-[60%] h-11 sm:h-12 bg-[#AB0A6E] hover:bg-[#a10b6f] text-white rounded-sm font-medium transition-colors shadow-lg hover:shadow-xl text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                جاري تسجيل الدخول...
              </>
            ) : (
              "تسجيل دخول"
            )}
          </button>
        </form>

        {/* Demo Credentials Info */}
        <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg text-center">
          <p className="text-xs text-blue-800 mb-1">للتجربة - Demo Credentials:</p>
          <p className="text-xs text-blue-600">Email: vlaikovstudio@gmail.com</p>
          <p className="text-xs text-blue-600">Password: 123456</p>
        </div>
      </div>
    </div>
  );
}