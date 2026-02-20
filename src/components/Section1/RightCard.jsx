import React from "react";

import RightCardContent from "./RightCardContent";
const RightCard = (props) => {
  return (
    <div className="shrink-0 overflow-hidden relative rounded-4xl w-[260px] sm:w-[300px] md:w-[340px] lg:w-[380px] h-full">
      <img className="h-full w-full object-cover" src={props.img} />
      <RightCardContent color={props.color} id={props.id} tag={props.tag} />
    </div>
  );
};

export default RightCard;
