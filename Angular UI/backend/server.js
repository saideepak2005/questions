const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/userdb')
  .then(() => console.log("MongoDB Connected"));

// Schema
const User = mongoose.model('User', {
  name: String,
  email: String,
  phone: String
});

// Create user (run once)
app.get('/create', async (req, res) => {
  const user = new User({
    name: "Sai",
    email: "sai@gmail.com",
    phone: "9999999999"
  });
  await user.save();
  res.send(user);
});

// Get user
app.get('/user', async (req, res) => {
  const user = await User.findOne();
  res.send(user);
});

// Update user
app.put('/user', async (req, res) => {
  const user = await User.findOneAndUpdate({}, req.body, { new: true });
  res.send(user);
});

app.listen(3000, () => console.log("Server running on 3000"));