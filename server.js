const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "calculator_db"
});

db.connect(err => {
    if (err) {
        console.log("Database connection failed");
        return;
    }

    console.log("Connected to MySQL");
});

app.post("/calculate", (req, res) => {

    let { number1, number2, operation } = req.body;

    number1 = Number(number1);
    number2 = Number(number2);

    let result;

    switch (operation) {
        case "+":
            result = number1 + number2;
            break;

        case "-":
            result = number1 - number2;
            break;

        case "*":
            result = number1 * number2;
            break;

        case "/":
            if (number2 === 0) {
                return res.status(400).json({
                    error: "Cannot divide by zero"
                });
            }
            result = number1 / number2;
            break;

        default:
            return res.status(400).json({
                error: "Invalid operation"
            });
    }

    const sql = `
        INSERT INTO calculations(number1, number2, operation, result)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [number1, number2, operation, result],
        err => {

            if (err) {
                return res.status(500).json({
                    error: "Database error"
                });
            }

            res.json({
                result: result
            });
        }
    );
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});