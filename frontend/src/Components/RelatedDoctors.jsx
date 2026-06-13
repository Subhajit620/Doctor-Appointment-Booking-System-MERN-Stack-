import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../Context/AppContext'
import { useNavigate } from 'react-router-dom'

function RelatedDoctors({ speciality, docId }) {

    const { doctors } = useContext(AppContext)

    const navigate = useNavigate()

    const [relDoc, setRelDocs] = useState([])

    useEffect(() => {

        if (doctors.length > 0 && speciality) {

            const doctorsData = doctors.filter(
                (doc) =>
                    doc.speciality === speciality &&
                    doc._id !== docId
            )

            setRelDocs(doctorsData)
        }

    }, [doctors, speciality, docId])

    return (

        <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>

            <h1 className='text-3xl font-medium'>
                Related Doctors
            </h1>

            <p className='sm:w-1/3 text-center text-sm'>
                Simply browse through our extensive list of trusted doctors.
            </p>

            <div className='w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 gap-y-6 pt-5 px-3 sm:px-0'>

                {relDoc.slice(0, 5).map((item, index) => (

                    <div
                        key={index}
                        onClick={() => {
                            navigate(`/appoinment/${item._id}`);
                            scrollTo(0, 0)
                        }}
                        className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500'
                    >

                        <img
                            className='bg-blue-50 w-full h-56 object-cover'
                            src={item.image}
                            alt={item.name}
                        />

                        <div className='p-4'>

                            <div className='flex items-center gap-2 text-sm text-green-500'>

                                <p className='w-2 h-2 bg-green-500 rounded-full'></p>

                                <p>Available</p>

                            </div>

                            <p className='text-lg font-medium text-gray-900'>
                                {item.name}
                            </p>

                            <p className='text-sm text-gray-600'>
                                {item.speciality}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

            <button
                onClick={() => {
                    navigate('/doctors')
                    scrollTo(0, 0)
                }}
                className='bg-blue-100 text-gray-600 px-12 py-3 rounded-full mt-10'
            >
                More
            </button>

        </div>
    )
}

export default RelatedDoctors