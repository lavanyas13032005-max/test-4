# error_project
Sends a deliberate ZeroDivisionError to Sentry.

## Features

- Triggers a `ZeroDivisionError` to demonstrate error reporting.
- Sends the error to Sentry when `SENTRY_DSN` is configured.

    pip install -r requirements.txt
    export SENTRY_DSN="<your DSN>"
    python main.py
