// Task 10: selectCheckbox (Medium)
// Validate a select and a checkbox.
//
// - No city chosen: "Choose a city" in #city-error.
// - Box not ticked: "Accept the terms" in #terms-error.
// - Both correct: show "Registered in " and the city value in #success.
//
// Expected result:
// Submit untouched: two errors.
// Choose Sohar, tick the box: "Registered in Sohar".

// your code

const form = document.getElementById("form");
const select = document.getElementById("city");
const selectError = document.getElementById("city-error");
const checkbox = document.getElementById("terms");
const checkboxError = document.getElementById("terms-error");
const success = document.getElementById("success");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  selectError.textContent = "";
  checkboxError.textContent = "";
  success.textContent = "";

  if (select.value === "") {
    selectError.textContent = "Choose a city";
  }
  if (!checkbox.checked) {
    checkboxError.textContent = "Accept the terms";
  }
  if (select.value !== "" && checkbox.checked) {
    success.textContent = `Registered in ${select.value}`;
  }
});
