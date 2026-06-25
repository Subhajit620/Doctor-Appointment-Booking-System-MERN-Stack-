import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'
import { assets } from '../assets/assets_frontend/assets'
import RelatedDoctors from '../Components/RelatedDoctors'
import { toast } from 'react-toastify'
import axios from 'axios'

function Appoinment() {

  const { docId } = useParams()

  const navigate = useNavigate()

  const {
    doctors,
    currencySymbol,
    backendUrl,
    token,
    getDoctorsData
  } = useContext(AppContext)


  const dayOfWeek = [
    'SUN',
    'MON',
    'TUE',
    'WED',
    'THU',
    'FRI',
    'SAT'
  ]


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





  // Book Appointment
const bookAppointment = async () => {

  if (!token) {

    toast.warn('Login to book appointment')

    return navigate('/login')

  }


  if (!slotTime) {

    toast.warn('Please select a time slot')

    return

  }


  try {


    const slotDate = docSlots[slotIndex][0].datetime


    const appointmentData = {

      docId,

      slotDate: slotDate.toISOString().split("T")[0],

      slotTime

    }


const { data } = await axios.post(

  backendUrl + "/api/user/book-appointment",

  appointmentData,

  {
    headers:{
      Authorization:`Bearer ${token}`
    }
  }

)



    if (data.success) {


      toast.success(data.message)


      getDoctorsData()


      navigate('/MyAppoinment')


    } else {


      toast.error(data.message)


    }


  } catch (error) {


    console.log(error)

    toast.error(error.message)


  }

}









  // Get available slots


  useEffect(() => {


    if (!docInfo) return



    const getAvailableSlots = () => {


      const allSlots = []

      const today = new Date()



      for (let i = 0; i < 7; i++) {


        const currentDate = new Date(today)


        currentDate.setDate(
          today.getDate() + i
        )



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



        const endTime = new Date(currentDate)


        endTime.setHours(21, 0, 0, 0)



        const timeSlots = []

while (currentDate < endTime) {


  const formattedTime = currentDate.toLocaleTimeString([], {

    hour: '2-digit',

    minute: '2-digit'

  })


  const day = currentDate.getDate()

  const month = currentDate.getMonth() + 1

  const year = currentDate.getFullYear()


  const slotDate = day + "_" + month + "_" + year



  // check doctor booked slots

  const isBooked = 
    docInfo.slots_booked?.[slotDate]?.includes(formattedTime)



  timeSlots.push({

    datetime: new Date(currentDate),

    time: formattedTime,

    booked: isBooked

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







  return docInfo && (

    <div>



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






          <p className='text-gray-500 font-medium mt-4'>


            Appointment fee:


            <span className='text-gray-700'>

              {currencySymbol}{docInfo.fees}

            </span>


          </p>



        </div>



      </div>







      <div className='sm:ml-72 sm:pl-4 mt-8 font-medium text-gray-700'>


        <p>Booking Slots</p>


<div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>

{
  docSlots.length > 0 &&

  docSlots.map((item, index) => {

    const allSlotsBooked = item.every(
      slot => slot.booked
    )

    return (

      <div

        key={index}

        onClick={() => {

          if (!allSlotsBooked) {

            setSlotIndex(index)

          }

        }}

        className={`
          text-center py-6 min-w-16 rounded-full

          ${
            allSlotsBooked

            ?
            'bg-gray-300 text-gray-500 cursor-not-allowed'

            :

            slotIndex === index

            ?
            'bg-blue-600 text-white cursor-pointer'

            :

            'border border-gray-200 cursor-pointer'

          }

        `}

      >

        <p>
          {item[0] && dayOfWeek[item[0].datetime.getDay()]}
        </p>


        <p>
          {item[0] && item[0].datetime.getDate()}
        </p>


      </div>

    )

  })

}

</div>






        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>


          {

            docSlots.length > 0 &&
docSlots[slotIndex].map((item, index) => (
<p

key={index}

onClick={() => {

  if(item.booked) return;


  setSlotTime(item.time);

}}

className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full

${
item.booked

?

'bg-gray-300 text-gray-400 cursor-not-allowed line-through opacity-60'

:

item.time === slotTime

?

'bg-blue-600 text-white cursor-pointer'

:

'text-gray-400 border border-gray-300 cursor-pointer'

}

`}

>

{item.time.toLowerCase()}

</p>

))

          }


        </div>






        <button

          onClick={bookAppointment}

          className='bg-blue-600 text-white text-sm font-light px-14 py-3 rounded-full my-6'


        >

          Book Appointment


        </button>



      </div>





      <RelatedDoctors

        docId={docId}

        speciality={docInfo.speciality}

      />



    </div>

  )

}


export default Appoinment


// 10.40