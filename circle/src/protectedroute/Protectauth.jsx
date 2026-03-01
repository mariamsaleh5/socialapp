import React from 'react'
import { Navigate } from 'react-router-dom';
import { useContext } from "react";
import { AuthContext } from "../context/authcontext";
export default function Protectauth({children}) {
  const {userToken} = useContext(AuthContext);
    const login = !!userToken;
  return (
    <>
    
    {login? <Navigate to={"/"} /> : children}
    </>
  )
}
