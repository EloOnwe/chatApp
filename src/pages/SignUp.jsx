import { useState } from "react";
import axios from "axios";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import { Link } from "react-router-dom";

import Swal from "sweetalert2";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordC, setShowPasswordC] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.name) {
      Swal.fire("Oppss!", "Please put your name", "error");
      return;
    } else if (!data.email) {
      Swal.fire("Oppss!", "Please put your email", "error");
      return;
    } else if (!emailRegex.test(data.email)) {
      Swal.fire("Opps", "Please put valid email", "error");
      return;
    } else if (!data.password) {
      Swal.fire("Oppss!", "Please put your password", "error");
      return;
    } else if (data.password.length < 6) {
      Swal.fire(
        "Sorry",
        "Password should be equal or greater than six",
        "error"
      );
      return;
    } else if (!data.cpassword) {
      Swal.fire("Oppss!", "Please confirm the password", "error");
      return;
    } else if (data.password !== data.cpassword) {
      Swal.fire("Oppss", "Please your passwords do not match");
      return;
    }
    const values = {
      name: data.name,
      email: data.email,
      password: data.password,
    };

    try {
      setLoading(true);
      const response = await axios.post(`${backendUrl}/register`, values);
      Swal.fire("Woww", response.data.message, "success");
      setLoading(false);
    } catch (error) {
      Swal.fire("Opps", error.response.data.message, "error");
      setLoading(false);
    }
  };

  return (
    <div className="h-[100vh] pt-45 bg-blue-50 md:pt-32">
      <div className="text-center text-2xl font-bold mb-4 text-blue-400">
        <h1>Sign Up</h1>
      </div>
      <form
        className="rounded-md bg-white px-[1.5rem] py[1rem] w-[80%] h-[70%] mx-auto md:w-[50%] md:h-[80%] "
        onSubmit={handleSubmit}
      >
        <div className=" flex flex-col mb-1">
          <label htmlFor="name" className="text-xl">
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="h-[2.5rem] bg-slate-100 px-2 focus:outline-none"
            onChange={handleChange}
          />
        </div>
        <div className=" flex flex-col mb-1">
          <label htmlFor="email">Email</label>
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
        <div className=" relative flex flex-col mb-1">
          <label htmlFor="cpassword">Confirm Password</label>
          <input
            type={showPasswordC ? "text" : "password"}
            name="cpassword"
            id="cpassword"
            className="h-[2.5rem] bg-slate-100 px-2 focus:outline-none"
            onChange={handleChange}
          />
          <div
            className="absolute right-3 bottom-[16%] text-xl hover:cursor-pointer"
            onClick={() => setShowPasswordC(!showPasswordC)}
          >
            {showPasswordC ? <IoEye /> : <IoMdEyeOff />}
          </div>
        </div>
        <button
          type="submit"
          className="bg-blue-400 w-full text-xl font-bold text-white py-1.5 hover:cursor-pointer"
        >
          {loading ? "Submitting....." : "Submit"}
        </button>
        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-red-300 hover:underline decoration-red-500 cursor-pointer"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
