// app.js
const express = require('express');
const app = express();

// middleware to read JSON data
app.use(express.json());

app.get("/", (req, res) => {
    res.send("<h1>Home Page</h1>");
});

app.get("/json", (req, res) => {
    res.json({ message: "Hello JSON" });
});

app.get("/text", (req, res) => {
    res.send("Plain Text Response");
});

// NEW GET endpoint
app.get("/about", (req, res) => {
    res.send("About Page");
});

// NEW GET endpoint with param
app.get("/user/:name", (req, res) => {
    res.send("User: " + req.params.name);
});

// ✅ POST endpoint
app.post("/data", (req, res) => {
    const data = req.body;
    res.json({
        message: "Data received successfully",
        receivedData: data
    });
});

app.listen(3000, () => console.log("Express server running"));