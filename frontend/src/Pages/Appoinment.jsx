import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'
import { assets } from '../assets/assets_frontend/assets'
import RelatedDoctors from '../Components/RelatedDoctors'

function Appoinment() {

  const { docId } = useParams()

  const { doctors, currencySymbol } = useContext(AppContext)

  const dayOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')

  // Fetch doctor info
  useEffect(() => {

    const doctorInfo = doctors.find(
      doc => doc._id === docId
    )

    setDocInfo(doctorInfo)

  }, [doctors, docId])

  // Get available slots
  useEffect(() => {

    if (!docInfo) return

    const getAvailableSlots = () => {

      const allSlots = []

      const today = new Date()

      for (let i = 0; i < 7; i++) {

        const currentDate = new Date(today)

        currentDate.setDate(today.getDate() + i)

        // Start Time
        if (i === 0) {

          currentDate.setHours(
            currentDate.getHours() + 1
          )

          currentDate.setMinutes(
            currentDate.getMinutes() > 30 ? 0 : 30
          )

        } else {

          currentDate.setHours(10)
          currentDate.setMinutes(0)

        }

        currentDate.setSeconds(0)

        // End Time
        const endTime = new Date(currentDate)

        endTime.setHours(21, 0, 0, 0)

        const timeSlots = []

        while (currentDate < endTime) {

          timeSlots.push({
            datetime: new Date(currentDate),
            time: currentDate.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })
          })

          currentDate.setMinutes(
            currentDate.getMinutes() + 30
          )
        }

        allSlots.push(timeSlots)
      }

      setDocSlots(allSlots)
    }

    getAvailableSlots()

  }, [docInfo])

  // Book Appointment
  const bookAppointment = () => {

    if (!slotTime) {
      alert('Please select a time slot')
      return
    }

    alert(`Appointment booked at ${slotTime}`)
  }

  return docInfo && (
    <div>

      {/* Doctor Details */}

      <div className='flex flex-col sm:flex-row gap-4'>

        <div>
          <img
            className='bg-blue-600 w-full sm:max-w-72 rounded-lg'
            src={docInfo.image}
            alt=""
          />
        </div>

        <div className='flex-1 border border-gray-300 rounded-lg p-8 bg-white'>

          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>

            {docInfo.name}

            <img
              className='w-5'
              src={assets.verified_icon}
              alt=""
            />

          </p>

          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>

            <p>
              {docInfo.degree} - {docInfo.speciality}
            </p>

            <button className='py-0.5 px-2 border text-xs rounded-full'>
              {docInfo.experience}
            </button>

          </div>

          {/* About */}

          <div className='mt-4'>

            <p className='flex items-center gap-1 text-sm font-medium text-gray-900'>

              About

              <img
                className='w-3'
                src={assets.info_icon}
                alt=""
              />

            </p>

            <p className='text-sm text-gray-500 mt-1'>
              {docInfo.about}
            </p>

          </div>

          {/* Fees */}

          <p className='text-gray-500 font-medium mt-4'>

            Appointment fee:

            <span className='text-gray-700'>
              {currencySymbol}{docInfo.fees}
            </span>

          </p>

        </div>

      </div>

      {/* Booking Slots */}

      <div className='sm:ml-72 sm:pl-4 mt-8 font-medium text-gray-700'>

        <p>Booking Slots</p>

        {/* Date Slots */}

        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>

          {
            docSlots.length > 0 &&
            docSlots.map((item, index) => (

              <div
                onClick={() => setSlotIndex(index)}
                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                  slotIndex === index
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-200'
                }`}
                key={index}
              >

                <p>
                  {item[0] && dayOfWeek[item[0].datetime.getDay()]}
                </p>

                <p>
                  {item[0] && item[0].datetime.getDate()}
                </p>

              </div>

            ))
          }

        </div>

        {/* Time Slots */}

        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>

          {
            docSlots.length > 0 &&
            docSlots[slotIndex].map((item, index) => (

              <p
                onClick={() => setSlotTime(item.time)}
                key={index}
                className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${
                  item.time === slotTime
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 border border-gray-300'
                }`}
              >

                {item.time.toLowerCase()}

              </p>

            ))
          }

        </div>

        {/* Book Appointment Button */}

        <button
          onClick={bookAppointment}
          className='bg-blue-600 text-white text-sm font-light px-14 py-3 rounded-full my-6'
        >
          Book Appointment
        </button>

      </div>
{/* ....................related doctors............................ */}
   <RelatedDoctors docId={docId} speciality={docInfo.speciality}/>
   
    </div>
  )
}
// 2.49
export default Appoinment