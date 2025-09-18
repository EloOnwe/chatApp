import { useEffect } from "react";
import ChatPage from "./pages/ChatPage";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setOnline, setUser } from "./redux/userSlice";
import Swal from "sweetalert2";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const App = () => {
  axios.defaults.withCredentials = true;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoggedIn, online } = useSelector((state) => state.user);

  // Check if user is logged in and get status
  useEffect(() => {
    if (isLoggedIn) {
      const checkOnline = async () => {
        try {
          const response = await axios.get(`${backendUrl}/online`, {
            withCredentials: true,
          });
          dispatch(setOnline(response.data.status));
          dispatch(setUser(response.data.user));
          navigate("/");
        } catch (err) {
          Swal.fire("Error", "Unauthorised please login", "error");
          dispatch(setOnline(false));
        }
      };
      checkOnline();
    } else {
      dispatch(setOnline(false));
    }
  }, [dispatch]);

  // Redirect depending on status
  useEffect(() => {
    if (!online) {
      navigate("/login");
    }
  }, [online, dispatch]);

  return (
    <div className="w-[100vw] h-[100vh]">
      <Routes>
        <Route path="/" exact element={<ChatPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<SignUp />} />
      </Routes>
    </div>
  );
};

export default App;
