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
        // اگر path داخلی است، از navigate استفاده کن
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
      {/* Overlay با عنوان */}
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
        <h2 className="text-white text-2xl font-bold">{sl.title}</h2>
      </div>
    </a>
  </SwiperSlide>
));

  if (sliders.length === 0) return <MainSkeleton />;

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={10}
      slidesPerView={1}
      loop={sliders.length > 2}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      navigation={true}
      className="w-[90%] h-[70vh] mx-auto rounded-2xl my-4 overflow-hidden"
    >
      {items}
    </Swiper>
  );
}