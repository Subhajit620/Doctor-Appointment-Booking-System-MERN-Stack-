import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

function Header() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-50 py-12 md:py-20">

      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-200 rounded-full blur-3xl opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-16">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              🩺 Smart Healthcare Platform
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
              Your Health,
              <span className="text-blue-600"> Our Priority</span>
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Find experienced doctors, book appointments instantly,
              and manage your healthcare journey from anywhere.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#speciality"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
              >
                Book Now
              </a>

              <button className="border border-slate-300 px-8 py-4 rounded-xl font-medium hover:bg-slate-100 transition-all">
                Explore Doctors
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10">

              <div>
                <h3 className="text-3xl font-bold text-slate-800">
                  150+
                </h3>
                <p className="text-slate-500">Doctors</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-slate-800">
                  20K+
                </h3>
                <p className="text-slate-500">Patients</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-slate-800">
                  24/7
                </h3>
                <p className="text-slate-500">Support</p>
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">

            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

            <div className="relative bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:scale-105 transition-all duration-500">

              <img
                src={assets.header_img}
                alt=""
                className="w-full max-w-md"
              />

            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Header