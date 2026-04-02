import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContent } from "../context/AppContext.jsx";

const Login = () => {
  const navigate = useNavigate();
  const { backendUri, setIsLoggedin, getUserData } = useContext(AppContent);

  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      axios.defaults.withCredentials = true;

      if (state === "Sign Up") {
        const { data } = await axios.post(
          backendUri + "/api/auth/register",
          { name, email, password }
        );

        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(
          backendUri + "/api/auth/login",
          { email, password }
        );

        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50 relative">
      <img
        src={assets.logo}
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 w-28 sm:w-32 cursor-pointer"
        alt="logo"
      />

      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-2 text-center">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </h2>

        <p className="text-gray-500 text-center mb-6">
          {state === "Sign Up"
            ? "Create your account"
            : "Login to your account"}
        </p>

        <form onSubmit={onSubmitHandler} className="space-y-4">
          {state === "Sign Up" && (
            <div className="flex items-center border rounded-lg px-3 py-2">
              <img src={assets.person_icon} alt="" className="w-5 mr-2" />
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Full name"
                required
                className="w-full outline-none"
              />
            </div>
          )}

          <div className="flex items-center border rounded-lg px-3 py-2">
            <img src={assets.mail_icon} alt="" className="w-5 mr-2" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email"
              required
              className="w-full outline-none"
            />
          </div>

          <div className="flex items-center border rounded-lg px-3 py-2">
            <img src={assets.lock_icon} alt="" className="w-5 mr-2" />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Password"
              required
              className="w-full outline-none"
            />
          </div>

          <p
            onClick={() => navigate("/reset-password")}
            className="text-sm text-right text-blue-500 cursor-pointer"
          >
            Forgot password?
          </p>

          <button className="w-full py-2.5 rounded-full bg-black text-white hover:scale-105 transition">
            {state}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          {state === "Sign Up"
            ? "Already have an account?"
            : "Don’t have an account?"}{" "}
          <span
            onClick={() =>
              setState(state === "Sign Up" ? "Login" : "Sign Up")
            }
            className="underline cursor-pointer font-medium"
          >
            {state === "Sign Up" ? "Login" : "Sign Up"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
