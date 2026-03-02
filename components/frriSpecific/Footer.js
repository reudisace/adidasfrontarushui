import React, { useState, useEffect, useRef } from "react";

const AnimatedNumber = ({ end, duration = 2000, color }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const startTime = Date.now();
          const animate = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * end);
            
            setCount(current);
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          
          animate();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [end, duration, hasAnimated]);

  return (
    <span ref={elementRef} style={{ color }}>
      {count}
    </span>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#111] text-white py-8 sm:py-12 md:py-32" style={{ fontFamily: 'var(--body-regular)' }}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
            
            <div className="border-t border-white mb-8 sm:mb-32"></div>
            
            <div className="mb-12 sm:mb-16 md:mb-20 font-[probold]">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight mb-8 sm:mb-12">
                WE CURRENTLY HAVE <AnimatedNumber end={1038} color="#e63f3f" /> <span style={{ color: '#e63f3f' }}>OPEN POSITIONS</span>
                <br className="hidden sm:block" /><span className="sm:hidden"> </span>
                ACROSS <AnimatedNumber end={317} color="#2ada71" /> <span style={{ color: '#2ada71' }}>LOCATIONS</span> SPREAD OVER <AnimatedNumber end={50} color="#0080fe" />
                <br className="hidden sm:block" /><span className="sm:hidden"> </span>
                <span style={{ color: '#0080fe' }}>COUNTRIES</span> ORGANIZED IN <AnimatedNumber end={22} color="#ede734" /> <span style={{ color: '#ede734' }}>TEAMS</span>.
              </h2>
              
              <a 
                href="#form" 
                className="inline-flex items-center justify-center gap-2 sm:gap-3 font-[bold] px-4 sm:px-6 md:px-8 py-3 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:opacity-90 transition-opacity w-full sm:w-auto"
                style={{ backgroundColor: '#fc4237' }}
              >
                <span className="whitespace-nowrap">VIEW ALL JOB OPENINGS</span>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
            
            <div className="mb-8 sm:mb-12">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-bold uppercase tracking-wide font-[probold]">
                THROUGH SPORT, WE HAVE THE POWER TO CHANGE LIVES
              </p>
            </div>
            
            <div className="flex gap-3 mb-8 sm:mb-12">
              <a 
                href="https://www.linkedin.com/company/adidas/" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn" 
                className="rounded-full  flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <img src="/Images/icon-li.svg" alt="LinkedIn" className="w-5 h-5 sm:w-8 sm:h-8" />
              </a>
              <a 
                href="https://www.instagram.com/adidascareers/" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram" 
                className="rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <img src="/Images/icon-instagram.svg" alt="Instagram" className="w-5 h-5 sm:w-8 sm:h-8" />
              </a>
              <a 
                href="https://www.facebook.com/adidascareers" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook" 
                className="rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <img src="/Images/icon-fb.svg" alt="Facebook" className="w-5 h-5 sm:w-8 sm:h-8" />
              </a>
              <a 
                href="https://youtube.com/watch?v=docyKKnbc-s&list=PLM-bRdh5zDg-EfoaqwUIoAE7HmF4Opg1I/" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube" 
                className="rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <img src="/Images/icon-youtube.svg" alt="YouTube" className="w-5 h-5 sm:w-8 sm:h-8" />
              </a>
            </div>
            
            <div className="flex flex-wrap gap-3 md:gap-8 mb-1 text-xs font-[regular]">
              <a href="#" className="text-white hover:!underline">adidas AG</a>
              <a href="#" className="text-white hover:!underline">Imprint</a>
              <a href="#" className="text-white hover:!underline">Legal Notice</a>
              <a href="#" className="text-white hover:!underline">Privacy Notice</a>
              <a href="#" className="text-white hover:!underline">Job XML-Feed</a>
            </div>
            
            <div className="text-xs text-white font-[regular]">
              <p>© 2024 adidas. All Rights Reserved.</p>
            </div>
            
        </div>
    </footer>
  );
};

export default Footer