import { fetchRooms } from "../lib/api";

type Room = {
  id: number;
  name: string;
  capacity: number;
};

export default async function RoomsPage() {
  const rooms: Room[] = await fetchRooms();

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Rooms</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="p-4 bg-white rounded shadow hover:shadow-lg"
          >
            <h3 className="text-lg font-bold">{room.name}</h3>
            <p className="text-gray-600">Capacity: {room.capacity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
