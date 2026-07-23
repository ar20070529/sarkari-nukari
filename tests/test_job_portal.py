import pytest
from playwright.sync_api import Page, expect

def login_user(page, app_url, email="ramesh123@gmail.com", password="password"):
    """Helper function to log in the user."""
    page.goto(f"{app_url}/login")
    page.fill('input[placeholder="Enter email or mobile number"]', email)
    page.fill('input[placeholder="Enter your password"]', password)
    page.click('button[type="submit"]:has-text("Login")')
    page.wait_for_url("**/dashboard")


def test_job_notifications_search_and_tabs(page: Page, app_url: str):
    """Test searching and tab-filtering on the Daily Notifications page."""
    login_user(page, app_url)

    # Click "Daily Notifications" on the sidebar
    page.locator('aside a:has-text("Daily Notifications")').last.click()
    page.wait_for_url("**/dashboard/notifications")

    # Enter search query "Technician"
    search_input = page.locator('input[placeholder="Search jobs..."]')
    search_input.fill("Technician")

    # Verify search result
    expect(page.locator('table')).to_contain_text("RRB Technician 2024")
    expect(page.locator('table')).not_to_contain_text("SSC CGL 2024")

    # Clear search
    search_input.fill("")

    # Click "Banking" tab
    page.click('button:has-text("Banking")')
    expect(page.locator('table')).to_contain_text("IBPS PO")
    expect(page.locator('table')).not_to_contain_text("RRB Technician 2024")

    # Click "All" tab to reset
    page.click('button:has-text("All")')
    expect(page.locator('table')).to_contain_text("SSC CGL 2024")


def test_eligibility_filter_page(page: Page, app_url: str):
    """Test the eligibility matching form and listed matching results."""
    login_user(page, app_url)

    # Click "Eligibility Filter" on the sidebar
    page.locator('aside a:has-text("Eligibility Filter")').last.click()
    page.wait_for_url("**/dashboard/eligibility")

    # Select qualification B.Tech, enter age 24, and select Andhra Pradesh State
    page.select_option('select:has-text("Select Qualification")', "B.Tech")
    page.fill('input[type="number"]', "24")
    page.select_option('select:has-text("Select State")', "Andhra Pradesh")

    # Click Search Jobs
    page.click('button:has-text("Search Jobs")')

    # Check results are present
    expect(page.locator('text=Eligible Jobs for You')).to_be_visible()
    expect(page.locator('text=SSC CGL 2024')).to_be_visible()
    expect(page.locator('text=IBPS PO 2024')).to_be_visible()


def test_job_details_and_save_job_toggle(page: Page, app_url: str):
    """Test visiting job details, tab switches, and toggling Save Job bookmark."""
    login_user(page, app_url)

    # Start with clear saved jobs in localStorage
    page.evaluate("() => localStorage.removeItem('govtjobs_saved_jobs')")
    page.reload()

    # Click on "SSC CGL 2024" link in notifications table or sidebar
    page.locator('aside a:has-text("Daily Notifications")').last.click()
    page.wait_for_url("**/dashboard/notifications")

    page.click('table a:has-text("SSC CGL 2024")')
    page.wait_for_url("**/dashboard/job/JOB001")

    # Verify page elements
    expect(page.locator('h1:has-text("SSC CGL 2024")')).to_be_visible()
    expect(page.locator('p:has-text("Staff Selection Commission")').first).to_be_visible()

    # Test Tab switches
    page.click('button:has-text("Important Dates")')
    expect(page.locator('text=Application Journey Roadmap')).to_be_visible()

    page.click('button:has-text("Selection Process")')
    expect(page.locator('text=Tier-I Computer Based Examination')).to_be_visible()

    page.click('button:has-text("How to Apply")')
    expect(page.locator('text=Apply online through ssc.gov.in')).to_be_visible()

    page.click('button:has-text("Overview")')

    # Click "Save Job" button
    save_btn = page.locator('button:has-text("Save Job")')
    expect(save_btn).to_be_visible()
    save_btn.click()

    # Button should now say "Saved"
    saved_btn = page.locator('button:has-text("Saved")')
    expect(saved_btn).to_be_visible()

    # Navigate to Saved Jobs page via Sidebar
    page.locator('aside a:has-text("Saved Jobs")').last.click()
    page.wait_for_url("**/dashboard/saved")

    # Verify job is listed
    expect(page.locator('text=SSC CGL 2024')).to_be_visible()

    # Navigate to Dashboard page
    page.locator('aside a:has-text("Dashboard")').last.click()
    page.wait_for_url("**/dashboard")

    # Verify job appears in "My Application Timelines"
    expect(page.locator('text=My Application Timelines')).to_be_visible()
    expect(page.locator('text=SSC CGL 2024').first).to_be_visible()

    # Go back to Details page and Unsave
    page.locator('a:has-text("SSC CGL 2024")').first.click()
    page.wait_for_url("**/dashboard/job/JOB001")
    page.click('button:has-text("Saved")')

    # Verify it reverted back to "Save Job"
    expect(page.locator('button:has-text("Save Job")')).to_be_visible()

    # Check Saved Jobs page is now empty
    page.locator('aside a:has-text("Saved Jobs")').last.click()
    page.wait_for_url("**/dashboard/saved")
    expect(page.locator('text=No saved notifications')).to_be_visible()
