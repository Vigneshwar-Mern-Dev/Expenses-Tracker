import { useState, useEffect, useMemo, useRef } from "react";
import axios from "axios";

function Expenses() {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortType, setSortType] = useState("latest");
  const [darkMode, setDarkMode] = useState(false);
  const [editId, setEditId] = useState(null);

  const hasFetched = useRef(false);

  useEffect(() => {
    // Prevent duplicate fetches in React StrictMode during development
    if (hasFetched.current) return;
    hasFetched.current = true;
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        description: description.trim(),
        amount: Number(amount),
        category,
        date, // yyyy-mm-dd works for backend Date casting
      };

      if (editId) {
        const res = await axios.put(
          `http://localhost:5000/expenses/${editId}`,
          payload
        );
        setExpenses((prev) =>
          prev.map((exp) => (exp._id === editId ? res.data : exp))
        );
      } else {
        const res = await axios.post(
          "http://localhost:5000/expenses/add",
          payload
        );
        setExpenses((prev) => [res.data, ...prev]);
      }
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        await axios.delete(`http://localhost:5000/expenses/${id}`);
        setExpenses(expenses.filter((exp) => exp._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const toInputDate = (value) => {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "";
    // Convert to local date string yyyy-mm-dd for <input type="date">
    const tzOffsetMs = d.getTimezoneOffset() * 60 * 1000;
    const local = new Date(d.getTime() - tzOffsetMs);
    return local.toISOString().slice(0, 10);
  };

  const toDisplayDate = (value) => {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleEdit = (exp) => {
    setEditId(exp._id);
    setDescription(exp.description);
    setAmount(String(exp.amount));
    setCategory(exp.category);
    setDate(toInputDate(exp.date));
  };

  const resetForm = () => {
    setDescription("");
    setAmount("");
    setCategory("Food");
    setDate("");
    setEditId(null);
  };

  const filteredExpenses = useMemo(() => {
    const bySearch = expenses.filter((exp) =>
      exp.description.toLowerCase().includes(search.toLowerCase())
    );
    const byCategory = bySearch.filter((exp) =>
      filterCategory === "All" ? true : exp.category === filterCategory
    );
    const sorted = [...byCategory].sort((a, b) => {
      if (sortType === "amount-high") return b.amount - a.amount;
      if (sortType === "amount-low") return a.amount - b.amount;
      if (sortType === "latest")
        return new Date(b.date) - new Date(a.date);
      if (sortType === "oldest")
        return new Date(a.date) - new Date(b.date);
      return 0;
    });
    return sorted;
  }, [expenses, search, filterCategory, sortType]);

  return (
    <div
      className={
        darkMode
          ? "bg-dark text-light min-vh-100"
          : "bg-light text-dark min-vh-100"
      }
    >
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">
            <i className="bi bi-cash-coin text-success"></i> Expense Tracker
          </h1>
          <button
            className="btn btn-outline-secondary"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <i className="bi bi-sun-fill text-warning"></i>
            ) : (
              <i className="bi bi-moon-stars-fill"></i>
            )}
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 rounded shadow-sm bg-body-secondary mb-4"
        >
          <div className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
                className="form-control"
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount"
                className="form-control"
                required
              />
            </div>
            <div className="col-md-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
              >
                <option>Food</option>
                <option>Transport</option>
                <option>Shopping</option>
                <option>Entertainment</option>
                <option>Bills & Utilities</option>
                <option>Other</option>
              </select>
            </div>
            <div className="col-md-2">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-2 d-flex gap-2">
              <button className="btn btn-success w-100" type="submit">
                <i
                  className={
                    editId ? "bi bi-pencil-square" : "bi bi-plus-circle"
                  }
                ></i>{" "}
                {editId ? "Update" : "Add"}
              </button>
              {editId && (
                <button
                  className="btn btn-secondary"
                  onClick={resetForm}
                  type="button"
                >
                  <i className="bi bi-x-circle"></i>
                </button>
              )}
            </div>
          </div>
        </form>

        <div className="d-flex flex-wrap gap-3 align-items-center mb-4">
          <div className="input-group" style={{ maxWidth: "300px" }}>
            <span className="input-group-text">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-control"
            />
          </div>

          <select
            className="form-select"
            style={{ maxWidth: "200px" }}
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Bills & Utilities">Bills & Utilities</option>
            <option value="Other">Other</option>
          </select>

          <select
            className="form-select"
            style={{ maxWidth: "200px" }}
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="latest">Sort by Latest</option>
            <option value="oldest">Sort by Oldest</option>
            <option value="amount-high">Amount: High → Low</option>
            <option value="amount-low">Amount: Low → High</option>
          </select>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className={darkMode ? "table-dark" : "table-light"}>
              <tr>
                <th>Description</th>
                <th>Amount ($)</th>
                <th>Category</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.length > 0 ? (
                filteredExpenses.map((exp) => (
                  <tr key={exp._id}>
                    <td>{exp.description}</td>
                    <td>${exp.amount}</td>
                    <td>{exp.category}</td>
                  <td>{toDisplayDate(exp.date)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => handleEdit(exp)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(exp._id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    <i className="bi bi-emoji-frown"></i> No expenses found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Expenses;
