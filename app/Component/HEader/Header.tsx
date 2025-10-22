"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";

export default function Header() {
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 🔹 Text animatsiyasi
    gsap.fromTo(
      textRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );

    // 🔹 Yashil chiziq animatsiyasi
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1, delay: 0.8, ease: "power3.inOut" }
    );

    // 🔹 Arrow bounce animatsiyasi (cheksiz)
    gsap.to(arrowRef.current, {
      y: 15,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      duration: 1.2,
      delay: 1.5,
    });
  }, []);

  return (
    <section className="bg-[#0e0e0e] mt-10 text-white text-center flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* 🔹 Asosiy sarlavha */}
        <h1
          ref={textRef}
          className="text-[48px] md:text-[82px] font-semibold leading-[1.1] tracking-tight"
        >
          We&apos;re <span className="text-white">OneZero.</span>
          <br />
          We grow your brand <br /> like it&apos;s our own
        </h1>

        {/* 🔹 Yashil chiziq */}
        <div
          ref={lineRef}
          className="mt-8 h-[4px] bg-[#b6ff3c] w-full max-w-[480px] mx-auto origin-left scale-x-0"
        ></div>

        {/* 🔹 Pastdagi matn (description) */}
        <p className="mt-10 text-gray-400 text-lg max-w-2xl mx-auto">
          Guaranteed results for e-commerce businesses built on proven
          strategies, personal approach, and commitment to growth.
        </p>

        {/* 🔹 Tugma */}
        <button className="mt-12 border border-gray-400 text-white px-10 py-3 rounded-full hover:bg-[#b6ff3c] hover:text-black transition duration-300">
          About us
        </button>

        {/* 🔹 Pastga yo‘nalish belgisi */}
        <div ref={arrowRef} className="mt-20 flex justify-center">
          <ChevronDown size={42} className="text-gray-300" />
        </div>
      </div>
    </section>
  );
}
