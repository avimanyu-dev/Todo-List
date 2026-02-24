// import React, { useState } from 'react'
// import { useForm } from 'react-hook-form';
// import { yupResolver } from '@hookform/resolvers/yup';
// import axios from 'axios';
// import * as yup from 'yup';
// import Swal from 'sweetalert2';
// import { useNavigate, useParams } from 'react-router-dom';
// import WithAuth from '../HOC/WithAuth';
// const Edit = () => {
//     const { _id } = useParams();
//     console.log(_id);
    
//     const nav = useNavigate();
//     const [loading, setLoading] = useState(false)
//     const createValidation = yup
//         .object()
//         .shape({
//             name: yup.string().required().min(3).max(22),
//             status: yup.string().required(),
//         })

//     const { register, reset, handleSubmit, formState: { errors } } = useForm({
//         resolver: yupResolver(createValidation),
//     });

//     const handleUpdate = async (_id) => {
//         try {
//             setLoading(true)
//             const token = JSON.parse(localStorage.getItem("token"))
//             const res = await axios.put(`http://localhost:7000/api/update-todo/${_id}`, {
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             });

//             if (res?.data?.success == true) {
//                 Swal.fire({
//                     title: "Update Todo",
//                     text: res?.data?.message,
//                     icon: "success"
//                 })
//                 nav('/view')
                
//             } else {
//                 Swal.fire({
//                     title: "Update Todo",
//                     text: res?.data?.message,
//                     icon: "error"
//                 })
//             }
//             setLoading(false)
//         }catch(err){
//             console.log(err.message);
            
//         }
//     }


//     return (

//         <>
//             {loading && <p>loading.........</p>}
//             <div className="container">
//                 <div className="row mt-5">
//                     <div className="col-sm-6"><img className='loginImg img-fluid' src="https://www.myexcelonline.com/wp-content/uploads/2023/11/To-do-list-3.png" alt="image not found" /></div>
//                     <div className="col-sm-6  mt-3">
//                         <div className="row">
//                             <h1 className='mb-4 text-center'>Update Todo</h1>
//                             <form onSubmit={handleSubmit(handleUpdate)}>
//                                 <input type="text" {...register(`name`)} className='form-control mb-3' placeholder='Enter Your name' />
//                                 {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
//                                 <input type="text" {...register(`status`)} className='form-control mb-3' placeholder='Enter Your Status' />
//                                 {errors?.status && <p className='text-danger'>{errors?.status?.message}</p>}
//                                 <input type="Submit" className='form-control btn btn-success text-light ' value="Update" />
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default WithAuth(Edit) ;

import React, { useState } from 'react'
import axios from 'axios';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup"
import Swal from 'sweetalert2';
import { useNavigate, useParams } from 'react-router-dom';
const Edit = () => {
    const nav = useNavigate()
    const { id } = useParams()
    const [loading, setLoading] = useState(false)
    const schema = yup.object().shape({

        "name": yup.string().min(3).max(30).required(),
        "status": yup.string().min(6).max(20).required()

    })

    const { handleSubmit, reset, register, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    })

    const handleRegister = async (data) => {
        setLoading(true)
        const token = JSON.parse(localStorage.getItem("token"))
        const res = await axios.put(`http://localhost:7000/api/update-todo/${id}`, data, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });


        if (res?.data?.success == true) {
            Swal.fire({
                title: "Edit Todo...",
                text: res?.data?.message,
                icon: "success"
            })


            nav("/view")

        } else {
            Swal.fire({
                title: "Edit todo",
                text: res?.data?.message,
                icon: "error"
            })
        }
        setLoading(false)
    }
    return (
        <>
            {loading && <p>loading....</p>}
            <div className="container-fluid">
                <div className="row mx-auto px-5 mt-5 " >
                    <div className="col-sm-6">
                        <img src="https://media.istockphoto.com/id/1463013729/photo/online-registration-form-for-modish-form-filling.jpg?s=612x612&w=0&k=20&c=Fnx06haU4IHYLcRpy9Po_TBknvBqVjicGuUWkGu8e6Y=" alt="not fond " />
                    </div>
                    <div className="col-sm-6 shadow px-5">
                        <form onSubmit={handleSubmit(handleRegister)}>
                            <h2 className='text-center'>Edit <span className='text-primary '>ToDo#</span></h2>
                            <input {...register("name")} type="text" className='mb-3 form-control' placeholder='enter your name' />
                            {errors?.name && <p className='text-danger fs-6'>{errors?.name?.message}</p>}
                            <input {...register("status")} type="text" className='mb-3 form-control' placeholder='enter your status' />
                            {errors?.status && <p className='text-danger fs-6'>{errors?.status?.message}</p>}
                            <input type="submit" className='mb-3 form-control btn btn-primary' value="Update" />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Edit