import React from "react";
import RightCard from "./RightCard";
const Rightcontent = (props) => {
  console.log(props);

  return (
    <div
      id="right"
      className="mt-6 md:mt-0 p-3 sm:p-4 flex flex-nowrap overflow-x-auto rounded-4xl gap-4 sm:gap-6 lg:gap-10 w-full md:w-2/3 h-[260px] sm:h-[320px] md:h-full">
      {props.users.map(function (elem, idx) {
        return (
          <RightCard
            color={elem.color}
            key={idx}
            id={idx}
            img={elem.img}
            tag={elem.tag}
          />
        );
      })}
    </div>
  );
};

export default Rightcontent;
