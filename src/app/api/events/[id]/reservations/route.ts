import { db } from "@/db";
import { events, reservations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// zbir rezervisanih mesta za događaj (koriste je i GET i POST)
async function getReserved(eventId: string) {
    const rows = await db.select().from(reservations).where(eq(reservations.eventId, eventId));
    return rows.reduce((sum, r) => sum + r.seats, 0);
}

// GET /api/events/[id]/reservations
export async function GET(_req: Request, { params }: Params) {
    const { id } = await params;

    const [event] = await db.select().from(events).where(eq(events.id, id));
    // ZAHTEV 5: događaj ne postoji (404)
    if (!event) {
        return NextResponse.json({ error: "Događaj ne postoji" }, { status: 404 });
    }

    const reserved = await getReserved(id);
    // ZAHTEV 5: vratiti capacity, reserved i free (200)
    return NextResponse.json({ capacity: event.capacity, reserved, free: event.capacity - reserved });
}

// POST /api/events/[id]/reservations
export async function POST(req: Request, { params }: Params) {
    const { id } = await params;
    const { name, seats } = (await req.json()) as { name: string; seats: number };

    // ZAHTEV 6: ime je prazno ili seats nije ceo broj od 1 do 10 (400)
    if (!name || !Number.isInteger(seats) || seats < 1 || seats > 10) {
        return NextResponse.json({ error: "Ime i broj mesta (od 1 do 10) su obavezni" }, { status: 400 });
    }

    const [event] = await db.select().from(events).where(eq(events.id, id));
    // ZAHTEV 6: događaj ne postoji (404)
    if (!event) {
        return NextResponse.json({ error: "Događaj ne postoji" }, { status: 404 });
    }

    const reserved = await getReserved(id);
    // ZAHTEV 6: nema dovoljno slobodnih mesta (409)
    if (seats > event.capacity - reserved) {
        return NextResponse.json({ error: "Nema dovoljno slobodnih mesta" }, { status: 409 });
    }

    // ZAHTEV 6: upisati rezervaciju i vratiti je (201)
    const [reservation] = await db
        .insert(reservations)
        .values({ eventId: id, name, seats })
        .returning();

    return NextResponse.json(reservation, { status: 201 });
}
