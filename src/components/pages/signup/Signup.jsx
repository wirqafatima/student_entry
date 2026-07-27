import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../../../store/slices/auth.slice";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    let formInfo = { email, password };
    dispatch(register(formInfo));
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
  <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
    
    {/* Form Heading */}
    <h2 className="text-center text-3xl font-extrabold text-blue-600 tracking-wide mb-10">
      Account Login
    </h2>

    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Email Input */}
      <div>
        <label htmlFor="email" className="block text-base font-semibold text-indigo-700 mb-2">
          Email:
        </label>
        <input
          className="w-full bg-white border-2 border-blue-400 focus:border-indigo-600 px-4 py-3 rounded-xl focus:outline-none transition-colors text-gray-800 placeholder-indigo-300"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          name="email"
          id="email"
          placeholder="Enter your email"
          autoComplete="off"
          required
        />
      </div>

      {/* Password Input */}
      <div>
        <label htmlFor="password" className="block text-base font-semibold text-indigo-700 mb-2">
          Password:
        </label>
        <input
          className="w-full bg-white border-2 border-blue-400 focus:border-indigo-600 px-4 py-3 rounded-xl focus:outline-none transition-colors text-gray-800 placeholder-indigo-300"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          name="password"
          id="password"
          placeholder="Enter your password"
          autoComplete="off"
          required
        />
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <button 
          type="submit" 
          className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-400 text-white font-bold text-lg rounded-xl shadow-md transition-all duration-200 active:scale-[0.98]"
        >
          Signup
        </button>
      </div>

    </form>
  </div>
</div>
  );
};
export default Signup;