import React, { useContext } from 'react'
import Login from './pages/Login'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import { AdminContext } from './context/Admincontext'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Admin/Dashboard'
import AllApoinments from './pages/Admin/AllApoinments'
import AddDoctor from './pages/Admin/AddDoctor'
import DoctorsList from './pages/Admin/DoctorsList'

import { Routes, Route } from "react-router-dom"


function App() {

  const { aToken } = useContext(AdminContext)

  return (
    <>

      <ToastContainer/>

      {
        aToken ?

        <div>

          <Navbar/>

          <div className="flex items-start">

            <Sidebar/>

            <div className="flex-1">

              <Routes>

                <Route 
                  path="/admin-dashboard" 
                  element={<Dashboard/>}
                />

                <Route 
                  path="/all-appointments" 
                  element={<AllApoinments/>}
                />

                <Route 
                  path="/add-doctor" 
                  element={<AddDoctor/>}
                />

                <Route 
                  path="/doctor-list" 
                  element={<DoctorsList/>}
                />

              </Routes>

            </div>

          </div>

        </div>

        :

        <Login/>

      }

    </>
  )
}

export default App