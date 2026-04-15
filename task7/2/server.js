const express = require('express');
const path = require('path');
const app = express();

// engine
app.set('view engine', 'ejs');

// 🔥 FORCE correct views folder
app.set('views', __dirname + '/views');

// DEBUG (must print correct path)
console.log("DIR:", __dirname);
console.log("VIEWS:", __dirname + '/views');

let userData = [
    { id: 1, name: "Sai", age: 20 },
    { id: 2, name: "Ram", age: 22 }
];

app.get('/', (req, res) => {
    console.log("ROUTE HIT");
    res.render('users', { myUsers: userData });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});