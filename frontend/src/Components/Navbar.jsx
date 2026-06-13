import React, { useState } from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { NavLink, useNavigate } from 'react-router-dom'

function Navbar() {

    const navigate = useNavigate()

    const [showMenu, setShowMenu] = useState(false)
    const [token, setToken] = useState(true)

    return (
        <>
            {/* Overlay */}
            {showMenu && (
                <div
                    onClick={() => setShowMenu(false)}
                    className='fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden'
                />
            )}

            <div className='flex items-center justify-between py-4 mb-5 border-b border-gray-200'>

                {/* Logo */}
                <img
                    onClick={() => navigate('/')}
                    className='w-32 sm:w-40 md:w-44 cursor-pointer'
                    src={assets.logo}
                    alt='logo'
                />

                {/* Desktop Navigation */}
                <ul className='hidden md:flex items-center gap-8 font-medium'>

                    <NavLink
                        to='/'
                        className={({ isActive }) =>
                            isActive
                                ? 'text-blue-600'
                                : 'text-gray-700 hover:text-blue-600 transition'
                        }
                    >
                        HOME
                    </NavLink>

                    <NavLink
                        to='/doctors'
                        className={({ isActive }) =>
                            isActive
                                ? 'text-blue-600'
                                : 'text-gray-700 hover:text-blue-600 transition'
                        }
                    >
                        ALL DOCTORS
                    </NavLink>

                    <NavLink
                        to='/about'
                        className={({ isActive }) =>
                            isActive
                                ? 'text-blue-600'
                                : 'text-gray-700 hover:text-blue-600 transition'
                        }
                    >
                        ABOUT
                    </NavLink>

                    <NavLink
                        to='/contact'
                        className={({ isActive }) =>
                            isActive
                                ? 'text-blue-600'
                                : 'text-gray-700 hover:text-blue-600 transition'
                        }
                    >
                        CONTACT
                    </NavLink>

                </ul>

                {/* Right Section */}
                <div className='flex items-center gap-4'>

                    {token ? (

                        <div className='relative group hidden md:flex items-center gap-2 cursor-pointer'>

                            <img
                                className='w-8 rounded-full'
                                src={assets.profile_pic}
                                alt=''
                            />

                            <img
                                className='w-2.5'
                                src={assets.dropdown_icon}
                                alt=''
                            />

                            <div className='absolute top-0 right-0 pt-14 hidden group-hover:block z-20'>
                                <div className='min-w-48 bg-white shadow-lg rounded-xl flex flex-col gap-3 p-4 text-gray-600'>

                                    <p
                                        onClick={() => navigate('/profile')}
                                        className='cursor-pointer hover:text-black'
                                    >
                                        My Profile
                                    </p>

                                    <p
                                        onClick={() => navigate('/MyAppoinment')}
                                        className='cursor-pointer hover:text-black'
                                    >
                                        My Appointments
                                    </p>

                                    <p
                                        onClick={() => setToken(false)}
                                        className='cursor-pointer hover:text-red-500'
                                    >
                                        Logout
                                    </p>

                                </div>
                            </div>

                        </div>

                    ) : (

                        <button
                            onClick={() => navigate('/login')}
                            className='hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-6 lg:px-8 py-3 rounded-full transition'
                        >
                            Create Account
                        </button>

                    )}

                    {/* Mobile Menu Icon */}
                    <img
                        onClick={() => setShowMenu(true)}
                        className='w-6 cursor-pointer md:hidden'
                        src={assets.menu_icon}
                        alt=''
                    />

                </div>

                {/* Mobile Menu */}
                <div
                    className={`fixed top-0 right-0 h-screen w-full max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
                        showMenu ? 'translate-x-0' : 'translate-x-full'
                    }`}
                >

                    {/* Header */}
                    <div className='flex items-center justify-between p-5 border-b'>

                        <img
                            className='w-32'
                            src={assets.logo}
                            alt=''
                        />

                        <img
                            onClick={() => setShowMenu(false)}
                            className='w-5 cursor-pointer'
                            src={assets.cross_icon}
                            alt=''
                        />

                    </div>

                    {/* Mobile Links */}
                    <div className='flex flex-col p-5 gap-2'>

                        <NavLink
                            onClick={() => setShowMenu(false)}
                            to='/'
                            className={({ isActive }) =>
                                `px-4 py-3 rounded-xl font-medium transition ${
                                    isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'hover:bg-gray-100 text-gray-700'
                                }`
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            onClick={() => setShowMenu(false)}
                            to='/doctors'
                            className={({ isActive }) =>
                                `px-4 py-3 rounded-xl font-medium transition ${
                                    isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'hover:bg-gray-100 text-gray-700'
                                }`
                            }
                        >
                            All Doctors
                        </NavLink>

                        <NavLink
                            onClick={() => setShowMenu(false)}
                            to='/about'
                            className={({ isActive }) =>
                                `px-4 py-3 rounded-xl font-medium transition ${
                                    isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'hover:bg-gray-100 text-gray-700'
                                }`
                            }
                        >
                            About
                        </NavLink>

                        <NavLink
                            onClick={() => setShowMenu(false)}
                            to='/contact'
                            className={({ isActive }) =>
                                `px-4 py-3 rounded-xl font-medium transition ${
                                    isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'hover:bg-gray-100 text-gray-700'
                                }`
                            }
                        >
                            Contact
                        </NavLink>

                        {/* Mobile Account Actions */}
                        <div className='border-t mt-4 pt-4'>

                            {token ? (
                                <div className='flex flex-col gap-2'>

                                    <button
                                        onClick={() => {
                                            navigate('/profile')
                                            setShowMenu(false)
                                        }}
                                        className='text-left px-4 py-3 rounded-xl hover:bg-gray-100'
                                    >
                                        My Profile
                                    </button>

                                    <button
                                        onClick={() => {
                                            navigate('/MyAppoinment')
                                            setShowMenu(false)
                                        }}
                                        className='text-left px-4 py-3 rounded-xl hover:bg-gray-100'
                                    >
                                        My Appointments
                                    </button>

                                    <button
                                        onClick={() => {
                                            setToken(false)
                                            setShowMenu(false)
                                        }}
                                        className='text-left px-4 py-3 rounded-xl text-red-500 hover:bg-red-50'
                                    >
                                        Logout
                                    </button>

                                </div>
                            ) : (
                                <button
                                    onClick={() => {
                                        navigate('/login')
                                        setShowMenu(false)
                                    }}
                                    className='w-full bg-blue-600 text-white py-3 rounded-xl'
                                >
                                    Create Account
                                </button>
                            )}

                        </div>

                    </div>

                </div>

            </div>
        </>
    )
}

export default Navbar