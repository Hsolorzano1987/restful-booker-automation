export interface BookingRequest {
  roomid: number;

  firstname: string;

  lastname: string;

  email: string;

  phone: string;

  depositpaid: boolean;

  bookingdates: {
    checkin: string;
    checkout: string;
  };
}
