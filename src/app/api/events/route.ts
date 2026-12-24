import { db } from "@/db";
import { events, venues } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// GET /api/events – svi događaji, po nazivu
export async function GET() {
    const data = await db.select({ id: events.id, title: events.title }).from(events).orderBy(events.title);
    return NextResponse.json(data);
}

type NewEvent = { title?: string; startsAt?: string; capacity?: number; venueId?: string };

// POST /api/events – nov događaj: 400 (loši podaci), 404 (mesto ne postoji), 201
export async function POST(req: Request) {
    const { title, startsAt, capacity, venueId } = (await req.json()) as NewEvent;
    const date = new Date(startsAt ?? "");

    if (!title?.trim() || !startsAt || isNaN(date.getTime()) || !Number.isInteger(capacity) || (capacity as number) <= 0 || !venueId) {
        return NextResponse.json({ error: "Naziv, datum, kapacitet (pozitivan ceo broj) i mesto su obavezni" }, { status: 400 });
    }

    const [venue] = await db.select().from(venues).where(eq(venues.id, venueId));
    if (!venue) {
        return NextResponse.json({ error: "Mesto ne postoji" }, { status: 404 });
    }

    const [event] = await db
        .insert(events)
        .values({ title: title.trim(), startsAt: date, capacity: capacity as number, venueId })
        .returning();

    return NextResponse.json(event, { status: 201 });
}
