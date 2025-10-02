import { useState } from "react";
import axios from "axios";
function Expenses() {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expense, setExpense] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const expenses = { description, amount, category, date };
      const res = await axios.post("http://localhost:5000/expenses/add", {
        expenses,
      });
      setExpense([...expense, res.data]);
    } catch (err) {
      err;
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>Expenses-Tracker</h1>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Coffee,Lunch,Gas.."
          required
        />
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="$-"
          required
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Bills & Utilities">Bills & Utilities</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">Add Expenses</button>
      </form>
    </div>
  );
}
export default Expenses;
