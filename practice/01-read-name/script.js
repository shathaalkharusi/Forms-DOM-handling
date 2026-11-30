// Task 1: readName (Easy)
// Greet the user with the name from the input.
//
// - Read the value inside the click listener.
// - The message is "Hello, " and the name.
//
// Expected result:
// Type "Aisha" and click: "Hello, Aisha".

// your code
const input = document.querySelector("#name");
const message = document.querySelector("#message");
const button = document.querySelector("#greet");

button.addEventListener("click", (e) => {
  message.style.color = "green";
  message.style.fontSize = "24px";

  button.textContent = "Say hello again";
  message.textContent = `Hello, ${input.value}`;
});
