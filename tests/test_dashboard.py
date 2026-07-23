import pytest
from playwright.sync_api import Page, expect

def login_user(page, app_url, email="ramesh123@gmail.com", password="password"):
    """Helper function to log in the user."""
    page.goto(f"{app_url}/login")
    page.fill('input[placeholder="Enter email or mobile number"]', email)
    page.fill('input[placeholder="Enter your password"]', password)
    page.click('button[type="submit"]:has-text("Login")')
    page.wait_for_url("**/dashboard")


def test_dashboard_welcome_and_stats(page: Page, app_url: str):
    """Test that the dashboard displays user welcome greeting and correct initial statistics."""
    login_user(page, app_url)

    # Verify greeting
    welcome_text = page.locator('h1:has-text("Welcome, Ramesh")')
    expect(welcome_text).to_be_visible()

    # Verify the four stats cards
    # 1. New Jobs Today: 28
    new_jobs_stat = page.locator('div.rounded-2xl').filter(has_text="New Jobs Today").locator('span.text-3xl')
    expect(new_jobs_stat).to_have_text("28")

    # 2. Jobs Closing Soon: 14
    closing_soon_stat = page.locator('div.rounded-2xl').filter(has_text="Jobs Closing Soon").locator('span.text-3xl')
    expect(closing_soon_stat).to_have_text("14")

    # 3. Upcoming Exams: 9
    upcoming_exams_stat = page.locator('div.rounded-2xl').filter(has_text="Upcoming Exams").locator('span.text-3xl')
    expect(upcoming_exams_stat).to_have_text("9")

    # 4. Results Declared: 6
    results_stat = page.locator('div.rounded-2xl').filter(has_text="Results Declared").locator('span.text-3xl')
    expect(results_stat).to_have_text("6")


def test_dashboard_study_progress(page: Page, app_url: str):
    """Test that syllabus coverage updates and toggles topic completion successfully."""
    login_user(page, app_url)

    # Clear any previous progress in localStorage first to ensure 0% start
    page.evaluate("() => localStorage.removeItem('govtjobs_syllabus_progress')")
    page.reload()

    # Check that initial study progress on dashboard is 0%
    study_progress_pct = page.locator('span:has-text("Syllabus Covered")').locator('xpath=following-sibling::span').first
    expect(study_progress_pct).to_contain_text("0%")

    # Click "Resume Prep" button to go to SSC CGL Preparation page
    page.click('a:has-text("Resume Prep")')
    page.wait_for_url("**/dashboard/preparation")

    # Locate syllabus topics
    topic_selector = 'span:has-text("General Intelligence & Reasoning")'
    topic_checkbox = page.locator(topic_selector).locator('xpath=preceding-sibling::input[@type="checkbox"]')

    # Initial states
    expect(topic_checkbox).not_to_be_checked()

    # Toggle "General Intelligence & Reasoning" topic
    page.click(topic_selector)
    expect(topic_checkbox).to_be_checked()

    # Check that progress updates to 25% (1 of 4 completed)
    progress_pct = page.locator('span:has-text("Syllabus Covered")').locator('xpath=following-sibling::span').first
    expect(progress_pct).to_contain_text("25%")

    # Let's toggle another one: "General Awareness"
    ga_selector = 'span:has-text("General Awareness")'
    page.click(ga_selector)
    expect(progress_pct).to_contain_text("50%")

    # Go back to main Dashboard page and check progress is retained
    page.locator('aside a:has-text("Dashboard")').last.click()
    page.wait_for_url("**/dashboard")

    # Verify progress on Dashboard is 50%
    dashboard_progress_pct = page.locator('span:has-text("Syllabus Covered")').locator('xpath=following-sibling::span').first
    expect(dashboard_progress_pct).to_contain_text("50%")

    # Clean up localStorage
    page.evaluate("() => localStorage.removeItem('govtjobs_syllabus_progress')")
