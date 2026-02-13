import React from "react";
import LeftContent from "./LeftContent";
import Rightcontent from "./Rightcontent";

const Page1Content = (props) => {
  return (
    <div className="pb-16 pt-6 flex items-center gap-10 px-18 h-[90vh]  ">
      <LeftContent />
      <Rightcontent users={props.users} />
    </div>
  );
};

export default Page1Content;
