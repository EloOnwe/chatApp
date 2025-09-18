import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import HeadChat from "./HeadChat";
import ChatBody from "./ChatBody";
import InputBox from "./InputBox";
import { useState } from "react";
import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const ChatBox = ({ selectedChat, setSelectedChat }) => {
  const [message, setMessage] = useState(null);

  const sendMessage = async () => {
    try {
      const data = { text: message, chatId: selectedChat._id };
      const response = await axios.post(`${backendUrl}/message`, data);

      console.log("from chat box", response.data.text);
    } catch (error) {}
  };

  return (
    <div className={`${selectedChat ? "" : "hidden md:flex"}`}>
      {selectedChat ? (
        <div>
          <div>
            <HeadChat
              selectedChat={selectedChat}
              setSelectedChat={setSelectedChat}
            />
          </div>
          <div>
            <ChatBody selectedChat={selectedChat} />
          </div>
          <div>
            <InputBox
              setMessage={setMessage}
              message={message}
              sendMessage={sendMessage}
            />
          </div>
        </div>
      ) : (
        <div className="bg-gray-200 w-[63vw] flex flex-col items-center justify-center">
          <div className="">
            <IoChatbubbleEllipsesOutline className="w-[5rem] h-[5rem] text-green-800" />
          </div>
          <h3 className="text-2xl">WhatsApp Clone for windows</h3>
          <p>
            Send and receive messages online using whatsapp clone app.{" "}
          </p>{" "}
        </div>
      )}
    </div>
  );
};

export default ChatBox;

// className={`${selectedChat ? "flex w-[100vw] md:[63vw]" : "hidden"}`}

//  {selectedChat ? (
//         <div className="flex flex-col w-full ">
//           <div className="h-[3rem] relative">
//             <HeadChat selectedChat={selectedChat} />
//             <div className="absolute top-[25%] cursor-pointer text-2xl right-2 md:hidden">
//             </div>
//           </div>
//           <div className="flex-1 bg-gray-200  overflow-y-auto">
//             <ChatBody selectedChat={selectedChat} />
//           </div>
//           <div className="h-[3rem]">
//             <InputBox
//               setMessage={setMessage}
//               message={message}
//               sendMessage={sendMessage}
//             />
//           </div>
//         </div>
//       ) : (
//         <div className="">
//           <div className="">
//             <IoChatbubbleEllipsesOutline className="w-[5rem] h-[5rem] text-green-800" />
//           </div>
//           <h3 className="text-2xl">WhatsApp Clone for windows</h3>
//           <p>Send and receive messages online using whatsapp clone app. </p>
//         </div>
//       )}
