// Task 8: contactForm (Medium)
// Validate two fields, each with its own error.
//
// - Empty name: "Name is required" in #name-error.
// - Message shorter than 10 characters: "Message is too short" in #message-error.
// - Check both fields on every submit.
// - Both correct: show "Message sent" in #success and reset the form.
//
// Expected result:
// Submit empty: two errors.
// Correct data: no errors, "Message sent", empty fields.

// your code
const form = document.getElementById("form");
const name = document.getElementById("name");
const nameError = document.getElementById("name-error");
const textarea = document.getElementById("text");
const messageError = document.getElementById("message-error");
const success = document.getElementById("success");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameValue = name.value.trim();
  const messageValue = textarea.value.trim();

  nameError.textContent = "";
  messageError.textContent = "";
  success.textContent = "";

  if (!nameValue) {
    nameError.textContent = "Name is required";
  }
  if (messageValue.length < 10) {
    messageError.textContent = "Message is too short";
  }
  if (nameValue && messageValue.length >= 10) {
    success.textContent = "Message sent";
    form.reset();
  }
});
