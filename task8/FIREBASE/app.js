// Node.js imports (NO URL ❌)
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, update, remove } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_REAL_API_KEY",
  authDomain: "studentmanagement-d73d0.firebaseapp.com",
  databaseURL: "https://studentmanagement-d73d0-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "studentmanagement-d73d0"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// CREATE
async function addStudent(id, name, age) {
    await set(ref(db, 'students/' + id), { name, age });
    console.log("Student added");
}

// READ
async function getStudents() {
    const snapshot = await get(ref(db, 'students'));
    console.log(snapshot.val());
}

// UPDATE
async function updateStudent(id) {
    await update(ref(db, 'students/' + id), { age: 25 });
    console.log("Updated");
}

// DELETE
async function deleteStudent(id) {
    await remove(ref(db, 'students/' + id));
    console.log("Deleted");
}

// RUN
(async () => {
    await addStudent(2, "Umesh", 22);
    await getStudents();
    await updateStudent(2);
    //await deleteStudent(2);
})();