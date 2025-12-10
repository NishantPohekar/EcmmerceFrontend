import { useState } from "react";
import { useAuth } from "./context/auth";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";

export default function PrivateRoute(){
    const [ok, setOk] = useState("")
    const [auth,setAuth] = useAuth()

    useEffect(()=>{
        const authCheck=()=>{
            fetch("https://ecommerceback-rcsk.onrender.com/auth/user",{
                headers:{
                    "authorization" : auth.token
                }
            }).then((res1)=>{
                res1.json().then((res2)=>{
                    console.log(res2);
                    if(res1.ok){
                        setOk(true)
                    }
                    else{
                        setOk(false)
                    }
                    
                })
            })
        }
        if(auth.token){
            authCheck()
        }
    },[auth.token])
    return ok?<Outlet/>:null
}