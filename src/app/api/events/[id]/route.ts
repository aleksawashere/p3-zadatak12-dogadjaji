import { db } from "@/db";
import { events, venues } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// GET /api/events/[id] – jedan događaj sa mestom; 404 ako ne postoji
export async function GET(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    const [row] = await db
        .select({
            id: events.id,
            title: events.title,
            startsAt: events.startsAt,
            capacity: events.capacity,
            venue: venues.name,
            city: venues.city,
        })
        .from(events)
        .innerJoin(venues, eq(events.venueId, venues.id))
        .where(eq(events.id, id));

    if (!row) {
        return NextResponse.json({ error: "Događaj ne postoji" }, { status: 404 });
    }

    return NextResponse.json(row);
}
