// Task 9: ageRange (Medium)
// Only ages from 16 to 60 can join.
//
// - Empty: "Age is required".
// - Convert the value with Number().
// - Below 16 or above 60: "Age must be between 16 and 60".
// - Correct: show "Welcome" in #success.
//
// Expected result:
// 15: error. 16: "Welcome". 61: error.

// your code
const form = document.getElementById("form");
const age = document.getElementById("age");
const error = document.getElementById("error");
const success = document.getElementById("success");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const ageValue = Number(age.value);

  error.textContent = "";
  success.textContent = "";

  if (age.value === "") {
    error.textContent = "Age is required";
  } else if (ageValue < 16 || ageValue > 60) {
    error.textContent = "Age must be between 16 and 60";
  } else {
    success.textContent = "Welcome";
  }
});
