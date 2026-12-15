import React from "react";

const Login = ({ setToggle }) => {
  return (
    <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-md">

      <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">
        Welcome Back
      </h1>

      <p className="text-gray-500 text-sm text-center mb-6">
        Login to your account
      </p>

      <form className="flex flex-col gap-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>

          <input
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>

          <input
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <button className="p-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
          Login
        </button>

      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Don't have an account?{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-600 font-semibold cursor-pointer hover:underline"
        >
          Register here
        </span>
      </p>

    </div>
  );
};

export default Login;
