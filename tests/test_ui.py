"""
Playwright UI smoke tests for the current UGNTU student guide application.
"""

import re
import time
from playwright.sync_api import Page, expect


BASE_URL = "http://localhost:3000"


def switch_to_english(page: Page) -> None:
    page.locator("button[aria-label='Select language']").click()
    expect(page.locator(".language-dropdown")).to_be_visible()
    page.locator(".language-dropdown").get_by_text("English", exact=True).click()
    page.wait_for_timeout(500)


class TestHomepage:
    """Homepage smoke tests."""

    def test_homepage_loads(self, page: Page):
        page.goto(BASE_URL)
        expect(page).to_have_title("USPTU Student Guide")
        expect(page.locator("h1")).to_be_visible()

    def test_header_elements(self, page: Page):
        page.goto(BASE_URL)
        switch_to_english(page)
        expect(page.locator("h1")).to_contain_text("USPTU International Student Guide")
        expect(page.locator("button[aria-label='Select language']")).to_be_visible()

    def test_department_cards(self, page: Page):
        page.goto(BASE_URL)
        page.wait_for_timeout(2000)
        cards = page.locator(".bg-white.rounded-lg.shadow-md")
        expect(cards.first).to_be_visible()
        assert cards.count() >= 4, "Expected at least 4 department cards on the homepage"

    def test_freshmen_cta_button(self, page: Page):
        page.goto(BASE_URL)
        switch_to_english(page)
        expect(page.get_by_role("button", name="Go to information")).to_be_visible()


class TestNavigation:
    """Navigation tests."""

    def test_sidebar_visible(self, page: Page):
        page.goto(BASE_URL)
        expect(page.locator("aside")).to_be_visible()

    def test_sidebar_navigation_items(self, page: Page):
        page.goto(BASE_URL)
        switch_to_english(page)
        sidebar = page.locator("aside")
        expect(sidebar.get_by_text("Home", exact=True)).to_be_visible()
        expect(sidebar.get_by_text("Dormitories", exact=True)).to_be_visible()
        expect(sidebar.get_by_text("For Applicants", exact=True)).to_be_visible()

    def test_navigate_to_department(self, page: Page):
        page.goto(BASE_URL)
        switch_to_english(page)
        page.locator("aside").get_by_text("Dormitories", exact=True).click()
        page.wait_for_timeout(2000)
        expect(page.locator("table")).to_be_visible()
        expect(page.locator("body")).to_contain_text("Dormitories")

    def test_navigate_to_freshmen(self, page: Page):
        page.goto(BASE_URL)
        switch_to_english(page)
        page.locator("aside").get_by_text("For Applicants", exact=True).click()
        page.wait_for_timeout(2000)
        expect(page.locator("main")).to_contain_text("For Applicants")
        expect(page.locator("main h2, main h3").first).to_be_visible()

    def test_sidebar_close_button(self, page: Page):
        page.set_viewport_size({"width": 375, "height": 812})
        page.goto(BASE_URL)
        page.locator("button[aria-label='Toggle menu']").click()
        close_btn = page.locator("aside button[aria-label='Close menu']")
        expect(close_btn).to_be_visible()
        close_btn.click()
        page.wait_for_timeout(500)
        expect(page.locator("aside")).to_have_class(re.compile(".*-translate-x-full.*"))


class TestLanguageSelector:
    """Language selector tests."""

    def test_language_selector_visible(self, page: Page):
        page.goto(BASE_URL)
        expect(page.locator("button[aria-label='Select language']")).to_be_visible()

    def test_change_language(self, page: Page):
        page.goto(BASE_URL)
        switch_to_english(page)
        expect(page.locator("h1")).to_contain_text("USPTU International Student Guide")


class TestResponsive:
    """Responsive layout tests."""

    def test_mobile_view(self, page: Page):
        page.set_viewport_size({"width": 375, "height": 812})
        page.goto(BASE_URL)
        expect(page.locator("button[aria-label='Toggle menu']")).to_be_visible()

    def test_tablet_view(self, page: Page):
        page.set_viewport_size({"width": 768, "height": 1024})
        page.goto(BASE_URL)
        expect(page.locator("h1")).to_be_visible()

    def test_desktop_view(self, page: Page):
        page.set_viewport_size({"width": 1920, "height": 1080})
        page.goto(BASE_URL)
        expect(page.locator("aside")).to_be_visible()


class TestPerformance:
    """Basic performance smoke tests."""

    def test_page_load_time(self, page: Page):
        start = time.time()
        page.goto(BASE_URL)
        page.wait_for_load_state("networkidle")
        load_time = time.time() - start
        assert load_time < 10, f"Page loaded in {load_time:.2f}s (expected <10s)"

    def test_api_response_time(self, page: Page):
        page.goto(BASE_URL)
        switch_to_english(page)
        start = time.time()
        page.locator("aside").get_by_text("Dormitories", exact=True).click()
        page.wait_for_timeout(3000)
        load_time = time.time() - start
        assert load_time < 15, f"Department loaded in {load_time:.2f}s"
