const logoutBtn = document.getElementById("logout-btn");
const logoutActions = document.getElementById("logout-actions");
const logoutSubtitle = document.getElementById("logout-subtitle");
const logoutStatus = document.getElementById("logout-status");
const postLogoutActions = document.getElementById("post-logout-actions");

function clearSession() {
  try {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("user");
  } catch {
    // Storage may be unavailable in restricted contexts.
  }
}

logoutBtn.addEventListener("click", () => {
  logoutStatus.textContent = "";
  logoutStatus.className = "form-status";

  logoutBtn.disabled = true;
  logoutBtn.textContent = "Signing out...";

  // Simulated sign-out request; replace with your authentication endpoint.
  setTimeout(() => {
    clearSession();
    logoutActions.hidden = true;
    logoutSubtitle.textContent = "Your session has ended.";
    logoutStatus.textContent = "You have been signed out.";
    logoutStatus.classList.add("success");
    postLogoutActions.hidden = false;
  }, 500);
});
