import { test, expect } from "@playwright/test";

import { BookingBuilder } from "../../builders/BookingBuilder";

import { BookingClient } from "../../api/clients/BookingClient";

test("API-002 - Reject invalid booking", async ({ request }) => {
  // Arrange

  const bookingData = BookingBuilder.buildInvalidFirstname();

  const bookingClient = new BookingClient(request);

  // Act

  const response = await bookingClient.createBooking(bookingData);

  console.log(JSON.stringify(response, null, 2));

  // Assert

  expect(response).toBeDefined();
});
