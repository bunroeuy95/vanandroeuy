// Simple JavaScript for the DYNA-STORE page

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".link-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.add("clicked");

      setTimeout(() => {
        button.classList.remove("clicked");
      }, 180);
    });
  });
});
