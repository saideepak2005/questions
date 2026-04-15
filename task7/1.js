const express = require('express');
const app = express();

app.use(express.json()); // to read JSON data

// Sample Data
let users = [
    { id: 1, name: "Sai", age: 20 },
    { id: 2, name: "Ram", age: 22 }
];


// 🔷 1. GET - Read all users
app.get('/users', (req, res) => {
    res.json(users);
});


// 🔷 2. GET - Read single user
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    res.json(user);
});


// 🔷 3. POST - Create new user
app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age
    };

    users.push(newUser);
    res.json(newUser);
});


// 🔷 4. PUT - Update user
app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (user) {
        user.name = req.body.name;
        user.age = req.body.age;
        res.json(user);
    } else {
        res.send("User not found");
    }
});


// 🔷 5. DELETE - Delete user
app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.send("User deleted");
});


// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});