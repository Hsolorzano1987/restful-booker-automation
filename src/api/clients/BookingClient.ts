import { APIRequestContext } from "@playwright/test";

import { BookingRequest } from "../models/BookingRequest";
import { BookingResponse } from "../models/BookingResponse";

export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  async createBooking(bookingData: BookingRequest): Promise<BookingResponse> {
    const response = await this.request.post("/ui-api/booking", {
      data: bookingData,
    });

    return await response.json();
  }

  async getBooking(bookingId: number) {
    const response = await this.request.get(`/booking/${bookingId}`);

    return await response.json();
  }
}
