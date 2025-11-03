import React, { useState } from 'react'

function ExpenseTracker() {
    const [expenses, setExpenses] = useState([])
    const [name, setName] = useState('')
    const [amount, setAmount] = useState('')

    const addExpense =()=>{
       if (name && amount){
        const newExpense = { id: Date.now(), name, amount: parseFloat(amount) }
        setExpenses([...expenses, newExpense])
        setName('')
        setAmount('')
       } 
    }
    
    const deleteExpense = (id)=>{
        setExpenses(expenses.filter(exp => exp.id !== id))
    }
    
    const totalExpense = expenses.reduce((total,exp)=>total+exp.amount,0)
  
  


  return (
    <div className='container mt-5'>
        <div className="card shadow p-4">
            <h2 className="text-center text-primary mb-4">Expense Tracker</h2>

            <div className="mb-3">
                <input onChange={(e) => setName(e.target.value)} type="text" placeholder='expense name' className='form-control mb-2 value={name}' />
                <input onChange={(e) => setAmount(e.target.value)} type="number" placeholder='Amount' className='form-control mb-2 value={amount}' />
                <button  onClick={addExpense} className='btn btn-primary w-100'>Add Expense</button>
            </div>
            <h4 className='text-success text-center'>Total: ₹{totalExpense}</h4>

            <ul className='list-group mt-3'>
                {
                    expenses.map(exp=>(
                        <li className='list-group-item d-flex justify-content-between align-items-center'>
                            <span>{exp.name} - ₹{exp.amount}</span>
                            <button onClick={() => deleteExpense(exp.id)} className='btn btn-danger btn-sm'>Delete</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    </div>
  )
}

export default ExpenseTracker