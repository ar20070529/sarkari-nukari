import pytest
from playwright.sync_api import Page, expect

def login_user(page, app_url, email="ramesh123@gmail.com", password="password"):
    """Helper function to log in the user."""
    page.goto(f"{app_url}/login")
    page.fill('input[placeholder="Enter email or mobile number"]', email)
    page.fill('input[placeholder="Enter your password"]', password)
    page.click('button[type="submit"]:has-text("Login")')
    page.wait_for_url("**/dashboard")


def test_admit_cards_page(page: Page, app_url: str):
    """Test searching and viewing admit cards on the Admit Cards page."""
    login_user(page, app_url)

    # Click "Admit Cards" on the sidebar
    page.locator('aside a:has-text("Admit Cards")').last.click()
    page.wait_for_url("**/dashboard/admit-cards")

    # Verify page elements
    expect(page.locator('h1:has-text("Admit Cards")')).to_be_visible()

    # Select available admit card from the list
    expect(page.locator('text=Candidate Name')).to_be_visible()
    expect(page.locator('text=RAMESH KUMAR')).to_be_visible()

    # Test downloading or printing buttons existence
    expect(page.locator('button:has-text("Download Card")')).to_be_visible()


def test_results_page_roll_number_check(page: Page, app_url: str):
    """Test selecting exam results, entering roll number, and verifying status details."""
    login_user(page, app_url)

    # Click "Results" on the sidebar
    page.locator('aside a:has-text("Results")').last.click()
    page.wait_for_url("**/dashboard/results")

    # Select SSC CGL 2023 result card
    page.click('text=SSC CGL 2023 Final Merit list')

    # Input Roll Number for Ramesh Kumar (2201011500)
    page.fill('input[placeholder="e.g. 2201011500 or Ramesh Kumar"]', "2201011500")

    # Click "Check Status"
    page.click('button:has-text("Check Status")')

    # Verify status output
    expect(page.locator('text=Status: QUALIFIED')).to_be_visible()
    expect(page.locator('text=Postal Inspector')).to_be_visible()
    expect(page.locator('text=AIR #154')).to_be_visible()


def test_profile_update_flow(page: Page, app_url: str):
    """Test editing profile fields and checking updates."""
    login_user(page, app_url)

    # Click "Profile" on the sidebar
    page.locator('aside a:has-text("Profile")').last.click()
    page.wait_for_url("**/dashboard/profile")

    # Click Edit Profile
    page.click('button:has-text("Edit Profile")')

    # Change Name and Age
    page.fill('input[value="Ramesh Kumar"]', "Ramesh Kumar Updated")
    page.fill('input[type="number"]', "25")

    # Save Changes
    page.click('button:has-text("Save Changes")')

    # Verify the changed values are shown
    expect(page.locator('text=Ramesh Kumar Updated')).to_be_visible()
    expect(page.locator('text=25 years')).to_be_visible()

    # Check that the header avatar name updates too
    expect(page.locator('header').locator('text=Ramesh')).to_contain_text("Ramesh")


def test_logout_flow(page: Page, app_url: str):
    """Test logout confirmation and redirect to home."""
    login_user(page, app_url)

    # Click Logout on the sidebar
    page.locator('aside a:has-text("Logout")').last.click()
    page.wait_for_url("**/dashboard/logout")

    expect(page.locator('h2:has-text("Are you sure you want to logout?")')).to_be_visible()

    # Click "Yes, Logout"
    page.click('button:has-text("Yes, Logout")')

    # Verify redirected back to home
    page.wait_for_url(f"{app_url}/")
    expect(page).to_have_url(f"{app_url}/")
    expect(page.locator('h1:has-text("Find Your")')).to_be_visible()
