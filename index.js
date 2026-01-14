require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Employee = require("./model");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());
require("./connection");

/* ADD EMPLOYEE */
app.post("/add", async (req, res) => {
  try {
    await Employee(req.body).save();
    res.status(200).json({ message: "Employee added" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* VIEW EMPLOYEES (THIS FEEDS THE CARD VIEW) */
app.get("/view", async (req, res) => {
  try {
    const data = await Employee.find();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* UPDATE EMPLOYEE */
app.put("/update/:id", async (req, res) => {
  try {
    await Employee.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json({ message: "Employee updated" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* DELETE EMPLOYEE */
app.delete("/delete/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
