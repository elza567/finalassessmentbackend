const mongoose = require("mongoose");

// MongoDB connection
mongoose
  .connect("mongodb+srv://elsajohn1712_db_user:erQANtX99sDd3nnz@employeeapp.cqqza4d.mongodb.net/?appName=employeeapp")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
