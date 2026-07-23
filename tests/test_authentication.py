import pytest
from playwright.sync_api import Page, expect

def test_landing_page_search_redirect(page: Page, app_url: str):
    """Test that searching from the public landing page redirects to the register page."""
    page.goto(app_url)

    # Locate search input
    search_input = page.locator('input[placeholder="Search for jobs, exams..."]').first
    expect(search_input).to_be_visible()

    # Enter search term
    search_input.fill("UPSC CSE")

    # Click search button or submit form
    search_button = page.locator('button[type="submit"]:has-text("Search")').first
    search_button.click()

    # Assert redirect to register page with search query
    page.wait_for_url("**/register?search=UPSC%20CSE")
    expect(page).to_have_url(f"{app_url}/register?search=UPSC%20CSE")


def test_registration_validation_and_success(page: Page, app_url: str):
    """Test register page form validations and successful registration."""
    # Start on register page
    page.goto(f"{app_url}/register")

    # 1. Click register with empty fields
    page.click('button[type="submit"]:has-text("Register")')
    error_container = page.locator('div.bg-red-50')
    expect(error_container).to_have_text("Please fill in all details")

    # 2. Fill in details but mismatch passwords
    page.fill('input[name="fullName"]', "Jane Doe")
    page.fill('input[name="email"]', "jane.doe@example.com")
    page.fill('input[name="mobileNumber"]', "9876543211")
    page.fill('input[name="password"]', "secure123")
    page.fill('input[name="confirmPassword"]', "secure456")
    page.select_option('select[name="qualification"]', "Graduate")
    page.select_option('select[name="state"]', "Maharashtra")

    page.click('button[type="submit"]:has-text("Register")')
    expect(error_container).to_have_text("Passwords do not match")

    # 3. Correct passwords but uncheck agree checkbox (if checked)
    page.fill('input[name="confirmPassword"]', "secure123")
    # Make sure agree checkbox is unchecked
    page.uncheck('input[name="agree"]')

    page.click('button[type="submit"]:has-text("Register")')
    expect(error_container).to_have_text("You must agree to the terms and conditions")

    # 4. Check agree box and successfully register
    page.check('input[name="agree"]')
    page.click('button[type="submit"]:has-text("Register")')

    # Verify redirects to dashboard
    page.wait_for_url("**/dashboard")
    expect(page).to_have_url(f"{app_url}/dashboard")

    # Verify user name in dashboard welcome banner
    welcome_header = page.locator('h1:has-text("Welcome")')
    expect(welcome_header).to_be_visible()
    expect(welcome_header).to_contain_text("Jane")


def test_login_email_tab(page: Page, app_url: str):
    """Test logging in with email and password."""
    # Logout first (clear localStorage to start fresh)
    page.goto(app_url)
    page.evaluate("() => localStorage.clear()")

    page.goto(f"{app_url}/login")

    # Click Login empty
    page.click('button[type="submit"]:has-text("Login")')
    error_container = page.locator('div.bg-red-50')
    expect(error_container).to_have_text("Please enter both username and password")

    # Fill in credential
    page.fill('input[placeholder="Enter email or mobile number"]', "ramesh123@gmail.com")
    page.fill('input[placeholder="Enter your password"]', "password")

    page.click('button[type="submit"]:has-text("Login")')

    # Verify redirects to dashboard
    page.wait_for_url("**/dashboard")
    expect(page).to_have_url(f"{app_url}/dashboard")


def test_login_otp_tab(page: Page, app_url: str):
    """Test logging in via OTP flow."""
    # Reset storage
    page.goto(app_url)
    page.evaluate("() => localStorage.clear()")

    page.goto(f"{app_url}/login")

    # Switch to OTP Tab
    page.click('button:has-text("Login with OTP")')

    # Click Send OTP with empty mobile number
    page.click('button:has-text("Send OTP")')
    error_container = page.locator('div.bg-red-50')
    expect(error_container).to_have_text("Please enter mobile number")

    # Fill in mobile number and send OTP
    page.fill('input[placeholder="Enter your mobile number"]', "9876543210")
    page.click('button:has-text("Send OTP")')

    # Verify OTP automatic populating / success message
    otp_msg = page.locator('text=Mock OTP sent!')
    expect(otp_msg).to_be_visible()

    # Expect OTP field to contain 1234
    otp_input = page.locator('input[placeholder="Enter 4-digit OTP"]')
    expect(otp_input).to_have_value("1234")

    # Click login and verify dashboard transition
    page.click('button[type="submit"]:has-text("Login")')
    page.wait_for_url("**/dashboard")
    expect(page).to_have_url(f"{app_url}/dashboard")
