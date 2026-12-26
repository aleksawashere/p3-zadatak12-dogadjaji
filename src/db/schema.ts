import { integer, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// mesta održavanja – postoje u pripremi
export const venues = pgTable("venues", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 150 }).notNull(),
    city: varchar({ length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// događaji – svaki događaj se održava na jednom mestu
export const events = pgTable("events", {
    id: uuid().primaryKey().defaultRandom(),
    title: varchar({ length: 200 }).notNull(),
    startsAt: timestamp("starts_at").notNull(),
    capacity: integer().notNull(),
    venueId: uuid("venue_id").references(() => venues.id).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// reservations: tabela za zahtev 4
export const reservations = pgTable("reservations", {
    id: uuid().primaryKey().defaultRandom(),
    // ZAHTEV 4: kolone eventId, name, seats i createdAt
    eventId: uuid("event_id").references(() => events.id).notNull(),
    name: varchar({ length: 100 }).notNull(),
    seats: integer().notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});
