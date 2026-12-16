import { test, expect } from "@playwright/test";

import { BookingBuilder } from "../../builders/BookingBuilder";
import { BookingClient } from "../../api/clients/BookingClient";

test("API-001 - Create booking successfully", async ({ request }) => {
  // Arrange

  const bookingData = BookingBuilder.build();

  const bookingClient = new BookingClient(request);

  // Act

  const response = await bookingClient.createBooking(bookingData);

  // Assert

  expect(response).toBeDefined();

  expect(response.bookingid).toBeGreaterThan(0);

  expect(response.firstname).toEqual(bookingData.firstname);

  expect(response.lastname).toEqual(bookingData.lastname);

  expect(response.roomid).toEqual(bookingData.roomid);

  expect(response.depositpaid).toEqual(bookingData.depositpaid);

  expect(response.bookingdates.checkin).toEqual(bookingData.bookingdates.checkin);

  expect(response.bookingdates.checkout).toEqual(bookingData.bookingdates.checkout);
});
