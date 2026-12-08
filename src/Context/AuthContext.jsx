import { createContext, useState, useContext } from "react";
import { login } from "../APIS/auth.api";

  const AuthContext = createContext();
export function AuthProvider({children}){
     const [token,setToken]= useState (()=>localStorage.getItem("token"))

    const loginContext = async(payload)=>{
        const res= await login(payload)
        localStorage.setItem("token",res.data.token)
        setToken(res.data.token)
    }
    return(
        <AuthContext.Provider value={{token,loginContext}}>
            {children}
        </AuthContext.Provider>
    )
}
export  function useAuth (){
    return useContext(AuthContext)
}