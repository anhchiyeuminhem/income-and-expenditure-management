const form = document.getElementById('transaction-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');

const totalBalanceEl = document.getElementById('total-balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');

const transactionListEl = document.getElementById('transaction-list');
const emptyMsgEl = document.getElementById('empty-msg');
const searchInput = document.getElementById('search-input');
const filterTypeInput = document.getElementById('filter-type');

let transactions = [];

dateInput.valueAsDate = new Date();

function formatVND(number) {
  return Number(number).toLocaleString('en-US') + ' VND';
}

async function loadTransactions() {
  const res = await fetch('/api/transactions');
  transactions = await res.json();
  renderUI();
}

function renderUI() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(item => {
    if (item.type === 'income') totalIncome += item.amount;
    else totalExpense += item.amount;
  });

  totalBalanceEl.textContent = formatVND(totalIncome - totalExpense);
  totalIncomeEl.textContent = '+' + formatVND(totalIncome);
  totalExpenseEl.textContent = '-' + formatVND(totalExpense);

  const keyword = searchInput.value.toLowerCase().trim();
  const filterType = filterTypeInput.value;

  const filtered = transactions.filter(item => {
    const matchKeyword =
      item.title.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword);
    const matchType = filterType === 'all' || item.type === filterType;
    return matchKeyword && matchType;
  });

  transactionListEl.innerHTML = '';

  if (filtered.length === 0) {
    emptyMsgEl.style.display = 'block';
    return;
  }
  emptyMsgEl.style.display = 'none';

  filtered.forEach(item => {
    const sign = item.type === 'income' ? '+' : '-';
    const li = document.createElement('li');
    li.className = `transaction-item ${item.type}`;
    li.innerHTML = `
      <div class="item-info">
        <strong>${item.title.replace(/</g, '&lt;')}</strong>
        <small>${item.category} &bull; ${item.date}</small>
      </div>
      <div class="item-actions">
        <span class="amount ${item.type}">${sign}${formatVND(item.amount)}</span>
        <button class="btn-delete" onclick="deleteTransaction(${item.id})">Delete</button>
      </div>
    `;
    transactionListEl.appendChild(li);
  });
}

form.addEventListener('submit', async function (event) {
  event.preventDefault();

  const newTransaction = {
    title: titleInput.value.trim(),
    amount: Number(amountInput.value),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value
  };

  await fetch('/api/transactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newTransaction)
  });

  form.reset();
  dateInput.valueAsDate = new Date();
  loadTransactions();
});

async function deleteTransaction(id) {
  await fetch('/api/transactions/' + id, { method: 'DELETE' });
  loadTransactions();
}

searchInput.addEventListener('input', renderUI);
filterTypeInput.addEventListener('change', renderUI);

loadTransactions();
