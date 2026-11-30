// Task 5: requiredField (Easy)
// Show an error or a success message.
//
// - Empty name: show "Name is required" in #error.
// - Filled name: show "Saved" in #success.
// - Only one of the two messages has text at a time.
//
// Expected result:
// Submit empty: red "Name is required".
// Type a name and submit: green "Saved", no error.

// your code
const form = document.getElementById("form");
const input = document.getElementById("name");
const error = document.getElementById("error");
const success = document.getElementById("success");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  error.textContent = "";
  success.textContent = "";

  if (input.value.trim() === "") {
    error.textContent = "Name is required";
  } else {
    success.textContent = "Saved";
  }
});
