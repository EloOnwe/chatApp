import React from "react";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";

const SideBar = () => {
  return (
    <div className="hidden md:flex md:w-[4vw] bg-gray-200">
      <div className="w-full flex justify-center pt-2">
        <IoChatbubbleEllipsesOutline />
      </div>
    </div>
  );
};

export default SideBar;
