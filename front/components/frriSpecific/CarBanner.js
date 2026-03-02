import React from "react";

const AdidasLifeBanner = () => {
  const styles = {
    section: {
      backgroundColor: "#ffffff",
      paddingBlock: "40px",
      color: "#000000",
      fontFamily: '"AdidasFont", "Helvetica Neue", Helvetica, Arial, sans-serif',
    },
    headline: {
      fontSize: "clamp(24px, 5vw, 48px)",
      lineHeight: "1.1",
      fontWeight: "700",
      letterSpacing: "0.5px",
      textTransform: "uppercase",
      marginBottom: "16px",
    },
    bodyText: {
      fontSize: "clamp(14px, 2vw, 18px)",
      lineHeight: "1.5",
      fontWeight: "400",
      color: "#000000",
      marginBottom: "24px",
      maxWidth: "450px"
    },
    button: {
      display: "inline-flex",
      alignItems: "center",
      backgroundColor: "#fc4237", // The orange/red color from the image
      color: "white",
      padding: "12px 24px",
      fontSize: "clamp(11px, 1.5vw, 14px)",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "1.5px",
      border: "none",
      cursor: "pointer",
      transition: "background-color 0.2s",
    }
  };

  return (
    <section style={styles.section} className="w-full flex justify-center px-4 sm:px-6">
      <div className="w-full max-w-7xl min-h-[400px] sm:min-h-[500px] lg:h-[630px]">
        <div className="flex flex-col lg:flex-row items-center justify-center h-full gap-8 sm:gap-12 lg:gap-16 py-8 lg:py-0">

          {/* Left Side: Video Player */}
          <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[806px]">
            <div className="relative pt-[56.25%] w-full overflow-hidden rounded-sm shadow-xl">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/wC0f5Rl_suk?autoplay=1&mute=1&playsinline=1&rel=0"
                title="Life at Adidas Europe"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>

            </div>
          </div>

          {/* Right Side: Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start pt-0 sm:pt-4 lg:pt-[400px] px-4 sm:px-0">
            <h2 style={styles.headline} className="font-[probold]">
              LIFE AT ADIDAS <br className="hidden sm:block" /><span className="sm:hidden"> </span>EUROPE
            </h2>
            <p style={styles.bodyText} className="font-[regular]">
              Take a sneak peek inside adidas Europe and experience what makes us more than just a workplace.
            </p>
            <button style={styles.button}  onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })} className="group font-[bold] flex items-center w-full sm:w-auto justify-center">
              READY TO JOIN?
              <span className="ml-4 transform group-hover:translate-x-1 transition-transform">
                →
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AdidasLifeBanner;