const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

let expenses = [];

// Home route
app.get('/', (req, res) => {
    res.send("Welcome to SpendWise Expense Tracker");
});

// Add expense
app.post('/add-expense', (req, res) => {
    const { name, amount, category } = req.body;

    const expense = {
        id: expenses.length + 1,
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);
    res.json({ message: "Expense Added", expense });
});

// View all expenses
app.get('/expenses', (req, res) => {
    res.json(expenses);
});

// Delete expense
app.delete('/delete-expense/:id', (req, res) => {
    const id = parseInt(req.params.id);

    expenses = expenses.filter(exp => exp.id !== id);

    res.json({ message: "Expense Deleted" });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
