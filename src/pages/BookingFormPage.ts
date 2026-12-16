import { Page } from "@playwright/test";

export class BookingFormPage {
  constructor(private readonly page: Page) {}

  async fillGuestData(firstname: string, lastname: string, email: string, phone: string) {
    await this.page.getByPlaceholder("Firstname").fill(firstname);

    await this.page.getByPlaceholder("Lastname").fill(lastname);

    await this.page.getByPlaceholder("Email").fill(email);

    await this.page.getByPlaceholder("Phone").fill(phone);
  }

  async clickReserveNow() {
    await this.page
      .getByRole("button", {
        name: "Reserve Now",
      })
      .click();
  }
}
