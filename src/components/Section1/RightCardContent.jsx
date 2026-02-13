import React from "react";
import { ArrowRight } from "lucide-react";
const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8  flex flex-col justify-between">
      <h2 className="bg-white h-10 w-10 flex items-center text-xl font-semibold justify-center rounded-full">
        {props.id + 1}
      </h2>
      <div>
        <p className="text-shadow-2xs text-xl leading-relaxed text-white mb-12">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque
          accusamus ipsum repellat vero!
        </p>
        <div className="flex justify-between">
          <button
            style={{ backgroundColor: props.color }}
            className="text-white font-medium rounded-full px-8 py-2">
            {props.tag}
          </button>
          <button className="text-white font-medium rounded-full px-3 py-2">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
