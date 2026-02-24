import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import WithoutAuth from '../HOC/WithoutAuth';
const Login = () => {
const nav= useNavigate();
    const loginValidation = yup
  .object()
  .shape({
    email: yup.string().required().min(12).max(30).email(),
    password: yup.string().required().min(8).max(16),
  })

const { register, reset,handleSubmit, formState: {errors} } = useForm({
    resolver: yupResolver(loginValidation),
});

const handleLogin=async (data)=>{
const res=await axios.post(`http://localhost:7000/api/login`,data);
if(res?.data?.success==true){
    Swal.fire({
        title:"Login",
        text:res?.data?.message,
        icon:"success"
    })
    localStorage.setItem("token",JSON.stringify(res?.data?.token))
    reset()
    nav(`/create`)
}else{
    Swal.fire({
        title:"Login",
        text:res?.data?.message,
        icon:"error"
    })
}
}


  return (
    <>
    <div className="container">
        <div className="row mt-5">
            <div className="col-sm-6"><img className='loginImg' src="https://static.vecteezy.com/system/resources/previews/002/437/945/large_2x/illustration-of-a-login-account-free-vector.jpg" alt="image not found" /></div>
            <div className="col-sm-6  mt-3">
               <div className="row">
                 <h1 className='mb-4 text-center'>Login Form</h1>
                <form onSubmit={handleSubmit(handleLogin)}>
                <input type="email" {...register(`email`)} className='form-control mb-3' placeholder='Enter Your Email'/>
                {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
                <input type="password" {...register(`password`)} className='form-control mb-3' placeholder='Enter Your Password'/>
                {errors?.password && <p className='text-danger'>{errors?.password?.message}</p>}
                <input type="Submit" className='form-control btn btn-success text-light mb-2' value="Login"/>
                
                </form>
                <div>Don't have an Account?<Link to="/register">Register Here</Link></div>
               </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default WithoutAuth(Login) 