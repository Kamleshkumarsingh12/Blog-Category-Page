// import { Blog } from "./types";

// export default function BlogCard({ blog }: { blog: Blog }) {
//   return (
//     <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
      
//       {/* Image */}
//       <div className="w-full h-44 overflow-hidden">
//         <img
//           src={blog.image}
//           alt={blog.title}
//           className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-5 flex flex-col flex-grow">
        
//         {/* Category */}
//         <span className="text-lg font-semibold text-blue-600 uppercase tracking-wide">
//           {blog.category}
//         </span>

//         {/* Title */}
//         <h3 className="text-lg font-semibold mt-2 leading-snug text-gray-900 group-hover:text-blue-600 transition line-clamp-2 min-h-[48px]">
//           {blog.title}
//         </h3>

//         {/* Spacer pushes read time to bottom */}
//         <div className="flex-grow" />

//         {/* Read time */}
//         <p className="text-sm text-gray-500 mt-4">
//           {blog.readTime}
//         </p>
//       </div>
//     </div>
//   );
// }


import { Blog } from "./types";

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div className="group bg-white  rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">

      {/* Image */}
      <div className="w-full h-[260px] overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col">

        {/* Category */}
        <div>
          <span className="text-[11px] font-semibold text-blue-600 uppercase tracking-wide">
          {blog.category}
        </span>
        </div>

        {/* Title */}
        <h3 className="text-[18px] font-semibold mt-2 leading-snug text-gray-900 group-hover:text-[#EDA12E] transition line-clamp-2">
          {blog.title}
        </h3>

        {/* Read time */}
        <p className="text-sm text-gray-500 mt-5">
          {blog.readTime}
        </p>

      </div>
    </div>
  );
}