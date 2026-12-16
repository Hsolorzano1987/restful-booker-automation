# Human Review

## Scenario

UIAPI-001 - Create booking and validate API response

---

## Review Summary

The generated result was reviewed manually before final execution.

---

## Changes Applied

### Change 1

Replaced static test dates.

Reason:

The application keeps reservation state and reused dates caused booking conflicts.

---

### Change 2

Introduced DateUtils.

Reason:

Generate future dynamic dates and reduce collisions.

---

### Change 3

Introduced RoomUtils.

Reason:

Randomize room selection and improve execution repeatability.

---

### Change 4

Updated API endpoint.

Initial assumption:

/booking

Actual endpoint discovered:

/ui-api/booking

Reason:

Real traffic inspection identified platform-specific API routes.

---

### Change 5

Improved locators.

Original approach:

Generic text selectors.

Final approach:

Playwright recommended getByRole() selectors.

Reason:

Improve locator resilience and readability.

---

### Change 6

Added API validation.

Reason:

Validate backend response in addition to UI confirmation.

---

### Change 7

Validated Booking Confirmed page.

Reason:

Ensure user-visible success criteria are met.

---

## Final Assessment

The generated implementation required architectural adjustments and business validation improvements.

Human review increased:

- Stability
- Maintainability
- Repeatability
- Coverage

The final scenario was executed successfully multiple times before delivery.


## Agent Generated Scenario

API-003 - Reject booking when phone number length is invalid

### Issues Detected

1. BookingClient instantiated without APIRequestContext.

2. Assumed access to response.status() although the current implementation returns JSON.

3. Assumed error messages contain the word "phone".

### Human Corrections

- Injected APIRequestContext.
- Adapted assertions to actual framework behavior.
- Replaced assumptions with evidence-based validation.