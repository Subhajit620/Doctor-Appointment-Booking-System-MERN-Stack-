import validator from "validator";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import jwt from "jsonwebtoken";
import doctorModel from "../models/doctorModel.js";


// =======================
// ✅ ADD DOCTOR
// =======================
export const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      degree,
      experience,
      about,
      fees,
      address
    } = req.body;

    const imageFile = req.file;

    if (
      !name ||
      !email ||
      !password ||
      !speciality ||
      !degree ||
      !experience ||
      !about ||
      !fees ||
      !address
    ) {
      return res.json({
        success: false,
        message: "Missing Details"
      });
    }

    if (!imageFile) {
      return res.json({
        success: false,
        message: "Image is required"
      });
    }

    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Invalid email"
      });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Weak password"
      });
    }

    const exists = await doctorModel.findOne({ email });

    if (exists) {
      return res.json({
        success: false,
        message: "Doctor already exists"
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const imageUpload = await cloudinary.uploader.upload(
      imageFile.path,
      { resource_type: "image" }
    );

    const doctorData = {
      name,
      email,
      password: hashedPassword,
      image: imageUpload.secure_url,
      speciality,
      degree,
      experience,
      about,
      fees,
      address: JSON.parse(address),
      date: Date.now(),
      available: true
    };

    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();

    res.json({
      success: true,
      message: "Doctor Added Successfully"
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};


// =======================
// ✅ ADMIN LOGIN
// =======================
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(
        { email },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        success: true,
        token
      });
    }

    return res.json({
      success: false,
      message: "Invalid Credentials"
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};


// =======================
// ✅ GET ALL DOCTORS
// =======================
export const doctorsList = async (req, res) => {
  try {
    const doctors = await doctorModel.find().select("-password");

    res.json({
      success: true,
      doctors
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};


// =======================
// ✅ TOGGLE AVAILABILITY
// =======================
export const toggleDoctorAvailability = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await doctorModel.findById(id);

    if (!doctor) {
      return res.json({
        success: false,
        message: "Doctor not found"
      });
    }

    doctor.available = !doctor.available;
    await doctor.save();

    res.json({
      success: true,
      message: "Availability updated",
      available: doctor.available
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};


