import React from "react";

const Usercard = ({ user, setToggle }) => {
  return (
    <div className="w-full sm:w-64 bg-white p-5 rounded-xl shadow-md border border-gray-200">

      <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-blue-500">
        <img
          className="h-full w-full object-cover"
          src={user.image}
          alt={user.name}
        />
      </div>

      <div className="text-center mt-4">
        <h1 className="text-lg font-bold text-gray-800">
          {user.name}
        </h1>

        <p className="text-sm text-gray-500 mt-1 break-all">
          {user.email}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          Phone: {user.phone}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          College: {user.college}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          Course: {user.course}
        </p>

      </div>

      <button className="w-full mt-5 p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition">
        Delete
      </button>

    </div>
  );
};

export default Usercard;
