import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./productDetail.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const barcha_mahsulotlar = [
  {
    id: 1,
    nomi: "Qora Futbolka",
    rasm: "/imgs/Frame 32.png",
    rasmlar: [
      "/imgs/Frame 32.png",
      "/imgs/Frame 32.png",
      "/imgs/Frame 32.png",
    ],
    narx: 120,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.5,
    tavsif: "Bu grafik futbolka har qanday munosabat uchun mukammal. Yumshoq va nafas oladigan matodan tayyorlangan, u oliy darajadagi qulaylik va uslubni taqdim etadi.",
    ranglar: ["#3d3d3d", "#1a5276", "#1e8449"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
  {
    id: 2,
    nomi: "Jinsi Shim",
    rasm: "/imgs/Frame 32 (1).png",
    rasmlar: [
      "/imgs/Frame 32 (1).png",
      "/imgs/Frame 32 (1).png",
      "/imgs/Frame 32 (1).png",
    ],
    narx: 240,
    eskiNarx: 260,
    chegirma: null,
    reyting: 3.5,
    tavsif: "Zamonaviy ko'rinishga ega skinny fit jinsi shim. Har kuni kiyish uchun qulay.",
    ranglar: ["#1a5276", "#2c3e50"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
  {
    id: 3,
    nomi: "Ko'ylak",
    rasm: "/imgs/Frame 33 (1).png",
    rasmlar: [
      "/imgs/Frame 33 (1).png",
      "/imgs/Frame 33 (1).png",
    ],
    narx: 180,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.5,
    tavsif: "Katak naqshli ko'ylak. Klassik va zamonaviy uslubni birlashtiradi.",
    ranglar: ["#922b21", "#1a5276"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
  {
    id: 4,
    nomi: "Sport Futbolka",
    rasm: "/imgs/Frame 34.png",
    rasmlar: [
      "/imgs/Frame 34.png",
      "/imgs/Frame 34.png",
    ],
    narx: 130,
    eskiNarx: 160,
    chegirma: -30,
    reyting: 4.5,
    tavsif: "Sport uchun maxsus futbolka. Qulay va chidamli material.",
    ranglar: ["#e74c3c", "#2c3e50"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
  {
    id: 5,
    nomi: "Vertical Striped Shirt",
    rasm: "/imgs/Frame 32.png",
    rasmlar: ["/imgs/Frame 32.png"],
    narx: 212,
    eskiNarx: 232,
    chegirma: -20,
    reyting: 5.0,
    tavsif: "Vertikal chiziqli ko'ylak. Uzun bo'y ko'rsatadi.",
    ranglar: ["#1e8449", "#2c3e50"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
  {
    id: 6,
    nomi: "Courage Graphic T-shirt",
    rasm: "/imgs/Frame 32 (1).png",
    rasmlar: ["/imgs/Frame 32 (1).png"],
    narx: 145,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.0,
    tavsif: "Jasorat mavzusidagi grafik futbolka. Ko'chada kiyish uchun ideal.",
    ranglar: ["#e67e22", "#2c3e50"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
  {
    id: 7,
    nomi: "Loose Fit Bermuda Shorts",
    rasm: "/imgs/Frame 33 (1).png",
    rasmlar: ["/imgs/Frame 33 (1).png"],
    narx: 80,
    eskiNarx: null,
    chegirma: null,
    reyting: 3.0,
    tavsif: "Keng qirqimli bermuda shim. Yozda kiyish uchun qulay.",
    ranglar: ["#85929e", "#1a5276"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
  {
    id: 8,
    nomi: "Faded Skinny Jeans",
    rasm: "/imgs/Frame 34.png",
    rasmlar: ["/imgs/Frame 34.png"],
    narx: 210,
    eskiNarx: null,
    chegirma: null,
    reyting: 4.5,
    tavsif: "Yuvilgan effektli skinny jins. Zamonaviy ko'rinish uchun.",
    ranglar: ["#2c3e50", "#85929e"],
    olchamlar: ["Small", "Medium", "Large", "X-Large"],
  },
];


function ProductDetail() {
  const { id } = useParams();
  const mahsulot = barcha_mahsulotlar.find((m) => m.id === Number(id));

  const [tanlanganRang, setTanlanganRang] = useState(0);
  const [tanlanganOlcham, setTanlanganOlcham] = useState("Large");
  const [miqdor, setMiqdor] = useState(1);
  const [asosiyRasm, setAsosiyRasm] = useState(0);

  if (!mahsulot) {
    return (
      <div className="topilmadi">
        <h2>Mahsulot topilmadi</h2>
        <Link to="/">Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  return (
    <div className="detail_wrapper">


      <div className="detail_asosiy">
        <div className="detail_rasmlar">
          <div className="kichik_rasmlar">
            {mahsulot.rasmlar.map((r, i) => (
              <img
                key={i}
                src={r}
                alt={mahsulot.nomi}
                className={`kichik_rasm ${asosiyRasm === i ? "aktiv" : ""}`}
                onClick={() => setAsosiyRasm(i)}
              />
            ))}
          </div>
          <div className="katta_rasm_container">
            <img
              src={mahsulot.rasmlar[asosiyRasm]}
              alt={mahsulot.nomi}
              className="katta_rasm"
            />
          </div>
        </div>

        <div className="detail_malumot">
          <h1 className="detail_nomi">{mahsulot.nomi.toUpperCase()}</h1>

          <div className="detail_reyting">
            {"⭐".repeat(Math.floor(mahsulot.reyting))}{" "}
            <span>{mahsulot.reyting}/5</span>
          </div>

          <div className="detail_narx_qator">
            <span className="detail_narx">${mahsulot.narx}</span>
            {mahsulot.eskiNarx && (
              <span className="detail_eski_narx">${mahsulot.eskiNarx}</span>
            )}
            {mahsulot.chegirma && (
              <span className="detail_chegirma">{mahsulot.chegirma}%</span>
            )}
          </div>

          <p className="detail_tavsif">{mahsulot.tavsif}</p>




          <div className="tanlash_blok">
            <p className="tanlash_nom">Select Colors</p>
            <div className="ranglar">
              {mahsulot.ranglar.map((rang, i) => (
                <button
                  key={i}
                  className={`rang_btn ${tanlanganRang === i ? "tanlangan" : ""}`}
                  style={{ backgroundColor: rang }}
                  onClick={() => setTanlanganRang(i)}
                />
              ))}
            </div>
          </div>



          <div className="tanlash_blok">
            <p className="tanlash_nom">Choose Size</p>
            <div className="olchamlar">
              {mahsulot.olchamlar.map((o) => (
                <button
                  key={o}
                  className={`olcham_btn ${tanlanganOlcham === o ? "tanlangan_olcham" : ""}`}
                  onClick={() => setTanlanganOlcham(o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>



          <div className="savat_qator">
            <div className="miqdor_blok">
              <button onClick={() => setMiqdor((m) => Math.max(1, m - 1))}>−</button>
              <span>{miqdor}</span>
              <button onClick={() => setMiqdor((m) => m + 1)}>+</button>
            </div>
            <button className="savat_btn">Add to Cart</button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 60 }}>
        <h2 style={{ textAlign: "center", fontSize: 32, fontWeight: 800, marginBottom: 30 }}>YOU MIGHT ALSO LIKE</h2>
        <Swiper
          modules={[Autoplay]}
          slidesPerView={4}
          spaceBetween={20}
          autoplay={{ delay: 2500 }}
          loop={true}
        >
          {barcha_mahsulotlar.slice(0, 4).map((item) => (
            <SwiperSlide key={item.id}>
              <Link to={`/product/${item.id}`} className="karta_link" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ cursor: 'pointer' }}>
                  <img src={item.rasm} alt={item.nomi} style={{ width: '100%', height: 320, objectFit: 'contain', marginBottom: 10 }} />
                  <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 5px' }}>{item.nomi}</h3>
                  <p style={{ fontSize: 14, color: '#555', margin: '0 0 5px' }}>{"⭐".repeat(Math.floor(item.reyting))} {item.reyting}/5</p>
                  <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>${item.narx}</h2>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  );
}

export default ProductDetail;
