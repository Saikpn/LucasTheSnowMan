const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("phoneError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("successMessage").textContent = "";

  let valid = true;

  if (name === "") {
    document.getElementById("nameError").textContent =
      "Please enter your name.";
    valid = false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").textContent =
      "Please enter a valid email.";
    valid = false;
  }

  if (!/^[0-9+ ]{7,15}$/.test(phone)) {
    document.getElementById("phoneError").textContent =
      "Please enter a valid phone number.";
    valid = false;
  }
  if (message === "") {
    document.getElementById("messageError").textContent =
      "Please enter your message.";
    valid = false;
  }

  if (valid) {
    document.getElementById("successMessage").textContent =
      "Thanks " + name + "! Your form has been sent.";
    form.reset();
  }
});
