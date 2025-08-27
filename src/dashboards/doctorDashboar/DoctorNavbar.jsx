import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import loginlogo from '../../assets/images/loginlogo.png';
import { FaUserCircle } from "react-icons/fa";

const DoctorNavbar = () => {
  const navigate = useNavigate();

  const activeClass =
    "bg-blue-800 text-white rounded-full px-4 py-2 transition-colors duration-200";
  const normalClass =
    "text-black px-4 py-2 hover:text-blue-500 transition-colors duration-200";

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("currentPatientId");
    navigate("/"); // redirect to login page
  };

  return (
    <div>
      <nav className="w-full flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={loginlogo}
            alt="Logo"
            className="h-10 w-auto"
          />
        </div>

        {/* Navigation Links */}
        <div className="flex items-center space-x-4 font-medium bg-blue-200 rounded-full px-6 py-3">
          <NavLink to="/doctordashboard" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            Dashboard
          </NavLink>
          <NavLink to="/attendance" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            Attendance
          </NavLink>
          <NavLink to="/leaves" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            Leaves
          </NavLink>
          <NavLink to="/people" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            People
          </NavLink>
          <NavLink to="/teams" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            Teams
          </NavLink>
          <NavLink to="/assessment" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            Assessment
          </NavLink>

          {/* Profile Icon */}
          <FaUserCircle className="w-8 h-8 text-gray-500" />

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default DoctorNavbar;
