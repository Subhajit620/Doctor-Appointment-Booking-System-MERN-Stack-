import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from "axios"

function Navbar() {

    const navigate = useNavigate()

    const [showMenu, setShowMenu] = useState(false)

    const [token, setToken] = useState(localStorage.getItem("token") || "")
    const [userData, setUserData] = useState(null)



    // ================= GET PROFILE =================

    const fetchProfile = async () => {

        const storedToken = localStorage.getItem("token")


        if (!storedToken) {

            setUserData(null)
            setToken("")

            return

        }


        try {

            const { data } = await axios.get(
                "http://localhost:4000/api/user/profile",
                {
                    headers:{
                        Authorization:`Bearer ${storedToken}`
                    }
                }
            )


            if(data.success){

                setUserData(data.user)
                setToken(storedToken)

            }else{

                setUserData(null)
                setToken("")

            }


        }catch(error){

            console.log(error)

            setUserData(null)
            setToken("")

        }

    }



    useEffect(()=>{

        fetchProfile()


        // listen after login

        window.addEventListener(
            "login",
            fetchProfile
        )


        return ()=>{

            window.removeEventListener(
                "login",
                fetchProfile
            )

        }


    },[])




    // ================= LOGOUT =================

    const logout = ()=>{


        localStorage.removeItem("token")

        setToken("")

        setUserData(null)

        navigate("/login")


    }




    return (

        <>


        {showMenu && (

            <div

            onClick={()=>setShowMenu(false)}

            className='fixed inset-0 bg-black/40 z-40 md:hidden'

            />

        )}



        <div className='flex items-center justify-between py-4 mb-5 border-b'>



            {/* LOGO */}

            <img

            onClick={()=>navigate('/')}

            className='w-40 cursor-pointer'

            src={assets.logo}

            alt=""

            />




            {/* MENU */}

            <ul className='hidden md:flex gap-8'>

                <NavLink to="/">HOME</NavLink>

                <NavLink to="/doctors">ALL DOCTORS</NavLink>

                <NavLink to="/about">ABOUT</NavLink>

                <NavLink to="/contact">CONTACT</NavLink>


            </ul>




            {/* RIGHT SIDE */}


            <div className='flex items-center gap-4'>


            {

            token && userData ? (


                <div className='relative group hidden md:flex items-center gap-2 cursor-pointer'>


                    <img

                    className='w-8 h-8 rounded-full object-cover'

                    src={userData.image || assets.profile_pic}

                    alt=""

                    />



                    <img

                    className='w-2.5'

                    src={assets.dropdown_icon}

                    alt=""

                    />




                    <div className='absolute top-8 right-0 pt-5 hidden group-hover:block z-20'>


                        <div className='bg-white shadow-lg rounded-xl p-4 w-48 flex flex-col gap-3'>


                            <p onClick={()=>navigate("/profile")}>

                                My Profile

                            </p>



                            <p onClick={()=>navigate("/MyAppoinment")}>

                                My Appointments

                            </p>



                            <p

                            onClick={logout}

                            className="text-red-500"

                            >

                                Logout

                            </p>



                        </div>


                    </div>



                </div>



            ) : (


                <button

                onClick={()=>navigate("/login")}

                className='bg-blue-600 text-white px-6 py-3 rounded-full'

                >

                    Create Account


                </button>


            )

            }





            <img

            onClick={()=>setShowMenu(true)}

            className='w-6 md:hidden cursor-pointer'

            src={assets.menu_icon}

            alt=""

            />


            </div>



        </div>


        </>

    )
}


export default Navbar