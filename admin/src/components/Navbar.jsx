import React, { useContext } from "react";
import { assets } from "../assets/assets_admin/assets";
import { AdminContext } from "../context/Admincontext.jsx";
import { useNavigate } from "react-router-dom";


const Navbar = () => {

    const { aToken, setAToken } = useContext(AdminContext);

    const navigate = useNavigate();


    const logout = () => {

        setAToken("");

        localStorage.removeItem("aToken");

        navigate("/");

    };


    return (

        <nav className="
            flex
            items-center
            justify-between
            
            px-4
            sm:px-6
            lg:px-8
            
            py-3
            
            bg-white
            
            shadow-sm
            
            border-b
        ">


            {/* Logo Section */}

            <div className="
                flex
                items-center
                gap-3
            ">

                <img
                    src={assets.admin_logo}
                    alt="logo"

                    className="
                        w-28
                        sm:w-36
                        lg:w-40
                    "
                />


                <span
                className="
                    hidden
                    sm:block
                    
                    text-gray-700
                    
                    font-semibold
                    
                    text-sm
                    sm:text-base
                "
                >
                    {aToken ? "Admin" : "Doctor"}
                </span>


            </div>



            {/* Logout Button */}

            <button

                onClick={logout}

                className="
                    px-4
                    py-2
                    
                    text-sm
                    
                    bg-red-500
                    
                    text-white
                    
                    rounded-lg
                    
                    shadow
                    
                    transition-all
                    
                    duration-300
                    
                    hover:bg-red-600
                    
                    hover:scale-105
                    
                    active:scale-95
                "

            >
                Logout

            </button>


        </nav>

    )
}


export default Navbar;
// 7.1