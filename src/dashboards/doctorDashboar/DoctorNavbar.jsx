import React from 'react'
import loginlogo from '../../assets/images/loginlogo.png'
import { FaUserCircle } from "react-icons/fa";

const DoctorNavbar = () => {
  return (
       <div>
    <nav className="w-full flex items-center justify-between px-6 py-3 ">
        <div className="flex items-center">
        <img
          src={loginlogo}
          alt="Logo"
          className="h-10 w-auto"
        />
      </div>
      <div className='flex items-center space-x-6 font-medium bg-blue-50 rounded-full py-4'>
        <a href="/doctordashboard" className="hover:text-blue-500 ">Dashboard</a>
        <a href="/attendance" className="hover:text-blue-500">Attendance</a>
        <a href="/leaves" className="hover:text-blue-500">Leaves</a>
        <a href="/people" className="hover:text-blue-500">People</a>
        <a href="/teams" className="hover:text-blue-500">Teams</a>
        <a href="/assessment" className="hover:text-blue-500">Assessment</a>
        <FaUserCircle className="w-8 h-8 text-gray-400 cursor-pointer" />

      </div>
    </nav>
</div>
  )
}

export default DoctorNavbar