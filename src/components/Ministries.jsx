import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import './Ministries.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

// Import local images
import gardenImg from '../assets/ministry_garden.png';
import teachImg from '../assets/ministry_teach.png';
import smileImg from '../assets/ministry_smile.png';

const Ministries = () => {
  const staff = [
    {
      name: "EMILY JOHNSON",
      role: "Youth Ministry Leader, Resurrection Baptist Church",
      image: gardenImg
    },
    {
      name: "MICHAEL SMITH",
      role: "Outreach Coordinator, Resurrection Baptist Church",
      image: smileImg
    },
    {
      name: "SARAH BROWN",
      role: "Education Program Director, Resurrection Baptist Church",
      image: teachImg
    }
  ];

  return (
    <div className="ministries-container">
      <div className="title-container">
        <h1 className="ministries-title">MINISTRIES</h1>
      </div>
      
      <div className="more-button-container">
        <button className="more-button">For More-&gt;</button>
      </div>

      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        initialSlide={1} // Start with the middle slide
        coverflowEffect={{
          rotate: 30,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false, // Shadows can look messy with transparent cards, disabling for clean look
        }}
        pagination={{ clickable: true }}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        {staff.map((person, index) => (
          <SwiperSlide key={index}>
            <div className="card">
              <h2 className="card-name">{person.name}</h2>
              <div className="card-image-container">
                <img src={person.image} alt={person.name} className="card-image" />
              </div>
              <p className="card-role">{person.role}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Ministries;
