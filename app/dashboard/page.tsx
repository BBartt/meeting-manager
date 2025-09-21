export default async function DashboardPage() {
  const stats = await new Promise<{ rooms: number; reservations: number }>(
    (resolve) => setTimeout(() => resolve({ rooms: 5, reservations: 12 }), 1000)
  );

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <p className="text-gray-600">Rooms</p>
          <p className="text-xl font-bold">{stats.rooms}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <p className="text-gray-600">Reservations</p>
          <p className="text-xl font-bold">{stats.reservations}</p>
        </div>
      </div>
    </div>
  );
}
