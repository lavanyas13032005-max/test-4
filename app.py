INVENTORY = {"apple": 5, "banana": 0}


def validate_inventory(item):
    """Return True if the item is in stock, False otherwise."""
    return INVENTORY.get(item, 0) > 0


if __name__ == "__main__":
    item = "test-item-123"
    if not validate_inventory(item):
        print(f"No inventory for item: {item}")
