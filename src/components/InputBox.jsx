import React from "react";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { LuSendHorizontal } from "react-icons/lu";

const InputBox = ({ setMessage, sendMessage }) => {
  return (
    <div className="flex items-center h-[8vh] py-1">
      <div className="w-[4rem] h-full flex items-center justify-center">
        <MdOutlineEmojiEmotions className="w-[50%] h-[50%] px-1 py-1 hover:bg-gray-200" />
      </div>
      <div className="flex-auto h-full">
        <input
          type="text"
          placeholder="Enter your message"
          className="w-full h-full px-5 outline-0"
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <div className="w-[4rem] h-full flex items-center justify-center">
        <LuSendHorizontal
          className="w-[60%] h-[60%] hover:bg-gray-200 px-1 py-1"
          onClick={() => sendMessage()}
        />
      </div>
    </div>
  );
};

export default InputBox;
