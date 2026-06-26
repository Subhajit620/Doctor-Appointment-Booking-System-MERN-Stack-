import express from "express";
import authUser from "../middlewares/authUser.js";
import {
  registerUser,
  loginuser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment,
  paymentRazorpay,
  verifyRazorpay
} from "../controllers/usercontroller.js";
// import { useReducer } from "react";

const router = express.Router();

// ================= PUBLIC ROUTES =================
router.post("/register", registerUser);
router.post("/login", loginuser);
router.post('/book-appointment',authUser,bookAppointment)
// ================= PROTECTED ROUTES =================
router.get("/profile", authUser, getProfile);
router.put("/update-profile", authUser, updateProfile);
router.get("/appointments", authUser, listAppointment);
router.post('/cancel-appointment',authUser,cancelAppointment)
router.post('/payment-razorpay',authUser,paymentRazorpay)
router.post('/verifyRazorpay',authUser,verifyRazorpay)
router.get("/test", (req,res)=>{
    res.json({
        success:true,
        message:"User route working"
    })
})
export default router;