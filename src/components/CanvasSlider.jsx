import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const CanvasSlider = ({ title, subtitle, images }) => {
  return (
    <div className="canvas-section">
      {/* CENTER TEXT */}
      <h2>{title}</h2>
      <p>{subtitle}</p>

      {/* SLIDER */}
      <Swiper
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        modules={[Autoplay]}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt="canvas" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CanvasSlider;
