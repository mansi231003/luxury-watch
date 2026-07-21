import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import WatchCanvas from './WatchCanvas';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './CartierSlider.css';

const slides = [
  {
    id: 1,
    title: "WATCHES & WONDERS",
    subtitle: "WATCHMAKER OF SHAPES, MASTER OF CRAFTS",
    modelPath: "/models/watch1.glb" // 👈 Path to 1st watch model
  },
  {
    id: 2,
    title: "TAILORED CRAFTS SERVING ONE FORM",
    subtitle: "",
    modelPath: "/models/watch2.glb" // 👈 Path to 2nd watch model
  },
  {
    id: 3,
    title: "THE EYE OF THE JEWELLER",
    subtitle: "",
    watchColor: "#b76e79",
    modelPath: "/models/watch1.glb" // 👈 Path to 3rd watch model
  }
];

export default function CartierSlider() {
  return (
    <div className="cartier-container">
      {/* <header className="cartier-header">
        <button className="sound-btn">SOUND</button>
        <h1 className="logo">Cartier</h1>
      </header> */}

      <Swiper
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        effect={'fade'}
        fadeEffect={{ crossFade: true }}
        speed={1000}
        loop={true}
        preventClicks={false}
        preventClicksPropagation={false}
        touchStartPreventDefault={false}
        touchEventsTarget="container"
        simulateTouch={true}
        allowTouchMove={true}
        pagination={{ clickable: true }}
        navigation={true}
        className="mySwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {/* <div className="slide-content"> */}

              <div className="text-overlay">
                <h2 className="slide-title">{slide.title}</h2>
                {slide.subtitle && <p className="slide-subtitle">{slide.subtitle}</p>}
              <WatchCanvas modelPath={slide.modelPath} />
<div className='explore'>Explore</div>
              </div>
            {/* </div> */}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}