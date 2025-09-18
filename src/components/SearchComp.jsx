import axios from "axios";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const SearchComp = ({ searchedUser, setOpen, setSelectedChat }) => {
  const createNewChat = async (userId) => {
    try {
      const response = await axios.post(`${backendUrl}/chat`, { userId });
      setSelectedChat(response.data);
      return;
    } catch (error) {
      console.log(error);
    }
  };
  const handleSearchUser = (userId) => {
    createNewChat(userId);

    setOpen(false);
  };

  return (
    <div className=" w-[29%] h-[74%] absolute mt-23 rounded ">
      {searchedUser?.map((user) => (
        <div
          key={user._id}
          className="flex gap-4  items-center hover:bg-gray-200 hover:cursor-default"
          onClick={() => handleSearchUser(user._id)}
        >
          <div>
            <img
              src={user.profile_pic}
              alt="profile"
              className="w-14 rounded-full"
            />
          </div>
          <div className="font-medium text-[1.1rem]">{user.name}</div>
        </div>
      ))}
    </div>
  );
};

export default SearchComp;
