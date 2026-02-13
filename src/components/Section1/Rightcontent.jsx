import React from "react";
import RightCard from "./RightCard";
const Rightcontent = (props) => {
  console.log(props);

  return (
    <div
      id="right"
      className="p-4 flex flex-nowrap overflow-x-auto rounded-4xl gap-10 h-full w-2/3">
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
