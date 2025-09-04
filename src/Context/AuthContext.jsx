import { ProviderContext } from "@heroui/react";
import { createContext, useContext, useEffect } from "react";
import { useState } from "react";
import { getUserDataApi } from "../Services/AuthService";


export const authContext = createContext()

export default function AuthContextProvider({children})
{

    const [isLoggend , setIsLoggend] = useState(localStorage.getItem("token")!=null)
    const[userdata , setUserData] = useState(null)

    async function getUserData() {
        const response = await getUserDataApi()
        if(response.message =="success")
        {
            setUserData(response.user)
        }
    }

    useEffect(() => {
        if(isLoggend)
      { getUserData()}
      else
      {  setUserData(null)}
    },[isLoggend])
    
    return <authContext.Provider value={{isLoggend , userdata ,setUserData,setIsLoggend}}>
     {children}
    </authContext.Provider>
    
}