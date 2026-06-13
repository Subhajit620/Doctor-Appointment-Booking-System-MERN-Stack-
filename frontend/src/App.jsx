import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Doctors from './Pages/Doctors'
import Login from './Pages/Login'
import MyAppoinment from './Pages/MyAppoinment'
import Profile from './Pages/Profile'
import Appoinment from './Pages/Appoinment'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
//35.50
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'
const App = () => {
  return (
    <>
      <div className='mx-4 sm:mx-[10%]'>
        <ToastContainer/>
        <Navbar />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/About' element={<About />} />
          <Route path='/Contact' element={<Contact />} />
          <Route path='/Doctors' element={<Doctors />} />
          <Route path='/Doctors/:speciality' element={<Doctors />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/MyAppoinment' element={<MyAppoinment />} />
          <Route path='/Profile' element={<Profile />} />
          <Route path='/Appoinment/:docId' element={<Appoinment />} />


        </Routes>
        <Footer />
      </div>


    </>
  )
}

export default App
