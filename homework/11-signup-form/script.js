// Task 11: signupForm (Medium)
// Validate a signup form with three fields.
//
// - Name: empty "Name is required", shorter than 2 "Name is too short".
// - Email: empty "Email is required", no "@" or "." "Enter a valid email".
// - Password: empty "Password is required", shorter than 8 "Use at least 8 characters".
// - Check all three fields on every submit. Write one check function per field.
// - All correct: show "Welcome, " and the name in #success, then reset the form.
//
// Expected result:
// Submit empty: three errors.
// Correct data: no errors, welcome message, empty fields.

// your code
const form = document.getElementById("form");
const name = document.getElementById("name");
const nameError = document.getElementById("name-error");
const email = document.getElementById("email");
const emailError = document.getElementById("email-error");
const password = document.getElementById("password");
const passwordError = document.getElementById("password-error");
const success = document.getElementById("success");

function checkName() {
  const nameValue = name.value.trim();

  if (!nameValue) {
    nameError.textContent = "Name is required";
    return false;
  } else if (nameValue.length < 2) {
    nameError.textContent = "Name is too short";
    return false;
  }
  return true;
}

function checkEmail() {
  const emailValue = email.value.trim();
  if (!emailValue) {
    emailError.textContent = "Email is required";
    return false;
  } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
    emailError.textContent = "Enter a valid email";
    return false;
  }
  return true;
}

function checkPassword() {
  const passwordValue = password.value;
  if (!passwordValue) {
    passwordError.textContent = "Password is required";
    return false;
  } else if (passwordValue.length < 8) {
    passwordError.textContent = "Use at least 8 characters";
    return false;
  }
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  success.textContent = "";

  const nameIsValid = checkName();
  const emailIsValid = checkEmail();
  const passwordIsValid = checkPassword();

  if (nameIsValid && emailIsValid && passwordIsValid) {
    success.textContent = "Welcome, " + name.value.trim();
    form.reset();
  }
});
