"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import type { ReactNode } from "react";

export function AttorneySlider({
  slides,
  previous,
  next,
}: {
  slides: { key: string; card: ReactNode }[];
  previous: string;
  next: string;
}) {
  return (
    <div className="attorney-slider">
      <Swiper
        modules={[A11y, Keyboard, Navigation, Pagination]}
        keyboard={{ enabled: true }}
        navigation={{ prevEl: ".attorney-prev", nextEl: ".attorney-next" }}
        pagination={{ clickable: true, el: ".attorney-pagination" }}
        className="attorney-swiper"
        spaceBetween={24}
        slidesPerView={1.1}
        speed={700}
        breakpoints={{
          600: { slidesPerView: 2 },
          960: { slidesPerView: 3 },
          1240: { slidesPerView: 4 },
        }}
      >
        {slides.map(({ key, card }) => (
          <SwiperSlide key={key}>{card}</SwiperSlide>
        ))}
      </Swiper>
      <div className="slider-controls">
        <div className="attorney-pagination" />
        <div className="slider-arrows">
          <button type="button" className="icon-button attorney-prev" aria-label={previous}>
            <ArrowLeft size={17} strokeWidth={1.6} />
          </button>
          <button type="button" className="icon-button attorney-next" aria-label={next}>
            <ArrowRight size={17} strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );
}
