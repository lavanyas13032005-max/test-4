const logoutHeading = document.getElementById("logout-heading");
const logoutSubtitle = document.getElementById("logout-subtitle");
const logoutActions = document.getElementById("logout-actions");
const signedOutActions = document.getElementById("signed-out-actions");
const logoutBtn = document.getElementById("logout-btn");
const cancelBtn = document.getElementById("cancel-btn");
const logoutStatus = document.getElementById("logout-status");

logoutBtn.addEventListener("click", () => {
  logoutStatus.textContent = "";
  logoutStatus.className = "form-status";
  logoutBtn.disabled = true;
  cancelBtn.disabled = true;
  logoutBtn.textContent = "Signing out...";

  // Simulated sign-out request; replace with your authentication endpoint.
  setTimeout(() => {
    localStorage.removeItem("authToken");
    sessionStorage.removeItem("authToken");

    logoutHeading.textContent = "Signed out";
    logoutSubtitle.textContent = "You have been signed out of your account.";
    logoutActions.hidden = true;
    signedOutActions.hidden = false;
    logoutStatus.textContent = "Your session has ended.";
    logoutStatus.classList.add("success");
  }, 600);
});

cancelBtn.addEventListener("click", () => {
  if (window.history.length > 1) {
    window.history.back();
    return;
  }

  logoutStatus.textContent = "You are still signed in.";
  logoutStatus.className = "form-status";
});
