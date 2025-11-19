import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password);
      }
      navigate("/dashboard");
    } catch (error) {
      alert("Eroare: " + error.message);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-r from-white to-blue-200 p-4 overflow-hidden">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-2 min-h-[600px] relative">
        <div
          className={`absolute delay-100 top-0 bottom-0 w-1/2 bg-gradient-to-br from-blue-300 to-blue-500 transition-all duration-700 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] z-0 ${
            isLogin ? "left-0 rounded-r-[14vh]" : "left-1/2 rounded-l-[14vh]"
          }`}
          style={{
            boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.5)",
          }}
        ></div>
        <div className="p-8 relative z-10 ">
          {isLogin ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <h2 className="text-4xl font-bold mb-4 text-white font-">
                Hello, Welcome!
              </h2>
              <p className="mb-2 text-white">Don't have an account?</p>
              <button
                onClick={() => setIsLogin(false)}
                className="font-semibold border-2 border-white text-white px-[6vh] py-2 rounded-xl hover:bg-white hover:text-blue-400 transition"
              >
                Register
              </button>
            </div>
          ) : (
            <div className="flex flex-col justify-center h-full pb-14">
              <h2 className="text-[4vh] font-bold mb-10 text-gray-600 transition ">
                Create an Account
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <i className="fa-solid fa-user absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"></i>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="relative">
                  <i className="fa-solid fa-envelope absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"></i>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="relative">
                  <i className="fa-solid fa-lock absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"></i>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="relative">
                  <i className="fa-solid fa-lock absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"></i>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-400 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  Register
                </button>
                <p className="text-base text-gray-600">
                  Or login with social platforms
                </p>
                <div>
                  <a
                    href="https://www.google.com"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-google"></i>
                  </a>
                  <a
                    href="https://www.facebook.com"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-facebook"></i>
                  </a>
                  <a
                    href="https://www.github.com"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-github"></i>
                  </a>
                  <a
                    href="https://www.linkedin.com"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-linkedin"></i>
                  </a>
                </div>
              </form>
            </div>
          )}
        </div>
        <div className="p-8 flex flex-col items-center justify-center relative z-10 ">
          {isLogin ? (
            <div className="w-full">
              <h2 className="text-[5vh] font-bold mb-10 text-gray-600 transition ">
                Login
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <i className="fa-solid fa-envelope absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"></i>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="relative">
                  <i className="fa-solid fa-lock absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"></i>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <a
                    href="https://www.google.com"
                    className="text-base text-gray-600 hover:text-blue-600 transition duration-300"
                  >
                    Forgot Password?
                  </a>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-400 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  Login
                </button>
                <p className="text-base text-gray-600">
                  Or login with social platforms
                </p>
                <div>
                  <a
                    href="https://www.facebook.com"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-google"></i>
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-facebook"></i>
                  </a>
                  <a
                    href="https://www.github.com"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-github"></i>
                  </a>
                  <a
                    href="https://www.linkedin.com"
                    className="text-gray-600 text-2xl hover:text-blue-600 mr-4 transition duration-300"
                  >
                    <i class="fa-brands fa-linkedin"></i>
                  </a>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Welcome Back!
              </h2>
              <p className="text-base mb-2 text-white">
                Already have an account?
              </p>
              <button
                onClick={() => setIsLogin(true)}
                className="font-semibold border-2 border-white text-white px-[6vh] py-2 rounded-xl hover:bg-white hover:text-blue-400 transition"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
