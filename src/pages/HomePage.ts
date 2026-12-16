import { Page, expect } from "@playwright/test";

export class HomePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto("/");
  }

  async navigateToReservation(roomId: number, checkin: string, checkout: string) {
    await this.page.goto(`/reservation/${roomId}` + `?checkin=${checkin}` + `&checkout=${checkout}`);
  }

  async validateHomeDisplayed() {
    await expect(
      this.page.getByRole("heading", {
        name: "Welcome to Shady Meadows B&B",
      }),
    ).toBeVisible();
  }
}
