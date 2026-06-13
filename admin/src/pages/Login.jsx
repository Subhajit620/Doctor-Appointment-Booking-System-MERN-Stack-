import React, { useState, useContext } from 'react'
import { AdminContext } from '../context/Admincontext.jsx'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

  const { setAToken, backendUrl } = useContext(AdminContext)

  const [role, setRole] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
// const { setAToken, backendUrl } = useContext(AdminContext)
const handleSubmit = async (e) => {

  e.preventDefault()

  setLoading(true)

  try {

    if(role === "Admin"){

      const {data} = await axios.post(
        backendUrl + "/api/admin/login",
        {
          email,
          password
        }
      )


      if(data.success){

        setAToken(data.token)

        console.log("Login success")
        console.log(data.token)
localStorage.setItem('aToken',data.token)
      }
      else{

       toast.error(data.message)

      }

    }


    if(role === "Doctor"){

      console.log("Doctor login")

    }


  } catch(error){

    console.log(error.message)

  }
  finally{

    setLoading(false)

  }

}



  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">


      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
      >


        <div className="text-center mb-6">

          <h1 className="text-3xl font-semibold text-gray-800">
            {role} Login
          </h1>


          <p className="text-gray-500 mt-2">
            Access your dashboard
          </p>


        </div>



        {/* Role */}

        <div className="flex bg-gray-100 p-1 rounded-lg mb-6">


          <button
          type="button"
          onClick={()=>setRole('Admin')}
          className={`w-1/2 py-2 rounded-md ${
            role==='Admin'
            ? 'bg-white shadow text-blue-600'
            : 'text-gray-500'
          }`}
          >

          Admin

          </button>



          <button
          type="button"
          onClick={()=>setRole('Doctor')}
          className={`w-1/2 py-2 rounded-md ${
            role==='Doctor'
            ? 'bg-white shadow text-green-600'
            : 'text-gray-500'
          }`}
          >

          Doctor

          </button>


        </div>




        {/* Email */}

        <input

        type="email"

        value={email}

        onChange={(e)=>setEmail(e.target.value)}

        placeholder="Email"

        className="w-full border p-3 rounded-lg mb-4"

        required

        />





        {/* Password */}

        <div className="relative">


        <input

        type={showPassword ? "text":"password"}

        value={password}

        onChange={(e)=>setPassword(e.target.value)}

        placeholder="Password"

        className="w-full border p-3 rounded-lg pr-12"

        required

        />



        <button

        type="button"

        onClick={()=>setShowPassword(!showPassword)}

        className="absolute right-3 top-3"

        >

        {showPassword ? "🙈":"👁"}

        </button>


        </div>





        <button

        disabled={loading}

        className={`w-full mt-6 py-3 rounded-lg text-white ${
          role==='Admin'
          ? 'bg-blue-600'
          :'bg-green-600'
        }`}

        >

        {loading ? "Loading..." : `Login as ${role}`}


        </button>




      </form>



    </div>

  )

}


export default Login