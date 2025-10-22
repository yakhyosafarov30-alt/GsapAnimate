"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MarketingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".text-wrap");

      items.forEach((wrap) => {
        const text = wrap.querySelector(".text-item");
        const line = wrap.querySelector(".line");

        // Matn scroll paytida kattalashadi va tiniqlashadi
        gsap.fromTo(
          text,
          { scale: 1, opacity: 0.7 },
          {
            scale: 1.25,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: wrap,
              start: "top 80%",
              end: "bottom 40%",
              scrub: true,
            },
          }
        );

        // Chiziq CHAP tomondan silliq chiqadi
        gsap.fromTo(
          line,
          { scaleX: 0, opacity: 1, transformOrigin: "left center" },
          {
            scaleX: 1,
            opacity: 1,
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: {
              trigger: wrap,
              start: "top 80%",
              end: "bottom 40%",
              scrub: true,
            },
          }
        );
      });

      // Pastdagi matn (We don’t just work...) scroll paytida chiqadi
      gsap.fromTo(
        textRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0d0d0d] text-white min-h-screen flex flex-col justify-center items-center text-center overflow-hidden py-24 space-y-28"
    >
      {/* Animatsiyali xizmatlar */}
      {[
        { id: "01", text: "Email Marketing" },
        { id: "02", text: "Performance Marketing" },
        { id: "03", text: "Media Buying" },
        { id: "04", text: "CRO" },
      ].map((item) => (
        <div
          key={item.id}
          className="text-wrap relative cursor-pointer flex flex-col items-center justify-center"
        >
          <span className="absolute -top-6 left-0 text-gray-400 text-xs tracking-wider">
            {item.id}
          </span>

          <h2 className="text-item text-[8vw] font-light leading-none">
            {item.text}
          </h2>

          <div className="line w-full mt-6 h-[5px] bg-lime-400 scale-x-1 origin-left rounded-full"></div>
        </div>
      ))}

      {/* Pastdagi chiqadigan paragraf */}
      <div className="px-6 py-10 md:px-16 md:py-16 bg-[#0b0b0b] w-full">
        <div className="max-w-3xl mx-auto text-center">
          <p
            ref={textRef}
            className="text-gray-200 text-lg md:text-[2.1875rem] leading-relaxed md:leading-snug font-light"
          >
            We don’t just work for you – we’re in this together and you can
            expect fast responses, personal attention, and innovative solutions
            for the ever-changing digital landscape.
          </p>
        </div>
      </div>
    </section>
  );
}
