// export default function HeroText() {
//   return (
//     <div className="max-w-xl flex flex-col justify-center min-h-[520px]">

//       {/* Heading */}
//       <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] text-gray-900">
//         <span className="text-[#EDA12E]">Explore</span>{" "}
//         <div className="text-[#10519E] mt-1">
//           Global Career Insights
//         </div>
//       </h1>

//       {/* Subheading */}
//       <p className="text-[20px] leading-[1.9] text-[#4B5563] max-w-[650px] mt-8">
//         Discover expert-driven blogs, career roadmaps, and emerging technology
//         trends across Cybersecurity, AI, Data Science, Software Development,
//         Healthcare, and other fast-growing industries. Learn practical skills,
//         explore future opportunities, and stay informed with insights designed
//         for modern learners and professionals.
//       </p>

//       {/* CTA */}
//       <button className="mt-10 w-fit px-7 py-3.5 bg-[#10519E] text-white rounded-xl hover:bg-blue-700 transition shadow-md text-[17px] font-medium">
//         Explore All Blogs →
//       </button>

//     </div>
//   );
// }


"use client";

export default function HeroText() {
  return (
    <div className="max-w-[620px]">

      {/* SMALL TAG */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-6">
        <div className="w-2 h-2 rounded-full bg-[#EDA12E]" />
        <span className="text-sm font-medium text-gray-700">
          Trending Career & Tech Blogs
        </span>
      </div>

      {/* HEADING */}
      <h1 className="text-[68px] leading-[0.95] font-bold tracking-[-2px] text-[#0F172A]">

        <span className="block text-[#EDA12E]">
          Explore
        </span>

        <span className="block mt-2 text-[#10519E]">
          Global Career
        </span>

        <span className="block mt-2 text-[60px]">
          BLOGS
        </span>

      </h1>

      {/* DESCRIPTION */}
      <p className="mt-8 text-[20px] leading-[1.9] text-[#475569] max-w-[640px]">
        Discover expert-driven blogs, career roadmaps, and emerging
        technology trends across Cybersecurity, AI, Data Science,
        Software Development, Healthcare, and other fast-growing industries.
        Learn practical skills, explore future opportunities, and stay informed
        with insights designed for modern learners and professionals.
      </p>

      {/* BUTTONS */}
      <div className="flex items-center gap-4 mt-10">

        <button className="px-7 py-4 bg-[#10519E] text-white rounded-2xl shadow-lg hover:shadow-blue-200 hover:-translate-y-[2px] transition duration-300 font-medium">
          Explore All Blogs →
        </button>

        <button
          onClick={() => {
            const section = document.getElementById("blog-categories");
            section?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
          className="px-7 py-4 bg-white border border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 transition font-medium"
        >
          Browse Categories
        </button>

      </div>

    </div>
  );
}