import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Product from './Product';
import productsData from '../data/productsData';

export default function Arrivals() {
  return (
    <div className="arrivals container py-5 text-center">
      <p className="fw-bold text-secondary mb-1">COLLECTION</p>
      <h1 className="mb-4">LATEST ARRIVALS</h1>

      <Swiper
        modules={[Navigation]}
        navigation
        loop={true}
        spaceBetween={20}
        slidesPerView={4}
        breakpoints={{
          0: { slidesPerView: 1 },
          576: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          992: { slidesPerView: 4 },
        }}
        className="px-2"
        
      >
        {productsData.map((product, index) => (
          <SwiperSlide key={index}>
            <Product {...product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
