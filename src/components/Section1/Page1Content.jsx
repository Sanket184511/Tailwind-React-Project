import React from "react";
import LeftContent from "./LeftContent";
import Rightcontent from "./Rightcontent";

const Page1Content = (props) => {
  return (
    <div className="pt-6 pb-12 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-10 px-4 sm:px-6 lg:px-18 min-h-[70vh] md:min-h-[90vh]">
      <LeftContent />
      <Rightcontent users={props.users} />
    </div>
  );
};

export default Page1Content;
