import React, { useState } from 'react';
import { IoIosAddCircleOutline } from "react-icons/io";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const PatientSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  contact: Yup.string().matches(/^\d{10}$/, 'Must be 10 digits').required('Required'),
  dob: Yup.date().required('Required'),
  lastVisit: Yup.date().required('Required'),
  nextVisit: Yup.date().required('Required'),
  password: Yup.string().min(6).required('Required'),
  toggle: Yup.boolean(),
  recommendations: Yup.array().of(Yup.string())
});

const PatientForm = () => {
  const [patients, setPatients] = useState([
    // { id: 1, name: "John Doe", contact: "1234567890", dob: "1990-01-01", lastVisit: "2023-05-01", nextVisit: "2023-09-01", password: "123456", toggle: true, recommendations: [] },
    // { id: 2, name: "Jane Smith", contact: "0987654321", dob: "1985-02-14", lastVisit: "2023-06-01", nextVisit: "2023-10-01", password: "abcdef", toggle: false, recommendations: ["Needs follow-up"] },
  ]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [newRec, setNewRec] = useState("");
  const [editingRecIndex, setEditingRecIndex] = useState(null);

  return (
    <Formik
      enableReinitialize
      initialValues={
        editingIndex !== null
          ? patients[editingIndex]
          : {
              name: '',
              contact: '',
              dob: '',
              lastVisit: '',
              nextVisit: '',
              password: '',
              toggle: true,
              recommendations: []
            }
      }
      validationSchema={PatientSchema}
      onSubmit={(values, { resetForm }) => {
        if (editingIndex !== null) {
          const updated = [...patients];
          updated[editingIndex] = values;
          setPatients(updated);
          setEditingIndex(null);
        } else {
          setPatients((prev) => [...prev, { ...values, id: Date.now() }]);
        }
        resetForm();
        setNewRec("");
        setEditingRecIndex(null);
      }}
    >
      {({ values, setFieldValue, resetForm }) => (
        <div className="min-h-screen p-6 flex flex-col gap-6">
          {/* Form */}
          <Form className="flex flex-col md:flex-row gap-4">
            <div className="bg-blue-50 rounded-md p-4 w-full md:w-2/3">
              <div className="bg-blue-500 text-white text-sm px-2 py-1 w-max mb-4 rounded">
                {editingIndex !== null ? 'Edit Patient' : 'Patient Form'}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-sm mt-1 text-blue-800">Patient Name</label>
                  <Field name="name" type="text" placeholder="Enter Name" className="p-2 border rounded" />
                  <ErrorMessage name="name" className="text-red-500 text-sm" component="div" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm mt-1 text-blue-800">Contact No.</label>
                  <Field name="contact" type="text" placeholder="Enter Contact" className="p-2 border rounded" />
                  <ErrorMessage name="contact" className="text-red-500 text-sm" component="div" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm mt-1 text-blue-800">Date of Birth</label>
                  <Field name="dob" type="date" className="p-2 border rounded" />
                  <ErrorMessage name="dob" className="text-red-500 text-sm" component="div" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm mt-1 text-blue-800">Last Visit</label>
                  <Field name="lastVisit" type="date" className="p-2 border rounded" />
                  <ErrorMessage name="lastVisit" className="text-red-500 text-sm" component="div" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm mt-1 text-blue-800">Next Visit</label>
                  <Field name="nextVisit" type="date" className="p-2 border rounded" />
                  <ErrorMessage name="nextVisit" className="text-red-500 text-sm" component="div" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm mt-1 text-blue-800">Password</label>
                  <Field name="password" type="password" placeholder="Password" className="p-2 border rounded" />
                  <ErrorMessage name="password" className="text-red-500 text-sm" component="div" />
                </div>
              </div>

              <div className="flex items-center gap-4 mt-6">
                <button
                  type="submit"
                  className={`${editingIndex !== null ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'} text-white px-4 py-2 rounded`}
                >
                  {editingIndex !== null ? 'Update Patient' : 'Add Patient'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setEditingIndex(null);
                    setNewRec("");
                    setEditingRecIndex(null);
                  }}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Clear
                </button>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={values.toggle}
                    onChange={(e) => setFieldValue('toggle', e.target.checked)}
                  />
                  <span className={`w-10 h-5 flex items-center rounded-full p-1 ${values.toggle ? 'bg-green-400' : 'bg-gray-300'}`}>
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${values.toggle ? 'translate-x-5' : ''}`} />
                  </span>
                </label>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-blue-50 rounded-md p-4 w-full md:w-1/3">
              <div className="bg-blue-500 text-white text-sm px-2 py-1 w-max mb-4 rounded">Recommendation</div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newRec}
                  onChange={(e) => setNewRec(e.target.value)}
                  className="w-full border p-2 rounded"
                  placeholder="e.g. Blood Test"
                />
                
                <button
                  type="button"
                  onClick={() => {
                    if (newRec.trim() === "") return;
                    if (editingRecIndex !== null) {
                      const updated = [...values.recommendations];
                      updated[editingRecIndex] = newRec;
                      setFieldValue("recommendations", updated);
                      setEditingRecIndex(null);
                    } else {
                      setFieldValue("recommendations", [...values.recommendations, newRec]);
                    }
                    setNewRec("");
                  }}
                  className="bg-green-500 text-white px-3 rounded"
                >
                  <IoIosAddCircleOutline />

                  {editingRecIndex !== null ? "Update" : "Add"}
                  
                </button>
              </div>

              <ul className="space-y-2">
                {values.recommendations.map((rec, i) => (
                  <li key={i} className="flex justify-between items-center bg-white p-2 rounded shadow">
                    <span>{rec}</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setNewRec(rec);
                          setEditingRecIndex(i);
                        }}
                        className="bg-yellow-500 text-white px-2 rounded"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = values.recommendations.filter((_, idx) => idx !== i);
                          setFieldValue("recommendations", updated);
                        }}
                        className="bg-red-500 text-white px-2 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Form>

          {/* Table */}
          {patients.length > 0 && (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-blue-50 border">
                <thead>
                  <tr className="bg-blue-500 text-white">
                    <th className="px-4 py-2 border">Name</th>
                    <th className="px-4 py-2 border">Contact</th>
                    <th className="px-4 py-2 border">DOB</th>
                    <th className="px-4 py-2 border">Last Visit</th>
                    <th className="px-4 py-2 border">Next Visit</th>
                    <th className="px-4 py-2 border">Status</th>
                    <th className="px-4 py-2 border">Recommendations</th>
                    <th className="px-4 py-2 border">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((p, index) => (
                    <tr key={p.id} className="text-center">
                      <td className="border px-4 py-2">{p.name}</td>
                      <td className="border px-4 py-2">{p.contact}</td>
                      <td className="border px-4 py-2">{p.dob}</td>
                      <td className="border px-4 py-2">{p.lastVisit}</td>
                      <td className="border px-4 py-2">{p.nextVisit}</td>
                      <td className="border px-4 py-2">
                        <span className={`px-2 py-1 rounded-full text-white text-sm ${p.toggle ? 'bg-green-500' : 'bg-red-500'}`}>
                          {p.toggle ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td className="border px-4 py-2">{p.recommendations.join(", ")}</td>
                      <td className="border px-4 py-2 flex gap-2 justify-center">
                        <button
                          onClick={() => setEditingIndex(index)}
                          className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setPatients(patients.filter((_, i) => i !== index))}
                          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => {
                            const updated = [...patients];
                            updated[index].toggle = !updated[index].toggle;
                            setPatients(updated);
                          }}
                          className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                        >
                          {p.toggle ? 'Disable' : 'Enable'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </Formik>
  );
};


export default PatientForm;
