# Restful Booker Automation Framework

## Overview

This project implements an automated quality assurance framework for the Shady Meadows B&B booking platform.

The solution combines:

- UI Automation with Playwright
- API Testing
- UI + API Integration Testing
- Page Object Model (POM)
- Builder Pattern
- Dynamic Test Data Generation
- AI Skill and Agent Integration
- Human Review Process

The framework was designed to be maintainable, scalable, and repeatable in a shared testing environment.

---

## Application Under Test

Platform:

```text
https://automationintesting.online
```

Discovered API Endpoints:

```http
GET  /ui-api/room
GET  /ui-api/room/{id}
POST /ui-api/booking
```

---

# Technology Stack

| Component | Technology |
|------------|------------|
| Language | TypeScript |
| Framework | Playwright |
| UI Testing | Playwright |
| API Testing | Playwright APIRequestContext |
| Design Pattern | Page Object Model |
| Test Data Strategy | Builder Pattern |
| AI Tooling | Microsoft 365 Copilot |
| AI Agent | Playwright Booking Automation Agent |

---

# Framework Architecture

```text
project-root
│
├── docs
│   ├── human-review.md
│   └── skill-invocation.md
│
├── skills
│   ├── playwright-booking-automation
│   │   └── SKILL.md
│   │
│   └── api-negative-phone-validation
│       └── SKILL.md
│
├── src
│   ├── api
│   │   ├── clients
│   │   └── models
│   │
│   ├── builders
│   │
│   ├── fixtures
│   │
│   ├── pages
│   │
│   ├── tests
│   │   ├── api
│   │   └── integration
│   │
│   └── utils
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

# Design Patterns

## Page Object Model (POM)

User interactions are encapsulated in dedicated page classes.

Implemented pages:

```text
HomePage
RoomPage
BookingFormPage
ConfirmationPage
```

Benefits:

- Easier maintenance
- Centralized locators
- Reduced duplication
- Better readability

---

## Builder Pattern

Test data generation is centralized in:

```text
BookingBuilder
```

Responsibilities:

- Dynamic user generation
- Dynamic email generation
- Dynamic booking data generation
- Reusable data creation

---

# Test Data Strategy

## DateUtils

Generates future random dates.

Purpose:

- Avoid reservation collisions
- Improve repeatability
- Reduce dependency on shared data

---

## RoomUtils

Randomizes room selection.

Purpose:

- Minimize room availability conflicts
- Improve execution stability

---

# Automated Test Scenarios

## API-001

### Create Booking Successfully

Validates:

- Reservation creation
- bookingid generation
- firstname
- lastname
- roomid
- booking dates

Status:

✅ Passed

---

## API-002

### Reject Invalid First Name

Validates business rules and negative API behavior.

Expected Response:

```json
{
  "errors": [
    "size must be between 3 and 18"
  ]
}
```

Status:

✅ Passed

---

## API-003

### Reject Invalid Phone Length

Generated using AI Agent and Skill.

Validates:

- Invalid phone length
- API validation rules

Expected Response:

```json
{
  "errors": [
    "size must be between 11 and 21"
  ]
}
```

Status:

✅ Passed

---

## UI-001

### Create Booking Successfully

Flow:

```text
Home
↓
Book Now
↓
Reserve Now
↓
Complete Booking Form
↓
Reserve Now
↓
Booking Confirmed
↓
Return Home
↓
Home
```

Status:

✅ Passed

---

## UIAPI-001

### Create Booking and Validate API Response

Flow:

```text
UI
↓
Create Booking
↓
Intercept POST /ui-api/booking
↓
Validate API Response
↓
Validate Booking Confirmed
```

Validations:

- HTTP Status
- bookingid
- firstname
- lastname
- Booking Confirmed

Status:

✅ Passed

---

# AI Skill Implementation

## Skill 1

### Playwright Booking Automation Skill

Location:

```text
skills/playwright-booking-automation/SKILL.md
```

Purpose:

Generate Playwright automated tests following framework standards.

---

## Skill 2

### API Negative Phone Validation Skill

Location:

```text
skills/api-negative-phone-validation/SKILL.md
```

Purpose:

Generate API negative validation scenarios.

---

# AI Agent

Agent Name:

```text
Playwright Booking Automation Agent
```

Platform:

```text
Microsoft 365 Copilot Agent Builder
```

Responsibilities:

- Generate Playwright scenarios
- Reuse framework architecture
- Reuse existing components
- Enforce testing conventions

---

# Human Review Process

All AI generated artifacts require manual validation.

Review Criteria:

- Framework compatibility
- Business rules
- Assertion quality
- Locator stability
- API contract accuracy

Documentation:

```text
docs/human-review.md
```

---

# Installation

Install project dependencies:

```bash
npm install
```

---

# Execute All Tests

```bash
npx playwright test
```

---

# Execute API Tests

```bash
npx playwright test src/tests/api
```

---

# Execute UI Tests

```bash
npx playwright test src/tests/integration
```

---

# Execute Specific Scenario

```bash
npx playwright test src/tests/integration/booking-ui-api.spec.ts
```

---

# Run With Browser Visible

```bash
npx playwright test --headed
```

---

# Run In Debug Mode

```bash
npx playwright test --debug
```

---

# Reporting

Open Playwright HTML Report:

```bash
npx playwright show-report
```

---

# Lessons Learned

During implementation several findings required framework adaptations:

- The platform does not use classic Restful Booker endpoints.
- API contracts had to be discovered through traffic inspection.
- Reservation availability persists between executions.
- Dynamic test data is required for repeatability.
- AI generated code requires human review.
- Stable automation depends on validating actual system behavior rather than assumptions.

---

# Future Improvements

- Dynamic room availability discovery.
- Automated reservation cleanup.
- CI/CD integration.
- GitHub Actions pipeline execution.
- Extended negative API coverage.
- Automated AI review workflows.

---

# Author

Hernan Alfonso Solórzano Ramírez

QA Analyst | QA Automation Engineer

---

# License

This project was created for technical assessment and educational purposes.