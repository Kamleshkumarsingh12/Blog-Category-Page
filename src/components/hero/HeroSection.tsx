{/*This was the old ui that we discussed on the call for the hero section. Below one is the new implementation */}
// import HeroText from "./HeroText";
// import TrendingSlider from "./TrendingSlider";
// import { blogs } from "./data";

// export default function HeroSection() {
//   return (

//     <section className="relative bg-gradient-to-b from-[#F8FAFC] to-white py-20 overflow-hidden">
//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-stretch">

//         {/* Top Right Blue Blob */}
//         <div className="absolute top-10 right-0 w-[420px] h-[420px] bg-blue-100 rounded-full blur-[120px] opacity-40 pointer-events-none"></div>

//         {/* Bottom Left Yellow Blob */}
//         <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-orange-100 rounded-full blur-[110px] opacity-40 pointer-events-none"></div>

//         {/* Center Soft Glow */}
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-blue-50 rounded-full blur-[140px] opacity-30 pointer-events-none"></div>

//         {/* LEFT */}
//         <HeroText />

//         {/* RIGHT */}
//         <div className="w-full max-w-[600px] mx-auto md:mx-0">
//           <TrendingSlider blogs={blogs} />
//         </div>

//       </div>
//       <div className="absolute right-0 top-0 w-72 h-72 bg-yellow-100 rounded-full blur-3xl opacity-30"></div>
//     </section>
//   );
// }








import HeroText from "./HeroText";
import TrendingSlider from "./TrendingSlider";
import { blogs } from "./data";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F9FC] py-24">

      {/* GRID BACKGROUND */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #10519E 1px, transparent 1px),
            linear-gradient(to bottom, #10519E 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* TOP BLUE GLOW */}
      <div className="absolute top-[-120px] right-[-100px] w-[520px] h-[520px] bg-blue-200 rounded-full blur-[140px] opacity-30" />

      {/* CENTER LIGHT */}
      <div className="absolute top-[30%] left-[45%] w-[420px] h-[420px] bg-blue-100 rounded-full blur-[150px] opacity-20" />

      {/* BOTTOM ORANGE GLOW */}
      <div className="absolute bottom-[-120px] left-[-100px] w-[420px] h-[420px] bg-orange-100 rounded-full blur-[130px] opacity-30" />

      <div className="relative max-w-[1450px] mx-auto px-10 grid lg:grid-cols-[0.95fr_1.05fr] gap-32 items-center">

        {/* LEFT */}
        <div className="relative z-10">
          <HeroText />
        </div>

        {/* RIGHT */}
        <div className="relative flex justify-end pl-6">

          {/* Main Slider */}
          <div className="relative z-10 w-full max-w-[640px] transition duration-500 hover:-translate-y-1">
            <TrendingSlider blogs={blogs} />
          </div>

        </div>

      </div>
    </section>
  );
}