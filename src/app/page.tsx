"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/autoplay";

import Header from "@/components/Header";
import HeroSlide from "@/components/HeroSlide";
import CategoryCarousel from "@/components/CategoryCarousel";
import ItemSlide from "@/components/ItemSlide";
import menuData from "@/data/menu.json";

export default function Home() {
  const items = menuData.items;

  return (
    <main className="w-screen h-screen overflow-hidden bg-[#0f0f0f] relative">
      <Header />

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        speed={1500} // Smooth slow fade between slides
        autoplay={{
          delay: 6000, // 6 seconds per slide
          disableOnInteraction: false,
        }}
        loop={true}
        allowTouchMove={false} // Disable touch interactions for TV display
        className="w-full h-full"
      >
        {/* 1. Hero Slide */}
        <SwiperSlide>
          <HeroSlide />
        </SwiperSlide>

        {/* 2. Categories Slide */}
        <SwiperSlide>
          <CategoryCarousel />
        </SwiperSlide>

        {/* 3. Item Highlight Slides */}
        {items.map((item, index) => (
          <SwiperSlide key={`${item.id}-${index}`}>
            <ItemSlide item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </main>
  );
}
