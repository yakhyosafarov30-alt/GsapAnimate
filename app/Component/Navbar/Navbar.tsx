"use client";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const underlineRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    // Underline animatsiyasi uchun boshlang‘ich holat
    underlineRefs.current.forEach((el) => {
      gsap.set(el, { scaleX: 0, transformOrigin: "left center" });
    });
  }, []);

  const handleHover = (index: number) => {
    gsap.to(underlineRefs.current[index], {
      scaleX: 1,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleLeave = (index: number) => {
    gsap.to(underlineRefs.current[index], {
      scaleX: 0,
      duration: 0.4,
      ease: "power3.inOut",
    });
  };

  return (
    <nav className="w-full bg-[#0e0e0e] text-white py-4 px-6 lg:px-16 flex items-center justify-between fixed top-0 left-0 z-[9999]">
      {/* 🔹 Chap menyu */}
      <div className="hidden lg:flex items-center gap-10 text-[16px]">
        {["Services", "Case studies", "About us"].map((item, index) => (
          <div
            key={index}
            className="relative cursor-pointer"
            onMouseEnter={() => handleHover(index)}
            onMouseLeave={() => handleLeave(index)}
          >
            <Link href={`/${item.toLowerCase().replace(" ", "-")}`}>
              {item}
            </Link>
            <span
              ref={(el) => {
                if (el) underlineRefs.current[index] = el;
              }}
              className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-[#b6ff3c] scale-x-0"
            ></span>
          </div>
        ))}
      </div>

      {/* 🔹 Logo */}
      <Link
        href="/"
        className="text-3xl font-bold tracking-widest text-white relative"
      >
        IO
        <span className="absolute bottom-[-4px] left-0 w-full h-[4px] bg-[#b6ff3c]"></span>
      </Link>

      {/* 🔹 O‘ng tugma */}
      <div className="hidden lg:flex">
        <Link
          href="/contact"
          className="bg-[#b6ff3c] text-black font-medium px-6 py-2 rounded-full hover:bg-lime-400 transition"
        >
          Book free consultation
        </Link>
      </div>

      {/* 🔹 Mobil hamburger (doim ustida turadi) */}
      <button
        className="lg:hidden text-white fixed top-5 right-6 z-[10001]"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={30} /> : <Menu size={30} />}
      </button>

      {/* 🔹 Mobil menyu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-[#0e0e0e] flex flex-col items-center justify-center gap-8 text-[20px] transition-all duration-500 ${
          menuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        } z-[10000]`}
      >
        {["Services", "Case studies", "About us"].map((item, index) => (
          <Link
            key={index}
            href={`/${item.toLowerCase().replace(" ", "-")}`}
            onClick={() => setMenuOpen(false)}
            className="hover:text-[#b6ff3c] transition"
          >
            {item}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setMenuOpen(false)}
          className="bg-[#b6ff3c] text-black font-medium px-6 py-2 rounded-full hover:bg-lime-400 transition"
        >
          Book free consultation
        </Link>
      </div>
    </nav>
  );
}
