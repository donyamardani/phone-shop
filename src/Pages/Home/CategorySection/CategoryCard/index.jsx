import React from "react";
import { useNavigate } from "react-router-dom";

export default function CategoryCard({ image, title, id }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/products/${id}/${title.replaceAll(" ", "-")}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 p-4 flex flex-col items-center"
    >
      <div className="w-full aspect-square overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
        {image ? (
          <img
            src={import.meta.env.VITE_BASE_FILE + image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <span className="text-gray-400 text-sm">No Picture</span>
        )}
      </div>

      <h2 className="mt-4 text-sm md:text-base font-semibold text-teal-700 text-center group-hover:text-teal-500 transition">
        {title}
      </h2>
    </div>
  );
}
