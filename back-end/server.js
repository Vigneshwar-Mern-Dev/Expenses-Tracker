const express = require("express");
const cors = require("cors");
const app = express();
const expensesRouter = require("./router/expenses");

app.use(express.json());
app.use(cors());

app.use("/expense", expensesRouter);

app.listen(5000, () => {
  console.log("connected server");
});
