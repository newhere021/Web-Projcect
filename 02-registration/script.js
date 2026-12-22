const form = document.querySelector("#registration");
const students = document.querySelector("#students");
const message = document.querySelector("#message");

// Limit the date picker to today in the user's local time zone.
const today = new Date();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
form.elements.birthDate.max = `${today.getFullYear()}-${month}-${day}`;

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = form.elements.fullName.value.trim();
  const course = form.elements.course.value;
  const roll = "WB" + String(students.rows.length + 1).padStart(3, "0");

  // Keep private details out of the displayed table.
  const row = students.insertRow();
  row.insertCell().textContent = roll;
  row.insertCell().textContent = name;
  row.insertCell().textContent = course;
  document.querySelector("#count").textContent = students.rows.length;
  message.textContent = `${name} registered with roll number ${roll}.`;
  form.reset();
  row.scrollIntoView({ block: "nearest" });
});
