import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'

const Doctors = () => {

  const { speciality } = useParams()
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)

  const [filterDoc, setFilterDoc] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  const specialities = [
    'General physician',
    'Gynecologist',
    'Dermatologist',
    'Pediatricians',
    'Neurologist',
    'Gastroenterologist'
  ]

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(
        doctors.filter((doc) => doc.speciality === speciality)
      )
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality,])

  return (
    <div className="py-6">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Find Your Doctor
        </h1>

        <p className="text-gray-500 mt-2">
          Browse doctors by speciality and book appointments with trusted healthcare professionals.
        </p>

        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="sm:hidden mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium"
        >
          {showFilters ? 'Hide Filters' : 'Filter by Speciality'}
        </button>
      </div>

      {/* Filter Section */}
      <div
        className={`mb-8 ${showFilters ? 'block' : 'hidden'} sm:block`}
      >

        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">

          <h2 className="text-lg font-semibold text-gray-800">
            Filter by Speciality
          </h2>

          {speciality && (
            <button
              onClick={() => navigate('/doctors')}
              className="text-sm px-4 py-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition"
            >
              Clear Filter
            </button>
          )}

        </div>

        <div className="flex flex-wrap gap-3">

          {specialities.map((item) => (

            <button
              key={item}
              onClick={() =>
                speciality === item
                  ? navigate('/doctors')
                  : navigate(`/doctors/${item}`)
              }
              className={`px-5 py-3 rounded-2xl border transition-all duration-300 text-sm font-medium ${
                speciality === item
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              {item}
            </button>

          ))}

        </div>

      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">

       {filterDoc
  .filter((item) => item.available === true)
  .map((item, index) => (

          <div
            key={index}
            onClick={() => navigate(`/appoinment/${item._id}`)}
            className="border border-blue-200 rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
          >

            <img
              className="bg-blue-50 w-full h-56 object-cover"
              src={item.image}
              alt={item.name}
            />

            <div className="p-4">

              <div className="flex items-center gap-2 text-sm text-green-500 mb-2">
                <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                <p>Available</p>
              </div>

              <p className="text-lg font-medium text-gray-900">
                {item.name}
              </p>

              <p className="text-sm text-gray-600">
                {item.speciality}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Doctors