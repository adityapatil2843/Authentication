import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { AppContent } from "../context/AppContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, backendUri, setUserData, isLoggedin, setIsLoggedin } =
    useContext(AppContent);

  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(
        backendUri + "/api/auth/send-verify-otp"
      );

      if (data.success) {
        navigate("/email-verify");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUri + "/api/auth/logout");

      if (data.success) {
        setIsLoggedin(false);
        setUserData(false);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full flex justify-between items-center px-6 sm:px-12 py-4 absolute top-0 z-50">
      <img src={assets.logo} className="w-28 sm:w-32 cursor-pointer" alt="logo" />

      {userData ? (
        <div className="relative group cursor-pointer">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-semibold text-lg">
            {userData.name[0].toUpperCase()}
          </div>

          <div className="absolute right-0 mt-2 hidden group-hover:block">
            <ul className="bg-white shadow-lg rounded-lg text-sm py-2 w-40 border">
              {!userData.isAccountVerified && (
                <li
                  onClick={sendVerificationOtp}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer transition"
                >
                  Verify Email
                </li>
              )}

              <li
                onClick={logout}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer transition"
              >
                Logout
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full hover:scale-105 transition duration-200"
        >
          Login
          <img src={assets.arrow_icon} alt="" className="w-4" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
