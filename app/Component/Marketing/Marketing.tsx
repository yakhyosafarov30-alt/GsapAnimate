"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Case {
  id: number;
  title: string;
  category: string;
  image: string;
}

const caseStudies: Case[] = [
  {
    id: 1,
    title: "VEGSOCK",
    category: "Email Marketing, CRO",
    image: "/assets/marketing-1.webp",
  },
  {
    id: 2,
    title: "Northern Cap",
    category: "Email Marketing",
    image: "/assets/marketing-2.avif",
  },
  {
    id: 3,
    title: "MARKETLAB",
    category: "Email Marketing",
    image: "/assets/marketing-3.avif",
  },
  {
    id: 4,
    title: "Breatheme",
    category: "Email Marketing",
    image: "/assets/marketing-4.webp",
  },
  {
    id: 5,
    title: "EMI",
    category: "Email Marketing",
    image: "/assets/marketing-5.webp",
  },
  {
    id: 6,
    title: "Chappy",
    category: "Email Marketing",
    image: "/assets/marketing-6.webp",
  },
  {
    id: 7,
    title: "Aycorn",
    category: "Email Marketing",
    image: "/assets/marketing-7.webp",
  },
  {
    id: 8,
    title: "GamePatch",
    category: "Email Marketing",
    image: "/assets/marketing-8.webp",
  },
];

export default function CaseStudiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // scroll paytida har bir kartani bosqichma-bosqich chiqish animatsiyasi
      ScrollTrigger.batch(".case-item", {
        start: "top 90%",
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 80, opacity: 0, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1.2,
              stagger: 0.2, // bittalab chiqadi
              ease: "power3.out",
            }
          );
        },
        onLeaveBack: (batch) => {
          gsap.to(batch, {
            y: 80,
            opacity: 0,
            scale: 0.9,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.inOut",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0b0b0b] text-white py-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center">
          Our Case Studies
        </h2>

        {/* Masonry layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {caseStudies.map((item) => (
            <div
              key={item.id}
              className="case-item opacity-0 break-inside-avoid group rounded-xl overflow-hidden block"
            >
              {/* Image */}
              <div className="relative w-full overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-xl object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-500"></div>
              </div>

              {/* Text */}
              <div className="mt-3 mb-4 text-center">
                <h3 className="text-[0.95rem] font-semibold uppercase">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-12">
          <button className="border border-white rounded-full px-6 py-2 text-sm hover:border-[#b6ff3c] hover:text-[#b6ff3c] transition">
            See all projects
          </button>
        </div>
      </div>
    </section>
  );
}
