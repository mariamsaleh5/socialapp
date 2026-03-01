import React from 'react'
import { Navigate } from 'react-router-dom';
import { useContext } from "react";
import { AuthContext } from "../context/authcontext";
export default function Protectedroute({children}) {
  const {userToken} = useContext(AuthContext);
    const token = !!userToken;
  return (
    <>
    
    {token? children :<Navigate to={"/auth/signin"} />}
    </>
  )
}
