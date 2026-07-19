import React from "react";

export default function MainSkeleton() {
  return (
    <div className="w-full px-2 sm:px-4 pt-4">
      <div className="relative w-full sm:w-[95%] h-[45vh] sm:h-[60vh] lg:h-[70vh] mx-auto rounded-2xl overflow-hidden bg-gray-200">
        <div
          className="
            absolute inset-0
            -translate-x-full
            will-change-transform
            animate-[shimmer_1.6s_linear_infinite]
            bg-gradient-to-l
            from-gray-200 via-white/60 to-gray-200
          "
        />
      </div>
    </div>
  );
}