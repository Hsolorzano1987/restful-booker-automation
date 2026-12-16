import { Page, expect } from "@playwright/test";

export class ConfirmationPage {
  constructor(private readonly page: Page) {}

  async validateBookingConfirmed() {
    await expect(this.page.getByText("Booking Confirmed")).toBeVisible();
  }

  async validateReturnHomeButton() {
    await expect(
      this.page.getByRole("link", {
        name: "Return home",
      }),
    ).toBeVisible();
  }

  async clickReturnHome() {
    await this.page
      .getByRole("link", {
        name: "Return home",
      })
      .click();
  }
}
