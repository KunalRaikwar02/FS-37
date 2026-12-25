import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Usercard from "./Components/Usercard";
import Form from "./Components/Form";

const App = () => {

  const [toggle, setToggle] = useState(true);
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem("users")) || []);
  const [updatedData, setUpdatedData] = useState(null)

  const deleteUser = (id) => {
    let filterUser = users.filter((val) => val.id !== id)
    setUsers(filterUser);
    localStorage.setItem("users", JSON.stringify(filterUser))
  }

  return (
    <div className="p-3 h-screen flex flex-col gap-4 ">
      <Navbar setToggle={setToggle} />
      {toggle ? (
        <div className="flex flex-wrap gap-4">
          {
            users.map((elem) => {
              return <Usercard deleteUser={deleteUser} key={elem.id} user={elem} setToggle={setToggle} setUpdatedData={setUpdatedData} />
            })
          }
        </div>
      ) : (
        <div className="flex justify-center items-center h-[70%]">
          <Form setUsers={setUsers} setToggle={setToggle} users={users} updatedData={updatedData} setUpdatedData={setUpdatedData} />
        </div>
      )}
    </div>
  );
};

export default App;
