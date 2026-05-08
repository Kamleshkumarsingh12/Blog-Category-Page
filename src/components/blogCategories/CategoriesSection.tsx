

// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { useState } from "react";

// import { categories } from "./categoryData";
// import CategorySidebar from "./CategorySidebar";
// import BlogGrid from "./BlogGrid";
// import { blogs } from "../hero/data";

// export default function CategoriesSection() {
//     const [active, setActive] = useState("Latest");

//     // FILTER LOGIC
//     const filteredBlogs =
//         active === "Latest"
//             ? blogs
//             : blogs.filter((b) => b.category === active);

//     return (
//         <section
//             id="blog-categories"
//             className="relative overflow-hidden py-24 bg-gradient-to-b from-[#F8FAFC] to-white"
//         >

//             {/* BACKGROUND BLOBS */}

//             <div className="absolute top-0 left-0 w-[320px] h-[320px] bg-blue-100 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

//             <div className="absolute bottom-0 right-0 w-[320px] h-[320px] bg-orange-100 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

//             {/* GRID OVERLAY */}

//             <div
//                 className="absolute inset-0 opacity-[0.025]"
//                 style={{
//                     backgroundImage: `
//                         linear-gradient(to right, #10519E 1px, transparent 1px),
//                         linear-gradient(to bottom, #10519E 1px, transparent 1px)
//                     `,
//                     backgroundSize: "80px 80px",
//                 }}
//             />

//             <div className="relative max-w-7xl mx-auto px-8">

//                 {/* HEADING */}

//                 <div className="mb-14">

//                     <h2 className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight">
//                         Discover Blogs by{" "}
//                         <span className="text-[#EDA12E]">
//                             Category
//                         </span>
//                     </h2>

//                     <p className="text-[17px] text-gray-500 mt-5 max-w-3xl leading-relaxed">
//                         Explore curated insights, career guidance, and industry-focused
//                         articles across emerging technologies and modern professions.
//                         Stay updated with expert-driven content designed for learners,
//                         professionals, and future innovators.
//                     </p>

//                 </div>

//                 {/* MAIN LAYOUT */}

//                 <div className="grid lg:grid-cols-[280px_1fr] gap-10 items-start">

//                     {/* SIDEBAR */}

//                     <div className="sticky top-24 h-fit">
//                         <CategorySidebar
//                             categories={categories}
//                             active={active}
//                             setActive={setActive}
//                         />
//                     </div>

//                     {/* BLOG GRID */}

//                     <AnimatePresence mode="wait">

//                         <motion.div
//                             key={active}
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             transition={{ duration: 0.20 }}
//                         >
//                             <BlogGrid blogs={filteredBlogs} />
//                         </motion.div>

//                     </AnimatePresence>

//                 </div>

//             </div>

//         </section>
//     );
// }




"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import { categories } from "./categoryData";
import CategorySidebar from "./CategorySidebar";
import BlogGrid from "./BlogGrid";
import { blogs } from "../hero/data";

export default function CategoriesSection() {

    const [active, setActive] = useState("Latest");
    const [page, setPage] = useState(1);

    // BLOGS PER PAGE
    const blogsPerPage = 9;

    // FILTER LOGIC
    const filteredBlogs =
        active === "Latest"
            ? blogs
            : blogs.filter((b) => b.category === active);

    // PAGINATION
    const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

    const startIndex = (page - 1) * blogsPerPage;
    const endIndex = startIndex + blogsPerPage;

    const paginatedBlogs = filteredBlogs.slice(startIndex, endIndex);

    // CATEGORY CHANGE
    const handleCategoryChange = (cat: string) => {
        setActive(cat);
        setPage(1);
    };

    return (
        <section
            id="blog-categories"
            className="relative overflow-hidden py-20 bg-gradient-to-b from-[#F8FAFC] to-white"
        >

            {/* BACKGROUND BLOBS */}

            <div className="absolute top-0 left-0 w-[320px] h-[320px] bg-blue-100 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

            <div className="absolute bottom-0 right-0 w-[320px] h-[320px] bg-orange-100 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

            {/* GRID OVERLAY */}

            <div
                className="absolute inset-0 opacity-[0.025]"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, #10519E 1px, transparent 1px),
                        linear-gradient(to bottom, #10519E 1px, transparent 1px)
                    `,
                    backgroundSize: "80px 80px",
                }}
            />

            <div className="relative max-w-7xl mx-auto px-8">

                {/* HEADING */}

                <div className="mb-14">

                    <h2 className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight">
                        Discover Blogs by{" "}
                        <span className="text-[#EDA12E]">
                            Category
                        </span>
                    </h2>

                    {/* <p className="text-[17px] text-gray-500 mt-5 max-w-3xl leading-relaxed">
                        Explore curated insights, career guidance, and industry-focused
                        articles across emerging technologies and modern professions.
                        Stay updated with expert-driven content designed for learners,
                        professionals, and future innovators.
                    </p> */}

                </div>

                {/* MAIN LAYOUT */}

                <div className="grid lg:grid-cols-[280px_1fr] gap-10 items-start">

                    {/* SIDEBAR */}

                    <div className="sticky top-24 h-fit">
                        <CategorySidebar
                            categories={categories}
                            active={active}
                            setActive={handleCategoryChange}
                        />
                    </div>

                    {/* BLOG SECTION */}

                    <div>

                        {/* GRID */}

                        <AnimatePresence mode="wait">

                            <motion.div
                                key={`${active}-${page}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                            >
                                <BlogGrid blogs={paginatedBlogs} />
                            </motion.div>

                        </AnimatePresence>

                        {/* EXPLORE CATEGORY BLOGS */}

                        {active !== "Latest" && (

                            <div className="flex justify-center mt-12">

                                <a
                                    href={`https://www.edept.co/blogs/${active.toLowerCase().replace(/\s+/g, "-")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2 text-[#10519E] font-semibold text-[15px] hover:gap-3 transition-all duration-300"
                                >
                                    Explore All {active} Blogs

                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>
                                </a>

                            </div>

                        )}
                        {/* PAGINATION */}

                        {totalPages > 1 && (

                            <div className="flex justify-center items-center gap-3 mt-14">

                                {/* PREV */}

                                <button
                                    disabled={page === 1}
                                    onClick={() => setPage((p) => p - 1)}
                                    className="w-11 h-11 rounded-xl border border-gray-200 bg-white text-gray-700 disabled:opacity-40 hover:border-[#10519E] transition"
                                >
                                    ←
                                </button>

                                {/* PAGE NUMBERS */}

                                {Array.from({ length: totalPages }).map((_, i) => {
                                    const pageNum = i + 1;

                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => setPage(pageNum)}
                                            className={`w-11 h-11 rounded-xl text-sm font-medium transition ${page === pageNum
                                                    ? "bg-[#10519E] text-white shadow-md"
                                                    : "bg-white border border-gray-200 text-gray-700 hover:border-[#10519E]"
                                                }`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}

                                {/* NEXT */}

                                <button
                                    disabled={page === totalPages}
                                    onClick={() => setPage((p) => p + 1)}
                                    className="w-11 h-11 rounded-xl border border-gray-200 bg-white text-gray-700 disabled:opacity-40 hover:border-[#10519E] transition"
                                >
                                    →
                                </button>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </section>
    );
}