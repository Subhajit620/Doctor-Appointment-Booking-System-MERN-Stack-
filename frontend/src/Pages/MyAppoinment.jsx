import React, { useContext } from "react";
import { AppContext } from "../Context/AppContext";

function MyAppoinment() {
  const { doctors, currencySymbol } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Appointments
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your upcoming appointments
          </p>
        </div>

        {/* Appointment Cards */}
        <div className="space-y-6">
          {doctors.slice(0, 4).map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-center p-6 gap-6">
                
                {/* Doctor Image */}
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 rounded-xl object-cover border border-gray-200"
                  />
                </div>

                {/* Doctor Details */}
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-blue-600 font-medium mt-1">
                    {item.speciality}
                  </p>

                  <p className="text-gray-500 mt-1">
                    {item.degree}
                  </p>

                  <p className="text-gray-500">
                    Experience: {item.experience}
                  </p>

                  <p className="mt-2 font-semibold text-green-600">
                    Fees: {currencySymbol}
                    {item.fees}
                  </p>

                  {/* Dummy Appointment Info */}
                  <div className="mt-4 text-sm text-gray-600">
                    <p>
                      <span className="font-medium">Date:</span>{" "}
                      15 June 2026
                    </p>
                    <p>
                      <span className="font-medium">Time:</span>{" "}
                      10:30 AM
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 w-full md:w-auto">
                  <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all duration-300">
                    Pay Online
                  </button>

                  <button className="px-5 py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300">
                    Cancel Appointment
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {doctors.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Appointments Found
            </h2>
            <p className="text-gray-500 mt-2">
              Book an appointment to see it here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyAppoinment;