const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json([
    { id: 1, employeeName: "Shubham", employeeSalary: 100000 },
    { id: 2, employeeName: "Shivam", employeeSalary: 70000 },
  ]);
});

app.listen(4000, () => {
  console.log("App is running on prot no 👍: 4000");
});
