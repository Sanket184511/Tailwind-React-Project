import React from "react";

const Navbar = () => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-18">
      <h4 className="bg-black text-white uppercase px-6 py-2 rounded-full text-xs sm:text-sm md:text-base">
        Target Audience
      </h4>
      <button className="bg-gray-200 px-5 sm:px-6 py-2 uppercase rounded-full text-[10px] sm:text-xs md:text-sm tracking-widest text-center">
        Digital Banking Platform
      </button>
    </div>
  );
};

export default Navbar;
