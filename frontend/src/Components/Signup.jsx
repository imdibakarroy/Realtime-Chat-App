import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from "axios";
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [user, setUser] = useState({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const navigate = useNavigate();

  const handleCheckbox = (gender) => {
    setUser({ ...user, gender })
  }
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:8080/api/v1/user/register`, user, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      });
      if (res.data.success) {
        navigate("/login")
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }
    setUser({
      fullName: "",
      username: "",
      password: "",
      confirmPassword: "",
      gender: "",
    })
  }
  return (
    <div className='mx-auto min-w-96'>
      <div className='w-full p-6 border rounded-lg shadow-md bg-white/20 backdrop-blur-sm border-white/20 '>
        <h1 className='mb-4 text-3xl font-bold text-center'>Signup</h1>
        <form onSubmit={onSubmitHandler} action="">
          <div className='mb-4'>
            <label className='label'>
              <span className='text-base label-text'>Full Name</span>
            </label>
            <input
              value={user.fullName}
              onChange={(e) => setUser({ ...user, fullName: e.target.value })}
              className='w-full h-10 px-2 mt-1 text-black placeholder-gray-500 bg-white rounded-lg input input-bordered'
              type="text"
              placeholder='Full Name' />
          </div>

          <div className='mb-4'>
            <label className='label'>
              <span className='text-base label-text'>User Name</span>
            </label>
            <input
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              className='w-full h-10 px-2 mt-1 text-black placeholder-gray-500 bg-white rounded-lg input input-bordered'
              type="text"
              placeholder='User Name' />
          </div>

          <div className='mb-4'>
            <label className='label'>
              <span className='text-base label-text'>Password</span>
            </label>
            <input
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              className='w-full h-10 px-2 mt-1 text-black placeholder-gray-500 bg-white rounded-lg input input-bordered'
              type="password"
              placeholder='Password' />
          </div>

          <div className='mb-4'>
            <label className='label'>
              <span className='text-base label-text'>Confirm Password</span>
            </label>
            <input
              value={user.confirmPassword}
              onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
              className='w-full h-10 px-2 mt-1 text-black placeholder-gray-500 bg-white rounded-lg input input-bordered'
              type="password"
              placeholder='Confirm Password' />
          </div>

          <div className='flex items-center gap-4 my-4'>
            <div className='flex items-center gap-2'>
              <p>Male</p>
              <input
                type="checkbox"
                checked={user.gender === "male"}
                onChange={() => handleCheckbox("male")}
                defaultChecked
                className="mx-2 checkbox" />
            </div><div className='flex items-center gap-2'>
              <p>Female</p>
              <input
                type="checkbox"
                checked={user.gender === "female"}
                onChange={() => handleCheckbox("female")}
                defaultChecked
                className="mx-2 checkbox" />
            </div>
          </div>

          <p className='my-2 text-center'>Already have an account?  <Link to="/login" >
            Login
          </Link></p>

          <div>
            <button type='submit' className="w-full mt-2 text-gray-600 bg-white rounded-lg btn btn-block btn-sm border-slate-700 hover:bg-gray-400 text-bold">Signup</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup
