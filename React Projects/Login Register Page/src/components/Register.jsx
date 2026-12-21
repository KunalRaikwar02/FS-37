import React, { useState } from "react";

const Register = ({ setToggle, setUsers }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers((prev) => [...prev, formData]);

    setFormData({
      name: "",
      email: "",
      password: "",
      image: "",
      phone: "",
      college: "",
      course: "",
    });
  };

  return (
    <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-md">

      <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
        Create Account
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>

          <input
            value={formData.name}
            required
            name="name"
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            type="text"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>

          <input
            value={formData.email}
            required
            name="email"
            onChange={handleChange}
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
            value={formData.password}
            required
            name="password"
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Profile Image URL
          </label>

          <input
            value={formData.image}
            required
            name="image"
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            type="url"
            placeholder="Paste image URL"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>

          <input
            value={formData.phone}
            required
            name="phone"
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            type="tel"
            placeholder="Enter your phone number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            College Name
          </label>

          <input
            value={formData.college}
            required
            name="college"
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            type="text"
            placeholder="Enter your college name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course
          </label>

          <select
            value={formData.course}
            required
            name="course"
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
          >
            <option value="">Select Course</option>
            <option value="B.Tech">B.Tech</option>
            <option value="BCA">BCA</option>
            <option value="MCA">MCA</option>
            <option value="BBA">BBA</option>
          </select>
        </div>

        <button className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
          Register
        </button>

      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Already have an account?{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-600 font-semibold cursor-pointer hover:underline"
        >
          Login here
        </span>
      </p>

    </div>
  );
};

export default Register;
