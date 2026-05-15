import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({
  discountPercent,
  price,
  priceAfterDiscount,
  title,
  image,
  id,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product-details/${id}/${title}`)}
      className="
        group
        cursor-pointer
        bg-white
        rounded-2xl
        overflow-hidden
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        border
        border-gray-100
        hover:-translate-y-1
      "
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={import.meta.env.VITE_BASE_FILE + image}
          alt={title}
          className="
            w-full
            h-48 sm:h-56 md:h-60
            object-cover
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <span
            className="
              absolute
              top-3
              left-3
              bg-red-500
              text-white
              text-xs
              sm:text-sm
              font-bold
              px-3
              py-1
              rounded-full
              shadow-md
            "
          >
            %{discountPercent}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        {/* Title */}
        <h2
          className="
            text-sm
            sm:text-base
            font-semibold
            text-gray-800
            line-clamp-2
            min-h-12
            group-hover:text-indigo-600
            transition-colors
          "
        >
          {title}
        </h2>

        {/* Price Section */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span
              className="
                text-lg
                font-bold
                text-indigo-600
              "
            >
              {priceAfterDiscount?.toLocaleString()} تومان
            </span>

            {discountPercent > 0 && (
              <del
                className="
                  text-sm
                  text-gray-400
                "
              >
                {price?.toLocaleString()}
              </del>
            )}
          </div>

          {/* CTA */}
          <button
            className="
              bg-indigo-600
              text-white
              text-sm
              px-4
              py-2
              rounded-xl
              hover:bg-indigo-700
              transition
            "
          >
            مشاهده
          </button>
        </div>
      </div>
    </div>
  );
}
