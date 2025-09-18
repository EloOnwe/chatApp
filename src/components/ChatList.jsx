import { useSelector } from "react-redux";

const ChatList = ({ chat, open, setSelectedChat, selectedChat }) => {
  const { user } = useSelector((state) => state.user);

  const otherUser = chat?.users?.find((u) => u._id !== user?._id);

  const handleClick = (chat) => {
    setSelectedChat(chat);
  };

  const isActive = selectedChat?._id === chat._id;

  return (
    <div className=" mt-2 px-2">
      {!open && (
        <div
          className={`flex gap-4 items-center rounded-lg px-2 py-2 hover:bg-gray-200 cursor-default w-full
          ${isActive ? "bg-gray-200" : ""}  `}
          onClick={() => handleClick(chat)}
        >
          <div>
            {chat.isGroupChat ? (
              <img
                src={chat.group_profile}
                alt="profile"
                className="w-14 h-14 rounded-full object-cover"
              />
            ) : (
              <img
                src={otherUser.profile_pic}
                alt="profile"
                className="w-14 h-14 rounded-full object-cover"
              />
            )}
          </div>
          <div className="font-medium text-[1.1rem]">
            {chat.isGroupChat ? chat.chatName : otherUser.name}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatList;
