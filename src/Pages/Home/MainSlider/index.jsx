import { useEffect, useState } from 'react';
import FetchData from '../../../Utils/FetchData';
import { useNavigate } from 'react-router-dom';

import { SwiperSlide, Swiper } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import MainSkeleton from './MainSkeleton';

export default function MainSlider() {
  const [sliders, setSlider] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const result = await FetchData('sliders?limit=20&page=1');
      setSlider(result.data || []);
    })();
  }, []);

  const items = sliders.map(sl => (
    <SwiperSlide key={sl._id} className="w-full h-full">
      <a
        href={sl.href || sl.path || '#'}
        target={sl.href ? '_blank' : undefined}
        rel={sl.href ? 'noopener noreferrer' : undefined}
        onClick={(e) => {
          if (sl.path && sl.path.startsWith('/')) {
            e.preventDefault();
            navigate(sl.path);
          }
        }}
        className="block w-full h-full relative"
      >
        <img
          src={import.meta.env.VITE_BASE_FILE + sl.image}
          alt={sl.title}
          className="w-full h-full object-cover"
        />
        {/* پوشش تیره با عنوان راست‌چین
        <div dir="rtl" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end justify-end p-5 sm:p-8">
          <h2 className="text-white text-lg sm:text-2xl font-bold text-right drop-shadow-md">
            {sl.title}
          </h2>
        </div> */}
      </a>
    </SwiperSlide>
  ));

  if (sliders.length === 0) return <MainSkeleton />;

  return (
    <div dir="rtl" className="w-full px-2 sm:px-4 pt-4">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        dir="rtl"
        spaceBetween={10}
        slidesPerView={1}
        loop={sliders.length > 2}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        className="w-full sm:w-[95%] h-[45vh] sm:h-[60vh] lg:h-[70vh] mx-auto rounded-2xl overflow-hidden shadow-lg"
      >
        {items}
      </Swiper>
    </div>
  );
}