import React from 'react'
import "./Navbox.css"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";

import { Autoplay } from "swiper/modules";

function Navbox() {
  return (
    <div>
      <div className='nav-contaner'>
        <div className="nav-box">
          <div className="nav-h1" data-aos="fade-down-right">
            <h1>FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE</h1>
            <p>
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>

          </div>

          <div className="nav-btn" data-aos="zoom-in" data-aos-delay="300">
            <button>
              Shop Now
            </button>
          </div>

          <div className="nav-toq" data-aos="fade-up" data-aos-delay="200">
            <div className="nav-som">
              <h1>200+</h1>
              <p>
                International Brands
              </p>
            </div>
            <div className="nav-som">
              <h1>
                2,000+
              </h1>
              <p>
                High-Quality Products
              </p>
            </div>
            <div className="nav-som">
              <h1>
                30,000+
              </h1>
              <p>
                Happy Customers
              </p>
            </div>
          </div>
        </div>
        <div className="nav-img" data-aos="fade-down-left">
          <img width={540} src="/imgs/Gemini_Generated_Image_iin05wiin05wiin0.png" alt="bu yerda rasm bor" />
        </div>




      </div>


    </div>
  )
}

export default Navbox
