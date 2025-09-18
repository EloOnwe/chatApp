import { useState } from "react";
import axios from "axios";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setIsLoggedIn } from "../redux/userSlice";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.email) {
      Swal.fire("Oppss!", "Please put your email", "error");
      return;
    } else if (!data.password) {
      Swal.fire("Oppss!", "Please put your password", "error");
      return;
    }

    const values = {
      email: data.email,
      password: data.password,
    };

    try {
      setLoading(true);
      const response = await axios.post(`${backendUrl}/login`, values);
      Swal.fire("Woww", response.data.message, "success");
      dispatch(setIsLoggedIn(response.data.success));
      navigate("/");
      setLoading(false);
    } catch (error) {
      Swal.fire("Opps", error.response.data.message, "error");
    }
    setLoading(false);
  };

  const { isLoggedIn } = useSelector((state) => state.user);
  if (isLoggedIn) {
    const checkUserOnline = async () => {
      try {
        const response = await axios.get(`${backendUrl}/online`);
        console.log("for online", response.data);
        checkUserOnline();
      } catch (error) {}
    };
  }

  // useEffect(() => {
  //   checkUserOnline();
  // }, []);

  return (
    <div className="h-[100vh] pt-45 bg-blue-50 md:pt-32">
      <div className="text-center text-2xl font-bold mb-4 text-blue-400">
        <h1>Login</h1>
      </div>
      <form
        className="rounded-md bg-white px-[1.5rem] py[1rem] w-[80%] h-[50%] mx-auto md:w-[50%] md:h-[60%] "
        onSubmit={handleSubmit}
      >
        <div className=" flex flex-col mb-1">
          <label htmlFor="email" className="mt-4">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="h-[2.5rem] bg-slate-100 px-2 focus:outline-none"
            onChange={handleChange}
          />
        </div>
        <div className=" flex flex-col relative mb-1">
          <label htmlFor="password">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            className="h-[2.5rem] bg-slate-100 px-2 focus:outline-none"
            onChange={handleChange}
          />
          <div
            className="absolute right-3 bottom-[16%] text-xl hover:cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <IoEye /> : <IoMdEyeOff />}
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-400 w-full text-xl font-bold text-white py-1.5 hover:cursor-pointer"
        >
          {loading ? "Loggin in ...." : "Login"}
        </button>
        <p className="text-center mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-red-300 hover:underline decoration-red-500 cursor-pointer"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
