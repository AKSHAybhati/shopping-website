import React from "react";
import img from "../../assets/apple.jpg"

const Landingpage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col md:flex-row justify-around items-center bg-gray-100 px-4 sm:px-6 lg:px-12 xl:px-28 py-12 md:py-0 gap-8 md:gap-4">
      <div className="left flex flex-col gap-4 sm:gap-5 w-full md:w-1/2 max-w-xl">
        <div className="heading text-blue-600 text-base sm:text-lg">NEW COLLECTION</div>
        <div className="para text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">Designed for everyday life.</div>
        <div className="para text-base sm:text-lg max-w-md text-gray-500">
          Curated essentials crafted with intention. Less clutter, more purpose.
        </div>
        <div className="buttons flex flex-wrap gap-3 sm:gap-4">
            <div className="shop px-6 sm:px-8 py-2.5 sm:py-3 bg-black text-white rounded-full text-sm sm:text-base cursor-pointer hover:opacity-90 transition">Shop Now</div>
            <div className="shop px-6 sm:px-8 py-2.5 sm:py-3 text-black rounded-full border-2 text-sm sm:text-base cursor-pointer hover:bg-gray-50 transition">Explore</div>
        </div>
      </div>
      <div className="right w-full md:w-1/3 max-w-sm md:max-w-md">
        <img src={img} alt="product" className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg" />
      </div>
    </div>
  );
};

export default Landingpage;
