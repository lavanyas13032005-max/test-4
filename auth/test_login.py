import pytest

from auth.login import ValidationError, login, validate_login


def test_valid():
    assert validate_login("a@b.com", "secret") == []


def test_missing_both():
    assert validate_login("", None) == ["email is required", "password is required"]


def test_invalid_email():
    assert validate_login("nope", "x") == ["email is invalid"]


def test_login_raises():
    with pytest.raises(ValidationError):
        login("", "")
