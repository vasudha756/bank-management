const express = require("express");
const cors = require("cors");
const db = require("./db");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/* ================= CUSTOMER ================= */
app.post("/customers", (req, res) => {
  const { name, email, phone, address, dob } = req.body;
  const sql = "INSERT INTO customers (name,email,phone,address,dob) VALUES (?,?,?,?,?)";
  db.query(sql, [name, email, phone, address, dob], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Customer added" });
  });
});

/* ================= ACCOUNT ================= */
app.post("/accounts", (req, res) => {
  const { customer_id, account_type, balance, opened_date } = req.body;
  const sql = "INSERT INTO accounts (customer_id,account_type,balance,opened_date) VALUES (?,?,?,?)";
  db.query(sql, [customer_id, account_type, balance, opened_date], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Accounts added" });
  });
});

/* ================= EMPLOYEE ================= */
app.post("/employees", (req, res) => {
  const { name, email, role, salary, hire_date } = req.body;
  const sql = "INSERT INTO employees (name,email,role,salary,hire_date) VALUES (?,?,?,?,?)";
  db.query(sql, [name, email, role, salary, hire_date], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Employee added" });
  });
});

/* ================= LOAN ================= */
app.post("/loans", (req, res) => {
  const { customer_id, loan_type, amount, interest_rate, start_date, end_date, status } = req.body;
  const sql = "INSERT INTO loans (customer_id,loan_type,amount,interest_rate,start_date,end_date,status) VALUES (?,?,?,?,?,?,?)";
  db.query(sql, [customer_id, loan_type, amount, interest_rate, start_date, end_date, status], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Loan added" });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});