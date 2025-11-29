import React, { useState } from 'react'

function ExpenseTracker() {
    const [expenses, setExpenses] = useState([])
    const [name, setName] = useState('')
    const [amount, setAmount] = useState('')

    const addExpense = () => {
        if (name && amount) {
            const newExpense = { id: Date.now(), name, amount: parseFloat(amount) }
            setExpenses([...expenses, newExpense])
            setName('')
            setAmount('')
        }
    }

    const deleteExpense = (id) => {
        setExpenses(expenses.filter(exp => exp.id !== id))
    }

    const totalExpense = expenses.reduce((total, exp) => total + exp.amount, 0)

    return (
        <div className='container mt-5 d-flex justify-content-center'>
            <div className="card shadow-lg p-4 rounded-4" style={{ maxWidth: "500px", width: "100%" }}>
                
                <h2 className="text-center fw-bold mb-4 text-dark">Expense Tracker</h2>

                <div className="mb-3">
                    <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder='Expense Name' className='form-control mb-3 p-3 rounded-3'/>
                    <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder='Amount' className='form-control mb-3 p-3 rounded-3'/>
                    <button onClick={addExpense} className='btn btn-primary w-100 p-2 rounded-3 fw-semibold'>+ Add Expense</button>
                </div>

                <h4 className='text-success text-center fw-bold mb-3'>Total: ₹{totalExpense}</h4>

                <ul className='list-group mt-3'>
                    {
                        expenses.map(exp => (
                            <li 
                                key={exp.id}
                                className='list-group-item d-flex justify-content-between align-items-center py-3 rounded-3 mb-2 shadow-sm'
                            >
                                <span className='fw-semibold'>{exp.name} — ₹{exp.amount}</span>
                                <button 
                                    onClick={() => deleteExpense(exp.id)} 
                                    className='btn btn-outline-danger btn-sm rounded-pill'>
                                    Delete
                                </button>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}

export default ExpenseTracker
