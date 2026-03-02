import React, { useState, useEffect } from "react";

const CareerOpportunities = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#ebebeb] overflow-hidden relative">
      {/* Section 1 */}
      <div className="w-full min-h-[600px] sm:min-h-[800px] lg:h-[1000px] bg-[#ebebeb] overflow-hidden my-10">
        <div className="w-full max-w-full px-4 sm:px-6 lg:max-w-[90%] xl:max-w-[60%] mx-auto h-full flex items-end">
          <div className="grid grid-cols-1 lg:grid-cols-12 relative w-full mb-12 sm:mb-24">

            {/* --- IMAGE SECTION --- */}
            <div className="relative w-full max-w-full sm:max-w-[90%] lg:max-w-none lg:w-[806px] h-[300px] sm:h-[400px] lg:h-[550px] lg:col-start-1 lg:col-span-9 row-start-1">
              <img
                src="/Images/huge1.jpg"
                alt="IT STARTS WITH YOU"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-tl from-[#ebebeb] via-transparent to-transparent opacity-70"></div>
            </div>

            {/* --- TEXT SECTION (The Corner Cutout) --- */}
            <div className="relative z-10 flex flex-col justify-end lg:row-start-1 lg:self-end lg:col-start-8 lg:col-span-5 lg:pl-[2.8rem] mt-8 sm:mt-16 lg:mt-[27rem]">
              <div className="p-1 shadow-none">
                <h2 className="text-black font-[probold] text-2xl sm:text-3xl md:text-4xl lg:text-[52px] uppercase mb-6 sm:mb-8 lg:mb-10">
                  IT STARTS WITH YOU
                </h2>

                <p className="text-[#111] text-base sm:text-lg lg:text-[21px] font-[regular] mb-6 sm:mb-8 max-w-full lg:max-w-md leading-6 sm:leading-7 tracking-[0.7px]">
                  Follow @adidasCareers on Instagram for weekly behind-the-scenes updates on our iconic 3-Stripes brand, inclusive culture, and opportunities to grow, learn, and make an impact.
                </p>

                <a
                   onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center gap-3 sm:gap-4 bg-[#fc4237] hover:bg-black text-white font-[bold] px-4 sm:px-6 py-3 text-xs sm:text-sm tracking-widest uppercase transition-colors duration-300 group w-full sm:w-auto"
                >
                  <span className="whitespace-nowrap">GO TO @ADIDASCAREERS</span>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 transform transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="w-full min-h-[600px] sm:min-h-[800px] lg:h-[1000px] bg-[#fff] overflow-hidden my-10 max-sm:pt-16">
        <div className="w-full max-w-full px-4 sm:px-6 lg:max-w-[90%] xl:max-w-[60%] mx-auto h-full flex items-end">
          <div className="grid grid-cols-1 lg:grid-cols-12 relative w-full mb-12 sm:mb-24">

            {/* --- IMAGE SECTION --- */}
            <div className="relative w-full max-w-full sm:max-w-[90%] lg:max-w-none lg:w-[806px] h-[300px] sm:h-[400px] lg:h-[550px] lg:col-start-1 lg:col-span-9 row-start-1">
              <img
                src="/Images/huge2.jpg"
                alt="IT STARTS WITH YOU"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-tl from-[#ebebeb] via-transparent to-transparent opacity-70"></div>
            </div>

            {/* --- TEXT SECTION (The Corner Cutout) --- */}
            <div className="relative z-0 flex flex-col justify-end lg:row-start-1 lg:self-end lg:col-start-8 lg:col-span-5 lg:pl-[2.8rem] mt-8 sm:mt-16 lg:mt-[27rem]">
              <div className="p-1 shadow-none">
                <h2 className="text-black font-[probold] text-2xl sm:text-3xl md:text-4xl lg:text-[52px] uppercase mb-6 sm:mb-8 lg:mb-10">

                  You're invited inside3stripes
                </h2>

                <p className="text-[#111] text-base sm:text-lg lg:text-[21px] font-[regular] mb-6 sm:mb-8 max-w-full lg:max-w-md leading-6 sm:leading-7 tracking-[0.7px]">
                  Discover what it's really like to work at the best sports company in the world; this is adidas through the lens of our people.
                </p>

                <a
                   onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center gap-3 sm:gap-4 bg-[#fc4237] hover:bg-black text-white font-[bold] px-4 sm:px-6 py-3 text-xs sm:text-sm tracking-widest uppercase transition-colors duration-300 group w-full sm:w-auto"
                >
                  <span className="whitespace-nowrap">GO BEHIND THE SCENES</span>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 transform transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="w-full min-h-[600px] sm:min-h-[800px] lg:h-[1000px] bg-[#ebebeb] overflow-hidden my-10">
        <div className="w-full max-w-full px-4 sm:px-6 lg:max-w-[90%] xl:max-w-[60%] mx-auto h-full flex items-end">
          <div className="grid grid-cols-1 lg:grid-cols-12 relative w-full mb-12 sm:mb-24">

            {/* --- IMAGE SECTION --- */}
            <div className="relative w-full max-w-full sm:max-w-[90%] lg:max-w-none lg:w-[806px] h-[300px] sm:h-[400px] lg:h-[550px] lg:col-start-1 lg:col-span-9 row-start-1">
              <img
                src="/Images/huge3.jpg"
                alt="IT STARTS WITH YOU"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-tl from-[#ebebeb] via-transparent to-transparent opacity-70"></div>
            </div>

            {/* --- TEXT SECTION (The Corner Cutout) --- */}
            <div className="relative z-10 flex flex-col justify-end lg:row-start-1 lg:self-end lg:col-start-8 lg:col-span-5 lg:pl-[2.8rem] mt-8 sm:mt-16 lg:mt-[27rem]">
              <div className="p-1 shadow-none">
                <h2 className="text-black font-[probold] text-2xl sm:text-3xl md:text-4xl lg:text-[52px] uppercase mb-6 sm:mb-8 lg:mb-10">

                  Warm Up For Your Big Moment
                </h2>

                <p className="text-[#111] text-base sm:text-lg lg:text-[21px] font-[regular] mb-6 sm:mb-8 max-w-full lg:max-w-md leading-6 sm:leading-7 tracking-[0.7px]">
                  Insights to prepare you for your career search with adidas
                </p>

                <a
                   onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center gap-3 sm:gap-4 bg-[#fc4237] hover:bg-black text-white font-[bold] px-4 sm:px-6 py-3 text-xs sm:text-sm tracking-widest uppercase transition-colors duration-300 group w-full sm:w-auto"
                >
                  <span  className="whitespace-nowrap">START HERE</span>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 transform transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

{/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 sm:bottom-28 right-4 sm:right-8 z-50 bg-white text-black transition-colors duration-300 px-3 sm:px-4 py-2 sm:py-3 shadow-lg group"
          aria-label="Scroll to top"
          onMouseEnter={(e) => {
            const img = e.currentTarget.querySelector('img');
            if (img) img.src = '/Images/pointe.svg';
          }}
          onMouseLeave={(e) => {
            const img = e.currentTarget.querySelector('img');
            if (img) img.src = '/Images/pointer-left.svg';
          }}
        >
          <div className="flex flex-col items-center gap-1">
            <img
              src="/Images/pointer-left.svg"
              className="w-4 h-4 sm:w-5 sm:h-5 rotate-90 text-black group-hover:text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              alt="Scroll indicator"
            />
            <span className="text-[10px] sm:text-xs font-[reg] tracking-wider hover:!text-black">TOP</span>
          </div>
        </button>
      )}
    </section>
  );
};

export default CareerOpportunities;