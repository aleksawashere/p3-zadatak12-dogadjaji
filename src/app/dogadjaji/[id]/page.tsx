import { EventDto } from "@/shared/types";
import EventCard from "@/components/EventCard";

export default async function DogadjajPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const res = await fetch(`${process.env.API_URL}/api/events/${id}`, { cache: "no-store" });
    if (!res.ok) {
        return <p className="p-6">Događaj nije pronađen.</p>;
    }
    const event = (await res.json()) as EventDto;

    return (
        <main className="mx-auto max-w-xl p-6">
            <EventCard title={event.title} startsAt={event.startsAt} venue={event.venue} city={event.city} capacity={event.capacity} />
            {/* ZAHTEV 7 i 8: slobodna mesta i forma za rezervaciju */}
        </main>
    );
}
