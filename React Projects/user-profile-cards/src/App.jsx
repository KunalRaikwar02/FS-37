import React from "react";
import "./App.css";

const App = () => {
  const users = [
    {
      id: 1,
      name: "Aarav Sharma",
      profileImage: "https://i.pravatar.cc/150?img=12",
      contact: "+91 9876543210",
    },
    {
      id: 2,
      name: "Priya Verma",
      profileImage: "https://i.pravatar.cc/150?img=47",
      contact: "+91 9876543211",
    },
    {
      id: 3,
      name: "Rahul Mehta",
      profileImage: "https://i.pravatar.cc/150?img=13",
      contact: "+91 9876543212",
    },
    {
      id: 4,
      name: "Ananya Gupta",
      profileImage: "https://i.pravatar.cc/150?img=44",
      contact: "+91 9876543213",
    },
    {
      id: 5,
      name: "Vikram Singh",
      profileImage: "https://i.pravatar.cc/150?img=14",
      contact: "+91 9876543214",
    },
    {
      id: 6,
      name: "Sneha Patel",
      profileImage: "https://i.pravatar.cc/150?img=45",
      contact: "+91 9876543215",
    },
    {
      id: 7,
      name: "Rohan Kapoor",
      profileImage: "https://i.pravatar.cc/150?img=15",
      contact: "+91 9876543216",
    },
    {
      id: 8,
      name: "Kavya Joshi",
      profileImage: "https://i.pravatar.cc/150?img=46",
      contact: "+91 9876543217",
    },
    {
      id: 9,
      name: "Aditya Mishra",
      profileImage: "https://i.pravatar.cc/150?img=16",
      contact: "+91 9876543218",
    },
    {
      id: 10,
      name: "Neha Agarwal",
      profileImage: "https://i.pravatar.cc/150?img=48",
      contact: "+91 9876543219",
    },
    {
      id: 11,
      name: "Karan Malhotra",
      profileImage: "https://i.pravatar.cc/150?img=17",
      contact: "+91 9876543220",
    },
    {
      id: 12,
      name: "Ishita Rao",
      profileImage: "https://i.pravatar.cc/150?img=49",
      contact: "+91 9876543221",
    },
    {
      id: 13,
      name: "Arjun Reddy",
      profileImage: "https://i.pravatar.cc/150?img=18",
      contact: "+91 9876543222",
    },
    {
      id: 14,
      name: "Meera Nair",
      profileImage: "https://i.pravatar.cc/150?img=50",
      contact: "+91 9876543223",
    },
    {
      id: 15,
      name: "Sahil Khanna",
      profileImage: "https://i.pravatar.cc/150?img=19",
      contact: "+91 9876543224",
    },
    {
      id: 16,
      name: "Pooja Desai",
      profileImage: "https://i.pravatar.cc/150?img=51",
      contact: "+91 9876543225",
    },
    {
      id: 17,
      name: "Manish Yadav",
      profileImage: "https://i.pravatar.cc/150?img=20",
      contact: "+91 9876543226",
    },
    {
      id: 18,
      name: "Riya Chawla",
      profileImage: "https://i.pravatar.cc/150?img=52",
      contact: "+91 9876543227",
    },
    {
      id: 19,
      name: "Dev Malhotra",
      profileImage: "https://i.pravatar.cc/150?img=21",
      contact: "+91 9876543228",
    },
    {
      id: 20,
      name: "Simran Kaur",
      profileImage: "https://i.pravatar.cc/150?img=53",
      contact: "+91 9876543229",
    },
  ];

  return (
    <div className="cards">

      {users.map((user) => {
        return (
          <div className="user-card">

            <div className="img-box">
              <img src={user.profileImage}/>
            </div>

            <div className="text">
              <h1>{user.name}</h1>
              <p>{user.contact}</p>
            </div>

            <div className="btn">
              <button>Show Profile</button>
            </div>

          </div>
        );
      })}

    </div>
  );
};

export default App;