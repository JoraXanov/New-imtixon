import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./Mijozlar.css";

const mijozlarFikri = [
  { ism: "Sarah M.", fikr: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations." },
  { ism: "Alex K.", fikr: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions." },
  { ism: "James L.", fikr: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends." },
  { ism: "Dilshod B.", fikr: "The selection of clothes is not only diverse but also on-point with the latest trends. I highly recommend Shop.co to anyone looking for stylish clothes." },
  { ism: "Madina T.", fikr: "I am very happy with my purchase. The clothes fit perfectly and the quality is amazing. I will definitely be shopping here again." }
];

function Mijozlar() {
  return (
    <div className="mijozlar-qutisi">
      <h1 className="mijozlar-sarlavha">OUR HAPPY CUSTOMERS</h1>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={3}
        spaceBetween={20}
        autoplay={{ delay: 3000 }}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {mijozlarFikri.map((m, i) => (
          <SwiperSlide key={i}>
            <div className="mijoz-karta">
              <h3 className="mijoz-ism">{m.ism} <span className="tasdiq-belgi">✔</span></h3>
              <p className="mijoz-matn">"{m.fikr}"</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Mijozlar;
