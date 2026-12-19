
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  X,
} from "lucide-react";

import API from "../services/api";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate();

  const fetchTransactions = async () => {
    try {
      const response = await API.get("/transactions");
      setTransactions(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load transactions. Please login again.");

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    fetchTransactions();
  }, []);

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = totalIncome - totalExpense;

  // Prepare data for expense category pie chart
  const categoryTotals = transactions
    .filter((item) => item.type === "expense")
    .reduce((result, item) => {
      result[item.category] =
        (result[item.category] || 0) + Number(item.amount);
      return result;
    }, {});

  const pieData = Object.entries(categoryTotals).map(
    ([name, value]) => ({ name, value })
  );

  const barData = [
    { name: "Income", amount: totalIncome },
    { name: "Expenses", amount: totalExpense },
  ];

  const chartColors = [
    "#6366f1",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#06b6d4",
    "#a855f7",
    "#ec4899",
    "#64748b",
  ];

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setDate(new Date().toISOString().split("T")[0]);
    setEditingId(null);
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await API.put(`/transactions/${editingId}`, {
          title,
          amount: Number(amount),
          type,
          category,
          date,
        });

        setSuccess("Transaction updated successfully!");
      } else {
        await API.post("/transactions", {
          title,
          amount: Number(amount),
          type,
          category,
          date,
        });

        setSuccess("Transaction added successfully!");
      }

      resetForm();
      await fetchTransactions();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save transaction."
      );
    }
  };

  const handleEditTransaction = (item) => {
    setEditingId(item._id);
    setTitle(item.title);
    setAmount(String(item.amount));
    setType(item.type);
    setCategory(item.category);
    setDate(new Date(item.date).toISOString().split("T")[0]);

    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteTransaction = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    setError("");
    setSuccess("");

    try {
      await API.delete(`/transactions/${id}`);
      setSuccess("Transaction deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchTransactions();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete transaction."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>SpendWise</h1>
          <p>Smart Expense Tracker</p>
        </div>

        <button onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </header>

      <main className="dashboard-content">
        <h2>Dashboard</h2>
        <p>Here's your financial overview.</p>

        {/* Financial Summary */}
        <div className="summary-grid">
          <div className="summary-card">
            <Wallet />
            <h3>Total Balance</h3>
            <h2>₹{balance.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <TrendingUp />
            <h3>Total Income</h3>
            <h2>₹{totalIncome.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <TrendingDown />
            <h3>Total Expenses</h3>
            <h2>₹{totalExpense.toFixed(2)}</h2>
          </div>
        </div>

        {/* Financial Charts */}
        <section className="transactions-section">
          <h2>Financial Analytics</h2>

          <div className="charts-grid">
            <div className="chart-card">
              <h3>Income vs Expenses</h3>

              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${value}`} />
                  <Legend />
                  <Bar
                    dataKey="amount"
                    name="Amount"
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h3>Expenses by Category</h3>

              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[index % chartColors.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip formatter={(value) => `₹${value}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p>No expense data available yet.</p>
              )}
            </div>
          </div>
        </section>

        {/* Add / Edit Transaction */}
        <section className="transactions-section">
          <h2>
            {editingId ? <Pencil size={20} /> : <Plus size={20} />}
            {editingId ? "Edit Transaction" : "Add Transaction"}
          </h2>

          {error && <p className="error-message">{error}</p>}
          {success && <p style={{ color: "green" }}>{success}</p>}

          <form onSubmit={handleAddTransaction}>
            <label>Transaction Title</label>
            <input
              type="text"
              placeholder="Example: Salary, Lunch, Shopping"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <label>Transaction Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Education">Education</option>
              <option value="Salary">Salary</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </select>

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <button type="submit">
              {editingId ? <Pencil size={18} /> : <Plus size={18} />}
              {editingId ? "Update Transaction" : "Add Transaction"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                <X size={18} /> Cancel Editing
              </button>
            )}
          </form>
        </section>

        {/* Recent Transactions */}
        <section className="transactions-section">
          <h2>Recent Transactions</h2>

          {loading && <p>Loading transactions...</p>}

          {!loading && transactions.length === 0 && (
            <p>No transactions yet.</p>
          )}

          {!loading &&
            transactions.map((item) => (
              <div className="transaction-item" key={item._id}>
                <div>
                  <h4>{item.title}</h4>
                  <p>
                    {item.category} ·{" "}
                    {new Date(item.date).toLocaleDateString()}
                  </p>
                </div>

                <div className="transaction-actions">
                  <strong className={item.type}>
                    {item.type === "income" ? "+" : "-"}₹
                    {Number(item.amount).toFixed(2)}
                  </strong>

                  <button
                    type="button"
                    onClick={() => handleEditTransaction(item)}
                  >
                    <Pencil size={16} /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteTransaction(item._id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
