import { db } from "./index";
import { events, venues } from "./schema";

const VENUE_IDS = {
    SAVA: "00000000-0000-0000-0000-000000000c01",
    DOM: "00000000-0000-0000-0000-000000000c02",
    ARENA: "00000000-0000-0000-0000-000000000c03",
} as const;

await db.insert(venues).values([
    { id: VENUE_IDS.SAVA, name: "Sava Centar", city: "Beograd" },
    { id: VENUE_IDS.DOM, name: "Dom omladine", city: "Beograd" },
    { id: VENUE_IDS.ARENA, name: "Spens", city: "Novi Sad" },
]).onConflictDoNothing();

await db.insert(events).values([
    { id: "00000000-0000-0000-0000-000000000e01", title: "Koncert", startsAt: new Date("2027-03-15T20:00:00"), capacity: 100, venueId: VENUE_IDS.SAVA },
    { id: "00000000-0000-0000-0000-000000000e02", title: "Predstava", startsAt: new Date("2027-04-10T19:00:00"), capacity: 12, venueId: VENUE_IDS.DOM },
    { id: "00000000-0000-0000-0000-000000000e03", title: "Utakmica", startsAt: new Date("2027-05-20T18:00:00"), capacity: 500, venueId: VENUE_IDS.ARENA },
]).onConflictDoNothing();

process.exit(0);
