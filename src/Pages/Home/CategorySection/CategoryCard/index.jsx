import React from "react";
import { useNavigate } from "react-router-dom";

export default function CategoryCard({ id, title, image }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        navigate(`/products/${id}/${title.replaceAll(" ", "-")}`)
      }
      dir="rtl"
      className="cursor-pointer group bg-white shadow-sm rounded-xl p-4 flex flex-col items-center
                 border border-gray-200 hover:border-[#C99A44] hover:shadow-md transition duration-300"
    >
      {image ? (
        <img
          src={import.meta.env.VITE_BASE_FILE + image}
          alt={title}
          className="w-16 h-16 sm:w-24 sm:h-24 object-cover rounded-full mb-3 group-hover:scale-105 transition duration-300"
        />
      ) : (
        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gray-100 flex items-center justify-center mb-3">
          <span className="text-gray-400 text-xs">بدون تصویر</span>
        </div>
      )}

      <h2 className="text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-[#C99A44] transition text-center">
        {title}
      </h2>
    </div>
  );
}