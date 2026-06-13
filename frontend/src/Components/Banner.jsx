import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <section className="my-24">
      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden">

        <div className="grid md:grid-cols-2">

          {/* Left Side */}
          <div className="p-10 md:p-16 flex flex-col justify-center">

            <span className="w-fit px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
              ✨ Healthcare Made Easy
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
              Skip The Waiting Room.
              <span className="block text-blue-600">
                Book Instantly.
              </span>
            </h2>

            <p className="mt-6 text-slate-500 text-lg leading-relaxed">
              Find trusted specialists, schedule appointments in seconds,
              and get the healthcare support you need without the hassle.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <button
                onClick={() => {
                  navigate("/login");
                  scrollTo(0, 0);
                }}
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all duration-300"
              >
                Get Started
              </button>

              <button className="px-8 py-4 border border-slate-300 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                Explore Doctors
              </button>

            </div>

            {/* Trust Cards */}
            <div className="flex gap-4 mt-10 flex-wrap">

              <div className="bg-slate-50 px-5 py-4 rounded-2xl">
                <h3 className="font-bold text-2xl">100+</h3>
                <p className="text-sm text-slate-500">Doctors</p>
              </div>

              <div className="bg-slate-50 px-5 py-4 rounded-2xl">
                <h3 className="font-bold text-2xl">50K+</h3>
                <p className="text-sm text-slate-500">Patients</p>
              </div>

              <div className="bg-slate-50 px-5 py-4 rounded-2xl">
                <h3 className="font-bold text-2xl">24/7</h3>
                <p className="text-sm text-slate-500">Support</p>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="relative bg-blue-600 flex items-center justify-center p-8">

            {/* Decorative Shapes */}
            <div className="absolute top-10 left-10 w-24 h-24 border-4 border-white/20 rounded-full"></div>

            <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-white/10 rounded-full"></div>

            {/* Doctor Image */}
            <img
              src={assets.appointment_img}
              alt=""
              className="relative z-10 w-full max-w-md drop-shadow-2xl hover:scale-105 transition-all duration-500"
            />

          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;