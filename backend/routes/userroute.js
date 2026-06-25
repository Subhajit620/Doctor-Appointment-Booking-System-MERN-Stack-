import express from "express";
import authUser from "../middlewares/authUser.js";
import {
  registerUser,
  loginuser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment
} from "../controllers/usercontroller.js";

const router = express.Router();

// ================= PUBLIC ROUTES =================
router.post("/register", registerUser);
router.post("/login", loginuser);
router.post('/book-appointment',authUser,bookAppointment)
// ================= PROTECTED ROUTES =================
router.get("/profile", authUser, getProfile);
router.put("/update-profile", authUser, updateProfile);
router.get("/appointments", authUser, listAppointment);
router.get("/test", (req,res)=>{
    res.json({
        success:true,
        message:"User route working"
    })
})
export default router;