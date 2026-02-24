import React from 'react'
import { Navigate } from 'react-router-dom';

const WithoutAuth = (WrappedComponent) => {
  return(props)=>{
   const token= JSON.parse(localStorage.getItem("token"));
   if(token) return <Navigate to="/create" replace></Navigate>
    return <WrappedComponent {...props}></WrappedComponent>
  }
}

export default WithoutAuth;