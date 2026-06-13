import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-16 md:mt-24">

      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 rounded-t-[30px] md:rounded-t-[50px] overflow-hidden">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-12 md:py-20">

          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12">

            {/* Brand */}
            <div>

              <img
                src={assets.logo}
                alt="logo"
                className="w-32 sm:w-40 bg-white rounded-xl p-2"
              />

              <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                Healthcare,
                <span className="text-emerald-400">
                  {" "}Reimagined
                </span>
              </h2>

              <p className="mt-4 text-slate-400 leading-7 max-w-xl">
                Discover a smarter way to connect with healthcare
                professionals. Fast appointments, trusted doctors,
                and seamless patient experiences.
              </p>

            </div>

            {/* Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

              <div>
                <h3 className="text-white font-semibold mb-4">
                  Explore
                </h3>

                <ul className="space-y-3 text-slate-400">

                  <li>
                    <NavLink
                      to="/"
                      className="hover:text-emerald-400 transition"
                    >
                      Home
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/doctors"
                      className="hover:text-emerald-400 transition"
                    >
                      Doctors
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/about"
                      className="hover:text-emerald-400 transition"
                    >
                      Services
                    </NavLink>
                  </li>

                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">
                  Company
                </h3>

                <ul className="space-y-3 text-slate-400">

                  <li>
                    <NavLink
                      to="/about"
                      className="hover:text-purple-400 transition"
                    >
                      About
                    </NavLink>
                  </li>

                  <li>
                    <span className="hover:text-purple-400 transition cursor-pointer">
                      Careers
                    </span>
                  </li>

                  <li>
                    <NavLink
                      to="/contact"
                      className="hover:text-purple-400 transition"
                    >
                      Contact
                    </NavLink>
                  </li>

                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">
                  Contact
                </h3>

                <ul className="space-y-3 text-slate-400 break-all">

                  <li>
                    +91 8101421053
                  </li>

                  <li>
                    subhajit620.saha@gmail.com
                  </li>

                </ul>
              </div>

            </div>

          </div>

          {/* Newsletter */}
          <div className="mt-12 md:mt-20 bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-5 sm:p-8">

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Stay Updated
                </h3>

                <p className="text-slate-400 mt-2">
                  Receive healthcare tips and platform updates.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full sm:w-72 bg-slate-800 border border-slate-700 px-5 py-3 rounded-xl text-white outline-none"
                />

                <button className="bg-emerald-500 hover:bg-emerald-600 px-6 py-3 rounded-xl text-white font-medium transition">
                  Join
                </button>

              </div>

            </div>

          </div>

          {/* Bottom */}
          <div className="border-t border-slate-800 mt-12 md:mt-16 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-slate-500 text-center md:text-left text-sm">
              © 2026 Prescripto. All Rights Reserved.
            </p>

            <div className="flex gap-3">

              <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-500 transition-all duration-300 cursor-pointer flex items-center justify-center text-white">
                F
              </div>

              <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-purple-500 transition-all duration-300 cursor-pointer flex items-center justify-center text-white">
                I
              </div>

              <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-pink-500 transition-all duration-300 cursor-pointer flex items-center justify-center text-white">
                X
              </div>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;