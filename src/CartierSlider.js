import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Pagination, Autoplay } from 'swiper/modules';
import WatchCanvas from './WatchCanvas';

import 'swiper/css';
import 'swiper/css/effect-fade';
// import 'swiper/css/navigation';np
import 'swiper/css/pagination';
import './CartierSlider.css';

const slides = [
  {
    id: 1,
    title: "THE EYE OF THE JEWELLER",
    modelPath: "/models/watch1.glb",
    bg: "/models/bg1.jpg",
    scale:0.8
  },
  {
    id: 2,
    title: "SHAPING MOVEMENT",
    modelPath: "/models/watch2.glb",
    bg: "/models/bg2.jpg",
    scale:1.2
  },
  {
    id: 3,
    title: "TAILORED CRAFTS SERVING FROM ONE",
    modelPath: "/models/watch1.glb",
    bg: "/models/bg1.jpg",
    scale:0.8
  }
];

export default function CartierSlider() {
  return (
    <div className="cartier-container">
      <Swiper
        modules={[EffectFade, Pagination, Autoplay]}
        effect={'fade'}
        fadeEffect={{ crossFade: true }}
        speed={1000}
        loop={true}
        pagination={{ clickable: true }}
        className="mySwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="slide-bg"
              style={{ backgroundImage: `url(${slide.bg})`, }}>
              <div className="text-overlay">
                <h2 className="slide-title">{slide.title}</h2>
                <WatchCanvas modelPath={slide.modelPath} scale={slide.scale} />
                <div className='explore'>Explore</div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}