const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json([
    { id: 1, employeeName: "Shubham", employeeSalary: 500000 },
    { id: 2, employeeName: "Shivam", employeeSalary: 70000 },
    { id: 3, employeeName: "King Virat Kohli", employeeSalary: 80000 },
    { id: 4, employeeName: "Rahul", employeeSalary: 10000 },
  ]);
});

app.listen(4000, () => {
  console.log("App is running on prot no 👍: 4000");
});



// C:/Users/HP/Desktop/Node App
// C:\Users\HP\Desktop\Node App>docker run --name my-container -p 4000:4000 --rm -v "C:/Users/HP/Desktop/Node App:/app" my-node-app 