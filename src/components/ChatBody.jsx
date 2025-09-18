import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import ScrollableFeed from "react-scrollable-feed";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const ChatBody = ({ selectedChat }) => {
  const [allMessages, setAllMessages] = useState(null);
  const { user } = useSelector((state) => state.user);

  const getMessages = async () => {
    try {
      const response = await axios.get(
        `${backendUrl}/message/${selectedChat._id}`
      );
      setAllMessages(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMessages();
  }, [selectedChat]);

  return (
    <div className="bg-gray-200 h-[76vh] overflow-y-auto">
      {allMessages &&
        allMessages.map((message) => {
          return (
            <div
              key={message._id}
              className={`flex mb-2 px-2  ${
                message?.sender._id === user._id ? "justify-end" : ""
              }`}
            >
              <span
                className={`px-3 py-2 max-w-[50%] flex rounded-md ${
                  message.sender._id === user._id
                    ? "bg-lime-200"
                    : "bg-blue-100"
                }  `}
              >
                {message.text}
              </span>
            </div>
          );
        })}
    </div>
  );
};

export default ChatBody;
