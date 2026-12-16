export class DateUtils {
  static generateDates() {
    const checkIn = new Date();

    const randomDays = Math.floor(Math.random() * 180) + 30;

    checkIn.setDate(checkIn.getDate() + randomDays);

    const checkOut = new Date(checkIn);

    checkOut.setDate(checkOut.getDate() + 2);

    return {
      checkin: checkIn.toISOString().split("T")[0],

      checkout: checkOut.toISOString().split("T")[0],
    };
  }
}
