# Skill Invocation Evidence

## Skill

Playwright Booking Automation Skill

## Agent Used

Microsoft Copilot (GPT Agent)

## Objective

Implement an integrated UI + API booking scenario using the existing automation framework.

---

## Prompt

Use Playwright Booking Automation Skill.

Generate a Playwright scenario using the existing framework.

Requirements:

- Reuse HomePage.
- Reuse RoomPage.
- Reuse BookingFormPage.
- Reuse ConfirmationPage.
- Reuse BookingClient.
- Reuse BookingBuilder.
- Reuse DateUtils.
- Reuse RoomUtils.

Implement:

UI + API booking validation.

Validate:

- bookingid
- firstname
- lastname
- Booking Confirmed

Do not create new framework components.

Do not use fixed waits.

---

## Expected Output

booking-ui-api.spec.ts

---

## Result

The integrated scenario was successfully generated and adapted to the framework architecture.

The scenario:

- Creates a booking through the UI.
- Captures the POST /ui-api/booking response.
- Validates bookingid.
- Validates firstname.
- Validates lastname.
- Validates Booking Confirmed.

The generated result was reviewed before execution.