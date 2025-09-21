"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

export default function AdminRoomsPage() {
  const { token, role } = useSelector((s: RootState) => s.auth);
  const [rooms, setRooms] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState(0);

  async function loadRooms() {
    const res = await fetch("http://localhost:4000/rooms", {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    setRooms(await res.json());
  }

  async function addRoom() {
    await fetch("http://localhost:4000/rooms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ name, capacity }),
    });
    loadRooms();
  }

  async function deleteRoom(id: number) {
    await fetch(`http://localhost:4000/rooms/${id}`, {
      method: "DELETE",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    loadRooms();
  }

  if (role !== "admin") {
    return <p className="text-red-500">Access denied</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Admin Rooms</h2>

      <div className="mb-6">
        <input
          placeholder="Room name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 mr-2"
        />
        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          onChange={(e) => setCapacity(Number(e.target.value))}
          className="border p-2 mr-2"
        />
        <button
          onClick={addRoom}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add Room
        </button>
      </div>

      <button
        onClick={loadRooms}
        className="mb-4 px-4 py-2 bg-gray-600 text-white rounded"
      >
        Load Rooms
      </button>

      <ul>
        {rooms.map((room) => (
          <li
            key={room.id}
            className="flex justify-between items-center bg-white p-2 rounded shadow mb-2"
          >
            <span>
              {room.name} (cap: {room.capacity})
            </span>
            <button
              onClick={() => deleteRoom(room.id)}
              className="px-2 py-1 bg-red-600 text-white rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
