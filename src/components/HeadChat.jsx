import { useSelector } from "react-redux";
import { FaArrowLeftLong } from "react-icons/fa6";

const HeadChat = ({ selectedChat, setSelectedChat }) => {
  const { user } = useSelector((state) => state.user);

  const otherUser = selectedChat?.users?.find((u) => u._id !== user?._id);

  return (
    <div className="bg-gray-300 shadow-sm w-[100vw] md:w-[63vw] h-[8vh] flex relative">
      <div className="flex items-center gap-1">
        <img
          src={otherUser?.profile_pic}
          alt="profile"
          className="w-8 h-8 rounded-full ml-4"
        />
        <div>
          <h2>{otherUser?.name}</h2>
        </div>
      </div>
      <FaArrowLeftLong
        onClick={() => setSelectedChat(null)}
        className="absolute right-6 mt-4 md:hidden"
      />
    </div>
  );
};

export default HeadChat;
