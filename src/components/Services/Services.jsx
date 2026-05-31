import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./Services.css";

export default function Services() {
  return (
    <div className="carousel-box">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={5}
        spaceBetween={15}
        loop={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={4000}
        breakpoints={{
          320: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
        }}
      >
        <SwiperSlide><img src="/imgs/Group.png" alt="Versace" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Vector.png" alt="Zara" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Vector (1).png" alt="Gucci" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Group (1).png" alt="Prada" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Vector (2).png" alt="Calvin Klein" /></SwiperSlide>
        
        <SwiperSlide><img src="/imgs/Group.png" alt="Versace" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Vector.png" alt="Zara" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Vector (1).png" alt="Gucci" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Group (1).png" alt="Prada" /></SwiperSlide>
        <SwiperSlide><img src="/imgs/Vector (2).png" alt="Calvin Klein" /></SwiperSlide>
      </Swiper>
    </div>
  )
}
