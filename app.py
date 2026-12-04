import json
import os
import traceback
import urllib.request

INVENTORY = {"apple": 5, "banana": 0}


def validate_inventory(item):
    return INVENTORY.get(item, 0) > 0


def send_pagerduty_alert(summary, stack):
    routing_key = os.environ.get("PD_ROUTING_KEY")
    if not routing_key:
        print("PD_ROUTING_KEY not set; skipping PagerDuty alert")
        return
    body = {
        "routing_key": routing_key,
        "event_action": "trigger",
        "payload": {
            "summary": summary,
            "source": "test-4-app",
            "severity": "error",
            "custom_details": {"stack": stack, "file": "app.py", "function": "validate_inventory"},
        },
    }
    req = urllib.request.Request(
        "https://events.pagerduty.com/v2/enqueue",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        print("PagerDuty response:", resp.status)


if __name__ == "__main__":
    try:
        if not validate_inventory("test-item-123"):
            print("Item out of stock: test-item-123")
    except Exception as ex:
        send_pagerduty_alert(str(ex), traceback.format_exc())
        raise
