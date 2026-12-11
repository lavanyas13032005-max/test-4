(function () {
  const REDIRECT_URL = "login.html";
  const COUNTDOWN_DURATION = 5;

  const countdownBox = document.getElementById("countdown-box");
  const countdownSeconds = document.getElementById("countdown-seconds");
  const progressBar = document.getElementById("progress-bar");
  const cancelBtn = document.getElementById("cancel-btn");

  function clearSessionStorage() {
    try {
      window.localStorage.clear();
    } catch (_) {
      // Ignore storage access errors in restricted browsing contexts
    }

    try {
      window.sessionStorage.clear();
    } catch (_) {
      // Ignore storage access errors in restricted browsing contexts
    }
  }

  let remaining = COUNTDOWN_DURATION;
  let timerId = null;

  function updateCountdownUI() {
    if (countdownSeconds) {
      countdownSeconds.textContent = String(remaining);
    }
    if (progressBar) {
      const percent = (remaining / COUNTDOWN_DURATION) * 100;
      progressBar.style.width = `${percent}%`;
    }
  }

  function stopCountdown() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    if (countdownBox) {
      countdownBox.classList.add("cancelled");
      const textEl = countdownBox.querySelector(".countdown-text");
      if (textEl) {
        textEl.textContent = "Automatic redirect cancelled.";
      }
    }
    if (progressBar) {
      progressBar.style.width = "0%";
    }
    if (cancelBtn) {
      cancelBtn.disabled = true;
      cancelBtn.textContent = "Redirect Cancelled";
    }
  }

  function startCountdown() {
    updateCountdownUI();
    timerId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(timerId);
        timerId = null;
        window.location.href = REDIRECT_URL;
        return;
      }
      updateCountdownUI();
    }, 1000);
  }

  clearSessionStorage();

  if (cancelBtn) {
    cancelBtn.addEventListener("click", stopCountdown);
  }

  startCountdown();
})();
