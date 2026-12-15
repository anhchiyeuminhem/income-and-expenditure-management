const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'transactions.json');

app.use(express.json());
app.use(express.static(__dirname));

function readData() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

app.get('/api/transactions', (req, res) => {
  res.json(readData());
});

app.post('/api/transactions', (req, res) => {
  const transactions = readData();
  const newItem = {
    id: Date.now(),
    title: req.body.title,
    amount: Number(req.body.amount),
    type: req.body.type,
    category: req.body.category,
    date: req.body.date
  };

  transactions.unshift(newItem);
  writeData(transactions);
  res.status(201).json(newItem);
});

app.delete('/api/transactions/:id', (req, res) => {
  const id = Number(req.params.id);
  const transactions = readData().filter(item => item.id !== id);
  writeData(transactions);
  res.json({ message: 'Deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
