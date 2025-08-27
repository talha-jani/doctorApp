import React, { Children } from 'react'
import { Navigate } from 'react-router-dom'


const ProtectedRoutes = ({children, AlowdRole}) => {
    const userRole = localStorage.getItem("userRole");
    if(!userRole){
        return <Navigate to="/" replace/>
    }
    if(userRole !== AlowdRole){
        return <Navigate to="/" replace/>
    }
    return children

 
}

export default ProtectedRoutes