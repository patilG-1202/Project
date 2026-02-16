import api from "./api";

export default function ExpenseList({expenses,refresh}) {

  const del=async(id)=>{
    await api.delete(`/delete-expense/${id}`);
    refresh();
  };

  return (
    <ul>
      {expenses.map(e=>(
        <li key={e.id}>
          {e.title} ₹{e.amount} ({e.category})
          <button onClick={()=>del(e.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}