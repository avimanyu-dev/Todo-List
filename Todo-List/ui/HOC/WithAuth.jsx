import React from 'react'
import { Navigate } from 'react-router-dom';

const WithAuth = (WrappedComponent) => {
  return(props)=>{
   const token= JSON.parse(localStorage.getItem("token"));
   if(!token) return <Navigate to="/" replace></Navigate>
    return <WrappedComponent {...props}></WrappedComponent>
  }
}

export default WithAuth