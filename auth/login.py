class ValidationError(Exception):
    pass


def validate_login(email, password):
    """Return a list of validation errors; empty if the input is valid."""
    errors = []
    if not email or not email.strip():
        errors.append("email is required")
    elif "@" not in email:
        errors.append("email is invalid")
    if not password:
        errors.append("password is required")
    return errors


def login(email, password):
    """Raise ValidationError with all problems, so the caller can show them to the user."""
    errors = validate_login(email, password)
    if errors:
        raise ValidationError("Login validation failed: " + ", ".join(errors))
