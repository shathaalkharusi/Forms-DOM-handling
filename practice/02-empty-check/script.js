// Task 2: emptyCheck (Easy)
// Greet the user, or ask for the name when the input is empty.
//
// - Use trim() on the value.
// - Empty value: "Please type your name".
// - Otherwise: "Hello, " and the name.
//
// Expected result:
// Only spaces and click: "Please type your name".
// "  Omar  " and click: "Hello, Omar".

// your code
const input = document.querySelector("#name");
const message = document.querySelector("#message");
const button = document.querySelector("#greet");
button.addEventListener("click", () => {
  const name = input.value.trim();

  if (!name) {
    message.textContent = "Please type your name";
    message.classList.add("error");
    message.classList.remove("success");
  } else {
    message.textContent = "Hello, " + name;
    message.classList.add("success");
    message.classList.remove("error");
  }
});
