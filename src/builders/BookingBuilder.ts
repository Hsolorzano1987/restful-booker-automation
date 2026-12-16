import { BookingRequest } from "../api/models/BookingRequest";
import { DateUtils } from "../utils/dateUtils";
import { RoomUtils } from "../utils/RoomUtils";

export class BookingBuilder {
  static build(): BookingRequest {
    const uniqueId = Date.now().toString().slice(-5);

    const dates = DateUtils.generateDates();

    return {
      roomid: RoomUtils.getRandomRoomId(),

      firstname: `Her${uniqueId}`,

      lastname: "Roldan",

      email: `hernan${uniqueId}@test.com`,

      phone: "31422222222",

      depositpaid: false,

      bookingdates: {
        checkin: dates.checkin,

        checkout: dates.checkout,
      },
    };
  }

  static buildInvalidFirstname(): BookingRequest {
    const dates = DateUtils.generateDates();

    return {
      roomid: RoomUtils.getRandomRoomId(),

      firstname: "NombreDemasiadoLargoParaLaRegla",

      lastname: "Roldan",

      email: "invalid@test.com",

      phone: "31422222222",

      depositpaid: false,

      bookingdates: {
        checkin: dates.checkin,

        checkout: dates.checkout,
      },
    };
  }
}
