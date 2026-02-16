import { useState, useEffect, useCallback } from "react";
import api from "./api";
import Register from "./Register";
import Login from "./Login";
import AddExpense from "./AddExpense";
import ExpenseList from "./ExpenseList";

function App() {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);

  // useCallback ensures load doesn't change on every render
  const load = useCallback(async () => {
    if (user) {
      try {
        const res = await api.get(`/expenses/${user}`);
        setExpenses(res.data);
      } catch (error) {
        console.error("Failed to load expenses:", error);
      }
    }
  }, [user]);

  // Run load whenever user changes
  useEffect(() => {
    load();
  }, [load]);

  // If no user, show Register and Login components
  if (!user) return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Welcome to Expense Tracker</h2>
      <Register />
      <Login setUser={setUser} />
    </div>
  );

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Expense Tracker</h1>
      <AddExpense user={user} refresh={load} />
      <ExpenseList expenses={expenses} refresh={load} />
    </div>
  );
}

export default App;