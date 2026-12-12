const logoutBtn = document.getElementById("logout-btn");
const cancelLink = document.getElementById("cancel-link");
const logoutHeading = document.getElementById("logout-heading");
const logoutSubtitle = document.getElementById("logout-subtitle");
const logoutStatus = document.getElementById("logout-status");

logoutBtn.addEventListener("click", () => {
  logoutStatus.textContent = "";
  logoutStatus.className = "form-status";
  logoutBtn.disabled = true;
  logoutBtn.textContent = "Signing out...";

  // Simulated sign-out request; replace with your authentication endpoint.
  setTimeout(() => {
    localStorage.removeItem("authToken");
    sessionStorage.removeItem("authToken");

    logoutHeading.textContent = "Signed out";
    logoutSubtitle.textContent = "You have been signed out of your account.";
    logoutBtn.style.display = "none";
    cancelLink.textContent = "Sign in again";
    logoutStatus.textContent = "Session cleared.";
    logoutStatus.classList.add("success");
  }, 500);
});
