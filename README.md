
# 🧪 QA Engineer Assignment – Playwright Automated Test Suite

**Author:** Mahalakshmi
**Tool:** Playwright (TypeScript/JavaScript)
**Framework:** Page Object Model (POM)
**Browsers Tested:** Chrome, Firefox, WebKit 

---

## 📋 Project Overview

This project contains automated test scripts developed using **Playwright** to validate critical user journeys of an e-commerce application.
The suite includes **positive and negative test scenarios**, assertions for UI validation, proper test data management, and detailed reporting.

---

## 🚀 Features Covered

The following core functionalities are automated:

• Registration and Login modules. 
• Profile updates (Name, Age, Phone, Password). 
• Voting system and Popular Model/Make sections. 
• UI validation (placeholders, alignment, trimming spaces). 
• Cross-browser (Chrome, Firefox) and mobile (responsive check). 

---

## 🧱 Framework Structure (Page Object Model)

```
└───tests/
|       car_rating_page.spec.js
|       login.spec.js
|       profile_page.spec.js
|       register.spec.js
|
│
├───Documents/
│       Analysis & Recommendations.pdf
│       Bug_Report.pdf
│       Executive Summary.pdf
│       Test Execution Report.pdf
│       Test Plan.pdf
│       TestCases_QA.xlsx
├── pages/
│       login.js
│       register.js
│  
├── playwright.config.ts
├── package.json
└── README.md
```

---

## ⚙️ Environment Setup

### 1️⃣ Prerequisites

Make sure you have the following installed:

* **Node.js (v18 or later)**
* **npm** (comes with Node.js)
* **Git** (for version control)

### 2️⃣ Installation Steps

```bash
# Clone or unzip the project
cd playwright-automation

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## ▶️ Test Execution

### Run All Tests (Headless Mode)

```bash
npx playwright test
```

### Run Tests in Headed Mode (visible browser)

```bash
npx playwright test --headed
```

### Run Specific Test File

```bash
npx playwright test tests/login.test.ts
```

### Cross-Browser Testing

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## 📊 Test Reporting

### View HTML Report

After test execution:

```bash
npx playwright show-report
```

This opens a detailed **HTML report** showing:

* Test results (Pass/Fail)
* Screenshots on failure
* Execution time
* Browser details

---

## 📸 Screenshots on Failure

* The framework automatically captures screenshots when any test fails.
* Screenshots are saved under:

  ```
  /test-results/<test-name>/screenshot.png
  ```

---

## 🧪 Wait & Synchronization Strategy

* Used **explicit waits** (Playwright’s `waitForSelector`, `waitForResponse`) to handle dynamic elements.
* Avoided hard-coded sleeps.
* Ensured tests are stable and not flaky.

---

## 🧾 Reporting & Logging

* **Built-in HTML reporter** for test results
* **Trace Viewer** for debugging complex issues:

  ```bash
  npx playwright show-trace trace.zip
  ```

---

##  Best Practices Followed

* Page Object Model (POM) for reusability
* Explicit waits for reliability
* Assertions for UI and functional validation
* Clean, readable code with comments
* Environment-independent configuration
* Modular structure for scalability


---
## Test Documentation
1. Test Plan(PDF)
2. Test Execution Report(PDF)
3. Bug Report(PDF)
4. Analysis & Recommendations(PDF)
5. Executive Summary(PDF)
6. TestCases(xlsx)

##  References

* [Playwright Documentation](https://playwright.dev/docs/intro)
* [Node.js Downloads](https://nodejs.org/)
* [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer-intro)

---

##  Author

**Name:** Mahalakshmi M
**Email:** mahalakshmijghss@gmail.com

