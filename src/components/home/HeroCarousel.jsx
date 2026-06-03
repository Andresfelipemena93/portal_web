import { Swiper, SwiperSlide } from "swiper/react";
import banners from "../../data/banners";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
const slides = banners;

export default function HeroCarousel() {
  <Swiper
  modules={[Autoplay, Pagination]}
  autoplay={{
    delay: 5000,
  }}
  pagination={{
    clickable: true,
  }}
  loop={true}
></Swiper>
  return (
    <Swiper>

      {slides.map((slide, index) => (

        <SwiperSlide key={index}>

          <div
            className="h-screen bg-cover bg-center flex items-center justify-center relative"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >

            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 text-center text-white px-4">

              <h1 className="text-5xl md:text-7xl font-bold max-w-4xl">
                {slide.title}
              </h1>

            </div>

          </div>

        </SwiperSlide>

      ))}

    </Swiper>
  );
}