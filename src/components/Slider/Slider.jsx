import React from 'react'
import './slider.css'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";



export default function Slider() {

    const slides = [
    {
      img: "https://images.igdb.com/igdb/image/upload/t_original/co1wyy.jpg",
      title: "Red Dead Redemption II",
      text: "Estados Unidos, 1899. O fim da era do velho oeste começou, e as autoridades estão caçando as últimas gangues de fora da lei que restam. Os que não se rendem, nem sucumbem, são mortos.",
      button: "COMPRE AGORA",
    },
    {
      img: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
      title: "GTA V",
      text: "Estados Unidos, 1899. O fim da era do velho oeste começou, e as autoridades estão caçando as últimas gangues de fora da lei que restam. Os que não se rendem, nem sucumbem, são mortos.",
      button: "JOGUE AGORA",
    },
    {
      img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
      title: "Red Dead Online",
      text: "Estados Unidos, 1899. O fim da era do velho oeste começou, e as autoridades estão caçando as últimas gangues de fora da lei que restam. Os que não se rendem, nem sucumbem, são mortos.",
      button: "ENTRAR",
    },
  ];

    return (
    <div className="slider-container">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        loop
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="slide"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              <div className="slide-text">
                <h2>{slide.title}</h2>
                <p>{slide.text}</p>
                <button>{slide.button}</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
