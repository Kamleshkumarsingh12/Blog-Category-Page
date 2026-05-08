
//OLD CATEGORY BAR - SIMPLER DESIGN as we discussed on the call

// "use client";

// type Props = {
//   categories: string[];
//   active: string;
//   setActive: (cat: string) => void;
// };

// export default function CategorySidebar({
//   categories,
//   active,
//   setActive,
// }: Props) {
//   return (
//     <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
//       <div className="flex flex-col gap-2">
//         {categories.map((cat) => {
//           const isActive = active === cat;

//           return (
//             <button
//               key={cat}
//               onClick={() => setActive(cat)}
//               className={`group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
//                 isActive
//                   ? "bg-blue-600 text-white shadow-md"
//                   : "text-gray-600 hover:bg-gray-50"
//               }`}
//             >
//               <span className="font-medium">{cat}</span>

//               <span
//                 className={`text-lg transition-transform ${
//                   isActive
//                     ? "translate-x-1"
//                     : "group-hover:translate-x-1"
//                 }`}
//               >
//                 →
//               </span>
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }


"use client";

type Props = {
  categories: string[];
  active: string;
  setActive: (cat: string) => void;
};

export default function CategorySidebar({
  categories,
  active,
  setActive,
}: Props) {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">

      {/* TITLE */}
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-gray-900">
          Categories
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Browse blogs by topic
        </p>
      </div>

      {/* CATEGORY BUTTONS */}
      <div className="flex flex-col gap-2">

        {categories.map((cat) => {
          const isActive = active === cat;

          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`group flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 ${
                isActive
                  ? "bg-[#10519E] text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="font-medium">
                {cat}
              </span>

              <span
                className={`text-lg transition-transform duration-300 ${
                  isActive
                    ? "translate-x-1"
                    : "group-hover:translate-x-1"
                }`}
              >
                →
              </span>
            </button>
          );
        })}

      </div>

      {/* BOTTOM CTA */}
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#10519E] to-[#0A3F7A] p-5 text-white overflow-hidden relative">

        {/* Glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>

        <h4 className="text-lg font-semibold leading-snug relative z-10">
          Explore Every Insight
        </h4>

        <p className="text-sm text-white/80 mt-3 leading-relaxed relative z-10">
          Discover expert blogs, career roadmaps, and trending technologies across industries.
        </p>

        <button className="mt-5 w-full bg-white text-[#10519E] py-3 rounded-xl font-medium hover:bg-gray-100 transition relative z-10">
          Explore All Blogs
        </button>

      </div>

    </div>
  );
}