import { db } from "@/db";
import { venues } from "@/db/schema";
import { NextResponse } from "next/server";

export interface VenueDto {
    id: string;
    name: string;
    city: string;
}

// GET /api/venues – sva mesta, po imenu
export async function GET() {
    const data: VenueDto[] = await db
        .select({ id: venues.id, name: venues.name, city: venues.city })
        .from(venues)
        .orderBy(venues.name);

    return NextResponse.json(data);
}
