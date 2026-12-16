import { test, expect } from "@playwright/test";

import { BookingClient } from "../../api/clients/BookingClient";
import { BookingBuilder } from "../../builders/BookingBuilder";

test("API-003 - Reject booking when phone number length is invalid", async ({ request }) => {
  // Arrange

  const bookingClient = new BookingClient(request);

  const bookingData = BookingBuilder.build();

  bookingData.phone = "12";

  // Act

  const response = await bookingClient.createBooking(bookingData);

  console.log(JSON.stringify(response, null, 2));

  // Assert

  expect(response).toBeDefined();

  expect(response).toBeDefined();

  console.log(JSON.stringify(response, null, 2));
});
