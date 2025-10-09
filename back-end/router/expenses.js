const express = require("express");
const router = express.Router();
const Expense = require("../models/tracker");

router.post("/add", async (req, res) => {
  try {
    const { description, amount, category, date } = req.body;
    const expense = await Expense.create({
      description,
      amount,
      category,
      date,
    });
    res.json(expense);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error creating expense", error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.json(expenses);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching expenses", error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating expense", error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error deleting expense", error: err.message });
  }
});

module.exports = router;
