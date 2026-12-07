const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json([
    { id: 1, employeeName: "Shubham", employeeSalary: 100000 },
    { id: 2, employeeName: "Shivam", employeeSalary: 70000 },
    { id: 3, employeeName: "Virat", employeeSalary: 80000 },
    { id: 4, employeeName: "Rahul", employeeSalary: 10000 },
  ]);
});

app.listen(4000, () => {
  console.log("App is running on prot no 👍: 4000");
});
