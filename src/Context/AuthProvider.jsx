import React, { useState } from "react";
import AuthContext from "./AuthContext";

const AuthProvider = ({ children }) => {

    const [loading,setLoading] = useState();
    const [user,setUser] = useState(null);


    const createUserwithEmailPass = ()=>{

    }






    const data = {
        name:"Rayhan",
        age:20
    }


  return <AuthContext value={data}>

  </AuthContext>;
};

export default AuthProvider;
