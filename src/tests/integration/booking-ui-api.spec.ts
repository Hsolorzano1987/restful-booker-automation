import { test, expect } from "@playwright/test";

import { HomePage } from "../../pages/HomePage";
import { RoomPage } from "../../pages/RoomPage";
import { BookingFormPage } from "../../pages/BookingFormPage";
import { ConfirmationPage } from "../../pages/ConfirmationPage";

import { DateUtils } from "../../utils/dateUtils";
import { RoomUtils } from "../../utils/RoomUtils";

test("UIAPI-001 - Create booking and validate API response", async ({ page }) => {
  // Datos dinámicos

  const uniqueId = Date.now().toString().slice(-5);

  const firstname = `Her${uniqueId}`;

  const lastname = "Roldan";

  const email = `hernan${uniqueId}@test.com`;

  const phone = "31422222222";

  const dates = DateUtils.generateDates();

  const roomId = RoomUtils.getRandomRoomId();

  // Pages

  const homePage = new HomePage(page);

  const roomPage = new RoomPage(page);

  const bookingFormPage = new BookingFormPage(page);

  const confirmationPage = new ConfirmationPage(page);

  // Navegación dinámica

  await homePage.navigateToReservation(roomId, dates.checkin, dates.checkout);

  console.log(`Room: ${roomId}`);

  console.log(`Checkin: ${dates.checkin}`);

  console.log(`Checkout: ${dates.checkout}`);

  console.log(`Current URL: ${page.url()}`);

  // Abrir formulario

  await roomPage.clickReserveNow();

  // Completar formulario

  await bookingFormPage.fillGuestData(firstname, lastname, email, phone);

  // Interceptar POST

  const bookingResponsePromise = page.waitForResponse(
    (response) => response.url().includes("/ui-api/booking") && response.request().method() === "POST",
  );

  // Crear reserva

  await bookingFormPage.clickReserveNow();

  // Capturar respuesta

  const bookingResponse = await bookingResponsePromise;

  expect(bookingResponse.status()).toBe(201);

  const responseBody = await bookingResponse.json();

  console.log(JSON.stringify(responseBody, null, 2));

  // Validaciones API

  expect(responseBody.bookingid).toBeGreaterThan(0);

  expect(responseBody.firstname).toBe(firstname);

  expect(responseBody.lastname).toBe(lastname);

  expect(responseBody.roomid).toBe(roomId);

  // Validaciones UI

  await confirmationPage.validateBookingConfirmed();
});
