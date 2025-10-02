const express = require("express");
const router = express.Router();
const Expense = require("../models/tracker");
router.post("/add", async (req, res) => {});
const { expenses } = req.body;
try {
  const newExpenses = await Expense.create();
  res.send(newExpenses);
} catch (error) {
  error;
}
module.exports = router;
