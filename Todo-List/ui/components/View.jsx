import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import WithAuth from '../HOC/WithAuth';
const View = () => {
    const nav = useNavigate()
    const [data, setData] = useState([]);
    useEffect(() => {
        getData()
    }, [])
    const getData = async () => {
        const token = JSON.parse(localStorage.getItem('token'))
        const res = await axios.get("http://localhost:7000/api/get-todo", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        if (res?.data?.success) {
            setData(res?.data?.data)
        }
    }

    const handleDelete = async (id) => {
        const token = JSON.parse(localStorage.getItem('token'))
        const res = await axios.delete(`http://localhost:7000/api/del-todo/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        if (res?.data?.success) {
            Swal.fire({
                title: "Deleted Todo",
                text: res?.data?.message,
                icon: "success"
            })
            getData()
        } else {
            Swal.fire({
                title: "Deleted Todo",
                text: res?.data?.message,
                icon: "error"
            })
        }
    }

    const handleEdit = (_id) => {
        nav(`/edit`)
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-sm-2"></div>
                    <div className="col-sm-8">
                        <table className='table mt-3'>
                            <thead className='table-dark'>
                                <tr>
                                    <th>Sr. No.</th>
                                    <th>Id</th>
                                    <th>Name</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data?.map((item, index) => {
                                    return (
                                        <>
                                            <tr>
                                                <td>{index + 1}</td>
                                                <td>{item?._id}</td>
                                                <td>{item?.name}</td>
                                                <td>{item?.status}</td>
                                                <td>
                                                    <button className='btn btn-success' onClick={() => { handleEdit(item?._id) }}  >Edit</button>
                                                    <button className='btn btn-danger ms-1' onClick={() => { handleDelete(item?._id) }}>Del</button>
                                                </td>
                                            </tr>
                                        </>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="col-sm-2"></div>
                </div>
            </div>
        </>
    )
}

export default WithAuth(View);