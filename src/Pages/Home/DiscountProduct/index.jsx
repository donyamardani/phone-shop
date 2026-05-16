import React, { useEffect, useState } from "react";
import { SwiperSlide,Swiper } from "swiper/react"; 


import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination"; 


import { Navigation } from "swiper/modules";
import ProductCard from "./ProductCard"; 
import FetchData from "../../../Utils/FetchDta";

export default function DiscountProduct() {
  const [products, setProducts] = useState([]); 

  useEffect(() => {
    (async () => {
      const result = await FetchData(
        "product-variants?sort=-discountPercent&limit=10&page=1&populate=productId,variantId",
      );
      setProducts(result.data || []);
    })();
  }, []);

  const items =
    products?.map((sl) => (
      <SwiperSlide
        key={sl._id}
        className="flex! justify-center! items-center!"
      >
       
        <ProductCard
          image={sl.productId?.images?.[0]} 
          title={sl.productId?.title}
          priceAfterDiscount={sl.priceAfterDiscount}
          price={sl.price}
          discountPercent={sl.discountPercent}
          id={sl._id} 
        />
      </SwiperSlide>
    )) || [];

  return (
    <div className="w-full relative max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl shadow-xl my-10">
      <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
        🔥 Special Discount Products 🔥
      </h2>
      <Swiper
        modules={[Navigation]}
        spaceBetween={20} 
        slidesPerView={1} 
        loop={products.length > 2}
        navigation={{
          nextEl: ".swiper-button-next-discount",
          prevEl: ".swiper-button-prev-discount", 
        }}
        
        breakpoints={{
          640: {
            // sm
            slidesPerView: 1.5, // Show 1.5 cards on small screens
            spaceBetween: 25,
          },
          768: {
            // md
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1024: {
            // lg
            slidesPerView: 2.5, // Show 2.5 cards on large screens
            spaceBetween: 35,
          },
          1280: {
            // xl
            slidesPerView: 3, // Show 3 cards on extra-large screens
            spaceBetween: 40,
          },
        }}
        className="w-full h-auto" 
      >
        {items}
      </Swiper>
      <div className="swiper-button-prev-discount absolute top-1/2 z-40 left-[5%]  cursor-pointer bg-gray-400 backdrop-blur-3xl rounded-full  text-white  transition-colors duration-300  w-12.5 h-12.5 flex items-center justify-center">prev</div>
      <div className="swiper-button-next-discount absolute top-1/2 z-40 right-[5%] cursor-pointer bg-gray-400 backdrop-blur-3xl rounded-full  text-white   transition-colors duration-300 w-12.5 h-12.5 flex items-center justify-center">next</div>
    </div>
  );
}
