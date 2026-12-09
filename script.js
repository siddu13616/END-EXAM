const buttons = document.querySelectorAll(".button-grid .btn");
const message = document.querySelector("#message");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    message.textContent = `${button.textContent} button clicked.`;
  });
});
