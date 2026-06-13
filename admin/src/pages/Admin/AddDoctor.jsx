import React, { useState, useContext } from "react";
import { assets } from "../../assets/assets_admin/assets";
import axios from "axios";
import { AdminContext } from "../../context/Admincontext";
import { toast } from "react-toastify";

const AddDoctor = () => {
  const { backendUrl, aToken } = useContext(AdminContext);

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [docData, setDocData] = useState({
    name: "",
    email: "",
    password: "",
    experience: "",
    speciality: "",
    degree: "",
    address: {
      line1: "",
      line2: "",
    },
    fees: "",
    about: "",
  });

  // Handle normal inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setDocData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit handler
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (!image) {
        toast.error("Please select image");
        return;
      }

      for (let key in docData) {
        if (key === "address") {
          if (!docData.address.line1 || !docData.address.line2) {
            toast.error("Please fill address");
            return;
          }
        } else {
          if (!docData[key]) {
            toast.error(`Please fill ${key}`);
            return;
          }
        }
      }

      setLoading(true);

      const formData = new FormData();

      formData.append("image", image);

      Object.entries(docData).forEach(([key, value]) => {
        if (key === "address") {
          formData.append("address", JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      });

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        formData,
        {
          headers: {
            atoken: aToken,
          },
        }
      );

      if (data.success) {
        toast.success("Doctor Added Successfully");

        setDocData({
          name: "",
          email: "",
          password: "",
          experience: "",
          speciality: "",
          degree: "",
          address: {
            line1: "",
            line2: "",
          },
          fees: "",
          about: "",
        });

        setImage(null);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Server Error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400";

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-5">
      <form
        onSubmit={onSubmitHandler}
        className="bg-white w-full max-w-5xl p-8 rounded-xl shadow"
      >
        <h1 className="text-2xl font-bold mb-6">Add Doctor</h1>

        {/* IMAGE */}
        <div className="mb-6">
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt="doctor"
              className="w-28 h-28 rounded-full object-cover border cursor-pointer"
            />
          </label>

          <input
            id="image"
            type="file"
            hidden
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        {/* INPUT GRID */}
        <div className="grid md:grid-cols-2 gap-4">
          <input name="name" value={docData.name} onChange={handleChange} placeholder="Name" className={inputClass} />
          <input name="email" value={docData.email} onChange={handleChange} placeholder="Email" className={inputClass} />
          <input name="password" type="password" value={docData.password} onChange={handleChange} placeholder="Password" className={inputClass} />

          <select name="experience" value={docData.experience} onChange={handleChange} className={inputClass}>
            <option value="">Experience</option>
            <option value="1 Year">1 Year</option>
            <option value="2 Years">2 Years</option>
            <option value="3 Years">3 Years</option>
            <option value="5+ Years">5+ Years</option>
          </select>

          <select name="speciality" value={docData.speciality} onChange={handleChange} className={inputClass}>
            <option value="">Speciality</option>
            <option value="General Physician">General Physician</option>
            <option value="Cardiologist">Cardiologist</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Neurologist">Neurologist</option>
          </select>

          <input name="degree" value={docData.degree} onChange={handleChange} placeholder="Degree" className={inputClass} />
          <input name="fees" value={docData.fees} onChange={handleChange} placeholder="Fees" className={inputClass} />
        </div>

        {/* ADDRESS */}
        <div className="mt-4">
          <p className="font-medium">Address</p>

          <input
            value={docData.address.line1}
            onChange={(e) =>
              setDocData((prev) => ({
                ...prev,
                address: { ...prev.address, line1: e.target.value },
              }))
            }
            placeholder="Address Line 1"
            className={inputClass}
          />

          <input
            value={docData.address.line2}
            onChange={(e) =>
              setDocData((prev) => ({
                ...prev,
                address: { ...prev.address, line2: e.target.value },
              }))
            }
            placeholder="Address Line 2"
            className={`${inputClass} mt-2`}
          />
        </div>

        {/* ABOUT */}
        <textarea
          name="about"
          value={docData.about}
          onChange={handleChange}
          placeholder="About Doctor"
          rows={5}
          className={`${inputClass} mt-4`}
        />

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          {loading ? "Adding Doctor..." : "Add Doctor"}
        </button>
      </form>
    </div>
  );
};

export default AddDoctor;


// 7.57