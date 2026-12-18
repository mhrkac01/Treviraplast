import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";

export default function CardSlider({ slike }) {
  return (
    <div className="mx-auto w-full max-w-xl px-4 sm:px-6">
      <Swiper
        effect="cards"
        grabCursor={true}
        loop={true}
        modules={[EffectCards, Autoplay]}
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="h-72 w-full sm:h-80 md:h-[26rem] lg:h-[28rem]"
      >
        {slike.map((img, idx) => (
          <SwiperSlide
            key={idx}
            className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/50"
          >
            <img
              src={img}
              alt={`Naš rad ${idx + 1}`}
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}