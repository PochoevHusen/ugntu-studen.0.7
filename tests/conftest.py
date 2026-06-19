"""
Pytest конфигурация для тестов УГНТУ 1
"""
import pytest
from playwright.sync_api import sync_playwright


@pytest.fixture(scope="session")
def browser():
    """Создание браузера для всей сессии"""
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        yield browser
        browser.close()


@pytest.fixture(scope="function")
def page(browser):
    """Создание новой страницы для каждого теста"""
    context = browser.new_context(
        viewport={"width": 1280, "height": 720},
        locale="ru-RU"
    )
    page = context.new_page()
    yield page
    context.close()
