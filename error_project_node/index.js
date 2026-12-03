const Sentry = require("@sentry/node");

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  sendDefaultPii: false,
});

function triggerError() {
  throw new Error("Deliberate test error from error_project_node");
}

(async () => {
  try {
    triggerError();
  } catch (err) {
    Sentry.captureException(err);
    await Sentry.flush(2000);
    throw err;
  }
})();
