# API Negative Phone Validation Skill

## Purpose

Generate Playwright negative API tests validating phone number business rules.

---

## Inputs

- BookingBuilder
- BookingClient

---

## Existing Framework Components

Reuse:

- BookingBuilder
- BookingClient
- BookingRequest

Do not create:

- New Builders
- New Clients
- New Models

---

## Validation Rules

Create bookings using invalid phone lengths.

Validate:

- API error response.
- Error messages.
- Business rule enforcement.

---

## Success Criteria

The generated scenario must:

- Reuse the framework architecture.
- Validate negative business rules.
- Avoid hardcoded waits.
- Compile successfully.
