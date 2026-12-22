import React from 'react'
import Form from './Form'

const Navbar = ({ setToggle }) => {
  return (
    <div className='p-4 flex rounded items-center bg-black justify-between text-white'>
       
       <div>
        <img width={35} src="https://static.vecteezy.com/system/resources/previews/035/066/209/original/user-avatar-male-illustration-design-free-png.png" alt="" />
       </div>

       <div className='flex gap-6 font-semibold'>
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
       </div>

       <button onClick={() => setToggle((prev) => !prev)} className='p-2 bg-blue-700 text-white cursor-pointer rounded'>
        Create User</button>
    </div>
  )
}

export default Navbar
