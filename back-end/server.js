const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const expensesRoute = require("./router/expenses");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/expenses", expensesRoute);

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/Expense_Tracker");
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    process.exit(1);
  }
};

const startServer = async () => {
  await connectDB();
  const PORT = 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer();
