"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";

const reservationSchema = z.object({
  userName: z.string().min(2, "Name must be at least 2 characters"),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
});

type ReservationForm = z.infer<typeof reservationSchema>;

export default function ReservePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReservationForm>({
    resolver: zodResolver(reservationSchema),
  });

  const { id } = React.use(params);

  async function onSubmit(data: ReservationForm) {
    const res = await fetch("http://localhost:3000/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        roomId: Number(id),
      }),
    });

    if (res.ok) {
      alert("Reservation created!");
    } else {
      alert("Failed to create reservation");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Reserve Room {id}</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1">Your name</label>
          <input
            {...register("userName")}
            className="w-full border rounded p-2"
            placeholder="John Doe"
          />
          {errors.userName && (
            <p className="text-red-500">{errors.userName.message}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Date</label>
          <input
            type="date"
            {...register("date")}
            className="w-full border rounded p-2"
          />
          {errors.date && <p className="text-red-500">{errors.date.message}</p>}
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Reserve
        </button>
      </form>
    </div>
  );
}
