import axios from "axios";
import { FaWhatsapp } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { setIsLoggedIn, setOnline, setUser } from "../redux/userSlice";
import { useDispatch } from "react-redux";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const logOut = async () => {
    try {
      const response = await axios.post(`${backendUrl}/logout`);
      Swal.fire("Woww!", response.data.message, "success");
      dispatch(setOnline(false));
      dispatch(setIsLoggedIn(false));
      dispatch(setUser(null));
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="bg-gray-200  flex items-center justify-between h-[4vh] md:h-[8vh]">
      <div className="flex items-center font-light text-sm ">
        <span className="text-2xl text-green-600 ml-1 mr-3">
          <FaWhatsapp />
        </span>
        <span>WhatsApp-Clone</span>
      </div>
      <div className="mr-4 hover:cursor-pointer" title="Log out">
        <IoMdLogOut onClick={() => logOut()} />
      </div>
    </div>
  );
};

export default Header;
