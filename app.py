INVENTORY = {"apple": 5, "banana": 0}


def validate_inventory(item):
    if INVENTORY.get(item, 0) <= 0:
        raise RuntimeError(f"No inventory for item: {item}")


if __name__ == "__main__":
    validate_inventory("test-item-123")
