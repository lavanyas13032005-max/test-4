const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const formError = document.getElementById("form-error");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validate() {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  let valid = true;

  if (!email) {
    setFieldError(emailInput, emailError, "Email is required.");
    valid = false;
  } else if (!EMAIL_PATTERN.test(email)) {
    setFieldError(emailInput, emailError, "Enter a valid email address.");
    valid = false;
  } else {
    setFieldError(emailInput, emailError, "");
  }

  if (!password) {
    setFieldError(passwordInput, passwordError, "Password is required.");
    valid = false;
  } else {
    setFieldError(passwordInput, passwordError, "");
  }

  return valid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.textContent = "";

  if (!validate()) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // Authentication backend is not part of this page yet.
  formError.textContent = "Sign-in is not connected to a server yet.";
});

emailInput.addEventListener("input", () => {
  if (emailError.textContent) validate();
});

passwordInput.addEventListener("input", () => {
  if (passwordError.textContent) validate();
});
