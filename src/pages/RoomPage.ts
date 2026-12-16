import { Page } from "@playwright/test";

export class RoomPage {
  constructor(private readonly page: Page) {}

  async clickReserveNow() {
    await this.page
      .getByRole("button", {
        name: "Reserve Now",
      })
      .click();
  }
}
