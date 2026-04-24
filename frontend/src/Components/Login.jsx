import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../redux/userSlice';

function Login() {
  const [user, setUser] = useState({
    username: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:8080/api/v1/user/login`, user, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      });

      navigate("/")
      dispatch(setAuthUser(res.data))
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }
    setUser({
      username: "",
      password: "",
    })
  }
  return (
    <div className='mx-auto min-w-96'>
      <div className='w-full p-6 border rounded-lg shadow-md bg-white/20 backdrop-blur-sm border-white/20 '>
        <h1 className='mb-4 text-3xl font-bold text-center'>Login</h1>
        <form onSubmit={onSubmitHandler} action="">
          <div className='mb-4'>
            <label className='label'>
              <span className='text-base label-text'>Full Name</span>
            </label>
            <input
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              className='w-full h-10 px-2 mt-1 text-black placeholder-gray-500 bg-white rounded-lg input input-bordered'
              type="text"
              placeholder='Full Name' />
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


          <p className='my-2 text-center'>Don't have an acount?  <Link to="/signup" >
            Signup
          </Link></p>

          <div>
            <button type='submit' className="w-full mt-2 text-gray-600 bg-white border rounded-lg btn btn-block btn-sm border-slate-700 hover:bg-gray-400">Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}


export default Login
