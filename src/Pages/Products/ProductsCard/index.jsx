import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({
  variantIds,
  image,
  title,
  id,
  avgRating,
  price,
  priceAfterDiscount,
  discountPercent,
}) {
  const navigate = useNavigate();

  const renderVariants = () => {
    const variants = variantIds || [];
    if (!variants || variants.length === 0) return null;

    return variants.map((vr, index) => {
      if (!vr) return null;
      if (vr.type === "color") {
        return (
          <div
            key={index}
            className="w-3 h-3 rounded-full border border-white shadow cursor-pointer hover:ring-2 hover:ring-offset-1 hover:ring-[#C99A44] transition-all"
            style={{ backgroundColor: vr.value }}
            title={vr.value}
          />
        );
      }
      return (
        <span
          key={index}
          className="text-xs text-gray-600 bg-white/90 px-1.5 py-0.5 border border-gray-300 rounded-sm cursor-pointer hover:bg-gray-100 transition-all"
          title={vr.value}
        >
          {vr.value}
        </span>
      );
    });
  };

  const formatPrice = (value) =>
    value !== undefined ? new Intl.NumberFormat('fa-IR').format(Math.round(value)) + ' تومان' : 'نامشخص';

  return (
    <div
      onClick={() => navigate(`/productDetails/${id}/${title.replaceAll(' ', '-')}`)}
      dir="rtl"
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out p-3 sm:p-4 flex flex-col h-full cursor-pointer group border border-transparent hover:border-[#C99A44]"
    >
      <div className="relative aspect-square mb-3 sm:mb-4 overflow-hidden rounded-lg">
        <img
          src={import.meta.env.VITE_BASE_FILE + image}
          alt={title}
          className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/placeholder-image.png";
          }}
        />
        {discountPercent > 0 && (
          <span className="absolute top-2 right-2 bg-[#D64545] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow z-10">
            {discountPercent}%-
          </span>
        )}
        <div className="absolute bottom-2 right-2 flex flex-wrap gap-1.5 justify-end">
          {renderVariants()}
        </div>
      </div>

      <div className="flex flex-col grow justify-between text-right">
        <div>
          <h2 className="text-[#1F2430] font-semibold text-base sm:text-lg mb-1 line-clamp-2">
            {title}
          </h2>
          {avgRating > 0 && (
            <div className="flex items-center gap-1 mb-2 justify-end">
              <span className="text-amber-500">⭐</span>
              <span className="text-gray-500 text-sm">{avgRating.toFixed(1)}</span>
            </div>
          )}
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2 flex-row-reverse justify-end">
            <span
              className={`font-bold text-lg sm:text-xl ${discountPercent > 0 ? "text-[#D64545]" : "text-[#1F2430]"}`}
            >
              {formatPrice(priceAfterDiscount)}
            </span>
            {discountPercent > 0 && (
              <del className="text-gray-400 text-xs sm:text-sm">
                {formatPrice(price)}
              </del>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}