import React, { useState } from "react";

const Profile = () => {
  const [isEdit, setIsEdit] = useState(false);

  const [userData, setUserData] = useState({
    name: "Subhajit Saha",
    image:
      "https://wallpapers.com/images/hd/professional-profile-pictures-1080-x-1080-460wjhrkbwdcp1ig.jpg",
    email: "subhajit620.saha@gmail.com",
    phone: "+91 8101421053",
    address: {
      line1: "Ranabanda, Chapra",
      line2: "Asansol",
    },
    gender: "Male",
    dob: "28-11-2003",
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        {/* Profile Header */}
        <div className="flex flex-col items-center border-b pb-6">
          <img
            src={userData.image}
            alt={userData.name}
            className="w-36 h-36 rounded-full object-cover border-4 border-blue-500"
          />

          {isEdit ? (
            <input
              type="text"
              value={userData.name}
              onChange={(e) =>
                setUserData({ ...userData, name: e.target.value })
              }
              className="mt-4 border rounded-lg px-3 py-2 text-center"
            />
          ) : (
            <h1 className="text-3xl font-bold text-gray-800 mt-4">
              {userData.name}
            </h1>
          )}
        </div>

        {/* Profile Details */}
        <div className="mt-6 space-y-4">
          {/* Email */}
          <div className="flex items-center">
            <span className="font-semibold w-32">Email:</span>

            {isEdit ? (
              <input
                type="email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
                className="border rounded-lg px-3 py-2 flex-1"
              />
            ) : (
              <span>{userData.email}</span>
            )}
          </div>

          {/* Phone */}
          <div className="flex items-center">
            <span className="font-semibold w-32">Phone:</span>

            {isEdit ? (
              <input
                type="text"
                value={userData.phone}
                onChange={(e) =>
                  setUserData({ ...userData, phone: e.target.value })
                }
                className="border rounded-lg px-3 py-2 flex-1"
              />
            ) : (
              <span>{userData.phone}</span>
            )}
          </div>

          {/* Gender */}
          <div className="flex items-center">
            <span className="font-semibold w-32">Gender:</span>

            {isEdit ? (
              <select
                value={userData.gender}
                onChange={(e) =>
                  setUserData({ ...userData, gender: e.target.value })
                }
                className="border rounded-lg px-3 py-2 flex-1"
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
            <span className="font-semibold w-32">DOB:</span>

            {isEdit ? (
              <input
                type="date"
                value={userData.dob}
                onChange={(e) =>
                  setUserData({ ...userData, dob: e.target.value })
                }
                className="border rounded-lg px-3 py-2 flex-1"
              />
            ) : (
              <span>{userData.dob}</span>
            )}
          </div>

          {/* Address */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Address</h3>

            {isEdit ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={userData.address.line1}
                  onChange={(e) =>
                    setUserData({
                      ...userData,
                      address: {
                        ...userData.address,
                        line1: e.target.value,
                      },
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Address Line 1"
                />

                <input
                  type="text"
                  value={userData.address.line2}
                  onChange={(e) =>
                    setUserData({
                      ...userData,
                      address: {
                        ...userData.address,
                        line2: e.target.value,
                      },
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Address Line 2"
                />
              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded-lg border">
                <p>{userData.address.line1}</p>
                <p>{userData.address.line2}</p>
              </div>
            )}
          </div>
        </div>

        {/* Button */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => setIsEdit(!isEdit)}
            className={`px-6 py-2 rounded-lg text-white transition ${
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