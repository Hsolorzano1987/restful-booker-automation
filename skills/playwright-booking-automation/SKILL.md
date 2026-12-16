# Playwright Booking Automation Skill

## Purpose

Generate Playwright automated tests that follow the existing framework architecture for the Shady Meadows B&B booking platform.

This skill must generate tests that reuse the current framework components instead of creating new architecture elements.

---

## Supported Scenarios

### API Positive

Create booking successfully through API.

### API Negative

Validate business rules and error responses.

### UI Positive

Create booking successfully through the user interface.

### UI + API Integration

Create booking from the UI and validate API response.

---

## Inputs

The agent receives:

- Scenario name
- Test objective
- Validation requirements
- Business rules

Example:

Create an integrated UI + API booking scenario.

---

## Existing Framework Components

Always reuse:

### Page Objects

- HomePage
- RoomPage
- BookingFormPage
- ConfirmationPage

### API Components

- BookingClient

### Models

- BookingRequest
- BookingResponse

### Builders

- BookingBuilder

### Utilities

- DateUtils
- RoomUtils

### Fixtures

- testFixture

---

## Rules

Do not create:

- New Page Objects
- New Models
- New Builders
- New API Clients

Do not duplicate existing framework functionality.

Reuse existing architecture.

---

## Validation Standards

Always validate:

### API

- HTTP status code
- Response body
- bookingid

### UI

- Booking Confirmed message
- Navigation success
- Critical business information

---

## Playwright Conventions

Use:

- getByRole()
- expect()
- page.waitForResponse()

Avoid:

- waitForTimeout()
- fixed delays
- duplicated locators

---

## Error Handling

If required information is missing:

1. Stop implementation.
2. Request missing information.
3. Do not invent endpoints.
4. Do not invent locators.

---

## Success Criteria

The generated scenario must:

- Compile successfully.
- Execute successfully.
- Respect framework architecture.
- Reuse existing components.
- Maintain business validation coverage.
