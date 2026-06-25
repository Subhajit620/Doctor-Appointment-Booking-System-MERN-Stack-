import React, { useEffect, useContext, useState } from "react";
import axios from "axios";
import { AdminContext } from "../../context/Admincontext";
import { toast } from "react-toastify";

function DoctorsList() {
  const { backendUrl, aToken } = useContext(AdminContext);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET ALL DOCTORS
  const fetchDoctors = async () => {
    try {
      if (!aToken) return;

      setLoading(true);

      const res = await axios.get(
        `${backendUrl}/api/admin/all-doctors`,
        {
          headers: {
            atoken: aToken,
          },
        }
      );

      if (res.data.success) {
        setDoctors(res.data.doctors);
      } else {
        toast.error(res.data.message || "Failed to fetch doctors");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (aToken) fetchDoctors();
  }, [aToken]);

  // TOGGLE AVAILABILITY
  const handleToggle = async (id) => {
    try {
      const res = await axios.put(
        `${backendUrl}/api/admin/toggle-availability/${id}`,
        {},
        {
          headers: {
            atoken: aToken,   // ✅ FIXED (was Authorization)
          },
        }
      );

      if (res.data.success) {
        toast.success("Availability updated");

        setDoctors((prev) =>
          prev.map((doc) =>
            doc._id === id
              ? { ...doc, available: res.data.available }
              : doc
          )
        );
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Doctors Management
        </h2>
        <p className="text-sm text-gray-500">
          View and manage all registered doctors
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="flex justify-center py-10">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : doctors.length === 0 ? (
        <p className="text-center text-gray-500">No doctors found</p>
      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {doctors.map((doc) => (
            <div
              key={doc._id}
              className="relative bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
            >

              {/* glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100 blur-3xl opacity-30 rounded-full"></div>

              {/* TOP */}
              <div className="flex items-center gap-4 mb-6">

                <div className="relative">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md group-hover:scale-105 transition-transform duration-300"
                  />

                  <span className="absolute bottom-1 right-1 w-3 h-3">
                    <span className={`absolute inline-flex h-full w-full rounded-full ${
                      doc.available ? "bg-green-400" : "bg-red-400"
                    } opacity-75 animate-ping`}></span>
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${
                      doc.available ? "bg-green-500" : "bg-red-500"
                    }`}></span>
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                    {doc.name}
                  </h3>
                  <p className="text-sm text-gray-500">{doc.email}</p>
                </div>

                <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
                  doc.available
                    ? "bg-green-50 text-green-600 border-green-100"
                    : "bg-red-50 text-red-500 border-red-100"
                }`}>
                  {doc.available ? "Available" : "Unavailable"}
                </div>

              </div>

              {/* DETAILS */}
              <div className="space-y-3 text-sm">

                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-xl">
                  <span className="text-gray-500">Speciality</span>
                  <span className="text-blue-700 bg-blue-100 px-2 py-1 rounded-lg">
                    {doc.speciality}
                  </span>
                </div>

                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-xl">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium text-gray-800">
                    {doc.experience}
                  </span>
                </div>

              </div>

              {/* FOOTER */}
              <div className="mt-6 pt-4 border-t flex justify-between text-xs text-gray-500">

                <span className="bg-gray-100 px-2 py-1 rounded-md">
                  ID: {doc._id.slice(-6)}
                </span>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={doc.available}
                    onChange={() => handleToggle(doc._id)}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span>Available</span>
                </label>

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default DoctorsList;