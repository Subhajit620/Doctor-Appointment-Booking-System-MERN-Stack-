import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../Context/AppContext";

function MyAppoinment() {

  const {
    backendUrl,
    token,
    currencySymbol
  } = useContext(AppContext);


  const [appointments, setAppointments] = useState([]);



  // Get appointments from API
const getUserAppointments = async () => {

  try {
const {data} = await axios.get(

  backendUrl + "/api/user/appointments",

  {
    headers:{
      Authorization:`Bearer ${token}`
    }
  }

);


    if(data.success){

      setAppointments(data.appointments);

    }
    else{

      toast.error(data.message);

    }


  } catch(error){

    console.log(error);

    toast.error(error.message);

  }

};

const initPay = (order)=>{

  console.log("Opening Razorpay", order);


  const options = {

    key: import.meta.env.VITE_RAZORPAY_KEY_ID,

    amount: order.amount,

    currency: order.currency,

    name:"Doctor Appointment",

    description:"Appointment Payment",

    order_id:order.id,


    handler:function(response){

      console.log("Payment Success", response);

    },


    theme:{
      color:"#2563eb"
    }

  };


  const rzp = new window.Razorpay(options);

  rzp.open();

};

const appointmentRazorpay = async (appointmentId)=>{


  console.log("Appointment ID:",appointmentId);


  try {


    const {data}=await axios.post(

      backendUrl + "/api/user/payment-razorpay",

      {
        appointmentId
      },


      {

        headers:{
          Authorization:`Bearer ${token}`
        }

      }

    );


    console.log("Payment API response:",data);



  if (data.success){

  initPay(data.order);

}
else{

  toast.error(data.message || "Payment order creation failed");

}
    



  } catch(error){


    console.log(
      "Payment error:",
      error.response?.data || error.message
    );


    toast.error("Payment failed");


  }


};


//api to cancel appointments
const cancelAppointment = async (appointmentId)=>{

  try{

    const {data}=await axios.post(

      backendUrl+"/api/user/cancel-appointment",

      {
        appointmentId
      },

      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }

    );


    if(data.success){

      toast.success(data.message);
      getUserAppointments();

    }else{

      toast.error(data.message);

    }


  }catch(error){

    console.log(error);

  }

}
  useEffect(()=>{

    if(token){

      getUserAppointments();

    }

  },[token]);





  return (

    <div className="min-h-screen bg-gray-50 py-10">

      <div className="max-w-6xl mx-auto px-4">


        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-800">

            My Appointments

          </h1>


          <p className="text-gray-500 mt-2">

            Manage your upcoming appointments

          </p>

        </div>





        {

          appointments.length > 0 ?

          (

          <div className="space-y-6">


          {
            appointments.map((item,index)=>{


              const doctor = item.docData;


              return (

              <div

                key={index}

                className="
                bg-white 
                rounded-2xl 
                shadow-md 
                p-6
                "

              >


              <div className="flex flex-col md:flex-row gap-6">


                {/* Doctor Image */}

                <img

                  src={doctor.image}

                  alt={doctor.name}

                  className="
                  w-32 
                  h-32 
                  rounded-xl 
                  object-cover
                  "

                />




                {/* Doctor Details */}

                <div className="flex-1">


                  <h2 className="text-xl font-semibold">

                    {doctor.name}

                  </h2>



                  <p className="text-blue-600">

                    {doctor.speciality}

                  </p>



                  <p className="text-gray-500">

                    {doctor.degree}

                  </p>



                  <p className="text-gray-500">

                    Experience: {doctor.experience}

                  </p>




                  <p className="mt-3 font-semibold text-green-600">

                    Fee:

                    {currencySymbol}

                    {item.amount}

                  </p>





                  {/* Appointment Data */}

                  <div className="mt-4 text-gray-600">


                    <p>

                    <span className="font-medium">
                    Date:
                    </span>

                    {" "}

                    {item.slotDate}

                    </p>



                    <p>

                    <span className="font-medium">
                    Time:
                    </span>

                    {" "}

                    {item.slotTime}

                    </p>



                  </div>


                </div>






                {/* Buttons */}

                <div className="flex flex-col gap-3">


                  <button
                  
onClick={()=>{

   console.log("Pay clicked", item._id);
  appointmentRazorpay(item._id)}}
                  className="
                  bg-blue-600
                  text-white
                  px-5
                  py-2
                  rounded-lg
                  "

                  >

                    Pay Online

                  </button>



<button
onClick={()=>cancelAppointment(item._id)}
className="
border
border-red-500
text-red-500
px-5
py-2
rounded-lg
"
>
Cancel
</button>



                </div>



              </div>


              </div>


              )


            })
          }


          </div>

          )


          :


          (

          <div className="
          bg-white 
          rounded-xl 
          shadow 
          p-10 
          text-center
          ">


            <h2 className="text-2xl font-semibold">

              No Appointments Found

            </h2>


            <p className="text-gray-500 mt-2">

              Book an appointment to see it here.

            </p>


          </div>


          )

        }



      </div>


    </div>

  )

}


export default MyAppoinment;