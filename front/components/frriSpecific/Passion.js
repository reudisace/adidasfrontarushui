import React from "react";

const jobs = [
  {
    id: 1,
    title: "Assistant Manager Go-To-Market – NCAA, Licensed, Team",
    location: "Portland, United States of America",
    department: "Merchandising & Planning",
  },
  {
    id: 2,
    title: "Senior Manager Category Merchandising, Graphics",
    location: "Portland, United States of America",
    department: "Merchandising & Planning",
  },
  {
    id: 3,
    title: "Store Manager",
    location: "Pune, India",
    department: "Retail",
  },
  {
    id: 4,
    title: "Senior Director Digital Operations",
    location: "Gurgaon, India",
    department: "Digital",
  },
  {
    id: 5,
    title: "Manager Category MGT Originals, App CCS",
    location: "Shanghai, Greater China",
    department: "Brand Management & Communications",
  },
  {
    id: 6,
    title: "Key Account Manager",
    location: "Panama City, Panama",
    department: "Sales",
  },
];

const AdidasJobsSection = () => {
  return (
    <section className="w-full bg-[#ebebeb] py-16 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <h2 className="text-left text-black font-bold uppercase text-2xl sm:text-3xl mb-9 font-[probold]">
          Sound Interesting?
        </h2>

        <p className="text-left text-gray-700 mb-9 leading-relaxed text-base sm:text-lg md:text-xl font-[regular] max-w-full sm:max-w-[560px]">
          If you’re excited by the idea of helping us shape the future of sport,
          then a role at adidas in one of our
          global positions might be the right fit for you. Here are some hot
          jobs open at adidas right now:
        </p>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="
                bg-white
                min-h-[200px]
                sm:min-h-[220px]
                md:h-[230px]
                w-full
                max-w-full
                md:max-w-[452px]
                p-4
                sm:p-[18px]
                flex
                flex-col
                justify-between
                border-3
                border-transparent
                hover:!border-black
                transition-colors
                duration-200
                cursor-pointer
              "
            >
              <h3 className="text-black font-bold uppercase text-base sm:text-lg md:text-xl font-[probold] leading-tight max-w-full">
                {job.title}
              </h3>

              <div className="flex items-end justify-between gap-2">
                <p className="text-xs sm:text-sm text-gray-600 !mb-0 font-[regular] max-w-full flex-1">
                  {job.location} | {job.department}
                </p>

                <img
                  src="/Images/adidas-dark.svg"
                  alt="Adidas"
                  className="w-10 sm:w-12 md:w-14 h-auto flex-shrink-0"
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex mt-10 mb-20 ">
          <button  
          onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
           className="bg-black text-white px-4 sm:px-6 py-3 w-full sm:w-auto sm:min-w-[256px] uppercase text-xs sm:text-sm font-[regular] tracking-wide flex items-center justify-center gap-3 hover:bg-gray-900 transition">
            View All Jobs (1038)
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AdidasJobsSection;
