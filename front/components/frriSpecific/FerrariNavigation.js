"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AdidasNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black">
      <div className="w-full sm:max-w-[90%] lg:max-w-[75%] mx-auto px-4 sm:px-6 h-[70px] sm:h-[80px] md:h-[90px] flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/Images/adidas.svg"
            alt="adidas"
            width={60}
            height={21}
            priority
            className="w-[60px] h-[21px] sm:w-[70px] sm:h-[24px] md:w-[80px] md:h-[28px]"
          />
        </Link>

        {/* CENTER NAV */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-10 absolute left-1/2 -translate-x-1/2">
          <NavItem label="THE COMPANY" />
          <NavItem label="TEAMS" arrow />
          <NavItem label="OUR BRAND" />
          <NavItem label="LOCATIONS" arrow />
          <NavItem label="ALL JOB OPENINGS" />
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-end gap-2 sm:gap-4">

          {/* MY APPLICATIONS + LANGUAGE */}
          <div className="hidden md:flex flex-col items-end gap-1">
            <Link
              href="#"
              className="text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wide hover:opacity-80"
            >
              MY APPLICATIONS
            </Link>

            {/* LANGUAGE SELECT */}
            <div className="relative pb-3.5">
              <select
                className="appearance-none bg-white text-black text-xs sm:text-sm pl-2 sm:pl-3 pr-6 sm:pr-8 py-1 sm:py-1.5 outline-none cursor-pointer w-[140px] sm:w-[180px] lg:w-[216px]"
                defaultValue="English"
              >
                <option>English</option>
                <option>Deutsch</option>
                <option>Français</option>
                <option>Italiano</option>
              </select>

              {/* SELECT ARROW */}
              <svg
                className="absolute right-1 sm:right-2 top-1/2 -translate-y-3/4 pointer-events-none"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white text-xl sm:text-2xl"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black border-t border-white/10">
          <nav className="px-4 sm:px-6 py-4 sm:py-6 space-y-3 sm:space-y-4">
            {[
              "THE COMPANY",
              "TEAMS",
              "OUR BRAND",
              "LOCATIONS",
              "ALL JOB OPENINGS",
            ].map((item) => (
              <Link
                key={item}
                href="#form"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white text-xs sm:text-sm font-bold uppercase tracking-wide hover:text-[#fc4237] transition"
              >
                {item}
              </Link>
            ))}

            <div className="pt-3 sm:pt-4 border-t border-white/10">
              <Link
                href="#"
                className="block text-white text-xs sm:text-sm font-bold uppercase hover:text-[#fc4237] transition"
              >
                My Applications
              </Link>
              
              {/* MOBILE LANGUAGE SELECT */}
              <div className="relative mt-3 md:hidden">
                <select
                  className="appearance-none bg-white text-black text-xs sm:text-sm pl-3 pr-8 py-2 outline-none cursor-pointer w-full"
                  defaultValue="English"
                >
                  <option>English</option>
                  <option>Deutsch</option>
                  <option>Français</option>
                  <option>Italiano</option>
                </select>
                <svg
                  className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------------- COMPONENTS ---------------- */

function NavItem({ label, arrow = false }) {
  return (
    <Link
      href="#form"
      className="flex items-center gap-1 text-white text-xs font-bold uppercase tracking-wide hover:!text-[#fc4237] transition"
    >
      {label}
      {arrow && (
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      )}
    </Link>
  );
}
