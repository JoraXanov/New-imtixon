import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "./products.css";

const mahsulotlar = [
  {
    id: 1,
    nomi: "Qora Futbolka",
    rasm: "/imgs/Frame 32.png",
    narx: 120,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.5,
  },
  {
    id: 2,
    nomi: "Jinsi Shim",
    rasm: "/imgs/Frame 32 (1).png",
    narx: 240,
    eskiNarx: 260,
    chegirma: null,
    reyting: 3.5,
  },
  {
    id: 3,
    nomi: "Ko'ylak",
    rasm: "/imgs/Frame 33 (1).png",
    narx: 180,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.5,
  },
  {
    id: 4,
    nomi: "Sport Futbolka",
    rasm: "/imgs/Frame 34.png",
    narx: 130,
    eskiNarx: 160,
    chegirma: -30,
    reyting: 4.5,
  },
];

const sotilganlar = [
  {
    id: 5,
    nomi: "Vertical Striped Shirt",
    rasm: "/imgs/Frame 32.png",
    narx: 212,
    eskiNarx: 232,
    chegirma: -20,
    reyting: 5.0,
  },
  {
    id: 6,
    nomi: "Courage Graphic T-shirt",
    rasm: "/imgs/Frame 32 (1).png",
    narx: 145,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.0,
  },
  {
    id: 7,
    nomi: "Loose Fit Bermuda Shorts",
    rasm: "/imgs/Frame 33 (1).png",
    narx: 80,
    eskiNarx: null,
    chegirma: null,
    reyting: 3.0,
  },
  {
    id: 8,
    nomi: "Faded Skinny Jeans",
    rasm: "/imgs/Frame 34.png",
    narx: 210,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.5,
  },
];

function Yulduzlar({ reyting }) {
  return (
    <p className="yulduz">
      {"⭐".repeat(Math.floor(reyting))} {reyting}/5
    </p>
  );
}

function MahsulotKarta({ item }) {
  return (
    <Link to={`/product/${item.id}`} className="karta_link">
      <div className="karta">
        <img src={item.rasm} alt={item.nomi} className="karta_rasm" />
        <h3>{item.nomi}</h3>
        <Yulduzlar reyting={item.reyting} />
        <div className="narx_qator">
          <h2>${item.narx}</h2>
        </div>
      </div>
    </Link>
  );
}

function Mahsulotlar() {
  return (
    <div className="mahsulotlar">
      <h1 className="sarlavha">NEW ARRIVALS</h1>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={4}
        spaceBetween={20}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
      >
        {mahsulotlar.map((item) => (
          <SwiperSlide key={item.id}>
            <MahsulotKarta item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="korishbarchasi">
        <Link to="/shop" className="korishbarchasi_btn">View All</Link>
      </div>

      <h1 className="sarlavha">TOP SELLING</h1>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={3}
        spaceBetween={20}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
      >
        {sotilganlar.map((item) => (
          <SwiperSlide key={item.id}>
            <MahsulotKarta item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="korishbarchasi">
        <Link to="/shop" className="korishbarchasi_btn">View All</Link>
      </div>
    </div>
  );
}

export default Mahsulotlar;
