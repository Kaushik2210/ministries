import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

// Import local images
import gardenImg from "../assets/ministry_garden.png";
import teachImg from "../assets/ministry_teach.png";
import smileImg from "../assets/ministry_smile.png";

const Ministries = () => {
  const staff = [
    {
      name: "EMILY JOHNSON",
      role: "Youth Ministry Leader, Resurrection Baptist Church",
      image: gardenImg,
    },
    {
      name: "MICHAEL SMITH",
      role: "Outreach Coordinator, Resurrection Baptist Church",
      image: smileImg,
    },
    {
      name: "SARAH BROWN",
      role: "Education Program Director, Resurrection Baptist Church",
      image: teachImg,
    },
  ];

  return (
    <div className="min-h-screen bg-primary py-20 px-4 flex flex-col items-center justify-center relative overflow-hidden font-sans">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl flex flex-col items-center z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          <h1 className="font-bevan text-5xl md:text-7xl text-accent uppercase tracking-widest drop-shadow-sm mb-4">
            Ministries
          </h1>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full opacity-80" />
        </div>

        {/* Swiper Container */}
        <div className="w-full relative mb-16">
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            initialSlide={1}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2.5,
              slideShadows: false,
            }}
            pagination={{ clickable: true, dynamicBullets: true }}
            modules={[EffectCoverflow, Pagination]}
            className="w-full py-12"
            breakpoints={{
              320: {
                slidesPerView: 1.2,
                spaceBetween: 20
              },
              640: {
                slidesPerView: "auto",
                spaceBetween: 30
              }
            }}
          >
            {staff.map((person, index) => (
              <SwiperSlide key={index} className="!w-[300px] md:!w-[380px] !h-auto">
                <div className="group relative h-full bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-6 transition-all duration-500 hover:bg-white/20 hover:shadow-2xl hover:-translate-y-2 flex flex-col items-center text-center">
                  
                  {/* Image Container */}
                  <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-lg relative group-hover:shadow-xl transition-all duration-500">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col items-center">
                    <h2 className="font-bevan text-2xl text-secondary mb-3 tracking-wide group-hover:text-accent transition-colors duration-300">
                      {person.name}
                    </h2>
                    <p className="font-sans text-secondary/80 text-sm md:text-base font-medium leading-relaxed max-w-[90%]">
                      {person.role}
                    </p>
                  </div>

                  {/* Decorative corner */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-accent/30 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-accent/30 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center w-full z-10">
          <button className="group relative px-8 py-3 bg-secondary text-primary font-bold text-lg rounded-full shadow-lg overflow-hidden transition-all hover:shadow-secondary/30 hover:shadow-2xl hover:-translate-y-1">
            <span className="relative z-10 flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
              EXPLORE MORE
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Ministries;
