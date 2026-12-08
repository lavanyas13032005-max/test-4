const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const togglePasswordBtn = document.getElementById("toggle-password");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    setFieldError(emailInput, emailError, "Email is required.");
    return false;
  }
  if (!EMAIL_REGEX.test(value)) {
    setFieldError(emailInput, emailError, "Enter a valid email address.");
    return false;
  }
  setFieldError(emailInput, emailError, "");
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (!value) {
    setFieldError(passwordInput, passwordError, "Password is required.");
    return false;
  }
  if (value.length < 6) {
    setFieldError(
      passwordInput,
      passwordError,
      "Password must be at least 6 characters."
    );
    return false;
  }
  setFieldError(passwordInput, passwordError, "");
  return true;
}

togglePasswordBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePasswordBtn.textContent = isHidden ? "Hide" : "Show";
  togglePasswordBtn.setAttribute(
    "aria-label",
    isHidden ? "Hide password" : "Show password"
  );
  togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
});

emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.className = "form-status";

  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (!isEmailValid || !isPasswordValid) {
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Signing in...";

  // Simulated sign-in request; replace with your authentication endpoint.
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign in";
    formStatus.textContent = `Signed in as ${emailInput.value.trim()}`;
    formStatus.classList.add("success");
  }, 600);
});
