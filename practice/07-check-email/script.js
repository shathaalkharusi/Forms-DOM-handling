// Task 7: checkEmail (Medium)
// Validate an email address.
//
// - Empty: "Email is required".
// - No "@" or no ".": "Enter a valid email".
// - Correct: show "Subscribed" in #success and empty the form with reset().
//
// Expected result:
// "sara": "Enter a valid email".
// "sara@mail.com": "Subscribed" and an empty input.

// your code
const form = document.getElementById("form");
const email = document.getElementById("email");
const error = document.getElementById("error");
const success = document.getElementById("success");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailValue = email.value.trim();

  success.textContent = "";
  error.textContent = "";

  if (emailValue === "") {
    error.textContent = "Email is required";
  } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
    error.textContent = "Enter a valid email";
  } else {
    success.textContent = "Subscribed";
    form.reset();
  }
});
