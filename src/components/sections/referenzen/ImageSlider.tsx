'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

interface ImageSlider {
  imgSrc: string;
  imgAlt: string;
}

interface ImageSliderProps {
  data: ImageSlider[];
}

export default function ImageSlider({ data }: ImageSliderProps) {

  console.log(data)

  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={30}
      loop={true}
      pagination={{
        clickable: true,
      }}
      navigation={true}
      modules={[Pagination, Navigation]}
      className="mySwiper h-full w-full"
    >
      {data.map((i, key) => (
        <SwiperSlide key={key} className='w-full h-full'>
          <Image
              fill
              src={i.imgSrc}
              alt={i.imgAlt}
              className="object-cover rounded-md lg:group-hover:scale-105 transition-transform duration-300 w-full h-full"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}