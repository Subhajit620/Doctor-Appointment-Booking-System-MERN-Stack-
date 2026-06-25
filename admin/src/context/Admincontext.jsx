import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";


export const AdminContext = createContext();



const AdminContextProvider = ({ children }) => {


  const backendUrl = import.meta.env.VITE_BACKEND_URL;



  // Restore token after refresh
  const [aToken, setAToken] = useState(
    localStorage.getItem("aToken") || ""
  );



  const [doctors, setDoctors] = useState([]);




  // Get all doctors

  const getAllDoctors = async () => {


    try {


      const { data } = await axios.get(

        backendUrl + "/api/admin/all-doctors",

        {

          headers: {

            token: aToken

          }

        }

      );



      if (data.success) {


        setDoctors(data.doctors);


      } else {


        toast.error(data.message);


      }



    } catch (error) {


      console.log(error);


      toast.error(
        error.response?.data?.message ||
        "Server Error"
      );


    }


  };





  const value = {


    backendUrl,


    aToken,


    setAToken,


    doctors,


    setDoctors,


    getAllDoctors


  };





  return (


    <AdminContext.Provider value={value}>


      {children}


    </AdminContext.Provider>


  );


};



export default AdminContextProvider;