import React from 'react'
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-[#F7F4EC] text-[#1F2430] mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-right">

        {/* درباره ما */}
        <div>
          <h3 className="text-[#132242] text-xl font-bold mb-4">فروشگاه موبایل</h3>
          <p className="text-sm leading-8 text-gray-600">
            مقصد مطمئن شما برای خرید جدیدترین گوشی‌های هوشمند، لوازم جانبی و بهترین تخفیف‌ها از
            برندهای معتبری مانند اپل، سامسونگ، شیائومی و بسیاری دیگر.
          </p>
        </div>

        {/* لینک‌های سریع */}
        <div>
          <h3 className="text-[#132242] text-lg font-semibold mb-4">دسترسی سریع</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/" className="hover:text-[#C99A44] transition">
                خانه
              </a>
            </li>
            <li>
              <a href="/products/all/all-category" className="hover:text-[#C99A44] transition">
                محصولات
              </a>
            </li>
            <li>
              <a href="/products/all/all-category" className="hover:text-[#C99A44] transition">
                تخفیف‌های ویژه
              </a>
            </li>
            <li>
              <a href="/" className="hover:text-[#C99A44] transition">
                درباره ما
              </a>
            </li>
            <li>
              <a href="/" className="hover:text-[#C99A44] transition">
                تماس با ما
              </a>
            </li>
          </ul>
        </div>

        {/* دسته‌بندی‌ها */}
        <div>
          <h3 className="text-[#132242] text-lg font-semibold mb-4">دسته‌بندی‌ها</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/products/all/all-category" className="hover:text-[#C99A44] transition">
                گوشی‌های اپل
              </a>
            </li>
            <li>
              <a href="/products/all/all-category" className="hover:text-[#C99A44] transition">
                گوشی‌های سامسونگ
              </a>
            </li>
            <li>
              <a href="/products/all/all-category" className="hover:text-[#C99A44] transition">
                گوشی‌های شیائومی
              </a>
            </li>
            <li>
              <a href="/products/all/all-category" className="hover:text-[#C99A44] transition">
                لوازم جانبی
              </a>
            </li>
            <li>
              <a href="/products/all/all-category" className="hover:text-[#C99A44] transition">
                جدیدترین‌ها
              </a>
            </li>
          </ul>
        </div>

        {/* تماس با ما */}
        <div>
          <h3 className="text-[#132242] text-lg font-semibold mb-4">تماس با ما</h3>
          <p className="text-sm text-gray-600 mb-2">تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
          <p className="text-sm text-gray-600 mb-4" dir="ltr" style={{ textAlign: 'right' }}>
            ایمیل: support@mobilestore.com
          </p>
          <p className="text-sm text-gray-600 mb-6">شنبه تا پنج‌شنبه: ۹ صبح تا ۸ شب</p>

          <div className="flex items-center gap-4 text-xl">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-pink-500 transition"
              aria-label="اینستاگرام"
            >
              <FaInstagram />
            </a>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-500 transition"
              aria-label="تلگرام"
            >
              <FaTelegramPlane />
            </a>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-500 transition"
              aria-label="واتساپ"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* پایین فوتر */}
      <div className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        © ۲۰۲۶ فروشگاه موبایل. تمامی حقوق محفوظ است.
      </div>
    </footer>
  )
}