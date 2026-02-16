import api from "./api";
import { useState } from "react";

export default function Register() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const register=async()=>{
    await api.post("/register",null,{params:{email,password}});
    alert("Registered");
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={register}>Register</button>
    </div>
  );
}