const form = document.getElementById("student-form");
const studentList = document.getElementById("student-list");
const studentCount = document.getElementById("student-count");
const message = document.getElementById("message");
const emptyState = document.getElementById("empty-state");

async function loadStudents() {
  const response = await fetch("/api/students");
  const students = await response.json();

  studentCount.textContent = students.length;
  studentList.innerHTML = "";
  emptyState.hidden = students.length !== 0;

  students.forEach((student, index) => {
    const row = document.createElement("tr");
    [String(index + 1), student.name, student.email, student.course].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => deleteStudent(student.id));
    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);
    studentList.appendChild(row);
  });
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const student = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    course: form.course.value.trim()
  };

  const response = await fetch("/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  const result = await response.json();

  if (!response.ok) {
    message.textContent = result.message || "Could not add student.";
    return;
  }

  form.reset();
  message.textContent = "Student added successfully.";
  await loadStudents();
});

async function deleteStudent(id) {
  const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
  const result = await response.json();
  message.textContent = result.message;
  await loadStudents();
}

loadStudents().catch(() => {
  message.textContent = "Could not load students. Please refresh the page.";
});
