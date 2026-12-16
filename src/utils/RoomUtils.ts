export class RoomUtils {
  static getRandomRoomId(): number {
    const rooms = [1, 2, 3];

    return rooms[Math.floor(Math.random() * rooms.length)];
  }
}
