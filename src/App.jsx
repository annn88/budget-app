import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();

    if (title === "" || amount === "") {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
    };

    setTransactions([...transactions, newTransaction]);
    setTitle("");
    setAmount("");
    setType("Income");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  const income = transactions
    .filter((item) => item.type === "Income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "Expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income - expense;

  return (
    <div className="container">
      <h1>💰 Budget Tracker</h1>

      <div className="balance-card">
        <h2>Balance</h2>
        <h1>₹{balance}</h1>
      </div>

      <div className="summary">
        <div className="income">
          <h3>Income</h3>
          <p>₹{income}</p>
        </div>

        <div className="expense">
          <h3>Expense</h3>
          <p>₹{expense}</p>
        </div>
      </div>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Transaction Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option>Income</option>
          <option>Expense</option>
        </select>

        <button>Add Transaction</button>
      </form>

      <h2>Transactions</h2>

      {transactions.length === 0 ? (
        <p>No Transactions Yet</p>
      ) : (
        transactions.map((item) => (
          <div className="transaction" key={item.id}>
            <div>
              <h4>{item.title}</h4>
              <p>
                {item.type} - ₹{item.amount}
              </p>
            </div>

            <button
              className="delete"
              onClick={() => deleteTransaction(item.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;