document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const status = document.getElementById("form-status");
    status.textContent = "Thank you. This is a demonstration form and no message was sent or stored.";
    status.classList.add("status");
    form.reset();
  });
});
