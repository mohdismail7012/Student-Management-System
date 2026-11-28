
const API_URL = "http://localhost:8080/api/students";

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const message = document.getElementById("message");

const studentId = document.getElementById("studentId");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const age = document.getElementById("age");
const course = document.getElementById("course");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

// GET - Fetch all students
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        const students = await response.json();

        table.innerHTML = "";

        students.forEach(student => {
            const row = document.createElement("tr");

            const values = [
                student.id,
                student.firstName + " " + student.lastName,
                student.email,
                student.age,
                student.course
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit";
            editBtn.addEventListener("click", () => editStudent(student));

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete";
            deleteBtn.addEventListener("click", () => deleteStudent(student.id));

            actions.append(editBtn, deleteBtn);
            row.appendChild(actions);

            table.appendChild(row);
        });

        if (students.length === 0) {
            table.innerHTML =
                '<tr><td colspan="6">No students found</td></tr>';
        }

    } catch (error) {
        message.textContent = error.message;
    }
}

// POST and PUT - Save student
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        age: Number(age.value),
        course: course.value.trim()
    };

    const id = studentId.value;

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            const errorData = await response.json();

            const errorMessage =
                errorData.message ||
                Object.values(errorData).join(", ") ||
                "Operation failed";

            throw new Error(errorMessage);
        }

        message.textContent = id
            ? "Student updated successfully!"
            : "Student added successfully!";

        resetForm();
        await loadStudents();

    } catch (error) {
        message.textContent = error.message;
    }
});

// Edit student
function editStudent(student) {
    studentId.value = student.id;
    firstName.value = student.firstName;
    lastName.value = student.lastName;
    email.value = student.email;
    age.value = student.age;
    course.value = student.course;

    document.getElementById("formTitle").textContent = "Update Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// DELETE - Remove student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        message.textContent = "Student deleted successfully!";
        await loadStudents();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Reset form
function resetForm() {
    form.reset();
    studentId.value = "";

    document.getElementById("formTitle").textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

// Load students when page opens
loadStudents();
