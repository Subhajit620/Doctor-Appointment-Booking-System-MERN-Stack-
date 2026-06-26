import validator from "validator";
import bcrypt from "bcrypt";
import userModel from "../models/usermodel.js";
import jwt from "jsonwebtoken";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import razorpay from 'razorpay';

// ================= REGISTER =================

export const registerUser = async (req, res) => {

  try {

    const { name, email, password, phone, gender, dob, address } = req.body;


    if (!name || !email || !password || !phone || !gender || !dob || !address) {

      return res.json({
        success: false,
        message: "Fill all fields"
      })

    }


    if (!validator.isEmail(email)) {

      return res.json({
        success: false,
        message: "Invalid email"
      })

    }


    const exist = await userModel.findOne({ email })


    if (exist) {

      return res.json({
        success: false,
        message: "User exists"
      })

    }


    const hashed = await bcrypt.hash(password, 10)



    const user = await userModel.create({

      name,
      email,
      password: hashed,
      phone,
      gender,
      dob,
      address

    })



    const token = jwt.sign(

      { id: user._id },

      process.env.JWT_SECRET,

      { expiresIn: "7d" }

    )



    res.json({

      success: true,

      token

    })



  } catch (error) {

    res.json({

      success: false,

      message: error.message

    })

  }

};





// ================= LOGIN =================


export const loginuser = async (req, res) => {


  try {


    const { email, password } = req.body


    const user = await userModel.findOne({ email })


    if (!user) {

      return res.json({

        success: false,

        message: "User not found"

      })

    }



    const match = await bcrypt.compare(
      password,
      user.password
    )


    if (!match) {

      return res.json({

        success: false,

        message: "Invalid password"

      })

    }



    const token = jwt.sign(

      { id: user._id },

      process.env.JWT_SECRET,

      { expiresIn: "7d" }

    )



    res.json({

      success: true,

      token

    })



  } catch (error) {

    res.json({

      success: false,

      message: error.message

    })

  }


}






// ================= PROFILE =================


export const getProfile = async (req, res) => {

  try {


    const user = await userModel
      .findById(req.userId)
      .select("-password")


    if (!user) {

      return res.json({

        success: false,

        message: "User not found"

      })

    }


    res.json({

      success: true,

      user

    })


  } catch (error) {

    res.json({

      success: false,

      message: error.message

    })

  }


}







// ================= UPDATE PROFILE =================


export const updateProfile = async (req, res) => {


  try {


    const user = await userModel.findByIdAndUpdate(

      req.userId,

      req.body,

      { new: true }

    ).select("-password")



    res.json({

      success: true,

      user

    })


  } catch (error) {


    res.json({

      success: false,

      message: error.message

    })


  }

}









// ================= BOOK APPOINTMENT =================


export const bookAppointment = async (req, res) => {


  try {


    const {

      docId,

      slotDate,

      slotTime

    } = req.body



    // logged user id from token

    const userId = req.userId




    const docData = await doctorModel
      .findById(docId)
      .select("-password")



    if (!docData) {

      return res.json({

        success: false,

        message: "Doctor not found"

      })

    }




    if (!docData.available) {

      return res.json({

        success: false,

        message: "Doctor not available"

      })

    }





    let slots_booked = docData.slots_booked



    if (slots_booked[slotDate]) {


      if (slots_booked[slotDate].includes(slotTime)) {


        return res.json({

          success: false,

          message: "Slot not available"

        })


      }

      else {


        slots_booked[slotDate].push(slotTime)


      }


    }

    else {


      slots_booked[slotDate] = []

      slots_booked[slotDate].push(slotTime)


    }





    const userData = await userModel
      .findById(userId)
      .select("-password")





    delete docData.slots_booked





    const appointmentData = {


      userId,

      docId,

      userData,

      docData,

      amount: docData.fees,

      slotDate,

      slotTime,

      date: Date.now()


    }





    const newAppointment = new appointmentModel(
      appointmentData
    )



    await newAppointment.save()





    await doctorModel.findByIdAndUpdate(

      docId,

      {

        slots_booked

      }

    )





    res.json({

      success: true,

      message: "Appointment Booked"

    })





  } catch (error) {


    console.log(error)


    res.json({

      success: false,

      message: error.message

    })


  }


}

// api to get user appointments
export const listAppointment = async (req, res) => {

  try {

    const userId = req.userId;


    const appointments = await appointmentModel.find({
      userId
    });


    res.json({

      success: true,

      appointments

    });


  } catch (error) {

    console.log(error);


    res.json({

      success: false,

      message: error.message

    });

  }

}

//api to cancel appointments
export const cancelAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointment = await appointmentModel.findById(appointmentId);

    if (!appointment) {
      return res.json({
        success: false,
        message: "Appointment not found",
      });
    }

    const { docId, slotDate, slotTime } = appointment;

    // 1. Get doctor
    const doctor = await doctorModel.findById(docId);

    if (!doctor) {
      return res.json({
        success: false,
        message: "Doctor not found",
      });
    }

    // 2. Remove slot from slots_booked
    let slots_booked = doctor.slots_booked || {};

    if (slots_booked[slotDate]) {
      slots_booked[slotDate] = slots_booked[slotDate].filter(
        (time) => time !== slotTime
      );

      // if no slots left for that date, remove the date key
      if (slots_booked[slotDate].length === 0) {
        delete slots_booked[slotDate];
      }
    }

    // 3. Update doctor
    await doctorModel.findByIdAndUpdate(docId, {
      slots_booked,
    });

    // 4. Delete appointment
    await appointmentModel.findByIdAndDelete(appointmentId);

    res.json({
      success: true,
      message: "Appointment cancelled and slot released",
    });

  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};


const razorpayInstance = new razorpay({
  key_id: 'process.env.RAZORPAY_KEY_ID',
  key_secret: 'process.env.RAZORPAY_KEY_SECRET'
})
//api to make payment to appointment using razorpay

export const paymentRazorpay = async (req, res) => {

  try {
    const { appointmentId } = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)
    if (!appointmentData || appointmentData.cancelled) {
      return res.json({ success: false, message: "Appointment Cancled or not found" })
    }

    // creating options for razorpay for razorpay payment
    const options = {
      amount: appointmentData.amount * 100,
      currency: process.env.CURRENCY,
      receipt: appointmentId,

    }
    //creation of an order
    const order = await razorpayInstance.orders.create(options)
    res.json({ success: true, order })


  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })


  }

}

//api to verify payment of rezerpay

export const verifyRazorpay=async(req,res)=>{
  try {
    const {razorpay_order_id}=req.body
    const orderInfo=await razorpayInstance.orders.fetch(razorpay_order_id)
    console.log(orderInfo)
  } catch (error) {
    
  }
}
