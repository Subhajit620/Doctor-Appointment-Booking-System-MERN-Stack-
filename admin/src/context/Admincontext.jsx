import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";


export const AdminContext = createContext();


const AdminContextProvider = ({ children }) => {


  const [aToken, setAToken] = useState("");

  const [doctors, setDoctors] = useState([]);


  const backendUrl = import.meta.env.VITE_BACKEND_URL;



  // restore token
  useEffect(() => {

    const token = localStorage.getItem("aToken");

    if(token){
      setAToken(token);
    }

  },[]);



  // GET ALL DOCTORS
  const getAllDoctors = async()=>{

    try {


      const {data} = await axios.get(
        backendUrl + "/api/admin/all-doctors",
        {
          headers:{
            Authorization:`Bearer ${aToken}`
          }
        }
      );


      if(data.success){

        setDoctors(data.doctors);

      }else{

        toast.error(data.message);

      }


    } catch(error){

      toast.error(error.message);

    }

  };



  const value = {

    aToken,
    setAToken,

    backendUrl,

    doctors,
    getAllDoctors

  };



  return (

    <AdminContext.Provider value={value}>

      {children}

    </AdminContext.Provider>

  );

};


export default AdminContextProvider;