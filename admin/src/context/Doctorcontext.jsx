import { createContext, useState, useEffect } from "react";

export const DoctorContext = createContext();

const DoctorContextProvider = ({ children }) => {
  const [dToken, setDToken] = useState("");

  // load token from localStorage
  useEffect(() => {
    const token = localStorage.getItem("dToken");
    if (token) {
      setDToken(token);
    }
  }, []);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const value = {
    dToken,
    setDToken,
    backendUrl,
  };

  return (
    <DoctorContext.Provider value={value}>
      {children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;