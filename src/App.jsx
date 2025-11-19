import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./App.css";
import "./button.css";

function App() {
  return (
<>
  <div className="curved-slider">

  <Swiper
  navigation
  slidesPerView={3}
  centeredSlides={true}
  loop={true}
  spaceBetween={-60}
  modules={[Navigation]}
>

        <SwiperSlide>
          <img
            src="/bottle.jpeg"
            style={{
              height: "510px",
              width: "430px",
              display: "block",
            }}
            alt=""
          />
        </SwiperSlide>

        <SwiperSlide> <img
            src="/Cups.jpeg"
            style={{
              height: "510px",
              width: "430px",
              display: "block",
            }}
            alt=""
          /></SwiperSlide>
        <SwiperSlide> <img
            src="/flower.jpeg"
            style={{
              height: "510px",
              width: "430px",
              display: "block",
            }}
            alt=""
          /></SwiperSlide>
        <SwiperSlide> <img
            src="/rocks.jpeg"
            style={{
              height: "510px",
              width: "430px",
              display: "block",
            }}
            alt=""
          /></SwiperSlide>
        <SwiperSlide> <img
            src="/rose.jpeg"
            style={{
              height: "510px",
              width: "430px",
              display: "block",
            }}
            alt=""
          /></SwiperSlide>
        <SwiperSlide> <img
            src="/tea.jpeg"
            style={{
              height: "510px",
              width: "430px",
              display: "block",
            }}
            alt=""
          /></SwiperSlide>
        <SwiperSlide> <img
            src="/yellow.jpeg"
            style={{
              height: "510px",
              width: "430px",
              display: "block",
            }}
            alt=""
          /></SwiperSlide>
      </Swiper>
      </div>

    </>
  );
}

export default App;
