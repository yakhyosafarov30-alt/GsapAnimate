"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: onFinish,
    });

    // Matn chiqishi
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1 }
    );

    // Chiziq chiqishi
    tl.fromTo(
      lineRef.current,
      { scaleX: 0, transformOrigin: "left" },
      { scaleX: 1, duration: 1 },
      "-=0.4"
    );

    // Butun ekran yo‘qoladi
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      delay: 0.6,
      pointerEvents: "none",
    });
  }, [onFinish]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center text-white z-[99999]"
    >
      <h1
        ref={textRef}
        className="text-6xl md:text-7xl font-bold text-lime-400 tracking-widest"
      >
        IO
      </h1>
      <div className="mt-6 w-40 h-[4px] bg-gray-700 rounded-full overflow-hidden">
        <div
          ref={lineRef}
          className="h-full bg-lime-400 w-full scale-x-0 origin-left"
        ></div>
      </div>
    </div>
  );
}
