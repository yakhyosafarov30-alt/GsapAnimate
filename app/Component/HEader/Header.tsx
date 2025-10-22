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
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // 🔹 Yashil chiziq animatsiyasi
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.2, delay: 0.8, ease: "power3.inOut" }
    );

    // 🔹 Arrow bounce animatsiyasi (infinite)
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
    <section className="bg-[#0d0d0d] text-white text-center py-32 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h1
          ref={textRef}
          className="text-[48px] md:text-[72px] font-semibold leading-tight"
        >
          We&apos;re <span className="text-white">OneZero.</span>
          <br />
          We grow your brand <br /> like it&apos;s our own
        </h1>

        {/* Green underline */}
        <div
          ref={lineRef}
          className="mt-6 h-[4px] bg-lime-400 w-full origin-left scale-x-0"
        ></div>

        {/* Tagline */}
        <p className="mt-8 text-gray-400 text-lg max-w-2xl mx-auto">
          Guaranteed results for e-commerce businesses built on proven
          strategies, personal approach, and commitment to growth.
        </p>

        {/* Button */}
        <button className="mt-10 border border-gray-300 text-white px-8 py-3 rounded-full hover:bg-lime-400 hover:text-black transition">
          About us
        </button>

        {/* Down arrow */}
        <div ref={arrowRef} className="mt-20 flex justify-center">
          <ChevronDown size={40} className="text-gray-300" />
        </div>
      </div>
    </section>
  );
}
