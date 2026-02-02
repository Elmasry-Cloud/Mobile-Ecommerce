import React, { useEffect, useState } from "react";
import "./MainSlider.modules.css";
import Slider from "react-slick";

import Image1 from "../../assets/img (1).jpg";
import Image2 from "../../assets/img (2).jpg";
import Image3 from "../../assets/img (3).jpg";
import Image4 from "../../assets/img (4).png";

export default function MainSlider() {
  const [first, setfirst] = useState();

  let images = [Image1, Image2, Image3, Image4];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    autoplay: true,
    slidesToScroll: 1,
  };
  useEffect(() => {}, []);

  return (
    <>
      <div className="slider-container mb-20">
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index}>
              <div className="flex items-center justify-between flex-col md:flex-row gap-5 bg-slider p-12">
                <div className="info w-full md:w-2/5 order-1">
                  <p className="text-sm capitalize">introducing the new</p>
                  <span className="main text-3xl font-bold my-4 block">
                    Phones <br /> & <br /> Accessories
                  </span>
                  <button className="btn">Shop Now</button>
                </div>
                <div className="image md:w-2/5 md:order-2">
                  <img src={img} alt="" className=" rounded-2xl" />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
}
