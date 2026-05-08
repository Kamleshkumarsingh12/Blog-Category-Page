"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import BlogCard from "./BlogCard";
import { Blog } from "./types";

export default function TrendingSlider({ blogs }: { blogs: Blog[] }) {
  return (
    <div className="py-4">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        centeredSlides={true}
        spaceBetween={24}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <BlogCard blog={blog} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}