import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../store/AuthSlice';

function LoginPage() {
 
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

   
    
    const handleSubmit = (e) =>{
        e.preventDefault();
       
        if(password === 'test123'){
           const token = `mock-${username}-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2,6)}`

            dispatch(
              login({
                token,
                user:{username},
              })
            )

            
            localStorage.setItem("token", token)
            localStorage.setItem("user", JSON.stringify({ username }))

          navigate('/dashboard')
        }else{
          setError('Invalid password or Username', error);
        }

       
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md m-10">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>


        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-sm">Username</label>
          <input
            type="text"
           value={username}
           onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring mb-4"
            placeholder="Enter username"
          />

          <label className="block mb-2 text-sm">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring mb-4"
            placeholder="Enter password"
          />

           {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage