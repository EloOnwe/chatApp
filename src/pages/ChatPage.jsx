import { useState } from "react";
import ChatBox from "../components/ChatBox";
import Chats from "../components/Chats";
import Header from "../components/Header";
import SideBar from "../components/SideBar";
const ChatPage = () => {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="flex flex-col w-[100vw] h-[100vh] ">
      <Header />
      <div className="flex h-[92vh] w-[100vw]">
        <SideBar />

        <div className="flex">
          <Chats
            selectedChat={selectedChat}
            setSelectedChat={setSelectedChat}
          />
          <ChatBox
            selectedChat={selectedChat}
            setSelectedChat={setSelectedChat}
          />
        </div>
      </div>
    </div>
  );
};
export default ChatPage;
