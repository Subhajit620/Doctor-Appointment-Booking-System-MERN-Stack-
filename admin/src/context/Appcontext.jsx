import { createContext, useState } from "react";


export const AppContext = createContext();



const AppContextProvider = ({ children }) => {


    const backendUrl = "http://localhost:4000";
    // Change this if your backend runs on another port


    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );



    const value = {

        backendUrl,

        token,

        setToken

    };



    return (

        <AppContext.Provider value={value}>

            {children}

        </AppContext.Provider>

    );

};


export default AppContextProvider;