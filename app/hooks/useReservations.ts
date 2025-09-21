import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useReservations() {
  const queryClient = useQueryClient();

  const reservationsQuery = useQuery({
    queryKey: ["reservations"],
    queryFn: async () => {
      const res = await fetch("http://localhost:3000/reservations");
      if (!res.ok) throw new Error("Failed to fetch reservations");
      return res.json();
    },
  });

  const createReservation = useMutation({
    mutationFn: async (data: {
      userName: string;
      date: string;
      roomId: number;
    }) => {
      const res = await fetch("http://localhost:3000/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create reservation");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
  });

  return { reservationsQuery, createReservation };
}
