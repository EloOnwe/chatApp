import React, { useEffect, useState } from "react";
import ChatHeader from "./ChatHeader";
import axios from "axios";
import LoadingComp from "./LoadingComp";
import ChatList from "./ChatList";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Chats = ({ setSelectedChat, selectedChat }) => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchChats = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/chat`);
      setChats(response.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChats();
  }, []);

  return (
    <div
      className={`bg-gray-300 flex flex-col h-[96vh] md:h-[92vh] md:w-[33vw]  ${
        selectedChat ? "hidden md:flex" : "w-[100vw]"
      }`}
    >
      <ChatHeader
        open={open}
        setOpen={setOpen}
        setSelectedChat={setSelectedChat}
      />
      {loading && (
        <div className="">
          <LoadingComp />
        </div>
      )}
      <div>
        {chats.map((chat) => (
          <ChatList
            key={chat._id}
            chat={chat}
            open={open}
            setSelectedChat={setSelectedChat}
            selectedChat={selectedChat}
            className={`${selectedChat ? "bg-gray-300 " : ""}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Chats;
