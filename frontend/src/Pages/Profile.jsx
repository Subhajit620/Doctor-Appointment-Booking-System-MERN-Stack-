import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // ================= FETCH USER PROFILE =================
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          "http://localhost:4000/api/user/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data.success) {
          setUserData(res.data.user);
        } else {
          console.log(res.data.message);
        }
      } catch (error) {
        console.log("Error:", error.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [token]);

  // ================= INPUT CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= ADDRESS CHANGE =================
  const handleAddress = (e) => {
    const { name, value } = e.target;

    setUserData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [name]: value,
      },
    }));
  };

  // ================= SAVE PROFILE =================
  const saveProfile = async () => {
    try {
      const res = await axios.put(
        "http://localhost:4000/api/user/update-profile",
        userData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        setUserData(res.data.user);
        setIsEdit(false);
      }
    } catch (error) {
      console.log("Update error:", error.message);
    }
  };

  // ================= LOADING =================
  if (loading) return <p>Loading...</p>;

  // ================= NO USER =================
  if (!userData) return <p>No user found</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">

        {/* PROFILE IMAGE */}
        <div className="flex flex-col items-center border-b pb-6">
          <img
            src={userData.image}
            alt="profile"
            className="w-36 h-36 rounded-full object-cover border-4 border-blue-500"
          />

          {isEdit ? (
            <input
              type="text"
              name="name"
              value={userData.name || ""}
              onChange={handleChange}
              className="mt-4 border px-3 py-2 rounded text-center"
            />
          ) : (
            <h1 className="text-3xl font-bold mt-4">{userData.name}</h1>
          )}
        </div>

        {/* DETAILS */}
        <div className="mt-6 space-y-4">

          {/* EMAIL */}
          <div className="flex items-center">
            <span className="w-32 font-semibold">Email:</span>
            <span>{userData.email}</span>
          </div>

          {/* PHONE */}
          <div className="flex items-center">
            <span className="w-32 font-semibold">Phone:</span>

            {isEdit ? (
              <input
                type="text"
                name="phone"
                value={userData.phone || ""}
                onChange={handleChange}
                className="border px-3 py-2 rounded flex-1"
              />
            ) : (
              <span>{userData.phone}</span>
            )}
          </div>

          {/* GENDER */}
          <div className="flex items-center">
            <span className="w-32 font-semibold">Gender:</span>

            {isEdit ? (
              <select
                name="gender"
                value={userData.gender || ""}
                onChange={handleChange}
                className="border px-3 py-2 rounded flex-1"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            ) : (
              <span>{userData.gender}</span>
            )}
          </div>

          {/* DOB */}
          <div className="flex items-center">
            <span className="w-32 font-semibold">DOB:</span>

            {isEdit ? (
              <input
                type="date"
                name="dob"
                value={userData.dob || ""}
                onChange={handleChange}
                className="border px-3 py-2 rounded flex-1"
              />
            ) : (
              <span>{userData.dob}</span>
            )}
          </div>

          {/* ADDRESS */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Address</h3>

            {isEdit ? (
              <div className="space-y-2">

                <input
                  type="text"
                  name="line1"
                  value={userData.address?.line1 || ""}
                  onChange={handleAddress}
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Address Line 1"
                />

                <input
                  type="text"
                  name="line2"
                  value={userData.address?.line2 || ""}
                  onChange={handleAddress}
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Address Line 2"
                />

              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded border">
                <p>{userData.address?.line1}</p>
                <p>{userData.address?.line2}</p>
              </div>
            )}
          </div>
        </div>

        {/* BUTTON */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => {
              if (isEdit) saveProfile();
              else setIsEdit(true);
            }}
            className={`px-6 py-2 rounded text-white ${
              isEdit
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isEdit ? "Save Profile" : "Edit Profile"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;