#Prerequisites

Before starting, ensure you have:

   Node.js installed (v18 or higher recommended)
   Check version:

         node -v


   npm (comes with Node.js)
   Check version:

         npm -v

Setup Instructions
1. Extract the Zip File

     Extract GoQuant_Automation.zip to a folder of your choice, e.g., C:\Projects\GoQuant_Automation.

2. Open Terminal / Command Prompt

Navigate to the project folder:

     cd C:\Projects\GoQuant_Automation

3. Install Dependencies

Install all required Node.js packages listed in package.json:

     npm install


This will install Playwright and other dependencies needed to run tests.

4. Install Playwright Browsers

Playwright requires browser binaries to run the tests. Install them using:

     npx playwright install

5. Run Tests

To run all tests in headed mode (browser visible):

     npx playwright test --headed


To run tests in headless mode (browser runs in background):

     npx playwright test

6. View Test Report

After tests complete, you can view the HTML report:

     npx playwright show-report


This will open a browser showing:

    * Passed and failed tests

    * Screenshots (if captured)

    * Test durations and other details

7. Optional: Run Specific Test

To run a specific test file:

     npx playwright test tests/yourTestFile.spec.js --headed

8. Optional: Clean Test Results

Delete previous test results before running again:

     npx playwright test --project=chromium --retries=0 --reporter=html

Folder Structure (Typical)
GoQuant_Automation/
│
├─ tests/               # Test scripts
├─ pages/               # Page Object Models (if used)
├─ reports/             # Test reports and screenshots
├─ package.json         # Project dependencies
├─ playwright.config.js # Playwright configuration
└─ README.md            # This file

Notes

Make sure your system allows the browser to launch (no strict firewall blocking).

Use --headed mode for debugging and --headless for CI/CD pipelines.