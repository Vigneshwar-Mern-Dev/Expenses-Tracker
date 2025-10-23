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
    // Whitelist allowed fields to prevent unintended updates
    const allowedFields = ["description", "amount", "category", "date"];
    const update = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        update[field] = req.body[field];
      }
    }

    const updated = await Expense.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
      context: "query",
    });

    if (!updated) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(updated);
  } catch (err) {
    if (err && err.name === "CastError") {
      return res
        .status(400)
        .json({ message: "Invalid expense id", error: err.message });
    }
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
