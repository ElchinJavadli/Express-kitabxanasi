const express = require("express");
const fs = require("fs");
const app = express();
const usersData = fs.readFileSync("users.json", "utf-8");
const allUsers = JSON.parse(usersData);
app.get("/users", (req, res) => {
    res.json(allUsers);
});

app.listen(3000, () => {
    console.log("Server isleyir: http://localhost:3000/users");
});