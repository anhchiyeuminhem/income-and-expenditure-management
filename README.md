# Income and Expenditure Management System

Final individual project for the **Web Design and Development** course — a personal income and expenditure management web application built with a **Client–Server (CSR + RESTful API)** architecture.

## Key Features
- **Cash Flow Overview:** Automatically calculates **Current Balance**, **Total Income**, and **Total Expenses** in `VND`.
- **Transaction Management:** Add new income/expense entries, delete transactions by ID, and persist data reliably in `transactions.json`.
- **Instant Search & Filter:** Search by description/category and filter by transaction type (`Income` / `Expense`).
- **Responsive UI:** Adapts seamlessly across desktop and mobile screens.

## Project Structure
```text
├── index.html                        # Main user interface (HTML5)
├── stylesheet.css                    # Styling & responsive layout (CSS3)
├── app.js                            # DOM manipulation, events & Fetch API (JavaScript ES6)
├── server.js                         # Node.js + Express RESTful API server
├── transactions.json                 # Local JSON data storage
├── package.json                      # Project metadata & Express dependency
└── Do_An_Web1_Quan_Ly_Thu_Chi.pptx   # Project presentation slides
```

## Installation & Usage
```bash
npm install
npm start
```
Open your browser at: **http://localhost:3000**

## RESTful API Endpoints
- `GET /api/transactions` — Retrieve all transactions
- `POST /api/transactions` — Create a new transaction
- `DELETE /api/transactions/:id` — Delete a transaction by ID

---

University of Information Technology – VNU-HCM |
Student Name: Le Hoang Nguyen |
Student ID: 26560041

Instructor: Dr. Nguyen Thanh Binh
