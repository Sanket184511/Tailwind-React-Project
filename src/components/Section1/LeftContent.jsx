import React from "react";
import Hero from "./Hero";
import Arrow from "./Arrow";
const LeftContent = () => {
  return (
    <div className="w-full md:w-1/3 h-auto md:h-full flex flex-col justify-between gap-8">
      <Hero />
      <Arrow />
    </div>
  );
};

export default LeftContent;
