import React from 'react'
import {Routes, Route} from 'react-router-dom';
import LoginPage from '../components/pages/loginPage';
import PatientDashboard from '../dashboards/patientsDashboar/patientDashboard';
import DoctorDashboard from '../dashboards/doctorDashboar/doctorDashboard';
import ProtectedRoutes from './ProtectedRoutes';

const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<LoginPage/>}/>


        <Route
        path='/patientdashboard'
        element={
        <ProtectedRoutes AlowdRole="patient">  
         <PatientDashboard/>
        </ProtectedRoutes>
        }
        />
          <Route 
         path="/doctordashboard"
        element={
    <ProtectedRoutes AlowdRole="doctor">
      <DoctorDashboard />
    </ProtectedRoutes>
  } 
        />
         


      

    </Routes>
  )
}

export default AppRoutes