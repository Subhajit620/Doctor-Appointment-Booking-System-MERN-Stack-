import express from "express";

import {
  doctorsList,
  toggleDoctorAvailability
} from "../controllers/doctorController.js";


const doctorRouter = express.Router();


// Get doctors list (Patient side)
doctorRouter.get("/list", doctorsList);


// Toggle availability (Admin)
doctorRouter.put(
  "/toggle-availability/:id",
  toggleDoctorAvailability
);


export default doctorRouter;