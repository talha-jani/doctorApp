import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const PatientDashboard = () => {
  const [patient, setPatient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPatients = JSON.parse(localStorage.getItem("patientsData")) || [];
    const currentPatientId = localStorage.getItem("currentPatientId");

    if (!currentPatientId) {
      navigate("/login"); // redirect if not logged in
      return;
    }

    const foundPatient = storedPatients.find(
      (p) => p.id.toString() === currentPatientId
    );
    if (!foundPatient) {
      navigate("/login"); // redirect if ID not found
    } else {
      setPatient(foundPatient);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("currentPatientId");
    navigate("/login");
  };

  if (!patient) return null; // avoid rendering before redirect

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header with Logout */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-700">Patient Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full"
        >
          Logout
        </button>
      </div>

      {/* Patient Details Table */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="bg-blue-500 text-white px-6 py-4 text-lg font-semibold">
          Patient Details
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Contact</th>
              <th className="p-3">DOB</th>
              <th className="p-3">Last Visit</th>
              <th className="p-3">Next Visit</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-50">
              <td className="p-3">{patient.name}</td>
              <td className="p-3">{patient.contact}</td>
              <td className="p-3">{patient.dob}</td>
              <td className="p-3">{patient.lastVisit}</td>
              <td className="p-3">{patient.nextVisit}</td>
              <td className="p-3">
                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    patient.toggle ? "bg-green-500" : "bg-red-500"
                  }`}
                >
                  {patient.toggle ? "Active" : "Disabled"}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Recommendations Section */}
      <div className="bg-white shadow-lg rounded-lg mt-6 overflow-hidden">
        <div className="bg-blue-500 text-white px-6 py-4 text-lg font-semibold">
          Recommendations
        </div>
        <div className="p-4">
          {patient.recommendations && patient.recommendations.length > 0 ? (
            <ul className="list-disc list-inside space-y-2">
              {patient.recommendations.map((rec, index) => (
                <li key={index} className="text-gray-700">{rec}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No recommendations yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
