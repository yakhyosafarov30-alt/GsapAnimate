"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const testimonials = [
  {
    id: 1,
    name: "Diāna Zimina",
    title: "Owner of EMI Latvia",
    text: `OneZero's efficiency was impressive! They quickly understood our unique position in the nail industry and delivered results that exceeded our expectations.`,
    highlight: "delivered results that exceeded our expectations",
    image: "/assets/glass-man.webp",
  },
  {
    id: 2,
    name: "Michael Brown",
    title: "CEO of CreativeX",
    text: `Their design and development quality amazed us! They brought our vision to life and boosted our conversions.`,
    highlight: "boosted our conversions",
    image: "/assets/woman-anna.webp",
  },
  {
    id: 3,
    name: "Laura Smith",
    title: "Marketing Director",
    text: `Their design and development quality amazed us! They brought our vision to life and boosted our conversions.`,
    highlight: "boosted our conversions",
    image: "/assets/woman-diana.webp",
  },
  {
    id: 4,
    name: "John Carter",
    title: "Founder of VisionLab",
    text: `Their design and development quality amazed us! They brought our vision to life and boosted our conversions.`,
    highlight: "boosted our conversions",
    image: "/assets/woman-anna.webp",
  },
  {
    id: 5,
    name: "Laura Smith",
    title: "Marketing Director",
    text: `Their design and development quality amazed us! They brought our vision to life and boosted our conversions.`,
    highlight: "boosted our conversions",
    image: "/assets/woman-diana.webp",
  },

  {
    id: 6,
    name: "Michael Brown",
    title: "CEO of CreativeX",
    text: `Their design and development quality amazed us! They brought our vision to life and boosted our conversions.`,
    highlight: "boosted our conversions",
    image: "/assets/woman-anna.webp",
  },
  {
    id: 7,
    name: "John Carter",
    title: "Founder of VisionLab",
    text: `Their design and development quality amazed us! They brought our vision to life and boosted our conversions.`,
    highlight: "boosted our conversions",
    image: "/assets/woman-anna.webp",
  },
  {
    id: 8,
    name: "John Carter",
    title: "Founder of VisionLab",
    text: `Their design and development quality amazed us! They brought our vision to life and boosted our conversions.`,
    highlight: "boosted our conversions",
    image: "/assets/woman-anna.webp",
  },
];

export default function TestimonialSlider() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  // Initial fade-in animation
  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  // Animate image + text when slide changes
  useEffect(() => {
    if (imageRef.current && textRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -60, scale: 0.9 },
        { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: "power3.out" }
      );

      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: 60 },
        { opacity: 1, x: 0, duration: 1.2, ease: "power3.out", delay: 0.2 }
      );
    }
  }, [activeIndex]);

  return (
    <section
      ref={containerRef}
      className="w-full bg-black text-white py-24 px-6 lg:px-20 overflow-hidden"
    >
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 6000 }}
        spaceBetween={80}
        slidesPerView={1}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full max-w-7xl mx-auto"
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={t.id}>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-14">
              {/* 🔹 Chap — Rasm + fon */}
              <div
                className="relative w-full lg:w-1/2 flex items-center justify-center"
                ref={index === activeIndex ? imageRef : null}
              >
                <div className="absolute w-[450px] h-[620px]  blur-[60px] opacity-70"></div>
                <div className="relative z-10">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={620}
                    height={620}
                    priority
                    className="rounded-[220px] object-cover shadow-2xl border"
                  />
                </div>
              </div>

              {/* 🔹 O‘ng — matn */}
              <div
                className="w-full lg:w-1/2 text-left max-w-xl"
                ref={index === activeIndex ? textRef : null}
              >
                <p className="text-[2rem] lg:text-[2.6rem] leading-snug text-gray-200 font-light">
                  {t.text.split(t.highlight)[0]}
                  <span className="text-[#b6ff3c] font-semibold">
                    {t.highlight}
                  </span>
                  {t.text.split(t.highlight)[1]}
                </p>

                <p className="mt-10 text-gray-300 text-xl font-medium">
                  {t.name},
                  <br />
                  <span className="text-lg text-gray-400 font-normal">
                    {t.title}
                  </span>
                </p>

                <a
                  href="#"
                  className="text-[#b6ff3c] mt-6 inline-block text-base underline hover:text-lime-400 transition-colors duration-300"
                >
                  View case study
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 🔹 Pastdagi progress chiziqlari */}
      <div className="flex justify-center mt-14 gap-4">
        {testimonials.map((_, i) => (
          <div
            key={i}
            className={`h-[5px] w-20 rounded-full transition-all duration-700 ${
              i === activeIndex ? "bg-[#b6ff3c] scale-110" : "bg-gray-600"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
}
