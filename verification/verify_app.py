from playwright.sync_api import sync_playwright
import time

def verify_app():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the app
        page.goto("http://localhost:3000")

        # Wait for loader to finish (it takes about 3-4 seconds)
        time.sleep(5)

        # Screenshot 1: Hero Section
        page.screenshot(path="verification/1_hero.png")
        print("Hero screenshot taken")

        # Scroll to About Section
        page.evaluate("window.scrollBy(0, window.innerHeight)")
        time.sleep(2) # Wait for animations
        page.screenshot(path="verification/2_about.png")
        print("About screenshot taken")

        # Scroll to Culinary Calendar
        page.evaluate("window.scrollBy(0, window.innerHeight * 1.5)")
        time.sleep(2) # Wait for animations
        page.screenshot(path="verification/3_calendar.png")
        print("Calendar screenshot taken")

        # Interact with Calendar (Next Month)
        page.get_by_role("button").nth(1).click() # Assuming second button is 'Next'
        time.sleep(1)
        page.screenshot(path="verification/4_calendar_next.png")
        print("Calendar Next screenshot taken")

        browser.close()

if __name__ == "__main__":
    verify_app()
