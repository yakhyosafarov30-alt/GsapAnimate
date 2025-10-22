"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0b] text-gray-400 py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-0 text-sm">
        {/* Chap qism */}
        <div className="flex flex-col space-y-2 text-center md:text-left">
          <Link
            href="https://instagram.com"
            className="hover:text-lime-400 transition-colors duration-300"
            target="_blank"
          >
            Instagram
          </Link>
          <Link
            href="https://linkedin.com"
            className="hover:text-lime-400 transition-colors duration-300"
            target="_blank"
          >
            LinkedIn
          </Link>
        </div>

        {/* O‘rta qism */}
        <div className="text-center space-y-1">
          <a
            href="tel:+37129553252"
            className="text-lime-400 hover:underline tracking-wide"
          >
            +371 295 532 52
          </a>
          <br />
          <a
            href="mailto:ilja@onezero.lv"
            className="text-lime-400 hover:underline tracking-wide"
          >
            ilja@onezero.lv
          </a>
        </div>

        {/* O‘ng qism */}
        <div className="flex flex-col space-y-2 text-center md:text-right">
          <Link
            href="#"
            className="hover:text-lime-400 transition-colors duration-300"
          >
            Legal
          </Link>
          <Link
            href="#"
            className="hover:text-lime-400 transition-colors duration-300"
          >
            Privacy Policy
          </Link>
          <Link
            href="#"
            className="hover:text-lime-400 transition-colors duration-300"
          >
            LIAA
          </Link>
        </div>
      </div>

      {/* Pastki chiziq */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} OneZero. All rights reserved.
      </div>
    </footer>
  );
}
