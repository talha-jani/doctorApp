import React from 'react'
import DoctorNavbar from './DoctorNavbar'
import PatientAdd from './PatientAdd'


const DoctorDashboard = () => {
  return (
   <div>
   <DoctorNavbar/>
   <div className="p-6">
        <h1 className="text-2xl font-bold">Welcome Doctor</h1>
     
      </div>
      <PatientAdd/>
      
       
   </div>


  )
}

export default DoctorDashboard