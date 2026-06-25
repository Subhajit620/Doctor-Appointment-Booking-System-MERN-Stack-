import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudnary.js";

import adminRouter from "./routes/adminroute.js";
import doctorRouter from "./routes/doctorroute.js";
import userRouter from "./routes/userroute.js";

dotenv.config();

const app = express();


// ================= CORS =================
app.use(cors({
  origin: [
    "http://localhost:3002",
    "http://localhost:3001",
    "http://localhost:5173",
    "http://localhost:5174"
  ],
  credentials: true
}));


// ================= BODY =================
app.use(express.json());
app.use(express.urlencoded({extended:true}));


// ================= ROUTES =================
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/user", userRouter);


// ================= TEST =================
app.get("/",(req,res)=>{
  res.send("hello from server");
});


// ================= DATABASE =================
connectDB();
connectCloudinary();


// ================= SERVER =================
app.listen(4000,()=>{
  console.log("server started on port 4000");
});