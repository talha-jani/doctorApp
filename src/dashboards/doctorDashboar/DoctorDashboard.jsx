import React, { useState, useEffect } from "react";
import DoctorNavbar from "./DoctorNavbar";
import PatientAdd from "./PatientAdd";

const DoctorDashboard = () => {
  const [patients, setPatients] = useState([]);

  // Load patients from localStorage when dashboard mounts
  useEffect(() => {
    const storedPatients = JSON.parse(localStorage.getItem("patientsData")) || [];
    setPatients(storedPatients);
  }, []);

  return (
    <div>
      <DoctorNavbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome Doctor</h1>

        {/* Table showing stored patients */}
        {patients.length === 0 ? (
          <p className="text-gray-500">No patients found.</p>
        ) : (
          <table className="min-w-full border border-gray-300 rounded-lg mb-6">
            <thead>
              <tr className="bg-blue-100">
                <th className="py-2 px-4 border">Name</th>
                <th className="py-2 px-4 border">Age</th>
                <th className="py-2 px-4 border">Condition</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border">{patient.name}</td>
                  <td className="py-2 px-4 border">{patient.age}</td>
                  <td className="py-2 px-4 border">{patient.condition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Add new patient form */}
        <PatientAdd />
      </div>
    </div>
  );
};

export default DoctorDashboard;
