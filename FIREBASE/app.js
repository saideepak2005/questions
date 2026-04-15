const firebaseConfig = {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
databaseURL: "https://studentmanagement-d73d0-default-rtdb.asia-southeast1.firebasedatabase.app",
projectId: "YOUR_PROJECT_ID"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();

// CREATE
function addStudent() {
let id = document.getElementById("id").value;
let name = document.getElementById("name").value;
let branch = document.getElementById("branch").value;
let marks = document.getElementById("marks").value;

db.ref("students/" + id).set({
name: name,
branch: branch,
marks: marks
});

alert("Student Added");
}

// READ
function getStudent() {
let id = document.getElementById("id").value;

db.ref("students/" + id).on("value", function(snapshot) {
alert(JSON.stringify(snapshot.val()));
});
}

// UPDATE
function updateStudent() {
let id = document.getElementById("id").value;

db.ref("students/" + id).update({
marks: 95
});

alert("Updated");
}

// DELETE
function deleteStudent() {
let id = document.getElementById("id").value;

db.ref("students/" + id).remove();

alert("Deleted");
}

