import os

import sentry_sdk

sentry_sdk.init(
    dsn=os.environ["SENTRY_DSN"],
    send_default_pii=False,
    traces_sample_rate=0.0,
)


def trigger_error():
    return 1 / 0


if __name__ == "__main__":
    try:
        trigger_error()
    except ZeroDivisionError as exc:
        sentry_sdk.capture_exception(exc)
        sentry_sdk.flush()
        raise
