import { useState } from 'react'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, text: 'Salary', amount: 50000 },
    { id: 2, text: 'Rent', amount: -10000 },
    { id: 3, text: 'Food', amount: -2000 },
  ])

  const [text, setText] = useState('')
  const [amount, setAmount] = useState('')

  const total = transactions.reduce((acc, t) => acc + t.amount, 0)
  const income = transactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0)
  const expense = transactions.filter(t => t.amount < 0).reduce((acc, t) => acc + t.amount, 0)

  const addTransaction = () => {
    if (!text || !amount) return
    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
    }
    setTransactions([...transactions, newTransaction])
    setText('')
    setAmount('')
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', fontFamily: 'Arial' }}>
      <h2 style={{ textAlign: 'center' }}>Expense Tracker</h2>

      {/* Balance */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <p style={{ margin: 0, color: '#888' }}>YOUR BALANCE</p>
        <h1 style={{ margin: '5px 0' }}>₹{total.toLocaleString()}</h1>
      </div>

      {/* Income & Expense */}
      <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f4f4f4', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, color: '#888' }}>INCOME</p>
          <h3 style={{ margin: '5px 0', color: '#2ecc71' }}>₹{income.toLocaleString()}</h3>
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, color: '#888' }}>EXPENSE</p>
          <h3 style={{ margin: '5px 0', color: '#e74c3c' }}>₹{Math.abs(expense).toLocaleString()}</h3>
        </div>
      </div>

      {/* Transaction List */}
      <h3>History</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {transactions.map(t => (
          <li key={t.id} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '10px 16px', marginBottom: '8px', borderRadius: '6px',
            borderRight: `5px solid ${t.amount > 0 ? '#2ecc71' : '#e74c3c'}`,
            background: '#f9f9f9'
          }}>
            <span>{t.text}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: t.amount > 0 ? '#2ecc71' : '#e74c3c' }}>
                {t.amount > 0 ? '+' : ''}₹{t.amount.toLocaleString()}
              </span>
              <button onClick={() => deleteTransaction(t.id)} style={{
                background: '#e74c3c', color: 'white', border: 'none',
                borderRadius: '4px', cursor: 'pointer', padding: '2px 8px'
              }}>x</button>
            </div>
          </li>
        ))}
      </ul>

      {/* Add Transaction */}
      <h3>Add New Transaction</h3>
      <input
        placeholder="Description (e.g. Salary)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
      />
      <input
        placeholder="Amount (use - for expense e.g. -500)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        type="number"
        style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
      />
      <button onClick={addTransaction} style={{
        width: '100%', padding: '10px', background: '#4f46e5',
        color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px', fontSize: '16px'
      }}>
        Add Transaction
      </button>
    </div>
  )
}

export default App