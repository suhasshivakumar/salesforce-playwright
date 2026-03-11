# Salesforce Playwright Automation

This repository contains automation scripts developed using **Playwright with TypeScript** to validate Salesforce functionality based on the provided assignment scenarios.

---

## Tech Stack

* **Playwright**
* **TypeScript**
* **Node.js**
* **Salesforce Lightning UI**
* **Page Object Model (POM)** design pattern

---

# Project Structure

```
salesforce-playwright
│
├── pages
│   ├── LoginPage.ts
│   ├── AccountPage.ts
│   └── OpportunityPage.ts
│
├── tests
│   ├── login.spec.ts
│   ├── opportunity.spec.ts
│   └── scenario2-readonly.spec.ts
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

# Scenario 1: Opportunity Creation and Validation

### Steps Automated

1. Login to Salesforce.
2. Create a new **Account named A1** (if it does not exist).
3. Create a new **Opportunity associated with Account A1**.
4. Populate all required fields including:

   * Opportunity Name
   * Stage
   * Close Date
   * Custom Field: **Quantity**
5. Validate Opportunity details on the **Opportunity Details page**.
6. Navigate to **Account A1** and validate the Opportunity appears in the **Opportunities Related List**.

### Validations Performed

* Opportunity name displayed correctly
* Stage set to **Prospecting**
* Quantity field populated
* Opportunity visible under **Account → Related → Opportunities**

---

# Scenario 2: Read-Only Platform User Access

### Steps Automated

1. Create a **Platform User** in Salesforce.
2. Assign **Read-Only access** to the Opportunity object.
3. Login as the Platform User.
4. Navigate to the Opportunity created in Scenario 1.
5. Validate:

✔ User **can view the Opportunity**
✔ User **cannot edit the Opportunity**

### Validation Logic

The test verifies that the **Edit button is not available** for the platform user.

---

# Environment Configuration

Create a `.env` file in the project root.

Example:

```
SSF_USERNAME=test-5j9xk6dql50d@example.com
SF_PASSWORD=ac4ex-ntgApvo
SF_URL=https://connect-power-1531-dev-ed.scratch.my.salesforce.com 


PLATFORM_USERNAME=suhasece1990@gmail.com
PLATFORM_PASSWORD=Test@12345

OPPORTUNITY_NAME=Automation Opportunity
```

---

# Installation

Install dependencies:

```
npm install
```

Install Playwright browsers:

```
npx playwright install
```

---

# Running Tests

Run all tests:

```
npx playwright test
```

Run a specific test:

```
npx playwright test tests/scenario2-readonly.spec.ts
```

---

# Test Report

After execution, open the Playwright report:

```
npx playwright show-report
```

The report includes:

* Execution results
* Screenshots
* Videos (if enabled)
* Logs

---

# Author

**Suhas K S**

Salesforce QA Automation Engineer
Expertise in Salesforce testing, UI automation, and integration testing.
