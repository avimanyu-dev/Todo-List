import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import WithoutAuth from '../HOC/WithoutAuth';
const Register = () => {
const nav= useNavigate();
    const registerValidation = yup
  .object()
  .shape({
    name: yup.string().required().min(3).max(22),
    email: yup.string().required().min(12).max(30).email(),
    password: yup.string().required().min(8).max(16),
  })

const { register, reset,handleSubmit, formState: {errors} } = useForm({
    resolver: yupResolver(registerValidation),
});

const handleRegister=async (data)=>{
const res=await axios.post(`http://localhost:7000/api/register`,data);
if(res?.data?.success==true){
    Swal.fire({
        title:"Registration",
        text:res?.data?.message,
        icons:"success"
    })
    reset()
    nav(`/`)
}else{
    Swal.fire({
        title:"Registration",
        text:res?.data?.message,
        icon:"error"
    })
}
}


  return (
    <>
    <div className="container">
        <div className="row mt-5">
            <div className="col-sm-6"><img className='registerImg' src="https://cdni.iconscout.com/illustration/premium/thumb/girl-filling-registration-papers-9154302-7508881.png" alt="image not found" /></div>
            <div className="col-sm-6  mt-3">
               <div className="row">
                 <h1 className='mb-4 text-center'>Registration Form</h1>
                <form onSubmit={handleSubmit(handleRegister)}>
                <input type="text" {...register(`name`)} className='form-control mb-3' placeholder='Enter Your Name'/>
                {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
                <input type="email" {...register(`email`)} className='form-control mb-3' placeholder='Enter Your Email'/>
                {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
                <input type="password" {...register(`password`)} className='form-control mb-3' placeholder='Enter Your Password'/>
                {errors?.password && <p className='text-danger'>{errors?.password?.message}</p>}
                <input type="Submit" className='form-control btn btn-success text-light mb-2' value="Register"/>
                </form>
                <div>Already have an Account?<Link to="/">Login Here</Link></div>
               </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default WithoutAuth(Register) 