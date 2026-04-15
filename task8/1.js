
// =====================
// DATABASE
// =====================
use saidb;

// =====================
// CREATE (INSERT)
// =====================

// Insert One
db.users.insertOne({
    name: "Sai",
    age: 21,
    email: "sai@gmail.com"
});

// Insert Many
db.users.insertMany([
    { name: "Saketh", age: 22, email: "saketh@gmail.com" },
    { name: "Ravi", age: 23, email: "ravi@gmail.com" }
]);

// =====================
// READ (FIND)
// =====================

// Get All
db.users.find();

// Pretty Format
db.users.find().pretty();

// Find with Condition
db.users.find({ age: 22 });

// Find Specific Fields
db.users.find({}, { name: 1, age: 1, _id: 0 });

// Find One
db.users.findOne({ name: "Sai" });

// =====================
// UPDATE
// =====================

// Update One
db.users.updateOne(
    { name: "Sai" },
    { $set: { age: 25 } }
);

// Update Many
db.users.updateMany(
    {},
    { $set: { status: "active" } }
);

// Increment Value
db.users.updateOne(
    { name: "Sai" },
    { $inc: { age: 1 } }
);

// Rename Field
db.users.updateMany(
    {},
    { $rename: { name: "username" } }
);

// =====================
// DELETE
// =====================

// Delete One
db.users.deleteOne({ name: "Sai" });

// Delete Many
db.users.deleteMany({ age: { $gt: 22 } });

// Delete All
db.users.deleteMany({});

// =====================
// EXTRA COMMANDS
// =====================

// Count Documents
db.users.countDocuments();

// Sort (Ascending / Descending)
db.users.find().sort({ age: 1 });
db.users.find().sort({ age: -1 });

// Limit Results
db.users.find().limit(2);

// Skip Records
db.users.find().skip(1);

// Check Collections
show collections;

// Drop Collection
db.users.drop();

// Drop Database
db.dropDatabase();
