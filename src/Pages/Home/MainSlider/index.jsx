import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

import FetchData from "../../../Utils/FetchDta";
import MainSkeleton from "./MainSkeleton";

export default function MainSlider() {
  const [slider, setSlider] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    (
    async () => {
      const result = await FetchData("sliders?path=home&limit=20&page=1");

      if (result?.success) {
        setSlider(result.data);
      }
    }
  )()
  }, []);

  const items = slider?.map(sl => (
    <SwiperSlide className='w-full h-full' key={sl._id}  >
      <img src={import.meta.env.VITE_BASE_FILE + sl.image} alt={sl.title} className='w-full h-full object-cover' /> {/* Added object-cover */}
    </SwiperSlide>
  )) || []; 
  if(slider.length==0)return <MainSkeleton/>

  return (
    <section className="w-full bg-white py-6">
      <div className="w-[95%] md:w-[92%] lg:w-[90%] mx-auto">
       <h2>main slider</h2>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={10}
          slidesPerView={1}
          loop={true}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          className="rounded-2xl overflow-hidden shadow-md"
        >
          {items}
        </Swiper>

      </div>
    </section>
  );
}
