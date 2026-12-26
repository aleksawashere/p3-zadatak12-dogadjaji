"use client";

import { useRouter } from "next/navigation";
import { SyntheticEvent, useState } from "react";

export default function ReservationForm({ eventId }: { eventId: string }) {
    const router = useRouter();
    const [name, setName] = useState("");
    const [seats, setSeats] = useState("1");
    const [error, setError] = useState("");

    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();
        setError("");

        // ZAHTEV 8: poslati POST sa name i seats (seats kao broj)
        const res = await fetch(`/api/events/${eventId}/reservations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, seats: Number(seats) }),
        });

        // ZAHTEV 8: neuspeh, upisati poruku iz odgovora u error
        if (!res.ok) {
            const data = await res.json();
            setError(data.error);
            return;
        }

        // ZAHTEV 8: uspeh, isprazniti polja i osvežiti stranicu
        setName("");
        setSeats("1");
        router.refresh();
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ime" className="rounded border px-2 py-1" />
            <input type="number" value={seats} onChange={(e) => setSeats(e.target.value)} className="w-20 rounded border px-2 py-1" />
            <button type="submit" className="rounded bg-indigo-600 px-3 py-1 text-white">Rezerviši</button>
            {error && <p className="w-full text-sm text-red-600">{error}</p>}
        </form>
    );
}
