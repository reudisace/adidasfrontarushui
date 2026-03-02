"use client";
import { useRef } from "react";
import Link from "next/link";

export default function HeroSection() {
  const videoRef = useRef(null);

  return (
    <section className="w-full bg-[#ebedee] pt-32 sm:pt-40 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center min-h-[300px] sm:h-[400px] flex flex-col items-center justify-center">

        {/* VIDEO MASKED TEXT */}
        <div className="relative inline-block">

            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-auto h-[50px] sm:h-[60px] md:h-[75px] max-w-full"
            >
              <source src="/Video/adidas.webm" type="video/webm" />
            </video>


        </div>

        {/* SEARCH BAR */}
        <div className="mt-8 sm:mt-10 flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-full md:max-w-none">

          {/* WHAT */}
          <div className="flex items-center bg-white border border-gray-300 px-3 sm:px-4 h-11 sm:h-12 w-full md:w-[334px]">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="black"
              strokeWidth="2"
              className="mr-2 sm:mr-3 flex-shrink-0"
            >
              <circle cx="8" cy="8" r="6" />
              <line x1="12" y1="12" x2="17" y2="17" />
            </svg>
            <input
              type="text"
              placeholder="WHAT?"
              className="w-full outline-none text-xs sm:text-sm font-[regular] placeholder-black"
            />
          </div>

          {/* WHERE */}
          <div className="flex items-center bg-white border border-gray-300 px-3 sm:px-4 h-11 sm:h-12 w-full md:w-[334px]">
            <svg viewBox="0 0 15 20"
             stroke="black" 
             width="16"
              height="16"
              className="mr-2 sm:mr-3 flex-shrink-0"
             xmlns="http://www.w3.org/2000/svg">
  <path d="M14.6245726,7.27204771 C14.6245726,5.27697813 13.8102584,3.44477137 12.486998,2.12151093 C11.1637376,0.798250497 9.33153082,0.00429423459 7.31610338,0.00429423459 C5.30067594,0.00429423459 3.48882704,0.81860835 2.14520875,2.12151093 C0.801590457,3.42441352 0.00763419483,5.27697813 0.00763419483,7.27204771 C0.00763419483,9.04318091 0.638727634,10.6514513 1.69733598,11.933996 L7.31610338,19.9957058 L13.03666,11.8118489 C13.1384493,11.6693439 13.2198807,11.5471968 13.32167,11.4046918 C13.4234592,11.2621869 13.5048907,11.1400398 13.6066799,10.9975348 L13.6677535,10.9161034 L13.6473956,10.9161034 C14.2784891,9.81677932 14.6245726,8.615666 14.6245726,7.27204771 Z M10.8380119,7.27204771 C10.8380119,9.28747515 9.18902584,10.9161034 7.17359841,10.9161034 C5.15817097,10.9161034 3.52954274,9.28747515 3.52954274,7.27204771 C3.52954274,5.25662028 5.17852883,3.62799205 7.17359841,3.62799205 C9.16866799,3.62799205 10.8380119,5.27697813 10.8380119,7.27204771 Z" 
        fill="black" 
        fill-rule="evenodd"/>
</svg>
            <input
              type="text"
              placeholder="WHERE?"
              className="w-full outline-none text-xs sm:text-sm font-[regular] placeholder-black"
            />
          </div>

          {/* FIND JOBS */}
          <button 
            onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center justify-center gap-4 sm:gap-8 md:gap-20 bg-[#ff3c2e] text-white font-[bold] uppercase px-4 sm:px-6 md:px-2 h-11 sm:h-12 w-full md:w-[216px] text-xs sm:text-sm cursor-pointer hover:bg-[#e63529] transition-colors"
          >
            FIND JOBS
            <span className="text-lg sm:text-xl font-[regular]">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
