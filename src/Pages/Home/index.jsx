import React from 'react'
import MainSlider from './MainSlider'
import DiscountProduct from './DiscountProduct'
import CategorySection from './CategorySection'

export default function Home() {
  return (
    <div dir="rtl" className="text-right space-y-6">
      <MainSlider />
      <DiscountProduct />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#132242] mb-4 pr-2 border-r-4 border-[#C99A44]">
          دسته‌بندی محصولات
        </h2>
        <CategorySection />
      </div>
    </div>
  )
}