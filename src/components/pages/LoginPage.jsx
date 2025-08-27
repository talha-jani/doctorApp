import React from "react";
import loginImage from "../../assets/images/loginImage.png"; 
import loginlogo from "../../assets/images/loginlogo.png";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaRegUser } from "react-icons/fa6";
import { RiLockPasswordFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  // Validation schema
  const validationSchema = Yup.object({
    username: Yup.string().required("Username is Required"),
    password: Yup.string().min(6, "Too Short").required("Password is Required"),
    role: Yup.string().oneOf(["doctor", "patient"], "Select a Role").required("Role is Required")
  });

  return (
    <div className="h-screen grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      {/* Left - Form Content */}
      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <img src={loginlogo} alt="" className="mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6 text-center text-black-600 uppercase">Login</h2>
          <h4 className="mb-8 text-center">How to i get started lorem ipsum dolor at?</h4>

          <Formik
            initialValues={{ username: '', password: '', role: '' }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              const { username, password, role } = values;
              localStorage.setItem("userRole", role.toLowerCase());

              if (role === "doctor") {
                navigate('/doctordashboard');
              } 
              else if (role === "patient") {
                // Get all patients from localStorage
                const storedPatients = JSON.parse(localStorage.getItem("patientsData")) || [];

                // Try to find the matching patient (you can match by name or contact)
                const foundPatient = storedPatients.find(
                  (p) => p.name.toLowerCase() === username.toLowerCase() && p.password === password
                );

                if (foundPatient) {
                  // Save the current patient ID so dashboard can load their data
                  localStorage.setItem("currentPatientId", foundPatient.id);
                  navigate('/patientdashboard');
                } else {
                  alert("Invalid patient credentials");
                }
              } 
              else {
                alert("Invalid Role");
              }
            }}
          >
            <Form className="space-y-4">
              <div className="relative">
                <FaRegUser className="absolute top-1/2 left-3 mb-1 w-5 h-5 transform -translate-y-1/2" />
                <Field
                  type="text"
                  name="username"
                  placeholder="Username"
                  className="w-full px-4 py-2 pl-10 border bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage name="username" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div className="relative">
                <RiLockPasswordFill className="absolute top-1/2 left-3 mb-1 w-5 h-5 transform -translate-y-1/2" />
                <Field
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 pl-10 border bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div className="relative">
                <Field
                  as="select"
                  name="role"
                  className="w-full px-4 py-2 border bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Role</option>
                  <option value="doctor">Doctor</option>
                  <option value="patient">Patient</option>
                </Field>
                <ErrorMessage name="role" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <button
                type="submit"
                className="mx-auto block bg-gradient-to-r from-blue-500 to-blue-400 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Login Now
              </button>
            </Form>
          </Formik>
        </div>
      </div>

      {/* Right - Image */}
      <div className="hidden md:block">
        <img
          src={loginImage}
          alt="Login Visual"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default LoginPage;
