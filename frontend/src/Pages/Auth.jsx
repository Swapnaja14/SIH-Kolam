import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import kolamImg from "../assets/kolam.png";
import kolam2 from "../assets/kolam3.png";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  // Check if JWT exists in localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (token) fetchCurrentUser(token);
  }, []);

  const fetchCurrentUser = async (token) => {
    try {
      const userRes = await axios.get("http://localhost:8000/user/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(userRes.data);
      setIsLogin(true);
    } catch (err) {
      console.error(err.response?.data || err.message);
      localStorage.removeItem("jwt");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!isLogin) {
        // REGISTER
        const res = await axios.post("http://localhost:8000/user/signup", {
          fullname: fullName,
          email,
          password,
        });
        console.log("User registered:", res.data);
        alert("Registered successfully! Please login.");
        setIsLogin(true);
        setFullName("");
        setPassword("");
        setEmail("");
      } else {
        // LOGIN
        const res = await axios.post(
          "http://localhost:8000/user/signin",
          new URLSearchParams({ username: email, password }),
          { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
        );
        console.log("Logged in:", res.data);

        // Store JWT in localStorage
        localStorage.setItem("jwt", res.data.access_token);

        // Fetch current user
        fetchCurrentUser(res.data.access_token);
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.detail || "Something went wrong");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setUser(null);
    setIsLogin(false);
    setEmail("");
    setPassword("");
    setFullName("");
    alert("Logged out successfully");
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-[#eee2d9] relative overflow-hidden">
      {/* Left Kolam Image */}
      <div className="lg:w-1/2 hidden lg:block flex justify-center items-center bg-[#eee2d9]">
        <img
          src={kolam2}
          alt="kolam background"
          className="w-full h-auto max-h-[600px] object-cover"
        />
      </div>

      {/* Absolute decorative Kolam */}
      <img
        src={kolamImg}
        alt="kolam decorative"
        className="hidden lg:block absolute top-20 right-20 w-60 h-60 object-cover z-0 absolute top-[10px] right-[480px]"
      />

      {/* Auth Form */}
      <div className="lg:w-1/2 flex justify-center items-center p-6 absolute top-[100px] right-0">
        <div className="w-full max-w-md border-[2px] border-gray-300 rounded-xl p-6 bg-[#eee2d9] shadow-lg z-10">
          {!user ? (
            <>
              <h1 className="text-2xl font-semibold text-center mb-4">
                {isLogin ? "WELCOME BACK" : "CREATE ACCOUNT"}
              </h1>
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {!isLogin && (
                  <div>
                    <label htmlFor="fullName" className="block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter Your Full Name"
                      className="w-full rounded p-2 bg-gray-200 outline-none border-b-[2px] border-gray-400"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="email" className="block mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                    className="w-full rounded p-2 bg-gray-200 outline-none border-b-[2px] border-gray-400"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Your Password"
                    className="w-full rounded p-2 bg-gray-200 outline-none border-b-[2px] border-gray-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white p-2 rounded hover:scale-105 transition-transform"
                >
                  {isLogin ? "Sign In" : "Sign Up"}
                </button>
              </form>

              <div className="flex items-center gap-2 my-4 w-full">
                <hr className="flex-1 border-gray-400" />
                <span className="text-gray-500">or</span>
                <hr className="flex-1 border-gray-400" />
              </div>

              <button className="w-full border-2 border-gray-300 rounded p-2 flex justify-center items-center gap-2 hover:scale-105 transition-transform">
                <FontAwesomeIcon icon={faGoogle} className="text-red-600" />
                {isLogin ? "Sign In with Google" : "Sign Up with Google"}
              </button>

              <p
                className="mt-4 text-center text-blue-600 font-semibold cursor-pointer"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin
                  ? "Don't have an account? Register"
                  : "Already have an account? Sign In"}
              </p>
            </>
          ) : (
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-4">Hello, {user.fullname}</h2>
              <p className="mb-4">Email: {user.email}</p>
              <button
                onClick={handleLogout}
                className="w-full bg-red-600 text-white p-2 rounded hover:scale-105 transition-transform"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
