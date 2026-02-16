import api from "./api";
import { useState } from "react";

export default function AddExpense({user,refresh}) {
  const [title,setTitle]=useState("");
  const [amount,setAmount]=useState("");
  const [category,setCategory]=useState("");

  const add=async()=>{
    await api.post("/add-expense",null,{params:{title,amount,category,user_id:user}});
    refresh();
  };

  return (
    <div>
      <input placeholder="Title" onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Amount" onChange={e=>setAmount(e.target.value)} />
      <input placeholder="Category" onChange={e=>setCategory(e.target.value)} />
      <button onClick={add}>Add</button>
    </div>
  );
}