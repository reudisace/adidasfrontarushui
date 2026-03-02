import React from "react";

const Certification = () => {
  return (
    <section className="w-full bg-[#ebebeb]">
      <div className="max-w-full mx-auto space-y-16 px-4 sm:px-6 md:px-20 lg:max-w-[85%] xl:max-w-[80%] ">
        {/* ================= GO INSIDE 3STRIPES ================= */}
        <div className="w-full mt-10">
          <h2 className="text-black font-black uppercase mb-6 text-2xl sm:text-3xl font-[probold]">
            Go Inside 3Stripes
          </h2>

          <p className="max-w-full sm:max-w-[560px] text-gray-700 leading-relaxed mb-10 text-base sm:text-lg md:text-xl font-[regular]">
            From the culture that shapes our workplaces, to the 'making of' our
            biggest campaigns, go behind the scenes and discover our brand told
            by the people who know it best, our ///-team.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-20">
            {[
              {
                img: "/Images/1.jpg",
                date: "December 02 2025",
                title: "Kieko’s Journey: Adapting to Inspire a Culture of Empathy",
              },
              {
                img: "/Images/2.jpg",
                date: "December 02 2025",
                title: "Unlocking a World of Abilities at Adidas",
              },
              {
                img: "/Images/3.jpg",
                date: "November 19 2025",
                title:
                  "How Three Women Footballers Reshaped My Views on Leadership",
              },
              {
                img: "/Images/4.jpg",
                date: "November 05 2025",
                title:
                  "Celebrating the Launch of Our New Federation Football Kits",
              },
            ].map((item, index) => (
              <div key={index} className="cursor-pointer border-transparent hover:border-black border-3 p-2">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-[180px] sm:h-[200px] md:h-[220px] object-cover mb-5"
                />
                <p className="text-xs sm:text-sm md:text-[15px] uppercase font-[bold] mb-4">
                  Published at {item.date}
                </p>
                <h3 className="text-black font-bold uppercase leading-tight text-base sm:text-lg md:text-xl font-[probold]">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certification;
