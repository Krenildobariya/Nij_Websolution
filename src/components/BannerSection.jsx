import React, { useState, useEffect } from "react";
import { FaLongArrowAltUp } from "react-icons/fa";
import { FaLongArrowAltDown } from "react-icons/fa";
import "./BannerSection.css";

import { FaArrowRightLong } from "react-icons/fa6";

const BannerSection = () => {
  const [bgImage, setBgImage] = useState(
    "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_bg.png"
  );
  const [imgImage, setImgImage] = useState(
    "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_img.png"
  );
  const images = [
    {
      bg: "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_bg.png",
      img: "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_img.png",
    },
    {
      bg: "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_bg_2.png",
      img: "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_img.png",
    },
    {
      bg: "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_bg_3.png",
      img: "https://www.nijwebsolution.com/public/front/assets/img/banner/h9_banner_img.png",
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!document.hasFocus()) return;
      const nextIndex = (currentIndex + 1) % images.length;
      setCurrentIndex(nextIndex);
      setBgImage(images[nextIndex].bg);
      setImgImage(images[nextIndex].img);
    }, 2000);
    return () => clearInterval(interval);
  }, [currentIndex, images]);

  const handleUpClick = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(nextIndex);
    setBgImage(images[nextIndex].bg);
    setImgImage(images[nextIndex].img);
  };

  const handleDownClick = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(prevIndex);
    setBgImage(images[prevIndex].bg);
    setImgImage(images[prevIndex].img);
  };

  return (
    <div
      className="banner"
      style={{ backgroundImage: `url(${bgImage})`, scrollBehavior: "smooth" }}
    >
      <div className="hero">
        <div className="content">
          <h1 className="text-4xl font-bold text-green-400">
            Building Reliable
          </h1>
          <h1 className="font-bold1">.</h1>
          <p className="text-lg mt-4 text-gray-300">
            Expertise In Mobile App Development, Web Development, Ecommerce,
            <br />
            Digital Marketing, And More.
          </p>
          <div className="hero-btn">
            <button className="mt-6 bg-green-500 text-white px-4 py-2 rounded">
              LET'S DISCUSS YOUR PROJECT <FaArrowRightLong />
            </button>
          </div>
        </div>
        <img src={imgImage} alt="Banner" className="banner-img" />
        <div className="scroll-btn">
          <span onClick={handleUpClick} className="up-btn">
            <FaLongArrowAltUp />
          </span>
          <span onClick={handleDownClick} className="down-btn">
            <FaLongArrowAltDown />
          </span>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;