import axios from "axios";
import { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import SearchComp from "./SearchComp";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const ChatHeader = ({ open, setOpen, setSelectedChat }) => {
  const [search, setSearch] = useState("");
  const [searchedUser, setSearchedUser] = useState([]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!search) {
        setOpen(false);
      } else if (search) {
        const response = await axios.get(`${backendUrl}/user?search=${search}`);

        setSearchedUser(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="h-[14vh] flex flex-col justify-between px-2">
      <div className="px-2.5 py-2.5 text-xl font-medium">
        <h2>Chats</h2>
      </div>
      <form onSubmit={handleFormSubmit}>
        <div className="relative">
          <input
            type="text"
            placeholder="Search or start a new chat"
            className="pb-1.5 pl-7 h-[1.5rem] border-0 border-b-2 outline-0 w-full"
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="submit"
            onClick={() => search && setOpen(!open)}
            className="absolute bottom-[0.4rem] ml-2 scale-x-[-1] block  rounded-full outline-0 hover:cursor-pointer"
          >
            <IoIosSearch />
          </button>
        </div>
      </form>
      {open && (
        <SearchComp
          searchedUser={searchedUser}
          setOpen={setOpen}
          setSelectedChat={setSelectedChat}
        />
      )}
    </div>
  );
};

export default ChatHeader;
