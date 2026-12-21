import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Usercard from "./components/Usercard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);

  return (
    <div className="min-h-screen bg-gray-100 px-5 py-10">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          User Management
        </h1>

        <div className="flex justify-center mb-12">
          {toggle ? <Register setUsers={setUsers} setToggle={setToggle} /> : <Login setToggle={setToggle}/> }
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Registered Users ({users.length})
        </h2>

        <div className="flex flex-wrap justify-center md:justify-start gap-6">
          {users.map((elem, index) => (
            <Usercard user={elem} key={index} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default App;
