import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({
  image,
  title,
  priceAfterDiscount,
  price,
  discountPercent,
  id,
}) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    const slugTitle = title ? title.toLowerCase().replaceAll(' ', '-') : 'product';
    navigate(`/productDetails/${id}/${slugTitle}`);
  };

  const formatPrice = (value) =>
    new Intl.NumberFormat('fa-IR').format(Math.round(value || 0)) + ' تومان';

  return (
    <div
      onClick={handleNavigate}
      dir="rtl"
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out p-4 flex flex-col h-100 sm:h-105 cursor-pointer group border border-transparent hover:border-[#C99A44]"
    >
      <div className="relative h-40 sm:h-50 w-full mb-4 shrink-0">
        {image ? (
          <img
            src={import.meta.env.VITE_BASE_FILE + image}
            alt={title || "تصویر محصول"}
            className="w-full h-full object-cover rounded-lg"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
            <span className="text-gray-400 text-sm">بدون تصویر</span>
          </div>
        )}
        {discountPercent > 0 && (
          <span className="absolute top-2 right-2 bg-[#D64545] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
            {discountPercent}% تخفیف
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 min-h-0 justify-between text-right">
        <div className="min-h-0">
          <h3 className="text-[#1F2430] font-semibold text-base sm:text-lg mb-1 line-clamp-2 leading-snug">
            {title || "محصول بدون عنوان"}
          </h3>

          <div className="flex items-baseline gap-2 mb-2 flex-row-reverse justify-end">
            <span className="text-[#D64545] font-bold text-lg sm:text-xl">
              {formatPrice(priceAfterDiscount)}
            </span>
            {discountPercent > 0 && (
              <del className="text-gray-400 text-xs sm:text-sm">
                {formatPrice(price)}
              </del>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-gray-200 flex items-center justify-between shrink-0">
          <svg className="w-5 h-5 text-gray-400 group-hover:text-[#C99A44] transition-colors duration-200 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
          <span className="text-sm text-gray-500">مشاهده جزئیات</span>
        </div>
      </div>
    </div>
  );
}