import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import WithAuth from '../HOC/WithAuth';
const Create = () => {
const nav= useNavigate();
const [loading, setLoading]=useState(false)
    const createValidation = yup
  .object()
  .shape({
    name: yup.string().required().min(3).max(22),
    status: yup.string().required(),
  })

const { register, reset,handleSubmit, formState: {errors} } = useForm({
    resolver: yupResolver(createValidation),
});

const handleCreate=async (data)=>{
    setLoading(true)
        const token = JSON.parse(localStorage.getItem("token"))
        const res = await axios.post("http://localhost:7000/api/create-todo", data, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

 if (res?.data?.success == true) {
            Swal.fire({
                title: "Create Todo",
                text: res?.data?.message,
                icon: "success"
            })
            nav('/view')
        } else {
            Swal.fire({
                title: "Create Todo",
                text: res?.data?.message,
                icon: "error"
            })
        }
        setLoading(false)
}


  return (

    <>
    {loading && <p>loading.........</p>}
    <div className="container">
        <div className="row mt-5">
            <div className="col-sm-6"><img className='loginImg img-fluid' src="https://www.myexcelonline.com/wp-content/uploads/2023/11/To-do-list-3.png" alt="image not found" /></div>
            <div className="col-sm-6  mt-3">
               <div className="row">
                 <h1 className='mb-4 text-center'>Create Todo</h1>
                <form onSubmit={handleSubmit(handleCreate)}>
                <input type="text" {...register(`name`)} className='form-control mb-3' placeholder='Enter Your name'/>
                {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
                <input type="text" {...register(`status`)} className='form-control mb-3' placeholder='Enter Your Status'/>
                {errors?.status && <p className='text-danger'>{errors?.status?.message}</p>}
                <input type="Submit" className='form-control btn btn-success text-light ' value="Create"/>
                </form>
               </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default WithAuth(Create); 