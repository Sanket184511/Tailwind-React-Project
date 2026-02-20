import React from "react";
import { ArrowRight } from "lucide-react";
const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
      <h2 className="bg-white h-10 w-10 flex items-center justify-center rounded-full text-lg sm:text-xl font-semibold">
        {props.id + 1}
      </h2>
      <div>
        <p className="text-shadow-2xs text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-white mb-6 sm:mb-10 lg:mb-12">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque
          accusamus ipsum repellat vero!
        </p>
        <div className="flex items-center justify-between gap-3">
          <button
            style={{ backgroundColor: props.color }}
            className="text-white font-medium rounded-full px-5 sm:px-7 md:px-8 py-2 text-xs sm:text-sm">
            {props.tag}
          </button>
          <button className="text-white font-medium rounded-full px-2 sm:px-3 py-2">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
