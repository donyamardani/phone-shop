import React from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div dir="rtl" className="min-h-[80vh] flex items-center justify-center bg-[#F7F4EC] px-4 py-16">
      <div className="w-full max-w-lg text-center">

        {/* عدد ۴۰۴ با افکت برند */}
        <div className="relative select-none">
          <h1 className="text-[6rem] sm:text-[9rem] font-extrabold leading-none bg-gradient-to-l from-[#C99A44] to-[#132242] bg-clip-text text-transparent">
            ۴۰۴
          </h1>
        </div>

        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#132242]">
          صفحه مورد نظر پیدا نشد
        </h2>
        <p className="mt-3 text-sm sm:text-base text-gray-500 leading-7">
          متأسفانه صفحه‌ای که دنبال آن بودید حذف شده، جابه‌جا شده یا اصلاً وجود نداشته است.
          می‌توانید به صفحه قبل برگردید یا به خانه بروید.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-[#132242] hover:border-[#C99A44] hover:text-[#C99A44] transition"
          >
            بازگشت به صفحه قبل
          </button>

          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#132242] text-white text-sm font-semibold shadow-md hover:bg-[#0B1526] transition"
          >
            بازگشت به خانه
          </Link>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-gray-400">
          <span className="h-px w-10 bg-gray-300" />
          <span>فروشگاه موبایل</span>
          <span className="h-px w-10 bg-gray-300" />
        </div>
      </div>
    </div>
  )
}