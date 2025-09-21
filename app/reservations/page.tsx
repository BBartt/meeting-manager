"use client";

import { useReservations } from "@/hooks/useReservations";

export default function ReservationsPage() {
  const { reservationsQuery } = useReservations();

  if (reservationsQuery.isLoading) return <p>Loading reservations...</p>;
  if (reservationsQuery.isError) return <p>Error loading reservations</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Reservations</h2>
      <ul className="space-y-2">
        {reservationsQuery.data.map((r: any) => (
          <li key={r.id} className="p-2 bg-white rounded shadow">
            <span className="font-bold">{r.userName}</span> reserved room{" "}
            <span className="text-blue-600">{r.room.name}</span> on{" "}
            {new Date(r.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
