import { db } from "@/db";
import { events, reservations } from "@/db/schema";
import { SeatsDto } from "@/shared/types";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// pomoćna funkcija: broj mesta za događaj, ili null ako događaj ne postoji
async function getSeats(id: string): Promise<SeatsDto | null> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    if (!event) return null;

    const rows = await db.select().from(reservations).where(eq(reservations.eventId, id));
    const reserved = rows.reduce((sum, r) => sum + r.seats, 0);
    return { capacity: event.capacity, reserved, free: event.capacity - reserved };
}

// GET /api/events/[id]/reservations – broj mesta: 404 / 200
export async function GET(_req: Request, { params }: Params) {
    const { id } = await params;

    const seats = await getSeats(id);
    if (!seats) {
        return NextResponse.json({ error: "Događaj ne postoji" }, { status: 404 });
    }
    return NextResponse.json(seats);
}

type NewReservation = { name?: string; seats?: unknown };

// POST /api/events/[id]/reservations – nova rezervacija: 400 / 404 / 409 / 201
export async function POST(req: Request, { params }: Params) {
    const { id } = await params;
    const { name, seats } = (await req.json()) as NewReservation;

    if (!name?.trim() || typeof seats !== "number" || !Number.isInteger(seats) || seats < 1 || seats > 10) {
        return NextResponse.json({ error: "Ime i broj mesta (od 1 do 10) su obavezni" }, { status: 400 });
    }

    const info = await getSeats(id);
    if (!info) {
        return NextResponse.json({ error: "Događaj ne postoji" }, { status: 404 });
    }
    if (seats > info.free) {
        return NextResponse.json({ error: "Nema dovoljno slobodnih mesta" }, { status: 409 });
    }

    const [reservation] = await db
        .insert(reservations)
        .values({ eventId: id, name: name.trim(), seats })
        .returning();

    return NextResponse.json(reservation, { status: 201 });
}
