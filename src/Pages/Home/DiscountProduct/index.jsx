import { useEffect, useState } from "react";
import FetchData from "../../../Utils/FetchData";
import { SwiperSlide, Swiper } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import ProductCard from "./ProductCard";

export default function DiscountProduct() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
     
      const result = await FetchData(
        "product-variants?sort=-discountPercent&limit=10&page=1&populate=productId,variantIds"
      );
      setProducts(result.data || []);
    })();
  }, []);

  const items = products?.map((sl) => (
    <SwiperSlide
      key={sl._id}
      className="flex! justify-center! items-center! h-auto"
    >
      <ProductCard
        image={sl.productId?.images?.[0]}
        title={sl.productId?.title}
        priceAfterDiscount={sl.priceAfterDiscount}
        price={sl.price}
        discountPercent={sl.discountPercent}
        id={sl.productId._id}
      />
    </SwiperSlide>
  )) || [];

  return (
    <div className="w-full h-full relative max-w-7xl mx-auto px-2 py-8 sm:px-6 lg:px-8 bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl shadow-xl my-10">
      <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
        🔥 Special Discount Products 🔥
      </h2>
      
      {products.length > 0 && (
        <Swiper
          modules={[Navigation]}
          navigation={true}
          loop={products.length > 3}
          spaceBetween={10}
          slidesPerView={3}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {items}
        </Swiper>
      )}
    </div>
  );
}